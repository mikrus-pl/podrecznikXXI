---
title: "Stała temperatura i woda w organizmie"
requirements: ["5.6", "5.p1.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jak skóra oraz układy ruchu, pokarmowy, krwionośny i oddechowy współpracują w utrzymaniu stałej temperatury ciała,'
  - 'opiszesz bilans wodny organizmu oraz współdziałanie skóry i układów pokarmowego, krwionośnego, oddechowego, hormonalnego i wydalniczego w regulacji zawartości wody,'
  - 'odróżnisz działanie dezodorantu od antyperspirantu i sformułujesz wnioski fizjologiczne dotyczące stosowania środków ograniczających pocenie.'
keywords: [termoregulacja, temperatura ciała, parowanie potu, dreszcze, gospodarka wodna, bilans wodny, ośrodek pragnienia, dezodorant, antyperspirant]
---

## Wielki koncert układów narządów

Zimą czekasz na przystanku przy temperaturze $-12\ ^\circ\text{C}$ – ręce marzną, skóra na dłoniach blednie, a po chwili zaczynają drżeć mięśnie. Pół roku później grasz w piłkę w lipcowym słońcu przy $+32\ ^\circ\text{C}$ – twarz robi się czerwona, po czole spływają krople potu, oddychasz szybko i masz ogromną ochotę na łyk chłodnej wody.

Żaden pojedynczy narząd nie dałby rady utrzymać stałej temperatury ani odpowiedniej ilości wody w tak skrajnych warunkach. Czas zobaczyć wielki finał homeostazy: jak **wiele układów narządów współpracuje ze sobą jednocześnie**, żeby wnętrze ciała pozostawało stabilne!

## Termoregulacja – jak pięć zespołów pilnuje 36,6 °C

Człowiek jest organizmem stałocieplnym – utrzymuje temperaturę wnętrza ciała blisko $36{,}6\ ^\circ\text{C}$ (prawidłowy zakres spoczynkowy to około $36{,}2\text{–}37{,}0\ ^\circ\text{C}$). Dlaczego to tak ważne? Bo **enzymy** kierujące wszystkimi reakcjami w komórkach pracują najsprawniej właśnie w tej temperaturze. Przy dużym wychłodzeniu reakcje niebezpiecznie zwalniają, a przy bardzo wysokiej gorączce (powyżej $41\text{–}42\ ^\circ\text{C}$) białka w komórkach zaczynają się nieodwracalnie uszkadzać!

Biologicznym termostatem jest niewielki obszar w mózgu (podwzgórze). Zbiera on meldunki z receptorów ciepła i zimna w skórze oraz na bieżąco sprawdza temperaturę samej krwi. Gdy temperatura grozi spadkiem lub wzrostem, natychmiast uruchamia współpracę **skóry i czterech układów narządów**.

```scene
model: biologia/skora-termostat
title: Termostat w akcji – od −15 °C do +38 °C
caption: 'Przekrój skóry – schemat, nie w skali. Progi reakcji są umowne (osoba w spoczynku), kierunki zmian – prawdziwe. Przesuń suwak albo włącz parne powietrze.'
height: 480
params: { tryb: skora }
controls:
  - { id: temperatura, label: Temperatura otoczenia, type: slider, min: -15, max: 38, step: 1, value: 22, unit: "°C" }
  - { id: wilgotne, label: Parne powietrze, type: toggle, value: false }
steps:
  - title: Komfort
    text: 'Przy $22\ ^\circ\text{C}$ skóra nic nie zmienia: naczynia mają zwykłą szerokość, pot się nie wydziela. Wnętrze ciała ma $36{,}6\ ^\circ\text{C}$.'
    state: { temperatura: 22, wilgotne: false }
  - title: 'Przystanek, −12 °C'
    text: 'Receptory zimna w skórze meldują mózgowi: „zimno!”. Naczynia w skórze się **zwężają** – ciepła krew płynie głębiej, skóra blednie i traci mniej ciepła.'
    focus: naczynia
    state: { temperatura: -12, wilgotne: false }
  - title: Gęsia skórka
    text: 'Mięsień przy mieszku włosowym się kurczy i stawia włos. U zwierząt z futrem nastroszona sierść zatrzymuje warstwę ciepłego powietrza – u człowieka to już tylko pamiątka po przodkach.'
    focus: miesien-wlosa
    state: { temperatura: -12, wilgotne: false }
  - title: Dreszcze i tłuszcz
    text: 'Na mrozie włączają się też **dreszcze** – mimowolne skurcze mięśni szkieletowych, które wytwarzają ciepło (pigułka „dreszcze” u góry). Tłuszcz tkanki podskórnej działa jak kurtka puchowa.'
    focus: tkanka-podskorna
    state: { temperatura: -12, wilgotne: false }
  - title: 'Boisko, +32 °C'
    text: 'Teraz ciepło trzeba **oddać**. Naczynia w skórze się **rozszerzają** – więcej ciepłej krwi płynie tuż pod powierzchnią, twarz czerwienieje.'
    focus: naczynia
    state: { temperatura: 32, wilgotne: false }
  - title: Pot paruje
    text: 'Gruczoł potowy wydziela pot. Chłodzi nie sama kropla, ale jej **parowanie** – zamiana wody w parę zabiera ze skóry dużo ciepła.'
    focus: gruczol-potowy
    state: { temperatura: 32, wilgotne: false }
  - title: 'Parny upał, +36 °C'
    text: 'W wilgotnym powietrzu pot prawie nie paruje i zbiera się na skórze. Chłodzenie słabnie – zobacz, jak temperatura wnętrza ciała wychodzi ponad normę.'
    state: { temperatura: 36, wilgotne: true }
  - title: Twoja kolej
    text: 'Wyłącz parne powietrze i przesuwaj suwak od $-15$ do $+38\ ^\circ\text{C}$. Które reakcje włączają się przy zimnie, a które przy upale? Porównaj z tabelą poniżej.'
    state: { wilgotne: false }
parts:
  - id: receptory
    name: Receptory ciepła i zimna
    text: 'Wolne zakończenia nerwowe w skórze. Meldują podwzgórzu – termostatowi w mózgu – czy na zewnątrz robi się zimno, czy gorąco.'
  - id: naczynia
    name: Naczynia krwionośne skóry
    text: 'Na zimnie się zwężają: krew płynie głębiej i mniej ciepła ucieka. W upale się rozszerzają: ciepła krew zbliża się do powierzchni i oddaje ciepło.'
  - id: miesien-wlosa
    name: Mięsień przywłosowy
    text: 'Kurczy się na zimnie i stawia włos – „gęsia skórka”. U ssaków z futrem to skuteczny sposób na zatrzymanie ciepła, u człowieka – słaby.'
  - id: wlos
    name: Włos w mieszku włosowym
    text: 'Leży płasko, gdy jest ciepło, i staje dęba, gdy mięsień przywłosowy się kurczy.'
  - id: gruczol-potowy
    name: Gruczoł potowy
    text: 'W upale wydziela pot. Parowanie potu zabiera ze skóry dużo ciepła. W parnym powietrzu pot paruje słabo i chłodzi gorzej.'
  - id: tkanka-podskorna
    name: Tkanka podskórna
    text: 'Warstwa tłuszczu izoluje wnętrze ciała przed utratą ciepła – jak kurtka puchowa.'
  - id: termometr
    name: Temperatura wnętrza ciała
    text: 'Prawidłowo ok. $36{,}2\text{–}37{,}0\ ^\circ\text{C}$. Wszystkie reakcje skóry, mięśni i krwi służą temu, żeby tę liczbę utrzymać.'
```

| Element organizmu | Gdy jest ZIMNO (trzeba wytworzyć i zatrzymać ciepło) | Gdy jest GORĄCO lub po intensywnym biegu (trzeba oddać ciepło) |
|---|---|---|
| **skóra** | **zwężenie naczyń krwionośnych** (skóra blednie, krew płynie głębiej – mniej ciepła ucieka); brak pocenia; skurcz mięśni przy włosach (gęsia skórka); tłuszcz tkanki podskórnej izoluje | **rozszerzenie naczyń krwionośnych** (skóra czerwienieje – ciepła krew zbliża się do powierzchni i oddaje ciepło); **wydzielanie potu**, który parując, intensywnie chłodzi ciało |
| **układ ruchu (mięśnie)** | **dreszcze** (szybkie, mimowolne skurcze mięśni) oraz ruch (np. tupanie, bieganie) – pracujące mięśnie uwalniają bardzo dużo ciepła | ograniczenie zbędnego wysiłku, rozluźnienie mięśni, żeby nie wytwarzać dodatkowego ciepła |
| **układ pokarmowy** | trawi i wchłania pokarm – dostarcza **paliwa** (glukozy i tłuszczów) do oddychania komórkowego, podczas którego powstaje ciepło (na mrozie szybciej rośnie apetyt!) | nadal dostarcza energii i wody, ale zwykle maleje ochota na ciężkie, rozgrzewające posiłki |
| **układ krwionośny** | działa jak instalacja grzewcza: zabiera ciepło z narządów wewnętrznych i mięśni, ale ogranicza przepływ blisko chłodnej skóry, chroniąc serce i mózg | kieruje więcej ciepłej krwi do rozszerzonych naczyń w skórze, żeby oddała nadmiar ciepła do otoczenia |
| **układ oddechowy** | dostarcza **tlenu** niezbędnego do spalania paliwa (oddychania komórkowego) i produkcji ciepła w komórkach | przyspieszony, głębszy oddech dostarcza tlenu podczas wysiłku i pomaga usuwać część ciepła razem z ciepłym, wilgotnym wydychanym powietrzem |

```callout
kind: ciekawostka
title: 'Dlaczego w parny, wilgotny upał jest znacznie trudniej niż w suchy?'
text: 'Skóry nie chłodzi samo wypłynięcie potu, lecz jego **parowanie** – zamiana kropli wody w parę wodną pochłania z ciała bardzo dużo ciepła! Gdy powietrze jest bardzo wilgotne (np. przed letnią burzą albo w dżungli), pot nie ma gdzie parować i po prostu spływa po skórze, więc chłodzenie działa o wiele słabiej.'
```

```callout
kind: zapamietaj
title: 'Gęsia skórka – pamiątka z dawnych czasów'
text: 'U ssaków pokrytych gęstym futrem skurcz drobnych mięśni przy włosach stroszy sierść, zatrzymując przy skórze grubszą warstwę ciepłego powietrza. U człowieka włosy na rękach i nogach są bardzo rzadkie, więc „gęsia skórka” nie grzeje już tak skutecznie – ale odruch został nam w spadku po dawnych przodkach!'
```

## Gospodarka wodna – wielki bilans każdej kropli

Woda stanowi około **$60\text{–}65\%$ masy ciała** nastolatka (a w osoczu krwi jest jej aż około $90\%$!). W wodzie rozpuszczają się składniki odżywcze i hormony, woda transportuje je we krwi, umożliwia usuwanie mocznika w nerkach i chłodzi skórę w pocie.

Aby organizm utrzymywał homeostazę, codzienny **bilans wodny** musi wyjść na zero: tyle wody, ile tracimy, musimy uzupełnić! W zwykły, chłodny dzień dorosły lub nastolatek traci i przyjmuje około **$2\text{–}2{,}5\ \text{l}$ wody**, ale w upale albo podczas długiego treningu straty mogą sięgnąć nawet $4\text{–}5\ \text{l}$!

```scene
model: biologia/skora-termostat
title: Bilans wodny – ile wody wchodzi, ile wychodzi
caption: 'Litry na dobę – typowe wartości dla nastolatka (woda z pokarmu i z komórek się nie zmienia). Grubość strzałki pokazuje ilość wody. Zmieniaj ilość napojów i rodzaj dnia.'
height: 480
params: { tryb: woda }
controls:
  - { id: picie, label: Wypite napoje, type: slider, min: 0, max: 4, step: 0.25, value: 1.5, unit: l }
  - id: dzien
    label: Dzień
    type: choice
    value: chlodny
    options: [{ value: chlodny, label: chłodny }, { value: upal, label: 'upał lub trening' }]
steps:
  - title: Chłodny dzień
    text: 'Wypijasz $1{,}5\ \text{l}$ napojów. Razem z wodą z jedzenia i z komórek do ciała trafia $2{,}5\ \text{l}$ – i tyle samo z niego ubywa. Bilans wynosi zero.'
    focus: bilans
    state: { picie: 1.5, dzien: chlodny }
  - title: Skąd woda?
    text: 'Najwięcej z **napojów**, sporo z **pokarmu** (owoce, warzywa, zupy), a trochę powstaje w samych **komórkach** podczas oddychania komórkowego. Wodę z jelit wchłania krew.'
    focus: napoje
    state: { picie: 1.5, dzien: chlodny }
  - title: Którędy ucieka?
    text: 'Najwięcej w **moczu**, część przez **skórę** (pot i niewidoczne parowanie), z parą wodną w **oddechu** i trochę z **kałem**.'
    focus: mocz
    state: { picie: 1.5, dzien: chlodny }
  - title: Upał lub trening
    text: 'Pot zabiera teraz aż $2{,}5\ \text{l}$. Nerki oszczędzają, jak mogą, ale wody brakuje: bilans spada do $-1{,}1\ \text{l}$ na dobę.'
    focus: pot
    state: { picie: 1.5, dzien: upal }
  - title: Alarm w mózgu
    text: 'Krew gęstnieje. Mózg włącza **pragnienie**, a przysadka wysyła z krwią do nerek hormon – **wazopresynę** – z poleceniem: „oszczędzajcie wodę!”.'
    state: { picie: 1.5, dzien: upal }
  - title: Nerki zakręcają zawór
    text: 'Nerki odzyskują więcej wody do krwi: moczu jest mało, tylko $0{,}5\ \text{l}$, i jest ciemny. Mniej się nie da – z moczem trzeba usunąć mocznik.'
    focus: mocz
    state: { picie: 1.5, dzien: upal }
  - title: Uzupełnij wodę
    text: 'Przy $3\ \text{l}$ napojów bilans znów wynosi zero. Przez ciało przepływa jednak dużo więcej wody niż w chłodny dzień: $4\ \text{l}$ zamiast $2{,}5\ \text{l}$ na dobę.'
    focus: bilans
    state: { picie: 3, dzien: upal }
  - title: Twoja kolej
    text: 'Wybierz chłodny dzień i wypij dużo, np. $3{,}5\ \text{l}$. Co robią nerki z nadmiarem wody? Jaki kolor ma mocz w pęcherzu?'
    state: { picie: 1.5, dzien: chlodny }
parts:
  - id: bilans
    name: Bilans wodny
    text: 'Różnica między wodą przyjętą a utraconą w ciągu doby. Gdy organizm jest w równowadze, wynosi zero.'
  - id: napoje
    name: Napoje
    text: 'Główne źródło wody – najlepiej czysta woda. Wchłania się w jelicie cienkim i grubym prosto do krwi.'
  - id: pokarm
    name: Woda z pokarmu
    text: 'Owoce, warzywa i zupy to w dużej części woda. Na rysunku ok. $0{,}7\ \text{l}$ na dobę.'
  - id: woda-metaboliczna
    name: Woda z komórek
    text: 'Powstaje w samych komórkach podczas oddychania komórkowego (tzw. woda metaboliczna) – ok. $0{,}3\ \text{l}$ na dobę.'
  - id: oddech
    name: Oddech
    text: 'Każdy wydech zabiera trochę pary wodnej – zimą widać ją jako biały obłoczek.'
  - id: pot
    name: Skóra i pot
    text: 'Skóra ciągle odparowuje trochę wody, a w upale i podczas wysiłku gruczoły potowe wydzielają jej bardzo dużo.'
  - id: mocz
    name: Nerki i mocz
    text: 'Nerki są zaworem: przy niedoborze wody wytwarzają mało ciemnego, zagęszczonego moczu, przy nadmiarze – dużo jasnego. Kolor moczu widać w pęcherzu.'
  - id: kal
    name: Kał
    text: 'Niewielka ilość wody opuszcza ciało z kałem.'
  - id: krew
    name: Woda w ciele i krew
    text: 'Woda to ok. $60\text{–}65\%$ masy ciała nastolatka. Gdy jej ubywa, krew gęstnieje – i to jest sygnał alarmowy dla mózgu.'
  - id: pragnienie
    name: Pragnienie
    text: 'Mózg wyczuwa zagęszczenie krwi i włącza uczucie pragnienia. Pojawia się, gdy organizm już zaczyna się odwadniać.'
  - id: hormon
    name: Wazopresyna
    text: 'Hormon uwalniany przez przysadkę. Płynie z krwią do nerek i nakazuje im odzyskiwać więcej wody.'
```

- **Skąd woda trafia do ciała?** Głównie z wypijanych napojów (najlepiej czystej wody), sporo z pokarmów stałych (owoce, warzywa, zupy), a niewielka część (tzw. woda metaboliczna) powstaje w samych komórkach podczas oddychania komórkowego.
- **Kędy woda ucieka z ciała?** Najwięcej w **moczu** (nerki), spora część przez **skórę** (pot i niewidoczne parowanie), przez **płuca** (para wodna w każdym wydechu – zimą widzisz ją jako biały obłoczek!) i niewielka ilość z kałem.

Zobacz, jak w regulacji ilości wody współpracują **skóra oraz aż pięć układów narządów**:

```steps
title: Jak ciało pilnuje poziomu wody?
steps:
  - icon: 🥤
    title: '1. Układ pokarmowy – wrota dla wody'
    text: 'Wypita woda oraz woda z pokarmów wchłania się przez ściany jelita cienkiego i grubego prosto do krwi.'
  - icon: 🩸
    title: '2. Układ krwionośny – rozprowadzanie i kontrola'
    text: 'Krew rozwozi wodę do wszystkich komórek ciała. Gdy wody ubywa, krew staje się bardziej zagęszczona – i natychmiast melduje to mózgowi.'
  - icon: 💦
    title: '3. Skóra i układ oddechowy – drogi utraty wody'
    text: 'Podczas upału lub biegu skóra zużywa duże ilości wody do chłodzenia (pot), a płuca z każdym szybszym wydechem oddają parę wodną.'
  - icon: 📡
    title: '4. Układ hormonalny (we współpracy z mózgiem) – sygnał alarmowy'
    text: 'Mózg uruchamia **uczucie pragnienia** (szukasz butelki z wodą!), a przysadka uwalnia hormon (wazopresynę), który płynie z krwią do nerek z poleceniem: „Oszczędzajcie wodę!”.'
  - icon: 🫘
    title: '5. Układ wydalniczy (nerki) – precyzyjny zawór'
    text: 'Pod wpływem hormonu kanaliki nefronów odzyskują więcej wody z powrotem do krwi – powstaje mniej, za to ciemniejszego, zagęszczonego moczu. Gdy wypijesz dużo wody, hormonu jest mniej i nerki szybko usuwają nadmiar jako jasny, rozcieńczony mocz.'
done: Rozumiem gospodarkę wodną!
```

```callout
kind: wskazowka
title: 'Pij małymi łykami, zanim zaschnie w gardle'
text: 'Uczucie silnego pragnienia pojawia się dopiero wtedy, gdy organizm już zaczął się lekko odwadniać. Podczas upałów i aktywności fizycznej warto popijać wodę regularnie, małymi porcjami – nie czekając na wyschnięte usta, ból głowy i spadek koncentracji.'
```

## Dezodorant a antyperspirant – środki ograniczające pocenie

W okresie dojrzewania gruczoły potowe – szczególnie pod pachami – stają się bardziej aktywne. Wtedy wiele osób sięga po kosmetyki przeciw potowi i przykrym zapachom. Warto rozumieć, jak one działają z punktu widzenia fizjologii!

Najpierw fakt, który wielu zaskakuje: **świeży pot jest niemal bezwonny** (w ok. $99\%$ to woda z odrobiną soli). Przykry zapach powstaje dopiero wtedy, gdy naturalnie żyjące na skórze **bakterie** rozkładają substancje zawarte w pocie!

| Rodzaj kosmetyku | Jak działa na skórę? | Czy ogranicza wydzielanie potu? |
|---|---|---|
| **dezodorant** | hamuje namnażanie bakterii na skórze i maskuje zapach substancjami zapachowymi | **nie** – gruczoły potowe pracują normalnie |
| **antyperspirant** | zawiera związki (najczęściej sole glinu), które w kontakcie z potem tworzą czasowe, mikroskopijne „czopy” zwężające ujścia gruczołów potowych | **tak** – czasowo zmniejsza ilość potu wydzielanego w posmarowanym miejscu |

Jakie **wnioski fizjologiczne** wynikają ze stosowania antyperspirantów?

1. **Punktowe stosowanie pod pachami nie psuje termoregulacji całego ciała.** Na ludzkim ciele pracują $2\text{–}4\ \text{miliony}$ gruczołów potowych, a skóra pod pachami to zaledwie około **$1\%$ powierzchni ciała**. Ograniczenie pocenia w tym małym fragmencie nie przeszkadza organizmowi chłodzić się przez pozostałe $99\%$ skóry!
2. **Zablokowanie pocenia na dużych powierzchniach skóry byłoby niebezpieczne!** Gdyby ktoś użył silnych środków blokujących pot na całych plecach, klatce piersiowej i kończynach – zwłaszcza w upale lub przed intensywnym treningiem – utrudniłoby to parowanie potu i oddawanie ciepła, wyraźnie zwiększając ryzyko **przegrzania (udaru cieplnego)**.
3. **Skóra wymaga oddychania i higieny.** Nakładanie antyperspirantu na brudną, spoconą lub świeżo podrażnioną skórę albo niedomywanie go wieczorem może powodować podrażnienia, przesuszenie i miejscowe stany zapalne ujść gruczołów.
4. **Podstawa to woda, mydło i przewiewne ubranie.** Żaden kosmetyk nie zastąpi mycia skóry i ubrań z naturalnych, przewiewnych materiałów (np. bawełny), które pozwalają potowi swobodnie parować.

## Ćwiczenia praktyczne

```match
title: Połącz układ narządów z jego rolą w termoregulacji lub gospodarce wodnej
pairs:
  - { left: 'skóra', right: 'rozszerza lub zwęża naczynia krwionośne i chłodzi ciało parowaniem potu' }
  - { left: 'układ ruchu', right: 'wytwarza ciepło podczas ruchu i mimowolnych dreszczy na mrozie' }
  - { left: 'układ pokarmowy', right: 'wchłania wypitą wodę i dostarcza paliwa do produkcji ciepła' }
  - { left: 'układ hormonalny', right: 'wysyła do nerek hormon nakazujący oszczędzanie wody przy odwodnieniu' }
  - { left: 'układ wydalniczy (nerki)', right: 'reguluje objętość i zagęszczenie moczu w zależności od nawodnienia' }
  - { left: 'układ oddechowy', right: 'dostarcza tlenu do spalania paliwa i usuwa parę wodną podczas wydechu' }
```

```reveal
title: 'Zadanie 1 – bieg na 5 kilometrów w upale'
prompt: 'Zawodniczka biegnie w lipcowe popołudnie przy temperaturze 30 °C. Opisz w pięciu krótkich punktach, jak współpracują w tym czasie: skóra, układ ruchu, układ krwionośny, układ hormonalny i nerki, żeby nie doszło do przegrzania ani odwodnienia.'
hint: 'Połącz reakcje termoregulacji (chłodzenie) z reakcjami gospodarki wodnej (oszczędzanie wody).'
answer: '1. **Układ ruchu:** pracujące mięśnie nóg uwalniają podczas oddychania komórkowego bardzo dużo ciepła. 2. **Układ krwionośny:** krew zabiera ciepło z mięśni i kieruje je do rozszerzonych naczyń w skórze (twarz czerwienieje). 3. **Skóra:** gruczoły potowe intensywnie wydzielają pot, którego parowanie chłodzi ciało – ale powoduje też sporą utratę wody. 4. **Układ hormonalny (z mózgiem):** zagęszczenie krwi pobudza ośrodek pragnienia oraz wydzielanie hormonu nakazującego nerkom oszczędzanie wody. 5. **Nerki:** odzyskują więcej wody z kanalików z powrotem do krwi i produkują mniej, za to bardziej zagęszczonego moczu.'
```

```reveal
title: 'Zadanie 2 – antyperspirant na całe plecy przed meczem?'
prompt: 'Kolega nie lubi mokrej koszulki podczas gry w piłkę w upalne dni, więc wpada na pomysł, żeby przed meczem posmarować mocnym antyperspirantem całe plecy, klatkę piersiową i ręce. Sformułuj fizjologiczny wniosek: dlaczego pod pachami antyperspirant jest bezpieczny, a na dużych partiach ciała przed wysiłkiem w upale może zaszkodzić?'
hint: 'Porównaj powierzchnię skóry pod pachami z powierzchnią tułowia oraz przypomnij sobie rolę parowania potu.'
answer: 'Skóra pod pachami stanowi tylko około $1\%$ powierzchni ciała, więc ograniczenie pocenia w tym jednym miejscu nie przeszkadza w chłodzeniu całego organizmu. Natomiast zablokowanie gruczołów potowych na plecach, klatce piersiowej i rękach drastycznie zmniejsza ilość parującego potu – głównego mechanizmu oddawania ciepła w upale. Podczas meczu grozi to niebezpiecznym **przegrzaniem organizmu**, a dodatkowo może wywołać podrażnienia skóry.'
```

## Sprawdź się

```quiz
title: 'Temperatura i woda – pięć pytań'
questions:
  - question: 'Dlaczego na silnym mrozie skóra na twarzy i dłoniach staje się bledsza?'
    options:
      - text: 'Naczynia krwionośne w skórze zwężają się, żeby ciepła krew nie oddawała ciepła do mroźnego powietrza.'
        correct: true
      - text: 'Naczynia krwionośne w skórze rozszerzają się, żeby ogrzać ręce.'
        feedback: 'Rozszerzenie naczyń powoduje zaczerwienienie i oddawanie ciepła na zewnątrz – zachodzi w upale, a nie na mrozie.'
      - text: 'W skórze znika melanina pod wpływem zimna.'
        feedback: 'Bladość na mrozie wynika ze zwężenia naczyń krwionośnych, a nie ze zniknięcia melaniny.'
  - question: 'Jaką rolę w termoregulacji odgrywa układ ruchu podczas wyziębienia?'
    options:
      - text: 'Mięśnie wykonują mimowolne skurcze (dreszcze), wytwarzając dodatkowe ciepło.'
        correct: true
      - text: 'Mięśnie przestają pobierać tlen i glukozę.'
        feedback: 'Właśnie odwrotnie – podczas dreszczy mięśnie intensywnie zużywają tlen i glukozę, aby wytworzyć ciepło.'
      - text: 'Mięśnie wydzielają pot ogrzewający skórę.'
        feedback: 'Pot wytwarzają gruczoły potowe w skórze i służy on do chłodzenia, a nie ogrzewania.'
  - question: 'Które zdanie najdokładniej opisuje rolę nerek i hormonów, gdy organizm traci dużo wody w upale?'
    options:
      - text: 'Hormon z przysadki daje nerkom sygnał, aby odzyskiwały więcej wody do krwi – powstaje mniej, ale bardziej zagęszczonego moczu.'
        correct: true
      - text: 'Nerki całkowicie przestają filtrować krew i nie wytwarzają ani kropli moczu.'
        feedback: 'Nerki nadal muszą usuwać mocznik, dlatego produkują mniejszą ilość mocno zagęszczonego moczu.'
      - text: 'Nerki zaczynają wydalać znacznie więcej rozcieńczonego moczu, żeby ochłodzić organizm.'
        feedback: 'W czasie odwodnienia organizm oszczędza każdą kroplę wody, więc moczu jest mniej i jest ciemniejszy.'
  - question: 'Którędy człowiek traci wodę w ciągu zwykłego dnia? Zaznacz wszystkie prawidłowe drogi.'
    multiple: true
    options:
      - { text: 'z moczem przez nerki', correct: true }
      - { text: 'z potem i przez parowanie ze skóry', correct: true }
      - { text: 'z parą wodną w wydychanym powietrzu przez płuca', correct: true }
      - { text: 'w niewielkiej ilości z kałem przez jelito grube', correct: true }
  - question: 'Czym różni się działanie antyperspirantu od zwykłego dezodorantu?'
    options:
      - text: 'Antyperspirant czasowo zwęża ujścia gruczołów potowych i zmniejsza ilość potu, a dezodorant głównie ogranicza bakterie i maskuje zapach.'
        correct: true
      - text: 'Dezodorant całkowicie blokuje pocenie na całym ciele, a antyperspirant jedynie pachnie.'
        feedback: 'Jest dokładnie odwrotnie – to antyperspirant ogranicza wydzielanie potu w miejscu nałożenia.'
      - text: 'Antyperspirant usuwa gruczoły potowe na stałe po jednym użyciu.'
        feedback: 'Działanie antyperspirantu jest wyłącznie czasowe – po umyciu i złuszczeniu czopy znikają.'
```

## Podsumowanie

- **Termoregulacja** wymaga współpracy **skóry** (zwężanie/rozszerzanie naczyń, pot, izolacja tłuszczowa) oraz układów **ruchu** (dreszcze i wysiłek wytwarzają ciepło), **pokarmowego** (paliwo), **krwionośnego** (transport ciepła) i **oddechowego** (tlen do spalania i oddawanie ciepła z wydychanym powietrzem).
- Chłodzenie potem działa dzięki **parowaniu wody** ze skóry, które pochłania ciepło.
- **Gospodarka wodna** opiera się na równowadze między przyjmowaniem wody (układ pokarmowy) a jej utratą (nerki, skóra, płuca, kał); w razie niedoboru wody układ krwionośny i **hormonalny** uruchamiają pragnienie i sygnalizują **nerkom** oszczędzanie wody (zagęszczanie moczu).
- **Dezodorant** zwalcza bakterie i zapach, a **antyperspirant** czasowo ogranicza wydzielanie potu – stosowany punktowo pod pachami nie zaburza termoregulacji, ale blokowanie pocenia na dużych powierzchniach ciała groziłoby przegrzaniem.
