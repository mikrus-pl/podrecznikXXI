---
title: "Kto kogo zjada: obieg materii, energia i sieci troficzne"
requirements: ["11.3", "11.p1.1", "11.p1.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz rolę producentów, konsumentów (I, II i III rzędu) oraz destruentów w funkcjonowaniu ekosystemu,'
  - 'odróżnisz zamknięty obieg materii od jednokierunkowego przepływu energii z regułą ok. 10%,'
  - 'zaprojektujesz fragmenty sieci troficznych w ekosystemie lasu i oceanu z uwzględnieniem człowieka,'
  - 'przewidzisz konsekwencje eliminacji wybranego gatunku dla innych populacji i całego ekosystemu.'
keywords: [producenci, konsumenci, destruenci, łańcuch pokarmowy, sieć troficzna, obieg materii, przepływ energii, reguła 10 procent, kaskada ekologiczna, gatunek kluczowy]
---

## Las bez śmieciarki: dokąd znikają miliardy liści?

Każdej jesieni w polskich lasach opadają miliony ton liści. Co roku giną też niezliczone owady, ptaki i ssaki, a drzewa przewracają się ze starości. A jednak nikt nie wysyła do puszczy śmieciarki i leśne ścieżki nie są zasypane dziesięciometrową warstwą martwych szczątków.

Dzieje się tak dlatego, że każdy ekosystem jest najstarszym na Ziemi systemem idealnego recyklingu. Jednocześnie ten sam las nie przetrwałby bez stałego „kabla zasilającego” ze Słońca. W tej lekcji zobaczysz, dlaczego **materia krąży w kółko**, a **energia płynie tylko w jedną stronę** – i co się dzieje, gdy z tej misternej sieci wypadnie jeden kluczowy gatunek.

## Trzy wielkie zespoły w ekosystemie

Każdy żywy organizm pełni w ekosystemie jedną z trzech podstawowych ról pokarmowych (troficznych):

1. **Producenci (organizmy samożywne)** – rośliny lądowe, glony (w tym mikroskopijny **fitoplankton** w oceanach i jeziorach) oraz sinice. Dzięki energii słonecznej w procesie **fotosyntezy** zamieniają proste związki nieorganiczne (dwutlenek węgla, wodę i sole mineralne) w związki organiczne – cukry, z których budują swoje ciała. To one wprowadzają pokarm i energię do całego ekosystemu.
2. **Konsumenci (organizmy cudzożywne)** – nie potrafią same wyprodukować pokarmu z wody i $\text{CO}_2$, więc zjadają inne organizmy:
   - **konsumenci I rzędu** to roślinożercy (sarna, nornik, gąsienica, drobny skorupiak z zooplanktonu),
   - **konsumenci II rzędu** to drapieżniki polujące na roślinożerców (lis jedzący nornika, sikorka jedząca gąsienicę, śledź zjadający zooplankton),
   - **konsumenci III rzędu** to drapieżniki polujące na innych mięsożerców (jastrząb polujący na sikorkę, dorsz lub foka jedząca śledzia, orka).
   - Warto pamiętać, że wiele zwierząt – w tym **człowiek**, dzik czy niedźwiedź – to **wszystkożercy**. Gdy człowiek je jabłko, chleb albo leśne jagody, jest **konsumentem I rzędu**. Gdy zjada mięso roślinożercy (np. wołowinę lub sarnę), staje się **konsumentem II rzędu**, a gdy je drapieżną rybę morską (np. śledzia, dorsza lub tuńczyka) – **konsumentem III albo nawet IV rzędu**!
3. **Destruenci (rozkładacze)** – przede wszystkim **bakterie** i **grzyby** (wspierane wcześniej przez bezkręgowce rozdrabniające szczątki, jak dżdżownice i chrząszcze). Rozkładają martwe rośliny, ciała zwierząt i odchody z powrotem na proste **związki nieorganiczne** (sole mineralne, wodę i $\text{CO}_2$). Bez nich wszystkie pierwiastki utknęłyby na zawsze w martwych szczątkach, a producenci szybko umarliby z głodu.

## Materia krąży w kółko, a energia płynie w jedną stronę

To jedna z najważniejszych zasad całej biologii. Choć materia i energia wędrują razem w tym samym kęsie pokarmu, ich dalsze losy są zupełnie różne!

- **Obieg materii jest ZAMKNIĘTY (cykliczny).** Atomy węgla, azotu, fosforu czy cząsteczki wody są jak klocki LEGO. Najpierw roślina układa je w liść, potem zjada go gąsienica, gąsienicę zjada sikorka, a po śmierci ptaka destruenci rozkładają jego ciało z powrotem na pojedyncze „klocki” mineralne w glebie i powietrzu. Rośliny natychmiast budują z nich nowe liście. Ten sam atom węgla mógł miliony lat temu być w ciele dinozaura, a dziś budować liść jabłoni.
- **Przepływ energii jest OTWARTY (jednokierunkowy).** Energia wpada ze Słońca, a następnie wędruje przez kolejne ogniwa pokarmowe. Na **każdym poziomie** organizmy zużywają ogromną część tej energii na ruch, oddychanie komórkowe, utrzymanie temperatury ciała i wzrost – aż **około 90% energii** rozprasza się ostatecznie jako **ciepło** i bezpowrotnie ucieka z ekosystemu. Ciepła nie da się już zamienić z powrotem w światło słoneczne. Na kolejny poziom przechodzi średnio zaledwie **około 10% energii** (tzw. **reguła 10%**).

Zobacz, jak szybko ubywa energii na kolejnych poziomach łąki.

```scene
model: biologia/siec-pokarmowa
title: Piramida energii łąki
caption: 'Te same liczby co w przykładzie poniżej: 10 000 kJ w roślinach łąki. W scenie roślinożercami są owady łąkowe, a drapieżnikami żaby, zaskrońce i myszołów – rachunek jest taki sam jak dla norników, lisów i jastrzębia. Szerokości stopni są w skali logarytmicznej, inaczej szczyt byłby niewidoczny.'
height: 470
start: steps
params: { widok: piramida, procent: 10, energia: 10000 }
steps:
  - title: Producenci
    text: 'Trawy i zioła łąki zgromadziły w swoich tkankach $10\,000\ \text{kJ}$ energii ze Słońca. To podstawa piramidy – tylko przez producentów energia wchodzi do ekosystemu.'
    focus: poziom-0
    state: { procent: 10 }
  - title: Jeden poziom wyżej
    text: 'Roślinożercy (konsumenci I rzędu) zjadają rośliny, ale w ich ciałach zostaje tylko ok. $10\%$ tej energii: $1\,000\ \text{kJ}$.'
    focus: poziom-1
    state: { procent: 10 }
  - title: Gdzie jest reszta?
    text: 'Pozostałe $9\,000\ \text{kJ}$ zużyli na ruch, oddychanie komórkowe i ciepło ciała – ta energia ucieka jako **ciepło**. Część trafia w odchodach i szczątkach do destruentów. Ta strata powtarza się na każdym poziomie.'
    focus: cieplo
    state: { procent: 10 }
  - title: Szczyt piramidy
    text: 'Konsumenci II rzędu mają już tylko $100\ \text{kJ}$, a III rzędu – $10\ \text{kJ}$, tysiąc razy mniej niż producenci. Dla kolejnych drapieżników zostaje coraz mniej. Dlatego łańcuchy mają zwykle 3–5 ogniw.'
    state: { procent: 10 }
  - title: Twoja kolej
    text: 'Przesuń suwak. Ile energii dotarłoby do konsumentów III rzędu, gdyby na każdy poziom przechodziło $20\%$? A ile przy $5\%$?'
    state: { procent: 10 }
parts:
  - id: poziom-0
    name: Producenci
    text: Rośliny wiążą energię światła w fotosyntezie. Tylko przez nie energia wchodzi do ekosystemu.
  - id: poziom-1
    name: Konsumenci I rzędu
    text: Roślinożercy – w scenie owady roślinożerne, w przykładzie z lekcji norniki. Dostają ok. 10% energii producentów.
  - id: poziom-2
    name: Konsumenci II rzędu
    text: Drapieżniki zjadające roślinożerców – w scenie żaby, w przykładzie z lekcji lisy lub łasice.
  - id: poziom-3
    name: Konsumenci III rzędu
    text: Drapieżniki polujące na innych drapieżników – w scenie zaskrońce, w przykładzie z lekcji jastrząb.
  - id: poziom-4
    name: Konsumenci IV rzędu
    text: Drapieżnik szczytowy łąki – myszołów albo bocian. Zostaje mu dziesięciotysięczna część energii roślin.
  - id: poziom-5
    name: Kolejny poziom?
    text: Następny drapieżnik miałby do dyspozycji ułamek kilodżula – za mało, by przeżyła cała populacja.
  - id: cieplo
    name: Energia, która nie przechodzi wyżej
    text: Głównie ciepło z oddychania komórkowego, częściowo martwa materia i odchody dla destruentów. Energia płynie w jedną stronę – ta część już nie wraca.
controls:
  - { id: procent, label: Na kolejny poziom przechodzi, type: slider, min: 5, max: 20, step: 1, value: 10, unit: "%" }
```

```steps
title: 'Reguła 10% w praktyce: gdzie ucieka energia?'
steps:
  - icon: 🌿
    title: 'Poziom 1 – Producenci (trawy i zioła): 10 000 kJ'
    text: 'Rośliny na fragmencie łąki wychwyciły światło słoneczne i zgromadziły w swoich tkankach $10\,000\ \text{kJ}$ energii chemicznej.'
  - icon: 🐭
    title: 'Poziom 2 – Konsumenci I rzędu (norniki): ok. 1 000 kJ'
    text: 'Norniki zjadają rośliny, ale większość energii zużywają na ruch, ogrzewanie ciała i oddychanie (a część pokarmu nie ulega strawieniu). W ich tkankach zostaje ok. $10\%$ – czyli $1\,000\ \text{kJ}$.'
  - icon: 🦊
    title: 'Poziom 3 – Konsumenci II rzędu (lisy lub łasice): ok. 100 kJ'
    text: 'Drapieżniki zjadają norniki i znów tracą około $90\%$ energii w postaci ciepła. Na tym poziomie zostaje zaledwie ok. $100\ \text{kJ}$.'
  - icon: 🦅
    title: 'Poziom 4 – Konsumenci III rzędu (jastrząb lub orzeł): ok. 10 kJ'
    text: 'Na szczycie łańcucha zostaje tylko $10\ \text{kJ}$ – tysiąc razy mniej niż u producentów! Właśnie dlatego łańcuchy pokarmowe mają zwykle 3–5 ogniw, a drapieżników szczytowych jest w przyrodzie znacznie mniej niż roślin i roślinożerców.'
done: 'Teraz jasne, dlaczego nie ma w przyrodzie łańcuchów o 20 ogniwach!'
```

| Cecha | Obieg materii | Przepływ energii |
|---|---|---|
| Kierunek | **zamknięty** (krąży w kółko) | **jednokierunkowy** (otwarty) |
| Główne źródło | zapasy pierwiastków w glebie, wodzie i powietrzu | **Słońce** (musi stale dopływać z zewnątrz) |
| Co się dzieje na kolejnych poziomach | te same atomy przechodzą w inne związki chemiczne | na każdy wyższy poziom przechodzi tylko **ok. 10%**, reszta ucieka jako ciepło |
| Rola destruentów | zamykają obieg – zwracają związki mineralne producentom | uwalniają resztę energii z martwej materii w postaci ciepła |

## Od łańcucha do sieci troficznej – las, ocean i człowiek

Najprostszy zapis zależności pokarmowych to **łańcuch pokarmowy**, na przykład:
`dąb (liście) → gąsienica → sikorka → jastrząb`.

```callout
kind: uwaga
title: 'Strzałka ZAWSZE pokazuje drogę pokarmu i energii!'
text: 'Zapis `trawa → sarna → wilk` czytamy: **„trawa jest zjadana przez sarnę, a sarna jest zjadana przez wilka”**. Strzałka biegnie od organizmu zjadanego do zjadającego – dokładnie w tę stronę, w którą wędrują materia i energia. Nigdy nie rysuj strzałki w przeciwnym kierunku!'
```

Porównaj ubogi łańcuch z rozbudowaną siecią – i zobacz, co się dzieje, gdy choroba dziesiątkuje gryzonie.

```scene
model: biologia/siec-pokarmowa
title: Łańcuch czy sieć?
caption: 'Strzałka biegnie od pokarmu do tego, kto go zjada. Słupek w ramce to liczebność gatunku, biała kreska – stan przed chorobą. Liczby są umowne, kierunki zmian – zgodne z lekcją.'
height: 460
start: steps
params: { widok: siec, siec: lancuch, choroba: false }
steps:
  - title: Ubogi łańcuch w tundrze
    text: 'Rośliny tundry → **lemingi** → lisy polarne i sowy śnieżne. Oba drapieżniki zależą od jednego gatunku ofiary.'
    state: { siec: lancuch, choroba: false }
  - title: Choroba lemingów
    text: 'Choroba dziesiątkuje lemingi. Lisy polarne i sowy śnieżne nie mają innego pokarmu, więc ich liczebność gwałtownie spada.'
    state: { siec: lancuch, choroba: true }
  - title: Rozbudowana sieć w lesie
    text: 'W lesie strzałek jest dużo więcej. Lis je myszy, norniki, zające i borówki, a na gryzonie poluje kilka drapieżników naraz.'
    state: { siec: siec, choroba: false }
  - title: Ta sama choroba w sieci
    text: 'Choroba dziesiątkuje myszy. Drapieżniki **przestawiają się** na inne ofiary, a norniki przejmują część roli myszy. Liczebność drapieżników spada tylko trochę – najmocniej tracą łasice, które mają najmniej ofiar.'
    state: { siec: siec, choroba: true }
  - title: Twoja kolej
    text: 'Przełączaj chorobę przyciskiem w scenie w obu ekosystemach. Który ekosystem jest bardziej odporny na zniknięcie jednego gatunku – i dlaczego?'
    state: { siec: siec, choroba: false }
parts:
  - id: producenci
    name: Producenci
    text: Rośliny – podstawa każdej sieci pokarmowej.
  - id: roslinozercy
    name: Roślinożercy (konsumenci I rzędu)
    text: W tundrze jeden gatunek gryzonia, w lesie kilka gatunków o podobnej roli.
  - id: drapiezniki
    name: Drapieżniki (konsumenci II rzędu)
    text: Im więcej różnych ofiar ma drapieżnik, tym łatwiej przetrwa zniknięcie jednej z nich.
  - id: zaleznosci
    name: Kto kogo zjada
    text: Każda strzałka to jedno „zapasowe połączenie”. Po chorobie strzałki od dziesiątkowanego gatunku słabną.
controls:
  - id: siec
    label: Ekosystem
    type: choice
    value: lancuch
    options:
      - { value: lancuch, label: ubogi łańcuch (tundra) }
      - { value: siec, label: rozbudowana sieć (las) }
  - { id: choroba, label: Choroba gryzoni, type: toggle, value: false }
```

W prawdziwym ekosystemie mało które zwierzę jada wyłącznie jeden rodzaj pokarmu. Lis poluje na norniki i zające, ale latem chętnie zjada także borówki. Na norniki polują jednocześnie lis, sowa i myszołów. Dlatego łańcuchy pokarmowe splatają się ze sobą w złożoną **sieć troficzną** – i to właśnie liczne połączenia sprawiają, że ekosystem jest bardziej odporny na drobne wahania.

Zobacz, jak układają się poziomy troficzne w dwóch zupełnie różnych ekosystemach – **lądowym (las)** oraz **wodnym (ocean)** – i gdzie w obu sieciach znajduje się **człowiek**:

| Poziom troficzny | Ekosystem lasu (lądowy) | Ekosystem oceanu (wodny) |
|---|---|---|
| **Producenci** | dąb (żołędzie, liście), krzewy borówki, trawy | **fitoplankton** (mikroskopijne glony), wielokomórkowe wodorosty (listownice) |
| **Konsumenci I rzędu** | sarna, nornik, gąsienica, dzik (gdy je żołędzie), **człowiek** (gdy je jagody) | **zooplankton** (drobne skorupiaki, kryl), jeżowce |
| **Konsumenci II rzędu** | sikorka (je gąsienice), lis (poluje na norniki), wilk (poluje na sarny), **człowiek** (gdy je dziczyznę, np. sarnę) | śledź, sardynka (zjadają zooplankton), wydra morska (zjada jeżowce) |
| **Konsumenci III rzędu** | jastrząb (poluje na sikorki) | dorsz, tuńczyk, foka (zjadają śledzie), **człowiek** (gdy zjada śledzie) |
| **Konsumenci IV rzędu** | *(rzadko spotykany w lesie)* | orka (poluje na foki), **człowiek** (gdy zjada dorsze lub tuńczyki) |
| **Destruenci** | bakterie glebowe, grzyby (rozkładają szczątki wszystkich poziomów) | bakterie morskie (rozkładają opadającą martwą materię) |

```order
title: 'Zbuduj morski łańcuch pokarmowy'
task: 'Ułóż ogniwa oceanicznego łańcucha pokarmowego w kierunku przepływu materii i energii (od producenta do szczytowego konsumenta).'
items:
  - 'fitoplankton (producent – glony prowadzące fotosyntezę)'
  - 'kryl i inny zooplankton (konsument I rzędu)'
  - 'śledź (konsument II rzędu)'
  - 'dorsz (konsument III rzędu)'
  - 'człowiek zjadający dorsza (konsument IV rzędu)'
```

## Kaskada ekologiczna: co się stanie, gdy zniknie jeden gatunek?

Skoro wszystkie organizmy w sieci troficznej są ze sobą ściśle powiązane jak naczynia połączone, usunięcie jednego gatunku potrafi wywołać efekt domina – **kaskadę ekologiczną (troficzną)**. Szczególnie silne skutki powoduje zniknięcie **gatunku kluczowego**, od którego zależy równowaga wielu innych populacji.

Zobacz najpierw, jak taka kaskada przebiega poziom po poziomie.

```scene
model: biologia/siec-pokarmowa
title: Kaskada ekologiczna
caption: 'Przycisk w scenie usuwa albo przywraca gatunek kluczowy. Słupki to liczebność (umowna), biała kreska – stan z gatunkiem kluczowym. Zmiany idą poziom po poziomie, jak domino. W przyrodzie trwają lata, a nie sekundy.'
height: 470
start: steps
params: { widok: kaskada, ekosystem: yellowstone, kluczowy: false }
steps:
  - title: Yellowstone bez wilków
    text: 'Przez prawie 70 lat w parku nie było wilków. Jelenie wapiti bez obaw pasły się nad rzekami i zgryzały młode wierzby i osiki. Bobrów i ptaków śpiewających prawie nie było.'
    state: { ekosystem: yellowstone, kluczowy: false }
  - title: Powrót wilków
    text: 'W 1995 roku do parku wróciły wilki. Patrz, jak zmiana schodzi w dół sieci: mniej jeleni nad rzekami, więcej wierzb, a w zaroślach wracają bobry i ptaki.'
    state: { ekosystem: yellowstone, kluczowy: true }
  - title: Nie tylko liczba
    text: 'Jeleni ubyło, ale ważne było też to, że zaczęły się częściej przemieszczać i **unikać dolin rzek**. Dlatego nadrzeczne wierzby mogły odrosnąć.'
    focus: roslinozerca
    state: { ekosystem: yellowstone, kluczowy: true }
  - title: Las wodorostów z wydrami
    text: 'U wybrzeży Pacyfiku wydry morskie polują na jeżowce. Jeżowców jest mało, więc listownice (duże brunatnice) tworzą podwodny las – dom ryb, krabów i ślimaków.'
    state: { ekosystem: kelp, kluczowy: true }
  - title: Wydry znikają
    text: 'Bez wydr jeżowce mnożą się masowo, zjadają wodorosty do gołej skały, a ryby i bezkręgowce tracą schronienie.'
    state: { ekosystem: kelp, kluczowy: false }
  - title: Twoja kolej
    text: 'Usuwaj i przywracaj gatunek kluczowy w obu ekosystemach. Zauważ, że poziomy zmieniają się **na przemian**: drapieżnik w dół, roślinożerca w górę, producent w dół.'
    state: { ekosystem: kelp, kluczowy: true }
parts:
  - id: drapieznik
    name: Gatunek kluczowy (drapieżnik)
    text: 'Wydry morskie albo wilki. Jest ich niewiele, ale ich obecność decyduje o wyglądzie całego ekosystemu.'
  - id: roslinozerca
    name: Roślinożercy
    text: Jeżowce albo jelenie wapiti. Bez drapieżnika ich liczba rośnie.
  - id: producent
    name: Producenci
    text: Listownice (brunatnice) albo nadrzeczne wierzby i osiki. Zgryzane przez zbyt wielu roślinożerców – znikają.
  - id: zalezne
    name: Gatunki zależne od producentów
    text: Ryby, kraby i ślimaki żyją w lesie wodorostów; bobry jedzą wierzby i budują z nich tamy, ptaki zakładają w zaroślach gniazda.
  - id: strzalki
    name: Kto kogo zjada
    text: Strzałka biegnie od pokarmu do zjadającego. Przerywana linia na dole to zależność od schronienia i budulca, nie od pokarmu.
controls:
  - id: ekosystem
    label: Ekosystem
    type: choice
    value: yellowstone
    options:
      - { value: kelp, label: las wodorostów }
      - { value: yellowstone, label: Yellowstone }
  - { id: kluczowy, label: Gatunek kluczowy obecny, type: toggle, value: false }
```

Jednym z najsłynniejszych dowodów w historii ekologii była sprawa wilków w amerykańskim Parku Narodowym Yellowstone. Prześledź tę historię na osi czasu!

```timeline
title: 'Wilki w Yellowstone: jak drapieżnik zmienił bieg rzek'
events:
  - year: 1926
    label: 'Wytępienie ostatnich wilków'
    text: 'Ludzie zlikwidowali wszystkie wilki w parku, sądząc, że w ten sposób ochronią jelenie wapiti i inne roślinożerne zwierzęta.'
  - year: 1960
    label: 'Plaga jeleni i puste brzegi rzek'
    text: 'Bez głównego drapieżnika populacja jeleni gwałtownie wzrosła. Jelenie bez przeszkód wyjadały młode wierzby i osiki nad rzekami. Zniknęły drzewa, a wraz z nimi budujące tamy bobry oraz ptaki gniazdujące w krzewach. Pozbawione korzeni brzegi zaczęły osuwać się do wody.'
  - year: 1995
    label: 'Powrót 14 wilków'
    text: 'Biolodzy sprowadzili do parku wilki z Kanady, aby przywrócić naturalne zależności w sieci troficznej.'
  - year: 2003
    label: 'Odradzanie się lasów nadrzecznych'
    text: 'Wilki ograniczyły liczbę jeleni i zmusiły je do częstszego przemieszczania się. Nad rzekami błyskawicznie odrosły młode wierzby i topole, wróciły ptaki śpiewające oraz bobry.'
  - year: 2010
    label: 'Stabilne rzeki i większa różnorodność'
    text: 'Korzenie drzew i tamy bobrów umocniły brzegi i zwolniły nurt wody. Powstały rozlewiska pełne ryb, płazów i wydr. Przywrócenie jednego drapieżnika odbudowało cały ekosystem!'
```

Podobne kaskady można przewidzieć w wielu innych ekosystemach:

- **Wydry morskie w oceanie**: u wybrzeży Pacyfiku wydry polują na roślinożerne **jeżowce**. Gdy w wyniku polowań zniknęły wydry, jeżowce rozmnożyły się masowo i wyjadły całe podwodne lasy wodorostów (listownic). Bez tych „lasów” schronienie straciły dziesiątki gatunków ryb i bezkręgowców.
- **Pszczoły i dzikie zapylacze**: choć nie są drapieżnikami szczytowymi, podtrzymują rozmnażanie ogromnej części roślin okrytonasiennych (w tym drzew owocowych, rzepaku, koniczyny i warzyw). Ich eliminacja uderza najpierw w produkcję nasion i owoców, potem w roślinożerne ptaki i ssaki, a także bezpośrednio w plony żywności dla człowieka.
- **Fitoplankton w oceanie**: jako główny producent mórz stanowi fundament całej morskiej sieci troficznej i wytwarza znaczną część tlenu w ziemskiej atmosferze. Jego zanik oznaczałby załamanie populacji zooplanktonu, ryb, ssaków morskich i światowego rybołówstwa.

```callout
kind: zapamietaj
title: 'Jak przewidywać skutki eliminacji gatunku?'
text: 'Zawsze sprawdź **dwa kierunki** w sieci troficznej: 1) **W dół sieci (ofiary/pokarm)** – gdy znika drapieżnik lub roślinożerca, jego ofiary chwilowo się mnożą, co może doprowadzić do zjedzenia ich własnego pokarmu. 2) **W górę sieci (zjadający)** – gdy znika pokarm albo zapylacz, konsumenci wyższych rzędów głodują, muszą zmienić dietę lub wyemigrować.'
```

## Projektujemy sieć i przewidujemy skutki

```reveal
title: 'Zadanie projektowe: fragment sieci troficznej lasu z człowiekiem'
prompt: 'Masz 9 elementów leśnego ekosystemu: **dąb (liście i żołędzie), krzew borówki, gąsienica, sikorka, nornik, sarna, lis, człowiek, bakterie i grzyby glebowe**. Zaprojektuj fragment sieci troficznej (wypisz co najmniej 5 łańcuchów pokarmowych połączonych strzałkami) i wskaż dwa różne poziomy troficzne, na których pojawia się człowiek.'
hint: 'Pamiętaj o kierunku strzałek (`zjadany → zjadający`). Sprawdź, które organizmy zjadają więcej niż jeden rodzaj pokarmu (np. lis je norniki, ale także jagody; człowiek zbiera borówki, a także może jeść dziczyznę). Pamiętaj o roli bakterii i grzybów!'
answer: 'Przykładowe połączenia w sieci: 1) `dąb → nornik → lis`, 2) `dąb → gąsienica → sikorka → lis`, 3) `dąb → sarna → człowiek`, 4) `krzew borówki → lis`, 5) `krzew borówki → człowiek`. Ze **wszystkich** wymienionych organizmów po śmierci materia trafia do **bakterii i grzybów glebowych (destruentów)**, które zwracają sole mineralne dębowi i borówce. **Człowiek** występuje tu jako **konsument I rzędu** (gdy je jagody borówki) oraz **konsument II rzędu** (gdy spożywa mięso roślinożernej sarny).'
```

```reveal
title: 'Zadanie analityczne: co się stanie w stawie bez żab?'
prompt: 'W niewielkim stawie działa fragment sieci: `glony → kijanki i drobne bezkręgowce → żaby → zaskroniec i bocian`, a także `owady (np. komary) → żaby`. Przewidź, jak w pierwszym etapie wpłynie na ten ekosystem nagłe wyginięcie wszystkich żab (np. wskutek skażenia płytkiej wody).'
hint: 'Sprawdź osobno los organizmów zjadanych przez żaby (owadów) oraz los drapieżników polujących na żaby (zaskrońca i bociana).'
answer: '1) **Wpływ na ofiary żab:** gwałtownie wzrośnie liczebność owadów (w tym komarów), ponieważ zniknie jeden z ich głównych drapieżników. 2) **Wpływ na drapieżniki wyższego rzędu:** zaskrońce i bociany stracą ważne źródło pokarmu – ich liczebność nad tym stawem spadnie, a część ptaków odleci na inne żerowiska lub zacznie silniej polować na inne zwierzęta (np. ryby i gryzonie), co dodatkowo zachwieje równowagą całego stawu.'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę o obiegu materii, energii i sieciach troficznych'
questions:
  - question: 'Który zapis **poprawnie** przedstawia kierunek przepływu materii i energii w łańcuchu pokarmowym lasu?'
    options:
      - { text: 'leszczyna → wiewiórka → kuna', correct: true }
      - { text: 'kuna → wiewiórka → leszczyna', feedback: 'Strzałki są odwrócone! W łańcuchu strzałka biegnie od organizmu zjadanego do zjadającego.' }
      - { text: 'wiewiórka → leszczyna → kuna', feedback: 'Łańcuch pokarmowy zaczyna się od producenta (rośliny), a nie od roślinożercy.' }
    explanation: 'Strzałka `→` oznacza „jest zjadany przez” – pokazuje kierunek przepływu materii i energii od producenta do kolejnych konsumentów.'
  - question: 'Jaka jest najważniejsza różnica między **obiegiem materii** a **przepływem energii** w ekosystemie?'
    options:
      - { text: 'Materia krąży w obiegu zamkniętym, natomiast energia przepływa jednokierunkowo i stale ucieka jako ciepło.', correct: true }
      - { text: 'Energia krąży w kółko bez strat, a materia ciągle znika z Ziemi.', feedback: 'Jest dokładnie odwrotnie – materia wraca dzięki destruentom, a energia rozprasza się jako ciepło.' }
      - { text: 'Oba procesy przebiegają bez udziału producentów.', feedback: 'Producenci są niezbędni – wprowadzają energię słoneczną i wbudowują pierwiastki mineralne w związki organiczne.' }
    explanation: 'Atomy są wielokrotnie odzyskiwane przez destruentów, ale energię musi stale dostarczać Słońce.'
  - question: 'Producenci na łące zgromadzili $20\,000\ \text{kJ}$ energii. Według reguły 10% ile energii trafi średnio do **konsumentów II rzędu**?'
    options:
      - { text: 'ok. $200\ \text{kJ}$', correct: true }
      - { text: 'ok. $2\,000\ \text{kJ}$', feedback: 'To ilość energii u konsumentów I rzędu ($10\%$ z $20\,000\ \text{kJ}$). Trzeba przejść jeszcze jeden szczebel wyżej!' }
      - { text: 'ok. $20\ \text{kJ}$', feedback: 'To już poziom konsumentów III rzędu.' }
      - { text: 'ok. $18\,000\ \text{kJ}$', feedback: 'Aż $90\%$ energii ulega rozproszeniu jako ciepło, a dalej przechodzi tylko ok. $10\%$.' }
    explanation: 'Producenci: $20\,000\ \text{kJ}$ → konsumenci I rzędu: $2\,000\ \text{kJ}$ → konsumenci II rzędu: $200\ \text{kJ}$.'
  - question: 'Co stałoby się z lasem, gdyby zniknęli z niego wszyscy **destruenci** (bakterie i grzyby rozkładające martwe szczątki)?'
    options:
      - { text: 'Martwa materia gromadziłaby się w ściółce, a roślinom szybko zabrakłoby soli mineralnych do wzrostu.', correct: true }
      - { text: 'Rośliny rosłyby szybciej, bo nikt nie rozkładałby opadłych liści.', feedback: 'Rośliny nie potrafią pobierać całych liści – potrzebują prostych soli mineralnych uwalnianych przez destruentów.' }
      - { text: 'Nic by się nie zmieniło, bo wystarczy energia słoneczna.', feedback: 'Bez obiegu pierwiastków samo światło nie wystarczy do budowy tkanek roślin.' }
    explanation: 'Destruenci zamykają obieg materii, przywracając pierwiastki ze szczątków do gleby i powietrza.'
  - question: 'W ekosystemie oceanu fitoplankton zjadany jest przez kryl, kryl przez śledzie, a śledzie przez dorsze. Jeśli człowiek zjada **dorsza**, na którym poziomie troficznym się znajduje?'
    options:
      - { text: 'jest konsumentem IV rzędu', correct: true }
      - { text: 'jest konsumentem I rzędu', feedback: 'Konsumentem I rzędu jest tu roślinożerny kryl, który zjada fitoplankton.' }
      - { text: 'jest producentem', feedback: 'Człowiek jest organizmem cudzożywnym – nigdy nie jest producentem.' }
      - { text: 'jest konsumentem II rzędu', feedback: 'Konsumentem II rzędu jest śledź (zjada kryl), a III rzędu – dorsz (zjada śledzie).' }
    explanation: 'Fitoplankton (producent) → kryl (konsument I) → śledź (konsument II) → dorsz (konsument III) → człowiek (konsument IV rzędu).'
```

## Podsumowanie

- **Producenci** (rośliny, glony, fitoplankton) wytwarzają materię organiczną w fotosyntezie; **konsumenci** (I, II, III i IV rzędu) pobierają gotowy pokarm; **destruenci** (bakterie i grzyby) rozkładają martwe szczątki z powrotem na związki nieorganiczne.
- **Obieg materii** jest zamknięty (te same atomy krążą w kółko), natomiast **przepływ energii** jest jednokierunkowy – z poziomu na poziom przechodzi tylko **ok. 10% energii**, a reszta ucieka jako ciepło.
- W łańcuchach i **sieciach troficznych** strzałka (`→`) zawsze wskazuje kierunek przepływu materii i energii (od zjadanego do zjadającego).
- **Człowiek** jest częścią sieci troficznych zarówno lądowych, jak i wodnych – jako wszystkożerca może zajmować różne poziomy (od konsumenta I aż po IV rząd).
- Eliminacja jednego **gatunku kluczowego** (np. wilków w Yellowstone, wydr morskich, pszczół czy fitoplanktonu) uruchamia **kaskadę ekologiczną**, która potrafi przekształcić cały ekosystem.
