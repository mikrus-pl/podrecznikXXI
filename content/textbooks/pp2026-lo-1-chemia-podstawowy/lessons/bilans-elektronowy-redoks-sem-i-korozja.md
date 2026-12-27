---
title: "Bilans elektronowy redoks, obliczanie SEM ogniw i korozja elektrochemiczna"
requirements: ["VIII.4", "IX.3", "IX.5"]
minutes: 45
status: recenzja
goals:
  - 'dobierzesz współczynniki stechiometryczne w cząsteczkowych równaniach reakcji redoks metodą bilansu elektronowego,'
  - 'obliczysz standardową siłę elektromotoryczną (SEM°) ogniwa galwanicznego zbudowanego z półogniw metalicznych I rodzaju,'
  - 'wyjaśnisz elektrochemiczny mechanizm korozji stali i żeliwa,'
  - 'porównasz skuteczność metod ochrony metali przed korozją, w tym powłok cynkowych i cynowych.'
keywords: [bilans elektronowy, reakcja redoks, SEM, siła elektromotoryczna, potencjał standardowy, korozja elektrochemiczna, ochrona przed korozją]
---

## Dlaczego zarysowana blacha ocynkowana nie rdzewieje, a puszka ocynowana tak?

Dwa stalowe dachy zarysowano głęboko aż do gołego żelaza, a następnego dnia spadł deszcz. Pierwszy dach pokryto wcześniej cynkiem, a drugi cyną. Po kilku tygodniach w rysie dachu ocynowanego rozwija się głęboki rdzawy wżer, podczas gdy stal w rysie dachu ocynkowanego pozostaje nienaruszona.

To samo zjawisko odpowiada za działanie baterii w pilocie, ochronę stalowych kadłubów statków przed słoną wodą oraz wytop żelaza w hutach. Zrozumienie wymiany elektronów i napięcia ogniw wyjaśni, dlaczego niektóre metale niszczą się w wilgoci i jak temu skutecznie zapobiegać. Te umiejętności przydadzą Ci się w kolejnej lekcji o ochronie aluminium, w technice oraz przy rozwiązywaniu trudniejszych równań reakcji.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja wykorzystuje pojęcie stopni utlenienia, szeregu aktywności metali oraz budowy ogniwa galwanicznego. Otwórz kartę, jeśli chcesz odświeżyć wcześniejsze tematy.'
tabs:
  - label: 'Stopnie utlenienia, utlenianie i redukcja'
    text: 'Utlenianie to oddawanie elektronów (wzrost stopnia utlenienia), a redukcja to przyjmowanie elektronów (spadek stopnia utlenienia). Pierwiastek wolny ma zawsze stopień utlenienia $0$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do lekcji o stopniach utlenienia'
  - label: 'Szereg elektrochemiczny metali'
    text: 'Aktywniejsze metale chętniej oddają elektrony niż metale szlachetniejsze, co decyduje o kierunku reakcji wypierania i o biegunach ogniwa.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-aktywnosc-metali-i-szereg
    linkLabel: 'Wróć do lekcji o szeregu aktywności'
  - label: 'Anoda, katoda i ogniwo galwaniczne'
    text: 'W ogniwie galwanicznym na anodzie (biegun ujemny) zachodzi utlenianie, a na katodzie (biegun dodatni) zachodzi redukcja. Elektrony płyną przewodem od anody do katody.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: 'Wróć do lekcji o ogniwie'
```

## Bilans elektronowy w równaniach cząsteczkowych

W każdej reakcji utleniania i redukcji obowiązuje żelazna zasada księgowości elektronów: **łączna liczba elektronów oddanych przez reduktor musi być równa łącznej liczbie elektronów przyjętych przez utleniacz**.

Metodę dobierania współczynników w równaniach redoks opartą na wyrównaniu tej liczby elektronów nazywamy **bilansem elektronowym**. Bilans elektronowy **nie jest** zgadywaniem współczynników „na oko” i **nie zwalnia** z końcowego sprawdzenia bilansu wszystkich atomów, w tym wodoru oraz tlenu.

```steps
title: 'Pięć kroków metody bilansu elektronowego'
steps:
  - icon: '1️⃣'
    title: 'Ustal stopnie utlenienia pierwiastków'
    text: 'Wypisz stopnie utlenienia nad symbolami pierwiastków po obu stronach schematu. Pamiętaj o stałych regułach: wolny pierwiastek ma $0$, tlen zwykle $-\text{II}$, wodór w związkach z niemetalami $+\text{I}$, a suma stopni utlenienia w obojętnej cząsteczce wynosi $0$.'
  - icon: '2️⃣'
    title: 'Wskaż pierwiastki zmieniające stopień utlenienia'
    text: 'Znajdź jeden pierwiastek, którego stopień utlenienia wzrósł (utlenianie), oraz drugi, którego stopień utlenienia zmalał (redukcja).'
  - icon: '3️⃣'
    title: 'Zapisz równania połówkowe wymiany elektronów'
    text: 'Wypisz liczbę elektronów oddanych i przyjętych dla jednego atomu (lub cząsteczki dwuatomowej, np. $\text{Cl}_2$ lub $\text{O}_2$).'
  - icon: '4️⃣'
    title: 'Wyrównaj liczbę elektronów przez najmniejszą wspólną wielokrotność'
    text: 'Pomnóż oba zapisy przez najmniejsze liczby całkowite tak, aby liczba elektronów oddanych zrównała się z liczbą elektronów przyjętych.'
  - icon: '5️⃣'
    title: 'Przenieś współczynniki i uzgodnij pozostałe atomy'
    text: 'Wpisz wyznaczone współczynniki przed odpowiednie wzory w równaniu, a na końcu uzgodnij atomy niebiorące udziału w wymianie elektronów (zwykle najpierw wodór, a tlen służy jako sprawdzenie).'
done: 'Znam algorytm bilansu elektronowego'
```

Prześledźmy metodę bilansu elektronowego na przykładzie reakcji miedzi ze stężonym kwasem azotowym(V) (kolejne równanie zbilansujesz samodzielnie w zadaniu pod koniec lekcji).

```derivation
title: 'Przykład 1: Bilansowanie reakcji miedzi ze stężonym kwasem azotowym(V)'
intro: 'Schemat reakcji: $\text{Cu} + \text{HNO}_3 \to \text{Cu(NO}_3)_2 + \text{NO}_2 + \text{H}_2\text{O}$. Szukane: współczynniki stechiometryczne.'
idea: 'Wyznaczamy stopnie utlenienia miedzi i azotu, wyrównujemy liczbę wymienianych elektronów, a na końcu dobieramy łączną liczbę cząsteczek kwasu i wody.'
steps:
  - eq: '\overset{0}{\text{Cu}} + \text{H}\overset{+\text{V}}{\text{N}}\text{O}_3 \to \overset{+\text{II}}{\text{Cu}}(\overset{+\text{V}}{\text{N}}\text{O}_3)_2 + \overset{+\text{IV}}{\text{N}}\text{O}_2 + \text{H}_2\text{O}'
    op: 'Ustalamy stopnie utlenienia zmieniających się pierwiastków'
    why: 'Miedź przechodzi z $0$ na $+\text{II}$ (utlenianie), a część atomów azotu przechodzi z $+\text{V}$ na $+\text{IV}$ w $\text{NO}_2$ (redukcja). Azot w soli $\text{Cu(NO}_3)_2$ pozostaje na $+\text{V}$.'
  - eq: '\overset{0}{\text{Cu}} \to \overset{+\text{II}}{\text{Cu}} + 2\text{e}^- \quad |\cdot 1'
    op: 'Zapisujemy proces utleniania miedzi'
    why: 'Jeden atom miedzi oddaje dokładnie $2$ elektrony.'
  - eq: '\overset{+\text{V}}{\text{N}} + 1\text{e}^- \to \overset{+\text{IV}}{\text{N}} \quad |\cdot 2'
    op: 'Zapisujemy proces redukcji azotu i wyrównujemy elektrony'
    why: 'Najmniejsza wspólna wielokrotność liczb $2$ i $1$ to $2$, więc na $1$ atom $\text{Cu}$ przypadają $2$ cząsteczki $\text{NO}_2$.'
  - eq: '1\text{Cu} + 4\text{HNO}_3 \to 1\text{Cu(NO}_3)_2 + 2\text{NO}_2 + 2\text{H}_2\text{O}'
    op: 'Dobieramy liczbę cząsteczek $\text{HNO}_3$ i $\text{H}_2\text{O}$'
    why: 'Po prawej stronie mamy łącznie $4$ atomy azotu ($2$ w soli + $2$ w $\text{NO}_2$), więc wpisujemy $4\text{HNO}_3$. Cztery atomy wodoru dają $2\text{H}_2\text{O}$. Sprawdzenie tlenu: $4 \cdot 3 = 12$ po lewej oraz $6 + 4 + 2 = 12$ po prawej.'
final: '\text{Cu} + 4\text{HNO}_3 \to \text{Cu(NO}_3)_2 + 2\text{NO}_2\uparrow + 2\text{H}_2\text{O}'
result: 'Poprawne współczynniki to $1, 4, 1, 2, 2$. Zwróć uwagę, że $2$ cząsteczki $\text{HNO}_3$ pełnią rolę utleniacza, a pozostałe $2$ dostarczają jonów $\text{NO}_3^-$ do utworzenia soli.'
```

```scene
model: chemia/wymiana-elektronow
title: Jak wyrównać trójki i pary elektronów?
experiment: Wypróbuj wszystkie trzy liczby atomów Al. Kiedy da się rozdzielić elektrony bez reszty? Dlaczego?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Atomy Al
    type: choice
    value: 1
    options:
      - value: 1
        label: 1 Al
      - value: 2
        label: 2 Al
      - value: 3
        label: 3 Al
  - id: miedz
    type: slider
    label: Jony Cu²⁺
    min: 0
    max: 4
    value: 0
    step: 1
steps:
  - state:
      wartosc: 1
    title: Czy jeden atom wystarczy?
    text: Zacznij od jednego jonu miedzi, potem dodaj drugi. Wykrzyknik oznacza wolny elektron w bilansie, a znak zapytania puste miejsce. Czy udało się uniknąć obu?
  - state:
      wartosc: 2
    title: Zamień trójki na pary
    text: Dwa atomy Al oddają łącznie sześć elektronów. Przewidź, ile par z nich powstanie. Dopasuj liczbę jonów miedzi tak, żeby każda kropka miała swoje miejsce.
  - state:
      wartosc: 3
    title: Sprawdź własną regułę
    text: Trzy atomy Al oddają dziewięć elektronów. Co przeszkadza w dobraniu pełnych par? Wróć do najmniejszej liczby atomów, przy której udało się wyrównać bilans.
caption: Każda ramka Al zawiera trzy elektrony. Ustaw suwakiem, ile jonów Cu²⁺ ma je przyjąć. Każdy ma dwa miejsca.
```

## Obliczanie siły elektromotorycznej ($\text{SEM}^\circ$) ogniwa galwanicznego

Podstawową częścią każdego ogniwa jest **półogniwo**. **Półogniwo metaliczne I rodzaju** tworzy płytka metalu zanurzona w roztworze soli zawierającym jony tego metalu (np. $\text{Zn} | \text{Zn}^{2+}$). Pojedyncze półogniwo **nie wytwarza** jednak stałego prądu elektrycznego – do przepływu elektronów zawsze potrzebujemy pary dwóch różnych półogniw.

Każde półogniwo ma w warunkach standardowych ściśle określoną wartość **potencjału standardowego $E^\circ$** wyrażoną w woltach ($\text{V}$). Wartości te odczytujemy z tablicy szeregu elektrochemicznego. Gdy łączymy dwa różne półogniwa w ogniwo galwaniczne, o ich roli decyduje porównanie potencjałów.

- Półogniwo o **niższym potencjale $E^\circ$** staje się **anodą ($-$)** – zachodzi na nim utlenianie (metal roztwarza się i oddaje elektrony).
- Półogniwo o **wyższym potencjale $E^\circ$** staje się **katodą ($+$)** – zachodzi na nim redukcja (kationy z roztworu przyjmują elektrony i osadzają się na elektrodzie).

Maksymalne napięcie, jakie ogniwo wytwarza bez obciążenia (w obwodzie otwartym), nazywamy **siłą elektromotoryczną (SEM)**. Mimo historycznej nazwy „siła”, SEM **nie jest** siłą mechaniczną wyrażoną w niutonach, lecz napięciem elektrycznym mierzonym w woltach ($\text{V}$).

```callout
kind: definicja
title: 'Wzór na standardową siłę elektromotoryczną ogniwa (SEM°)'
text: 'Standardowa siła elektromotoryczna ogniwa ($\text{SEM}^\circ$) to różnica między potencjałem standardowym katody a potencjałem standardowym anody: $\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}}$. Wartość $\text{SEM}^\circ$ działającego ogniwa jest zawsze dodatnia.'
```

```callout
kind: uwaga
title: 'Potencjałów standardowych NIGDY nie mnożymy przez współczynniki!'
text: 'Nawet jeśli w równaniu sumarycznym ogniwa pojawia się współczynnik $2$ (np. $2\text{Ag}^+ + \text{Cu} \to 2\text{Ag} + \text{Cu}^{2+}$), potencjał standardowy $E^\circ(\text{Ag}^+/\text{Ag}) = +0{,}80\ \text{V}$ wstawiamy do wzoru na $\text{SEM}^\circ$ dokładnie raz, bez mnożenia przez $2$.'
```

```scene
model: chemia/redoks-potencjaly
title: 'Szereg potencjałów standardowych i obliczanie SEM° ogniwa'
caption: 'Wybieraj różne pary półogniw metalicznych (p1 i p2). Sprawdź, która elektroda zostaje anodą, jak płyną elektrony oraz jak obliczyć SEM°.'
height: 500
start: steps
params: { tryb: ogniwo, p1: zn, p2: cu }
controls:
  - id: p1
    label: 'Pierwsze półogniwo'
    type: choice
    options:
      - { value: mg, label: 'Mg²⁺/Mg (−2,37 V)' }
      - { value: al, label: 'Al³⁺/Al (−1,66 V)' }
      - { value: zn, label: 'Zn²⁺/Zn (−0,76 V)' }
      - { value: fe, label: 'Fe²⁺/Fe (−0,44 V)' }
      - { value: cu, label: 'Cu²⁺/Cu (+0,34 V)' }
  - id: p2
    label: 'Drugie półogniwo'
    type: choice
    options:
      - { value: cu, label: 'Cu²⁺/Cu (+0,34 V)' }
      - { value: ag, label: 'Ag⁺/Ag (+0,80 V)' }
      - { value: ni, label: 'Ni²⁺/Ni (−0,25 V)' }
      - { value: fe, label: 'Fe²⁺/Fe (−0,44 V)' }
steps:
  - title: 'Klasyczne ogniwo Daniella: Zn i Cu'
    text: 'Cynk ma niższy potencjał ($-0{,}76\ \text{V}$) niż miedź ($+0{,}34\ \text{V}$), więc cynk jest anodą, a miedź katodą. $\text{SEM}^\circ = 0{,}34 - (-0{,}76) = 1{,}10\ \text{V}$.'
    focus: os
    state: { tryb: ogniwo, p1: zn, p2: cu }
  - title: 'Ogniwo miedziano-srebrowe: miedź staje się anodą'
    text: 'W parze ze srebrem ($+0{,}80\ \text{V}$) miedź ($+0{,}34\ \text{V}$) ma niższy potencjał i tym razem pełni rolę anody. Mimo współczynnika $2$ przy srebrze, $\text{SEM}^\circ = 0{,}80 - 0{,}34 = 0{,}46\ \text{V}$.'
    focus: rownania
    state: { tryb: ogniwo, p1: cu, p2: ag }
  - title: 'Ogniwo magnezowo-srebrowe – duże napięcie'
    text: 'Im dalej od siebie leżą dwa półogniwa na pionowej osi potencjałów, tym wyższą $\text{SEM}^\circ$ daje ogniwo. Dla magnezu i srebra wynosi ona aż $3{,}17\ \text{V}$.'
    focus: ogniwo
    state: { tryb: ogniwo, p1: mg, p2: ag }
parts:
  - id: os
    name: 'Oś potencjałów standardowych E°'
    text: 'Odległość pionowa między wybranymi półogniwami na osi jest równa $\text{SEM}^\circ$ ogniwa.'
  - id: ogniwo
    name: 'Schemat działania ogniwa'
    text: 'Pokazuje anodę, katodę, kierunek ruchu elektronów w przewodzie i wędrówkę jonów przez klucz elektrolityczny.'
  - id: rownania
    name: 'Równania elektrodowe i wynik SEM°'
    text: 'Zestawienie reakcji na anodzie, katodzie, równania sumarycznego oraz rachunku $\text{SEM}^\circ$.'
```

```derivation
title: 'Przykład 2: Obliczanie SEM° ogniwa żelazowo-srebrowego'
intro: 'Dane: półogniwo $\text{Fe} | \text{Fe}^{2+}$ ($E^\circ = -0{,}44\ \text{V}$) oraz półogniwo $\text{Ag} | \text{Ag}^+$ ($E^\circ = +0{,}80\ \text{V}$). Szukane: wskazanie anody i katody oraz obliczenie $\text{SEM}^\circ$.'
idea: 'Porównujemy oba potencjały standardowe, przypisujemy niższy do anody, a wyższy do katody, po czym obliczamy ich różnicę.'
steps:
  - eq: 'E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\ \text{V} < E^\circ(\text{Ag}^+/\text{Ag}) = +0{,}80\ \text{V}'
    op: 'Wyznaczamy anodę i katodę'
    why: 'Żelazo ma niższy potencjał, więc jest anodą ($-$), na której zachodzi utlenianie ($\text{Fe} \to \text{Fe}^{2+} + 2\text{e}^-$). Srebro jest katodą ($+$).'
  - eq: '\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}} = 0{,}80\ \text{V} - (-0{,}44\ \text{V})'
    op: 'Podstawiamy potencjały do wzoru (bez mnożenia przez współczynniki)'
    why: 'Odejmowanie liczby ujemnej zamienia się w dodawanie, ponieważ oba półogniwa leżą po przeciwnych stronach zera na osi potencjałów.'
  - eq: '\text{SEM}^\circ = 0{,}80\ \text{V} + 0{,}44\ \text{V} = 1{,}24\ \text{V}'
    op: 'Obliczamy wartość końcową'
    why: 'Otrzymujemy dodatnie napięcie standardowe ogniwa.'
final: '\text{SEM}^\circ = 1{,}24\ \text{V}'
result: 'Anodą jest półogniwo żelazowe, katodą półogniwo srebrowe, a standardowa siła elektromotoryczna wynosi **$1{,}24\ \text{V}$**.'
```

## Korozja elektrochemiczna stali i sposoby ochrony metali

**Korozja elektrochemiczna** to samorzutne niszczenie metalu (szczególnie stali i żeliwa – stopów żelaza z węglem) pod wpływem wilgoci i rozpuszczonych elektrolitów, takich jak sól drogowa czy kwaśne opady. Na mokrej powierzchni stali powstają wtedy miliony mikroskopijnych ogniw galwanicznych. Korozja elektrochemiczna **nie jest** zwykłym ścieraniem mechanicznym ani samym utlenianiem w suchym powietrzu – do jej szybkiego biegu niezbędna jest przewodząca warstwa wilgoci z jonami.

W obszarze anodowym (zwykle w środku kropli wody lub w miejscu styku z bardziej szlachetnym metalem) żelazo ulega utlenieniu i przechodzi do roztworu:

$$
\text{Anoda } (-): \quad \text{Fe} \to \text{Fe}^{2+} + 2\text{e}^-
$$

Elektrony wędrują przez metal do obszarów katodowych (na brzegu kropli, gdzie łatwo dociera tlen z powietrza). W środowisku obojętnym tlen redukuje się z udziałem wody do jonów wodorotlenkowych:

$$
\text{Katoda } (+): \quad \text{O}_2 + 2\text{H}_2\text{O} + 4\text{e}^- \to 4\text{OH}^-
$$

Jony $\text{Fe}^{2+}$ łączą się z jonami $\text{OH}^-$ i pod wpływem tlenu z powietrza utleniają się dalej, tworząc kruchy, porowaty, czerwonobrunatny osad uwodnionych tlenków i wodorotlenków żelaza(III) – **rdzę** (w przybliżeniu $\text{Fe}_2\text{O}_3 \cdot n\text{H}_2\text{O}$). Rdza nie uszczelnia powierzchni, więc niszczenie postępuje w głąb stali.

```scene
model: chemia/korozja-powloki
title: 'Korozja pod kroplą wody: goła stal, blacha ocynkowana i ocynowana'
caption: 'Przełączaj rodzaj powłoki oraz środowisko kropli i kliknij Uruchom, aby obserwować kierunek przepływu elektronów i powstawanie rdzy.'
height: 500
start: steps
params: { powloka: zn, srodowisko: obojetne, etap: 1 }
controls:
  - id: powloka
    label: 'Rodzaj blachy'
    type: choice
    options:
      - { value: brak, label: 'Goła stal' }
      - { value: zn, label: 'Blacha ocynkowana (Zn na Fe)' }
      - { value: sn, label: 'Blacha ocynowana (Sn na Fe)' }
  - id: srodowisko
    label: 'Środowisko kropli'
    type: choice
    options:
      - { value: obojetne, label: 'Obojętne (woda + tlen)' }
      - { value: kwasowe, label: 'Kwasowe (kwaśny opad)' }
steps:
  - title: 'Zarysowana blacha ocynkowana – cynk poświęca się za stal'
    text: 'Cynk ma niższy potencjał ($-0{,}76\ \text{V}$) niż żelazo ($-0{,}44\ \text{V}$). W mikroogniwie anodą jest cynk wokół rysy – to on ulega powolnemu utlenianiu, a odsłonięta stal pozostaje katodą i **nie rdzewieje**.'
    focus: blacha
    state: { powloka: zn, srodowisko: obojetne, etap: 1 }
  - title: 'Zarysowana blacha ocynowana – gwałtowny wżer w stali'
    text: 'Cyna ma wyższy potencjał ($-0{,}14\ \text{V}$) niż żelazo ($-0{,}44\ \text{V}$). Po uszkodzeniu powłoki anodą staje się odsłonięte żelazo w rysie – korozja zachodzi szybciej niż na gołej stali.'
    focus: potencjaly
    state: { powloka: sn, srodowisko: obojetne, etap: 1 }
  - title: 'Goła stal w środowisku kwaśnym'
    text: 'W środowisku kwaśnym (np. kwaśny deszcz) na katodzie dodatkowo redukują się jony $\text{H}^+$ z wydzieleniem wodoru, co bardzo przyspiesza rdzewienie.'
    focus: rownania
    state: { powloka: brak, srodowisko: kwasowe, etap: 1 }
parts:
  - id: potencjaly
    name: 'Porównanie potencjałów E°'
    text: 'Metal o niższym potencjale standardowym staje się anodą i ulega roztwarzaniu.'
  - id: kropla
    name: 'Kropla elektrolitu'
    text: 'Przewodzi jony między anodą a katodą; rozpuszczony tlen lub jony $\text{H}^+$ pełnią rolę depolaryzatora.'
  - id: blacha
    name: 'Przekrój blachy stalowej z powłoką'
    text: 'Pokazuje miejsce roztwarzania anody oraz ewentualne powstawanie rdzawego wżeru.'
  - id: rownania
    name: 'Równania mikroogniwa'
    text: 'Procesy zachodzące na anodzie i katodzie w wybranym układzie.'
```

Jak chronimy konstrukcje stalowe przed korozją elektrochemiczną? Inżynierowie stosują pięć głównych metod ochrony.

- **Powłoki izolujące (niemetaliczne):** farby, lakiery, emalie, smary oraz tworzywa sztuczne odcinają dostęp wody i tlenu.
- **Powłoki metaliczne anodowe (np. cynkowanie stali):** metal aktywniejszy od żelaza chroni stal nawet po zarysowaniu powłoki.
- **Powłoki metaliczne katodowe (np. cynowanie, chromowanie):** chronią stal wyłącznie dopóki pozostają całkowicie szczelne.
- **Ochrona katodowa (protektorowa):** bloki aktywniejszego metalu (np. magnezu lub cynku) przykręcone do kadłuba statku lub rurociągu stają się anodą i zużywają się zamiast stali.
- **Dodatki stopowe:** **stale nierdzewne** (z dodatkiem chromu i niklu) pokrywają się cienką, szczelną warstwą tlenku chroniącą przed dalszym utlenianiem.

```reveal
title: 'Zadanie do przećwiczenia: Dobierz współczynniki metodą bilansu elektronowego'
prompt: 'Dobierz współczynniki stechiometryczne metodą bilansu elektronowego w cząsteczkowym schemacie reakcji: $\text{Fe}_2\text{O}_3 + \text{CO} \to \text{Fe} + \text{CO}_2$.'
hint: 'Wyznacz stopień utlenienia żelaza w $\text{Fe}_2\text{O}_3$ oraz węgla w $\text{CO}$ i $\text{CO}_2$.'
steps:
  - eq: '\overset{+\text{III}}{\text{Fe}}_2\text{O}_3 + \overset{+\text{II}}{\text{C}}\text{O} \to \overset{0}{\text{Fe}} + \overset{+\text{IV}}{\text{C}}\text{O}_2'
    op: 'Wypisujemy stopnie utlenienia żelaza i węgla'
    why: 'Żelazo redukuje się z $+\text{III}$ do $0$, a węgiel utlenia się z $+\text{II}$ do $+\text{IV}$.'
  - eq: '\overset{+\text{III}}{\text{Fe}} + 3\text{e}^- \to \overset{0}{\text{Fe}} \quad |\cdot 2'
    op: 'Zapisujemy redukcję żelaza'
    why: 'Każdy atom żelaza przyjmuje $3$ elektrony.'
  - eq: '\overset{+\text{II}}{\text{C}} \to \overset{+\text{IV}}{\text{C}} + 2\text{e}^- \quad |\cdot 3'
    op: 'Zapisujemy utlenianie węgla i wyrównujemy elektrony ($\text{NWW}(3, 2) = 6$)'
    why: 'Na $2$ atomy żelaza (czyli jedną jednostkę $\text{Fe}_2\text{O}_3$) przypadają $3$ atomy węgla.'
  - eq: '\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2'
    op: 'Wpisujemy współczynniki i sprawdzamy bilans tlenu ($3 + 3 = 6$ po obu stronach)'
    why: 'Wszystkie atomy żelaza, węgla i tlenu zgadzają się po obu stronach równania.'
final: '\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2'
result: 'Zbilansowane równanie redukcji rudy żelaza w wielkim piecu to **$\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2$**.'
```

## Sprawdź się

```quiz
title: 'Bilans redoks, SEM i korozja'
questions:
  - question: 'Jakie są poprawne współczynniki w równaniu reakcji $\text{Al} + \text{Cl}_2 \to \text{AlCl}_3$ uzgodnionym metodą bilansu elektronowego?'
    options:
      - text: '$1, 1, 1$'
        feedback: 'Nie zgadza się ani liczba atomów chloru, ani bilans elektronów.'
      - text: '$2, 3, 2$'
        correct: true
      - text: '$3, 2, 3$'
        feedback: 'Po lewej byłyby $4$ atomy chloru, a po prawej aż $9$.'
      - text: '$1, 3, 1$'
        feedback: 'Po lewej byłoby $6$ atomów chloru, a po prawej $3$.'
    explanation: 'Atom $\text{Al}$ oddaje $3\text{e}^-$, a cząsteczka $\text{Cl}_2$ przyjmuje $2\text{e}^-$. Z $\text{NWW}(3, 2) = 6$ otrzymujemy $2\text{Al} + 3\text{Cl}_2 \to 2\text{AlCl}_3$.'

  - question: 'Ogniwo galwaniczne zbudowano z półogniw $\text{Zn} | \text{Zn}^{2+}$ ($E^\circ = -0{,}76\ \text{V}$) oraz $\text{Ag} | \text{Ag}^+$ ($E^\circ = +0{,}80\ \text{V}$). Ile wynosi jego $\text{SEM}^\circ$?'
    options:
      - text: '$0{,}04\ \text{V}$'
        feedback: 'Dodano liczby ze znakiem zamiast odjąć potencjał anody od potencjału katody.'
      - text: '$1{,}56\ \text{V}$'
        correct: true
      - text: '$2{,}36\ \text{V}$'
        feedback: 'Potencjału katody srebrowej nie wolno mnożyć przez współczynnik $2$!'
      - text: '$-1{,}56\ \text{V}$'
        feedback: 'Odjęto potencjał katody od potencjału anody – $\text{SEM}^\circ$ działającego ogniwa jest zawsze dodatnia.'
    explanation: 'Katodą jest srebro ($+0{,}80\ \text{V}$), a anodą cynk ($-0{,}76\ \text{V}$). Stąd $\text{SEM}^\circ = 0{,}80 - (-0{,}76) = 1{,}56\ \text{V}$.'

  - question: 'Dlaczego do stalowego kadłuba statku morskiego przykręca się bloki cynku lub magnezu (protektory)?'
    options:
      - text: 'Ponieważ cynk i magnez mają wyższy potencjał standardowy niż żelazo i przejmują rolę katody.'
        feedback: 'Cynk ($-0{,}76\ \text{V}$) i magnez ($-2{,}37\ \text{V}$) mają potencjał znacznie niższy niż żelazo ($-0{,}44\ \text{V}$).'
      - text: 'Ponieważ cynk i magnez mają niższy potencjał standardowy niż żelazo, więc stają się anodą i ulegają utlenianiu zamiast stali.'
        correct: true
      - text: 'Ponieważ cynk tworzy na całym kadłubie szczelną warstwę farby olejnej.'
        feedback: 'Ochrona protektorowa działa elektrochemicznie przez kontakt metaliczny w wodzie morskiej, bez malowania.'
      - text: 'Ponieważ magnez zmniejsza zasolenie wody morskiej wokół statku.'
        feedback: 'Protektor nie zmienia składu oceanu – przejmuje jedynie rolę anody w mikroogniwach korozyjnych.'
    explanation: 'Aktywniejszy metal (o niższym $E^\circ$) oddaje elektrony stali, czyniąc stalowy kadłub katodą odporną na roztwarzanie.'

  - question: 'Dlaczego uszkodzenie (rysa) w powłoce cynowej na stali jest groźniejsze niż taka sama rysa w powłoce cynkowej?'
    options:
      - text: 'Cyna jest szlachetniejsza od żelaza ($E^\circ_{\text{Sn}} > E^\circ_{\text{Fe}}$), więc po zarysowaniu to żelazo staje się anodą i szybko koroduje.'
        correct: true
      - text: 'Cyna reaguje wybuchowo z wodą deszczową.'
        feedback: 'Cyna jest metalem mało aktywnym i nie reaguje z wodą.'
      - text: 'Cynk nie przewodzi prądu elektrycznego.'
        feedback: 'Cynk jest metalem dobrze przewodzącym prąd elektryczny.'
      - text: 'W rysie blachy ocynowanej nie ma dostępu do tlenu.'
        feedback: 'Tlen dociera do całej kropli na powierzchni powłoki cynowej, co właśnie napędza proces katodowy.'
    explanation: 'Cyna ma wyższy potencjał ($-0{,}14\ \text{V}$) niż żelazo ($-0{,}44\ \text{V}$), więc w kontakcie z elektrolitem przyspiesza anodowe utlenianie odsłoniętej stali.'
```

## Podsumowanie

- W metodzie **bilansu elektronowego** wyrównujemy liczbę elektronów oddanych przez reduktor i przyjętych przez utleniacz, a na końcu uzgadniamy pozostałe atomy.
- **Standardową SEM ogniwa** obliczamy ze wzoru $\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}}$, pamiętając, że anodą jest półogniwo o niższym potencjale, a wartości $E^\circ$ nigdy nie mnożymy przez współczynniki równania.
- **Korozja elektrochemiczna stali** polega na działaniu mikroogniw: żelazo utlenia się na anodzie ($\text{Fe} \to \text{Fe}^{2+} + 2\text{e}^-$), a na katodzie redukuje się tlen z wody do $\text{OH}^-$, co prowadzi do powstania kruchej rdzy.
- Stal chronimy za pomocą powłok izolujących, powłok metalicznych (cynk chroni stal nawet po zarysowaniu jako anoda, a cyna tylko gdy jest szczelna), ochrony protektorowej (katodowej) oraz dodatków stopowych (stal nierdzewna).
