---
title: "Wazopresyna (ADH) i aldosteron: jak hormony sterują zagęszczaniem moczu i ciśnieniem osmotycznym krwi?"
requirements: ["V.5.3", "V.1.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz molekularny mechanizm działania wazopresyny (ADH) na akwaporyny w kanalikach zbiorczych nerki,
  - opiszesz mechanizm działania aldosteronu na resorpcję jonów sodu (Na⁺), wydalanie potasu (K⁺) i osmotyczny powrót wody do krwi,
  - porównasz wpływ wazopresyny i aldosteronu na ciśnienie osmotyczne krwi, objętość wydalanego moczu oraz częstość mikcji,
  - przewidzisz kierunek zmian stężenia ADH i aldosteronu w typowych sytuacjach życiowych (upał i wysiłek, wypicie dużej ilości wody, bardzo słony posiłek, spożycie alkoholu).
keywords: [wazopresyna, ADH, akwaporyny, osmoreceptory, przysadka mózgowa, aldosteron, kora nadnerczy, resorpcja sodu, mikcja, ciśnienie osmotyczne]
---

## Skąd nerka wie, czy pijesz litr wody, czy zjadasz paczkę słonych chipsów?

Znasz już niezwykły bilans pracy nerek: w ciągu doby w nefronach powstaje około $180\text{ l}$ moczu pierwotnego. Ponad $80\%$ tej objętości nerki odzyskują zawsze, niemal automatycznie w kanaliku I rzędu i pętli Henlego (to tzw. resorpcja obowiązkowa). Ale o tym, co stanie się z resztą płynu – czyli czy w najbliższych godzinach oddasz niewielką ilość ciemnego, zagęszczonego moczu, czy też co pół godziny będziesz szukać toalety z powodu obfitego, niemal bezbarwnego moczu – decyduje **bieżąca sytuacja Twojego organizmu**.

Nerki nie mają oczu ani kubków smakowych. Nie widzą, czy właśnie pijesz dużą butelkę wody, biegniesz w $32$-stopniowym upale, czy zjadasz paczkę bardzo słonych paluszków. Skąd więc komórki kanalików nerkowych dostają precyzyjne instrukcje?

Sterują nimi dwaj hormonalni dyrygenci gospodarki wodno-elektrolitowej: **wazopresyna (ADH)** oraz **aldosteron**. Każdy z nich reaguje na inny alarm, działa przez inny mechanizm molekularny i w specyficzny sposób wpływa na ciśnienie osmotyczne krwi, objętość moczu i częstość jego oddawania (**mikcji**).

## Dyrygent 1: Wazopresyna (ADH) – molekularny klucz do kanałów wodnych

Pełna nazwa tego hormonu kryje jego zadanie: **ADH** to skrót od angielskiego *antidiuretic hormone*, czyli **hormon antydiuretyczny** (przeciwdziałający diurezie, a więc ograniczający wydalanie moczu). Druga nazwa – **wazopresyna** – pochodzi stąd, że w dużych stężeniach potrafi dodatkowo zwężać drobne naczynia krwionośne, pomagając utrzymać ciśnienie krwi.

Ważna precyzja anatomiczna: wazopresyna jest **wytwarzana przez neurony w podwzgórzu**, a następnie transportowana wzdłuż ich aksonów do **tylnego płata przysadki mózgowej**, skąd w razie potrzeby zostaje uwalniana bezpośrednio do krwi!

### Głębokie dlaczego: jak osmoreceptory i akwaporyny ratują każdą kroplę?

```scene
model: biologia/skora-termostat
title: Bilans wody i wazopresyna (ADH)
caption: 'Litry na dobę – typowe wartości (woda z pokarmu i z komórek się nie zmienia); grubość strzałki pokazuje ilość wody. Fioletowa linia z przysadki do nerek to wazopresyna: im grubsza, tym więcej hormonu. Zmieniaj ilość napojów i rodzaj dnia.'
height: 480
start: steps
params: { tryb: woda }
steps:
  - title: Chłodny dzień
    text: 'Ile wody wchodzi, tyle wychodzi – bilans wynosi zero. Ciśnienie osmotyczne krwi jest w normie, wazopresyny wydziela się umiarkowanie.'
    focus: bilans
    state: { picie: 1.5, dzien: chlodny }
  - title: Upał bez dolewania
    text: 'Pot zabiera dużo wody i trochę soli. Wody we krwi ubywa szybciej niż jonów – krew gęstnieje, rośnie jej **ciśnienie osmotyczne**.'
    focus: pot
    state: { picie: 1.5, dzien: upal }
  - title: Alarm osmoreceptorów
    text: 'Osmoreceptory w podwzgórzu tracą odrobinę wody i się kurczą. Podwzgórze włącza **pragnienie**, a z tylnego płata przysadki do krwi płynie **wazopresyna (ADH)**.'
    focus: hormon
    state: { picie: 1.5, dzien: upal }
  - title: Akwaporyny w kanalikach
    text: 'ADH wbudowuje kanały wodne (akwaporyny) w ścianę kanalików zbiorczych. Woda wraca osmotycznie do krwi: moczu jest mało, jest ciemny, a mikcja rzadsza.'
    focus: mocz
    state: { picie: 1.5, dzien: upal }
  - title: Sprzężenie zwrotne
    text: 'Po wypiciu ok. 3,5 l bilans wraca do zera, a ciśnienie osmotyczne krwi spada do normy – osmoreceptory się wyciszają i wydzielanie ADH maleje (sprzężenie zwrotne ujemne).'
    focus: hormon
    state: { picie: 3.5, dzien: upal }
  - title: Nadmiar wody
    text: 'Chłodny dzień i dużo picia: krew się rozcieńcza, ADH jest mało, akwaporyny wracają do wnętrza komórek. Nerki wydalają dużo jasnego moczu – mikcja jest częstsza.'
    focus: mocz
    state: { picie: 3.5, dzien: chlodny }
  - title: Twoja kolej
    text: 'Przesuwaj suwak picia w upale i w chłodny dzień. Kiedy wazopresyny jest najwięcej, a kiedy najmniej? Tę scenę zobacz jeszcze raz po przeczytaniu o aldosteronie: którego hormonu tu brakuje?'
    state: { picie: 1.5, dzien: chlodny }
parts:
  - id: bilans
    name: Bilans wodny
    text: 'Różnica między wodą przyjętą a utraconą w ciągu doby. W równowadze wynosi zero.'
  - id: pot
    name: Pot
    text: 'W upale i podczas wysiłku główna droga utraty wody – razem z jonami sodu i chlorkowymi.'
  - id: pragnienie
    name: Pragnienie
    text: 'Ośrodek w podwzgórzu, pobudzany przez osmoreceptory, gdy krew jest zbyt stężona.'
  - id: hormon
    name: Wazopresyna (ADH)
    text: 'Wytwarzana w podwzgórzu, uwalniana z tylnego płata przysadki. Wbudowuje akwaporyny w kanaliki zbiorcze nerki.'
  - id: mocz
    name: Mocz
    text: 'Dużo ADH – mało ciemnego, zagęszczonego moczu. Mało ADH – dużo jasnego, rozcieńczonego moczu.'
  - id: krew
    name: Krew
    text: 'Jej ciśnienie osmotyczne (ok. 290 mOsm/l) mierzą osmoreceptory w podwzgórzu.'
controls:
  - { id: picie, label: Wypite napoje, type: slider, min: 0, max: 4, step: 0.25, value: 1.5, unit: l }
  - id: dzien
    label: Dzień
    type: choice
    value: chlodny
    options: [{ value: chlodny, label: chłodny }, { value: upal, label: 'upał lub trening' }]
```

Prześledź krok po kroku, co dzieje się na poziomie błon komórkowych, gdy krew staje się zbyt zagęszczona (np. w upale albo po słonym posiłku):

```steps
title: Pętla działania wazopresyny (ADH)
steps:
  - icon: 📡
    title: '1. Alarm w podwzgórzu: osmoreceptory kurczą się'
    text: 'Gdy tracisz wodę lub zjadasz dużo soli, rośnie **ciśnienie osmotyczne krwi** (krew jest bardziej stężona niż $290\text{ mOsm/l}$). Wyspecjalizowane komórki nerwowe w podwzgórzu – **osmoreceptory** – tracą odrobinę wody przez osmozę i lekko się kurczą. Ta zmiana kształtu jest dla nich bezpośrednim bodźcem alarmowym!'
  - icon: 💉
    title: '2. Wyrzut ADH z tylnego płata przysadki'
    text: 'Pobudzone podwzgórze uruchamia jednocześnie uczucie **pragnienia** oraz uwalnia **wazopresynę (ADH)** z tylnego płata przysadki mózgowej prosto do krwiobiegu.'
  - icon: 🚪
    title: '3. Otwarcie mikroskopijnych bramek – akwaporyn!'
    text: 'ADH dopływa z krwią do komórek **kanalika zbiorczego** (i końcowej części kanalika krętego II rzędu) w nerce. Łączy się z receptorami i daje sygnał pęcherzykom czekającym wewnątrz komórek, aby wbudowały w błonę zwróconą do moczu tysiące białkowych kanałów wodnych – **akwaporyn**.'
  - icon: 💧
    title: '4. Osmoza wciąga czystą wodę z powrotem do krwi'
    text: 'Tkanka rdzenia nerki otaczająca kanalik zbiorczy jest bardzo silnie stężona (hipertoniczna). Gdy tylko w ścianie kanalika pojawią się akwaporyny, cząsteczki $\text{H}_2\text{O}$ błyskawicznie przenikają z kanalika przez osmozę z powrotem do krwi!'
  - icon: ⚖️
    title: '5. Krew się rozcieńcza, mocz się zagęszcza (sprzężenie zwrotne ujemne)'
    text: 'Powrót samej wody do krwi sprawia, że **ciśnienie osmotyczne krwi SPADA** do normy (co wycisza osmoreceptory i hamuje dalsze wydzielanie ADH!). Skutek w pęcherzu: **objętość moczu maleje**, mocz jest **ciemny i zagęszczony**, a **częstość mikcji spada**.'
done: A gdy wypijesz dużo wody, cały proces działa w drugą stronę!
```

Sprawdź od razu wariant odwrotny: **co dzieje się po wypiciu dużej ilości czystej wody ($1{,}5\text{ l}$)?**
Krew ulega lekkiemu rozcieńczeniu → **ciśnienie osmotyczne krwi spada** → osmoreceptory w podwzgórzu hamują uwalnianie ADH → komórki kanalika zbiorczego wciągają akwaporyny z powrotem z błony do wnętrza komórki → ściana kanalika staje się niemal nieprzepuszczalna dla wody! Nadmiar wody nie może wrócić do krwi, więc spływa do pęcherza: **rośnie objętość moczu** (jest jasny, bardzo rozcieńczony) i wyraźnie **rośnie częstość mikcji**.

```callout
kind: ciekawostka
title: Dlaczego alkohol odwadnia, a czym jest moczówka prosta?
text: '**Alkohol etylowy bezpośrednio hamuje uwalnianie wazopresyny (ADH)** z tylnego płata przysadki! Mimo że organizm wcale nie ma nadmiaru wody, kanaliki zbiorcze zamykają akwaporyny i nerki wylewają duże ilości rozcieńczonego moczu. To dlatego po alkoholu rośnie częstość wizyt w toalecie, a następnego ranka pojawiają się silne pragnienie i ból głowy – typowe objawy odwodnienia! Z kolei w rzadkiej chorobie zwanej **moczówką prostą** (brak produkcji ADH albo brak wrażliwości nerek na ADH) pacjent może wydalać nawet kilkanaście litrów bardzo rozcieńczonego moczu na dobę.'
```

## Dyrygent 2: Aldosteron – strażnik sodu i ciśnienia krwi

Wazopresyna reguluje przede wszystkim **stężenie (ciśnienie osmotyczne)** krwi, przepuszczając samą wodę. Ale co wtedy, gdy podczas obfitego pocenia się, biegunki, krwotoku albo diety bardzo ubogiej w sód **spada całkowita objętość i ciśnienie krwi**, a we krwi brakuje jonów $\text{Na}^+$? Wtedy na scenę wkracza drugi dyrygent: **aldosteron**.

Aldosteron jest hormonem steroidowym wytwarzanym przez **korę nadnerczy** – parzyste gruczoły leżące jak małe czapeczki na górnych biegunach obu nerek.

### Głębokie dlaczego: złota zasada „woda idzie za sodem”

Co dokładnie robi aldosteron, gdy spadek ciśnienia krwi dopływającej do nerek (wykrywany przez wyspecjalizowane komórki przy kłębuszku, które uwalniają enzym **reninę** i uruchamiają hormonalny układ renina-angiotensyna), niedobór jonów $\text{Na}^+$ albo nadmiar jonów $\text{K}^+$ pobudzą korę nadnerczy do jego wydzielania?

1. Aldosteron dociera z krwią do komórek **kanalika krętego II rzędu oraz początkowej części kanalika zbiorczego**.
2. Jako hormon steroidowy przenika przez błonę do wnętrza komórek kanalika i uruchamia w nich produkcję oraz wzmożoną pracę kanałów sodowych i pomp sodowo-potasowych ($\text{Na}^+/\text{K}^+$).
3. Komórki kanalika zaczynają **aktywnie wchłaniać zwrotnie więcej jonów sodu ($\text{Na}^+$)** z moczu z powrotem do krwi, a w zamian **nasilają wydalanie jonów potasu ($\text{K}^+$)** z krwi do moczu.
4. I tu działa żelazna zasada fizjologii płynów: **tam, gdzie aktywnie przepompowany zostaje sód ($\text{Na}^+$), tam natychmiast na drodze osmozy podąża woda ($\text{H}_2\text{O}$)!**

Jakie są efekty działania aldosteronu?
- **Zasób sodu, całkowita objętość osocza i ciśnienie tętnicze krwi ROSNĄ**, ratując ukrwienie mózgu i serca.
- **Ciśnienie osmotyczne krwi** zmienia się tylko nieznacznie – zostaje **utrzymane lub lekko wzrasta** (ponieważ wraz z zatrzymanym sodem wraca proporcjonalnie woda, więc rośnie głównie objętość płynu, a nie samo stężenie – w przeciwieństwie do ADH, które odzyskuje wyłącznie czystą wodę i wyraźnie *obniża* zbyt wysokie ciśnienie osmotyczne krwi!).
- Ponieważ z kanalika odzyskiwane są sód i woda, **objętość wydalanego moczu MALEJE**, a **częstość mikcji SPADA**.

```text
  SYTUACJA A: Zbyt wysokie cisnienie       SYTUACJA B: Spadek cisnienia/objetosci
  osmotyczne krwi (krew za gesta)          krwi lub niedobor jonow Na+
                 |                                        |
                 v                                        v
    Osmoreceptory w podwzgorzu               Nerki -> sygnal hormonalny ->
    -> Tylny plat przysadki                  -> Kora nadnerczy
                 |                                        |
                 v                                        v
         WAZOPRESYNA (ADH)                           ALDOSTERON
                 |                                        |
                 v                                        v
     Wbudowanie AKWAPORYN w sciane          Wzrost aktywnej resorpcji Na+
     kanalika zbiorczego nerki              (i wydalania K+) w kanalikach
                 |                                        |
                 v                                        v
     Powrot CZYSTEJ WODY do krwi            Powrot Na+ do krwi, a za nim
     (na drodze osmozy)                     osmotycznie podaza WODA
                 |                                        |
                 v                                        v
  - Cisnienie osmotyczne krwi SPADA        - Objetosc i cisnienie krwi ROSNA
    (wraca do normy)                       - Cisnienie osmotyczne utrzymane /
  - Objetosc moczu MALEJE (zageszczony)      lekko wzrasta (zatrzymanie Na+)
  - Czestosc mikcji SPADA                  - Objetosc moczu MALEJE
                                           - Czestosc mikcji SPADA
```

## Porównanie twarzą w twarz: wazopresyna (ADH) kontra aldosteron

Zestawienie obu hormonów w jednej tabeli pozwala szybko wychwycić podobieństwa i kluczowe różnice:

| Cecha | Wazopresyna (ADH) | Aldosteron |
|---|---|---|
| **Miejsce produkcji i uwalniania** | Produkowana w **podwzgórzu**, uwalniana przez **tylny płat przysadki mózgowej** | Produkowany i uwalniany przez **korę nadnerczy** |
| **Główny bodziec wyzwalający** | **Wzrost ciśnienia osmotycznego krwi** (wykrywany przez osmoreceptory) oraz duży spadek objętości krwi | **Spadek objętości i ciśnienia krwi**, niedobór $\text{Na}^+$ lub nadmiar $\text{K}^+$ we krwi |
| **Miejsce działania w nefronie** | Kanalik zbiorczy (i końcowa część kanalika krętego II rzędu) | Kanalik kręty II rzędu i początkowa część kanalika zbiorczego |
| **Mechanizm molekularny** | Wbudowanie kanałów wodnych (**akwaporyn**) w błonę komórek kanalika → resorpcja samej wody | Aktywacja kanałów i pomp jonowych → aktywna resorpcja **$\text{Na}^+$** (z osmotycznym powrotem wody) oraz wydalanie **$\text{K}^+$** |
| **Wpływ na ciśnienie osmotyczne krwi** | **Obniża** (rozcieńcza zbyt gęstą krew, zwracając samą wodę) | **Utrzymuje lub lekko podnosi** (zatrzymuje $\text{Na}^+$, a woda podąża za nim, zwiększając objętość osocza) |
| **Wpływ na objętość moczu** | **Zmniejsza** (mocz zagęszczony, ciemny) | **Zmniejsza** (mniej $\text{Na}^+$ i wody trafia do moczu) |
| **Wpływ na częstość mikcji** | **Zmniejsza** (rzadsze oddawanie moczu) | **Zmniejsza** (rzadsze oddawanie moczu) |

```callout
kind: zapamietaj
title: Kluczowa różnica, o którą najczęściej pytają na sprawdzianach!
text: 'Oba hormony **zmniejszają objętość moczu i częstość mikcji**, więc łatwo je ze sobą pomylić. Zapamiętaj ich „specjalizacje”: **ADH = regulator samej WODY** (przez akwaporyny) → obniża za wysokie ciśnienie osmotyczne krwi. **Aldosteron = regulator SODU ($\text{Na}^+$)** → zatrzymuje sód (i usuwa potas), a woda idzie za sodem, podnosząc objętość i ciśnienie krwi!'
```

```callout
kind: wskazowka
title: Dlaczego leki na nadciśnienie często ingerują w układ aldosteronu?
text: 'Jeśli w organizmie utrzymuje się przewlekle zbyt wysoka aktywność układu pobudzającego wydzielanie **aldosteronu**, nerki stale zatrzymują nadmiar jonów $\text{Na}^+$ i towarzyszącą im wodę. Rośnie objętość krwi i utrzymuje się wysokie ciśnienie tętnicze. Z tego powodu współczesna kardiologia wykorzystuje leki blokujące ten szlak (lub działanie samego aldosteronu w kanalikach nerkowych) – pozwalają one nerkom bezpiecznie usunąć nadmiar sodu i wody, odciążając serce i naczynia krwionośne.'
```

## Scenariusze z życia: kiedy hormony współpracują, a kiedy działają przeciwstawnie?

Sprawdź, jak te dwa hormony reagują w trzech codziennych sytuacjach. Zwróć szczególną uwagę na scenariusz 3 – potrafi zaskoczyć nawet osoby, które wykuły definicje na pamięć!

| Scenariusz | Co dzieje się z krwią? | Poziom ADH | Poziom aldosteronu | Objętość moczu i częstość mikcji |
|---|---|---|---|---|
| **1. Intensywny bieg w upale $32^\circ\text{C}$ bez picia** | Utrata wody i sodu z potem → rośnie ciśnienie osmotyczne krwi i spada jej objętość | **Rośnie** (ratuje wodę) | **Rośnie** (ratuje $\text{Na}^+$ i ciśnienie krwi) | Bardzo **mała objętość** ciemnego moczu, **rzadka mikcja** |
| **2. Wypicie $1{,}5\text{ l}$ czystej wody w spoczynku** | Krew lekko rozcieńczona, jej objętość lekko wzrasta → spada ciśnienie osmotyczne | **Spada** (akwaporyny znikają z błon) | **Spada** (nie trzeba zwiększać objętości krwi) | **Duża objętość** jasnego, rozcieńczonego moczu, **częsta mikcja** |
| **3. Zjedzenie bardzo słonej kolacji (np. chipsy i solone orzeszki) bez popijania** | Nadmiar wchłoniętego $\text{Na}^+$ silnie podnosi ciśnienie osmotyczne krwi (a woda z tkanek lekko zwiększa objętość osocza) | **Rośnie** (musi zatrzymać wodę i rozcieńczyć krew; silne pragnienie!) | **Spada!** (sodu jest za dużo – nerki muszą się go pozbyć z moczem!) | **Mała objętość** bardzo słonego, zagęszczonego moczu, **rzadka mikcja** |

## Zadania problemowe i powtórka pojęć

```reveal
title: 'Zadanie 1: Zagadka bardzo słonej kolacji'
prompt: 'Po zjedzeniu dużej porcji bardzo słonych przekąsek bez popijania poziom wazopresyny (ADH) we krwi **wzrósł**, natomiast poziom aldosteronu **spadł**. Dlaczego te dwa hormony zareagowały w przeciwnych kierunkach, skoro w upale oba rosną jednocześnie?'
hint: 'Sprawdź osobno, co stało się z ciśnieniem osmotycznym krwi (bodziec dla ADH) oraz co stało się z ilością jonów $\text{Na}^+$ i objętością osocza (bodziec dla aldosteronu).'
answer: 'Wchłonięty z jelita chlorek sodu podniósł **ciśnienie osmotyczne krwi** – osmoreceptory w podwzgórzu natychmiast wywołały wyrzut **ADH** (by zatrzymać wodę w nerkach i rozcieńczyć krew) oraz uczucie pragnienia. Jednocześnie we krwi znalazł się **nadmiar jonów $\text{Na}^+$** (a osmotyczny napływ wody z płynu tkankowego lekko zwiększył objętość krwi), dlatego kora nadnerczy **zahamowała wydzielanie aldosteronu** – dzięki temu nefrony zmniejszają resorpcję sodu i mogą usunąć jego nadmiar z moczem!'
```

```reveal
title: 'Zadanie 2: Dwie przyczyny częstego oddawania jasnego moczu'
prompt: 'U Osoby X w badaniu laboratoryjnym stwierdzono niemal zerowe stężenie wazopresyny (ADH) po spożyciu napoju alkoholowego. U Osoby Y stężenie ADH we krwi jest bardzo wysokie, ale komórki jej kanalików zbiorczych mają wrodzony defekt białek receptorowych dla ADH (jedna z postaci moczówki prostej). Wyjaśnij, dlaczego u obu osób występuje bardzo duża objętość rozcieńczonego moczu i zwiększona częstość mikcji, choć poziom ADH we krwi jest u nich skrajnie różny.'
hint: 'Zastanów się, co jest warunkiem koniecznym do tego, aby woda wróciła z kanalika zbiorczego do krwi – czy wystarczy sama obecność hormonu we krwi, czy potrzebne jest wbudowanie akwaporyn w błonę?'
answer: 'Warunkiem odzyskiwania wody w kanaliku zbiorczym jest **wbudowanie akwaporyn w błonę komórek kanalika**. U Osoby X alkohol zablokował uwalnianie ADH z tylnego płata przysadki, więc do nerek nie dociera sygnał otwierający akwaporyny. U Osoby Y hormonu we krwi nie brakuje, ale uszkodzone receptory w kanalikach zbiorczych nie potrafią odebrać jego sygnału – więc akwaporyny również nie trafiają do błony! W obu przypadkach ściany kanalików zbiorczych pozostają nieprzepuszczalne dla wody, dlatego duże ilości wody trafiają do pęcherza, zwiększając objętość moczu i częstość mikcji.'
```

```flashcards
title: Fiszki – dyrygenci pracy nerek
cards:
  - { front: 'Wazopresyna (ADH)', back: 'Hormon antydiuretyczny wytwarzany w podwzgórzu i uwalniany przez tylny płat przysadki; wbudowuje akwaporyny w kanalik zbiorczy, obniża ciśnienie osmotyczne krwi, zmniejsza objętość moczu i częstość mikcji.' }
  - { front: 'Akwaporyny', back: 'Białkowe kanały wodne wbudowywane pod wpływem ADH w błonę komórek kanalika zbiorczego, umożliwiające szybki osmotyczny powrót wody z moczu do krwi.' }
  - { front: 'Osmoreceptory', back: 'Komórki w podwzgórzu wrażliwe na zmiany ciśnienia osmotycznego krwi; gdy krew jest zbyt gęsta, kurczą się i pobudzają wyrzut ADH oraz uczucie pragnienia.' }
  - { front: 'Aldosteron', back: 'Hormon steroidowy kory nadnerczy; zwiększa aktywną resorpcję Na⁺ (woda podąża za sodem) i wydalanie K⁺ w kanalikach, podnosi objętość i ciśnienie krwi, zmniejsza objętość moczu i częstość mikcji.' }
  - { front: 'Mikcja', back: 'Fizjologiczny proces opróżniania pęcherza moczowego (oddawania moczu); jej częstość maleje pod wpływem wysokiego poziomu ADH lub aldosteronu.' }
  - { front: 'Wpływ alkoholu na ADH', back: 'Alkohol etylowy hamuje uwalnianie ADH z przysadki mózgowej → mniej akwaporyn w kanalikach → obfity, rozcieńczony mocz, wzrost częstości mikcji i odwodnienie organizmu.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Na czym bezpośrednio polega molekularny mechanizm działania wazopresyny (ADH) w nerce?
    options:
      - text: Pobudza wbudowywanie białkowych kanałów wodnych (akwaporyn) w błonę komórek kanalika zbiorczego, co umożliwia osmotyczny powrót wody do krwi.
        correct: true
      - text: Powoduje całkowite zamknięcie tętniczki doprowadzającej krew do kłębuszka nerkowego.
        feedback: ADH nie zatrzymuje filtracji kłębuszkowej, lecz zwiększa przepuszczalność ścian kanalika zbiorczego dla wody.
      - text: Aktywnie pompuje glukozę z krwi do światła kanalika zbiorczego.
        feedback: Glukoza jest odzyskiwana w kanaliku I rzędu niezależnie od ADH; wazopresyna steruje przepływem samej wody przez akwaporyny.
    explanation: Pod wpływem ADH pęcherzyki wewnątrz komórek kanalika zbiorczego łączą się z błoną i umieszczają w niej akwaporyny, przez które woda ucieka osmotycznie do rdzenia nerki i wraca do krwi.
  - question: Jaką zmianę w pracy kanalików nerkowych wywołuje wzrost stężenia aldosteronu wydzielanego przez korę nadnerczy?
    options:
      - text: Nasila aktywną resorpcję jonów Na⁺ do krwi (za którymi osmotycznie podąża woda) oraz zwiększa wydalanie jonów K⁺ do moczu.
        correct: true
      - text: Blokuje resorpcję jonów Na⁺, aby jak najszybciej usunąć sód z krwiobiegu.
        feedback: Aldosteron przeciwnie – chroni zasoby sodu w organizmie, zwiększając jego aktywne wchłanianie zwrotne do krwi.
      - text: Hamuje wchłanianie wody, zwiększając objętość wydalanego moczu i częstość mikcji.
        feedback: Zatrzymywanie sodu pociąga za sobą osmotyczny powrót wody do krwi, co zmniejsza objętość moczu i obniża częstość mikcji.
    explanation: Aldosteron z kory nadnerczy oszczędza jony sodu (i wydala potas). Woda podąża osmotycznie za sodem, dzięki czemu rosną objętość i ciśnienie krwi, a maleją objętość moczu i częstość mikcji.
  - question: Jak zmieniają się ciśnienie osmotyczne krwi, objętość moczu oraz częstość mikcji po wzroście wydzielania wazopresyny (ADH) w warunkach lekkiego odwodnienia?
    options:
      - text: Ciśnienie osmotyczne krwi spada (wraca do normy), objętość moczu maleje, a częstość mikcji spada.
        correct: true
      - text: Ciśnienie osmotyczne krwi rośnie, objętość moczu rośnie, a częstość mikcji rośnie.
        feedback: Gdy ADH wraca wodę do krwi, krew staje się bardziej rozcieńczona (ciśnienie osmotyczne spada), a w pęcherzu zbiera się mniej moczu (rzadsza mikcja).
      - text: Ciśnienie osmotyczne krwi spada, ale objętość moczu i częstość mikcji gwałtownie rosną.
        feedback: Skoro więcej wody wraca z kanalików do krwi, to w moczu zostaje jej mniej – objętość moczu i częstość mikcji maleją.
    explanation: ADH przywraca czystą wodę do zbyt stężonej krwi (obniżając jej ciśnienie osmotyczne), a jednocześnie zagęszcza mocz, zmniejszając jego objętość i częstość mikcji.
  - question: 'Dlaczego po wypiciu napoju alkoholowego człowiek częściej oddaje obfity, jasny mocz, a rano odczuwa silne odwodnienie?'
    options:
      - text: Ponieważ alkohol hamuje uwalnianie wazopresyny (ADH) z tylnego płata przysadki, przez co kanaliki zbiorcze odzyskują mniej wody.
        correct: true
      - text: Ponieważ alkohol silnie pobudza wydzielanie aldosteronu i wazopresyny jednocześnie.
        feedback: Pobudzenie ADH i aldosteronu zmniejszyłoby, a nie zwiększyło objętość moczu i częstość mikcji.
      - text: Ponieważ alkohol zamienia cały mocznik w nerce w czystą wodę.
        feedback: Alkohol nie rozkłada mocznika na wodę; działa na ośrodek w podwzgórzu i przysadce, blokując wydzielanie ADH.
    explanation: Zahamowanie wydzielania ADH przez alkohol powoduje wycofanie akwaporyn ze ścian kanalików zbiorczych – woda ucieka z moczem, co zwiększa częstość mikcji i prowadzi do odwodnienia.
```

## Podsumowanie

- **Wazopresyna (ADH)** powstaje w **podwzgórzu** i jest uwalniana przez **tylny płat przysadki mózgowej**, gdy **osmoreceptory** wykryją zbyt wysokie ciśnienie osmotyczne krwi.
- ADH wbudowuje w ściany kanalików zbiorczych kanały wodne (**akwaporyny**), umożliwiając osmotyczny powrót czystej wody do krwi – dzięki temu **ciśnienie osmotyczne krwi spada** do normy, **objętość moczu maleje** (mocz się zagęszcza), a **częstość mikcji spada**.
- **Aldosteron** (hormon **kory nadnerczy**) uruchamia się przy spadku objętości i ciśnienia krwi lub niedoborze sodu: nasila aktywną resorpcję jonów **$\text{Na}^+$** (z wydalaniem **$\text{K}^+$**), a za sodem osmotycznie wraca woda – **rosną objętość i ciśnienie krwi**, ciśnienie osmotyczne jest utrzymywane lub lekko rośnie, a **objętość moczu i częstość mikcji maleją**.
- W różnych sytuacjach oba hormony mogą działać zgodnie (np. w upale oba rosną, po wypiciu dużej ilości wody oba spadają) albo przeciwstawnie (po bardzo słonym posiłku bez wody **rośnie ADH**, a **spada aldosteron**, by nerki usunęły nadmiar sodu i zatrzymały wodę).
- **Alkohol hamuje wydzielanie ADH**, zwiększając objętość rozcieńczonego moczu i częstość mikcji, co bezpośrednio prowadzi do odwodnienia organizmu.
