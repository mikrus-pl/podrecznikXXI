---
title: Układ limfatyczny i rodzaje odporności
requirements: ["III.5.1", "III.5.2"]
minutes: 45
status: szkic
goals:
  - 'wskażesz na schemacie węzły chłonne i inne narządy układu limfatycznego,'
  - 'wyjaśnisz, co dzieje się w węźle chłonnym i dlaczego przy infekcji węzły się powiększają,'
  - 'odróżnisz odporność wrodzoną od nabytej,'
  - 'rozróżnisz odporność czynną i bierną oraz naturalną i sztuczną.'
keywords: [układ limfatyczny, limfa, naczynia limfatyczne, węzły chłonne, migdałki, grasica, śledziona, limfocyty, odporność wrodzona, odporność nabyta, odporność czynna, odporność bierna, surowica]
---

## Guzki pod żuchwą

Kuba ma od dwóch dni katar i ból gardła. Lekarka delikatnie dotyka jego szyi pod żuchwą i mówi: „Węzły chłonne są trochę powiększone. To znak, że organizm walczy z infekcją”.

Czym są węzły chłonne i dlaczego powiększają się właśnie wtedy, gdy chorujesz? Odpowiedź prowadzi do mało znanej sieci naczyń, która oplata całe ciało – i do pytania, skąd organizm „wie”, jak bronić się przed zarazkami.

## Skąd się bierze limfa?

Pamiętasz naczynia włosowate? Ich ściany są tak cienkie, że część osocza przesącza się przez nie do tkanek. Ten płyn obmywa komórki: dowozi im substancje odżywcze i zabiera zbędne produkty.

Większość tego płynu wraca do naczyń krwionośnych, ale nie cały. Nadmiar zbierają cienkie, ślepo zakończone **naczynia limfatyczne**. Płyn, który w nich płynie, nazywamy **limfą** (albo chłonką).

```steps
title: Droga limfy krok po kroku
steps:
  - icon: 🩸
    text: 'Krew płynie przez naczynia włosowate. Część osocza przesącza się przez ich ścianę do tkanki.'
  - icon: 💧
    text: 'Ten płyn obmywa komórki. Większość wraca do naczyń włosowatych.'
  - icon: 🌿
    text: 'Nadmiar płynu wnika do cienkich **naczyń limfatycznych**. Od tej chwili nazywamy go **limfą**.'
  - icon: 🔍
    text: 'Po drodze limfa przepływa przez **węzły chłonne**. Tam komórki odpornościowe sprawdzają ją i oczyszczają z drobnoustrojów.'
  - icon: ❤️
    title: Powrót do krwi
    text: 'Coraz grubsze naczynia limfatyczne uchodzą do dużych żył przy sercu. Limfa znów staje się częścią krwi.'
done: Rozumiem
```

Układ limfatyczny nie ma własnej pompy. Limfę przesuwają kurczące się mięśnie i ruchy oddechowe, a **zastawki** w naczyniach limfatycznych nie pozwalają jej się cofać. Dlatego limfa płynie tylko w jedną stronę: z tkanek do serca.

## Mapa układu limfatycznego

Teraz zobacz, gdzie w ciele leżą naczynia limfatyczne i węzły chłonne. Osoba na rysunku stoi twarzą do Ciebie – jej lewa strona jest po prawej stronie rysunku.

```scene
model: biologia/uklad-limfatyczny
title: Układ limfatyczny człowieka
caption: 'Schemat: liczba i wielkość węzłów są umowne – w ciele człowieka jest ich kilkaset. Kliknij podpis albo element rysunku. Przełącznik „Przepływ limfy” uruchamia ruch kropek w naczyniach.'
height: 480
start: steps
params: { widok: cialo, przeplyw: false }
steps:
  - title: Sieć naczyń
    text: 'Miętowe linie to **naczynia limfatyczne**. Zaczynają się w tkankach całego ciała. Strzałki pokazują, że limfa płynie tylko w jedną stronę – w kierunku serca.'
    state: { widok: cialo, przeplyw: false }
    focus: naczynia-limfatyczne
  - title: Węzły szyjne
    text: 'Na drodze naczyń leżą **węzły chłonne** – małe, owalne „filtry”. Węzły szyjne sprawdzają limfę płynącą z głowy, jamy ustnej i gardła. To je wyczuła lekarka u Kuby.'
    state: { widok: cialo, przeplyw: false }
    focus: wezly-szyjne
  - title: Węzły pachowe i pachwinowe
    text: 'Duże skupiska węzłów leżą też **pod pachami** (zbierają limfę z rąk) i **w pachwinach** (zbierają limfę z nóg). Kilka grup węzłów leży głębiej, w jamie brzusznej.'
    state: { widok: cialo, przeplyw: false }
    focus: wezly-pachowe
  - title: Powrót do krwi
    text: 'Największe naczynia limfatyczne uchodzą do dużych żył pod obojczykami, tuż przed sercem. Tu limfa wraca do krwi.'
    state: { widok: cialo, przeplyw: true }
    focus: ujscie
  - title: Migdałki, grasica, śledziona
    text: 'Do układu limfatycznego należą też narządy z dużą liczbą limfocytów: **migdałki** pilnują wejścia do gardła, w **grasicy** dojrzewają limfocyty, a **śledziona** oczyszcza krew.'
    state: { widok: cialo, przeplyw: false }
    focus: grasica
  - title: Twoja kolej
    text: 'Włącz **Przepływ limfy**. Prześledź drogę kropli limfy z palców stopy. Przez które węzły przepłynie, zanim wróci do krwi?'
    state: { widok: cialo, przeplyw: false }
parts:
  - id: migdalki
    name: Migdałki
    text: 'Skupiska tkanki limfatycznej w gardle. Stoją na straży tam, gdzie zarazki wnikają z powietrzem i z pokarmem.'
  - id: wezly-szyjne
    name: Węzły chłonne szyjne
    text: 'Leżą po bokach szyi i pod żuchwą. Sprawdzają limfę z głowy, jamy ustnej i gardła – dlatego powiększają się przy anginie czy przeziębieniu.'
  - id: ujscie
    name: Powrót limfy do krwi
    text: 'Największe naczynia limfatyczne uchodzą do dużych żył pod obojczykami (żyły na rysunku są niebieskie). Główny przewód uchodzi po lewej stronie ciała.'
  - id: grasica
    name: Grasica
    text: 'Narząd za mostkiem. Dojrzewają w nim limfocyty, które potem rozpoznają intruzów. Grasica jest największa w dzieciństwie, a po okresie dojrzewania stopniowo zanika.'
  - id: wezly-pachowe
    name: Węzły chłonne pachowe
    text: 'Skupisko węzłów pod pachą. Oczyszczają limfę płynącą z ręki i z części klatki piersiowej.'
  - id: sledziona
    name: Śledziona
    text: 'Leży w lewej górnej części jamy brzusznej. Oczyszcza krew: usuwa zużyte krwinki czerwone i drobnoustroje. Są w niej liczne limfocyty.'
  - id: naczynia-limfatyczne
    name: Naczynia limfatyczne
    text: 'Cienkie naczynia, które zbierają z tkanek nadmiar płynu. Mają **zastawki**, więc limfa płynie tylko w stronę serca. W jamie brzusznej łączą się w duży przewód biegnący wzdłuż kręgosłupa.'
  - id: wezly-pachwinowe
    name: Węzły chłonne pachwinowe
    text: 'Leżą w pachwinach, gdzie noga łączy się z tułowiem. Oczyszczają limfę płynącą z nóg.'
controls:
  - id: widok
    label: Widok
    type: choice
    options: [{ value: cialo, label: całe ciało }, { value: wezel, label: węzeł chłonny }]
  - { id: przeplyw, label: Przepływ limfy, type: toggle, value: false }
```

```callout
kind: definicja
title: Układ limfatyczny
text: 'Układ limfatyczny tworzą **naczynia limfatyczne**, **węzły chłonne** oraz narządy limfatyczne: **migdałki**, **grasica** i **śledziona**. Zbiera z tkanek nadmiar płynu (**limfę**), oczyszcza go w węzłach chłonnych i oddaje do krwi. Jest też ważną częścią układu odpornościowego.'
```

## Co dzieje się w węźle chłonnym?

Węzeł chłonny ma kształt fasoli i długość od kilku milimetrów do około centymetra. Limfa wpływa do niego kilkoma naczyniami, a wypływa jednym. W środku jest gęsto od komórek odpornościowych.

```scene
model: biologia/uklad-limfatyczny
title: Węzeł chłonny podczas zakażenia
caption: 'Przekrój węzła (schemat bez zachowania skali). Różowe kulki to bakterie, niebieskie kółka – limfocyty, zielone litery Y – przeciwciała. Suwak „Etap” przeprowadzi Cię przez walkę z zakażeniem.'
height: 480
start: steps
params: { widok: wezel, etap: 0, przeplyw: false }
steps:
  - title: Limfa przynosi bakterie
    text: 'W gardle Kuby namnażają się bakterie. Część z nich trafia do płynu tkankowego, a potem z limfą do najbliższych węzłów szyjnych.'
    state: { widok: wezel, etap: 0, przeplyw: false }
    focus: naczynia-doprowadzajace
  - title: Komórki żerne sprzątają
    text: '**Komórki żerne** pochłaniają bakterie i trawią je. Z każdym intruzem postępują tak samo – nie muszą go wcześniej znać.'
    state: { widok: wezel, etap: 1, przeplyw: false }
    focus: komorki-zerne
  - title: Limfocyty rozpoznają intruza
    text: 'Wśród milionów **limfocytów** są nieliczne, które pasują do tej konkretnej bakterii. Gdy ją rozpoznają, zaczynają się szybko dzielić i wytwarzać **przeciwciała**.'
    state: { widok: wezel, etap: 2, przeplyw: false }
    focus: limfocyty
  - title: Dlaczego węzeł rośnie?
    text: 'Limfocytów przybywa, więc cały węzeł się powiększa. Dlatego przy infekcji można go wyczuć pod skórą, a czasem lekko boli.'
    state: { widok: wezel, etap: 2, przeplyw: false }
  - title: Czysta limfa płynie dalej
    text: 'Naczynie odprowadzające wynosi limfę bez bakterii, za to z przeciwciałami. Po wyzdrowieniu węzeł wraca do zwykłej wielkości.'
    state: { widok: wezel, etap: 3, przeplyw: true }
    focus: naczynie-odprowadzajace
parts:
  - id: naczynia-doprowadzajace
    name: Naczynia doprowadzające
    text: 'Przynoszą do węzła limfę z tkanek – razem z drobnoustrojami, które się do niej dostały. Zastawki kierują przepływ do węzła.'
  - id: komorki-zerne
    name: Komórki żerne
    text: 'Duże komórki, które pochłaniają i trawią bakterie, szczątki komórek i pyły. Działają tak samo wobec każdego intruza.'
  - id: limfocyty
    name: Limfocyty
    text: 'Białe krwinki, które rozpoznają jeden konkretny rodzaj intruza. Po rozpoznaniu mnożą się i wytwarzają przeciwciała dopasowane właśnie do niego.'
  - id: naczynie-odprowadzajace
    name: Naczynie odprowadzające
    text: 'Wynosi z węzła oczyszczoną limfę. Limfa płynie nim dalej – do kolejnych węzłów, a w końcu do krwi.'
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: przeplyw, label: Przepływ limfy, type: toggle, value: false }
```

```callout
kind: uwaga
title: Kiedy pokazać węzeł lekarzowi?
text: 'Węzeł powiększony przy przeziębieniu czy anginie to zwykle prawidłowa reakcja – po kilku tygodniach wraca do normy. Do lekarza warto pójść, gdy węzeł jest powiększony dłużej niż 2–3 tygodnie bez wyraźnej infekcji, wciąż rośnie albo jest twardy i nie daje się przesunąć pod skórą.'
```

## Odporność wrodzona i nabyta

W węźle chłonnym widać dwa sposoby obrony. Komórki żerne pochłaniają każdą bakterię tak samo. Limfocyty działają inaczej: celują w jednego konkretnego intruza. To dwa rodzaje odporności.

**Odporność wrodzona** (nieswoista) jest z Tobą od urodzenia. Działa od razu i tak samo wobec każdego intruza. Należą do niej bariery – skóra, śluz w drogach oddechowych, łzy i ślina, kwas w żołądku – a także komórki żerne, gorączka i stan zapalny.

**Odporność nabyta** (swoista) rozwija się w ciągu życia. Limfocyty uczą się rozpoznawać konkretny drobnoustrój i wytwarzać przeciwciała dopasowane tylko do niego. Pierwsza taka odpowiedź trwa kilka dni, ale zostawia **komórki pamięci**. Przy następnym spotkaniu obrona rusza od razu.

| cecha | odporność wrodzona (nieswoista) | odporność nabyta (swoista) |
|---|---|---|
| kiedy powstaje | od urodzenia | w ciągu życia, po kontakcie z intruzem albo ze szczepionką |
| przeciw komu działa | tak samo przeciw każdemu intruzowi | przeciw jednemu, rozpoznanemu intruzowi |
| jak szybko | od razu, w ciągu minut i godzin | za pierwszym razem po kilku dniach |
| pamięć | nie ma | zostają komórki pamięci |
| przykłady | skóra, śluz, łzy, kwas żołądkowy, komórki żerne, gorączka | limfocyty, przeciwciała |

```callout
kind: zapamietaj
title: Dwie linie obrony
text: '**Odporność wrodzona** działa od razu i tak samo przeciw każdemu intruzowi, ale niczego nie zapamiętuje. **Odporność nabyta** rozpoznaje konkretnego intruza, potrzebuje na to czasu, za to zostawia pamięć na kolejne spotkania.'
```

## Kto wytwarza przeciwciała? Odporność czynna i bierna

Odporność nabytą dzielimy dalej. Najważniejsze pytanie brzmi: kto wytworzył przeciwciała – sam organizm czy ktoś inny?

- **Odporność czynna** – organizm **sam** wytwarza przeciwciała i komórki pamięci. Trwa to kilka dni, ale ochrona utrzymuje się latami.
- **Odporność bierna** – organizm dostaje **gotowe** przeciwciała. Chronią od razu, ale po kilku tygodniach lub miesiącach się rozkładają. Komórki pamięci nie powstają.

Porównaj na wykresach trzy sytuacje: zakażenie, szczepionkę i zastrzyk z gotowymi przeciwciałami.

```scene
model: biologia/odpowiedz-immunologiczna
title: Czynna czy bierna? Przeciwciała dzień po dniu
caption: 'Liczby są umowne – to typowy przebieg dla jednego patogenu. Wykres rysuje się tylko do wybranego dnia. Zielone przeciwciała organizm wytworzył sam, fioletowe dostał gotowe.'
height: 480
start: steps
params: { scenariusz: zakazenie, kontakt: 40, dzien: 0, odtwarzaj: false }
steps:
  - title: Choroba uczy organizm
    text: 'W dniu 0 do organizmu wnika patogen. Przez kilka dni przeciwciał nie ma, więc pojawiają się objawy choroby. Potem limfocyty wytwarzają **własne** przeciwciała (zielone) i patogen znika.'
    state: { scenariusz: zakazenie, kontakt: 40, dzien: 14, odtwarzaj: false }
  - title: Zostaje pamięć
    text: 'W dniu 40 ten sam patogen wraca. Komórki pamięci od razu uruchamiają wytwarzanie przeciwciał – objawów nie ma. To **odporność czynna naturalna**: zdobyta przez przechorowanie.'
    state: { scenariusz: zakazenie, kontakt: 40, dzien: 47, odtwarzaj: false }
    focus: pamiec
  - title: Szczepionka uczy bez choroby
    text: 'W dniu 0 podano szczepionkę. Organizm wytwarza własne przeciwciała i komórki pamięci, ale nie choruje. To **odporność czynna sztuczna**.'
    state: { scenariusz: szczepionka, kontakt: 40, dzien: 47, odtwarzaj: false }
  - title: Gotowe przeciwciała
    text: 'W dniu 0 podano **surowicę** – gotowe przeciwciała (fioletowe). Chronią od pierwszego dnia, ale z czasem się rozkładają. Pamięć nie powstała, więc patogen w dniu 40 wywołuje chorobę. To **odporność bierna sztuczna**.'
    state: { scenariusz: surowica, kontakt: 40, dzien: 52, odtwarzaj: false }
    focus: przeciwciala
  - title: Twoja kolej
    text: 'Ustaw surowicę i przesuń **kontakt z patogenem** na dzień 5, a potem na dzień 25. Włącz **Odtwarzaj**. W którym przypadku surowica jeszcze chroni?'
    state: { scenariusz: surowica, kontakt: 5, dzien: 0, odtwarzaj: false }
parts:
  - id: patogen
    name: Patogen
    text: 'Różowe kulki z wypustkami. Wypustki to **antygeny** – po nich limfocyty rozpoznają intruza.'
  - id: przeciwciala
    name: Przeciwciała
    text: 'Białka w kształcie litery Y. Zielone wytworzył sam organizm (odporność czynna), fioletowe podano gotowe w surowicy (odporność bierna).'
  - id: pamiec
    name: Komórki pamięci
    text: 'Limfocyty, które zostają na lata po pierwszym kontakcie z antygenem. Powstają tylko przy odporności czynnej.'
  - id: prog
    name: Próg objawów
    text: 'Gdy patogenu jest więcej, niż wskazuje ta linia, pojawiają się gorączka i złe samopoczucie.'
  - id: preparat
    name: Zastrzyk w dniu 0
    text: 'Fioletowy romb na osi. Szczepionka zawiera bezpieczny antygen, a surowica – gotowe przeciwciała.'
controls:
  - id: scenariusz
    label: W dniu 0
    type: choice
    value: zakazenie
    options:
      - { value: zakazenie, label: zakażenie }
      - { value: szczepionka, label: szczepionka }
      - { value: surowica, label: surowica }
  - { id: kontakt, label: Kontakt z patogenem w dniu, type: slider, min: 1, max: 50, step: 1, value: 40 }
  - { id: dzien, label: Dzień, type: slider, min: 0, max: 60, step: 0.5, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

Jest też czwarta możliwość, której nie ma na wykresie. Niemowlę dostaje gotowe przeciwciała od mamy: w czasie ciąży przez łożysko, a po urodzeniu z mlekiem. Te przeciwciała chronią je przez pierwsze miesiące życia, zanim jego własne limfocyty nauczą się bronić. To **odporność bierna naturalna**.

| | **naturalna** – bez udziału lekarza | **sztuczna** – dzięki medycynie |
|---|---|---|
| **czynna** – organizm sam wytwarza przeciwciała i komórki pamięci | przechorowanie, np. ospy wietrznej | szczepionka |
| **bierna** – organizm dostaje gotowe przeciwciała | przeciwciała od mamy przez łożysko i z mlekiem | surowica, np. po ukąszeniu przez żmiję albo przy ryzyku tężca |

```callout
kind: zapamietaj
title: Szczepionka a surowica
text: '**Szczepionka** uczy organizm wytwarzać własne przeciwciała – daje odporność **czynną**, trwałą, z pamięcią. **Surowica** zawiera gotowe przeciwciała – daje odporność **bierną**: natychmiastową, ale krótką. Surowicę podaje się w nagłych sytuacjach, gdy nie ma czasu czekać kilku dni na własną odpowiedź organizmu.'
```

Jak szczepionki chronią całe społeczności, przeczytasz w lekcji [Epidemie i szczepienia](/lekcja/pp2025-sp-7-biologia/epidemie-i-szczepienia).

## Poćwicz

```match
title: Dopasuj sytuację do rodzaju odporności
pairs:
  - { left: 'Ola przechorowała ospę wietrzną i więcej na nią nie zachoruje.', right: 'czynna naturalna' }
  - { left: 'Tomek dostał szczepionkę przeciw odrze.', right: 'czynna sztuczna' }
  - { left: 'Noworodek dostaje przeciwciała z mlekiem mamy.', right: 'bierna naturalna' }
  - { left: 'Po ukąszeniu przez żmiję lekarz podaje surowicę.', right: 'bierna sztuczna' }
```

```reveal
title: Zadanie 1 – szczepionka czy surowica?
prompt: 'Turysta został ukąszony przez żmiję zygzakowatą. Lekarz nie podaje mu szczepionki, tylko surowicę. Wyjaśnij, dlaczego szczepionka nie pomogłaby w tej sytuacji.'
hint: 'Pomyśl, ile dni potrzebuje organizm, żeby po szczepieniu wytworzyć własne przeciwciała.'
answer: 'Po szczepieniu organizm wytwarza własne przeciwciała dopiero po kilku dniach, a jad działa od razu. Surowica zawiera **gotowe przeciwciała**, które unieszkodliwiają jad natychmiast. To odporność bierna sztuczna – szybka, ale krótka.'
```

```reveal
title: Zadanie 2 – węzeł po skaleczeniu
prompt: 'Zosia skaleczyła się w palec. Rana się zaczerwieniła, a po dwóch dniach Zosia wyczuła powiększony, lekko bolesny węzeł pod pachą po tej samej stronie. Wyjaśnij, skąd się wziął i co się w nim dzieje.'
hint: 'Skąd płynie limfa, która przepływa przez węzły pachowe?'
answer: 'Bakterie z rany dostały się do płynu tkankowego, a potem z limfą do węzłów pachowych, które zbierają limfę z ręki. W węźle komórki żerne pochłaniają bakterie, a limfocyty je rozpoznają, mnożą się i wytwarzają przeciwciała. Limfocytów przybywa, więc węzeł się powiększa.'
```

## Sprawdź się

```quiz
title: Układ limfatyczny i odporność
questions:
  - question: Gdzie leżą duże skupiska węzłów chłonnych, które można wyczuć pod skórą?
    options:
      - { text: 'na szyi, pod pachami i w pachwinach', correct: true }
      - { text: 'w palcach dłoni i stóp', feedback: 'W palcach zaczynają się naczynia limfatyczne, ale duże skupiska węzłów leżą bliżej tułowia: na szyi, pod pachami i w pachwinach.' }
      - { text: 'tylko w jamie brzusznej', feedback: 'W jamie brzusznej też są węzły, ale leżą głęboko. Pod skórą wyczujesz węzły szyjne, pachowe i pachwinowe.' }
  - question: Dlaczego węzeł chłonny powiększa się podczas infekcji?
    options:
      - { text: 'Limfocyty, które rozpoznały intruza, szybko się w nim mnożą.', correct: true }
      - { text: 'Węzeł wypełnia się krwią z uszkodzonych naczyń.', feedback: 'Przez węzeł płynie limfa, nie krew. Rośnie, bo przybywa w nim limfocytów.' }
      - { text: 'Bakterie budują w węźle swoje kolonie i go rozpychają.', feedback: 'Węzeł to miejsce walki z bakteriami. Rośnie przede wszystkim dlatego, że mnożą się w nim limfocyty.' }
  - question: Co odróżnia odporność nabytą (swoistą) od wrodzonej (nieswoistej)?
    options:
      - { text: 'Rozpoznaje konkretnego intruza i zostawia komórki pamięci.', correct: true }
      - { text: 'Działa od razu, w ciągu kilku minut.', feedback: 'Tak działa odporność wrodzona. Nabyta przy pierwszym kontakcie potrzebuje kilku dni.' }
      - { text: 'Mamy ją od urodzenia i działa tak samo wobec każdego intruza.', feedback: 'To opis odporności wrodzonej.' }
  - question: 'Zaznacz wszystkie elementy odporności wrodzonej.'
    multiple: true
    options:
      - { text: 'skóra', correct: true }
      - { text: 'kwas solny w żołądku', correct: true }
      - { text: 'komórki żerne', correct: true }
      - { text: 'przeciwciała przeciw wirusowi odry', feedback: 'Przeciwciała dopasowane do jednego wirusa to element odporności nabytej.' }
  - question: Dlaczego surowica nie daje trwałej odporności?
    options:
      - { text: 'Zawiera gotowe przeciwciała, które się rozkładają, a komórki pamięci nie powstają.', correct: true }
      - { text: 'Zawiera osłabione drobnoustroje, które szybko giną.', feedback: 'Osłabione drobnoustroje mogą być w szczepionce. Surowica zawiera gotowe przeciwciała.' }
      - { text: 'Działa dopiero po kilku tygodniach.', feedback: 'Surowica działa od razu – właśnie dlatego podaje się ją w nagłych sytuacjach.' }
```

## Podsumowanie

- **Limfa** to nadmiar płynu z tkanek. Zbierają ją **naczynia limfatyczne** i oddają do dużych żył przy sercu. Zastawki sprawiają, że limfa płynie tylko w jedną stronę.
- **Węzły chłonne** leżą na drodze limfy, m.in. na szyi, pod pachami i w pachwinach. Komórki żerne i limfocyty oczyszczają w nich limfę z drobnoustrojów. Przy infekcji limfocyty się mnożą i węzeł się powiększa.
- Do układu limfatycznego należą też **migdałki**, **grasica** i **śledziona**.
- **Odporność wrodzona** działa od razu i tak samo wobec każdego intruza. **Odporność nabyta** rozpoznaje konkretnego intruza i zostawia komórki pamięci.
- Odporność **czynna** – organizm sam wytwarza przeciwciała (przechorowanie, szczepionka). Odporność **bierna** – dostaje gotowe przeciwciała (od mamy, z surowicy).
