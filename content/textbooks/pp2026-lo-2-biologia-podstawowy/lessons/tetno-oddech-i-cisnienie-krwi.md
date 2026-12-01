---
title: "Tętno, oddech i ciśnienie krwi: jak czytać sygnały zapotrzebowania energetycznego organizmu?"
requirements: ["V.1.4", "V.1.5", "V.4.10"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz związek między wzrostem zapotrzebowania energetycznego mięśni a przyspieszeniem oddechu, tętna i zmianą ciśnienia tętniczego,
  - wytłumaczysz rolę dwutlenku węgla (CO₂) i chemoreceptorów w pniu mózgu w automatycznej regulacji oddychania i krążenia,
  - podasz prawidłowe spoczynkowe zakresy tętna, częstości oddechów i ciśnienia krwi u dorosłych oraz wyjaśnisz znaczenie ciśnienia skurczowego i rozkurczowego,
  - zinterpretujesz tabele danych fizjologicznych ze spoczynku, wysiłku i regeneracji oraz prawidłowo zmierzysz tętno i ciśnienie krwi.
keywords: [tętno, częstość oddechów, ciśnienie tętnicze, ciśnienie skurczowe, ciśnienie rozkurczowe, chemoreceptory, objętość wyrzutowa, nadciśnienie]
---

## Skąd serce i płuca wiedzą, że biegniesz po schodach?

Siedzisz spokojnie w ławce. Twoje serce bije miarowo i niemal go nie czujesz, a klatka piersiowa unosi się kilkanaście razy na minutę. Nagle dzwoni dzwonek i zbiegasz, a potem wbiegasz pędem na trzecie piętro. Nie wydajesz żadnej świadomej komendy: „Serce, przyspiesz teraz do 140! Przepono, pompuj dwa razy głębiej!”. A jednak w ciągu kilkunastu sekund puls rośnie dwukrotnie, a oddech staje się szybki i głęboki.

Skąd układ krążenia i układ oddechowy w ułamku chwili wiedzą, jak wielki rachunek energetyczny właśnie wystawiły Twoje mięśnie? Bo **tętno, częstość oddechów i ciśnienie krwi** to żywy, na bieżąco aktualizowany „licznik metabolizmu” organizmu.

## Co tu się naprawdę dzieje? Fizjologiczny łańcuch dostaw i alarm CO₂

Przypomnij sobie w obrazie, po co serce i płuca przyspieszają razem.

```scene
model: biologia/tetno-po-wysilku
title: Płuca, serce i mięśnie – jeden łańcuch dostaw
caption: 'Schemat bez skali. Czerwone kropki – krew z tlenem, niebieskie – krew, która tlen oddała (kolory umowne). Liczby dotyczą przykładowej osoby z tej sceny: tętno 72 w spoczynku i 140 tuż po wysiłku – to inne dane niż w tabeli niżej. Uproszczenie: każdy skurcz serca wypycha taką samą porcję krwi; naprawdę podczas wysiłku rośnie też objętość wyrzutowa.'
height: 480
start: steps
params: { widok: dlaczego, moment: spoczynek, uklad: oba }
controls:
  - id: moment
    label: Moment pomiaru
    type: choice
    value: spoczynek
    options: [{ value: spoczynek, label: spoczynek }, { value: "0", label: 0 min po }, { value: "2", label: 2 min po }, { value: "5", label: 5 min po }]
  - id: uklad
    label: Co przyspiesza
    type: choice
    value: oba
    options: [{ value: oba, label: oba układy }, { value: tylko-serce, label: tylko serce }, { value: tylko-pluca, label: tylko oddech }]
steps:
  - title: Spoczynek
    text: 'Serce bije 72 razy na minutę. Każdy skurcz wypycha porcję krwi, więc tyle porcji krwi z tlenem dociera w ciągu minuty do mięśni. Naciśnij **„Pokaż 10 s”**.'
    state: { moment: spoczynek, uklad: oba }
  - title: Mięśnie wystawiają rachunek
    text: 'Podczas wysiłku mięśnie odtwarzają dużo więcej ATP: zabierają z krwi więcej tlenu i oddają do niej więcej $\text{CO}_2$. To właśnie wzrost $\text{CO}_2$ jest sygnałem dla chemoreceptorów.'
    focus: miesnie
    state: { moment: "0", uklad: oba }
  - title: Odpowiedź serca
    text: 'Tętno rośnie do 140 na minutę. Pojemność minutowa to tętno razy objętość wyrzutowa – w tym uproszczonym modelu rośnie tylko pierwszy czynnik.'
    focus: serce
    state: { moment: "0", uklad: oba }
  - title: Odpowiedź płuc
    text: 'Oddechy są częstsze i głębsze, więc krew płynąca przez płuca zdąży oddać $\text{CO}_2$ i zabrać tlen.'
    focus: pluca
    state: { moment: "0", uklad: oba }
  - title: Gdyby przyspieszyło tylko serce
    text: 'Krew krążyłaby szybciej, ale płuca nie nadążałyby z wymianą gazów. Sprawdź też drugą możliwość: „tylko oddech”.'
    state: { moment: "0", uklad: tylko-serce }
  - title: Powrót do spoczynku
    text: 'Dwie minuty po wysiłku tętno i oddech są jeszcze podwyższone: organizm nadal usuwa nadmiar $\text{CO}_2$. Im szybciej wracają do wartości spoczynkowych, tym lepiej wytrenowany układ krążenia i mięśnie.'
    state: { moment: "2", uklad: oba }
parts:
  - id: pluca
    name: Płuca
    text: 'Tu krew oddaje dwutlenek węgla i zabiera tlen. Przy wysiłku rośnie i częstość, i głębokość oddechów.'
  - id: serce
    name: Serce
    text: 'Pompuje krew do płuc i do mięśni. Pojemność minutowa = tętno · objętość wyrzutowa.'
  - id: miesnie
    name: Mięśnie
    text: 'Zużywają tlen do odtwarzania ATP i oddają do krwi dwutlenek węgla.'
  - id: porcje-krwi
    name: Porcje krwi
    text: 'Każdy skurcz serca wypycha jedną porcję. Czerwone niosą tlen, niebieskie wracają po niego do płuc.'
  - id: bilans
    name: Bilans
    text: 'Porównanie tego, ile tlenu dociera do mięśni, z tym, ile go potrzebują.'
```

Kiedy mięśnie zaczynają intensywnie pracować, zużywają ogromne ilości **ATP**. Żeby odtwarzać ATP w mitochondriach, muszą spalać znacznie więcej glukozy i kwasów tłuszczowych w oddychaniu tlenowym. To natychmiast wywołuje dwa skutki w krwi przepływającej przez mięśnie:
1. gwałtownie rośnie pobór **tlenu ($\text{O}_2$)** z krwi,
2. do krwi trafia lawina ubocznego produktu oddychania – **dwutlenku węgla ($\text{CO}_2$)**.

Tu kryje się jedno z najbardziej zaskakujących odkryć fizjologii człowieka. Większość osób intuicyjnie zakłada, że zaczynamy ciężko dyszeć przede wszystkim dlatego, że „brakuje nam tlenu”. W rzeczywistości u zdrowego człowieka **głównym chemicznym wyzwalaczem przyspieszenia oddechu jest wzrost stężenia $\text{CO}_2$ we krwi!**

Dlaczego właśnie $\text{CO}_2$? Ponieważ dwutlenek węgla rozpuszczony we krwi reaguje z wodą, tworząc słaby kwas węglowy, który rozpada się na jony wodorowe ($\text{H}^+$) i wodorowęglanowe ($\text{HCO}_3^-$):

$$
\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 \rightleftharpoons \text{H}^+ + \text{HCO}_3^-
$$

Wzrost stężenia jonów $\text{H}^+$ lekko zakwasza krew i płyn mózgowo-rdzeniowy (obniża ich pH). Tę zmianę błyskawicznie wykrywają niezwykle czułe czujniki chemiczne – **chemoreceptory**: centralne położone w **pniu mózgu** (w rdzeniu przedłużonym, wrażliwe na $\text{CO}_2$ i pH płynu mózgowo-rdzeniowego – to one są głównym regulatorem z minuty na minutę) oraz obwodowe w ścianach dużych tętnic (łuku aorty i tętnic szyjnych, reagujące dodatkowo przy wyraźnym spadku $\text{O}_2$). Ośrodki regulacyjne w pniu mózgu natychmiast podkręcają jednocześnie dwie pompy:
- **płuca** (szybsze i głębsze wdechy → szybsze wydalanie $\text{CO}_2$ i pobieranie $\text{O}_2$),
- **serce** (szybsze i silniejsze skurcze → szybszy transport utlenowanej krwi i glukozy do mięśni).

```text
  INTENSYWNA PRACA MIESNI (ogromne zapotrzebowanie na ATP)
                     |
                     v
   wzrost zuzycia O2 oraz gwaltony wyrzut CO2 do krwi
                     |
                     v
   CO2 + H2O <==> H+ + HCO3-   (lekki spadek pH krwi i plynu mozg.-rdz.)
                     |
                     v
   CHEMORECEPTORY (pien mozgu + sciany tetnic) wykrywaja alarm!
                     |
        +------------+------------+
        |                         |
        v                         v
  UKLAD ODDECHOWY           UKLAD KRAZENIA
  - wieksza czestosc        - szybsze tetno (puls)
    i glebokosc oddechow    - silniejsze skurcze serca
  - szybsze usuwanie CO2    - wzrost cisnienia skurczowego
    i pobor O2              - szybszy dowoz O2 i glukozy do miesni
```

## Trzy kluczowe parametry i ich normy u dorosłych

Aby samodzielnie interpretować wyniki badań i pomiarów, musisz dokładnie wiedzieć, **co** mierzy każdy z trzech parametrów i jakie są jego prawidłowe wartości spoczynkowe u zdrowej osoby dorosłej.

### 1. Tętno (puls)

**Tętno** to wyczuwalna pod palcami fala rytmicznego rozciągania elastycznej ściany tętnicy (np. promieniowej na nadgarstku lub szyjnej), powstająca przy każdym skurczu lewej komory serca. Zwykle odpowiada dokładnie częstości skurczów serca na minutę.

- **Prawidłowe tętno spoczynkowe dorosłego:** **$60\text{–}80\text{ uderzeń/min}$** (za szeroki zakres fizjologiczny w spoczynku przyjmuje się też $60\text{–}100\text{ uderzeń/min}$, jednak wartości $60\text{–}80$ są najbardziej typowe dla zdrowej, spokojnej osoby).
- **Dlaczego wytrenowany sportowiec ma niższe tętno spoczynkowe (np. $45\text{–}55\text{ uderzeń/min}$)?**
  Zależy to od **pojemności minutowej serca** ($Q$) – czyli objętości krwi, jaką serce musi przepompować w ciągu jednej minuty – oraz **objętości wyrzutowej**, czyli ilości krwi wyrzucanej przez lewą komorę w jednym uderzeniu:

$$
Q = \text{tętno} \cdot \text{objętość wyrzutowa}
$$

```derivation
title: 'Sprawdźmy to na liczbach – skąd niższe tętno u sportowca?'
intro: 'Dane: w spoczynku serce przepompowuje ok. $Q = 5\,000\text{ ml/min}$ ($5\text{ l/min}$); objętość wyrzutowa osoby niewytrenowanej ok. $70\text{ ml}$, wytrenowanego sportowca ok. $100\text{ ml}$. Szukane: tętno potrzebne w obu przypadkach.'
idea: 'Pojemność minutowa serca $Q$ to ilość krwi przepompowana w minutę: liczba skurczów na minutę (tętno) razy porcja krwi z jednego skurczu (objętość wyrzutowa). Przy tym samym $Q$ większa porcja oznacza, że wystarczy mniej skurczów.'
parts:
  - label: 'a) osoba niewytrenowana, $70\text{ ml}$ na skurcz'
    steps:
      - eq: 'Q = \text{tętno} \cdot \text{objętość wyrzutowa}'
        op: 'Dzielimy obie strony przez objętość wyrzutową'
        why: 'Jak na wadze szalkowej – to samo działanie po obu stronach zachowuje równość, a po jednej stronie zostaje samo tętno. Pytamy: ile skurczów na minutę potrzeba, by przepompować $5\,000\text{ ml}$.'
      - eq: '\text{tętno} = \frac{Q}{\text{objętość wyrzutowa}}'
        op: 'Podstawiamy $Q = 5\,000\text{ ml/min}$ i $70\text{ ml}$'
        why: 'Mililitry skracają się i zostaje „na minutę” – wynik to liczba uderzeń na minutę.'
    final: '\text{tętno}_1 = \frac{5\,000\text{ ml/min}}{70\text{ ml}} \approx 71\text{ uderzeń/min}'
  - label: 'b) wytrenowany sportowiec, $100\text{ ml}$ na skurcz'
    steps:
      - eq: '\text{tętno} = \frac{Q}{\text{objętość wyrzutowa}}'
        op: 'Podstawiamy $Q = 5\,000\text{ ml/min}$ i $100\text{ ml}$'
        why: 'Regularny trening wytrzymałościowy powiększa i wzmacnia mięsień sercowy, więc jeden skurcz tłoczy większą porcję krwi. Tę samą ilość krwi na minutę serce przepompuje mniejszą liczbą skurczów.'
    final: '\text{tętno}_2 = \frac{5\,000\text{ ml/min}}{100\text{ ml}} = 50\text{ uderzeń/min}'
result: 'Do przepompowania tych samych $5\,000\text{ ml/min}$ wytrenowanemu sercu wystarcza zaledwie **$50\text{ uderzeń/min}$** zamiast ok. **$71\text{ uderzeń/min}$**! Silniejsze serce mniej się męczy w spoczynku i ma potężną rezerwę podczas biegu.'
```

### 2. Częstość oddechów

**Częstość oddechów** to liczba pełnych cykli oddechowych (wdech + wydech) w ciągu minuty.

- **Prawidłowa częstość spoczynkowa dorosłego:** **$12\text{–}16\text{ oddechów/min}$**.
- W spoczynku jeden wdech ma objętość ok. $0{,}5\text{ l}$ (czyli przez płuca przepływa ok. $6\text{–}8\text{ l}$ powietrza na minutę). Podczas ciężkiego wysiłku nie tylko przyspiesza tempo oddechów (do $35\text{–}50/\text{min}$), ale rośnie też ich głębokość (nawet do $2\text{–}3\text{ l}$ na wdech), dzięki czemu wentylacja płuc potrafi wzrosnąć ponad piętnastokrotnie!

### 3. Ciśnienie tętnicze krwi

**Ciśnienie tętnicze** to siła, z jaką krążąca krew naciska na ściany tętnic, mierzona tradycyjnie w milimetrach słupa rtęci ($\text{mmHg}$). Zawsze zapisuje się je w postaci **dwóch liczb** rozdzielonych ukośnikiem, np. $115/75\text{ mmHg}$:

- **Pierwsza liczba – ciśnienie skurczowe** (górne): najwyższe ciśnienie w tętnicach w chwili **skurczu lewej komory**, gdy serce wtłacza porcję krwi do aorty i rozciąga jej sprężyste ściany.
- **Druga liczba – ciśnienie rozkurczowe** (dolne): najniższe ciśnienie w tętnicach podczas **rozkurczu serca**, gdy komora się napełnia, a rozciągnięte ściany dużych tętnic sprężyście wracają do wyjściowej średnicy, wypychając krew naprzód (dlatego ciśnienie nigdy nie spada do zera!).

| kategoria ciśnienia tętniczego (dorośli, spoczynek) | ciśnienie skurczowe ($\text{mmHg}$) | ciśnienie rozkurczowe ($\text{mmHg}$) |
|---|---|---|
| **optymalne** | $< 120$ | oraz $< 80$ |
| **prawidłowe** | $120\text{–}129$ | lub $80\text{–}84$ |
| **wysokie prawidłowe** | $130\text{–}139$ | lub $85\text{–}89$ |
| **nadciśnienie tętnicze** (w powtarzalnych pomiarach) | $\ge 140$ | lub $\ge 90$ |

**Co dzieje się z ciśnieniem podczas wysiłku dynamicznego (np. biegu)?**
**Ciśnienie skurczowe wyraźnie rośnie** (często do $150\text{–}180\text{ mmHg}$), bo serce wyrzuca krew z większą siłą i częstością. Jednocześnie **ciśnienie rozkurczowe zmienia się niewiele** (pozostaje zbliżone do spoczynkowego albo lekko spada), ponieważ drobne tętniczki w pracujących mięśniach szeroko się otwierają, obniżając opór dla przepływającej krwi!

```callout
kind: definicja
title: Normy spoczynkowe dorosłego w pigułce
text: 'U zdrowego dorosłego w spoczynku typowe wartości to: **tętno $60\text{–}80\text{ uderzeń/min}$** (u osób wytrenowanych niższe), **częstość oddechów $12\text{–}16\text{ oddechów/min}$** oraz **optymalne ciśnienie krwi $< 120/80\text{ mmHg}$**. Powtarzalne spoczynkowe wartości ciśnienia **$\ge 140/90\text{ mmHg}$** oznaczają nadciśnienie tętnicze.'
```

## Analiza danych: dwie osoby na tym samym teście wysiłkowym

Spójrz na tabelę z pomiarów u dwóch zdrowych 20-letnich osób, które przez $3\text{ minuty}$ wchodziły w równym tempie na stopień gimnastyczny. **Osoba A** regularnie biega i jeździ na rowerze, a **Osoba B** prowadzi siedzący tryb życia.

| moment pomiaru | parametr | Osoba A (wytrenowana) | Osoba B (niewytrenowana) |
|---|---|---|---|
| **spoczynek** | tętno (uderz./min) | $54$ | $78$ |
| | oddechy (/min) | $12$ | $15$ |
| | ciśnienie (mmHg) | $112/70$ | $124/80$ |
| **koniec wysiłku (3. min)** | tętno (uderz./min) | $132$ | $168$ |
| | oddechy (/min) | $26$ | $38$ |
| | ciśnienie (mmHg) | $148/72$ | $166/84$ |
| **2 min po wysiłku** | tętno (uderz./min) | $76$ | $124$ |
| | oddechy (/min) | $16$ | $26$ |
| | ciśnienie (mmHg) | $122/72$ | $144/82$ |
| **5 min po wysiłku** | tętno (uderz./min) | $58$ | $94$ |
| | oddechy (/min) | $13$ | $18$ |
| | ciśnienie (mmHg) | $114/70$ | $130/80$ |

Co możemy odczytać z tej tabeli jak fizjolog?

1. **Niższe tętno spoczynkowe u Osoby A ($54$ vs $78$):** świadczy o większej objętości wyrzutowej wytrenowanego serca.
2. **Mniejszy skok parametrów przy identycznej pracy:** aby wykonać dokładnie ten sam wysiłek, serce Osoby B musiało wejść aż na $168\text{ uderzeń/min}$, a oddech na $38/\text{min}$. Układ krążenia i mięśnie Osoby A (bogatsze w mitochondria i naczynia włosowate) sprawniej pobierają tlen z krwi.
3. **Znacznie szybsza regeneracja (powrót do normy) u Osoby A:** po 5 minutach odpoczynku tętno i oddech Osoby A są już niemal w punkcie wyjścia ($58/\text{min}$, $13/\text{min}$), podczas gdy u Osoby B nadal są wyraźnie podwyższone ($94/\text{min}$, $18/\text{min}$). **Dlaczego?** Bo u mniej wytrenowanej Osoby B mięśnie szybciej weszły w częściową fermentację mleczanową i zaciągnęły większy **dług tlenowy** – po zakończeniu wysiłku organizm musi jeszcze przez kilka minut intensywniej oddychać i szybciej pompować krew, aby dostarczyć tlen potrzebny do przerobienia mleczanu w wątrobie, uzupełnienia rezerw tlenu w mięśniach (w białku mioglobinie) i odbudowy zapasów ATP!

## Jak prawidłowo zmierzyć tętno i ciśnienie krwi?

```steps
title: Prawidłowy pomiar tętna i ciśnienia w 5 krokach
steps:
  - icon: 🪑
    title: '1. Odpocznij przed pomiarem'
    text: 'Przed spoczynkowym pomiarem usiądź spokojnie przez minimum **$5\text{ minut}$** z opartymi plecami i stopami płasko na podłodze (nie krzyżuj nóg!). Przez co najmniej $30\text{ minut}$ wcześniej unikaj kawy, napojów energetycznych, papierosów i wysiłku fizycznego.'
  - icon: 🖐️
    title: '2. Mierz tętno dwoma palcami – nigdy kciukiem!'
    text: 'Przyłóż opuszki **palca wskazującego i środkowego** do tętnicy promieniowej na wewnętrznej stronie nadgarstka (po stronie kciuka). **Nie używaj kciuka**, ponieważ ma on własną, dość silną tętnicę i łatwo pomylić własny puls w kciuku z tętnem badanej osoby.'
  - icon: ⏱️
    title: '3. Policz uderzenia w czasie'
    text: 'Licz uderzenia przez $30\text{ sekund}$ i wynik pomnóż przez $2$ (a przy nieregularnym rytmie – przez pełne $60\text{ sekund}$).'
  - icon: 🩺
    title: '4. Załóż mankiet ciśnieniomierza na wysokości serca'
    text: 'Odsłoń ramię (nie zakładaj mankietu na gruby rękaw ani nie podwijaj ciasnego rękawa, który uciska naczynia). Oprzyj przedramię swobodnie na stole tak, aby mankiet znajdował się na **wysokości serca**.'
  - icon: 🤫
    title: '5. Zachowaj spokój i powtórz pomiar'
    text: 'W trakcie pompowania i spuszczania powietrza z mankietu nie rozmawiaj i nie ruszaj ręką. Najlepiej wykonać dwa pomiary w odstępie $1\text{–}2\text{ minut}$ i wyciągnąć z nich średnią.'
done: Pomiar rzetelny!
```

```callout
kind: uwaga
title: Nadciśnienie – „cichy zabójca”, ale nie panikuj po jednym wyniku!
text: 'Pojedynczy wynik $155/82\text{ mmHg}$ zmierzony tuż po szybkim biegu na przystanek albo w stresie przed gabinetem lekarskim (tzw. **efekt białego fartucha**) **nie oznacza jeszcze nadciśnienia** – to naturalna reakcja fizjologiczna. Niepokojące są dopiero **powtarzalne pomiary spoczynkowe $\ge 140/90\text{ mmHg}$**. Nieleczone nadciśnienie przez lata często nie boli, ale mechanicznie uszkadza delikatne ściany naczyń, przyspiesza miażdżycę, przeciąża mięsień sercowy i niszczy nerki oraz naczynia mózgowe.'
```

## Poćwicz w praktyce

```match
title: Połącz zapis lub zjawisko z właściwą interpretacją fizjologiczną
pairs:
  - { left: 'ciśnienie $116/74\text{ mmHg}$ w spoczynku', right: 'optymalne ciśnienie tętnicze dorosłego człowieka' }
  - { left: 'tętno $50\text{ uderzeń/min}$ w spoczynku u maratończyka', right: 'adaptacja treningowa wynikająca z dużej objętości wyrzutowej serca' }
  - { left: 'wzrost stężenia $\text{CO}_2$ i jonów $\text{H}^+$ we krwi', right: 'główny bodziec dla chemoreceptorów przyspieszający oddychanie' }
  - { left: 'powtarzalne spoczynkowe $148/94\text{ mmHg}$', right: 'wartości wskazujące na nadciśnienie tętnicze wymagające konsultacji lekarskiej' }
  - { left: '$164/76\text{ mmHg}$ podczas intensywnego biegu', right: 'prawidłowa odpowiedź wysiłkowa: silny wzrost skurczowego przy stabilnym rozkurczowym' }
```

```reveal
title: 'Zadanie 1: Ile litrów krwi pompuje serce w spoczynku i w biegu?'
prompt: 'W spoczynku serce dorosłego człowieka bije z częstością $65\text{ uderzeń/min}$ i wyrzuca $75\text{ ml}$ krwi na jeden skurcz. Podczas szybkiego biegu tętno wzrasta do $160\text{ uderzeń/min}$, a objętość wyrzutowa do $110\text{ ml}$. Oblicz pojemność minutową serca (w litrach na minutę) w obu stanach oraz sprawdź, ile razy wzrósł przepływ krwi podczas biegu.'
hint: 'Skorzystaj ze wzoru $Q = \text{tętno} \cdot \text{objętość wyrzutowa}$, a potem zamień mililitry na litry ($1\,000\text{ ml} = 1\text{ l}$).'
idea: 'Pojemność minutowa to ilość krwi, którą serce przepompuje w minutę: liczba skurczów na minutę razy porcja krwi z jednego skurczu, $Q = \text{tętno} \cdot \text{objętość wyrzutowa}$.'
parts:
  - label: 'a) w spoczynku'
    steps:
      - eq: 'Q_1 = 65\text{ min}^{-1} \cdot 75\text{ ml} = 4\,875\text{ ml/min}'
        op: 'Zamieniamy na litry: dzielimy przez $1\,000$'
        why: 'Pytanie dotyczy litrów na minutę, a $1\text{ l} = 1\,000\text{ ml}$ – litrów jest tysiąc razy mniej niż mililitrów.'
    final: 'Q_1 = 4{,}875\text{ l/min} \approx 4{,}9\text{ l/min}'
  - label: 'b) podczas biegu'
    steps:
      - eq: 'Q_2 = 160\text{ min}^{-1} \cdot 110\text{ ml} = 17\,600\text{ ml/min}'
        op: 'Zamieniamy na litry: dzielimy przez $1\,000$'
        why: 'Podczas wysiłku rosną jednocześnie oba czynniki: serce bije szybciej i każdy skurcz wyrzuca więcej krwi.'
    final: 'Q_2 = 17{,}6\text{ l/min}'
  - label: 'c) ile razy wzrósł przepływ'
    steps:
      - eq: '\frac{Q_2}{Q_1} = \frac{17{,}6\text{ l/min}}{4{,}875\text{ l/min}}'
        op: 'Dzielimy – jednostki się skracają'
        why: 'Iloraz dwóch wielkości w tych samych jednostkach to sama liczba: krotność. Wzrost bierze się z obu czynników naraz – tętno wzrosło ok. $2{,}5$ raza ($160 : 65$), a objętość wyrzutowa ok. $1{,}5$ raza ($110 : 75$).'
    final: '\frac{Q_2}{Q_1} \approx 3{,}61'
result: 'Pojemność minutowa wzrosła z **$4{,}875\text{ l/min}$** (ok. $4{,}9\text{ l/min}$) do **$17{,}6\text{ l/min}$**, czyli około **$3{,}61$ razy**. Dzięki jednoczesnemu wzrostowi tętna i objętości wyrzutowej serce potrafi zwiększyć dostawę tlenu i paliwa do pracujących mięśni ponad trzy i pół raza!'
```

```reveal
title: 'Zadanie 2: Który z dwóch pacjentów ma powód do konsultacji lekarskiej?'
prompt: 'Pacjent X przez tydzień codziennie rano i wieczorem w pełnym spoczynku notował ciśnienie w granicach $146/92\text{–}152/96\text{ mmHg}$. Osoba Y zmierzyła ciśnienie dwie minuty po zakończeniu szybkiego biegu na 3 km i zobaczyła na ekranie $158/76\text{ mmHg}$ (w spoczynku ma zawsze ok. $114/72\text{ mmHg}$). Oceń oba przypadki i uzasadnij odpowiedź biologicznie.'
hint: 'Porównaj warunki pomiaru, powtarzalność wyników oraz zachowanie ciśnienia skurczowego i rozkurczowego w wysiłku.'
answer: 'Powód do konsultacji lekarskiej ma **Pacjent X**, ponieważ jego powtarzalne pomiary w pełnym spoczynku stale przekraczają próg nadciśnienia tętniczego ($\ge 140/90\text{ mmHg}$), co długotrwale obciąża serce i ściany naczyń. Wynik **Osoby Y** ($158/76\text{ mmHg}$) jest całkowicie prawidłową reakcją na wysiłek fizyczny – skurczowe wzrosło wskutek mocniejszej pracy serca pompującego krew do mięśni, a rozkurczowe pozostało niskie dzięki rozszerzeniu naczyń mięśniowych.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jaki czynnik chemiczny we krwi najsilniej pobudza chemoreceptory w pniu mózgu do przyspieszenia i pogłębienia oddechu podczas wysiłku fizycznego?'
    options:
      - text: 'Wzrost stężenia dwutlenku węgla ($\text{CO}_2$) i związane z nim pojawienie się dodatkowych jonów wodorowych ($\text{H}^+$, spadek pH).'
        correct: true
      - text: 'Gwałtowny wzrost stężenia azotu ($\text{N}_2$) w osoczu.'
        feedback: 'Azot z powietrza jest gazem obojętnym metabolicznie – organizm go nie zużywa ani nie produkuje w oddychaniu.'
      - text: 'Zanik cząsteczek glukozy we krwi w pierwszej sekundzie biegu.'
        feedback: 'Ośrodek oddechowy reaguje przede wszystkim na gazy oddechowe i pH krwi (zwłaszcza $\text{CO}_2$ i jony $\text{H}^+$), a nie na chwilowy poziom glukozy.'
    explanation: 'Pracujące mięśnie uwalniają duże ilości $\text{CO}_2$, który w reakcji z wodą podnosi stężenie jonów $\text{H}^+$. Chemoreceptory natychmiast wykrywają ten sygnał i przyspieszają wentylację płuc.'
  - question: 'Na ekranie ciśnieniomierza dorosłej osoby w spoczynku widać wynik $118/76\text{ mmHg}$. Co dokładnie oznaczają obie liczby i jak zaklasyfikować ten wynik?'
    options:
      - text: '$118\text{ mmHg}$ to ciśnienie podczas rozkurczu serca, $76\text{ mmHg}$ podczas skurczu; wynik oznacza nadciśnienie.'
        feedback: 'Kolejność jest odwrotna (wyższa liczba to zawsze skurczowe), a ten wynik jest znacznie poniżej progu nadciśnienia.'
      - text: '$118\text{ mmHg}$ to ciśnienie skurczowe (w chwili skurczu lewej komory), $76\text{ mmHg}$ to ciśnienie rozkurczowe (w chwili rozkurczu serca); wynik mieści się w zakresie optymalnym ($< 120/80\text{ mmHg}$).'
        correct: true
      - text: '$118$ to liczba uderzeń serca na minutę, a $76$ to liczba oddechów na minutę.'
        feedback: 'Ciśnienie krwi wyraża się w $\text{mmHg}$ i mierzy nacisk krwi na ściany tętnic, a nie częstość bicia serca czy oddechów.'
    explanation: 'Pierwsza (wyższa) liczba to ciśnienie skurczowe, druga (niższa) – rozkurczowe. Wartość poniżej $120/80\text{ mmHg}$ u dorosłego to ciśnienie optymalne.'
  - question: 'Dlaczego wytrenowany biegacz długodystansowy ma w spoczynku wyraźnie niższe tętno (np. $52\text{ uderzenia/min}$) niż jego rówieśnik nieuprawiający sportu (np. $76\text{ uderzeń/min}$)?'
    options:
      - text: 'Ponieważ wytrenowane mięśnie w ogóle nie potrzebują tlenu w spoczynku.'
        feedback: 'Wszystkie żywe tkanki potrzebują tlenu przez całą dobę – w spoczynku pojemność minutowa serca obu osób jest podobna (ok. $5\text{ l/min}$).'
      - text: 'Ponieważ regularny trening powiększa objętość wyrzutową serca – w jednym skurczu przepompowuje ono więcej krwi, więc potrzebuje mniej uderzeń na minutę.'
        correct: true
      - text: 'Ponieważ u sportowców krew krąży tylko w nogach, omijając mózg.'
        feedback: 'Mózg wymaga nieprzerwanego dopływu krwi i tlenu u każdego człowieka.'
    explanation: |
      Zależność między pojemnością minutową serca ($Q$), tętnem i objętością wyrzutową opisuje wzór:

      $$
      Q = \text{tętno} \cdot \text{objętość wyrzutowa}
      $$

      Większa objętość wyrzutowa pozwala utrzymać tę samą dostawę krwi w spoczynku przy mniejszej liczbie uderzeń serca na minutę.
  - question: 'Po zakończeniu intensywnego biegu na $400\text{ metrów}$ zawodnik stoi już w miejscu, ale przez kolejne kilka minut nadal bardzo szybko oddycha i ma podwyższone tętno. Jakie jest biologiczne uzasadnienie tego zjawiska?'
    options:
      - text: 'Chemoreceptory uległy uszkodzeniu i przestały wysyłać sygnały do płuc.'
        feedback: 'Wręcz przeciwnie – chemoreceptory działają bezbłędnie, dopasowując oddech do potrzeb regeneracyjnych organizmu.'
      - text: 'Organizm spłaca dług tlenowy: potrzebuje zwiększonej dostawy $\text{O}_2$ i sprawnego usuwania $\text{CO}_2$, aby m.in. przerobić nagromadzony mleczan w wątrobie, uzupełnić rezerwy tlenu w mięśniach i odbudować ATP.'
        correct: true
      - text: 'Płuca gromadzą zapas powietrza w żołądku na następny trening.'
        feedback: 'Powietrze nie jest magazynowane w żołądku ani na zapas między treningami.'
    explanation: 'Podczas intensywnego biegu część energii pochodzi z beztlenowej fermentacji. Po zatrzymaniu się organizm potrzebuje dodatkowego tlenu do usunięcia nadmiaru $\text{CO}_2$, metabolizmu mleczanu i przywrócenia homeostazy.'
```

## Podsumowanie

- Wzrost aktywności mięśni zwiększa zapotrzebowanie na **ATP**, przyspiesza zużycie **$\text{O}_2$** i wyrzut **$\text{CO}_2$** do krwi; wzrost $\text{CO}_2$ (i jonów $\text{H}^+$) pobudza **chemoreceptory** w pniu mózgu i tętnicach, automatycznie przyspieszając oddech i pracę serca.
- Typowe normy spoczynkowe dorosłego to: **tętno $60\text{–}80\text{ uderzeń/min}$**, **częstość oddechów $12\text{–}16\text{ oddechów/min}$** oraz **optymalne ciśnienie tętnicze $< 120/80\text{ mmHg}$**.
- W zapisie ciśnienia krwi pierwsza liczba to **ciśnienie skurczowe** (podczas skurczu komory), a druga to **ciśnienie rozkurczowe** (podczas rozkurczu serca); powtarzalne pomiary spoczynkowe **$\ge 140/90\text{ mmHg}$** oznaczają **nadciśnienie**.
- Wytrenowane serce ma większą **objętość wyrzutową**, dlatego w spoczynku bije wolniej, podczas identycznego wysiłku wchodzi na niższe obroty, a po wysiłku znacznie szybciej wraca do wartości wyjściowych.
- Rzetelny pomiar tętna i ciśnienia wymaga min. $5\text{ minut}$ spoczynku, używania palca wskazującego i środkowego (nie kciuka!) oraz założenia mankietu na wysokości serca.
