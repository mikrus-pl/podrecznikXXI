---
title: "Powtórka: homeostaza"
requirements: ["III.1.2", "III.7.1", "III.7.2", "III.10.1", "III.10.2", "IV.1"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz najważniejsze mechanizmy homeostazy poznane w rozdziale: rolę skóry, nerek, hormonów, regulacji glukozy, temperatury i wody,'
  - 'połączysz narządy i hormony z ich dokładnymi funkcjami w utrzymywaniu równowagi organizmu,'
  - 'przećwiczysz zadania problemowe przed sprawdzianem z całego działu.'
keywords: [powtórka, homeostaza, skóra, nerki, wydalanie, hormony, tyroksyna, adrenalina, insulina, glukagon, termoregulacja, gospodarka wodna]
---

## Mapa rozdziału – sześć filarów równowagi

Zanim sprawdzisz swoją wiedzę w ćwiczeniach, przejdź jeszcze raz przez cały rozdział jak przez mapę dobrze zorganizowanego miasta. Każdy z tych sześciu kroków to jeden ważny mechanizm **homeostazy** – aktywnego utrzymywania stałych warunków wewnątrz ciała mimo zmian na zewnątrz.

```steps
title: Cały rozdział w sześciu krokach
steps:
  - icon: 🛡️
    title: '1. Homeostaza i skóra'
    text: 'Homeostaza to aktywne korygowanie odchyleń (jak termostat – na zasadzie **sprzężenia zwrotnego ujemnego**). Skóra ma trzy warstwy: **naskórek** (warstwa rogowa, **melanina**), **skórę właściwą** (naczynia, receptory, gruczoły potowe i łojowe, mieszki włosowe) oraz **tkankę podskórną** (tłuszcz). Pełni 5 funkcji: **ochronną, zmysłową, termoregulacyjną, wydzielniczą i wydalniczą**.'
  - icon: ✋
    title: '2. Receptory dotyku'
    text: 'Receptory dotyku leżą najgęściej na opuszkach palców (próg ok. $2\text{–}4\ \text{mm}$), rzadziej we wnętrzu dłoni, a najrzadziej na przedramieniu i ramieniu. **Im mniejszy próg w milimetrach, tym gęstsze receptory!** Umożliwia to precyzyjne ruchy, czytanie alfabetu Braille’a i szybkie wykrywanie urazów.'
  - icon: 🫘
    title: '3. Nerki i wydalanie'
    text: '**Wydalanie** (usuwanie odpadów przemiany materii: mocznika, $\text{CO}_2$, nadmiaru wody i soli przez **nerki, płuca i skórę**) to NIE **defekacja** (usuwanie niestrawionych resztek przez jelito grube). W nerkach miliony **nefronów** najpierw filtrują z krwi drobne substancje (bez krwinek i dużych białek), a potem odzyskują potrzebną wodę, całą glukozę i sole. Droga moczu: nerki → moczowody → pęcherz moczowy → cewka moczowa.'
  - icon: 🧪
    title: '4. Hormony – chemiczni posłańcy'
    text: '**Gruczoły dokrewne** nie mają przewodów i wydzielają **hormony** prosto do **krwi** (ścisła współpraca z układem krwionośnym!). Hormony działają tylko na komórki z pasującym **receptorem** – wolniej niż nerwy, ale dłużej i szerzej. Nad innymi gruczołami czuwa **przysadka mózgowa**. Kluczowe hormony: **tyroksyna** (tarczyca), **insulina i glukagon** (trzustka), **adrenalina** (nadnercza).'
  - icon: ⚖️
    title: '5. Pętla insulina–glukagon i cukrzyca typu 2'
    text: 'Po posiłku glukoza rośnie → **insulina** wpuszcza ją do komórek i każe wątrobie oraz mięśniom magazynować ją jako **glikogen**. Podczas głodu lub wysiłku glukoza spada → **glukagon** każe wątrobie rozłożyć glikogen na glukozę. W **cukrzycy typu 2** pojawia się **insulinooporność**, którą mogą zatrzymać lub spowolnić ruch, mniej cukrów prostych, więcej błonnika, prawidłowa masa ciała i sen.'
  - icon: 🌡️
    title: '6. Stała temperatura i gospodarka wodna'
    text: '**Termoregulacja** łączy skórę z układami ruchu (dreszcze), pokarmowym (paliwo), krwionośnym (transport ciepła) i oddechowym. **Gospodarka wodna** łączy skórę z układami pokarmowym, krwionośnym, oddechowym, hormonalnym i wydalniczym (zagęszczanie moczu). Antyperspirant punktowo pod pachami nie psuje termoregulacji, ale blokowanie dużych partii skóry groziłoby przegrzaniem.'
done: Gotowe – czas na trening pamięci!
```

## Szybka ściągawka – co się dzieje, gdy równowaga się chwieje?

Zanim zajrzysz do tabeli, sprawdź w dwóch scenach, jak organizm cofa odchylenie temperatury i stężenia glukozy.

```scene
model: biologia/skora-termostat
title: 'Pętla 1: temperatura ciała'
caption: 'Przekrój skóry – schemat, nie w skali. Termometr pokazuje temperaturę wnętrza ciała, suwak – temperaturę otoczenia. Progi reakcji są umowne (osoba w spoczynku), kierunki zmian – prawdziwe.'
height: 480
start: steps
params: { tryb: skora }
controls:
  - { id: temperatura, label: Temperatura otoczenia, type: slider, min: -15, max: 38, step: 1, value: 22, unit: "°C" }
  - { id: wilgotne, label: Parne powietrze, type: toggle, value: false }
steps:
  - title: Wewnątrz – prawie bez zmian
    text: 'Przy $22\ ^\circ\text{C}$ skóra niczego nie zmienia, a termometr pokazuje ok. $36{,}6\ ^\circ\text{C}$ we wnętrzu ciała. **Przypomnij:** co zrobią naczynia krwionośne i gruczoły potowe skóry, gdy na zewnątrz zrobi się $33\ ^\circ\text{C}$?'
    state: { temperatura: 22, wilgotne: false }
  - title: Upał – chłodzenie
    text: '**Sprawdź:** naczynia w skórze się **rozszerzają** (skóra czerwienieje), a gruczoły potowe wydzielają pot, który **paruje** i zabiera ciepło. Temperatura wnętrza ciała prawie stoi: odchylenie uruchomiło reakcję przeciwną – to **sprzężenie zwrotne ujemne**. **Co się stanie, gdy** powietrze będzie parne?'
    state: { temperatura: 33, wilgotne: false }
  - title: Parny upał
    text: '**Sprawdź:** w wilgotnym powietrzu pot prawie nie paruje i spływa po skórze. Chłodzenie słabnie, a temperatura wnętrza ciała wychodzi ponad normę. Chłodzi więc nie sama kropla potu, lecz jej **parowanie**.'
    state: { temperatura: 36, wilgotne: true }
  - title: A na mrozie?
    text: '**Przypomnij:** na mrozie organizm robi coś odwrotnego. Jakie reakcje chronią wtedy ciało przed utratą ciepła? Odpowiedz w pytaniu 5 testu, a potem przesuń suwak do $-15\ ^\circ\text{C}$ i porównaj.'
    state: { temperatura: 22, wilgotne: false }
parts:
  - id: receptory
    name: Receptory ciepła i zimna
    text: 'Czujniki pętli: meldują mózgowi, czy na zewnątrz robi się zimno, czy gorąco.'
  - id: naczynia
    name: Naczynia krwionośne skóry
    text: 'Zmieniają szerokość i tym samym ilość ciepłej krwi płynącej tuż pod powierzchnią skóry.'
  - id: gruczol-potowy
    name: Gruczoł potowy
    text: 'W upale wydziela pot. Parowanie potu zabiera ze skóry dużo ciepła; w parnym powietrzu pot paruje słabo i chłodzi gorzej.'
  - id: termometr
    name: Temperatura wnętrza ciała
    text: 'Prawidłowo ok. $36{,}2\text{–}37{,}0\ ^\circ\text{C}$. Wszystkie reakcje skóry, mięśni i krwi służą temu, żeby tę liczbę utrzymać.'
```

```scene
model: biologia/insulina-glukagon
title: 'Pętla 2: glukoza we krwi'
caption: 'Schemat bez skali: krew krąży w pętli jelito → wątroba → mięśnie → trzustka. Żółte romby – glukoza, fioletowe kropki – insulina, różowe – glukagon, sześciokąty – glikogen. Krzywa jest modelem, pasmo to norma na czczo 70–99 mg/dl. Przyciski w scenie odtwarzają 4 godziny w kilkanaście sekund; ten sam przycisk zatrzymuje przebieg.'
height: 480
start: steps
params: { zdarzenie: posilek, od: 0, do: 240 }
controls:
  - id: tryb
    label: Organizm
    type: choice
    value: zdrowa
    options: [{ value: zdrowa, label: zdrowa osoba }, { value: insulinoopornosc, label: insulinooporność }]
steps:
  - title: Cztery stacje
    text: 'Krew krąży przez **jelito**, **wątrobę**, **mięśnie** i **trzustkę**, a pasmo na wykresie to norma na czczo. **Przypomnij:** co się stanie z glukozą we krwi po obiedzie i jaki hormon wyśle wtedy trzustka?'
    state: { tryb: zdrowa, zdarzenie: posilek, od: 0, do: 0 }
  - title: Po obiedzie
    text: '**Sprawdź:** glukoza z jelita podnosi krzywą ponad pasmo normy, a trzustka wypuszcza do krwi **insulinę** (fioletowe kropki). **Przypomnij:** co insulina każe zrobić z nadmiarem glukozy mięśniom i wątrobie?'
    state: { tryb: zdrowa, zdarzenie: posilek, od: 0, do: 50 }
  - title: Zapas na później
    text: '**Sprawdź:** insulina otwiera komórkom mięśni „drzwi” dla glukozy, a jej nadmiar wątroba i mięśnie łączą w **glikogen** – sześciokąty się zapełniają. Krzywa wraca do normy: znów **sprzężenie zwrotne ujemne**, jak przy temperaturze. **Co się stanie, gdy** komórki słabo reagują na insulinę?'
    state: { tryb: zdrowa, zdarzenie: posilek, od: 50, do: 150 }
  - title: Zardzewiały zamek
    text: '**Sprawdź:** to **insulinooporność**. Trzustka wydziela dużo więcej insuliny, a glukoza po posiłku rośnie wyżej niż u zdrowej osoby (linia przerywana).'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 0, do: 90 }
  - title: Długi powrót do normy
    text: 'Glukoza wraca do pasma normy dużo później niż u zdrowej osoby. Jeśli taki stan trwa latami, rozwija się **cukrzyca typu 2**. Co pomaga ją zatrzymać lub spowolnić – napiszesz w zadaniu 3.'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 90, do: 240 }
  - title: A w nocy?
    text: '**Przypomnij:** śpisz osiem godzin bez jedzenia. Dlaczego glukoza we krwi nie spada do zera i który hormon wtedy pracuje? Odpowiedz w zadaniu 3, a potem sprawdź przyciskiem **„Głód”** w scenie.'
    state: { tryb: zdrowa, zdarzenie: posilek, od: 0, do: 0 }
parts:
  - id: jelito
    name: Jelito cienkie
    text: 'Po posiłku glukoza z trawienia wchłania się tu do krwi. Krew z jelita płynie najpierw do wątroby.'
  - id: watroba
    name: Wątroba
    text: 'Magazyn glukozy: sześciokąty to zapasowy glikogen.'
  - id: miesnie
    name: Mięśnie
    text: 'Insulina jak klucz otwiera komórkom mięśni „drzwi” dla glukozy (dwie kreski u góry się rozsuwają). Część glukozy mięśnie odkładają jako glikogen.'
  - id: trzustka
    name: Trzustka
    text: 'Czujnik i regulator: wykrywa stężenie glukozy we krwi i wydziela hormony – **insulinę** (fioletowe komórki) albo **glukagon** (różowe).'
  - id: krew
    name: Krew
    text: 'Rozwozi glukozę (żółte romby) i hormony (fioletowe i różowe kropki) po całym ciele. Im więcej znaczków, tym większe stężenie.'
  - id: hormony
    name: Insulina i glukagon we krwi
    text: 'Paski pokazują, ile jest każdego hormonu, a biała kreska – poziom spoczynkowy.'
  - id: wykres
    name: Wykres glukozy
    text: 'Stężenie glukozy we krwi przez 4 godziny. Pasmo to norma na czczo: 70–99 mg/dl.'
```

| Parametr homeostazy | Gdy wartość rośnie za wysoko | Gdy wartość spada za nisko | Główni współpracujący „gracze” |
|---|---|---|---|
| **temperatura ciała** (ok. $36{,}6\ ^\circ\text{C}$) | rozszerzenie naczyń skóry, silne pocenie i parowanie potu, szybszy oddech | zwężenie naczyń skóry, dreszcze mięśniowe, gęsia skórka, produkcja ciepła z pokarmu | skóra + układy ruchu, pokarmowy, krwionośny, oddechowy |
| **stężenie glukozy we krwi** (na czczo $70\text{–}99\ \text{mg/dl}$) | trzustka wydziela **insulinę** → glukoza wnika do komórek i tworzy **glikogen** | trzustka wydziela **glukagon** → wątroba rozkłada **glikogen** na glukozę | trzustka, wątroba, mięśnie, układ krwionośny |
| **ilość wody w organizmie** | mniej hormonu oszczędzającego wodę → nerki wydalają dużo jasnego moczu | uczucie pragnienia + hormon z przysadki → nerki zagęszczają mocz (ciemniejszy) | skóra + układy pokarmowy, krwionośny, oddechowy, hormonalny, wydalniczy |
| **nagłe zagrożenie lub wysiłek** | nadnercza wyrzucają **adrenalinę** → szybsze tętno i oddech, uwolnienie glukozy | po ustaniu stresu tętno i oddech wracają do spokoju, wraca sprawne trawienie | układ nerwowy, nadnercza, układ krwionośny, oddechowy, mięśnie |

## Fiszki – sprawdź definicje na głos

```flashcards
title: 'Najważniejsze pojęcia działu „Homeostaza”'
cards:
  - { front: 'homeostaza', back: 'Aktywne utrzymywanie względnie stałych warunków środowiska wewnętrznego organizmu mimo zmian w otoczeniu.' }
  - { front: 'sprzężenie zwrotne ujemne', back: 'Mechanizm regulacji, w którym wzrost jakiegoś parametru uruchamia działanie obniżające go, a spadek – działanie podwyższające.' }
  - { front: 'melanina', back: 'Ciemny barwnik wytwarzany w naskórku, chroniący DNA komórek skóry przed promieniowaniem UV.' }
  - { front: 'wydalanie a defekacja', back: 'Wydalanie usuwa odpady przemiany materii z komórek (mocznik, CO₂, nadmiar wody i soli); defekacja usuwa niestrawione resztki pokarmu z jelita grubego.' }
  - { front: 'nefron', back: 'Mikroskopijna jednostka filtrująca w nerce (ok. miliona w każdej nerce); filtruje krew i odzyskuje potrzebną wodę, glukozę oraz sole.' }
  - { front: 'gruczoł dokrewny', back: 'Gruczoł bez przewodów wyprowadzających, wydzielający hormony bezpośrednio do krwi.' }
  - { front: 'receptor hormonalny', back: 'Specjalne białko komórki docelowej dopasowane jak zamek do konkretnego hormonu (klucza).' }
  - { front: 'tyroksyna', back: 'Hormon tarczycy (zawiera jod), regulujący tempo metabolizmu oraz prawidłowy wzrost i rozwój.' }
  - { front: 'adrenalina', back: 'Hormon nadnerczy uruchamiający reakcję „walcz lub uciekaj”: szybsze bicie serca, głębszy oddech, uwolnienie glukozy dla mięśni.' }
  - { front: 'insulina i glukagon', back: 'Antagonistyczne hormony trzustki: insulina obniża poziom glukozy we krwi, a glukagon go podwyższa.' }
  - { front: 'glikogen', back: 'Zapasowy wielocukier odkładany z nadmiaru glukozy w wątrobie i mięśniach.' }
  - { front: 'insulinooporność', back: 'Stan, w którym komórki słabo reagują na insulinę – główny mechanizm prowadzący do cukrzycy typu 2.' }
```

## Połącz i uporządkuj

```match
title: Połącz element organizmu z jego zadaniem w utrzymaniu równowagi
pairs:
  - { left: 'tarczyca (tyroksyna)', right: 'ustawia tempo przemiany materii i wspiera wzrost' }
  - { left: 'nadnercza (adrenalina)', right: 'przyspiesza bicie serca i oddech w sytuacji nagłego stresu' }
  - { left: 'trzustka (insulina)', right: 'ułatwia wnikanie glukozy do komórek i magazynowanie glikogenu' }
  - { left: 'nefrony w nerkach', right: 'filtrują krew, usuwają mocznik i odzyskują glukozę oraz wodę' }
  - { left: 'gruczoły potowe skóry', right: 'chłodzą ciało parowaniem potu i wydalają nadmiar soli z wodą' }
  - { left: 'płuca', right: 'wydalają dwutlenek węgla i parę wodną podczas wydechu' }
  - { left: 'tkanka podskórna', right: 'chroni przed utratą ciepła i amortyzuje urazy mechaniczne' }
```

```order
task: 'Ułóż etapy regulacji stężenia glukozy we krwi – od zjedzenia obiadu aż do późnego popołudnia na treningu.'
items:
  - 'po obiedzie rośnie stężenie glukozy we krwi'
  - 'trzustka wydziela insulinę, która powoduje magazynowanie glikogenu w wątrobie'
  - 'stężenie glukozy wraca do normy'
  - 'podczas popołudniowego treningu mięśnie zużywają glukozę i jej poziom spada'
  - 'trzustka wydziela glukagon, który daje wątrobie sygnał do rozkładu glikogenu na glukozę'
```

## Zadania przekrojowe

Spróbuj najpierw odpowiedzieć samodzielnie (na głos albo na kartce), a dopiero potem odsłoń wzorcową odpowiedź!

```reveal
title: 'Zadanie 1 – skóra jako wielozadaniowy narząd'
prompt: 'Wymień trzy warstwy skóry od zewnątrz do wnętrza i dla każdej z nich podaj jeden konkretny przykład elementu budowy, który pomaga w utrzymaniu homeostazy.'
hint: 'Przypomnij sobie naskórek (barwnik/warstwa rogowa), skórę właściwą (naczynia/gruczoły/receptory) i tkankę podskórną (tłuszcz).'
answer: '1. **Naskórek:** warstwa rogowa chroni przed drobnoustrojami i wysychaniem, a **melanina** osłania komórki przed promieniowaniem UV. 2. **Skóra właściwa:** **naczynia krwionośne** (rozszerzanie i zwężanie) oraz **gruczoły potowe** regulują temperaturę i usuwają nadmiar soli oraz mocznik, a **receptory** ostrzegają przed zagrożeniem. 3. **Tkanka podskórna:** warstwa **tkanki tłuszczowej** izoluje przed utratą ciepła i amortyzuje uderzenia.'
```

```reveal
title: 'Zadanie 2 – detektyw wydalania'
prompt: 'Uczeń zapisał w zeszycie zdanie: „Wydalanie polega na usuwaniu kału z jelita grubego, a jedynym narządem wydalniczym są nerki”. Wskaż oba błędy w tym zdaniu i napisz jego poprawną wersję.'
hint: 'Przypomnij sobie różnicę między defekacją a wydalaniem oraz wszystkie trzy narządy wydalające odpady.'
answer: 'Błąd 1: Usuwanie niestrawionych resztek pokarmu z jelita grubego to **defekacja** (praca układu pokarmowego), a nie wydalanie – wydalanie usuwa zbędne produkty przemiany materii z komórek (np. mocznik, $\text{CO}_2$, nadmiar wody i soli). Błąd 2: Nerki nie są jedynym narządem wydalającym – w wydalaniu uczestniczą także **płuca** ($\text{CO}_2$ i para wodna) oraz **skóra** (gruczoły potowe usuwają wodę, sole i ślady mocznika).'
```

```reveal
title: 'Zadanie 3 – cukier pod kontrolą i profilaktyka'
prompt: 'Wyjaśnij, dlaczego w organizmie zdrowej osoby stężenie glukozy we krwi nie spada do zera nawet podczas ośmiogodzinnego snu w nocy. Następnie podaj trzy konkretne zmiany stylu życia, które pomagają zatrzymać rozwój cukrzycy typu 2.'
hint: 'W pierwszej części odwołaj się do glukagonu i wątroby; w drugiej – do insulinooporności.'
answer: 'Podczas nocnej przerwy od jedzenia, gdy poziom glukozy zaczyna spadać, trzustka wydziela **glukagon**. Daje on sygnał **wątrobie**, aby stopniowo rozkładała zapasowy **glikogen** na glukozę i wypuszczała ją do krwi – dzięki temu mózg i inne narządy mają stałe paliwo. Aby spowolnić lub zatrzymać **cukrzycę typu 2**, warto: (1) wprowadzić regularny ruch (zwiększa wrażliwość mięśni na insulinę), (2) ograniczyć cukry proste i słodzone napoje na rzecz warzyw i błonnika, (3) zadbać o prawidłową masę ciała i regularny sen.'
```

```reveal
title: 'Zadanie 4 – jak pięć układów ratuje przed upałem i odwodnieniem?'
prompt: 'Podczas górskiej wycieczki w trzydziestostopniowym upale ciało poci się obficie, skóra jest czerwona, oddech przyspieszony, pojawia się silne pragnienie, a po powrocie mocz jest wyraźnie ciemnożółty. Wyjaśnij, na czym polega współpraca skóry, układu krwionośnego, hormonalnego i wydalniczego w tej sytuacji.'
hint: 'Podziel odpowiedź na dwa zadania: oddawanie ciepła (termoregulacja) i ratowanie zapasów wody.'
answer: 'Aby oddać nadmiar ciepła, **układ krwionośny** kieruje więcej krwi do rozszerzonych naczyń w **skórze** (zaczerwienienie), a gruczoły potowe produkują pot, którego parowanie chłodzi ciało. Duża utrata wody z potem zagęszcza krew – wtedy mózg i **układ hormonalny** wywołują pragnienie oraz wysyłają do nerek hormon nakazujący oszczędzanie wody. W odpowiedzi **układ wydalniczy (nerki)** wchłania zwrotnie więcej wody do krwi i wytwarza mniej, za to ciemnożółtego, zagęszczonego moczu.'
```

## Sprawdź się

```quiz
title: 'Test powtórkowy – sześć pytań'
questions:
  - question: 'Która para poprawnie łączy warstwę skóry z jej elementem?'
    options:
      - { text: 'naskórek – melanina i warstwa rogowa', correct: true }
      - { text: 'naskórek – gęsta sieć naczyń krwionośnych i gruczoły potowe', feedback: 'Naskórek nie ma naczyń krwionośnych – leżą one w skórze właściwej.' }
      - { text: 'tkanka podskórna – linia papilarna i warstwa rogowa', feedback: 'Tkanka podskórna składa się głównie z tkanki tłuszczowej.' }
  - question: 'Co NIE powinno znajdować się w prawidłowym moczu zdrowego człowieka?'
    options:
      - { text: 'glukoza, duże białka i krwinki', correct: true }
      - { text: 'woda i mocznik', feedback: 'Woda i mocznik to główne, normalne składniki moczu.' }
      - { text: 'nadmiar soli mineralnych', feedback: 'Nadmiar soli mineralnych jest prawidłowo usuwany przez nerki w moczu.' }
  - question: 'Dlaczego układ hormonalny nie mógłby pełnić swojej funkcji bez układu krwionośnego?'
    options:
      - text: 'Gruczoły dokrewne nie mają przewodów wyprowadzających i korzystają z krwi jako drogi transportu hormonów do komórek docelowych.'
        correct: true
      - text: 'Wszystkie hormony powstają wewnątrz czerwonych krwinek.'
        feedback: 'Hormony powstają w gruczołach dokrewnych (np. tarczycy, trzustce, nadnerczach), a krew tylko je przewozi.'
      - text: 'Krew zamienia sygnały hormonalne w impulsy nerwowe.'
        feedback: 'Hormony pozostają cząsteczkami chemicznymi – krew rozprowadza je do komórek z receptorami.'
  - question: 'Który hormon uwalnia zapasową glukozę z wątroby podczas głodu lub długiego wysiłku?'
    options:
      - { text: 'glukagon (z trzustki)', correct: true }
      - { text: 'insulina (z trzustki)', feedback: 'Insulina działa odwrotnie – obniża glukozę we krwi i pobudza odkładanie glikogenu.' }
      - { text: 'tyroksyna (z tarczycy)', feedback: 'Tyroksyna reguluje ogólne tempo metabolizmu i wzrost, a nie antagonistyczną pętlę z insuliną.' }
  - question: 'Które zestawy reakcji pomagają utrzymać stałą temperaturę ciała na silnym mrozie?'
    multiple: true
    options:
      - { text: 'zwężenie naczyń krwionośnych w skórze', correct: true }
      - { text: 'mimowolne skurcze mięśni (dreszcze)', correct: true }
      - { text: 'izolacja cieplna przez warstwę tłuszczu w tkance podskórnej', correct: true }
      - { text: 'obfite pocenie się i rozszerzenie naczyń w skórze', feedback: 'Te reakcje chłodzą organizm w upale, a na mrozie przyspieszyłyby wychłodzenie!' }
  - question: 'Które zdanie poprawnie opisuje działanie antyperspirantu stosowanego punktowo pod pachami?'
    options:
      - text: 'Czasowo ogranicza pocenie na niewielkim fragmencie skóry, więc nie zaburza termoregulacji całego organizmu.'
        correct: true
      - text: 'Całkowicie zatrzymuje parowanie potu na całej powierzchni ciała.'
        feedback: 'Pachy to ok. 1% powierzchni skóry – pozostałe 99% ciała nadal swobodnie się poci.'
      - text: 'Działa dokładnie tak samo jak dezodorant, nie wpływając na gruczoły potowe.'
        feedback: 'To dezodorant nie ogranicza potu; antyperspirant czasowo zwęża ujścia gruczołów potowych.'
```

```callout
kind: wskazowka
title: 'Lista kontrolna przed sprawdzianem'
text: |
  Sprawdź, czy umiesz bez zaglądania do notatek:

  1. wyjaśnić pojęcie **homeostazy** i sprzężenia zwrotnego ujemnego,
  2. wymienić **trzy warstwy skóry** oraz powiązać budowę skóry z jej **pięcioma funkcjami**,
  3. odróżnić **wydalanie** od **defekacji** i opisać pracę **nefronu** oraz drogę moczu,
  4. wyjaśnić współpracę układu hormonalnego z krwionośnym i podać funkcje **tyroksyny, insuliny, glukagonu i adrenaliny**,
  5. narysować w myślach pętlę **insulina–glukagon** (z rolą wątroby i glikogenu) oraz wyjaśnić profilaktykę cukrzycy typu 2,
  6. opisać współdziałanie układów w **termoregulacji** i **gospodarce wodnej**.

  Jeśli któryś punkt sprawia trudność – wróć na pięć minut do właściwej lekcji!
```

## Podsumowanie

- **Homeostaza** to efekt ciągłej współpracy wszystkich układów narządów, a nie praca jednego narządu w pojedynkę.
- **Skóra**, **nerki** (z płucami i gruczołami potowymi) oraz **układ hormonalny** (razem z układem krwionośnym) to kluczowi strażnicy równowagi wewnętrznej.
- **Insulina i glukagon** tworzą wzorcowy przykład działania antagonistycznego, pilnując poziomu glukozy we krwi.
- **Stała temperatura ($36{,}6\ ^\circ\text{C}$)** i **bilans wodny** wymagają jednoczesnego zgrania skóry, mięśni, przewodu pokarmowego, krążenia, oddychania, hormonów i nerek.
- Codzienne nawyki – picie wody, ruch, mądre odżywianie, sen i rozsądna higiena – bezpośrednio wspierają mechanizmy homeostazy.
