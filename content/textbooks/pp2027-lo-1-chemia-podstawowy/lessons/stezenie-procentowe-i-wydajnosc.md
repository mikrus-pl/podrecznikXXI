---
title: "Roztwory do syntezy i wydajność reakcji chemicznej"
requirements: ["II.1", "II.8", "II.12"]
minutes: 45
status: szkic
goals:
  - 'przeliczysz wyznaczoną stechiometrycznie masę substratu na masę roztworu o zadanym stężeniu procentowym oraz objętość potrzebnej wody,'
  - 'zaplanujesz poprawne i bezpieczne przygotowanie roztworu laboratoryjnego z uwzględnieniem dokładności wagi i cylindra miarowego,'
  - 'obliczysz wydajność procesu chemicznego na podstawie masy rzeczywistej i masy teoretycznej produktu (oraz wyznaczysz jedną z mas, znając wydajność),'
  - 'zinterpretujesz, dlaczego rzeczywista wydajność jest zwykle mniejsza od 100% oraz jakie błędy pomiarowe kryją się za pozornym wynikiem powyżej 100%.'
keywords: [stężenie procentowe, masa roztworu, gęstość wody, wydajność reakcji, masa teoretyczna, masa rzeczywista, straty mechaniczne, suszenie do stałej masy]
---

## Z kartki obliczeń na stół laboratoryjny

Z poprzedniej lekcji wiesz już, że do otrzymania $4{,}0\ \text{g}$ czarnego tlenku miedzi(II) ($\text{CuO}$) potrzeba $8{,}0\ \text{g}$ bezwodnego $\text{CuSO}_4$ i $4{,}0\ \text{g}$ $\text{NaOH}$. Wyobraź sobie jednak, że wsypujesz oba suche proszki do jednej zlewki i mieszasz łyżeczką. Czy wytrąci się niebieski osad? Nie! W stanie stałym jony są uwięzione w sieciach krystalicznych – aby doszło do szybkiej reakcji strąceniowej, musimy najpierw **przygotować roztwory wodne** o odpowiednim stężeniu procentowym.

A potem przychodzi chwila prawdy. Przeprowadzamy syntezę, sączymy osad, prażymy go i ważymy gotowy produkt. Pierwszy zespół odczytuje na wadze $3{,}4\ \text{g}$ zamiast wyliczonych $4{,}0\ \text{g}$. Jeszcze większe zdziwienie budzi wynik sąsiedniego zespołu: $4{,}3\ \text{g}$ – więcej, niż pozwala teoria! Czy drugi zespół złamał prawo zachowania masy? Na tej lekcji nauczysz się precyzyjnie przygotowywać roztwory do syntezy oraz oceniać i diagnozować **wydajność reakcji chemicznej**.

## Od masy czystego substratu do roztworu w zlewce

Przypomnijmy fundamentalną definicję **stężenia procentowego** ($c_p$): określa ono, ile gramów substancji rozpuszczonej ($m_s$) znajduje się w $100\ \text{g}$ całego roztworu ($m_r$):

$$
c_p = \frac{m_s}{m_r} \cdot 100\%
$$

gdzie całkowita masa roztworu to suma masy substancji rozpuszczonej i masy wody:

$$
m_r = m_s + m_{\text{wody}}
$$

W laboratorium przed syntezą znamy zwykle **masę czystego substratu** ($m_s$, wyliczoną ze stechiometrii) oraz **wymagane stężenie** z instrukcji ($c_p$, np. $10\%$). Aby przygotować roztwór, przekształcamy wzór i obliczamy kolejno masę całego roztworu ($m_r$) oraz masę wody ($m_{\text{wody}}$):

$$
m_r = \frac{m_s}{c_p} \cdot 100\%
$$

$$
m_{\text{wody}} = m_r - m_s
$$

Skąd wziąć objętość wody do cylindra miarowego? W temperaturze pokojowej ($20\ ^\circ\text{C}$) gęstość wody destylowanej wynosi praktycznie dokładnie **$d_{\text{wody}} = 1{,}00\ \text{g/cm}^3$** (ściślej $0{,}998\ \text{g/cm}^3$). Dlatego $1{,}00\ \text{g}$ wody zajmuje objętość $1{,}00\ \text{cm}^3$ ($1{,}00\ \text{ml}$), co pozwala wygodnie odmierzać wodę cylindrem zamiast ją ważyć!

```derivation
title: 'Przykład – Obliczenia do 10% roztworu zawierającego 4,0 g NaOH'
intro: 'Zanim podejdziemy do wagi, przeliczamy masę czystego substratu ($m_s = 4{,}0\ \text{g}$) na masę całego roztworu i objętość potrzebnej wody destylowanej dla stężenia $c_p = 10\%$.'
steps:
  - label: 'Krok 1 – Wzór na masę całego roztworu'
    eq: 'm_r = \frac{m_s}{c_p} \cdot 100\%'
    op: 'Podstawiamy $m_s = 4{,}0\ \text{g}$ oraz $c_p = 10\%$'
    why: 'Wyznaczamy najpierw całkowitą masę roztworu (substancji razem z wodą), ponieważ stężenie procentowe odnosi się do masy całego roztworu.'
  - label: 'Krok 2 – Obliczenie masy roztworu'
    eq: 'm_r = \frac{4{,}0\ \text{g}}{10\%} \cdot 100\%'
    op: 'Skracamy procenty i obliczamy wartość liczbową'
    why: 'Iloraz $\frac{100\%}{10\%} = 10$, więc masa całego $10\%$ roztworu jest dziesięciokrotnością masy samej substancji.'
  - eq: 'm_r = 40\ \text{g}'
    op: 'Odejmujemy masę $\text{NaOH}$ od masy całego roztworu'
    why: 'Roztwór składa się z soli/zasady i wody ($m_r = m_s + m_{\text{wody}}$). Dolanie $40\ \text{g}$ wody dałoby zbyt rozcieńczony roztwór.'
  - label: 'Krok 3 – Masa wody destylowanej'
    eq: 'm_{\text{wody}} = 40\ \text{g} - 4{,}0\ \text{g} = 36\ \text{g}'
    op: 'Przeliczamy masę wody na objętość z gęstości $d_{\text{wody}} = 1{,}00\ \text{g/cm}^3$'
    why: 'W temperaturze pokojowej $1{,}00\ \text{g}$ wody zajmuje dokładnie $1{,}00\ \text{cm}^3$, dzięki czemu wodę możemy szybko odmierzyć cylindrem miarowym.'
  - label: 'Krok 4 – Objętość wody do cylindra miarowego'
    eq: 'V_{\text{wody}} = \frac{36\ \text{g}}{1{,}00\ \text{g/cm}^3} = 36\ \text{cm}^3'
result: 'Aby przygotować $40\ \text{g}$ roztworu $10\%$, odważamy **$4{,}0\ \text{g}$ $\text{NaOH}$** i odmierzamy **$36\ \text{cm}^3$** wody destylowanej.'
```

```steps
title: 'Przygotowanie 10% roztworu NaOH na stanowisku laboratoryjnym'
steps:
  - icon: '1️⃣'
    title: 'Odważenie substancji stałej (z dokładnością wagi)'
    text: 'Na wadze elektronicznej (o dokładności np. $0{,}01\ \text{g}$ lub $0{,}1\ \text{g}$) stawiamy suchą zlewkę lub naczyńko wagowe, naciskamy **TARE** ($0{,}00\ \text{g}$) i ostrożnie odważamy $4{,}0\ \text{g}$ granulowanego $\text{NaOH}$ (w okularach i rękawiczkach!). Słoik z $\text{NaOH}$ zamykamy natychmiast, bo substancja chłonie wilgoć z powietrza.'
  - icon: '2️⃣'
    title: 'Odmierzenie wody cylindrem miarowym'
    text: 'Dobieramy cylinder o najmniejszej pasującej pojemności (np. $50\ \text{cm}^3$ z podziałką co $1\ \text{cm}^3$, bo daje mniejszy błąd niż duży cylinder $500\ \text{cm}^3$). Odmierzamy $36\ \text{cm}^3$ wody, odczytując poziom **dolnego menisku na wysokości oczu**.'
  - icon: '3️⃣'
    title: 'Rozpuszczenie i wymieszanie'
    text: 'Przelewamy wodę do zlewki (lub dodajemy $\text{NaOH}$ małymi porcjami do wody) i mieszamy szklaną bagietką aż do całkowitego rozpuszczenia. Roztwór wyraźnie się nagrzewa – rozpuszczanie $\text{NaOH}$ jest procesem egzotermicznym!'
done: 'Gotowy roztwór ma masę 40 g i stężenie dokładnie 10%.'
```

```callout
kind: uwaga
title: 'Najczęstszy błąd przy przygotowywaniu roztworu!'
text: 'Aby uzyskać $10\%$ roztwór zawierający $4{,}0\ \text{g}$ substancji, **nie wolno** dolać $40\ \text{cm}^3$ wody! Wówczas masa całego roztworu wyniosłaby $4{,}0\ \text{g} + 40\ \text{g} = 44\ \text{g}$, a stężenie spadłoby do $\frac{4{,}0\ \text{g}}{44\ \text{g}} \cdot 100\% \approx 9{,}1\%$. Pamiętaj zawsze o kroku $m_{\text{wody}} = m_r - m_s$!'
```

```callout
kind: wskazowka
title: 'A gdy substratem jest hydrat (np. CuSO₄·5H₂O)?'
text: 'Jeśli potrzebujesz $80\ \text{g}$ $10\%$ roztworu bezwodnego $\text{CuSO}_4$ (czyli $8{,}0\ \text{g}$ czystego $\text{CuSO}_4$ i $72\ \text{g}$ wody), a w słoiku stoi hydrat $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$, musisz uwzględnić wodę uwięzioną w jego kryształach! Z proporcji z poprzedniej lekcji $8{,}0\ \text{g}$ $\text{CuSO}_4$ mieści się w $12{,}5\ \text{g}$ hydratu (w tym $4{,}5\ \text{g}$ to już woda!). Dlatego do $12{,}5\ \text{g}$ hydratu dolewamy tylko $80\ \text{g} - 12{,}5\ \text{g} = 67{,}5\ \text{g}$ ($67{,}5\ \text{cm}^3$) wody destylowanej.'
```

## Wydajność procesu chemicznego

```scene
model: chemia/synteza-i-wydajnosc
title: Od odważki do wydajności – synteza CuO
caption: 'Siedem etapów syntezy 4,0 g CuO. Pasek u dołu: ile CuO da miedź, która jeszcze została w obiegu. Podział strat między etapy 5 i 6 jest umowny – lekcja podaje stratę łączną. Kliknij kółko etapu albo „Dalej”.'
height: 480
start: steps
params: { widok: linia, przyklad: 4g, etap: 1, wilgotny: false }
controls:
  - { id: etap, label: Etap syntezy, type: slider, min: 1, max: 7, step: 1, value: 1 }
  - { id: wilgotny, label: Osad zważony niedosuszony, type: toggle, value: false }
steps:
  - title: Masa teoretyczna
    text: 'Z obliczeń stechiometrycznych: z $8{,}0\ \text{g}$ $\text{CuSO}_4$ i $4{,}0\ \text{g}$ $\text{NaOH}$ może powstać najwyżej $4{,}00\ \text{g}$ $\text{CuO}$. To **masa teoretyczna** – cały pasek.'
    focus: masa
    state: { etap: 1, wilgotny: false }
  - title: Roztwory 10%
    text: 'Suche proszki nie zareagują – najpierw roztwory: $4{,}0\ \text{g}$ $\text{NaOH}$ + $36\ \text{cm}^3$ wody daje $40\ \text{g}$ roztworu $10\%$, a $8{,}0\ \text{g}$ $\text{CuSO}_4$ + $72\ \text{cm}^3$ wody – $80\ \text{g}$.'
    state: { etap: 2, wilgotny: false }
  - title: Strącanie i prażenie
    text: 'Najpierw niebieski, galaretowaty $\text{Cu(OH)}_2$, potem po ogrzaniu czarny $\text{CuO}$. Cała miedź jest jeszcze w zlewce – pasek wciąż pełny.'
    state: { etap: 4, wilgotny: false }
  - title: Straty przy izolacji
    text: 'Przy dekantacji i przenoszeniu na sączek część osadu zostaje na ściankach zlewki i bagietce, drobne ziarna odpływają z cieczą. Pasek się skraca – kreskowana część to straty.'
    focus: masa
    state: { etap: 5, wilgotny: false }
  - title: Przemywanie
    text: 'Przemywanie usuwa jony widzów, ale odrobina osadu zostaje w porach sączka.'
    state: { etap: 6, wilgotny: false }
  - title: Ważenie i wydajność
    text: 'Suchy produkt waży $3{,}40\ \text{g}$. Wydajność to stosunek masy rzeczywistej do teoretycznej: $W = 3{,}40\ \text{g} / 4{,}00\ \text{g} \cdot 100\% = 85{,}0\%$.'
    focus: wydajnosc
    state: { etap: 7, wilgotny: false }
  - title: Więcej niż teoria?
    text: 'Drugi zespół zważył $4{,}30\ \text{g}$, czyli $W = 107{,}5\%$. Materia nie powstała z niczego – w osadzie została woda (niebieska część paska). Wynik powyżej $100\%$ zawsze oznacza błąd.'
    focus: wydajnosc
    state: { etap: 7, wilgotny: true }
parts:
  - id: etapy
    name: Etapy syntezy
    text: 'Siedem etapów: obliczenia i odważenie, roztwory, strącanie, ogrzewanie, dekantacja i sączenie, przemywanie, suszenie i ważenie.'
  - id: aparatura
    name: Stanowisko
    text: 'Szkło i sprzęt na danym etapie; barwy osadu jak w doświadczeniu (niebieski $\text{Cu(OH)}_2$, czarny $\text{CuO}$).'
  - id: dane
    name: Liczby etapu
    text: 'Masy i objętości z lekcji; na różowo – źródła strat albo błędu.'
  - id: masa
    name: Pasek masy
    text: 'Cały pasek to masa teoretyczna. Część limonkowa – CuO, który jeszcze można otrzymać; kreskowana – straty; niebieska – woda w niedosuszonym osadzie.'
  - id: wydajnosc
    name: Wydajność
    text: '$W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ – liczona dopiero z masy suchego, czystego produktu.'
```

Obliczenia stechiometryczne mówią nam, ile produktu powstanie w idealnym świecie bez strat. W prawdziwym laboratorium niemal zawsze uzyskujemy trochę mniej produktu. Aby liczbowo ocenić skuteczność syntezy, wprowadzamy pojęcie **wydajności procesu** ($W$).

```callout
kind: definicja
title: 'Wydajność procesu chemicznego (W)'
text: |
  **Wydajność procesu chemicznego** to wyrażony w procentach stosunek masy produktu rzeczywiście otrzymanego w doświadczeniu ($m_{\text{rzecz}}$) do masy teoretycznej ($m_{\text{teor}}$), wynikającej ze stechiometrii równania reakcji:

  $$
  W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%
  $$
```

### Przykład 1: Obliczanie wydajności syntezy tlenku miedzi(II)

```derivation
title: 'Przykład 1 – Obliczanie wydajności syntezy tlenku miedzi(II)'
intro: 'Wróćmy do pierwszego zespołu ze wstępu: z odważonych substratów teoretycznie miało powstać $m_{\text{teor}} = 4{,}00\ \text{g}$ $\text{CuO}$. Po odsączeniu, prażeniu i ostudzeniu suchy produkt ważył $m_{\text{rzecz}} = 3{,}40\ \text{g}$.'
steps:
  - label: 'Krok 1 – Wzór na wydajność procesu'
    eq: 'W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'W liczniku zawsze wpisujemy masę rzeczywiście otrzymanego produktu ($m_{\text{rzecz}} = 3{,}40\ \text{g}$), a w mianowniku masę teoretyczną ze stechiometrii ($m_{\text{teor}} = 4{,}00\ \text{g}$).'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 'W = \frac{3{,}40\ \text{g}}{4{,}00\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy i obliczamy wynik'
    why: 'Jednostki masy znoszą się, a iloraz $\frac{3{,}40}{4{,}00} = 0{,}850$ po pomnożeniu przez $100\%$ daje wynik procentowy.'
  - label: 'Krok 3 – Wynik'
    eq: 'W = 85{,}0\%'
result: 'Wydajność $85{,}0\%$ oznacza bardzo starannie przeprowadzoną syntezę szkolną – udało się odzyskać ponad cztery piąte możliwego produktu.'
```

### Przykład 2: Przewidywanie masy rzeczywistej, gdy znamy wydajność

```derivation
title: 'Przykład 2 – Przewidywanie masy rzeczywistej przy znanej wydajności'
intro: 'Z $17{,}0\ \text{g}$ $\text{AgNO}_3$ ($170\ \text{u}$) w reakcji z nadmiarem $\text{NaCl}$ otrzymano osad $\text{AgCl}$ ($143{,}5\ \text{u}$) z wydajnością $W = 92{,}0\%$. Obliczamy masę suchego osadu rzeczywiście uzyskaną w doświadczeniu.'
steps:
  - label: 'Krok 1 – Równanie reakcji i masa teoretyczna'
    eq: '\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl}\downarrow + \text{NaNO}_3'
    note: 'Ze stechiometrii: ze $170\ \text{g}$ $\text{AgNO}_3$ teoretycznie powstaje $143{,}5\ \text{g}$ osadu $\text{AgCl}$.'
    op: 'Wyznaczamy masę teoretyczną $m_{\text{teor}}$ z proporcji dla $17{,}0\ \text{g}$ $\text{AgNO}_3$'
    why: '$\text{NaCl}$ użyto w nadmiarze, więc o maksymalnej masie produktu decyduje substrat ograniczający ($\text{AgNO}_3$).'
  - eq: 'm_{\text{teor}} = \frac{143{,}5\ \text{g} \cdot 17{,}0\ \text{g}}{170\ \text{g}}'
    op: 'Skracamy ułamek $\frac{17{,}0}{170} = 0{,}100$'
    why: 'Masa $17{,}0\ \text{g}$ to dokładnie jedna dziesiąta ze $170\ \text{g}$, co pozwala łatwo wyliczyć dokładny wynik pośredni.'
  - eq: 'm_{\text{teor}} = 14{,}35\ \text{g}'
    note: 'W rachunku pośrednim zachowujemy dodatkową cyfrę ($14{,}35\ \text{g}$), aby uniknąć kumulacji błędu zaokrąglenia.'
    op: 'Przekształcamy wzór $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ względem $m_{\text{rzecz}}$'
    why: 'Mnożymy obie strony wzoru na wydajność przez $m_{\text{teor}}$ i dzielimy przez $100\%$, aby wyznaczyć masę rzeczywistą.'
  - label: 'Krok 2 – Przekształcony wzór na masę rzeczywistą'
    eq: 'm_{\text{rzecz}} = m_{\text{teor}} \cdot \frac{W}{100\%}'
    op: 'Podstawiamy $m_{\text{teor}} = 14{,}35\ \text{g}$ oraz $W = 92{,}0\%$'
    why: 'Podstawiamy wynik pośredni z czterema cyframi oraz wydajność procesu z treści zadania.'
  - eq: 'm_{\text{rzecz}} = 14{,}35\ \text{g} \cdot \frac{92{,}0\%}{100\%}'
    op: 'Zamieniamy ułamek procentowy na liczbę dziesiętną'
    why: 'Skrócenie znaku procentu daje bezwymiarowy mnożnik $0{,}920$.'
  - eq: 'm_{\text{rzecz}} = 14{,}35\ \text{g} \cdot 0{,}920'
    op: 'Wykonujemy mnożenie i zaokrąglamy do trzech cyfr znaczących'
    why: 'Dane w zadaniu ($17{,}0\ \text{g}$ oraz $92{,}0\%$) podano z dokładnością do trzech cyfr znaczących.'
  - eq: 'm_{\text{rzecz}} = 13{,}202\ \text{g} \approx 13{,}2\ \text{g}'
result: 'Z zachowaniem trzech cyfr znaczących zespół uzyskał **$13{,}2\ \text{g}$** suchego chlorku srebra(I).'
```

## Detektyw w laboratorium: dlaczego W < 100% i co oznacza W > 100%?

A co z drugim zespołem ze wstępu, który dla $m_{\text{teor}} = 4{,}00\ \text{g}$ $\text{CuO}$ odczytał na wadze $4{,}30\ \text{g}$? Podstawienie do wzoru daje pozornie:

$$
W = \frac{4{,}30\ \text{g}}{4{,}00\ \text{g}} \cdot 100\% = 107{,}5\%
$$

Czy materia powstała z niczego? Oczywiście nie! Prawo zachowania masy jest nienaruszalne. **Wynik $W > 100\%$ to dla chemika czerwona lampka ostrzegawcza**, że zważony proszek nie jest czystym, suchym produktem albo popełniono błąd ważenia.

| Wartość wydajności | Co oznacza? | Najczęstsze przyczyny w pracowni |
| :--- | :--- | :--- |
| **$W < 100\%$** (zwykle $70$–$95\%$) | Sytuacja naturalna w realnych doświadczeniach | **Straty mechaniczne** (część osadu zostaje na ściankach zlewki, bagietce i w porach sączka); **rozpuszczalność resztkowa** osadu (zwłaszcza przy przemywaniu dużą ilością wody); **niecałkowity przebieg reakcji** lub reakcje uboczne; zawilgocony lub zanieczyszczony substrat. |
| **$W > 100\%$** (wynik pozorny!) | Sygnał błędu doświadczalnego lub zanieczyszczenia | **Niedosuszony osad** (w produkcie pozostała woda – najczęstsza przyczyna!); **niedokładne przemycie osadu** (w porach została wykrystalizowana sól uboczna, np. $\text{Na}_2\text{SO}_4$); **niepełna przemiana** (np. część cięższego $\text{Cu(OH)}_2$ nie rozłożyła się do lżejszego $\text{CuO}$); błąd tarowania wagi lub nieodjęcie masy sączka. |

```callout
kind: ciekawostka
title: 'Jak chemicy upewniają się, że osad jest naprawdę suchy?'
text: 'Stosuje się metodę **suszenia do stałej masy**. Produkt suszy się w suszarce, studzi i waży, a następnie dosusza przez kolejne $15$ minut i waży ponownie. Jeśli masa spadła – woda nadal parowała. Dopiero gdy dwa kolejne ważenia dają identyczny wynik, wiemy, że osad jest suchy i można wiarygodnie obliczyć wydajność.'
```

## Poćwicz w praktyce

```match
title: 'Oceń, jak dane zdarzenie w pracowni wpłynie na obliczoną wartość wydajności (W)'
pairs:
  - { left: 'Część osadu została na ściankach zlewki podczas przesączania', right: 'Obniży wydajność ($W < 100\%$)' }
  - { left: 'Osad wyjęto z suszarki zbyt wcześnie – wciąż jest lekko wilgotny', right: 'Sztucznie zawyży wynik (możliwe $W > 100\%$)' }
  - { left: 'Osad przemyto zbyt dużą ilością gorącej wody i część się rozpuściła', right: 'Obniży wydajność ($W < 100\%$)' }
  - { left: 'Nie przemyto osadu – wykrystalizowała w nim sól uboczna $\text{Na}_2\text{SO}_4$', right: 'Sztucznie zawyży wynik (możliwe $W > 100\%$)' }
  - { left: 'Podczas prażenia tylko połowa $\text{Cu(OH)}_2$ przeszła w lżejszy $\text{CuO}$', right: 'Sztucznie zawyży wynik (możliwe $W > 100\%$)' }
```

```reveal
title: 'Zadanie 1: Przygotowanie roztworu chlorku wapnia do syntezy'
prompt: 'Ze stechiometrii (Lekcja 4) wyliczono, że do reakcji potrzeba $5{,}55\ \text{g}$ bezwodnego $\text{CaCl}_2$. Oblicz masę $10{,}0\%$ roztworu tej soli oraz objętość wody destylowanej ($d_{\text{wody}} = 1{,}00\ \text{g/cm}^3$), jaką należy odmierzyć cylindrem miarowym.'
hint: 'Najpierw oblicz $m_r = \frac{m_s}{c_p} \cdot 100\%$, a dopiero potem $m_{\text{wody}} = m_r - m_s$.'
steps:
  - label: 'Krok 1 – Wzór na masę roztworu'
    eq: 'm_r = \frac{m_s}{c_p} \cdot 100\%'
    op: 'Podstawiamy $m_s = 5{,}55\ \text{g}$ oraz $c_p = 10{,}0\%$'
    why: 'Z definicji stężenia procentowego najpierw obliczamy masę całego roztworu (soli wraz z wodą).'
  - eq: 'm_r = \frac{5{,}55\ \text{g}}{10{,}0\%} \cdot 100\%'
    op: 'Obliczamy wartość liczbową'
    why: 'Iloraz $\frac{100\%}{10{,}0\%} = 10$, więc przesuwamy przecinek o jedno miejsce w prawo.'
  - eq: 'm_r = 55{,}5\ \text{g}'
    op: 'Odejmujemy masę soli od masy roztworu'
    why: 'Aby uzyskać masę samej wody, korzystamy z zależności $m_{\text{wody}} = m_r - m_s$.'
  - label: 'Krok 2 – Masa wody destylowanej'
    eq: 'm_{\text{wody}} = 55{,}5\ \text{g} - 5{,}55\ \text{g}'
    op: 'Obliczamy różnicę i zaokrąglamy do trzech cyfr znaczących'
    why: 'Wszystkie dane wejściowe ($5{,}55\ \text{g}$, $10{,}0\%$, $1{,}00\ \text{g/cm}^3$) mają po trzy cyfry znaczące.'
  - eq: 'm_{\text{wody}} = 49{,}95\ \text{g} \approx 50{,}0\ \text{g}'
    op: 'Przeliczamy masę wody na objętość z gęstości $d_{\text{wody}} = 1{,}00\ \text{g/cm}^3$'
    why: 'Przy gęstości $1{,}00\ \text{g/cm}^3$ każdy gram wody zajmuje dokładnie $1{,}00\ \text{cm}^3$.'
  - label: 'Krok 3 – Objętość wody do odmierzenia'
    eq: 'V_{\text{wody}} = \frac{50{,}0\ \text{g}}{1{,}00\ \text{g/cm}^3} = 50{,}0\ \text{cm}^3'
result: 'Masa $10{,}0\%$ roztworu wynosi **$55{,}5\ \text{g}$**, a cylindrem miarowym należy odmierzyć **$50{,}0\ \text{cm}^3$** wody destylowanej.'
```

```reveal
title: 'Zadanie 2: Wydajność otrzymywania gipsu (CaSO₄·2H₂O)'
prompt: |
  W reakcji $5{,}55\ \text{g}$ bezwodnego $\text{CaCl}_2$ ($111\ \text{u}$) z nadmiarem roztworu $\text{Na}_2\text{SO}_4$ otrzymano osad dwuwodnego siarczanu(VI) wapnia ($\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$, $172\ \text{u}$) zgodnie z równaniem:

  $$
  \text{CaCl}_2 + \text{Na}_2\text{SO}_4 + 2\ \text{H}_2\text{O} \rightarrow \text{CaSO}_4 \cdot 2\text{H}_2\text{O}\downarrow + 2\ \text{NaCl}
  $$

  Po wysuszeniu do stałej masy zważono $7{,}31\ \text{g}$ osadu. Oblicz wydajność syntezy.
hint: 'Wyznacz najpierw masę teoretyczną gipsu z proporcji ($111\ \text{g}$ $\text{CaCl}_2$ daje $172\ \text{g}$ $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$), a potem oblicz $W$.'
steps:
  - label: 'Krok 1 – Masa teoretyczna gipsu ze stechiometrii'
    text: 'Ze stechiometrii równania: ze $111\ \text{g}$ bezwodnego $\text{CaCl}_2$ teoretycznie powstaje $172\ \text{g}$ gipsu $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$.'
    eq: 'm_{\text{teor}} = \frac{172\ \text{g} \cdot 5{,}55\ \text{g}}{111\ \text{g}}'
    op: 'Skracamy iloraz $\frac{5{,}55}{111} = 0{,}0500$'
    why: 'Zauważenie dokładnego ułamka $0{,}0500$ pozwala obliczyć masę teoretyczną bez błędów zaokrąglenia.'
  - eq: 'm_{\text{teor}} = 172\ \text{g} \cdot 0{,}0500 = 8{,}60\ \text{g}'
    op: 'Podstawiamy $m_{\text{rzecz}} = 7{,}31\ \text{g}$ oraz $m_{\text{teor}} = 8{,}60\ \text{g}$ do wzoru na wydajność'
    why: 'Wydajność procesu porównuje rzeczywiście wyizolowaną masę suchego osadu z maksymalną masą możliwą teoretycznie.'
  - label: 'Krok 2 – Wydajność syntezy'
    eq: 'W = \frac{7{,}31\ \text{g}}{8{,}60\ \text{g}} \cdot 100\%'
    op: 'Obliczamy iloraz i mnożymy przez $100\%$'
    why: 'Jednostki masy skracają się, a $\frac{7{,}31}{8{,}60} = 0{,}850$.'
  - eq: 'W = 85{,}0\%'
result: 'Masa teoretyczna gipsu wynosi $8{,}60\ \text{g}$, a wydajność syntezy to **$85{,}0\%$**.'
answer: '*Komentarz laboratoryjny:* Ponieważ $\text{CaSO}_4$ jest w tabeli oznaczony symbolem T (trudno rozpuszczalny), część produktu pozostała rozpuszczona w przesączu, co naturalnie obniżyło wydajność.'
```

## Sprawdź się

```quiz
title: 'Stężenie procentowe i wydajność procesu'
questions:
  - question: 'Ile $\text{cm}^3$ wody destylowanej ($d = 1{,}00\ \text{g/cm}^3$) należy dodać do $12{,}0\ \text{g}$ stałej soli, aby przygotować jej $20{,}0\%$ roztwór?'
    options:
      - text: '$60{,}0\ \text{cm}^3$'
        feedback: '$60{,}0\ \text{g}$ to masa całego roztworu – trzeba od niej odjąć $12{,}0\ \text{g}$ samej soli!'
      - text: '$48{,}0\ \text{cm}^3$'
        correct: true
      - text: '$24{,}0\ \text{cm}^3$'
        feedback: 'Masa całego roztworu to $60{,}0\ \text{g}$, a po odjęciu $12{,}0\ \text{g}$ soli zostaje $48{,}0\ \text{g}$ wody.'
      - text: '$88{,}0\ \text{cm}^3$'
        feedback: '$88{,}0\ \text{g}$ wody z $12{,}0\ \text{g}$ soli dałoby roztwór $12{,}0\%$, a nie $20{,}0\%$.'
    explanation: |
      Najpierw wyznaczamy masę całego $20{,}0\%$ roztworu:

      $$
      m_r = \frac{12{,}0\ \text{g}}{20{,}0\%} \cdot 100\% = 60{,}0\ \text{g}
      $$

      Następnie odejmujemy masę samej soli, aby otrzymać masę wody:

      $$
      m_{\text{wody}} = 60{,}0\ \text{g} - 12{,}0\ \text{g} = 48{,}0\ \text{g}
      $$

      Przy gęstości $d = 1{,}00\ \text{g/cm}^3$ odpowiada to $48{,}0\ \text{cm}^3$ wody destylowanej.

  - question: 'Z obliczeń stechiometrycznych wynika, że w reakcji powinno powstać $5{,}00\ \text{g}$ produktu. Po wysuszeniu do stałej masy otrzymano $4{,}20\ \text{g}$. Ile wynosi wydajność tego procesu?'
    options:
      - text: '$80{,}0\%$'
        feedback: 'Policz uważnie ułamek $\frac{4{,}20}{5{,}00} \cdot 100\%$.'
      - text: '$84{,}0\%$'
        correct: true
      - text: '$119\%$'
        feedback: 'Odwrócono licznik i mianownik! W liczniku zawsze stoi masa rzeczywista, a w mianowniku teoretyczna.'
      - text: '$16{,}0\%$'
        feedback: '$16{,}0\%$ to procentowe straty, a nie wydajność procesu.'
    explanation: |
      Podstawiamy masę rzeczywistą ($4{,}20\ \text{g}$) oraz masę teoretyczną ($5{,}00\ \text{g}$) do wzoru na wydajność:

      $$
      W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%
      $$

      $$
      W = \frac{4{,}20\ \text{g}}{5{,}00\ \text{g}} \cdot 100\% = 84{,}0\%
      $$

  - question: 'Zespół otrzymał w wyniku obliczeń wydajność syntezy osadu $\text{CuO}$ równą $107\%$. Które wyjaśnienie tego wyniku jest najbardziej prawdopodobne?'
    options:
      - text: 'Zespół pracował tak sprawnie, że udało się przekroczyć ograniczenie stechiometryczne.'
        feedback: 'Prawo zachowania masy wyklucza uzyskanie czystego produktu z wydajnością ponad $100\%$.'
      - text: 'Część osadu została na sączku podczas sączenia.'
        feedback: 'Straty na sączku zmniejszają masę produktu, czyli obniżają wydajność poniżej $100\%$.'
      - text: 'Osad nie został całkowicie wysuszony lub zawierał nieprzemyte zanieczyszczenia (albo nierozłożony $\text{Cu(OH)}_2$).'
        correct: true
      - text: 'Dodano za dużo wody destylowanej do rozpuszczenia substratów przed reakcją.'
        feedback: 'Większa ilość wody w roztworze wyjściowym mogłaby co najwyżej zwiększyć straty przez rozpuszczalność resztkową, a nie zawyżyć masę suchego osadu.'
    explanation: 'Pozorna wydajność powyżej $100\%$ świadczy o obecności dodatkowej masy w próbce (wody, soli ubocznej, nieprzereagowanego cięższego półproduktu) lub o błędzie tarowania wagi.'

  - question: 'Z obliczeń wynika, że w reakcji strąceniowej powinno powstać teoretycznie $2{,}87\ \text{g}$ osadu $\text{AgCl}$. Jaką masę suchego osadu uzyskano, jeśli proces przebiegł z wydajnością $80{,}0\%$?'
    options:
      - text: '$2{,}30\ \text{g}$'
        correct: true
      - text: '$3{,}59\ \text{g}$'
        feedback: 'Podzielono przez $0{,}800$ zamiast pomnożyć! Masa rzeczywista musi być mniejsza od teoretycznej.'
      - text: '$2{,}07\ \text{g}$'
        feedback: 'Odjęto $0{,}80$ zamiast pomnożyć przez $0{,}800$.'
      - text: '$0{,}57\ \text{g}$'
        feedback: '$0{,}57\ \text{g}$ to utracone $20\%$ produktu, a nie otrzymane $80\%$.'
    explanation: |
      Mnożymy masę teoretyczną przez wydajność wyrażoną jako ułamek dziesiętny ($80{,}0\% = 0{,}800$):

      $$
      m_{\text{rzecz}} = 2{,}87\ \text{g} \cdot 0{,}800 = 2{,}296\ \text{g}
      $$

      Po zaokrągleniu do trzech cyfr znaczących otrzymujemy:

      $$
      m_{\text{rzecz}} \approx 2{,}30\ \text{g}
      $$

  - question: 'Która z poniższych czynności NIE jest przyczyną obniżenia rzeczywistej wydajności procesu poniżej $100\%$?'
    options:
      - text: 'Pozostawienie części osadu na ściankach zlewki i bagietce.'
        feedback: 'To klasyczne straty mechaniczne obniżające wydajność.'
      - text: 'Częściowe rozpuszczenie się osadu w wodzie użytej do jego przemywania.'
        feedback: 'Rozpuszczalność resztkowa zmniejsza masę zebranego osadu.'
      - text: 'Niedosuszony osad zważony razem z pozostałością wody.'
        correct: true
      - text: 'Przebieg ubocznej reakcji zużywającej część substratu.'
        feedback: 'Reakcja uboczna zabiera substrat, zmniejszając ilość głównego produktu.'
    explanation: 'Pozostała woda w niedosuszonym osadzie dodaje fałszywej masy, więc zawyża (a nie obniża!) obliczoną wydajność.'
```

## Podsumowanie

- Aby przygotować roztwór o zadanym stężeniu $c_p$ z wyliczonej masy substratu $m_s$, obliczamy najpierw masę całego roztworu ($m_r = \frac{m_s}{c_p} \cdot 100\%$), a następnie masę wody ($m_{\text{wody}} = m_r - m_s$).
- Przy gęstości wody $d_{\text{wody}} = 1{,}00\ \text{g/cm}^3$ masa wody w gramach odpowiada jej objętości w $\text{cm}^3$, którą odmierzamy cylindrem miarowym, odczytując poziom dolnego menisku na wysokości oczu.
- **Wydajność procesu chemicznego** oblicza się ze wzoru $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ i porównuje wynik laboratoryjny z możliwościami stechiometrii.
- Rzeczywista wydajność jest niemal zawsze mniejsza od $100\%$ z powodu strat mechanicznych, rozpuszczalności resztkowej oraz niecałkowitego przebiegu reakcji.
- Wynik **$W > 100\%$** zawsze oznacza błąd doświadczalny – najczęściej niedosuszenie osadu (woda w próbce), niepełne przemycie z soli ubocznych lub błąd tary wagi.
