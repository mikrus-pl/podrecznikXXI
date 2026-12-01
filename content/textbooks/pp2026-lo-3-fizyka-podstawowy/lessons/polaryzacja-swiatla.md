---
title: "Polaryzacja światła: jak działają okulary przeciwsłoneczne i ekrany LCD?"
requirements: ["IX.6", "IX.9.a"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym różni się światło niespolaryzowane od światła spolaryzowanego liniowo,
  - uzasadnisz, dlaczego zjawisko polaryzacji dowodzi poprzecznej natury fal świetlnych,
  - opiszesz mechanizm działania filtru polaryzacyjnego na poziomie cząsteczek polimeru oraz skutek skrzyżowania dwóch polaryzatorów pod kątem 90°,
  - wyjaśnisz działanie okularów polaryzacyjnych, ekranów LCD, kinowych okularów 3D i metody wykrywania naprężeń w tworzywach.
keywords: [polaryzacja światła, fala poprzeczna, światło niespolaryzowane, polaryzator, analizator, polaryzacja przez odbicie, ekran LCD, ciekłe kryształy]
---

## Dlaczego ekran telefonu potrafi zgasnąć w okularach przeciwsłonecznych?

Wyobraź sobie słoneczny dzień po letniej burzy. Jedziesz samochodem lub idziesz wzdłuż mokrej ulicy, a od mokrego asfaltu bije oślepiający, biały blask. Zakładasz okulary przeciwsłoneczne z filtrem polaryzacyjnym i nagle dzieje się coś dziwnego: rażący odblask na jezdni znika niemal całkowicie, chociaż reszta krajobrazu nadal pozostaje wyraźna. Chwilę później zerkasz na ekran smartfona lub monitor LCD i przechylasz głowę w bok. Ekran ciemnieje, a po obróceniu o kąt $90^\circ$ potrafi stać się niemal zupełnie czarny.

Zwykłe przyciemniane szkła osłabiają całe światło tak samo w każdej pozycji głowy. Okulary polaryzacyjne robią coś zupełnie innego – działają jak wybredny bramkarz, który nie patrzy na barwę ani jasność fali, lecz na **kierunek jej drgań**. Aby zrozumieć, jak to możliwe, zacznijmy od najprostszego modelu, który można zobaczyć gołym okiem: od napiętego sznura i płotu.

## Fala na sznurze i płot ze szczeliną

Wyobraź sobie długi sznur przywiązany jednym końcem do drzewa, a pośrodku przechodzący przez wąską, pionową szparę między dwiema sztachetami płotu.

- Gdy machasz wolnym końcem sznura **w górę i w dół**, wzdłuż sznura biegnie fala o pionowych drganiach. Taka fala bez trudu prześlizguje się przez pionową szczelinę i biegnie dalej aż do drzewa.
- Gdy zaczniesz machać sznurem **w lewo i w prawo**, poziome drgania uderzają w krawędzie desek. Płot zatrzymuje ruch i po drugiej stronie sznur leży niemal nieruchomo.

```text
  Machanie GORA-DOL (fala pionowa):       Machanie LEWO-PRAWO (fala pozioma):
          | |                                     | |
   /\/\/\/| |/\/\/\  -> PRZECHODZI         ~~~~~~~| |--------  -> ZABLOKOWANA
          | |                                     | |
     pionowa szczelina                       pionowa szczelina
```

Teraz zadaj sobie kluczowe pytanie: **a co by się stało, gdyby przez tę samą szczelinę w płocie pobiegła fala podłużna?** Wyobraź sobie długą sprężynę przeciągniętą przez szparę, którą popychasz i ciągniesz *wzdłuż* niej (dokładnie tak rozchodzi się dźwięk w powietrzu – cząsteczki drgają w przód i w tył wzdłuż kierunku biegu fali). Zagęszczenia i rozrzedzenia biegną wzdłuż sznura, nie wychylając go ani w górę, ani na boki. Czy obracanie płotu z pionowej szczeliny na poziomą cokolwiek wtedy zmieni? Nie! Fala podłużna przejdzie równie łatwo w każdym ustawieniu.

To prowadzi do jednego z najważniejszych wniosków w historii optyki:

- **Fala podłużna** (*longitudinal wave*, np. dźwięk w powietrzu) **nie może ulegać polaryzacji**, ponieważ jej drgania odbywają się tylko wzdłuż jednego kierunku – kierunku biegu fali.
- **Fala poprzeczna** (*transverse wave*) drga w płaszczyźnie prostopadłej do kierunku rozchodzenia się, więc w tej płaszczyźnie ma nieskończenie wiele możliwych kierunków drgań (pionowy, poziomy, ukośne). Możemy wybrać z nich jeden!

Skoro światło ulega polaryzacji, stanowi to niezbity dowód doświadczalny na to, że **światło jest falą poprzeczną**.

## Co drga w świetle i dlaczego światło Słońca jest chaotyczne?

W fali na sznurze drgają włókna sznura. A co drga w świetle, skoro biegnie ono przez kosmiczną próżnię? Jak już wiesz z podstaw fal elektromagnetycznych, drgają dwa prostopadłe do siebie pola: **pole elektryczne** $\vec{E}$ oraz **pole magnetyczne** $\vec{B}$, przy czym oba są prostopadłe do kierunku rozchodzenia się promienia.

Przypomnij sobie w obrazie falę elektromagnetyczną wysyłaną przez antenę.

```scene
model: fizyka/fala-elektromagnetyczna
title: 'Co drga w fali elektromagnetycznej?'
caption: 'Żółte strzałki to pole elektryczne, fioletowe – magnetyczne. Długości strzałek obu pól są w umownej, wspólnej skali.'
height: 460
controls:
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Źródło drga w jednym kierunku
    text: 'Elektrony w pręcie anteny drgają tylko w górę i w dół. To ich ruch wyznacza kierunek drgań pola, które od anteny odjeżdża.'
    camera: [-2.3, 0.7, 5.3]
    target: [-3.5, -0.3, 0]
    state: { pokazE: false, pokazB: false, nadajnik: true, czestotliwosc: 0.8, zwolnij: false }
  - title: 'Pole E drga w poprzek biegu fali'
    text: 'Pole elektryczne $\vec{E}$ (żółte) drga pionowo, a fala biegnie poziomo. Drgania są **prostopadłe** do kierunku biegu – to fala poprzeczna, jak fala na sznurze.'
    focus: pole-e
    state: { pokazE: true, pokazB: false, zwolnij: true }
  - title: 'Pole B – prostopadle do obu'
    text: 'Pole magnetyczne $\vec{B}$ (fioletowe) drga poziomo, prostopadle i do $\vec{E}$, i do kierunku biegu. Oba pola rosną i maleją w tym samym rytmie.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: true, zwolnij: true }
  - title: Ta fala jest spolaryzowana
    text: 'W tej fali pole $\vec{E}$ drga wciąż wzdłuż jednej prostej – pionowej. Taką falę nazywamy spolaryzowaną liniowo. Światło żarówki to mieszanina ogromnej liczby takich fal, z których każda ma inny, przypadkowy kierunek drgań $\vec{E}$.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: false, zwolnij: false }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: 'Pręt, w którym elektrony drgają w górę i w dół. Kierunek ich drgań wyznacza kierunek pola $\vec{E}$ w fali.'
  - id: pole-e
    name: 'Pole elektryczne E'
    text: 'Drga prostopadle do kierunku biegu fali. To jego kierunek nazywamy kierunkiem polaryzacji.'
  - id: pole-b
    name: 'Pole magnetyczne B'
    text: 'Drga prostopadle do pola $\vec{E}$ i do kierunku biegu fali.'
  - id: kierunek
    name: Kierunek biegu fali
    text: 'Fala oddala się od anteny. Oba pola są do tego kierunku prostopadłe.'
```

W optyce kierunek polaryzacji definiujemy za pomocą wektora **pola elektrycznego $\vec{E}$**. Dlaczego właśnie $\vec{E}$, a nie $\vec{B}$? Ponieważ to pole elektryczne wywiera na elektrony w materii (w filtrze, w szkle czy w siatkówce oka) wielokrotnie większą siłę niż składowa magnetyczna fali świetlnej.

Skąd więc bierze się różnica między światłem zwykłej żarówki a światłem z ekranu LCD? **Zejdźmy na poziom atomów.** W żarniku żarówki, w płomieniu świecy albo na powierzchni Słońca świecą biliony atomów jednocześnie. Każdy atom wysyła swój krótki impuls świetlny zupełnie niezależnie od sąsiadów, więc wektor $\vec{E}$ każdej takiej elementarnej fali drga w losowym kierunku (zawsze jednak prostopadłym do biegu promienia). Gdy wszystkie te fale dotrą do oka naraz, drgania pola elektrycznego występują równie intensywnie we wszystkich kierunkach w poprzek promienia. Takie światło nazywamy **niespolaryzowanym** (*unpolarized light*).

```callout
kind: definicja
title: Polaryzacja światła (polarization of light)
text: '**Polaryzacja światła** to uporządkowanie kierunków drgań wektora pola elektrycznego $\vec{E}$ fali elektromagnetycznej. W **świetle niespolaryzowanym** drgania pola $\vec{E}$ odbywają się chaotycznie we wszystkich kierunkach prostopadłych do kierunku biegu fali. W **świetle spolaryzowanym liniowo** (*linearly polarized light*) wektor $\vec{E}$ drga wyłącznie wzdłuż jednej, ściśle określonej prostej (w jednej płaszczyźnie zwanej **płaszczyzną polaryzacji**).'
```

Zanim zajrzymy do wnętrza filtru polaryzacyjnego, uporządkujmy polskie i angielskie nazwy pojęć oraz pochodzenie symboli używanych w tym temacie:

| Pojęcie po polsku | Odpowiednik angielski | Symbol i jego źródło |
|---|---|---|
| pole elektryczne | *electric field* | $\vec{E}$ (ang. *Electric*) |
| pole magnetyczne (indukcja) | *magnetic field / flux density* | $\vec{B}$ (tradycyjne oznaczenie z prac Maxwella) |
| fala poprzeczna | *transverse wave* | drgania $\perp$ do biegu fali |
| fala podłużna | *longitudinal wave* | drgania $\parallel$ do biegu fali |
| światło niespolaryzowane | *unpolarized light* | brak wyróżnionego kierunku drgań $\vec{E}$ |
| polaryzator | *polarizer* | filtr z wyróżnioną osią transmisji (*transmission axis*) |
| analizator | *analyzer* | drugi filtr badający polaryzację fali |
| natężenie światła | *light intensity* | $I$ (ang. *Intensity*, jednostka $\text{W/m}^2$) |
| kąt między osiami transmisji | *angle between transmission axes* | $\alpha$ lub $\theta$ (litery greckie) |

## Jak działa filtr polaryzacyjny? Co dzieje się w środku folii?

Po przykładzie z płotem nasuwa się kuszące przypuszczenie: „pewnie filtr polaryzacyjny ma mikroskopijne pionowe szczeliny, przez które przeciskają się pionowe fale”. Rzeczywistość na poziomie cząsteczek okazuje się znacznie bardziej pomysłowa – i działa niemal odwrotnie niż płot!

Najpopularniejszy filtr polaryzacyjny (folia typu Polaroid, wynaleziona przez Edwina Landa) powstaje z przezroczystej folii polimerowej, którą w fabryce **rozciąga się w jednym kierunku** i nasącza związkami jodu. Co dzieje się w strukturze tworzywa?

1. Rozciąganie ustawia długie łańcuchy cząsteczek polimeru równolegle do siebie – niczym równo ułożone nitki surowego makaronu.
2. Cząsteczki jodu przyłączają się wzdłuż tych łańcuchów i dostarczają elektronów, które mogą swobodnie przesuwać się **wzdłuż nitek**, jak w miniaturowych przewodach elektrycznych. Natomiast przeskok elektronu z jednej nitki na sąsiednią jest prawie niemożliwy.
3. Gdy na folię pada fala świetlna o polu elektrycznym $\vec{E}$ **równoległym do łańcuchów**, to pole wprawia elektrony w gwałtowne drgania wzdłuż łańcuchów. Energia fali zamienia się w energię ruchu elektronów, a dalej w ciepło – ta składowa światła zostaje **pochłonięta**.
4. Gdy pole elektryczne $\vec{E}$ drga **prostopadle do łańcuchów**, elektrony nie mają dokąd uciekać na boki. Fala nie traci energii na ich rozpędzanie i przechodzi przez folię niemal bez przeszkód!

```callout
kind: uwaga
title: Oś transmisji jest prostopadła do łańcuchów cząsteczek
text: 'Kierunek drgań pola $\vec{E}$, który filtr przepuszcza, nazywamy **osią transmisji** (*transmission axis*). W folii polimerowej z jodem oś transmisji jest **prostopadła** do ułożenia długich łańcuchów cząsteczek. W analogii z płotem kierunek szczeliny odpowiada więc osi transmisji filtru, a nie ułożeniu samych łańcuchów!'
```

A co dzieje się z falą niespolaryzowaną, w której fale drgają pod najróżniejszymi kątami ukośnymi? Każdy ukośny wektor pola elektrycznego $\vec{E}$ można rozłożyć na dwie prostopadłe składowe: równoległą do osi transmisji (ta przechodzi) oraz prostopadłą do niej (ta zostaje pochłonięta). Po uśrednieniu po wszystkich możliwych kątach (matematycznie średnia wartość $\cos^2\alpha$ po pełnym okręgu wynosi dokładnie $\frac{1}{2}$) okazuje się, że idealny polaryzator przepuszcza dokładnie **połowę ($50\%$)** natężenia światła niespolaryzowanego – i całe światło za nim jest już idealnie spolaryzowane liniowo.

## Dwa filtry: od jasności do całkowitej czerni

Jak przekonać się na własne oczy, że światło za pierwszym filtrem naprawdę ma już tylko jeden kierunek drgań? Potrzebny jest drugi filtr polaryzacyjny, pełniący rolę **analizatora** (*analyzer*). Prześledź tę klasyczną demonstrację krok po kroku.

```scene
model: fizyka/polaryzacja-i-interferencja
title: 'Światło za jednym, dwoma i trzema filtrami'
caption: 'Wiązka biegnie od lampy w prawo. Kółka nad wiązką pokazują kierunki drgań pola $\vec{E}$ widziane wzdłuż wiązki, zielona kreska na filtrze to jego oś transmisji. Procenty odnoszą się do światła lampy. Filtry są idealne.'
height: 480
markers: false
params: { tryb: polaryzacja }
controls:
  - { id: kat, label: 'Kąt analizatora α', type: slider, min: 0, max: 180, step: 5, value: 0, unit: '°' }
  - { id: trzeci, label: Filtr środkowy, type: toggle, value: false }
  - { id: kat-srodkowy, label: 'Kąt filtru środkowego β', type: slider, min: 0, max: 180, step: 5, value: 45, unit: '°' }
steps:
  - title: Pierwszy filtr porządkuje drgania
    text: 'Światło lampy drga we wszystkich kierunkach w poprzek wiązki. Polaryzator o pionowej osi przepuszcza z każdej fali tylko składową pionową. Za nim zostaje połowa natężenia ($I_1 = \frac{1}{2} I_{\text{pad}}$) i jeden kierunek drgań.'
    focus: polaryzator
    state: { kat: 0, trzeci: false }
  - title: 'Osie równoległe: α = 0°'
    text: 'Oś analizatora też jest pionowa. Pionowe drgania trafiają dokładnie w dozwolony kierunek, więc przechodzi całe $I_1$ – na ekran dociera $50\%$ światła lampy.'
    state: { kat: 0, trzeci: false }
  - title: 'Obrót o 45°'
    text: 'Przez analizator przechodzi tylko rzut drgań na jego oś: amplituda maleje do $E \cos\alpha$, a natężenie – jak kwadrat amplitudy – do $I_1 \cos^2\alpha$. Dla $45^\circ$ to połowa $I_1$. Zauważ, że światło za analizatorem drga już wzdłuż **jego** osi.'
    state: { kat: 45, trzeci: false }
  - title: 'Filtry skrzyżowane: α = 90°'
    text: 'Pionowe drgania nie mają żadnej składowej wzdłuż poziomej osi analizatora ($\cos 90^\circ = 0$). Ekran jest ciemny, choć każdy z filtrów osobno jest przezroczysty.'
    state: { kat: 90, trzeci: false }
  - title: Trzeci filtr równolegle do pierwszego
    text: 'Między skrzyżowane filtry wsuwamy trzeci. Gdy jego oś jest pionowa ($\beta = 0^\circ$), niczego nie zmienia: światło za nim nadal drga pionowo i analizator je zatrzymuje.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 0 }
  - title: 'Trzeci filtr pod kątem 45°'
    text: 'Teraz filtr środkowy przepuszcza rzut pionowych drgań na swoją skośną oś: $I_2 = I_1 \cos^2 45^\circ = \frac{1}{2} I_1$, a światło za nim drga **skośnie**. Skośne drgania mają już składową poziomą, więc analizator przepuszcza $I_3 = I_2 \cos^2 45^\circ = \frac{1}{4} I_1$. Filtr nie dodał światła – zmienił kierunek drgań.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 45 }
  - title: Twoja kolej
    text: 'Zostaw filtry skrzyżowane i obracaj filtr środkowy. Przy jakim kącie $\beta$ na ekran dociera najwięcej światła? Przy jakich kątach ekran znów jest ciemny? Odczytaj to z wykresu.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 20 }
parts:
  - id: lampa
    name: Lampa
    text: 'Źródło światła niespolaryzowanego: pole $\vec{E}$ drga w przypadkowych kierunkach prostopadłych do wiązki.'
  - id: polaryzator
    name: Polaryzator
    text: 'Pierwszy filtr o pionowej osi transmisji. Przepuszcza połowę natężenia światła niespolaryzowanego.'
  - id: filtr-srodkowy
    name: Filtr środkowy
    text: 'Trzeci filtr wsuwany między dwa pozostałe. Przepuszcza rzut drgań na swoją oś i nadaje światłu nowy kierunek polaryzacji.'
  - id: analizator
    name: Analizator
    text: 'Ostatni filtr. Przepuszcza natężenie $I \cos^2$ kąta między swoją osią a kierunkiem drgań padającego światła.'
  - id: ekran
    name: Ekran
    text: 'Jego jasność pokazuje, ile światła przeszło przez wszystkie filtry.'
  - id: malus
    name: Wykres natężenia
    text: 'Natężenie na ekranie w zależności od kąta, który zmieniasz. Dla dwóch filtrów to krzywa $\cos^2\alpha$.'
```

```steps
title: 'Co dzieje się ze światłem za dwoma polaryzatorami?'
steps:
  - title: 'Krok 1: Światło przechodzi przez pierwszy filtr (polaryzator)'
    text: 'Światło niespolaryzowane z lampy pada na pierwszy filtr o pionowej osi transmisji. Filtr zatrzymuje składowe poziome, więc za nim biegnie już wyłącznie światło spolaryzowane pionowo o połowie pierwotnej jasności ($I_1 = \frac{1}{2} I_{\text{pad}}$).'
  - title: 'Krok 2: Drugi filtr (analizator) ustawiony równolegle ($\alpha = 0^\circ$)'
    text: 'Dokładasz drugi filtr tak, aby jego oś transmisji również była pionowa. Pionowo drgające pole $\vec{E}$ trafia dokładnie w dozwolony kierunek – obraz pozostaje jasny (pomijając niewielkie straty w samej folii).'
  - title: 'Krok 3: Powolny obrót analizatora ($0^\circ < \alpha < 90^\circ$)'
    text: 'Zaczynasz obracać drugi filtr. Przez analizator przechodzi już tylko rzut wektora $\vec{E}$ na jego nową oś transmisji. Natężenie światła maleje zgodnie z **prawem Malusa**: $I = I_1 \cos^2 \alpha$. Przy kącie $\alpha = 45^\circ$ przechodzi połowa światła ($\cos^2 45^\circ = \frac{1}{2}$).'
  - title: 'Krok 4: Polaryzatory skrzyżowane ($\alpha = 90^\circ$)'
    text: 'Gdy oś transmisji analizatora jest pozioma (prostopadła do osi pierwszego filtru), pionowe drgania pola $\vec{E}$ mają zerową składową wzdłuż nowej osi ($\cos 90^\circ = 0$). Dwa przezroczyste filtry złożone razem stają się niemal **całkowicie czarne**!'
done: 'Rozumiem działanie polaryzatorów skrzyżowanych!'
```

```derivation
title: 'Zagadka trzech polaryzatorów: jak dołożenie filtru rozjaśnia czerń?'
intro: 'Ustaw dwa polaryzatory skrzyżowane pod kątem $90^\circ$ (pionowy i poziomy) – nie przechodzi przez nie żadne światło. Teraz wsuń **pomiędzy** nie trzeci polaryzator ustawiony skośnie pod kątem $45^\circ$. Zamiast zrobić się jeszcze ciemniej, układ nagle staje się **półprzezroczysty**! Sprawdźmy za pomocą prawa Malusa, jaką część natężenia $I_1$ (zza pierwszego, pionowego filtru) przepuści cały układ.'
task: 'I = I_1 \cos^2 \alpha'
idea: 'Filtr przepuszcza tylko tę część drgań pola $\vec{E}$, która leży wzdłuż jego osi – rzut drgań na oś, tak jak cień kija na ziemi jest tym krótszy, im bardziej kij odchylimy od poziomu. Amplituda maleje do $E \cos\alpha$, a natężenie, które zależy od kwadratu amplitudy, do $I_1 \cos^2\alpha$ (prawo Malusa). Stosujemy to prawo dwa razy: na filtrze środkowym i na ostatnim.'
steps:
  - eq: 'I_2 = I_1 \cos^2 45^\circ'
    op: 'Podstawiamy $\cos^2 45^\circ = \frac{1}{2}$'
    why: 'Światło za pierwszym filtrem drga pionowo, a oś filtru środkowego jest odchylona o $45^\circ$. Ponieważ $\cos 45^\circ = \frac{\sqrt{2}}{2}$, to $\cos^2 45^\circ = \frac{2}{4} = \frac{1}{2}$ – przechodzi połowa natężenia.'
  - eq: 'I_2 = \frac{1}{2} I_1'
    op: 'Stosujemy prawo Malusa dla ostatniego, poziomego filtru'
    why: 'Za filtrem środkowym światło drga już skośnie – wzdłuż jego osi, pod kątem $45^\circ$. Między tym kierunkiem a poziomą osią ostatniego filtru kąt znów wynosi $45^\circ$ (a nie $90^\circ$!), więc drgania mają składową poziomą i część światła przechodzi.'
  - eq: 'I_3 = I_2 \cos^2 45^\circ'
    op: 'Podstawiamy $I_2 = \frac{1}{2} I_1$ i $\cos^2 45^\circ = \frac{1}{2}$'
  - eq: 'I_3 = \frac{1}{2} I_1 \cdot \frac{1}{2}'
    op: 'Mnożymy ułamki: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$'
final: 'I_3 = \frac{1}{4} I_1'
result: 'Przez układ trzech polaryzatorów przechodzi **jedna czwarta ($25\%$)** natężenia światła zza pierwszego filtru. Środkowy filtr nie „tworzy” światła, lecz zmienia kierunek drgań – i dzięki temu ostatni filtr ma co przepuścić.'
```

## Okulary, ekrany LCD, kino 3D i ukryte naprężenia

Zjawisko polaryzacji nie jest wyłącznie szkolną ciekawostką. Każdego dnia spotykasz urządzenia zaprojektowane specjalnie tak, by kontrolować kierunek drgań pola elektrycznego.

### 1. Okulary polaryzacyjne i odblaski od wody lub mokrej jezdni

Gdy światło słoneczne (niespolaryzowane) odbija się pod ukośnym kątem od gładkiej, niemetalicznej powierzchni – takiej jak tafla jeziora, mokry asfalt, szyba samochodu albo warstwa śniegu – następuje **polaryzacja przez odbicie** (*polarization by reflection*). Fala odbita jest wtedy bardzo silnie spolaryzowana **poziomo**, czyli równolegle do powierzchni drogi czy wody.

Dlaczego tak się dzieje? Kiedy światło pada na powierzchnię wody, wprawia elektrony przy powierzchni w drgania, a te drgające elektrony wysyłają falę odbitą. Przy pewnym szczególnym kącie padania (zwanym **kątem Brewstera**, dla wody ok. $53^\circ$) drgania elektronów w płaszczyźnie padania wskazują dokładnie w stronę promienia odbitego – a drgający ładunek nie wysyła fali poprzecznej wzdłuż osi własnych drgań! Dlatego fala odbita ma wyłącznie drgania równoległe do gładkiej tafli (jest w $100\%$ spolaryzowana **poziomo**)!

Okulary polaryzacyjne dla kierowców, narciarzy i wędkarzy mają **pionową oś transmisji**. Skutek jest natychmiastowy:
- poziomo spolaryzowane odblaski od jezdni i tafli wody trafiają prostopadle do osi okularów i zostają niemal całkowicie wycięte,
- światło rozproszone z otoczenia (ze znaków drogowych, drzew czy dna płytkiej rzeki) jest niespolaryzowane, więc jego pionowa składowa swobodnie dociera do oczu.

### 2. Jak ekran LCD włącza i wyłącza piksele?

Wyświetlacz ciekłokrystaliczny (**LCD**, ang. *Liquid Crystal Display*) w monitorze, zegarku elektronicznym czy wielu smartfonach to w gruncie rzeczy miliony mikroskopijnych „bramek polaryzacyjnych”, z których każda potrafi na rozkaz przepuścić albo zatrzymać światło.

Jak zbudowany jest pojedynczy piksel?
1. Z tyłu ekranu świeci równomierne białe podświetlenie.
2. Światło przechodzi przez **tylny polaryzator** (np. o osi pionowej) i staje się spolaryzowane pionowo.
3. Następnie trafia do cienkiej warstwy **ciekłych kryształów** (*liquid crystals*) – podłużnych cząsteczek, które potrafią płynąć jak ciecz, ale układają się uporządkowanie jak w krysztale. Gdy do piksela **nie przykładamy napięcia**, cząsteczki układają się warstwa po warstwie w spiralny skręt o $90^\circ$. Światło podąża za tym skrętem jak po krętych schodach i po wyjściu z ciekłego kryształu drga już **poziomo**.
4. Na przodzie ekranu znajduje się **przedni polaryzator** ustawiony poziomo – czyli skrzyżowany względem tylnego! Skręcone przez ciekły kryształ światło przechodzi przez niego bez problemu, więc **piksel świeci**.
5. Kiedy układ sterujący przyłoży do piksela **napięcie elektryczne**, wydłużone cząsteczki ciekłych kryształów prostują się wzdłuż pola elektrycznego. Przestają skręcać płaszczyznę polaryzacji! Pionowe światło dociera bez zmiany kierunku do poziomego przedniego polaryzatora i zostaje zablokowane – **piksel gaśnie (staje się czarny)**.

Teraz zagadka z początku lekcji ma jasne, logiczne wyjaśnienie: światło opuszczające ekran LCD jest już spolaryzowane liniowo przez przedni filtr wyświetlacza. Gdy patrzysz na ekran przez okulary polaryzacyjne i obracasz ekran lub głowę o $90^\circ$, przedni filtr ekranu oraz okulary tworzą parę polaryzatorów skrzyżowanych – i obraz znika!

### 3. Kino 3D i wykrywanie ukrytych naprężeń w plastiku

- **Okulary 3D w kinie**: W nowoczesnych salach kinowych projektor wysyła na ekran dwa lekko przesunięte obrazy – jeden przeznaczony dla lewego oka, a drugi dla prawego – o dwóch wzajemnie niezależnych polaryzacjach (w systemach pasywnych stosuje się najczęściej polaryzację kołową lewo- i prawoskrętną, dzięki czemu efekt 3D nie psuje się nawet przy lekkim przechyleniu głowy!). Filtry w lewym i prawym szkle okularów 3D rozdzielają te obrazy do właściwych oczu, a mózg składa je w wrażenie głębi.
- **Badanie naprężeń w tworzywach (elastooptyka)**: Przezroczyste tworzywa sztuczne (np. plastikowa linijka, ekierka albo pudełko po płycie) po uformowaniu w fabryce mają zamrożone wewnętrzne naprężenia mechaniczne. Naprężony plastik staje się optycznie dwójłomny i zmienia kierunek polaryzacji przechodzącego światła w stopniu zależnym od długości fali (barwy). Jeśli umieścisz taki przedmiot między dwoma skrzyżowanymi polaryzatorami, w miejscach największych naprężeń zobaczysz barwne, tęczowe smugi. Inżynierowie badają w ten sposób przezroczyste modele mostów, kół zębatych czy szyb, aby zawczasu znaleźć miejsca grożące pęknięciem.

```callout
kind: wskazowka
title: 'Domowa demonstracja w dwie minuty'
text: 'Weź okulary przeciwsłoneczne z polaryzacją (albo dwa małe filtry polaryzacyjne z pracowni) i usiądź przed ekranem monitora LCD lub laptopa wyświetlającym czystą białą stronę. Obracaj okulary przed oczami – w jednym ustawieniu ekran niemal zupełnie zgaśnie! Właśnie w tym ciemnym ustawieniu włóż między ekran a okulary przezroczystą plastikową linijkę, ekierkę lub kawałek twardego opakowania. Delikatnie ją wygnij – na ciemnym tle natychmiast rozkwitną kolorowe prążki naprężeń.'
```

## Ćwiczenia i utrwalenie

```reveal
title: 'Zadanie 1: Czy można zbudować okulary polaryzacyjne na dźwięk?'
prompt: 'W pokoju panuje głośny hałas. Ktoś proponuje zbudowanie „słuchawek polaryzacyjnych”, które działałyby na fale dźwiękowe w powietrzu dokładnie tak samo jak filtr polaryzacyjny działa na światło. Czy taki wynalazek ma fizyczny sens? Uzasadnij odpowiedź.'
hint: 'Przypomnij sobie, jakiego rodzaju falą jest dźwięk w powietrzu i w jakim kierunku drgają w nim cząsteczki powietrza względem kierunku biegu fali.'
answer: 'Taki wynalazek nie ma fizycznego sensu. Dźwięk w powietrzu jest **falą podłużną** (*longitudinal wave*) – cząsteczki powietrza drgają wyłącznie w przód i w tył wzdłuż kierunku rozchodzenia się fali. Fala podłużna nie posiada drgań poprzecznych, więc nie można z niej wyselekcjonować jednego kierunku drgań w płaszczyźnie prostopadłej do biegu fali. Polaryzacji ulegają wyłącznie **fale poprzeczne**, takie jak światło.'
```

```reveal
title: 'Zadanie 2: Kierowca, mokra droga i nawigacja w telefonie'
prompt: 'Kierowca nosi okulary polaryzacyjne, które skutecznie usuwają oślepiające odblaski słońca odbite od mokrego asfaltu. Gdy kierowca zamocuje smartfon z ekranem LCD w uchwycie pionowo, widzi mapę wyraźnie, ale po obróceniu telefonu do pozycji poziomej ekran staje się czarny. Wyjaśnij: (a) jak ustawiona jest oś transmisji okularów, (b) jak spolaryzowane było światło ekranu telefonu w pozycji pionowej.'
hint: 'Pamiętaj, że odblaski od poziomej jezdni są spolaryzowane poziomo, a dwa polaryzatory dają czerń, gdy ich osie są prostopadłe.'
answer: '(a) Ponieważ odblaski od poziomej powierzchni mokrego asfaltu są silnie spolaryzowane **poziomo**, okulary muszą mieć **pionową** oś transmisji, aby wyciąć poziome drgania pola $\vec{E}$. (b) Skoro w pionowym ustawieniu smartfona obraz był wyraźny, a po obróceniu o $90^\circ$ zgasł, światło wychodzące z ekranu w pozycji pionowej również było spolaryzowane **pionowo** (zgodnie z osią okularów). Obrót telefonu o $90^\circ$ obrócił polaryzację ekranu na poziomą – prostopadłą do osi okularów.'
```

```flashcards
title: 'Fiszki polsko-angielskie: polaryzacja światła'
cards:
  - { front: 'fala poprzeczna (ang. ?)', back: 'transverse wave – drgania odbywają się prostopadle do kierunku biegu fali; tylko takie fale ulegają polaryzacji' }
  - { front: 'fala podłużna (ang. ?)', back: 'longitudinal wave – drgania wzdłuż kierunku biegu fali (np. dźwięk w powietrzu); nie ulega polaryzacji' }
  - { front: 'światło niespolaryzowane (ang. ?)', back: 'unpolarized light – wektor pola elektrycznego $\vec{E}$ drga chaotycznie we wszystkich kierunkach prostopadłych do promienia' }
  - { front: 'polaryzator i oś transmisji (ang. ?)', back: 'polarizer i transmission axis – filtr przepuszczający składową pola $\vec{E}$ równoległą do osi transmisji (prostopadłą do łańcuchów polimeru)' }
  - { front: 'polaryzatory skrzyżowane (ang. ?)', back: 'crossed polarizers – dwa filtry o osiach transmisji pod kątem $90^\circ$, blokujące niemal całe światło' }
  - { front: 'ekran LCD (rozwinięcie ang. ?)', back: 'Liquid Crystal Display – wyświetlacz ciekłokrystaliczny sterujący skręceniem polaryzacji między dwoma skrzyżowanymi polaryzatorami' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jaką ważną właściwość fizyczną światła udowadnia zjawisko jego polaryzacji?'
    options:
      - text: 'Światło jest falą poprzeczną, w której pole elektryczne drga prostopadle do kierunku biegu promienia.'
        correct: true
      - text: 'Światło rozchodzi się wyłącznie w ośrodkach materialnych, takich jak powietrze lub szkło.'
        feedback: 'Polaryzacja zachodzi także dla światła biegnącego w próżni – dotyczy kierunku drgań pola elektrycznego, a nie istnienia ośrodka.'
      - text: 'Światło jest falą podłużną podobną do dźwięku w powietrzu.'
        feedback: 'Fale podłużne w ogóle nie ulegają polaryzacji, ponieważ nie mają wyróżnionego kierunku drgań w płaszczyźnie poprzecznej.'
      - text: 'Światło zawsze składa się z jednej barwy o stałej długości fali.'
        feedback: 'Spolaryzować można również światło białe złożone z wielu długości fal.'
    explanation: 'Tylko fala poprzeczna ma różne możliwe kierunki drgań w płaszczyźnie prostopadłej do biegu fali, dlatego polaryzacja jest bezpośrednim dowodem poprzecznej natury światła.'
  - question: 'W folii polaryzacyjnej z rozciągniętego polimeru z jodem długie łańcuchy cząsteczek leżą poziomo. Jaką polaryzację ma światło, które przechodzi przez taką folię?'
    options:
      - text: 'Pionową – drgania poziome wprawiają elektrony w ruch wzdłuż łańcuchów i zostają pochłonięte.'
        correct: true
      - text: 'Poziomą – fale ślizgają się wzdłuż łańcuchów jak woda w rynnach.'
        feedback: 'Jest dokładnie odwrotnie: pole elektryczne równoległe do łańcuchów rozpędza w nich elektrony, przez co traci energię i ulega pochłonięciu.'
      - text: 'Światło pozostaje niespolaryzowane, tylko staje się dwukrotnie ciemniejsze.'
        feedback: 'Folia usuwa jedną składową drgań i porządkuje pozostałą, więc światło za nią jest spolaryzowane liniowo.'
      - text: 'Przez folię nie przechodzi żadne światło, bo jod całkowicie je blokuje.'
        feedback: 'Składowa prostopadła do łańcuchów nie może przesuwać elektronów między rozdzielonymi łańcuchami, więc swobodnie przechodzi przez filtr.'
    explanation: 'Łańcuchy polimeru z jodem działają jak mikroskopijne przewodniki pochłaniające pole elektryczne równoległe do nich; przepuszczana jest składowa prostopadła.'
  - question: 'Dlaczego okulary polaryzacyjne dla kierowców mają pionową oś transmisji?'
    options:
      - text: 'Ponieważ odblaski światła odbitego od poziomej jezdni lub wody są spolaryzowane głównie poziomo, więc pionowy filtr je blokuje.'
        correct: true
      - text: 'Ponieważ Słońce wysyła wyłącznie światło spolaryzowane poziomo.'
        feedback: 'Światło bezpośrednio ze Słońca jest niespolaryzowane – polaryzuje się dopiero przy ukośnym odbiciu od płaskiej, gładkiej powierzchni.'
      - text: 'Ponieważ światło ze znaków drogowych jest zawsze spolaryzowane pionowo.'
        feedback: 'Światło rozproszone od matowych obiektów jest niespolaryzowane; okulary przepuszczają jego pionową połowę.'
      - text: 'Ponieważ pionowa oś transmisji zwiększa jasność światła przechodzącego przez szkła.'
        feedback: 'Żaden bierny filtr polaryzacyjny nie zwiększa jasności światła – zawsze pochłania co najmniej połowę światła niespolaryzowanego.'
    explanation: 'Odbicie ukośne od poziomej tafli wody lub mokrego asfaltu silnie polaryzuje światło poziomo; pionowa oś okularów wycina ten rażący odblask.'
  - question: 'Między dwa skrzyżowane polaryzatory (kąt $90^\circ$, całkowita czerń) włożono trzeci polaryzator pod kątem $45^\circ$. Co zobaczysz po drugiej stronie układu?'
    options:
      - text: 'Przez układ zacznie przechodzić światło (o natężeniu równym $\frac{1}{4}$ natężenia zza pierwszego filtru).'
        correct: true
      - text: 'Układ pozostanie całkowicie czarny, bo pierwszy i ostatni filtr nadal są skrzyżowane.'
        feedback: 'Środkowy filtr zmienia kierunek polaryzacji fali z $0^\circ$ na $45^\circ$, a fala pod kątem $45^\circ$ ma już niezerową składową wzdłuż osi ostatniego filtru.'
      - text: 'Przejdzie $100\%$ światła zza pierwszego filtru, bo dwa obroty o $45^\circ$ dają $90^\circ$.'
        feedback: 'Każde przejście pod kątem $45^\circ$ redukuje natężenie o czynnik $\cos^2 45^\circ = \frac{1}{2}$, więc łącznie przejdzie $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.'
      - text: 'Układ stanie się jeszcze ciemniejszy, bo doszła dodatkowa przeszkoda.'
        feedback: 'Ciemniej niż zero być nie może – a środkowy filtr ustawiony skośnie otwiera drogę części światła.'
    explanation: |
      Środkowy filtr ustawiony pod kątem $45^\circ$ przepuszcza składową równoległą do swojej osi i zmienia kierunek polaryzacji światła na $45^\circ$:

      $$
      I_2 = I_1 \cos^2 45^\circ
      $$

      $$
      I_2 = \frac{1}{2} I_1
      $$

      Trzeci filtr (poziomy, ustawiony pod kątem $45^\circ$ względem środkowego) przepuszcza kolejną połowę:

      $$
      I_3 = \frac{1}{2} I_1 \cdot \cos^2 45^\circ
      $$

      $$
      I_3 = \frac{1}{4} I_1
      $$
```

## Podsumowanie

- **Polaryzacja światła** polega na wyróżnieniu jednego kierunku drgań wektora pola elektrycznego $\vec{E}$; fakt, że światło jej ulega, jest dowodem na to, że jest ono **falą poprzeczną** (w przeciwieństwie do podłużnego dźwięku w powietrzu).
- Światło ze Słońca czy żarówki jest **niespolaryzowane**, bo pochodzi z bilionów niezależnie drgających atomów; pojedynczy idealny polaryzator przepuszcza połowę jego natężenia i porządkuje drgania wzdłuż swojej **osi transmisji**.
- W polimerowym filtrze polaryzacyjnym równoległe łańcuchy cząsteczek z jodem pochłaniają składową pola $\vec{E}$ równoległą do nich i przepuszczają składową prostopadłą.
- Dwa polaryzatory o osiach ustawionych pod kątem $90^\circ$ (**polaryzatory skrzyżowane**) niemal całkowicie zatrzymują światło.
- Polaryzacja działa codziennie w **okularach przeciwsłonecznych** (wycinanie poziomych odblasków od wody i mokrej jezdni), w **ekranach LCD** (ciekłe kryształy sterujące skręceniem polaryzacji pikseli), w **kinowych okularach 3D** oraz w **badaniu naprężeń mechanicznych** w tworzywach.
