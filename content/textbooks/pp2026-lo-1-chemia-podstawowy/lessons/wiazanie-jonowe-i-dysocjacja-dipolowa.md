---
title: "Wiązanie jonowe i rola wody jako dipola w dysocjacji"
requirements: ["III.1", "III.5", "VI.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest wiązanie jonowe jako oddziaływanie elektrostatyczne między jonami w sieci krystalicznej,'
  - 'powiążesz budowę kryształu jonowego z jego właściwościami, takimi jak wysoka temperatura topnienia, kruchość i przewodnictwo elektryczne,'
  - 'opiszesz na modelu submikroskopowym przebieg dysocjacji elektrolitycznej z udziałem dipoli wody i powstawania otoczek hydratacyjnych,'
  - 'zapiszesz poprawne, zbilansowane pod względem atomów i ładunku równania dysocjacji rozpuszczalnych soli i wodorotlenków.'
keywords: [wiązanie jonowe, sieć krystaliczna, kation, anion, oddziaływanie elektrostatyczne, dysocjacja elektrolityczna, dipol elektryczny, otoczka hydratacyjna, elektrolit]
---

## Zagadka soli w szklance wody

Nałóż na metalową łyżeczkę szczyptę soli kuchennej ($\text{NaCl}$) i spróbuj ją stopić nad kuchenką gazową. Mimo żaru kryształki pozostają twarde – chlorek sodu topi się dopiero w temperaturze $801\ ^\circ\text{C}$. Gdyby podłączyć do suchego kryształu soli baterię i żarówkę, żarówka nawet nie błyśnie.

A teraz wsyp tę samą szczyptę soli do szklanki chłodnej wody o temperaturze $20\ ^\circ\text{C}$ i zamieszaj. W ciągu kilku sekund twarde kryształy znikają bez śladu, a roztwór natychmiast zaczyna przewodzić prąd elektryczny!

Jak to możliwe, że zimna woda bez trudu rozbija strukturę, której nie potrafi stopić płomień? Wyjaśnienie tego zjawiska pokazuje, dlaczego roztwory soli przewodzą prąd w organizmach żywych, ogniwach i instalacjach przemysłowych. Ta wiedza stanowi fundament kolejnych tematów o reakcjach strąceniowych, obliczeniach roztworów oraz elektrochemii.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja łączy budowę kryształów jonowych z polarną budową cząsteczki wody. Otwórz wybraną kartę, jeśli chcesz odświeżyć wcześniejsze zagadnienia.'
tabs:
  - label: 'Elektroujemność i woda jako dipol'
    text: 'Elektroujemność określa siłę przyciągania elektronów przez atom. Woda ($\text{H}_2\text{O}$) ma kątowy kształt i spolaryzowane wiązania, dlatego jest dipolem z biegunem $\delta^-$ przy tlenie i $\delta^+$ przy wodorach.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o dipolu wody'
  - label: 'Wiązanie kowalencyjne i oktet'
    text: 'Atomy niemetali uzyskują trwały dublet lub oktet przez uwspólnianie par elektronowych w wiązaniu kowalencyjnym.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
```

## Wiązanie jonowe – elektrostatyka we wszystkich kierunkach

W poprzednim rozdziale poznaliśmy wiązanie kowalencyjne, w którym atomy niemetali uwspólniają pary elektronowe. Sytuacja zmienia się diametralnie, gdy spotykają się atom o **małej elektroujemności** (czyli słabo przyciągający elektrony, zwykle metal, np. sód $\text{Na}$ lub wapń $\text{Ca}$) oraz atom o **dużej elektroujemności** (silnie przyciągający elektrony niemetal, np. chlor $\text{Cl}$ lub tlen $\text{O}$).

Zamiast dzielić się elektronami, bardziej elektroujemny atom przejmuje elektrony walencyjne na własność. Powstają elektrycznie naładowane drobiny – **jony** (a nie elektrycznie obojętne atomy):

- **kation** (jon dodatni) powstaje, gdy atom oddaje elektrony walencyjne – np. atom sodu oddaje jeden elektron i staje się kationem $\text{Na}^+$, a atom wapnia oddaje dwa elektrony, tworząc $\text{Ca}^{2+}$;
- **anion** (jon ujemny) powstaje, gdy atom przyjmuje elektrony – np. atom chloru przyjmuje jeden elektron i staje się anionem chlorkowym $\text{Cl}^-$.

Między ładunkami przeciwnymi (dodatnim i ujemnym) działa **oddziaływanie elektrostatyczne**, czyli silne wzajemne przyciąganie elektryczne (podczas gdy ładunki tego samego znaku się odpychają). To właśnie ono spaja kationy i aniony w ciało stałe.

Jony mogą być też **złożone** (wieloatomowe), na przykład anion siarczanowy(VI) $\text{SO}_4^{2-}$, azotanowy(V) $\text{NO}_3^-$, węglanowy $\text{CO}_3^{2-}$, wodorotlenkowy $\text{OH}^-$ czy kation amonowy $\text{NH}_4^+$. Wewnątrz takiego jonu atomy łączą się wiązaniami kowalencyjnymi, ale cały zespół ma nadmiarowy ładunek elektryczny i w roztworze zachowuje się jak jeden niepodzielny jon.

```callout
kind: definicja
title: Wiązanie jonowe
text: 'Wiązanie jonowe to oddziaływanie elektrostatyczne między jonami o przeciwnych znakach – dodatnimi kationami i ujemnymi anionami. Działa ono we wszystkich kierunkach przestrzeni, łącząc miliardy jonów w uporządkowaną sieć krystaliczną.'
```

Jak silne jest to przyciąganie? W fizyce opisuje je prawo Coulomba, które w chemii daje dwie bardzo proste intuicje:

1. **Im większe ładunki jonów, tym silniejsze przyciąganie.** Jony $\text{Mg}^{2+}$ i $\text{O}^{2-}$ w tlenku magnezu przyciągają się znacznie silniej niż jony $\text{Na}^+$ i $\text{Cl}^-$ w soli kuchennej – dlatego temperatura topnienia $\text{MgO}$ przekracza $2800\ ^\circ\text{C}$!
2. **Im mniejsza odległość między jonami, tym silniejsze wiązanie.** Małe jony mogą zbliżyć się do siebie bardziej, więc trudniej je rozdzielić.

```callout
kind: uwaga
title: 'Różnica elektroujemności – wskazówka, nie sztywne prawo'
text: 'Jako szybką wskazówkę pomocniczą przyjmuje się w skali Paulinga próg $\Delta E \ge 1{,}7$ – dla chlorku sodu różnica ta wynosi $3{,}16 - 0{,}93 = 2{,}23$. Warto jednak pamiętać, że nie ma ostrej granicy między wiązaniem silnie spolaryzowanym a jonowym: na przykład fluorowodór $\text{HF}$ ma $\Delta E \approx 1{,}78$, a mimo to tworzy pojedyncze cząsteczki kowalencyjne. O jonowej naturze związku decydują przede wszystkim jego struktura krystaliczna i właściwości.'
```

### Dlaczego w soli kuchennej nie ma „cząsteczek” NaCl?

W krysztale chlorku sodu żaden jon $\text{Na}^+$ nie jest przypisany do jednego konkretnego jonu $\text{Cl}^-$. Ponieważ siła elektrostatyczna działa równomiernie we wszystkich kierunkach, każdy kation $\text{Na}^+$ otacza się sześcioma anionami $\text{Cl}^-$, a każdy anion $\text{Cl}^-$ sześcioma kationami $\text{Na}^+$. Powstaje sztywna, trójwymiarowa **sieć krystaliczna**. Zapis $\text{NaCl}$ oznacza więc najprostszy stosunek liczby kationów do anionów ($1:1$), a nie pojedynczą cząsteczkę.

Taka budowa wyjaśnia wszystkie charakterystyczne cechy związków jonowych:

| Stan związku jonowego | Ułożenie i ruchliwość jonów | Przewodnictwo elektryczne | Wyjaśnienie makroskopowe |
| :--- | :--- | :--- | :--- |
| Kryształ (ciało stałe) | Jony uwięzione w węzłach sieci, tylko drgają wokół swoich położeń | Nie przewodzi prądu | Brak swobodnych nośników ładunku; uderzenie przesuwa warstwy, stawia naprzeciw siebie jednoimienne jony i kryształ pęka (kruchość) |
| Substancja stopiona (ciecz) | Sieć rozbita energią cieplną, jony przesuwają się swobodnie | Przewodzi prąd | Kationy i aniony mogą poruszać się w kierunku odpowiednich elektrod |
| Roztwór wodny | Sieć rozbita przez dipole wody, jony uwodnione poruszają się swobodnie | Przewodzi prąd | Roztwór jest **elektrolitem** – nośnikami prądu są swobodne jony |

## Jak dipol wody rozbiera kryształ – model dysocjacji

Teraz możemy rozwiązać zagadkę ze wstępu. Cząsteczka wody ($\text{H}_2\text{O}$) ma budowę kątową ($104{,}5^\circ$), a atom tlenu silniej przyciąga elektrony niż atomy wodoru. Dzięki temu cząsteczka wody jest **dipolem elektrycznym**: po stronie atomu tlenu gromadzi się cząstkowy ładunek ujemny ($\delta^-$), a po stronie atomów wodoru cząstkowy ładunek dodatni ($\delta^+$).

Gdy kryształ soli wpada do wody, otaczają go miliardy ruchliwych dipoli wody. Zwracają się one przeciwnymi biegunami do jonów na powierzchni kryształu: atomem tlenu ($\delta^-$) ku dodatnim kationom, a atomami wodoru ($\delta^+$) ku ujemnym anionom. Wspólna siła wielu cząsteczek wody wyrywa jony z sieci krystalicznej i otacza każdy z nich ochronną warstwą cząsteczek wody zwaną **otoczką hydratacyjną**.

Taki rozpad związku chemicznego na swobodne jony pod wpływem polarnego rozpuszczalnika nazywamy **dysocjacją elektrolityczną** (tu przebiegającą jako **dysocjacja dipolowa**). Uwaga: woda **nie topi** kryształu ciepłem i **nie rozbija** jonów wieloatomowych (np. $\text{SO}_4^{2-}$) na pojedyncze atomy. Substancję, której roztwór lub stop przewodzi prąd dzięki swobodnym jonom, nazywamy **elektrolitem**.

```callout
kind: definicja
title: 'Dysocjacja elektrolityczna i elektrolit'
text: '**Dysocjacja elektrolityczna** to proces rozpadu związku chemicznego na swobodne jony pod wpływem polarnego rozpuszczalnika (najczęściej wody). Substancję, której roztwór wodny lub stop przewodzi prąd elektryczny dzięki obecności swobodnych jonów, nazywamy **elektrolitem**.'
```

Zobacz ten proces krok po kroku w modelu interaktywnym:

```scene
model: chemia/hydratacja-jonow
title: Jak dipole wody rozbierają kryształ soli
caption: 'Model płaski i umowny: prawdziwy kryształ jest trójwymiarowy, a cząsteczek wody jest nieporównanie więcej. Mniejsze kółka ze znakiem + to kationy, większe ze znakiem − to aniony.'
height: 480
controls:
  - id: sol
    label: Sól
    type: choice
    value: NaCl
    options: [{ value: NaCl, label: NaCl }, { value: CuSO4, label: CuSO₄ }]
  - { id: obwod, label: Elektrody i żarówka, type: toggle, value: false }
steps:
  - title: Kryształ wpada do wody
    text: 'Wycinek kryształu $\text{NaCl}$: kationy $\text{Na}^+$ i aniony $\text{Cl}^-$ ułożone na przemian. Wokół krążą cząsteczki wody – każda to mały dipol. Naciśnij **Wrzuć sól**, żeby zobaczyć cały przebieg, albo idź dalej krok po kroku.'
    state: { sol: NaCl, obwod: false, start: 0 }
  - title: Dipole się ustawiają
    text: 'Przy jonach na brzegu kryształu cząsteczki wody obracają się: **tlenem ($\delta^-$) do kationów**, a **wodorami ($\delta^+$) do anionów**.'
    state: { sol: NaCl, obwod: false, start: 0.26 }
  - title: Jon wyrwany z sieci
    text: 'Jeden dipol jest za słaby, ale kilka naraz wygrywa z przyciąganiem sieci. Pierwsze odrywają się jony z narożników – trzyma je najmniej sąsiadów. Wyrwany jon od razu otacza **otoczka hydratacyjna**.'
    state: { sol: NaCl, obwod: false, start: 0.4 }
  - title: Kryształ zniknął
    text: 'Wszystkie jony są rozproszone w roztworze, każdy w swojej otoczce z dipoli wody. Zaszła **dysocjacja elektrolityczna**: $\text{NaCl} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{Cl}^-$.'
    state: { sol: NaCl, obwod: false, start: 1 }
  - title: Kryształ nie przewodzi
    text: 'Zanurzamy elektrody połączone z baterią i żarówką. Dopóki jony siedzą w sieci krystalicznej, nie mogą się przemieszczać – żarówka **nie świeci**.'
    state: { sol: NaCl, obwod: true, start: 0 }
  - title: Roztwór przewodzi
    text: 'Swobodne, uwodnione jony są nośnikami ładunku: kationy wędrują do elektrody ujemnej, aniony do dodatniej. Żarówka **świeci** – roztwór jest elektrolitem.'
    state: { sol: NaCl, obwod: true, start: 1 }
  - title: 'Twoja kolej: siarczan(VI) miedzi(II)'
    text: 'Wrzuć kryształ $\text{CuSO}_4$ i zatrzymaj animację w połowie. Którą stroną dipole wody zwracają się do $\text{Cu}^{2+}$, a którą do $\text{SO}_4^{2-}$? Anion $\text{SO}_4^{2-}$ przechodzi do roztworu w całości.'
    state: { sol: CuSO4, obwod: false, start: 0 }
parts:
  - id: krysztal
    name: Sieć krystaliczna
    text: 'Kationy i aniony ułożone na przemian, trzymane przyciąganiem elektrostatycznym we wszystkich kierunkach. W krysztale jony tylko drgają w miejscu.'
  - id: kation
    name: Kation
    text: 'Jon dodatni (np. $\text{Na}^+$, $\text{Cu}^{2+}$). Dipole wody zwracają się do niego biegunem ujemnym – atomem tlenu.'
  - id: anion
    name: Anion
    text: 'Jon ujemny (np. $\text{Cl}^-$, $\text{SO}_4^{2-}$). Dipole wody zwracają się do niego biegunem dodatnim – atomami wodoru.'
  - id: woda
    name: Cząsteczki wody
    text: 'Czerwony atom tlenu i dwa jasne atomy wodoru. Dopóki są daleko od jonów, ustawione są bezładnie.'
  - id: dipol
    name: Dipol wody
    text: 'Cząsteczka wody ma dwa bieguny: $\delta^-$ przy tlenie i $\delta^+$ przy wodorach.'
  - id: otoczka
    name: Otoczka hydratacyjna
    text: 'Warstwa zorientowanych dipoli wody wokół jonu. Izoluje jony od siebie i utrudnia im ponowne połączenie się w kryształ.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Nad strzałką wzór rozpuszczalnika. Suma ładunków jonów po prawej stronie jest równa zero – tak jak ładunek kryształu.'
  - id: obwod
    name: Elektrody, bateria i żarówka
    text: 'Prosty miernik przewodnictwa: żarówka świeci tylko wtedy, gdy między elektrodami mogą się poruszać nośniki ładunku – swobodne jony.'
```

Poniższy schemat podsumowuje, jak orientują się dipole wody wokół kationu i anionu:

```text
  Orientacja dipoli wody (H2O) przy powierzchni kryształu i w roztworze:

       d+  H                  (d-) O
            \                    /   \
             O (d-)        (d+) H     H (d+)
            /
       d+  H              Otaczanie kationu (np. Na+, Cu2+):
                          dipole zwracają się biegunem (d-) [tlenem] do środka!

                                   H   H
                                    \ /
                                   (d-) O
                          H                H
                           \              /
                            O(d-) [Na+] (d-)O
                           /              \
                          H                H
                                   (d-) O
                                    / \
                                   H   H

                          Otaczanie anionu (np. Cl-, SO4 2-):
                          dipole zwracają się biegunem (d+) [wodorami] do środka!

                                     O
                                   /   \
                                (d+)H  H(d+)
                         O-H(d+)           (d+)H-O
                           |       [Cl-]       |
                         H(d+)               (d+)H
                                (d+)H  H(d+)
                                   \   /
                                     O
```

```steps
title: 'Cztery etapy dysocjacji elektrolitycznej w wodzie'
steps:
  - icon: '1️⃣'
    title: 'Zbliżenie i orientacja dipoli wody'
    text: 'Cząsteczki wody nieustannie zderzają się z powierzchnią kryształu i ustawiają się elektrostatycznie: biegunem ujemnym ($\delta^-$, atom tlenu) w stronę wystających kationów (np. $\text{Na}^+$ lub $\text{Cu}^{2+}$), a biegunem dodatnim ($\delta^+$, atomy wodoru) w stronę anionów (np. $\text{Cl}^-$ lub $\text{SO}_4^{2-}$).'
  - icon: '2️⃣'
    title: 'Osłabienie wiązań w sieci krystalicznej'
    text: 'Wspólne przyciąganie kilku dipoli wody z zewnątrz stopniowo osłabia oddziaływanie elektrostatyczne między jonem na krawędzi kryształu a jego sąsiadami wewnątrz sieci.'
  - icon: '3️⃣'
    title: 'Oderwanie jonu i powstanie otoczki hydratacyjnej'
    text: 'Ruch termiczny cząsteczek wody pomaga wyrwać osłabiony jon z kryształu. Natychmiast otacza go szczelna warstwa zorientowanych dipoli wody – powstaje **otoczka hydratacyjna** (jon staje się uwodniony).'
  - icon: '4️⃣'
    title: 'Swobodny ruch jonów w roztworze'
    text: 'Otoczka hydratacyjna działa jak ochronny bufor: izoluje jony od siebie i utrudnia ich ponowne zlepienie w kryształ. Swobodne, uwodnione kationy i aniony rozpraszają się w całej objętości roztworu, który odtąd przewodzi prąd elektryczny.'
done: 'Rozpuszczenie kryształu to efekt współpracy miliardów dipoli wody – dlatego zachodzi już w temperaturze pokojowej!'
```

```callout
kind: ciekawostka
title: 'Dlaczego woda z cukrem nie przewodzi prądu?'
text: 'Cukier (sacharoza) też świetnie rozpuszcza się w wodzie, ale jest związkiem kowalencyjnym zbudowanym z obojętnych cząsteczek, a nie z jonów. Dipole wody odrywają całe cząsteczki sacharozy od kryształu cukru i otaczają je, lecz żadna cząsteczka nie rozpada się na jony. Roztwór cukru nie zawiera swobodnych nośników ładunku, dlatego jest **nieelektrolitem**.'
```

## Zapisywanie równań dysocjacji soli i wodorotlenków

Gdy chcemy zapisać dysocjację rozpuszczalnego związku jonowego na poziomie symbolicznym, przestrzegamy trzech żelaznych reguł:

1. Nad strzałką zapisujemy wzór rozpuszczalnika ($\xrightarrow{\text{H}_2\text{O}}$), ponieważ woda umożliwia rozpad sieci krystalicznej.
2. Zapisujemy wzór kationu z ładunkiem dodatnim i wzór anionu z ładunkiem ujemnym (ładunek $1+$ i $1-$ zapisujemy po prostu jako $+$ i $-$, a wyższe jako $2+$, $3+$, $2-$).
3. **Sprawdzamy dwa bilanse:** liczbę atomów każdego pierwiastka ORAZ **bilans ładunku**. Ponieważ związek jonowy przed rozpuszczeniem jest elektrycznie obojętny (ładunek $0$), suma ładunków wszystkich jonów po prawej stronie strzałki również MUSI wynosić $0$.

```callout
kind: uwaga
title: 'Dwa najczęstsze błędy w równaniach dysocjacji'
text: 'Po pierwsze: liczby jonów wpisujemy jako **współczynniki przed wzorem jonu**, a nie jako indeksy dolne. Z $\text{CaCl}_2$ powstają dwa osobne aniony chlorkowe ($2\ \text{Cl}^-$), a nie cząsteczka $\text{Cl}_2^-$! Po drugie: **aniony wieloatomowe** ($\text{SO}_4^{2-}$, $\text{NO}_3^-$, $\text{CO}_3^{2-}$, $\text{OH}^-$) przechodzą do roztworu w całości – nigdy nie rozbijamy ich podczas dysocjacji na osobne atomy siarki, azotu czy tlenu.'
```

Przeanalizuj dokładnie poniższe zestawienie najważniejszych rozpuszczalnych soli i wodorotlenków. Zwróć uwagę, jak indeksy ze wzoru związku zamieniają się we współczynniki przed jonami:

| Związek jonowy | Równanie dysocjacji elektrolitycznej | Bilans ładunku (sprawdzenie) |
| :--- | :--- | :--- |
| Chlorek sodu | $\text{NaCl} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{Cl}^-$ | $(+1) + (-1) = 0$ |
| Siarczan(VI) miedzi(II) | $\text{CuSO}_4 \xrightarrow{\text{H}_2\text{O}} \text{Cu}^{2+} + \text{SO}_4^{2-}$ | $(+2) + (-2) = 0$ |
| Chlorek żelaza(III) | $\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\ \text{Cl}^-$ | $(+3) + 3 \cdot (-1) = 0$ |
| Węglan sodu | $\text{Na}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Na}^+ + \text{CO}_3^{2-}$ | $2 \cdot (+1) + (-2) = 0$ |
| Azotan(V) wapnia | $\text{Ca(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\ \text{NO}_3^-$ | $(+2) + 2 \cdot (-1) = 0$ |
| Siarczan(VI) glinu | $\text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Al}^{3+} + 3\ \text{SO}_4^{2-}$ | $2 \cdot (+3) + 3 \cdot (-2) = +6 - 6 = 0$ |
| Wodorotlenek sodu | $\text{NaOH} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{OH}^-$ | $(+1) + (-1) = 0$ |
| Wodorotlenek baru | $\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + 2\ \text{OH}^-$ | $(+2) + 2 \cdot (-1) = 0$ |

```callout
kind: zapamietaj
title: 'Jak rozpoznać ładunek kationu metalu o zmiennej wartościowości?'
text: 'Niektóre metale (np. żelazo lub miedź) tworzą jony o różnym ładunku. Wystarczy spojrzeć na anion! Ponieważ anion chlorkowy ma ładunek $-1$, to w $\text{FeCl}_3$ trzy jony $\text{Cl}^-$ dają łącznie ładunek $-3$ – zatem kation żelaza musi mieć ładunek $+3$ ($\text{Fe}^{3+}$). W $\text{CuSO}_4$ anion $\text{SO}_4^{2-}$ ma ładunek $-2$, więc kation miedzi ma ładunek $+2$ ($\text{Cu}^{2+}$).'
```

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności etapy dysocjacji elektrolitycznej kryształu siarczanu(VI) miedzi(II) w wodzie.'
items:
  - 'Kryształ CuSO₄ zostaje wsypany do wody zawierającej ruchliwe dipole H₂O.'
  - 'Dipole wody orientują się biegunem δ⁻ (tlenem) w stronę jonów Cu²⁺ oraz biegunem δ⁺ (wodorami) w stronę jonów SO₄²⁻.'
  - 'Wspólne przyciąganie cząsteczek wody osłabia wiązania elektrostatyczne na powierzchni sieci krystalicznej.'
  - 'Pojedyncze jony Cu²⁺ i SO₄²⁻ zostają wyrwane z sieci i otoczone otoczkami hydratacyjnymi.'
  - 'Uwodnione jony rozpraszają się swobodnie w całej objętości roztworu, który przewodzi prąd elektryczny.'
```

```match
title: 'Dopasuj wzór związku jonowego do jonów powstających podczas jego dysocjacji w wodzie'
pairs:
  - { left: '$\text{FeCl}_3$', right: '$\text{Fe}^{3+} + 3\ \text{Cl}^-$' }
  - { left: '$\text{Na}_2\text{CO}_3$', right: '$2\ \text{Na}^+ + \text{CO}_3^{2-}$' }
  - { left: '$\text{Ca(NO}_3)_2$', right: '$\text{Ca}^{2+} + 2\ \text{NO}_3^-$' }
  - { left: '$\text{Al}_2(\text{SO}_4)_3$', right: '$2\ \text{Al}^{3+} + 3\ \text{SO}_4^{2-}$' }
  - { left: '$\text{Ba(OH)}_2$', right: '$\text{Ba}^{2+} + 2\ \text{OH}^-$' }
```

```reveal
title: 'Zadanie 1: Równania dysocjacji i bilans ładunku'
prompt: 'Zapisz równania dysocjacji elektrolitycznej w wodzie dla: a) chlorku magnezu ($\text{MgCl}_2$), b) fosforanu(V) potasu ($\text{K}_3\text{PO}_4$), c) siarczanu(VI) żelaza(III) ($\text{Fe}_2(\text{SO}_4)_3$).'
hint: 'Pamiętaj, że aniony wieloatomowe ($\text{PO}_4^{3-}$, $\text{SO}_4^{2-}$) przechodzą do roztworu w całości, a suma ładunków po prawej stronie musi wynosić zero.'
idea: 'Kryształ soli to uporządkowane jony. W wodzie dipole $\text{H}_2\text{O}$ otaczają każdy jon i odciągają go od sąsiadów – kryształ rozpada się na swobodne jony. Indeks przy jonie we wzorze soli staje się współczynnikiem przed tym jonem, a jon wieloatomowy przechodzi do roztworu w całości. Na koniec sprawdzamy, czy ładunki się znoszą: sól była obojętna, a podczas rozpuszczania żaden elektron nie znika ani nie przybywa.'
parts:
  - label: 'a) chlorek magnezu'
    task: '\text{MgCl}_2'
    steps:
      - eq: '\text{MgCl}_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\ \text{Cl}^-'
        op: 'Sprawdzamy bilans ładunku'
        why: 'Magnez z grupy 2 występuje w soli jako $\text{Mg}^{2+}$, a każdy chlor jako $\text{Cl}^-$. Indeks $2$ przy chlorze mówi, że na jeden kation przypadają dwa aniony – stąd współczynnik $2$.'
      - eq: '(+2) + 2 \cdot (-1) = 0'
    final: '\text{MgCl}_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\ \text{Cl}^-'
  - label: 'b) fosforan(V) potasu'
    task: '\text{K}_3\text{PO}_4'
    steps:
      - eq: '\text{K}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\ \text{K}^+ + \text{PO}_4^{3-}'
        op: 'Sprawdzamy bilans ładunku'
        why: 'Indeks $3$ przy potasie staje się współczynnikiem przed $\text{K}^+$. Grupa $\text{PO}_4$ nie rozpada się na atomy – fosfor i tlen są w niej związane wiązaniami kowalencyjnymi, więc do roztworu przechodzi cały jon $\text{PO}_4^{3-}$.'
      - eq: '3 \cdot (+1) + (-3) = 0'
    final: '\text{K}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\ \text{K}^+ + \text{PO}_4^{3-}'
  - label: 'c) siarczan(VI) żelaza(III)'
    task: '\text{Fe}_2(\text{SO}_4)_3'
    steps:
      - eq: '\text{Fe}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Fe}^{3+} + 3\ \text{SO}_4^{2-}'
        op: 'Sprawdzamy bilans ładunku'
        why: 'Trzy aniony $\text{SO}_4^{2-}$ niosą razem ładunek $-6$. Sól jest obojętna, więc dwa kationy żelaza muszą razem mieć $+6$ – każdy $+3$. Zgadza się to z nazwą: żelazo(III).'
      - eq: '2 \cdot (+3) + 3 \cdot (-2) = 0'
    final: '\text{Fe}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Fe}^{3+} + 3\ \text{SO}_4^{2-}'
```

```reveal
title: 'Zadanie 2: Rola dipoli wody przy jonach o różnym znaku'
prompt: 'Wyjaśnij, którą stroną cząsteczki wody zwracają się ku kationom $\text{Cu}^{2+}$, a którą ku anionom $\text{SO}_4^{2-}$ w wodnym roztworze siarczanu(VI) miedzi(II). Co działoby się, gdyby zamiast wody użyć niepolarnej benzyny?'
hint: 'Przypomnij sobie znak ładunku cząstkowego na atomie tlenu i na atomach wodoru w cząsteczce $\text{H}_2\text{O}$.'
answer: 'Ku dodatniemu kationowi $\text{Cu}^{2+}$ dipole wody zwracają się biegunem ujemnym ($\delta^-$), czyli atomem tlenu. Ku ujemnemu anionowi $\text{SO}_4^{2-}$ zwracają się biegunem dodatnim ($\delta^+$), czyli atomami wodoru. Cząsteczki niepolarnej benzyny nie mają wyraźnych biegunów elektrycznych, dlatego nie potrafią silnie przyciągać jonów ani rozbić sieci krystalicznej – $\text{CuSO}_4$ w benzynie nie rozpuści się i nie ulegnie dysocjacji.'
```

## Sprawdź się

```quiz
title: 'Wiązanie jonowe i dysocjacja dipolowa'
questions:
  - question: 'Dlaczego kryształ chlorku sodu ($\text{NaCl}$) w temperaturze pokojowej jest kruchy i nie przewodzi prądu elektrycznego?'
    options:
      - text: 'Składa się z obojętnych atomów sodu i chloru, które w ogóle nie mają ładunku elektrycznego.'
        feedback: 'W krysztale $\text{NaCl}$ występują już naładowane jony $\text{Na}^+$ i $\text{Cl}^-$, a nie obojętne atomy.'
      - text: 'Jony są sztywno unieruchomione w sieci krystalicznej, a przesunięcie warstw po uderzeniu wywołuje odpychanie jednoimiennych ładunków.'
        correct: true
      - text: 'W krysztale występują wyłącznie wiązania kowalencyjne niespolaryzowane.'
        feedback: 'Między $\text{Na}^+$ i $\text{Cl}^-$ działa elektrostatyczne wiązanie jonowe.'
      - text: 'Cząsteczki $\text{NaCl}$ są zbyt ciężkie, by przewodzić prąd.'
        feedback: 'Kryształ nie zawiera pojedynczych cząsteczek, a o przewodnictwie decyduje swoboda ruchu jonów, nie ich masa.'
    explanation: 'W stałym krysztale jony są uwięzione w węzłach sieci (brak swobodnych nośników prądu), a uderzenie zbliża do siebie jony tego samego znaku, co natychmiast rozrywa kryształ.'

  - question: 'W jaki sposób cząsteczki wody (dipole elektryczne) tworzą otoczkę hydratacyjną wokół anionu chlorkowego $\text{Cl}^-$?'
    options:
      - text: 'Zwracają się w jego stronę atomem tlenu (biegunem $\delta^-$).'
        feedback: 'Dwa ładunki ujemne ($\text{Cl}^-$ oraz $\delta^-$ na tlenie) odpychają się, a nie przyciągają.'
      - text: 'Zwracają się w jego stronę atomami wodoru (biegunem $\delta^+$).'
        correct: true
      - text: 'Ustawiają się całkowicie losowo, ponieważ ładunki cząstkowe nie oddziałują z jonami.'
        feedback: 'To właśnie przyciąganie elektrostatyczne między jonem a przeciwnym biegunem dipola wody napędza dysocjację.'
      - text: 'Rozrywają wiązania $\text{O-H}$ i przyłączają sam wodór do chloru.'
        feedback: 'Podczas hydratacji cząsteczki wody pozostają w całości – oddziałują z jonem elektrostatycznie.'
    explanation: 'Ujemny anion $\text{Cl}^-$ przyciąga dodatnie bieguny ($\delta^+$) dipoli wody, czyli atomy wodoru.'

  - question: 'Które równanie dysocjacji elektrolitycznej siarczanu(VI) glinu jest zapisane poprawnie?'
    options:
      - text: '$\text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} \text{Al}_2^{3+} + (\text{SO}_4)_3^{2-}$'
        feedback: 'Liczbę powstających jonów zapisujemy jako współczynnik przed jonem, a nie jako indeks dolny.'
      - text: '$\text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Al}^{3+} + 3\ \text{S}^{6+} + 12\ \text{O}^{2-}$'
        feedback: 'Anion wieloatomowy $\text{SO}_4^{2-}$ jest trwały i przechodzi do roztworu w całości.'
      - text: '$\text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Al}^{3+} + 3\ \text{SO}_4^{2-}$'
        correct: true
      - text: '$\text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\ \text{Al}^{2+} + 3\ \text{SO}_4^{3-}$'
        feedback: 'Sprawdź ładunki: glin tworzy kation $\text{Al}^{3+}$, a reszta siarczanowa(VI) ma ładunek $-2$ ($\text{SO}_4^{2-}$).'
    explanation: 'Z jednej jednostki wzoru $\text{Al}_2(\text{SO}_4)_3$ powstają $2$ kationy $\text{Al}^{3+}$ ($+6$) i $3$ aniony $\text{SO}_4^{2-}$ ($-6$); bilans ładunku wynosi $0$.'

  - question: 'Do dwóch zlewek z wodą destylowaną wsypano: do pierwszej łyżeczkę chlorku potasu ($\text{KCl}$), a do drugiej łyżeczkę cukru (sacharozy). Który roztwór przewodzi prąd elektryczny i dlaczego?'
    options:
      - text: 'Oba roztwory, ponieważ obie substancje całkowicie się rozpuściły.'
        feedback: 'Samo rozpuszczenie nie wystarcza – do przewodzenia prądu potrzebne są swobodne jony.'
      - text: 'Tylko roztwór $\text{KCl}$, ponieważ uległ on dysocjacji elektrolitycznej na swobodne jony $\text{K}^+$ i $\text{Cl}^-$.'
        correct: true
      - text: 'Tylko roztwór cukru, ponieważ cząsteczki cukru są większe i przenoszą więcej ładunku.'
        feedback: 'Cząsteczki sacharozy są elektrycznie obojętne, więc nie mogą przenosić prądu.'
      - text: 'Żaden roztwór, ponieważ woda destylowana blokuje ruch wszystkich jonów.'
        feedback: 'Woda destylowana niemal nie ma własnych jonów, ale doskonale umożliwia ruch jonów pochodzących z rozpuszczonej soli.'
    explanation: 'Chlorek potasu jest elektrolitem – dysocjuje w wodzie na swobodne jony. Sacharoza jest nieelektrolitem.'

  - question: 'Ile łącznie jonów powstaje w wyniku całkowitej dysocjacji jednej jednostki wzoru chlorku żelaza(III) ($\text{FeCl}_3$)?'
    options:
      - text: '$2$ jony: jeden $\text{Fe}^{3+}$ i jeden $\text{Cl}_3^-$'
        feedback: 'Nie istnieje anion $\text{Cl}_3^-$; chlor tworzy trzy osobne aniony chlorkowe $\text{Cl}^-$.'
      - text: '$3$ jony: jeden $\text{Fe}^{2+}$ i dwa $\text{Cl}^-$'
        feedback: 'We wzorze $\text{FeCl}_3$ są trzy atomy chloru, więc ładunek żelaza wynosi $+3$, a jonów $\text{Cl}^-$ powstaje trzy.'
      - text: '$4$ jony: jeden $\text{Fe}^{3+}$ i trzy $\text{Cl}^-$'
        correct: true
      - text: '$6$ jonów: trzy $\text{Fe}^+$ i trzy $\text{Cl}^-$'
        feedback: 'W $\text{FeCl}_3$ na jeden jon żelaza przypadają trzy jony chlorkowe.'
    explanation: |
      Równanie dysocjacji chlorku żelaza(III) ma postać:

      $$
      \text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\ \text{Cl}^-
      $$

      Z jednej jednostki wzoru powstają więc $1 + 3 = 4$ jony.
```

## Podsumowanie

- **Wiązanie jonowe** to wielokierunkowe przyciąganie elektrostatyczne między dodatnimi kationami a ujemnymi anionami, które tworzy sztywną **sieć krystaliczną** (bez pojedynczych cząsteczek).
- Wysokie temperatury topnienia, kruchość i brak przewodnictwa prądu w stanie stałym wynikają z unieruchomienia jonów w krysztale; po stopieniu lub rozpuszczeniu w wodzie jony stają się ruchliwe i przewodzą prąd.
- **Dipole wody** rozbijają sieć krystaliczną przez współpracę wielu cząsteczek naraz: atomy tlenu ($\delta^-$) otaczają kationy, a atomy wodoru ($\delta^+$) otaczają aniony, tworząc **otoczki hydratacyjne**.
- **Dysocjacja elektrolityczna** rozpuszczalnych soli i wodorotlenków dostarcza swobodnych jonów, a w jej równaniu zawsze musi się zgadzać zarówno liczba atomów, jak i **bilans ładunku** (suma ładunków równa $0$).
- Aniony wieloatomowe ($\text{OH}^-$, $\text{NO}_3^-$, $\text{SO}_4^{2-}$, $\text{CO}_3^{2-}$) przechodzą do roztworu w całości, a liczbę jonów zapisujemy zawsze jako współczynnik przed symbolem jonu.
