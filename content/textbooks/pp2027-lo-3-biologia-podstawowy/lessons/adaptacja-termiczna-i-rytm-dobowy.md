---
title: "Adaptacja termiczna i rytm dobowy temperatury: dlaczego nad ranem jest Ci chłodniej, a wieczorem cieplej?"
requirements: ["VIII.2"]
minutes: 45
status: szkic
goals:
  - przedstawisz fizjologiczny rytm dobowy temperatury wewnętrznej ciała oraz wskażesz rolę jądra nadskrzyżowaniowego (SCN), światła i melatoniny,
  - wymienisz czynniki zakłócające lub modyfikujące rytm dobowy temperatury (ekrany nocą, praca zmianowa, jet lag, wysiłek przed snem, faza cyklu menstruacyjnego),
  - wyjaśnisz, na czym polega adaptacja (aklimatyzacja) termiczna do upału oraz dlaczego pot osoby zaaklimatyzowanej zawiera mniej sodu,
  - scharakteryzujesz mechanizmy adaptacji organizmu do powtarzającej się ekspozycji na chłód.
keywords: [rytm dobowy, jądro nadskrzyżowaniowe, SCN, melatonina, adaptacja termiczna, aklimatyzacja, brunatna tkanka tłuszczowa, progesteron]
---

## Zagadka godziny czwartej nad ranem i drugiego tygodnia wakacji

Być może zdarzyło Ci się kiedyś uczyć do późna w nocy albo wracać nocnym pociągiem. W pomieszczeniu przez całą noc panuje dokładnie ta sama temperatura, powiedzmy $21^\circ\text{C}$. O 19:00 siedzisz w samej koszulce i czujesz pełen komfort. O 4:00 nad ranem nagle pojawia się przejmujący chłód i musisz narzucić ciepłą bluzę.

A druga zagadka: pierwszego dnia letniego wyjazdu w $35$-stopniowy upał krótki spacer pod górkę kończy się zadyszką, kołataniem serca i strugami słonego potu. Po dziesięciu dniach na tym samym wyjeździe słońce grzeje identycznie, ale ten sam spacer pokonujesz o wiele spokojniej.

Co łączy te dwie obserwacje? Obie pokazują, że ludzki termostat w podwzgórzu **nie jest ustawiony sztywno raz na zawsze**. Każdej doby regularnie i automatycznie faluje w rytmie zegara biologicznego, a w skali dni i tygodni potrafi się przestroić do upału lub chłodu.

## Rytm dobowy temperatury: fala, a nie płaska kreska

Wiele osób sądzi, że zdrowy człowiek ma równo $36{,}6^\circ\text{C}$ o każdej porze dnia i nocy. W rzeczywistości temperatura wewnętrzna (rdzenia) wykonuje w ciągu 24 godzin płynną, regularną **falę o amplitudzie około $0{,}5\text{–}1{,}0^\circ\text{C}$**.

```text
Temp. rdzenia (st. C)
37,2 |                                    *
37,0 |                            ******** ******
36,8 |                        ****               ***
36,6 |*                   ****                      ***
36,4 | ****          *****
36,2 |     **********
36,0 |+-------+-------+-------+-------+-------+-------+> godzina
    00:00   04:00   08:00   12:00   16:00   20:00   24:00
               ^                          ^
         MINIMUM (ok. 4:00-5:00)  MAKSIMUM (ok. 17:00-19:00)
```

```scene
model: biologia/rytm-dobowy
title: Doba od południa do południa – temperatura i melatonina
caption: 'Schemat: krzywe pokazują typowy przebieg u osoby, która śpi w nocy i rano widzi światło dzienne; melatonina bez jednostek. Przeciągnij kursor po osi godzin albo naciśnij „Odtwórz dobę” (ten sam przycisk zatrzymuje).'
height: 480
start: steps
params: { temperatura: true, ekranDo: 19, swiatloRano: true, godzina: 12 }
steps:
  - title: Południe
    text: 'Pomarańczowa linia to **temperatura rdzenia** w ciągu doby, fioletowa – **melatonina** we krwi. W południe rdzeń ma ok. 36,7 °C i temperatura rośnie, a melatoniny prawie nie ma.'
    state: { godzina: 12 }
  - title: 'Szczyt ok. 18:00'
    text: '**Maksimum dobowe** – ok. 37,1 °C. Mięśnie są najlepiej ukrwione, impulsy nerwowe biegną najszybciej – stąd wiele rekordów sportowych późnym popołudniem.'
    state: { godzina: 18 }
  - title: Zmrok i melatonina
    text: 'Po zmroku zegar w podwzgórzu (**SCN**) przestaje hamować szyszynkę i melatonina rośnie. Rozszerza naczynia dłoni i stóp, ciepło ucieka, a temperatura rdzenia spada – to dla mózgu sygnał „można zasnąć”.'
    focus: melatonina
    state: { godzina: 22 }
  - title: Minimum nad ranem
    text: 'Ok. 4:30 temperatura spada do **minimum** – ok. 36,2 °C – a melatoniny jest najwięcej. Metabolizm jest najwolniejszy w ciągu doby: stąd chłód i senność o tej porze.'
    state: { godzina: 4.5 }
  - title: Światło rano
    text: 'O 7:00 światło dzienne trafia do oka. Komórki siatkówki z melanopsyną, najczulsze na barwę niebieską, dają znać zegarowi: „dzień!”. Melatonina szybko spada, a temperatura rośnie już od świtu.'
    focus: oko
    state: { godzina: 7.5 }
  - title: Fala, nie kreska
    text: 'Różnica między szczytem a dołkiem wynosi tu ok. 0,9 °C – w zakresie 0,5–1,0 °C. Nastawa termostatu w podwzgórzu faluje każdej doby w rytmie zegara.'
    focus: temperatura
    state: { godzina: 13 }
  - title: Twoja kolej
    text: 'Naciśnij „Odtwórz dobę” i obserwuj obie krzywe. W których godzinach temperatura spada najszybciej i co robi wtedy melatonina?'
    state: { godzina: 12 }
parts:
  - id: temperatura
    name: Temperatura rdzenia
    text: 'Temperatura mózgu i narządów wewnętrznych. Minimum ok. 4:00–5:00 (ok. 36,1–36,3 °C), maksimum ok. 17:00–19:00 (ok. 37,0–37,2 °C).'
  - id: melatonina
    name: Melatonina
    text: 'Hormon szyszynki wydzielany po zmroku. Rozszerza naczynia dłoni i stóp, dzięki czemu rdzeń oddaje ciepło przed snem.'
  - id: zegar
    name: Zegar biologiczny (SCN)
    text: 'Jądro nadskrzyżowaniowe w podwzgórzu – ok. 20 000 neuronów nad skrzyżowaniem nerwów wzrokowych. Steruje rytmem szyszynki i nastawą termostatu.'
  - id: oko
    name: Oko
    text: 'Komórki zwojowe siatkówki z melanopsyną mierzą natężenie światła (najczulsze na niebieskie) i przekazują sygnał prosto do SCN.'
  - id: szyszynka
    name: Szyszynka
    text: 'Wydziela melatoninę do krwi, gdy zegar przestaje ją hamować – po zmroku.'
  - id: pasek-swiatla
    name: Światło w ciągu doby
    text: 'Jakie światło trafia do oczu o danej porze: dzień, ciepła lampka wieczorem, ciemność w czasie snu.'
controls:
  - { id: godzina, label: Godzina, type: slider, min: 0, max: 23.75, step: 0.25, value: 12, unit: h }
```

Przyjrzyj się dwóm najważniejszym punktom na tej krzywej:
- **Minimum dobowe (ok. 4:00–5:00 nad ranem):** temperatura rdzenia spada do ok. $36{,}1\text{–}36{,}3^\circ\text{C}$. Tempo metabolizmu jest najniższe w ciągu całej doby, a stężenie hormonu snu – melatoniny – najwyższe. Dlatego właśnie o 4:00 nad ranem czujesz chłód, koncentracja spada na łeb na szyję, a statystyki odnotowują wtedy najwięcej błędów w pracy zmianowej i zaśnięć za kierownicą.
- **Maksimum dobowe (ok. 17:00–19:00):** temperatura rdzenia osiąga szczyt około $37{,}0\text{–}37{,}2^\circ\text{C}$. Mięśnie są lepiej ukrwione i bardziej elastyczne, przewodzenie impulsów nerwowych jest najszybsze, a siła i refleks osiągają najwyższy poziom. Nie bez powodu ogromna część rekordów w pływaniu i lekkoatletyce pada właśnie późnym popołudniem!

### Głębokie dlaczego: skąd termostat wie, która jest godzina?

Tuż nad skrzyżowaniem nerwów wzrokowych w podwzgórzu znajduje się mikroskopijna, ale potężna struktura złożona z około $20\,000$ neuronów: **jądro nadskrzyżowaniowe (SCN)**. To nadrzędny zegar biologiczny całego organizmu.

Jak SCN synchronizuje się z ruchem obrotowym Ziemi?
1. W siatkówce oka (poza pręcikami i czopkami odpowiedzialnymi za widzenie obrazów) istnieją wyspecjalizowane komórki zwojowe zawierające barwnik **melanopsynę**. Są one najbardziej wrażliwe na **światło niebieskie** (obfite w porannym świetle słonecznym) i mierzą ogólne natężenie światła otoczenia – dlatego przestawiają zegar biologiczny automatycznie, niezależnie od tego, na jakie kształty patrzysz.
2. Gdy rano światło wpada do oka, komórki te wysyłają bezpośredni sygnał do SCN: „zaczyna się dzień!”. SCN hamuje wydzielanie **melatoniny** przez **szyszynkę**, podnosi poziom kortyzolu i zaczyna delikatnie podnosić nastawę termostatu w podwzgórzu.
3. Wieczorem, gdy zapada zmrok, sygnał hamujący znika i szyszynka uwalnia melatoninę do krwi. Melatonina nie działa jak środek nasenny „wyłączający prąd” – jej zadaniem jest m.in. **rozszerzenie naczyń krwionośnych dłoni i stóp**, dzięki czemu ciepło ucieka z wnętrza ciała. Spadek temperatury rdzenia o ok. $0{,}5^\circ\text{C}$ jest dla mózgu kluczowym biologicznym sygnałem: **można bezpiecznie zasnąć**.

```callout
kind: wskazowka
title: Paradoks ciepłej kąpieli przed snem
text: 'Dlaczego ciepła (nie wrząca!) kąpiel lub prysznic wzięty na około godzinę przed snem często ułatwia zaśnięcie? Ciepła woda silnie rozszerza naczynia krwionośne skóry. Gdy wychodzisz z łazienki do chłodniejszej sypialni (najlepiej $18\text{–}20^\circ\text{C}$), krew intensywnie oddaje ciepło do otoczenia i **temperatura rdzenia spada szybciej**, naśladując naturalny wieczorny zjazd krzywej dobowej!'
```

## Co zaburza albo zmienia rytm dobowy temperatury?

Zegar w SCN ewoluował przez miliony lat w rytmie wschodów i zachodów słońca. Współczesny styl życia potrafi go jednak łatwo wprowadzić w błąd. Oprócz zaburzeń istnieją też całkowicie naturalne zmiany fizjologiczne.

| Czynnik | Wpływ na rytm temperatury | Co dzieje się „pod maską”? |
|---|---|---|
| **Światło niebieskie późno w nocy (telefony, monitory, zimne LED-y)** | Opóźnia wieczorny spadek temperatury i utrudnia zaśnięcie | Komórki siatkówki odbierają światło niebieskie jako „dzień” → SCN blokuje wydzielanie melatoniny przez szyszynkę |
| **Praca zmianowa i zmiana stref czasowych (jet lag)** | Rozsynchronizowanie zegara wewnętrznego z porą dnia (chłód i senność w dzień, wysoka temperatura w nocy) | SCN potrafi przesuwać swój rytm wolno – średnio o około $1\text{ godzinę}$ na dobę, więc po dalekim locie przestawienie trwa kilka dni |
| **Intensywny trening lub ciężki posiłek tuż przed snem** | Podnosi temperaturę rdzenia w momencie, gdy powinna spadać | Pracujące mięśnie i intensywne trawienie wytwarzają duże ilości ciepła, opóźniając wejście w głęboki sen |
| **Faza cyklu menstruacyjnego (zmiana fizjologiczna!)** | W drugiej połowie cyklu (po owulacji) temperatura ciała jest wyższa o ok. $0{,}3\text{–}0{,}5^\circ\text{C}$ | Ciałko żółte wydziela **progesteron**, który lekko podnosi nastawę termostatu w podwzgórzu (podstawowa temperatura ciała mierzona rano po przebudzeniu rośnie) |
| **Alkohol wypity wieczorem** | Zaburza krzywą temperatury i spłyca sen | Alkohol rozszerza naczynia skóry (pozorne uczucie ciepła), powodując nadmierną utratę ciepła z rdzenia i rozregulowując fazę snu głębokiego |

## Adaptacja termiczna: jak ciało „trenuje” upał i zimno?

Gdy wychodzisz z klimatyzowanego pokoju na $35$-stopniowy upał, w ciągu kilku minut uruchamia się szybka reakcja (rozszerzenie naczyń, pot). Jeśli jednak wystawiasz organizm na upał albo chłód **regularnie przez kilka lub kilkanaście dni**, uruchamia się znacznie głębszy proces: **adaptacja (aklimatyzacja) termiczna**.

```callout
kind: definicja
title: Adaptacja (aklimatyzacja) termiczna
text: '**Adaptacja (aklimatyzacja) termiczna** to stopniowe, odwracalne przestrojenie układu krążenia, gruczołów potowych i metabolizmu w odpowiedzi na powtarzającą się ekspozycję na wysoką lub niską temperaturę. Pozwala ono utrzymywać stabilną temperaturę rdzenia mniejszym kosztem fizjologicznym.'
```

### Jak organizm uczy się znosić upał (7–14 dni)?

Sportowcy przygotowujący się do igrzysk w gorącym klimacie przyjeżdżają na miejsce co najmniej dwa tygodnie wcześniej. Zobacz krok po kroku, co w ciągu $7\text{–}14$ dni przebudowuje się w ich ciałach:

```steps
title: Cztery filary aklimatyzacji do upału
steps:
  - icon: 🩸
    title: '1. Rośnie objętość osocza krwi (nawet o 10–12%)'
    text: 'Już w pierwszych $3\text{–}5$ dniach organizm zatrzymuje więcej wody i białek w naczyniach krwionośnych. Większa objętość krwi oznacza, że serce może jednocześnie zasilać pracujące mięśnie i pompować ciepłą krew do skóry – dzięki temu **tętno przy tym samym wysiłku wyraźnie spada**.'
  - icon: ⏱️
    title: '2. Pocenie włącza się wcześniej'
    text: 'Obniża się próg temperatury rdzenia, przy którym podwzgórze uruchamia gruczoły potowe. Organizm nie czeka, aż zdąży się mocno nagrzać – zaczyna chłodzenie z wyprzedzeniem.'
  - icon: 💦
    title: '3. Gruczoły potowe pracują wydajniej'
    text: 'Zwiększa się maksymalna szybkość wydzielania potu, a pocenie rozkłada się równomierniej na całej powierzchni ciała. Skóra oddaje więcej ciepła w jednostce czasu.'
  - icon: 🧂
    title: '4. Pot staje się znacznie mniej słony!'
    text: 'To jedno z najciekawszych przystosowań: gruczoł potowy najpierw wytwarza płyn o stężeniu soli zbliżonym do osocza, a w miarę jego przepływu przez przewód wyprowadzający komórki odzyskują jony sodu ($\text{Na}^+$) i chlorków ($\text{Cl}^-$). Po aklimatyzacji pod wpływem hormonu **aldosteronu** ten odzysk przyspiesza i stężenie soli w pocie może spaść nawet o połowę – dzięki temu organizm chłodzi się obficiej, nie ryzykując groźnego niedoboru elektrolitów!'
done: Po dwóch tygodniach ten sam upał staje się znacznie łatwiejszy do zniesienia!
```

### A jak ciało adaptuje się do zimna?

Osoby regularnie przebywające na mrozie (np. mieszkańcy chłodnych regionów albo osoby uprawiające bezpieczne, stopniowe morsowanie) również rozwijają mierzalne przystosowania – choć w porównaniu z adaptacją do upału człowiek jako gatunek pochodzący z tropikalnej Afryki ma mniejsze naturalne rezerwy w walce z mrozem i mocno polega na adaptacji behawioralnej (ubraniu, schronieniu).

Na poziomie fizjologicznym powtarzająca się ekspozycja na zimno wywołuje:
1. **Przyzwyczajenie (habituację) receptorów i układu nerwowego:** słabnie gwałtowny „szok zimna” (nagłe łapanie tchu i gwałtowny skok tętna po wejściu do zimnej wody), a próg wystąpienia drżenia mięśni przesuwa się w dół.
2. **Sprawniejsze zwężanie naczyń skóry:** organizm szybciej ogranicza straty ciepła z powierzchni, zatrzymując je w rdzeniu (u niektórych grup stale pracujących dłońmi w lodowatej wodzie rozwija się też okresowe, krótkotrwałe rozszerzanie naczyń palców chroniące przed odmrożeniem).
3. **Wzrost aktywności brunatnej tkanki tłuszczowej:** u dorosłych niewielkie skupiska tej tkanki (głównie w okolicy szyi, nad obojczykami i wzdłuż kręgosłupa) zwiększają swoją aktywność metaboliczną i potrafią wytwarzać więcej ciepła na drodze **termogenezy bezdrżeniowej**.

| Cecha | Aklimatyzacja do upału | Aklimatyzacja do zimna |
|---|---|---|
| **Czas rozwinięcia** | Zwykle $7\text{–}14$ dni regularnej ekspozycji | Kilkanaście dni do kilku tygodni regularnej ekspozycji |
| **Główne zmiany krążeniowe** | Wzrost objętości osocza, niższe tętno przy wysiłku, szybsze rozszerzanie naczyń skóry | Szybsze i skuteczniejsze zwężanie naczyń skóry, słabszy szok krążeniowy przy kontakcie z zimnem |
| **Zmiany w wytwarzaniu lub oddawaniu ciepła** | Wcześniejsze i obfitsze pocenie, znacznie mniejsza zawartość $\text{Na}^+$ w pocie | Słabsze drżenie przy łagodnym chłodzie, wzrost aktywności brunatnej tkanki tłuszczowej |
| **Czy adaptacja jest trwała?** | Nie – zanika stopniowo po ok. $2\text{–}3$ tygodniach bez upału | Nie – zanika stopniowo po przerwaniu regularnego kontaktu z zimnem |

```callout
kind: ciekawostka
title: Aklimatyzacja osobnicza a ewolucja
text: 'Pamiętaj, że aklimatyzacja to **zmiana fizjologiczna zachodząca w ciągu życia jednego człowieka**, a nie zmiana w genach! Jest w pełni odwracalna: po powrocie z dwutygodniowego obozu w tropikach do chłodnej jesieni w Polsce objętość osocza i skład potu wracają do stanu wyjściowego w ciągu kilkunastu dni.'
```

## Sprawdź swoją intuicję w praktyce

```reveal
title: 'Zadanie 1: Bilans soli u biegaczki na obozie w Hiszpanii'
prompt: 'Zawodniczka wyjechała na 14-dniowy obóz biegowy w upale ($33^\circ\text{C}$). Pierwszego dnia podczas godzinnego treningu wypociła $1{,}5\text{ l}$ potu, a w każdym litrze znajdowało się $3{,}0\text{ g}$ soli ($\text{NaCl}$). Czternastego dnia, już po aklimatyzacji, podczas identycznego biegu jej organizm chłodził się sprawniej i wypocił $2{,}0\text{ l}$ potu, ale stężenie soli spadło do $1{,}2\text{ g/l}$. Oblicz masę utraconej soli 1. i 14. dnia oraz wytłumacz biologiczny sens tej zmiany.'
hint: 'Pomnóż objętość potu (w litrach) przez stężenie soli (w $\text{g/l}$) w obu dniach i porównaj wyniki.'
answer: 'Dnia 1.: $1{,}5\text{ l} \cdot 3{,}0\text{ g/l} = 4{,}5\text{ g}$ soli. Dnia 14.: $2{,}0\text{ l} \cdot 1{,}2\text{ g/l} = 2{,}4\text{ g}$ soli. Mimo że 14. dnia biegaczka wypociła o $0{,}5\text{ l}$ **więcej** wody (dzięki czemu skuteczniej chłodziła organizm!), straciła aż o **$2{,}1\text{ g}$ mniej soli**! To efekt aklimatyzacji gruczołów potowych, które oszczędzają jony $\text{Na}^+$, chroniąc równowagę osmotyczną i pracę mięśni oraz układu nerwowego.'
```

```reveal
title: 'Zadanie 2: Jet lag po locie z Warszawy do Tokio'
prompt: 'Po locie z Warszawy do Tokio (przesunięcie strefy czasowej o $7\text{–}8$ godzin) podróżny przez pierwsze trzy dni budzi się o 3:00 w nocy pełen energii, a o 15:00 jest mu zimno i marzy o drzemce. Wyjaśnij to zjawisko, odwołując się do jądra nadskrzyżowaniowego (SCN) i krzywej dobowej temperatury ciała. Dlaczego wyjście rano na naturalne słońce w Tokio przyspiesza powrót do normy?'
hint: 'Zastanów się, jaka godzina panuje w Warszawie, gdy w Tokio jest 3:00 i 15:00, oraz jaki bodziec najsilniej przestawia zegar SCN.'
answer: 'Gdy w Tokio jest **3:00 w nocy**, w Warszawie jest dopiero 19:00–20:00 wieczorem – czyli okres tuż po popołudniowym maksimum dobowym temperatury ciała i wysokiej aktywności organizmu, stąd przypływ energii. Z kolei gdy w Tokio jest **15:00**, w Warszawie jest 7:00–8:00 rano (a niedługo wcześniej zegar biologiczny podróżnego przechodził przez nocne minimum temperatury ok. 4:00–5:00 czasu polskiego!). Jądro nadskrzyżowaniowe (SCN) przestawia się powoli (ok. $1\text{ godziny}$ na dobę), więc temperatura ciała przez kilka dni faluje nadal według starego rytmu. Poranne **światło słoneczne** (bogate w fale niebieskie) trafia do komórek siatkówki i wysyła do SCN silny sygnał synchronizujący, hamując melatoninę i przyspieszając przestawienie krzywej temperatury na lokalną strefę czasową.'
```

```order
task: Ułóż zdarzenia z typowego cyklu dobowego temperatury i hormonów w kolejności od wczesnego poranka do późnego wieczora.
items:
  - Około 4:00–5:00 temperatura wewnętrzna osiąga minimum dobowe przy najwyższym poziomie melatoniny.
  - Poranne światło niebieskie dociera do siatkówki oka i pobudza jądro nadskrzyżowaniowe (SCN), hamując melatoninę.
  - W ciągu dnia rośnie aktywność metaboliczna, a temperatura rdzenia stopniowo się podnosi.
  - Późnym popołudniem (ok. 17:00–19:00) temperatura rdzenia osiąga maksimum dobowe wraz ze szczytem sprawności mięśni.
  - Po zmroku szyszynka uwalnia melatoninę, naczynia dłoni i stóp rozszerzają się, a temperatura rdzenia spada przed snem.
```

```flashcards
title: Fiszki – rytm dobowy i aklimatyzacja termiczna
cards:
  - { front: 'Jądro nadskrzyżowaniowe (SCN)', back: 'Nadrzędny zegar biologiczny w podwzgórzu (ok. 20 000 neuronów), synchronizowany przez światło niebieskie docierające do siatkówki oka.' }
  - { front: 'Melatonina a temperatura', back: 'Hormon szyszynki wydzielany po zmroku; rozszerza naczynia dłoni i stóp, ułatwiając oddanie ciepła i spadek temperatury rdzenia przed snem.' }
  - { front: 'Minimum i maksimum dobowe', back: 'Minimum temperatury rdzenia przypada ok. 4:00–5:00 nad ranem (niski metabolizm), a maksimum ok. 17:00–19:00 (szczyt sprawności mięśni).' }
  - { front: 'Progesteron w cyklu menstruacyjnym', back: 'Hormon fazy poowulacyjnej (lutealnej), który fizjologicznie podnosi podstawową temperaturę ciała o ok. 0,3–0,5°C.' }
  - { front: 'Aklimatyzacja do upału (7–14 dni)', back: 'Rośnie objętość osocza, pocenie włącza się wcześniej i jest obfitsze, a pot zawiera znacznie mniej sodu (ochrona elektrolitów).' }
  - { front: 'Aklimatyzacja do zimna', back: 'Słabszy odruch szoku zimna, sprawniejsze zwężanie naczyń skóry oraz wzrost aktywności brunatnej tkanki tłuszczowej (termogeneza bezdrżeniowa).' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Kiedy w prawidłowym rytmie dobowym zdrowego człowieka (śpiącego nocą) temperatura wewnętrzna ciała osiąga odpowiednio minimum i maksimum?'
    options:
      - text: 'Minimum około 4:00–5:00 nad ranem, a maksimum późnym popołudniem około 17:00–19:00.'
        correct: true
      - text: 'Minimum około południa (12:00), a maksimum tuż po północy (01:00).'
        feedback: 'W południe temperatura rośnie w stronę popołudniowego szczytu, a po północy spada w stronę porannego minimum.'
      - text: 'Temperatura wewnętrzna jest dokładnie stała przez całą dobę i wynosi zawsze 36,6°C bez żadnych wahań.'
        feedback: 'Nawet u zupełnie zdrowego człowieka temperatura rdzenia faluje w ciągu doby o ok. 0,5–1,0°C.'
    explanation: 'Zegar biologiczny w jądrze nadskrzyżowaniowym (SCN) steruje rytmem metabolizmu i naczyń krwionośnych: najniższa temperatura przypada nad ranem (4:00–5:00), najwyższa późnym popołudniem (17:00–19:00).'
  - question: Dlaczego długie wpatrywanie się w jasny ekran telefonu tuż przed snem utrudnia zasypianie?
    options:
      - text: Ponieważ światło niebieskie z ekranu sygnalizuje jądru nadskrzyżowaniowemu (SCN), że trwa dzień, co hamuje wydzielanie melatoniny i opóźnia wieczorny spadek temperatury rdzenia.
        correct: true
      - text: Ponieważ ekran fizycznie ogrzewa podwzgórze przez czaszkę o ponad 2°C.
        feedback: Nie chodzi o ogrzewanie głowy przez telefon, lecz o sygnał świetlny przesyłany nerwem wzrokowym do zegara biologicznego w SCN.
      - text: Ponieważ patrzenie w ekran wywołuje gwałtowne drżenie mięśni szkieletowych.
        feedback: Ekran nie uruchamia drżenia mięśni – opóźnia naturalny sygnał hormonalny (melatoninę) i towarzyszący mu spadek temperatury.
    explanation: Komórki siatkówki wrażliwe na światło niebieskie informują SCN o porze dnia. Oświetlenie wieczorne blokuje szyszynkę i przesuwa fazę snu.
  - question: Która zmiana jest charakterystyczna dla organizmu dobrze zaaklimatyzowanego do upału (po ok. 10–14 dniach)?
    options:
      - text: Wzrost objętości osocza krwi, wcześniejsze i obfitsze pocenie się oraz niższe stężenie sodu w pocie.
        correct: true
      - text: Spadek objętości krwi i całkowite zatrzymanie pocenia się, aby oszczędzać wodę.
        feedback: Zatrzymanie pocenia się w upale doprowadziłoby natychmiast do przegrzania – organizm poci się obficiej, ale produkuje bardziej rozcieńczony pot i zwiększa objętość osocza.
      - text: Znaczny wzrost stężenia soli w pocie oraz wyższe tętno podczas tego samego wysiłku.
        feedback: Jest dokładnie odwrotnie – aklimatyzacja chroni zasoby sodu (pot ma mniej soli) i obniża obciążenie serca (niższe tętno).
    explanation: Aklimatyzacja do upału poprawia chłodzenie (więcej osocza, szybszy i obfitszy pot) przy jednoczesnej ochronie elektrolitów (odzysk sodu w przewodach potowych).
  - question: Jaką rolę odgrywa progesteron w kształtowaniu temperatury ciała w trakcie cyklu menstruacyjnego?
    options:
      - text: W fazie po owulacji powoduje niewielki, fizjologiczny wzrost podstawowej temperatury ciała o ok. 0,3–0,5°C.
        correct: true
      - text: Obniża temperaturę ciała o ponad 2°C tuż przed owulacją.
        feedback: Progesteron rośnie po owulacji i delikatnie podnosi, a nie obniża nastawę termoregulacji.
      - text: Całkowicie znosi rytm dobowy temperatury na czas trwania cyklu.
        feedback: Rytm dobowy nadal występuje – cała krzywa przesuwa się jedynie o ok. 0,3–0,5°C w górę w fazie lutealnej.
    explanation: Po owulacji ciałko żółte produkuje progesteron, który działa na podwzgórze i lekko podnosi nastawę temperatury – jest to naturalna zmiana fizjologiczna, nie choroba.
```

## Podsumowanie

- Temperatura wewnętrzna człowieka nie jest płaską linią: faluje w ciągu doby o ok. **$0{,}5\text{–}1{,}0^\circ\text{C}$**, osiągając minimum około **4:00–5:00** nad ranem i maksimum około **17:00–19:00**.
- Nadrzędnym zegarem biologicznym jest **jądro nadskrzyżowaniowe (SCN)** w podwzgórzu, synchronizowane przez **światło niebieskie** docierające do siatkówki oka i współpracujące z szyszynką wydzielającą **melatoninę**.
- Rytm dobowy temperatury zakłócają m.in. wieczorna ekspozycja na ekrany, praca zmianowa, jet lag, alkohol oraz późny, intensywny wysiłek; naturalną, fizjologiczną modyfikacją jest podwyższenie temperatury w drugiej fazie cyklu menstruacyjnego pod wpływem **progesteronu**.
- W ciągu $7\text{–}14$ dni **aklimatyzacji do upału** rośnie objętość osocza krwi, pocenie zaczyna się wcześniej i jest obfitsze, a pot zawiera **znacznie mniej sodu**.
- Regularna ekspozycja na **zimno** usprawnia zwężanie naczyń skóry, łagodzi odruch szoku zimna i zwiększa aktywność **brunatnej tkanki tłuszczowej** (termogeneza bezdrżeniowa); obie formy aklimatyzacji są odwracalne.
