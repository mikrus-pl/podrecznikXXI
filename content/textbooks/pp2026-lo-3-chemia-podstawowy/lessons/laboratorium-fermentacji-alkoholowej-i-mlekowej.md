---
title: "Laboratorium fermentacji alkoholowej i mlekowej: jak mikroorganizmy przetwarzają cukry?"
requirements: ["XIV.5", "XXI.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz biologiczny i chemiczny sens fermentacji alkoholowej oraz mlekowej i zapiszesz ich równania reakcji,'
  - 'samodzielnie zaplanujesz i przeprowadzisz doświadczenie badające wpływ temperatury na fermentację alkoholową (ze zmiennymi i próbą kontrolną),'
  - 'zinterpretujesz wynik próby z wodą wapienną oraz wyjaśnisz, dlaczego wrzątek nieodwracalnie zatrzymuje pracę drożdży (denaturacja enzymów),'
  - 'wskażesz zastosowania obu rodzajów fermentacji w piekarnictwie, mleczarstwie, kiszeniu żywności i produkcji bioetanolu.'
keywords: [fermentacja alkoholowa, fermentacja mlekowa, drożdże, bakterie mlekowe, woda wapienna, denaturacja enzymów, próba kontrolna, kwas mlekowy]
---

## Niewidzialni chemicy w Twojej kuchni

Zaczyn na pizzę albo chałkę odstawiony w ciepłe miejsce podwaja swoją objętość w godzinę, a po upieczeniu ma w środku tysiące pęcherzyków. Jeśli jednak zalejesz drożdże wrzątkiem, ciasto zostaje płaskie. W sąsiednim słoiku świeże ogórki w słonej wodzie nie psują się – po tygodniu stają się kwaśne i mogą przetrwać w spiżarni całą zimę.

Za pieczenie chleba, wyrób jogurtu, kiszenie warzyw i produkcję bioetanolu odpowiadają żywe mikroorganizmy: jednokomórkowe grzyby (**drożdże**) oraz **bakterie fermentacji mlekowej**. Dziś zamienisz szkolną pracownię w małe laboratorium i sprawdzisz, jak sterować ich pracą.

## Głębokie „dlaczego?”: po co komórce fermentacja, skoro daje mniej energii?

```recap
title: Przypomnienie – etanol, katalizatory i skala pH
tabs:
  - label: Etanol i alkohole
    text: |
      Etanol ($\text{C}_2\text{H}_5\text{OH}$) to lotna ciecz wrząca w $78^\circ\text{C}$, dobrze mieszająca się z wodą. W piekarnictwie odparowuje z ciasta w piekarniku, a w przemyśle służy jako bioetanol.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/alkohole-w-zyciu-i-toksycznosc
  - label: Katalizator i szybkość reakcji
    text: |
      Katalizator przyspiesza reakcję chemiczną, obniżając barierę energetyczną potrzebną do jej zajścia. W żywych komórkach rolę wyspecjalizowanych katalizatorów pełnią białkowe enzymy.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/szybkosc-reakcji-energia-aktywacji-i-katalizator
  - label: Skala pH i odczyn
    text: |
      Wodny roztwór o $\text{pH} < 7$ ma odczyn kwasowy. Kwas mlekowy obniża pH mleka i kiszonek do ok. $4{,}0\text{–}4{,}5$, co ścina białka mleka i hamuje bakterie gnilne.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/skala-ph-i-odczyn-roztworow-soli
```

Z biologii wiesz, że komórki najchętniej pozyskują energię w **oddychaniu tlenowym**. Spalają wtedy glukozę z udziałem tlenu do $\text{CO}_2$ i $\text{H}_2\text{O}$, uzyskując z jednej cząsteczki glukozy ok. $30\text{–}32$ cząsteczki **ATP** (gotowego, uniwersalnego nośnika energii w komórkach).

Co jednak robi komórka, gdy **zabraknie tlenu** – w gęstym wnętrzu ciasta, szczelnej beczce z kapustą albo w mięśniach sprintera? Przełącza się na awaryjny, **beztlenowy** rozkład cukrów – **fermentację**.

Fermentację prowadzą **enzymy** – wyspecjalizowane białka działające jak biologiczne katalizatory, które przyspieszają reakcję, ale ulegają zniszczeniu w wysokiej temperaturze (**denaturacja enzymów**, czyli nieodwracalna utrata przestrzennego kształtu białka). Z jednej cząsteczki glukozy powstają tylko $2$ cząsteczki ATP, ale proces biegnie błyskawicznie i bez dostępu tlenu.

### Dwa najważniejsze szlaki fermentacji

1. **Fermentacja alkoholowa** – prowadzą ją **drożdże** (np. *Saccharomyces cerevisiae*) w warunkach beztlenowych, w wodzie i temperaturze optymalnej ok. $25\text{–}38^\circ\text{C}$. **Substratem** (substancją wyjściową) jest cukier prosty – **glukoza** ($\text{C}_6\text{H}_{12}\text{O}_6$). Jeśli wsypiesz zwykły cukier stołowy (**sacharozę**, złożoną z dwóch połączonych cukrów prostych), enzymy drożdży najpierw rozłożą go na cukry proste. Produkty to **etanol** i gazowy **dwutlenek węgla**:

$$
\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{enzymy drożdży}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow
$$

```derivation
title: 'Bilans atomów w równaniu fermentacji alkoholowej'
intro: 'Dane: równanie $\text{C}_6\text{H}_{12}\text{O}_6 \to 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$; w glukozie jest $6$ atomów C, $12$ atomów H i $6$ atomów O. Szukane: czy po stronie produktów jest tyle samo atomów każdego pierwiastka.'
idea: 'W reakcji atomy nie znikają i nie powstają – zmieniają tylko partnerów. Po stronie produktów liczymy atomy każdego pierwiastka osobno: współczynnik przed wzorem mnoży wszystkie indeksy w tym wzorze.'
parts:
  - label: 'a) węgiel'
    steps:
      - text: 'Po prawej węgiel jest w etanolu i w dwutlenku węgla:'
        eq: '2 \cdot 2 + 2 \cdot 1 = 6'
        op: 'Porównujemy z glukozą'
        why: 'Współczynnik $2$ przed $\text{C}_2\text{H}_5\text{OH}$ to dwie cząsteczki, każda z $2$ atomami węgla – razem $4$. Dwie cząsteczki $\text{CO}_2$ mają po $1$ atomie węgla – kolejne $2$.'
    final: '6\ \text{C} = 6\ \text{C}'
  - label: 'b) wodór'
    steps:
      - text: 'Po prawej cały wodór jest w etanolu:'
        eq: '2 \cdot (5 + 1) = 12'
        op: 'Porównujemy z glukozą'
        why: 'Częsta pułapka: etanol $\text{C}_2\text{H}_5\text{OH}$ ma $5$ atomów wodoru w grupie etylowej i jeszcze $1$ w grupie $-\text{OH}$ – razem $6$. Dwie cząsteczki to $12$.'
    final: '12\ \text{H} = 12\ \text{H}'
  - label: 'c) tlen'
    steps:
      - text: 'Po prawej tlen jest w etanolu i w dwutlenku węgla:'
        eq: '2 \cdot 1 + 2 \cdot 2 = 6'
        op: 'Porównujemy z glukozą'
        why: 'Każda cząsteczka etanolu ma $1$ atom tlenu (w grupie $-\text{OH}$), a każda cząsteczka $\text{CO}_2$ – $2$. Dwie cząsteczki etanolu wnoszą więc $2$ atomy, dwie cząsteczki $\text{CO}_2$ – $4$.'
    final: '6\ \text{O} = 6\ \text{O}'
result: 'Po obu stronach równania jest dokładnie $6$ atomów węgla, $12$ atomów wodoru i $6$ atomów tlenu – bilans zgadza się co do jednego atomu.'
```

Jak w laboratorium mieć $100\%$ pewności, że ulatniające się pęcherzyki to rzeczywiście **dwutlenek węgla**? Wystarczy skierować gaz rurką do probówki z klarowną **wodą wapienną** (roztworem wodorotlenku wapnia $\text{Ca}(\text{OH})_2$). Pod wpływem $\text{CO}_2$ wytrąca się biały, nierozpuszczalny osad węglanu wapnia i ciecz wyraźnie **mętnieje**:

$$
\text{CO}_2 + \text{Ca}(\text{OH})_2 \longrightarrow \text{CaCO}_3\downarrow + \text{H}_2\text{O}
$$

2. **Fermentacja mlekowa** – prowadzą ją bez dostępu tlenu **bakterie fermentacji mlekowej** (np. z rodzaju *Lactobacillus*), w temperaturze ok. $20\text{–}42^\circ\text{C}$. Z jednej cząsteczki glukozy powstają dokładnie **dwie cząsteczki kwasu mlekowego** ($\text{CH}_3\text{CH}(\text{OH})\text{COOH}$, systematycznie kwas 2-hydroksypropanowy). W tym procesie **nie wydziela się żaden gaz**:

$$
\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{enzymy bakterii}} 2\,\text{CH}_3\text{CH}(\text{OH})\text{COOH}
$$

Co kwas mlekowy robi w kuchni? Obniża pH środowiska z obojętnego do ok. $4{,}0\text{–}4{,}5$:
- w mleku spadek pH wywołuje **koagulację** (łączenie się i ścinanie cząsteczek białka w gęsty skrzep) białka **kazeiny** – mleko gęstnieje i zmienia się w jogurt, kefir lub twaróg;
- w słoiku z ogórkami albo beczce z kapustą kwaśne środowisko (wsparte dodatkiem soli) **blokuje rozwój bakterii gnilnych i pleśni**, naturalnie konserwując warzywa.

```callout
kind: definicja
title: Fermentacja alkoholowa i mlekowa
text: |
  - **Fermentacja alkoholowa** – beztlenowy, enzymatyczny proces rozkładu cukrów (np. glukozy) prowadzony przez drożdże, w którym powstają **etanol** i **dwutlenek węgla**.
  - **Fermentacja mlekowa** – beztlenowy, enzymatyczny proces przekształcania cukrów prowadzony przez bakterie mlekowe (a także komórki mięśniowe podczas intensywnego wysiłku), którego produktem jest **kwas mlekowy** (bez wydzielania gazu).
```

## Stanowisko badawcze: projektujemy samodzielny eksperyment

```callout
kind: uwaga
title: Zasady BHP w pracowni
text: 'Załóż okulary ochronne i fartuch. Zachowaj szczególną ostrożność przy pracy z gorącą wodą ($80^\circ\text{C}$) – unikaj poparzeń i nie zalewaj zimnego, grubego szkła wrzątkiem. Choć używasz składników znanych z kuchni, w pracowni chemicznej **nigdy nie próbuj ani nie pij** żadnych mieszanin laboratoryjnych (zwłaszcza mając na stole wodę wapienną $\text{Ca}(\text{OH})_2$, która ma odczyn zasadowy i drażni skórę oraz oczy).'
```

Zaprojektujmy rzetelne doświadczenie według metody naukowej!

- **Pytanie badawcze:** *W jaki sposób temperatura otoczenia wpływa na szybkość fermentacji alkoholowej prowadzonej przez drożdże?*
- **Hipoteza (z uzasadnieniem):** Fermentacja przebiegnie najszybciej w umiarkowanym cieple ($35^\circ\text{C}$), w chłodzie ($4^\circ\text{C}$) zwolni, a w gorącu ($80^\circ\text{C}$) ustanie. Wynika to z właściwości białkowych enzymów drożdży, które w chłodzie pracują wolno, a w wysokiej temperaturze ulegają nieodwracalnej denaturacji.
- **Zmienne w doświadczeniu:**
  - **zmienna niezależna** (czynnik świadomie zmieniany przez badacza): temperatura wody w kolbach ($4^\circ\text{C}$, $35^\circ\text{C}$, $80^\circ\text{C}$);
  - **zmienna zależna** (wynik mierzony w doświadczeniu): intensywność wydzielania $\text{CO}_2$ (obwód balonika po $20\text{ min}$, liczba pęcherzyków gazu na minutę w wodzie wapiennej albo wskazanie czujnika $\text{CO}_2$);
  - **zmienne kontrolowane** (warunki utrzymywane jednakowo w każdej kolbie): ta sama masa drożdży ($2\text{ g}$), ta sama masa glukozy ($5\text{ g}$), ta sama objętość wody ($100\text{ cm}^3$), identyczne naczynia i ten sam czas obserwacji;
  - **próba kontrolna (kolba K):** próbka pozbawiona badanego substratu – $2\text{ g}$ drożdży i $100\text{ cm}^3$ wody ($35^\circ\text{C}$) **bez cukru**. Pozwala wykluczyć, że balonik pompuje się od samego ogrzanego powietrza.

```text
    Zestaw A: porownanie 4 prob (baloniki)           Zestaw B: identyfikacja CO2 (woda wapienna)

        ___      ___       _____      ___                rurka odprowadzajaca
       (   )    (   )     (     )    (   )              +---------------------+
        | |      | |      ( CO2 )     | |               |                     |
       /   \    /   \      \   /     /   \            [korek]                 v
      |  K  |  |  1  |     | 2 |    |  3  |          /       \             |     |
      |35 C |  | 4 C |     |35 C|   |80 C |         | drozdze |            | o o | <-- biale
      |bez  |  |z    |     |z   |   |z    |         |+ glukoza|            |CaCO3|   metnienie
      |cukru|  |gluk.|     |gluk|   |gluk.|         |  35 C   |            |     |   Ca(OH)2
      +-----+  +-----+     +----+   +-----+         +---------+            +-----+
```

Zanim przeczytasz instrukcję, sprawdź na modelu, czego się spodziewać.

```scene
model: biologia/eksperyment-drozdze
title: 'Przypomnij sobie w obrazie: drożdże, cukier i temperatura'
caption: 'Scena pokazuje dwie kolby naraz: A z cukrem i B bez cukru (jak kolba K). Temperaturę zmieniasz suwakiem – tak sprawdzisz po kolei warunki kolb 1, 2 i 3. Tempo jest umowne. Uwaga: model nie pamięta przegrzania – w prawdziwej kolbie ogrzanej do 80 °C enzymy są zniszczone na stałe.'
height: 500
controls:
  - { id: czas, label: Czas od początku, type: slider, min: 0, max: 30, step: 1, value: 0, unit: min }
  - { id: temperatura, label: Temperatura wody, type: slider, min: 0, max: 90, step: 1, value: 35, unit: "°C" }
steps:
  - title: Próba badawcza i kontrolna
    text: 'Kolba **A** to drożdże, woda i cukier. Kolba **B** – to samo, ale bez cukru: to odpowiednik kolby K. Obie stoją w tej samej kąpieli wodnej o temperaturze $35^\circ\text{C}$.'
    state: { czas: 0, temperatura: 35, cukierB: false }
  - title: 35 °C po 20 minutach
    text: 'W kolbie A enzymy drożdży rozkładają cukier na etanol i $\text{CO}_2$ – gaz napełnia balonik. W kolbie B balonik się nie zmienia: bez substratu nie ma fermentacji.'
    state: { czas: 20, temperatura: 35, cukierB: false }
    focus: balony
  - title: Co pokaże kolba w 4 °C?
    text: 'Zapisz przewidywanie: czy po 20 minutach balonik na kolbie A będzie tak samo duży?'
    state: { czas: 0, temperatura: 4, cukierB: false }
    focus: termometr
  - title: 4 °C po 20 minutach
    text: 'Prawie nic. W chłodzie cząsteczki poruszają się wolno, enzymy pracują bardzo powoli – ale nie są zniszczone.'
    state: { czas: 20, temperatura: 4, cukierB: false }
    focus: balony
  - title: 80 °C po 20 minutach
    text: 'Też nic, ale z innego powodu: wysoka temperatura zniszczyła kształt białek enzymatycznych (denaturacja). Tej kolby nie „obudzi” już ostudzenie.'
    state: { czas: 20, temperatura: 80, cukierB: false }
    focus: balony
  - title: Twoja kolej
    text: 'Ustaw czas na 20 minut i przesuwaj temperaturę. W jakim przedziale balonik rośnie najszybciej?'
    state: { czas: 20, temperatura: 35, cukierB: false }
parts:
  - id: proba-badawcza
    name: Kolba A – próba badawcza
    text: 'Drożdże, woda i cukier.'
  - id: proba-kontrolna
    name: Kolba B – próba kontrolna
    text: 'Drożdże i woda, bez cukru. Pokazuje, że balonik nie rośnie od samego ciepła.'
  - id: balony
    name: Baloniki
    text: 'Zbierają gaz. Ich wielkość to zmienna zależna.'
  - id: pecherzyki
    name: Pęcherzyki gazu
    text: 'Dwutlenek węgla – produkt fermentacji alkoholowej.'
  - id: termometr
    name: Termometr
    text: 'Temperatura kąpieli wodnej – zmienna niezależna w tym doświadczeniu.'
  - id: kapiel-wodna
    name: Kąpiel wodna
    text: 'Utrzymuje w obu kolbach tę samą temperaturę.'
```

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: ⚖️
    title: 'Przygotowanie czterech opisanych kolb (K, 1, 2, 3)'
    text: 'Odważ po $2\text{ g}$ drożdży do każdej z czterech kolb stożkowych ($250\text{ cm}^3$). Do kolb 1, 2 i 3 dosyp po $5\text{ g}$ glukozy. Kolbę K pozostaw **bez cukru** (próba kontrolna).'
  - icon: 🌡️
    title: 'Dodanie wody o kontrolowanej temperaturze'
    text: 'Zmierz termometrem temperaturę wody i wlej po $100\text{ cm}^3$: do kolby 1 zimną wodę z lodem ($4^\circ\text{C}$), do kolb K i 2 ciepłą wodę ($35^\circ\text{C}$), a do kolby 3 gorącą wodę ($80^\circ\text{C}$). Delikatnie wymieszaj zawartość i wstaw kolby do odpowiednich łaźni wodnych.'
  - icon: 🎈
    title: 'Szczelne zamknięcie i pomiar przez 20 minut'
    text: 'Po krótkim wyrównaniu temperatury w kolbach (aby samo ogrzane powietrze i para w kolbie 3 nie napompowały balonika na starcie) naciągnij na szyjki wszystkich czterech kolb jednakowe, wcześniej rozciągnięte baloniki (lub w kolbie 2 zastosuj korek z rurką zanurzoną w probówce z klarowną wodą wapienną). Zapisuj obserwacje co $5\text{ minut}$.'
  - icon: 🔬
    title: 'Dodatkowy test na gorącą próbkę (kolba 3)'
    text: 'Po $20\text{ minutach}$ ostudź kolbę 3 do temperatury $35^\circ\text{C}$ (uchylając na chwilę brzeg balonika, by wyrównać ciśnienie stygnącego powietrza i nie wciągnąć go do środka), a zimną kolbę 1 delikatnie ogrzej w łaźni $35^\circ\text{C}$. Sprawdź, która z nich „obudzi się” do życia – to kluczowy dowód na różnicę między spowolnieniem a zniszczeniem enzymów!'
done: Czas zapisać obserwacje i wyciągnąć naukowe wnioski!
```

### Co zaobserwujesz i jak to wyjaśnić?

| Próba | Warunki | Spodziewane obserwacje | Wyjaśnienie na poziomie cząsteczek i enzymów |
| :--- | :--- | :--- | :--- |
| **K (kontrolna)** | $35^\circ\text{C}$, brak glukozy | balonik pozostaje oklapnięty (śladowa piana) | brak substratu (cukru) – drożdże nie mają czego fermentować |
| **1 (zimna)** | $4^\circ\text{C}$, z glukozą | niemal brak piany i gazu; po ogrzaniu do $35^\circ\text{C}$ fermentacja rusza! | niska temperatura spowalnia ruchy cząsteczek i pracę enzymów, ale ich **nie niszczy** (drożdże przeżywają w uśpieniu – dlatego świeże drożdże trzyma się w lodówce!) |
| **2 (optymalna)** | $35^\circ\text{C}$, z glukozą | obfita piana, szybko rosnący balonik, białe **mętnienie wody wapiennej**, wyczuwalny zapach etanolu | temperatura optymalna dla enzymów drożdży – maksymalna szybkość reakcji $\text{C}_6\text{H}_{12}\text{O}_6 \to 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow$ |
| **3 (gorąca)** | $80^\circ\text{C}$, z glukozą | całkowity brak pęcherzyków gazu – nawet po późniejszym ostudzeniu do $35^\circ\text{C}$! | wysoka temperatura powoduje nieodwracalną **denaturację** białek enzymatycznych (zniszczenie ich kształtu przestrzennego) oraz śmierć komórek drożdży |

### Wariant B: szybkie badanie fermentacji mlekowej

Jeśli zamiast drożdży chcesz zbadać **fermentację mlekową**, wlej do dwóch czystych zlewek po $100\text{ cm}^3$ lekko podgrzanego mleka i dodaj po łyżeczce naturalnego jogurtu z żywymi bakteriami. Zmierz wyjściowe pH (ok. $6{,}6$).

Zlewkę A wstaw na $24\text{ h}$ do lodówki ($4^\circ\text{C}$), a zlewkę B do cieplarki lub termosu o temperaturze ok. $38\text{–}40^\circ\text{C}$. Następnego dnia porównaj konsystencję i pH obu próbek. W ciepłej zlewce mleko zamieni się w gęsty jogurt o **$\text{pH} \approx 4{,}4\text{–}4{,}6$** bez wydzielania gazu, a próbka z lodówki pozostanie płynna i niemal nie zmieni pH.

## Fermentacja wokół nas: kuchnia, zdrowie i paliwa

| Dziedzina | Rodzaj fermentacji | Jak wykorzystujemy produkty reakcji? |
| :--- | :--- | :--- |
| **Piekarnictwo** (chleb, bułki, pizza) | alkoholowa (oraz mlekowa w chlebie na zakwasie!) | Pęcherzyki $\text{CO}_2$ uwięzione w elastycznej sieci glutenu spulchniają ciasto. A co z etanolem? Wrze w $78^\circ\text{C}$, więc podczas pieczenia w ok. $200^\circ\text{C}$ niemal całkowicie odparowuje! |
| **Produkcja bioetanolu** | alkoholowa | Masowa fermentacja cukrów (z kukurydzy, buraków, zbóż) połączona z destylacją daje bioetanol dodawany do benzyny (np. E5, E10). |
| **Mleczarstwo** (jogurt, kefir, sery, maślanka) | mlekowa (w kefirze dodatkowo śladowa alkoholowa) | Kwas mlekowy obniża pH, ścina białka mleka (kazeinę), nadaje charakterystyczny smak i przedłuża trwałość. |
| **Kiszonki i pasze** (ogórki, kapusta, kimchi, kiszonka dla bydła) | mlekowa | Niskie pH chroni żywność przed gniciem bez użycia konserwantów chemicznych, a żywe bakterie mlekowe wspierają mikrobiom jelitowy. |

```callout
kind: ciekawostka
title: Czy „zakwasy” dzień po treningu to naprawdę kwas mlekowy w mięśniach?
text: 'Podczas bardzo intensywnego sprintu mięśniom brakuje tlenu i rzeczywiście przeprowadzają **fermentację mlekową**, wytwarzając mleczan (anion kwasu mlekowego) jako szybkie źródło energii. Jednak organizm usuwa go z mięśni już w ciągu kilkudziesięciu minut do paru godzin po treningu! Ból mięśni pojawiający się następnego dnia (tzw. DOMS) nie jest spowodowany zalegającym kwasem mlekowym, lecz drobnymi **mikrouszkodzeniami włókien mięśniowych** i stanem zapalnym podczas ich odbudowy.'
```

## Przećwicz projektowanie doświadczeń i obliczenia

```order
task: Ułóż etapy zaplanowania i przeprowadzenia badania wpływu temperatury na fermentację alkoholową w logicznej kolejności metody naukowej.
items:
  - Sformułowanie pytania badawczego i postawienie uzasadnionej hipotezy.
  - Wyznaczenie zmiennej niezależnej (temperatura), zależnej (ilość CO₂), zmiennych kontrolowanych oraz próby kontrolnej bez cukru.
  - Przygotowanie kolb z jednakowymi porcjami drożdży i glukozy oraz wlanie wody o temperaturach 4 °C, 35 °C i 80 °C.
  - Systematyczny pomiar objętości gazu w balonikach i weryfikacja gazu wodą wapienną.
  - Analiza wyników (w tym próby ostudzenia kolby 80 °C) i sformułowanie wniosku o denaturacji enzymów.
```

```reveal
title: 'Zadanie 1: Dlaczego kolba 1 po ogrzaniu ruszyła, a kolba 3 po ostudzeniu nie?'
prompt: 'Po zakończeniu głównej części doświadczenia kolbę z wodą o temperaturze $4^\circ\text{C}$ wstawiono do łaźni o temperaturze $35^\circ\text{C}$ – po kilkunastu minutach balonik zaczął się pompować. Kolbę z gorącą wodą ($80^\circ\text{C}$) również przestawiono do łaźni $35^\circ\text{C}$, ale nawet po godzinie balonik pozostał całkowicie pusty. Wyjaśnij oba wyniki na poziomie molekularnym.'
hint: 'Pomyśl o wpływie niskiej i bardzo wysokiej temperatury na strukturę przestrzenną białek enzymatycznych.'
answer: 'W temperaturze $4^\circ\text{C}$ enzymy drożdży jedynie zwolniły działanie z powodu małej energii kinetycznej cząsteczek, ale zachowały swoją budowę przestrzenną – po ogrzaniu do $35^\circ\text{C}$ odzyskały pełną aktywność. Natomiast w temperaturze $80^\circ\text{C}$ białka enzymatyczne uległy **nieodwracalnej denaturacji** (zniszczeniu struktury przestrzennej) i komórki drożdży zginęły, więc obniżenie temperatury nie mogło już przywrócić fermentacji.'
```

```reveal
title: 'Zadanie 2: Obliczenia stechiometryczne z równania fermentacji alkoholowej'
prompt: 'Oblicz, ile gramów **etanolu** oraz ile gramów **dwutlenku węgla** powstanie teoretycznie w wyniku całkowitej fermentacji alkoholowej **$90\text{ g}$ glukozy** ($\text{C}_6\text{H}_{12}\text{O}_6$). Przyjmij masy atomowe: $m_{\text{C}} = 12\text{ u}$, $m_{\text{H}} = 1\text{ u}$, $m_{\text{O}} = 16\text{ u}$.'
hint: 'Zapisz zbilansowane równanie reakcji, policz masy cząsteczkowe glukozy, etanolu i $\text{CO}_2$, a następnie skorzystaj z proporcji masowych (pamiętaj o współczynnikach $2$ przed produktami!).'
intro: 'Równanie: $\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{enzymy drożdży}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow$.'
idea: 'Współczynniki równania mówią, ile cząsteczek reaguje: z $1$ cząsteczki glukozy powstają $2$ cząsteczki etanolu i $2$ cząsteczki $\text{CO}_2$. Z mas cząsteczkowych (razem ze współczynnikami) dostajemy stosunek mas – i przenosimy go z unitów na gramy.'
parts:
  - label: 'a) etanol'
    steps:
      - text: 'Masa cząsteczkowa glukozy – $6$ atomów C, $12$ atomów H i $6$ atomów O:'
        eq: 'm_{\text{cz}}(\text{C}_6\text{H}_{12}\text{O}_6) = 6 \cdot 12\text{ u} + 12 \cdot 1\text{ u} + 6 \cdot 16\text{ u} = 180\text{ u}'
        op: 'Liczymy masę dwóch cząsteczek etanolu'
        why: 'Przed $\text{C}_2\text{H}_5\text{OH}$ stoi współczynnik $2$ – z jednej cząsteczki glukozy powstają dwie cząsteczki etanolu, więc w proporcji liczy się masa obu. Etanol ma $6$ atomów wodoru ($5 + 1$).'
      - eq: '2 \cdot m_{\text{cz}}(\text{C}_2\text{H}_5\text{OH}) = 2 \cdot (2 \cdot 12\text{ u} + 6 \cdot 1\text{ u} + 16\text{ u}) = 2 \cdot 46\text{ u} = 92\text{ u}'
        op: 'Przenosimy stosunek mas na gramy'
        why: 'Ze $180\text{ u}$ glukozy powstaje $92\text{ u}$ etanolu. Ten sam stosunek obowiązuje dla ogromnej liczby cząsteczek ważonych w gramach: ze $180\text{ g}$ glukozy powstaje $92\text{ g}$ etanolu.'
      - eq: 'm_{\text{etanol}} = \frac{90\text{ g}}{180\text{ g}} \cdot 92\text{ g}'
        op: 'Skracamy: $\frac{90}{180} = \frac{1}{2}$'
        why: '$90\text{ g}$ to połowa ze $180\text{ g}$ – fermentuje połowa „porcji wzorcowej”, więc powstaje połowa etanolu.'
    final: 'm_{\text{etanol}} = 46\text{ g}'
  - label: 'b) dwutlenek węgla'
    steps:
      - eq: '2 \cdot m_{\text{cz}}(\text{CO}_2) = 2 \cdot (12\text{ u} + 2 \cdot 16\text{ u}) = 2 \cdot 44\text{ u} = 88\text{ u}'
        op: 'Przenosimy stosunek mas na gramy'
        why: 'Przed $\text{CO}_2$ też stoi $2$. Ze $180\text{ g}$ glukozy (masa z podpunktu a) powstaje więc $88\text{ g}$ dwutlenku węgla.'
      - eq: 'm_{\text{CO}_2} = \frac{90\text{ g}}{180\text{ g}} \cdot 88\text{ g}'
        op: 'Skracamy: $\frac{90}{180} = \frac{1}{2}$'
    final: 'm_{\text{CO}_2} = 44\text{ g}'
result: 'Teoretycznie powstanie **$46\text{ g}$ etanolu** i **$44\text{ g}$ dwutlenku węgla**. Kontrola prawem zachowania masy: $46\text{ g} + 44\text{ g} = 90\text{ g}$ – tyle, ile było glukozy (w unitach: $92\text{ u} + 88\text{ u} = 180\text{ u}$).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Które równanie poprawnie przedstawia proces fermentacji alkoholowej glukozy?'
    options:
      - text: '$\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{enzymy drożdży}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow$'
        correct: true
      - text: '$\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \to 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$'
        feedback: 'To jest równanie oddychania tlenowego (całkowitego spalania glukozy), a fermentacja zachodzi bez udziału tlenu.'
      - text: '$\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{enzymy drożdży}} 2\,\text{CH}_3\text{CH}(\text{OH})\text{COOH}$'
        feedback: 'To równanie fermentacji mlekowej prowadzonej przez bakterie, nie fermentacji alkoholowej drożdży.'
  - question: 'Dlaczego w doświadczeniu badającym wpływ temperatury na drożdże przygotowano dodatkową kolbę w temperaturze 35 °C bez dodatku cukru?'
    options:
      - text: 'Jest to próba kontrolna – pozwala wykluczyć, że gaz pompujący balonik pochodzi wyłącznie z rozszerzania się ciepłego powietrza albo z samej zawiesiny drożdży bez glukozy.'
        correct: true
      - text: 'Ponieważ drożdże w temperaturze 35 °C produkują najwięcej alkoholu właśnie wtedy, gdy nie dostaną żadnego cukru.'
        feedback: 'Bez substratu (cukru) fermentacja nie może zachodzić – stąd w próbie kontrolnej balonik nie rośnie.'
      - text: 'Ponieważ cukier służy wyłącznie do zabarwienia roztworu na biało.'
        feedback: 'Glukoza jest głównym substratem chemicznym reakcji fermentacji, a nie barwnikiem.'
  - question: 'Czym różnią się produkty fermentacji mlekowej od produktów fermentacji alkoholowej?'
    options:
      - text: 'W fermentacji mlekowej powstaje wyłącznie kwas mlekowy (bez wydzielania gazu), natomiast w fermentacji alkoholowej powstają etanol oraz gazowy CO₂.'
        correct: true
      - text: 'W fermentacji mlekowej wydziela się tlen, a w alkoholowej wodór.'
        feedback: 'Żadna z tych fermentacji nie wydziela tlenu ani wodoru; gazem z fermentacji alkoholowej jest $\text{CO}_2$.'
      - text: 'Fermentacja mlekowa podnosi pH środowiska powyżej 10, a alkoholowa je obniża.'
        feedback: 'To właśnie kwas mlekowy wyraźnie obniża pH (zakwasza mleko i kiszonki do ok. $4{,}0\text{–}4{,}5$).'
  - question: 'Wskaż wszystkie poprawne obserwacje i wnioski dotyczące badania fermentacji w laboratorium.'
    multiple: true
    options:
      - { text: 'Gaz wydzielający się podczas fermentacji alkoholowej powoduje białe mętnienie klarownej wody wapiennej ($\text{CaCO}_3\downarrow$).', correct: true }
      - { text: 'Zalanie drożdży wodą o temperaturze $80^\circ\text{C}$ nieodwracalnie zatrzymuje fermentację z powodu denaturacji białek enzymatycznych.', correct: true }
      - { text: 'Spadek pH podczas fermentacji mlekowej ścina białko mleka (kazeinę) i hamuje rozwój bakterii gnilnych w kiszonkach.', correct: true }
      - { text: 'Chleb upieczony na drożdżach zawiera dużo etanolu, ponieważ etanol nie paruje w temperaturze pieczenia.' }
    explanation: 'Etanol wrze już w temperaturze $78^\circ\text{C}$, więc w rozgrzanym piekarniku ($200^\circ\text{C}$) niemal całkowicie odparowuje z ciasta.'
```

## Podsumowanie

- **Fermentacja** to beztlenowy, enzymatyczny rozkład cukrów, który pozwala mikroorganizmom szybko pozyskiwać energię w warunkach braku tlenu.
- **Fermentacja alkoholowa** ($\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{drożdże}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow$) wymaga umiarkowanego ciepła (ok. $25\text{–}38^\circ\text{C}$); powstający $\text{CO}_2$ potwierdzamy **białym mętnieniem wody wapiennej**.
- **Fermentacja mlekowa** ($\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{bakterie}} 2\,\text{CH}_3\text{CH}(\text{OH})\text{COOH}$) przebiega bez wydzielania gazu, a powstający kwas mlekowy obniża pH, ścinając kazeinę w mleku i konserwując kiszonki.
- Niska temperatura ($4^\circ\text{C}$) jedynie spowalnia enzymy drożdży, natomiast bardzo wysoka ($80^\circ\text{C}$) powoduje ich **nieodwracalną denaturację** i zatrzymuje proces na stałe.
- Rzetelny eksperyment wymaga jasnego podziału zmiennych (niezależnej, zależnej, kontrolowanych) oraz **próby kontrolnej** bez badanego czynnika lub substratu.
