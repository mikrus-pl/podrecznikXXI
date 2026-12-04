---
title: "Konwekcja: dlaczego grzejnik stoi pod oknem, a klimatyzator pod sufitem?"
requirements: ["IV.6", "V.9.c"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz krok po kroku, dlaczego ogrzana ciecz lub gaz unoszą się do góry, a chłodniejsze opadają,'
  - 'wskażesz, dlaczego konwekcja zachodzi wyłącznie w cieczach i gazach, a nie w ciałach stałych ani w próżni,'
  - 'opiszesz przykłady konwekcji w domu i w przyrodzie (grzejnik, klimatyzator, bryza, kominy termiczne),'
  - 'przeprowadzisz i opiszesz dwa pokazy laboratoryjne: konwekcji oraz napięcia powierzchniowego.'
keywords: [konwekcja, prąd konwekcyjny, gęstość, siła wyporu, rozszerzalność cieplna, bryza morska, komin termiczny, napięcie powierzchniowe, detergent]
---

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Do dzisiejszego laboratorium przydadzą się trzy pojęcia z wcześniejszych działów.
tabs:
  - label: Gęstość
    text: 'Gęstość to stosunek masy do objętości: $\rho = \frac{m}{V}$. Jeśli ta sama masa zajmie większą objętość, jej gęstość zmaleje.'
    link: /lekcja/pp2025-sp-7-fizyka/masa-i-gestosc
    linkLabel: Wróć do lekcji o masie i gęstości
  - label: Siła wyporu
    text: 'Ciecz lub gaz (nazywane wspólnie płynem) wypychają zanurzone w nich ciała do góry. Jeśli ciało ma mniejszą gęstość niż otaczający je płyn, siła wyporu przeważa nad ciężarem i ciało się unosi.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-1
    linkLabel: Wróć do prawa Archimedesa
  - label: Napięcie powierzchniowe
    text: 'Cząsteczki wody przyciągają się nawzajem (siły spójności). Cząsteczki na powierzchni są wciągane w głąb cieczy, więc powierzchnia zachowuje się jak napięta błona.'
    link: /lekcja/pp2025-sp-7-fizyka/sily-miedzyczasteczkowe
    linkLabel: Wróć do lekcji o siłach międzycząsteczkowych
```

## Zagadka grzejnika i klimatyzatora

Rozejrzyj się po pokoju albo po klasie. Grzejnik prawie zawsze stoi nisko przy podłodze, najczęściej pod oknem. W czajniku elektrycznym grzałka jest schowana przy samym dnie. A teraz spójrz w górę: klimatyzator wiesza się wysoko pod sufitem, a w starszych lodówkach zamrażalnik zajmuje górną półkę.

To nie jest przypadek ani moda wnętrzarska. Gdyby zamontować grzałkę przy pokrywce czajnika, woda u góry zagotowałaby się po chwili, ale przy dnie pozostałaby zimna. Gdyby klimatyzator postawić na podłodze, marzłyby stopy, a pod sufitem nadal panowałby upał.

Za tym wszystkim kryje się jeden sposób przekazywania ciepła w cieczach i gazach – **konwekcja**. Sprawdźmy, co naprawdę pcha ciepłe powietrze w górę, a chłodne w dół.

## Dlaczego ciepłe powietrze i ciepła woda idą w górę?

Często słyszy się skrót myślowy: „ciepło idzie do góry”. W fizyce to za mało – samo ciepło nie ma skrzydeł ani ciężaru. W górę wędruje **ogrzana materia**, czyli cieplejsza porcja gazu lub cieczy (w fizyce ciecze i gazy nazywamy wspólnie **płynami**). Dlaczego? Odkryj cały łańcuch przyczyn i skutków krok po kroku.

Najpierw zobacz to na jednej porcji wody w zlewce podgrzewanej od dołu – takie doświadczenie opisujemy też w dalszej części lekcji.

```scene
model: fizyka/konwekcja-prady
title: Jedna porcja wody w podgrzewanej zlewce
caption: 'Kółko to jedna porcja wody, a fioletowa smuga – barwnik, który ta porcja niesie ze sobą. W ramce po prawej widać cząsteczki porcji w powiększeniu; linia przerywana pokazuje objętość takiej samej masy wody obok. Rozszerzanie się wody narysowano z ogromną przesadą, czas jest umowny.'
height: 460
start: steps
markers: false
params: { czas: 0, palnik: lewo, sily: true, odtwarzaj: false }
controls:
  - { id: czas, label: Czas od zapalenia palnika, type: slider, min: 0, max: 40, step: 0.5, value: 0, unit: s }
  - { id: odtwarzaj, label: Palnik zapalony (odtwarzaj), type: toggle, value: false }
  - id: palnik
    label: Palnik stoi
    type: choice
    value: lewo
    options: [{ value: lewo, label: pod lewą ścianką }, { value: prawo, label: pod prawą ścianką }]
steps:
  - title: Zimna woda i kryształek barwnika
    text: 'Zlewka z zimną wodą stoi na siatce nad zgaszonym palnikiem. Na dnie, przy lewej ściance, leży kryształek barwnika. Kółko to jedna porcja wody tuż nad nim. Ma taką samą temperaturę jak woda wokół, więc siła wyporu $F_w$ równoważy jej ciężar $F_g$ i porcja pozostaje w miejscu.'
    state: { czas: 0, palnik: lewo, odtwarzaj: false }
  - title: Porcja się ogrzewa
    text: 'Płomień ogrzewa dno pod barwnikiem. Cząsteczki porcji poruszają się szybciej i odsuwają od siebie: **ta sama masa** zajmuje **większą objętość**, więc **gęstość maleje**. W ramce po prawej porównaj porcję z linią przerywaną.'
    state: { czas: 6, palnik: lewo, odtwarzaj: false }
  - title: Siła wyporu jest większa od ciężaru
    text: 'Chłodniejsza, gęstsza woda wokół wypiera rzadszą porcję w górę: $F_w > F_g$. Porcja unosi się i niesie ze sobą barwnik – stąd fioletowa smuga nad płomieniem.'
    state: { czas: 12, palnik: lewo, odtwarzaj: false }
  - title: Przy powierzchni porcja stygnie
    text: 'Pod powierzchnią porcja płynie w stronę chłodniejszej ścianki i oddaje ciepło wodzie wokół. Jej cząsteczki zwalniają i zbliżają się do siebie: objętość maleje, a gęstość rośnie.'
    state: { czas: 22, palnik: lewo, odtwarzaj: false }
  - title: Chłodna porcja opada
    text: 'Teraz porcja jest gęstsza niż woda pod nią: $F_w < F_g$. Opada wzdłuż chłodnej ścianki, a przy dnie przesuwa się w miejsce wody, która właśnie unosi się nad płomieniem.'
    state: { czas: 30, palnik: lewo, odtwarzaj: false }
  - title: Pętla się zamyka
    text: 'Porcja wraca nad płomień i ogrzewa się ponownie. Taki zamknięty obieg to **prąd konwekcyjny**. Krąży w nim cała woda w zlewce, dlatego barwnik po chwili zabarwia ją w całości.'
    state: { czas: 40, palnik: lewo, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Przestaw palnik pod prawą ściankę. Zanim włączysz odtwarzanie, przewidź: przy której ściance smuga popłynie w górę, a przy której w dół?'
    state: { czas: 0, palnik: prawo, odtwarzaj: false }
parts:
  - id: zlewka
    name: Zlewka z wodą
    text: 'Szklane naczynie żaroodporne z zimną wodą. Stoi na siatce, która rozprasza ciepło płomienia.'
  - id: palnik
    name: Palnik
    text: 'Mały płomień ustawiony dokładnie pod miejscem, w którym leży barwnik. Ogrzewa tylko fragment dna.'
  - id: barwnik
    name: Barwnik
    text: 'Kryształek nadmanganianu potasu i smuga, którą zostawia. Czysta woda jest przezroczysta – barwnik porusza się razem z nią i pokazuje tor prądu konwekcyjnego.'
  - id: porcja
    name: Porcja wody
    text: 'Niewielka ilość wody, którą śledzimy. Ogrzana jest większa i pomarańczowa, chłodna – mniejsza i niebieska. Jej masa się nie zmienia.'
  - id: sila-wyporu
    name: Siła wyporu
    text: '$F_w$ – woda wokół wypiera porcję w górę. Ta siła jest tym większa, im większą objętość zajmuje porcja.'
  - id: sila-ciezkosci
    name: Siła ciężkości
    text: '$F_g$ – ciężar porcji. Nie zmienia się, bo masa porcji jest stała.'
  - id: lupa
    name: Porcja w powiększeniu
    text: 'Szesnaście kółek to cząsteczki porcji (naprawdę jest ich niewyobrażalnie więcej). Linia przerywana pokazuje, ile miejsca zajmuje taka sama masa wody z otoczenia.'
  - id: bilans
    name: Porównanie z wodą wokół
    text: 'Masa porcji jest stała. Gdy objętość rośnie, gęstość $\rho = \frac{m}{V}$ maleje – i odwrotnie. Od gęstości zależy, która siła jest większa.'
```

```steps
title: Jak powstaje prąd konwekcyjny?
steps:
  - icon: 🔥
    title: Cząsteczki przyspieszają
    text: 'Źródło ciepła (np. grzejnik albo palnik pod zlewką) przekazuje energię najbliższej warstwie powietrza lub wody. Cząsteczki zaczynają poruszać się szybciej i gwałtowniej się ze sobą zderzają.'
  - icon: ↔️
    title: Rozszerzalność cieplna
    text: 'Szybsze cząsteczki mocniej uderzają o otoczenie i odsuwają się od siebie, więc średnie odległości między nimi lekko rosną. Ogrzana porcja gazu lub cieczy zwiększa swoją objętość $V$ (w przypadku wody dzieje się tak powyżej $4\ ^\circ\text{C}$), choć jej masa $m$ pozostaje dokładnie taka sama.'
  - icon: ⚖️
    title: Spadek gęstości
    text: 'Ze wzoru na gęstość $\rho = \frac{m}{V}$ wynika, że gdy masa $m$ się nie zmienia, a objętość $V$ rośnie, **gęstość $\rho$ maleje**. Ogrzana porcja płynu staje się rzadsza niż chłodniejsze otoczenie.'
  - icon: 🎈
    title: Siła wyporu wygrywa z ciężarem
    text: 'Zgodnie z prawem Archimedesa chłodniejszy, gęstszy płyn wokół wypycha rzadszą, ogrzaną porcję do góry siłą wyporu $F_w$ większą od jej ciężaru $F_g$. Ogrzana porcja płynu unosi się jak korek wypuszczony pod wodą albo balon na gorące powietrze.'
  - icon: 🔄
    title: Zamknięty obieg
    text: 'Na miejsce wznoszącego się ciepłego płynu napływa z boków i z góry chłodniejszy, gęstszy płyn. On też się ogrzewa, zmniejsza gęstość i unosi. Powstaje ciągły, zamknięty ruch – **prąd konwekcyjny**.'
done: Wszystko jasne!
```

Związek gęstości z masą i objętością znasz z lekcji [Masa i gęstość](/lekcja/pp2025-sp-7-fizyka/masa-i-gestosc):

$$
\rho = \frac{m}{V}
$$

Gdy ogrzewamy wybraną porcję powietrza albo wody, nie dokładamy ani nie zabieramy cząsteczek – masa $m$ zostaje stała. Rośnie jednak objętość $V$, więc mianownik ułamka staje się większy, a gęstość $\rho$ maleje. Wtedy do gry wchodzi [prawo Archimedesa](/lekcja/pp2025-sp-7-fizyka/t-3-p1-1): chłodniejszy, gęstszy płyn otaczający tę porcję wywiera na nią siłę wyporu większą od jej ciężaru ($F_w > F_g$) i wypycha ją ku górze.

Jednocześnie ogrzana porcja płynu zabiera ze sobą swoją energię (o ruchu cząsteczek i energii wewnętrznej mówimy w lekcji [Energia wewnętrzna](/lekcja/pp2025-sp-7-fizyka/energia-wewnetrzna-praca-i-cieplo)) i przenosi ją w inne miejsce naczynia lub pokoju.

```callout
kind: definicja
title: Konwekcja i prąd konwekcyjny
text: '**Konwekcja** to przekazywanie ciepła w cieczach i gazach przez unoszenie całych porcji ogrzanej substancji. Ciągły obieg wznoszących się warstw cieplejszych (o mniejszej gęstości) i opadających warstw chłodniejszych (o większej gęstości) nazywamy **prądem konwekcyjnym**.'
```

```callout
kind: ciekawostka
title: Czy płomień świecy wyciąga się w górę w kosmosie?
text: 'Na Ziemi płomień świecy ma kształt łezki, bo gorące spaliny mają małą gęstość i siła wyporu unosi je w górę, a od dołu napływa świeży tlen. Na Międzynarodowej Stacji Kosmicznej panuje stan nieważkości – siła wyporu nie działa i **konwekcja naturalna znika**. Płomień świecy staje się tam małą, niebieskawą kulką i szybko gaśnie, jeśli nie dmuchnie na niego wentylator.'
```

## Dlaczego konwekcja zachodzi tylko w cieczach i gazach?

Konwekcja wymaga jednego warunku: całe grupy cząsteczek muszą mieć swobodę przemieszczania się i zamiany miejsc z innymi warstwami substancji. Sprawdźmy, co dzieje się w różnych ośrodkach.

| Ośrodek | Czy zachodzi konwekcja? | Dlaczego? | Jak przekazywane jest ciepło? |
|---|---|---|---|
| **Ciecze i gazy** | **Tak** | Cząsteczki mogą swobodnie się przemieszczać; cieplejsze, rzadsze porcje płyną w górę, a chłodniejsze opadają. | Przede wszystkim przez **konwekcję** (a także przewodnictwo i promieniowanie). |
| **Ciała stałe** | **Nie** | Cząsteczki są silnie związane i tylko drgają wokół swoich stałych miejsc – nie mogą wypłynąć w górę ani spłynąć w dół. | Przez **przewodnictwo cieplne** (atomy przekazują drgania sąsiadom, a w metalach dodatkowo pomagają elektrony swobodne). |
| **Próżnia** | **Nie** | W próżni nie ma żadnych cząsteczek, które mogłyby się poruszać albo zderzać. | Przez **promieniowanie cieplne** (tak dociera do Ziemi energia ze Słońca przez pustkę kosmiczną). |

```callout
kind: zapamietaj
title: Trzy różne mechanizmy – jedno ważne rozróżnienie
text: 'W **ciałach stałych** ciepło wędruje przez przewodnictwo, bez przemieszczania się substancji. W **cieczach i gazach** ciepło przenosi przede wszystkim **konwekcja**, czyli ruch samych warstw płynu. W **próżni** nie działa ani przewodnictwo, ani konwekcja – tam energia wędruje wyłącznie przez promieniowanie, jak światło i ciepło ze Słońca.'
```

## Konwekcja w domu i w przyrodzie

Kiedy już wiesz, że cieplejszy płyn unosi się w górę, a chłodniejszy opada w dół, wiele codziennych rozwiązań i zjawisk pogodowych układa się w jedną spójną całość.

```scene
model: fizyka/konwekcja-w-pokoju
title: Grzejnik i klimatyzator w przekroju pokoju
caption: 'Kółka to porcje powietrza o tej samej masie: ogrzane są większe i pomarańczowe (rzadsze), schłodzone – mniejsze i niebieskie (gęstsze). Temperatury to wartości przykładowe, a różnice rozmiarów porcji narysowano z dużą przesadą.'
height: 460
start: steps
markers: false
params: { urzadzenie: grzejnik-dol, odtwarzaj: false }
controls:
  - id: urzadzenie
    label: W pokoju jest
    type: choice
    value: grzejnik-dol
    options:
      - { value: grzejnik-dol, label: grzejnik pod oknem }
      - { value: grzejnik-gora, label: grzejnik pod sufitem }
      - { value: klima-gora, label: klimatyzator pod sufitem }
      - { value: klima-dol, label: klimatyzator przy podłodze }
  - { id: odtwarzaj, label: Ruch powietrza bez przerwy, type: toggle, value: false }
steps:
  - title: Grzejnik pod oknem
    text: 'Jest zima. Powietrze przy grzejniku ogrzewa się i rozszerza. Ma teraz mniejszą gęstość, więc chłodniejsze powietrze wypiera je pod sufit. Tam ciepłe powietrze rozchodzi się po pokoju, stygnie, opada i przy podłodze wraca do grzejnika.'
    state: { urzadzenie: grzejnik-dol }
  - title: W całym pokoju jest podobnie ciepło
    text: 'Obieg stale miesza powietrze. Termometr pod sufitem pokazuje $22\ ^\circ\text{C}$, a przy podłodze $20\ ^\circ\text{C}$. Grzejnik ogrzewa też chłodne powietrze, które opada wzdłuż zimnej szyby, zanim rozejdzie się ono po pokoju.'
    state: { urzadzenie: grzejnik-dol }
  - title: A gdyby grzejnik wisiał pod sufitem?
    text: 'Ogrzane powietrze jest już na samej górze i nie ma dokąd się unieść. Chłodne, gęstsze powietrze zostaje na dole, bo nic go stamtąd nie wypiera. Pod sufitem jest $27\ ^\circ\text{C}$, a przy podłodze tylko $15\ ^\circ\text{C}$.'
    state: { urzadzenie: grzejnik-gora }
  - title: Klimatyzator pod sufitem
    text: 'Jest lato. Schłodzone powietrze ma większą gęstość niż powietrze wokół, więc opada. Wypiera przy tym cieplejsze powietrze w górę – prosto do klimatyzatora. Znów krąży całe powietrze w pokoju.'
    state: { urzadzenie: klima-gora }
  - title: Twoja kolej
    text: 'Zanim wybierzesz „klimatyzator przy podłodze”, przewidź: gdzie zostanie chłodne powietrze i jak duża będzie różnica temperatur między sufitem a podłogą?'
    state: { urzadzenie: klima-gora }
parts:
  - id: urzadzenie
    name: Grzejnik albo klimatyzator
    text: 'Grzejnik ogrzewa powietrze obok siebie, klimatyzator je ochładza. O tym, czy ruszy obieg w całym pokoju, decyduje wysokość, na której działa urządzenie.'
  - id: okno
    name: Okno
    text: 'Zimą szyba jest chłodna: powietrze przy niej oddaje ciepło, gęstnieje i opada. Grzejnik pod oknem od razu je ogrzewa.'
  - id: porcje
    name: Porcje powietrza
    text: 'Każde kółko to niewielka porcja powietrza o tej samej masie. Ogrzana zajmuje większą objętość (ma mniejszą gęstość), schłodzona – mniejszą (ma większą gęstość).'
  - id: obieg
    name: Kierunek obiegu
    text: 'Strzałki pokazują prąd konwekcyjny: cieplejsze powietrze płynie w górę, chłodniejsze w dół. Gdy obiegu nie ma, linia przerywana oddziela warstwę ciepłą od chłodnej.'
  - id: sufit
    name: Termometr pod sufitem
    text: 'Temperatura powietrza tuż pod sufitem (wartość przykładowa).'
  - id: podloga
    name: Termometr przy podłodze
    text: 'Temperatura powietrza tuż przy podłodze (wartość przykładowa).'
```

- **Grzejnik pod oknem:** powietrze stykające się z chłodną szybą oddaje jej ciepło, gęstnieje i opada w dół. Trafia prosto na grzejnik pod oknem, ogrzewa się, unosi ku sufitowi i rozchodzi po całym pokoju. W ten sposób grzejnik zatrzymuje zimny powiew od okna i uruchamia stały obieg powietrza w całym pomieszczeniu.
- **Grzałka na dnie czajnika:** podgrzewa najniższą warstwę wody. Ta zmniejsza gęstość i unosi się w górę, a na jej miejsce opada zimna woda z góry – w kilka minut ogrzewa się cała zawartość czajnika.
- **Klimatyzator pod sufitem i zamrażalnik u góry lodówki:** schłodzone powietrze staje się gęstsze i samo opada w dół. Wypycha przy tym cieplejsze powietrze do góry, prosto ku urządzeniu chłodzącemu.
- **Bryza morska i bryza lądowa:** w słoneczny dzień piasek i ziemia nagrzewają się znacznie szybciej niż woda w morzu. Powietrze nad gorącym lądem ogrzewa się, rozszerza i unosi w górę, a na jego miejsce napływa chłodniejsze powietrze znad morza – to orzeźwiająca **bryza morska** (wieje od morza na ląd). W nocy ląd stygnie szybciej niż woda. Teraz cieplejsze jest morze, więc powietrze unosi się nad wodą, a chłodniejsze spływa z lądu w stronę morza – powstaje **bryza lądowa**.
- **Kominy termiczne:** w ciepły dzień ciemne zaorane pola, nagrzane dachy lub piaszczyste polany silnie ogrzewają powietrze tuż nad sobą. Powstają niewidzialne kolumny ciepłego, wznoszącego się powietrza – **prądy wznoszące** (kominy termiczne). Bociany, jastrzębie i piloci szybowców szukają takich kominów i krążą w nich, wznosząc się wysoko bez machania skrzydłami i bez silnika.

## Pokaz 1: konwekcja w wodzie i w powietrzu

Czas sprawdzić teorię w praktyce. W tym laboratorium wykonasz dwa zestawy pokazów – najpierw zobaczysz konwekcję w cieczy i w gazie, a potem zbadasz napięcie powierzchniowe cieczy.

```callout
kind: uwaga
title: Bezpieczeństwo w laboratorium
text: 'Pracę z palnikiem spirytusowym lub gorącą płytą grzewczą prowadzi nauczyciel. Używaj wyłącznie szkła żaroodpornego i nie dotykaj gołymi rękami rozgrzanej zlewki. Papierowej spirali nigdy nie zawieszaj nad otwartym ogniem – korzystaj wyłącznie z ciepłego grzejnika. Barwników, nadmanganianu potasu i wody z płynem do naczyń nie wolno próbować ani zbliżać do oczu. Po pokazach umyj ręce i wytrzyj rozlaną wodę.'
```

### Doświadczenie 1A: barwna pętla w podgrzewanej wodzie

**Pytanie badawcze:** W jaki sposób przemieszcza się woda w naczyniu podgrzewanym od dołu?

**Przyrządy i materiały:**
- przezroczysta zlewka żaroodporna napełniona zimną wodą,
- statyw z siatką rozpraszającą ciepło oraz palnik spirytusowy (albo mały podgrzewacz),
- kilka kryształków nadmanganianu potasu (wprowadzonych ostrożnie przez nauczyciela na dno przez szklaną rurkę) albo kropla gęstego barwnika spożywczego opuszczona słomką na dno przy jednej ze ścianek (rurka lub słomka sprawia, że barwnik nie rozpuszcza się po drodze w całej wodzie).

*Rola barwnika:* czysta woda jest przezroczysta, więc bez barwnika nie widać ruchu jej warstw. Barwnik porusza się razem z otaczającą go wodą i „rysuje” tor prądu konwekcyjnego.

**Przebieg:**
1. Postaw zlewkę z zimną wodą na statywie i poczekaj chwilę, aż woda zupełnie się uspokoi.
2. Ostrożnie umieść kryształek nadmanganianu potasu (lub kroplę barwnika) na dnie zlewki, blisko jednej ścianki.
3. Umieść mały płomień palnika dokładnie pod miejscem, w którym leży barwnik, i obserwuj z boku.

**Obserwacje:** znad podgrzewanego miejsca na dnie zaczyna wznosić się wyraźna, fioletowa (lub barwna) smuga. Dociera do powierzchni wody, tam skręca w stronę przeciwległej, chłodniejszej ścianki, opada wzdłuż niej ku dnu i wraca w stronę płomienia. Po chwili barwnik miesza się w całej objętości zlewki.

**Wniosek:** woda ogrzana przy dnie zmniejsza swoją gęstość i unosi się ku górze wypierana przez chłodniejszą wodę z boków i z góry. W naczyniu tworzy się zamknięty **prąd konwekcyjny**, który szybko rozprowadza ciepło po całej cieczy.

### Doświadczenie 1B: wirująca spirala nad grzejnikiem

**Pytanie badawcze:** Czy niewidzialny ruch ciepłego powietrza nad grzejnikiem potrafi wprawić w ruch lekki przedmiot?

**Przyrządy i materiały:**
- koło wycięte z cienkiego papieru i nacięte w kształt spirali (jak obierka z jabłka),
- cienka nitka o długości około $20\ \text{cm}$ i igła do jej przewleczenia,
- ciepły grzejnik (albo włączona lampka biurkowa ze zwykłą, żarową żarówką – żarówka LED prawie nie nagrzewa powietrza; zachowaj odstęp kilkunastu centymetrów).

**Przebieg:** zawieś papierową spiralę za jej środek na nitce. Najpierw potrzymaj ją w spokojnym miejscu z dala od źródeł ciepła, a potem przenieś kilkanaście centymetrów nad ciepły grzejnik.

**Obserwacje:** z dala od grzejnika spirala wisi nieruchomo. Nad ciepłym grzejnikiem od razu zaczyna się jednostajnie obracać, choć w pokoju nie ma żadnego przeciągu.

**Wniosek:** nad grzejnikiem unosi się pionowy strumień ogrzanego, rzadszego powietrza (prąd konwekcyjny). Wznoszące się powietrze napiera na skośne zwoje spirali i wprawia ją w ruch obrotowy.

## Pokaz 2: napięcie powierzchniowe i kropla detergentu

W laboratorium dotyczącym cieczy warto zbadać jeszcze jedno zaskakujące zjawisko, które znasz już z lekcji [Cząsteczki się przyciągają](/lekcja/pp2025-sp-7-fizyka/sily-miedzyczasteczkowe). Tam wyjaśniliśmy, że cząsteczki wody silnie się przyciągają (działają **siły spójności**), przez co powierzchnia wody zachowuje się jak cienka, napięta błona – to **napięcie powierzchniowe**. Zobaczmy je na własne oczy w dwóch prostych pokazach.

```scene
model: fizyka/sily-miedzyczasteczkowe
title: 'Przypomnienie: skąd się bierze „błona” na powierzchni wody?'
caption: 'Kulki to cząsteczki wody w ogromnym powiększeniu (układ uproszczony). Żółte strzałki to przyciąganie przez najbliższych sąsiadów, różowa – ich wypadkowa.'
height: 420
params: { tryb: czasteczki, wybrana: srodek, blona: false }
controls:
  - { id: blona, label: Pokaż warstwę powierzchniową, type: toggle, value: false }
steps:
  - title: W głębi wody
    text: 'Cząsteczkę w głębi sąsiedzi przyciągają ze wszystkich stron jednakowo. Siły się równoważą, więc wypadkowa jest bliska zeru.'
    state: { wybrana: srodek, blona: false }
    focus: srodek
  - title: Na powierzchni
    text: 'Cząsteczka na powierzchni ma sąsiadów tylko z boków i od dołu. Wypadkowa przyciągania jest zwrócona w głąb wody.'
    state: { wybrana: powierzchnia, blona: false }
    focus: wypadkowa
  - title: Napięta warstwa
    text: 'Tak samo jest z każdą cząsteczką powierzchni. Dlatego cała warstwa powierzchniowa zachowuje się jak napięta, sprężysta błona. To na niej oprze się stalowy spinacz w doświadczeniu 2A.'
    state: { wybrana: powierzchnia, blona: true }
    focus: blona
  - title: Zanim zaczniesz pokaz
    text: 'W doświadczeniu 2A dotkniesz wody wykałaczką z płynem do naczyń. Zastanów się: co musiałoby się stać z przyciąganiem między cząsteczkami wody, żeby błona przestała utrzymywać spinacz?'
    state: { wybrana: powierzchnia, blona: true }
parts:
  - id: srodek
    name: Cząsteczka w głębi
    text: 'Otoczona sąsiadami ze wszystkich stron. Przyciąganie się równoważy.'
  - id: powierzchnia
    name: Cząsteczka na powierzchni
    text: 'Ma sąsiadów tylko z boków i od dołu. Wypadkowa jest zwrócona w głąb cieczy.'
  - id: sily
    name: Przyciąganie sąsiadów
    text: 'Każda żółta strzałka to przyciąganie przez jednego najbliższego sąsiada (siły spójności).'
  - id: wypadkowa
    name: Wypadkowa
    text: 'Suma wszystkich sił przyciągania działających na wybraną cząsteczkę.'
  - id: blona
    name: Warstwa powierzchniowa
    text: 'Cząsteczki powierzchni przyciągane w głąb wody. Razem zachowują się jak napięta błona – to napięcie powierzchniowe.'
```

### Doświadczenie 2A: stalowy spinacz na powierzchni wody

**Pytanie badawcze:** Czy stalowy spinacz o gęstości prawie $8$ razy większej od gęstości wody może utrzymać się na powierzchni wody i jak wpłynie na niego kropla płynu do mycia naczyń?

**Przyrządy i materiały:**
- szeroka, czysta miseczka z zimną wodą (ważne: dokładnie wypłukana z resztek mydła!),
- suchy, czysty stalowy spinacz biurowy (albo igła do szycia),
- mały skrawek bibułki lub ręcznika papierowego (albo drugi spinacz wygięty w kształt małej „łopatki”),
- wykałaczka i kropla płynu do mycia naczyń.

**Przebieg:**
1. Połóż ostrożnie kawałek bibułki na nieruchomej powierzchni wody, a na nim delikatnie ułóż spinacz (albo opuść spinacz poziomo na powierzchnię wody za pomocą wygiętego drugiego spinacza).
2. Poczekaj, aż bibułka nasiąknie wodą i opadnie na dno (możesz jej lekko pomóc wykałaczką, nie dotykając spinacza). Przyjrzyj się dokładnie powierzchni wody wokół spinacza.
3. Zanurz czubek wykałaczki w płynie do mycia naczyń i ostrożnie dotknij powierzchni wody kilka centymetrów od spinacza.

**Obserwacje:** po opadnięciu bibułki stalowy spinacz nie tonie – leży spokojnie na powierzchni, lekko ją uginając pod sobą (widać delikatne wgłębienie w świetle). Natychmiast po dotknięciu wody wykałaczką z płynem do naczyń spinacz traci oparcie i błyskawicznie opada na dno.

**Wniosek:** stal ma gęstość ok. $7{,}8\ \text{g/cm}^3$, czyli prawie osiem razy większą niż woda ($1\ \text{g/cm}^3$), więc sama siła wyporu nigdy nie utrzymałaby spinacza na powierzchni. Główną siłą podtrzymującą go na wodzie było **napięcie powierzchniowe**, czyli sieć sił spójności między cząsteczkami na powierzchni wody. Detergent (płyn do naczyń) wnika między cząsteczki wody i **osłabia ich wzajemne przyciąganie**. Napięcie powierzchniowe gwałtownie maleje, powierzchnia przestaje podtrzymywać spinacz i stal opada na dno.

### Doświadczenie 2B: uciekający pieprz

**Pytanie badawcze:** Co się stanie z drobinami pieprzu pływającymi na wodzie, gdy w jednym miejscu osłabimy napięcie powierzchniowe?

**Przyrządy i materiały:** płytki talerz napełniony czystą wodą, zmielony czarny pieprz, patyczek kosmetyczny lub wykałaczka, kropla płynu do mycia naczyń.

**Przebieg:** równomiernie posyp powierzchnię wody w talerzu cienką warstwą pieprzu. Następnie zanurz czubek patyczka w płynie do naczyń i lekko dotknij środka powierzchni wody.

**Obserwacje:** w ułamku sekundy wszystkie ziarenka pieprzu gwałtownie odsuwają się od środka talerza i gromadzą przy samych brzegach.

**Wniosek:** detergent osłabia przyciąganie między cząsteczkami wody dokładnie w miejscu dotknięcia, więc tam napięcie powierzchniowe gwałtownie spada. Tymczasem przy brzegach talerza woda wciąż jest czysta i jej silniejsze napięcie powierzchniowe ściąga warstwę powierzchniową (a wraz z nią lekkie drobiny pieprzu) ku ściankom naczynia – jak rozciągnięta guma pęknięta w środku.

## Ćwiczenia

```order
title: Kolejność zdarzeń w prądzie konwekcyjnym
task: 'Ułóż w poprawnej kolejności etapy powstawania prądu konwekcyjnego nad włączonym grzejnikiem.'
items:
  - 'Grzejnik przekazuje ciepło sąsiedniej warstwie powietrza, więc jego cząsteczki przyspieszają.'
  - 'Ogrzana porcja powietrza rozszerza się – zwiększa swoją objętość przy niezmienionej masie.'
  - 'Gęstość ogrzanego powietrza maleje w porównaniu z chłodniejszym powietrzem obok.'
  - 'Siła wyporu ze strony chłodniejszego powietrza staje się większa od ciężaru ciepłej porcji.'
  - 'Ciepłe powietrze unosi się ku sufitowi, a chłodniejsze opada i napływa na jego miejsce.'
```

```match
title: Połącz zjawisko z wyjaśnieniem
pairs:
  - { left: 'grzejnik stoi pod oknem', right: 'ogrzewa chłodne powietrze opadające od szyby i uruchamia obieg w pokoju' }
  - { left: 'klimatyzator wisi pod sufitem', right: 'schłodzone powietrze ma większą gęstość i samo opada w dół' }
  - { left: 'bryza morska w słoneczny dzień', right: 'powietrze nad nagrzanym lądem wznosi się, a znad chłodniejszego morza napływa wiatr' }
  - { left: 'bociany krążą wysoko bez machania skrzydłami', right: 'wykorzystują pionowe prądy wznoszące ciepłego powietrza (kominy termiczne)' }
  - { left: 'spinacz tonie po dodaniu kropli płynu do naczyń', right: 'detergent osłabia przyciąganie między cząsteczkami wody i zmniejsza napięcie powierzchniowe' }
  - { left: 'ciepło dociera ze Słońca na Ziemię', right: 'w próżni nie ma konwekcji – energia wędruje przez promieniowanie' }
```

```reveal
title: Zadanie 1 – grzałka w czajniku
prompt: 'Dlaczego grzałkę w czajniku elektrycznym zawsze montuje się przy samym dnie, a nie pod pokrywką? Co by się stało, gdyby grzałkę umieścić u samej góry naczynia?'
hint: 'Pomyśl, dokąd wędruje ogrzana woda o mniejszej gęstości i czy woda jest dobrym przewodnikiem ciepła.'
answer: 'Gdy grzałka znajduje się przy dnie, ogrzana woda zmniejsza gęstość i dzięki sile wyporu unosi się w górę, a na jej miejsce opada zimna woda z góry. Prąd konwekcyjny szybko miesza i ogrzewa całą objętość wody. Gdyby grzałka znajdowała się u góry, ogrzana, rzadsza woda pozostałaby przy powierzchni i nie opadałaby w dół – konwekcja by nie ruszyła. Ponieważ woda słabo przewodzi ciepło, górna warstwa zaczęłaby wrzeć, podczas gdy woda na dnie pozostałaby chłodna.'
```

```reveal
title: Zadanie 2 – bezpieczeństwo w zadymionym pokoju
prompt: 'Strażacy uczą, że podczas pożaru w zadymionym pomieszczeniu należy poruszać się jak najniżej, blisko podłogi. Wyjaśnij to zalecenie za pomocą fizyki konwekcji.'
hint: 'Jaką temperaturę i gęstość mają gorące spaliny i dym powstające w ogniu?'
answer: 'Gorące gazy spalinowe i dym mają bardzo wysoką temperaturę, więc silnie się rozszerzają i mają znacznie mniejszą gęstość niż chłodniejsze powietrze w pokoju. Wskutek konwekcji gorący, trujący dym unosi się pod sufit i tam tworzy gęstą chmurę. Przy samej podłodze najdłużej utrzymuje się warstwa chłodniejszego, gęstszego i mniej zadymionego powietrza, którym łatwiej oddychać.'
```

## Sprawdź się

```quiz
title: Konwekcja i pokazy laboratoryjne
questions:
  - question: 'Dlaczego ogrzane powietrze nad grzejnikiem unosi się do góry?'
    options:
      - text: 'bo podczas ogrzewania ubywa z niego cząsteczek i maleje jego masa'
        feedback: 'Masa danej porcji powietrza się nie zmienia – zmienia się jej objętość, bo cząsteczki odsuwają się od siebie.'
      - text: 'bo rozszerza się, jego gęstość maleje, więc siła wyporu chłodniejszego powietrza wypycha je w górę'
        correct: true
      - text: 'bo gorące cząsteczki przestają być przyciągane przez Ziemię'
        feedback: 'Grawitacja działa na wszystkie cząsteczki tak samo niezależnie od ich temperatury. Ruch w górę wywołuje siła wyporu.'
      - text: 'bo grzejnik przyciąga tylko zimne powietrze, a odpycha ciepłe'
        feedback: 'Grzejnik nie odpycha powietrza. O kierunku ruchu decyduje różnica gęstości i prawo Archimedesa.'
    explanation: 'Ogrzane powietrze zwiększa objętość $V$ przy tej samej masie $m$, więc jego gęstość $\rho = \frac{m}{V}$ maleje. Chłodniejsze, gęstsze otoczenie wypycha je w górę siłą wyporu większą od ciężaru.'
  - question: 'W którym zestawie ośrodków konwekcja zachodzi swobodnie?'
    options:
      - text: 'w żelaznym pręcie i w próżni'
        feedback: 'W ciele stałym cząsteczki nie mogą zmieniać swoich miejsc, a w próżni w ogóle nie ma cząsteczek.'
      - text: 'w szkle i w drewnie'
        feedback: 'Oba materiały to ciała stałe – ciepło może przez nie wędrować tylko przez przewodnictwo.'
      - text: 'w wodzie i w powietrzu'
        correct: true
      - text: 'w miedzianym drucie i w powietrzu'
        feedback: 'W powietrzu konwekcja zachodzi, ale w stałym miedzianym drucie – nie.'
    explanation: 'Konwekcja polega na przemieszczaniu się całych porcji substancji, dlatego zachodzi wyłącznie w płynach, czyli w cieczach i gazach.'
  - question: 'Którędy i dlaczego wieje bryza lądowa w pogodną, letnią noc?'
    options:
      - text: 'od lądu w stronę morza, bo ląd stygnie szybciej i cieplejsze powietrze unosi się teraz nad wodą'
        correct: true
      - text: 'od morza w stronę lądu, bo nocą piasek jest gorętszy niż woda'
        feedback: 'To sytuacja z upalnego dnia – wtedy powstaje bryza morska. W nocy ląd oddaje ciepło szybciej niż woda.'
      - text: 'od morza w stronę lądu, bo w nocy nie działa siła wyporu'
        feedback: 'Siła wyporu działa przez całą dobę – w nocy po prostu zmienia się miejsce, w którym powietrze jest cieplejsze.'
      - text: 'w nocy bryza nigdy nie powstaje, bo nie świeci Słońce'
        feedback: 'Do konwekcji wystarczy różnica temperatur między morzem a lądem. W nocy woda jest cieplejsza niż wychłodzony ląd.'
    explanation: 'W nocy ląd ochładza się szybciej od morza. Cieplejsze powietrze znad wody unosi się w górę, a chłodniejsze napływa na jego miejsce od strony lądu – to bryza lądowa.'
  - question: 'W pokazie ze zlewką podgrzewaną od dołu na dno kładziemy kryształek barwnika. Jaka jest rola tego barwnika?'
    options:
      - text: 'zwiększa gęstość wody, żeby w ogóle mogła powstać konwekcja'
        feedback: 'Konwekcja w podgrzewanej wodzie zachodzi także bez żadnego barwnika.'
      - text: 'przyspiesza gotowanie wody przy mniejszym płomieniu'
        feedback: 'Mały kryształek barwnika nie wpływa odczuwalnie na szybkość ogrzewania wody.'
      - text: 'zapobiega pęknięciu szklanej zlewki nad płomieniem'
        feedback: 'Przed pęknięciem chroni szkło żaroodporne i siatka na statywie, nie barwnik.'
      - text: 'uwidacznia kierunek ruchu przezroczystych warstw wody w prądzie konwekcyjnym'
        correct: true
    explanation: 'Czysta woda jest przezroczysta, więc nie widać w niej przepływu. Barwna smuga porusza się razem z ogrzaną wodą i pokazuje pełną pętlę prądu konwekcyjnego.'
  - question: 'Dlaczego po dodaniu kropli płynu do naczyń pływający na wodzie stalowy spinacz od razu tonie?'
    options:
      - text: 'bo płyn zwiększa masę spinacza'
        feedback: 'Masa stalowego spinacza w ogóle się nie zmienia.'
      - text: 'bo płyn osłabia przyciąganie między cząsteczkami wody i zmniejsza napięcie powierzchniowe'
        correct: true
      - text: 'bo płyn wywołuje w miseczce silny prąd konwekcyjny w dół'
        feedback: 'W zimnej miseczce nie ma źródła ciepła ani konwekcji. Kluczowa jest zmiana na samej powierzchni wody.'
      - text: 'bo płyn zmniejsza gęstość stali poniżej gęstości wody'
        feedback: 'Stal nadal ma gęstość ok. $7{,}8\ \text{g/cm}^3$ i nie zmienia swoich właściwości.'
    explanation: 'Spinacz utrzymywał się na wodzie dzięki napięciu powierzchniowemu (siłom spójności cząsteczek wody). Detergent osłabia te siły, „błona” powierzchniowa słabnie i gęstszy od wody spinacz tonie.'
```

## Podsumowanie

- **Konwekcja** to przekazywanie ciepła przez ruch całych porcji cieczy lub gazu: ogrzany płyn rozszerza się, jego gęstość $\rho = \frac{m}{V}$ maleje i siła wyporu chłodniejszego otoczenia wypycha go ku górze, tworząc **prąd konwekcyjny**.
- Konwekcja zachodzi **wyłącznie w cieczach i gazach**. W ciałach stałych cząsteczki mają stałe miejsca (działa tam przewodnictwo), a w próżni nie ma żadnych cząsteczek (energia dociera ze Słońca przez promieniowanie).
- Zasada konwekcji wyjaśnia ustawienie grzejników i grzałek nisko, a klimatyzatorów i zamrażalników wysoko, a także powstawanie bryzy morskiej i lądowej oraz kominów termicznych.
- W pokazie laboratoryjnym barwnik w podgrzewanej od dołu wodzie i wirująca spirala nad grzejnikiem uwidaczniają prąd konwekcyjny.
- Stalowy spinacz leży na powierzchni wody dzięki **napięciu powierzchniowemu** (siłom spójności między cząsteczkami wody), a kropla detergentu osłabia te siły – dlatego spinacz tonie, a pieprz ucieka ku brzegom talerza.
