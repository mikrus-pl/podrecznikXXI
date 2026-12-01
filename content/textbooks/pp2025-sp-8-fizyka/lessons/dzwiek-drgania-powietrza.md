---
title: "Dźwięk: drgania, które słyszymy"
requirements: ["VIII.5"]
minutes: 45
status: szkic
goals:
  - udowodnisz na prostych obserwacjach, że każde źródło dźwięku drga,
  - opiszesz dźwięk w powietrzu jako falę podłużną złożoną z zagęszczeń i rozrzedzeń,
  - wyjaśnisz, dlaczego w próżni (i w kosmosie) panuje całkowita cisza,
  - porównasz prędkość dźwięku w powietrzu, wodzie i stali oraz wykorzystasz regułę burzy.
keywords: [dźwięk, fala dźwiękowa, źródło dźwięku, zagęszczenie, rozrzedzenie, próżnia, prędkość dźwięku, kamerton]
---

## Dotknij gardła i powiedz „aaaa”

Przyłóż delikatnie dwa palce do przedniej części szyi i zacznij głośno mruczeć: „mmmm…” albo „aaaa…”. Czujesz wyraźne mrowienie pod skórą? Teraz zamilknij – mrowienie znika natychmiast! W Twojej krtani drgają **fałdy głosowe**.

A teraz sprawdź inne przedmioty wokół siebie:
- szarpnij strunę gitary – widać, jak rozmazuje się w powietrzu, a gdy przyłożysz do niej palec i zatrzymasz drgania, dźwięk momentalnie gaśnie;
- połóż dłoń lekko na obudowie grającego głośnika (albo rozsyp na jego membranie kilka ziarenek soli) – membrana pulsuje, a sól podskakuje w rytm muzyki;
- uderz metalowy **kamerton** (widełki stroikowe używane przez muzyków i fizyków) i zanurz jego końcówki w szklance z wodą – woda nagle tryska drobnymi kropelkami, mimo że gołym okiem prawie nie widać ruchu metalu!

Za każdym razem obserwacja prowadzi do jednego, prostego wniosku: **każde źródło dźwięku drga**. Gdy drgania ustają – nastaje cisza.

## Jak drganie wędruje przez powietrze?

Powietrze w pokoju wydaje się puste i przezroczyste, ale w rzeczywistości jest wypełnione miliardami niewidocznych cząsteczek gazów. Kiedy membrana głośnika (albo struna gitary) zaczyna drgać, wprawia w ruch powietrze tuż obok siebie – dokładnie tak samo, jak dłoń popychająca koniec sprężyny Slinky z poprzedniej lekcji!

Zobacz to w ogromnym powiększeniu i w zwolnionym tempie – najpierw jedno pchnięcie membrany, potem całą falę.

```scene
model: fizyka/dzwonek-pod-kloszem
title: Powietrze między głośnikiem a uchem
caption: 'Model w ogromnym powiększeniu i zwolnieniu: kropki to cząsteczki powietrza (pomijamy ich bezładny ruch cieplny). Przejdź kroki, a potem złap miedzianą membranę i porusz nią w lewo i w prawo.'
height: 400
params: { klosz: false }
controls:
  - id: ruch
    label: Membrana
    type: choice
    options: [{ value: stoi, label: stoi }, { value: wprzod, label: w przód }, { value: wtyl, label: w tył }, { value: drga, label: drga }]
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
  - { id: pasma, label: Zaznacz zagęszczenia, type: toggle, value: false }
steps:
  - title: Powietrze to cząsteczki
    text: Z lewej miedziana **membrana głośnika**, z prawej **ucho** z błoną bębenkową (biała kreska). Między nimi powietrze – kropki to jego cząsteczki, rozłożone równomiernie. Trzy pomalowaliśmy na niebiesko, żeby łatwiej je śledzić.
    state: { ruch: stoi, zwolnij: false, pasma: false }
  - title: Membrana pcha – zagęszczenie
    text: Membrana wysuwa się w przód i ściska najbliższe cząsteczki. Powstaje **zagęszczenie** – limonkowe pasmo. Popchnięte cząsteczki popychają sąsiadów, więc pasmo samo biegnie dalej, aż do ucha.
    state: { ruch: wprzod, zwolnij: true, pasma: true }
  - title: Membrana się cofa – rozrzedzenie
    text: Teraz membrana cofa się. Cząsteczki przy niej mają więcej miejsca – powstaje **rozrzedzenie**, które biegnie tą samą drogą co zagęszczenie.
    state: { ruch: wtyl, zwolnij: true, pasma: true }
  - title: Raz za razem – fala
    text: Membrana drga bez przerwy. Zagęszczenia i rozrzedzenia wychodzą jedno za drugim i biegną w stronę ucha (limonkowa strzałka). To jest **fala dźwiękowa**.
    state: { ruch: drga, zwolnij: false, pasma: true }
  - title: Cząsteczki zostają na miejscu
    text: Śledź niebieskie cząsteczki. Każda kołysze się w przód i w tył wokół swojej kreski – **wzdłuż** kierunku biegu fali – i nigdzie nie odlatuje. Wędruje samo zaburzenie. Taką falę nazywamy **podłużną**.
    focus: czasteczka
    state: { ruch: drga, zwolnij: true, pasma: false }
  - title: Ucho odbiera drgania
    text: Zagęszczenia i rozrzedzenia docierają do **błony bębenkowej** i kołyszą nią w tym samym rytmie, w jakim drga membrana. Słupki w prawym dolnym rogu pokazują, że dźwięk dotarł.
    state: { ruch: drga, zwolnij: false, pasma: true }
  - title: Twoja kolej
    text: Złap membranę i porusz nią – raz powoli, raz gwałtownie. Każdy ruch wysyła do ucha własne zaburzenie. Możesz też wybrać „drga” i włączyć cichy **dźwięk** przyciskiem w rogu sceny.
    state: { ruch: stoi, zwolnij: false, pasma: true }
parts:
  - id: zrodlo
    name: Membrana głośnika
    text: Drga w przód i w tył i popycha powietrze tuż przed sobą. Każde źródło dźwięku drga. Gdy membrana stoi, możesz ją przeciągać palcem.
  - id: powietrze
    name: Cząsteczki powietrza
    text: W modelu są ogromnie powiększone i stoją spokojnie. Naprawdę bez przerwy bezładnie się poruszają, a ruch wywołany przez falę nakłada się na ten bezład.
  - id: czasteczka
    name: Śledzona cząsteczka
    text: Kreska pod spodem pokazuje jej miejsce spoczynku. Cząsteczka kołysze się wokół niego w przód i w tył – naprawdę o ułamek milimetra – i nie wędruje razem z falą.
  - id: zageszczenie
    name: Zagęszczenie i rozrzedzenie
    text: Limonkowe pasmo to miejsce, w którym cząsteczki są ściśnięte, czyli **zagęszczenie**. Między pasmami jest ich mniej – to **rozrzedzenie**. Pasma biegną, cząsteczki zostają.
  - id: kierunek
    name: Kierunek biegu fali
    text: Fala biegnie od źródła do ucha i niesie **energię**. Cząsteczki drgają wzdłuż tej samej linii – dlatego falę nazywamy podłużną.
  - id: ucho
    name: Ucho
    text: Biała kreska to **błona bębenkowa**. Fala kołysze nią tak samo, jak membrana kołysała powietrzem – tylko z opóźnieniem, bo fala musiała dobiec.
```

```steps
title: Podróż fali dźwiękowej z głośnika do ucha
steps:
  - icon: 🔊
    title: 1. Membrana popycha powietrze (zagęszczenie)
    text: 'Gdy membrana głośnika wychyla się do przodu, ściska sąsiednie cząsteczki powietrza blisko siebie. Powstaje strefa większego ciśnienia – **zagęszczenie**.'
  - icon: 💨
    title: 2. Membrana cofa się (rozrzedzenie)
    text: 'Ułamek sekundy później membrana cofa się. Cząsteczki mają teraz więcej wolnego miejsca – powstaje strefa mniejszego ciśnienia, czyli **rozrzedzenie**.'
  - icon: 〰️
    title: 3. Pchnięcie biegnie dalej jak fala podłużna
    text: 'Ściśnięte cząsteczki zderzają się z sąsiadami i przekazują pchnięcie dalej, a same wracają w pobliże swojego miejsca. Przez pokój mkną naprzemienne zagęszczenia i rozrzedzenia – to **fala podłużna**!'
  - icon: 👂
    title: 4. Odbiór w uchu
    text: 'Kolejne zagęszczenia i rozrzedzenia docierają do ucha i delikatnie popychają **błonę bębenkową** tam i z powrotem w tym samym rytmie. Przez kosteczki słuchowe i nerw sygnał trafia do mózgu – słyszysz dźwięk!'
done: Widzę teraz dźwięk w powietrzu!
```

```callout
kind: definicja
title: Fala dźwiękowa (dźwięk)
text: '**Dźwięk** to fala mechaniczna rozchodząca się w ośrodku sprężystym (gazie, cieczy lub ciele stałym). W powietrzu i innych gazach dźwięk jest **falą podłużną** – wędrującymi naprzemiennie **zagęszczeniami** i **rozrzedzeniami** cząsteczek.'
```

```callout
kind: uwaga
title: Powietrze nie leci od głośnika do ucha!
text: 'Kiedy kolega woła z drugiego końca boiska, cząsteczki powietrza z jego ust **nie przelatują** do Twojego ucha. Każda cząsteczka drga tylko o ułamek milimetra w przód i w tył – dokładnie tak, jak zwoje sprężyny Slinky. Wędruje wyłącznie fala zagęszczeń i rozrzedzeń, czyli zaburzenie i energia!'
```

## Czy w kosmosie słychać wybuchy? Dzwonek pod kloszem

Skoro dźwięk to wędrujące zagęszczenia i rozrzedzenia cząsteczek ośrodka, to postawmy hipotezę: **co się stanie, jeśli zabierzemy całe powietrze wokół źródła dźwięku?**

Zanim przeczytasz, jak to doświadczenie wygląda w szkolnej pracowni, przeprowadź je w modelu.

```scene
model: fizyka/dzwonek-pod-kloszem
title: Dzwonek pod kloszem – ile powietrza, tyle dźwięku
caption: 'U góry doświadczenie, u dołu zbliżenie drogi od dzwonka do ucha (ruch zwolniony, cząsteczki ogromnie powiększone, bez bezładnego ruchu cieplnego). Przejdź kroki, a potem przejmij pompę – przesuwaj suwak powietrza.'
height: 480
controls:
  - { id: powietrze, label: Powietrze pod kloszem, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: dzwoni, label: Dzwonek włączony, type: toggle, value: false }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
  - { id: pasma, label: Zaznacz zagęszczenia, type: toggle, value: false }
steps:
  - title: Klosz pełen powietrza
    text: Pod szklanym **kloszem** wisi na nitkach dzwonek elektryczny. Szare kropki to cząsteczki powietrza – pod kloszem jest ich tyle samo co na zewnątrz (manometr pompy pokazuje 100%). Na dole **zbliżenie** drogi od czaszy dzwonka do ucha.
    state: { powietrze: 100, dzwoni: false, zwolnij: false, pasma: false }
  - title: Dzwonek dzwoni
    text: Młoteczek uderza w czaszę, czasza drga i popycha powietrze. Zagęszczenia (limonkowe pasma) biegną przez powietrze pod kloszem i trącają szkło, a szkło przekazuje drgania powietrzu na zewnątrz. Po chwili fala dociera do ucha – **słychać głośno**.
    state: { powietrze: 100, dzwoni: true, zwolnij: false, pasma: true }
  - title: Powietrze drga w miejscu
    text: Niebieskie cząsteczki kołyszą się wokół swoich kresek. Żadna nie przelatuje od dzwonka do ucha – przez szkło i tak by nie przeszła. Wędruje samo **zaburzenie**.
    focus: czasteczka
    state: { powietrze: 100, dzwoni: true, zwolnij: true, pasma: false }
  - title: Pompa zabiera powietrze
    text: Pod kloszem zostało 40% cząsteczek. Czasza drga tak samo mocno jak przedtem, ale ma mniej cząsteczek do popychania, więc szkło dostaje słabsze pchnięcia. Fala na zewnątrz słabnie – dźwięk jest **cichszy**.
    state: { powietrze: 40, dzwoni: true, zwolnij: false, pasma: true }
  - title: Prawie próżnia
    text: Zostało 5% powietrza. Nieliczne cząsteczki ledwo trącają szkło. Młoteczek uderza jak przedtem, a do ucha dociera już tylko ślad dźwięku.
    state: { powietrze: 5, dzwoni: true, zwolnij: false, pasma: true }
  - title: Próżnia – cisza
    text: Pod kloszem nie ma już czego zagęszczać ani rozrzedzać. Czasza drga w pustce, szkło stoi, powietrze na zewnątrz jest spokojne. **Widać**, że dzwonek dzwoni – ale nic nie **słychać**.
    state: { powietrze: 0, dzwoni: true, zwolnij: false, pasma: true }
  - title: Wpuszczamy powietrze
    text: Otwieramy zawór. Cząsteczki wracają pod klosz, fala znów ma czym biec – dźwięk wraca. Dźwięk potrzebuje **ośrodka**.
    state: { powietrze: 100, dzwoni: true, zwolnij: false, pasma: true }
  - title: Twoja kolej
    text: Przesuwaj suwak powietrza i patrz na słupki przy uchu. Jeśli chcesz, włącz cichy **dźwięk** przyciskiem w rogu sceny – będzie cichł razem z ubywaniem powietrza.
    state: { dzwoni: true, zwolnij: false, pasma: false }
parts:
  - id: dzwonek
    name: Dzwonek elektryczny
    text: Młoteczek uderza w metalową **czaszę** kilkanaście razy na sekundę, a czasza drga. W zbliżeniu czasza to miedziana ściana z lewej – gdy dzwonek jest wyłączony, możesz ją przeciągać palcem.
  - id: nitki
    name: Nitki
    text: Dzwonek wisi na miękkich nitkach, żeby drgania nie uciekały do talerza pompy i dalej przez stół. Jedyną drogą dla dźwięku zostaje wtedy powietrze pod kloszem.
  - id: klosz
    name: Szklany klosz
    text: Szczelnie przykrywa dzwonek. Samo szkło przenosi drgania – powietrze trąca je od środka, a ono trąca powietrze na zewnątrz. W zbliżeniu to jasny pasek pośrodku.
  - id: pompa
    name: Pompa próżniowa z manometrem
    text: Wysysa powietrze spod klosza. Manometr pokazuje, ile go zostało – 100% to zwykłe powietrze w klasie, a 0% to **próżnia**.
  - id: powietrze
    name: Powietrze pod kloszem
    text: Im mniej cząsteczek, tym słabiej popychają szkło. Gdy nie ma żadnej, czasza nie ma czego zagęszczać – fala nie powstaje.
  - id: otoczenie
    name: Powietrze na zewnątrz
    text: Tutaj cząsteczek jest zawsze tyle samo. Gdy szkło drga, przekazują drgania dalej, aż do ucha.
  - id: czasteczka
    name: Śledzona cząsteczka
    text: Kołysze się w przód i w tył wokół swojej kreski – wzdłuż kierunku biegu fali. Nie wędruje od dzwonka do ucha.
  - id: ucho
    name: Ucho
    text: Błona bębenkowa (biała kreska w zbliżeniu) kołysze się tak, jak dociera do niej fala. Słupki i napis pokazują, ile słychać.
```

Można to sprawdzić w słynnym szkolnym doświadczeniu z **dzwonkiem elektrycznym pod szklanym kloszem** połączonym z pompą próżniową:

1. Zaczynamy z kloszem pełnym powietrza. Dzwonek jest włączony: **widać**, jak młoteczek uderza o czaszę, i **słychać** wyraźny, głośny dzwonek.
2. Włączamy pompę próżniową, która stopniowo wypompowuje powietrze spod klosza. Dźwięk staje się coraz cichszy i słabszy, mimo że młoteczek nadal uderza o dzwonek dokładnie tak samo energicznie!
3. Gdy pod kloszem powstaje niemal całkowita **próżnia**, zapada **cisza** – widzimy drgający dzwonek, ale nic nie słyszymy (dzwonek wisi na miękkich nitkach, żeby drgania nie uciekały przez podstawkę).
4. Otwieramy zawór i wpuszczamy powietrze z powrotem – dźwięk natychmiast wraca!

Hipoteza się potwierdza: **dźwięk bezwzględnie potrzebuje ośrodka materialnego. W próżni dźwięk się nie rozchodzi.**

```callout
kind: ciekawostka
title: Dlaczego wybuchy w filmach science-fiction są niemożliwe?
text: 'W filmach kosmicznych wybuchające statki huczą aż drżą fotele w kinie. W prawdziwej przestrzeni kosmicznej panuje jednak prawie idealna **próżnia**. Nawet gigantyczny wybuch w kosmosie odbyłby się w absolutnej ciszy! Dlatego astronauci na spacerze kosmicznym rozmawiają ze sobą wyłącznie przez radio (fale radiowe to fale elektromagnetyczne, które nie potrzebują powietrza) – albo mogą usłyszeć drgania tylko wtedy, gdy zetkną ze sobą swoje hełmy!'
```

## Jak szybko biegnie dźwięk? Powietrze, woda, stal i burza

Czy dźwięk wędruje tylko w powietrzu? Skądże! Spróbuj kiedyś na basenie zanurzyć uszy pod wodę i posłuchać, jak ktoś uderza o siebie dwoma kamykami albo klaszcze pod wodą – słychać zaskakująco głośno i wyraźnie. A gdy przyłożysz ucho do długiego drewnianego blatu stołu, kiedy ktoś delikatnie stuka ołówkiem na drugim jego końcu, usłyszysz stukot przez stół znacznie głośniej niż przez powietrze!

Co więcej, w cieczach i ciałach stałych dźwięk biegnie **znacznie szybciej** niż w powietrzu. Dlaczego? Ponieważ w wodzie i w stali cząsteczki są upakowane o wiele ciaśniej i silniej na siebie oddziałują, więc przekazują sobie pchnięcie błyskawicznie!

| Ośrodek | Prędkość dźwięku (w przybliżeniu) | Jaką drogę pokonuje w $1\ \text{s}$? |
|---|---|---|
| Powietrze ($20\ ^\circ\text{C}$) | $340\ \text{m/s}$ | ok. $3{,}5$ długości boiska piłkarskiego |
| Woda | $1500\ \text{m/s}$ | $1{,}5\ \text{km}$ (ponad $4$ razy szybciej niż w powietrzu) |
| Drewno (np. sosna) | ok. $3500\ \text{m/s}$ | $3{,}5\ \text{km}$ (ok. $10$ razy szybciej) |
| Stal | ok. $5000\ \text{m/s}$ | $5\ \text{km}$ (prawie $15$ razy szybciej!) |
| Próżnia | nie rozchodzi się | $0\ \text{m}$ – całkowita cisza |

### Reguła 3 sekund – jak daleko jest burza?

Każdy zna to zjawisko z letniego popołudnia: najpierw na niebie pojawia się oślepiająca błyskawica, a dopiero po kilku sekundach słychać grzmot. Dlaczego nie jednocześnie?

Błyskawica i grzmot powstają w **tej samej chwili** – piorun błyskawicznie rozgrzewa powietrze, które gwałtownie się rozszerza i wysyła potężną falę dźwiękową. Jednak światło biegnie z niewyobrażalną prędkością ($300\ 000\ \text{km/s}$), więc widzimy błysk niemal natychmiast. Tymczasem dźwięk grzmotu wlecze się w powietrzu z prędkością ok. $340\ \text{m/s}$.

Policzmy, ile czasu potrzebuje dźwięk na pokonanie $1\ \text{km}$ ($1000\ \text{m}$):

$$
3 \cdot 340\ \text{m} = 1020\ \text{m} \approx 1\ \text{km}
$$

Stąd bierze się niezwykle przydatna **reguła 3 sekund**: policz sekundy między błyskiem a grzmotem i **podziel przez 3** – dostaniesz przybliżoną odległość burzy w kilometrach! Na przykład $6\ \text{s}$ opóźnienia oznacza, że piorun uderzył około $2\ \text{km}$ stąd.

```callout
kind: wskazowka
title: Domowe doświadczenie – stół przewodzi dźwięk!
text: 'Połóż płasko ucho na drewnianym stole lub biurku. Poproś kogoś, by na drugim końcu blatu bardzo lekko podrapał paznokciem albo delikatnie zastukał ołówkiem. Porównaj, jak głośno słyszysz ten sam dźwięk, gdy podniesiesz głowę i słuchasz tylko przez powietrze! Ciało stałe przekazuje drgania o wiele skuteczniej i szybciej.'
```

## Ćwiczenia i zadania

```order
task: Ułóż w poprawnej kolejności etapy powstawania i odbioru dźwięku kamertonu.
items:
  - 'Uderzenie gumowym młoteczkiem wprawia ramiona kamertonu w szybkie drgania.'
  - 'Drgające ramiona naprzemiennie ściskają i rozrzedzają powietrze wokół siebie.'
  - 'Fala zagęszczeń i rozrzedzeń wędruje przez pokój z prędkością ok. 340 m/s.'
  - 'Zagęszczenia i rozrzedzenia wprawiają w drgania błonę bębenkową w uchu.'
  - 'Sygnał z ucha trafia do mózgu i słyszymy czysty dźwięk.'
```

```reveal
title: Zadanie 1 – jak daleko uderzył piorun?
prompt: 'Podczas burzy między błyskiem pioruna a usłyszeniem grzmotu upłynęło $9\ \text{s}$. Przyjmij, że prędkość dźwięku w powietrzu wynosi $340\ \text{m/s}$. Oblicz dokładną odległość miejsca uderzenia pioruna (w metrach) i porównaj ją z szybkim oszacowaniem z reguły 3 sekund.'
hint: 'Droga to prędkość razy czas: $s = v \cdot t$. W regule 3 sekund podziel czas przez $3$.'
intro: 'Dane: czas między błyskiem a grzmotem $t = 9\ \text{s}$, prędkość dźwięku w powietrzu $v = 340\ \text{m/s}$. Szukane: dokładna odległość $s$, oszacowanie z reguły 3 sekund i różnica między nimi.'
parts:
  - label: 'a) Dokładna odległość'
    task: 's = v \cdot t'
    idea: 'Błysk widzimy niemal natychmiast, a grzmot, który powstał w tej samej chwili, biegnie do nas $9\ \text{s}$. Dźwięk przebiega w każdej sekundzie po $340\ \text{m}$, więc drogę dostajemy, mnożąc prędkość przez czas.'
    steps:
      - eq: 's = 340\ \text{m/s} \cdot 9\ \text{s}'
        op: 'Mnożymy $340$ przez $9$'
        why: 'Dźwięk biegnie ze stałą prędkością: w każdej z $9$ sekund przebywa tyle samo, $340\ \text{m}$. Sekundy się skracają – metry na sekundę razy sekundy dają metry.'
      - eq: 's = 3060\ \text{m}'
        op: 'Zamieniamy na kilometry'
        why: '$1\ \text{km} = 1000\ \text{m}$, więc dzielimy przez $1000$ – przecinek przesuwa się o trzy miejsca w lewo.'
    final: 's = 3060\ \text{m} = 3{,}06\ \text{km}'
  - label: 'b) Oszacowanie z reguły 3 sekund'
    task: '\text{odległość w km} \approx \frac{\text{czas w sekundach}}{3}'
    idea: 'Dźwięk pokonuje ok. $1\ \text{km}$ w $3\ \text{s}$ (bo $3 \cdot 340\ \text{m} = 1020\ \text{m}$). Każde $3$ sekundy opóźnienia to więc mniej więcej kilometr – wystarczy policzyć, ile razy $3\ \text{s}$ mieści się w $9\ \text{s}$.'
    steps:
      - eq: '9\ \text{s} : 3\ \text{s} = 3'
        op: 'Każde $3\ \text{s}$ to ok. $1\ \text{km}$'
        why: 'W $9\ \text{s}$ mieszczą się trzy odcinki po $3\ \text{s}$, a w każdym z nich dźwięk przebiega około kilometra – razem około trzech kilometrów.'
    final: 's \approx 3\ \text{km}'
  - label: 'c) Różnica między wynikami'
    task: '\text{różnica} = \text{wynik dokładny} - \text{oszacowanie}'
    steps:
      - eq: '\text{różnica} = 3060\ \text{m} - 3\ \text{km}'
        op: 'Zamieniamy kilometry na metry'
        why: 'Odejmować można tylko odległości zapisane w tych samych jednostkach: $3\ \text{km} = 3 \cdot 1000\ \text{m} = 3000\ \text{m}$.'
      - eq: '\text{różnica} = 3060\ \text{m} - 3000\ \text{m}'
    final: '\text{różnica} = 60\ \text{m}'
result: 'Dokładna odległość uderzenia pioruna wynosi **$3060\ \text{m}$** (czyli **$3{,}06\ \text{km}$**). Reguła 3 sekund daje **$3\ \text{km}$** – różnica to zaledwie **$60\ \text{m}$**, więc jak na rachunek w pamięci to znakomity wynik!'
```

```reveal
title: Zadanie 2 – wyścig dźwięku w jeziorze i nad jeziorem
prompt: 'Nurek stuka dwoma kamieniami pod wodą w odległości $150\ \text{m}$ od pomostu. Ile czasu potrzebuje dźwięk, żeby pokonać te $150\ \text{m}$ w wodzie ($v = 1500\ \text{m/s}$), a ile w powietrzu ($v = 340\ \text{m/s}$)?'
hint: 'Czas obliczysz ze wzoru $t = \frac{s}{v}$.'
intro: 'Dane: droga $s = 150\ \text{m}$; prędkość dźwięku w wodzie $1500\ \text{m/s}$, w powietrzu $340\ \text{m/s}$. Szukane: czas biegu dźwięku w wodzie i w powietrzu.'
idea: 'Prędkość mówi, ile metrów dźwięk przebiega w każdej sekundzie. Czas to liczba sekund potrzebnych, żeby „uzbierać” całe $150\ \text{m}$ – drogę dzielimy przez prędkość: $t = \frac{s}{v}$.'
parts:
  - label: 'a) W wodzie'
    task: 't_{\text{woda}} = \frac{s}{v_{\text{woda}}}'
    steps:
      - eq: 't_{\text{woda}} = \frac{150\ \text{m}}{1500\ \text{m/s}}'
        op: 'Dzielimy $150$ przez $1500$'
        why: '$150\ \text{m}$ to dziesiąta część drogi, którą dźwięk przebiega w wodzie w ciągu sekundy – potrzebuje więc dziesiątej części sekundy. Metry się skracają, a dzielenie przez „metry na sekundę” daje sekundy.'
    final: 't_{\text{woda}} = 0{,}1\ \text{s}'
  - label: 'b) W powietrzu'
    task: 't_{\text{powietrze}} = \frac{s}{v_{\text{powietrze}}}'
    steps:
      - eq: 't_{\text{powietrze}} = \frac{150\ \text{m}}{340\ \text{m/s}}'
        op: 'Dzielimy i zaokrąglamy do setnych'
        why: 'Droga jest ta sama, ale w powietrzu dźwięk biegnie znacznie wolniej – dzielimy przez mniejszą prędkość, więc czas wychodzi dłuższy.'
    final: 't_{\text{powietrze}} \approx 0{,}44\ \text{s}'
result: 'W wodzie dźwięk pokonuje $150\ \text{m}$ w **$0{,}1\ \text{s}$**, a w powietrzu w ok. **$0{,}44\ \text{s}$** – pod wodą dociera do celu ponad cztery razy szybciej!'
```

```reveal
title: Zadanie 3 – długa metalowa poręcz
prompt: 'Na długim szkolnym korytarzu biegnie metalowa poręcz o długości $100\ \text{m}$. Jedna osoba stuka kluczem w początek poręczy, a druga – stojąc na jej końcu – przykłada ucho do metalu. Czy usłyszy jeden stukot, czy dwa – jeden tuż po drugim? Wyjaśnij dlaczego!'
hint: 'Pomyśl, iloma różnymi ośrodkami fala dźwiękowa biegnie od klucza do słuchacza i jakie ma w nich prędkości.'
intro: 'Dane: długość poręczy $s = 100\ \text{m}$; prędkość dźwięku w stali ok. $5000\ \text{m/s}$, w powietrzu ok. $340\ \text{m/s}$. Szukane: czas dotarcia stukotu przez stal i przez powietrze.'
idea: 'Uderzenie kluczem wysyła falę dźwiękową jednocześnie w głąb metalu i w otaczające powietrze. Obie fale mają do przebycia te same $100\ \text{m}$, ale biegną z różnymi prędkościami – liczymy czas każdej ze wzoru $t = \frac{s}{v}$ i porównujemy.'
parts:
  - label: 'a) Przez stalową poręcz'
    task: 't_{\text{stal}} = \frac{s}{v_{\text{stal}}}'
    steps:
      - eq: 't_{\text{stal}} = \frac{100\ \text{m}}{5000\ \text{m/s}}'
        op: 'Dzielimy $100$ przez $5000$'
        why: '$100\ \text{m}$ to pięćdziesiąta część drogi, którą dźwięk przebiega w stali w ciągu sekundy, więc potrzebuje na nią $\frac{1}{50}$ sekundy, czyli $0{,}02\ \text{s}$.'
    final: 't_{\text{stal}} = 0{,}02\ \text{s}'
  - label: 'b) Przez powietrze'
    task: 't_{\text{powietrze}} = \frac{s}{v_{\text{powietrze}}}'
    steps:
      - eq: 't_{\text{powietrze}} = \frac{100\ \text{m}}{340\ \text{m/s}}'
        op: 'Dzielimy i zaokrąglamy do setnych'
        why: 'W powietrzu cząsteczki są dużo dalej od siebie niż w stali i wolniej przekazują sobie pchnięcie, więc dźwięk biegnie wolniej – ta sama droga zajmuje mu więcej czasu.'
    final: 't_{\text{powietrze}} \approx 0{,}29\ \text{s}'
result: 'Usłyszy **dwa stukoty**! Pierwszy dotrze błyskawicznie przez stalową poręcz (już po **$0{,}02\ \text{s}$**), a ułamek sekundy później (po ok. **$0{,}29\ \text{s}$**) dotrze drugi – ten sam dźwięk, który wędrował wolniej przez powietrze.'
```

## Sprawdź się

```quiz
title: Sprawdź się – dźwięk jako fala mechaniczna
questions:
  - question: 'Co jest wspólną cechą każdego źródła dźwięku (struny, głośnika, krtani, kamertonu)?'
    options:
      - text: 'Wykonuje drgania.'
        correct: true
      - text: 'Musi być zrobione z metalu.'
        feedback: 'Fałdy głosowe, powietrze we flecie czy membrana bębna nie są metalowe, a wytwarzają dźwięk.'
      - text: 'Musi świecić.'
        feedback: 'Źródła dźwięku nie muszą świecić – wystarczy, że drgają.'
    explanation: 'Każde źródło dźwięku drga i przekazuje te drgania cząsteczkom otaczającego ośrodka.'
  - question: 'Jakim rodzajem fali jest dźwięk rozchodzący się w powietrzu?'
    options:
      - text: 'falą mechaniczną podłużną (zagęszczenia i rozrzedzenia)'
        correct: true
      - text: 'falą poprzeczną (grzbiety i doliny)'
        feedback: 'W gazach cząsteczki mogą przekazywać drgania tylko przez ściskanie i rozrzedzanie wzdłuż kierunku biegu fali.'
      - text: 'strumieniem powietrza lecącym z prędkością 340 m/s'
        feedback: 'Gdyby powietrze pędziło 340 m/s, każda rozmowa byłaby potężniejszym huraganem niż tornado! Cząsteczki tylko drgają w miejscu.'
    explanation: 'W powietrzu dźwięk to fala podłużna: naprzemienne zagęszczenia i rozrzedzenia powietrza.'
  - question: 'Co się stanie w doświadczeniu z dzwonkiem elektrycznym pod kloszem, gdy wypompujemy z niego powietrze?'
    options:
      - text: 'Młoteczek nadal uderza o dzwonek, ale przestajemy słyszeć dźwięk.'
        correct: true
      - text: 'Młoteczek natychmiast przestaje się poruszać.'
        feedback: 'Prąd w dzwonku nadal płynie i młoteczek drga – po prostu nie ma powietrza, które przeniosłoby drgania na zewnątrz.'
      - text: 'Dźwięk staje się głośniejszy, bo powietrze go nie hamuje.'
        feedback: 'Powietrze nie hamuje dźwięku – to właśnie dzięki niemu dźwięk może się rozchodzić!'
    explanation: 'Bez powietrza (w próżni) drgania dzwonka nie mają się w czym rozchodzić, więc zapada cisza.'
  - question: 'W którym z wymienionych ośrodków dźwięk rozchodzi się NAJSZYBCIEJ?'
    options:
      - text: 'w stali'
        correct: true
      - text: 'w wodzie'
        feedback: 'W wodzie dźwięk jest szybki (ok. 1500 m/s), ale w ciele stałym takim jak stal biegnie jeszcze ponad 3 razy szybciej (ok. 5000 m/s).'
      - text: 'w powietrzu'
        feedback: 'W powietrzu cząsteczki są daleko od siebie, więc dźwięk biegnie najwolniej (ok. 340 m/s).'
      - text: 'w próżni'
        feedback: 'W próżni dźwięk w ogóle się nie rozchodzi!'
    explanation: 'Największą prędkość dźwięk osiąga w ciałach stałych (stal: ok. 5000 m/s), mniejszą w cieczach (woda: ok. 1500 m/s), a najmniejszą w gazach (powietrze: ok. 340 m/s).'
  - question: 'Błyskawicę widać od razu, a grzmot słychać po 12 sekundach. W jakiej przybliżonej odległości uderzył piorun?'
    options:
      - text: 'ok. 4 km'
        correct: true
      - text: 'ok. 36 km'
        feedback: 'Czas w sekundach dzielimy przez 3, a nie mnożymy (dźwięk potrzebuje ok. 3 s na każdy kilometr).'
      - text: 'ok. 12 km'
        feedback: 'Dźwięk nie biegnie 1 km w 1 sekundę, lecz ok. 340 m w 1 sekundę – na 1 km potrzebuje 3 sekund.'
    explanation: |
      Według reguły $3$ sekund dzielimy czas opóźnienia przez $3$:

      $$
      12 : 3 = 4\ \text{km}
      $$

      Sprawdzenie dokładnym wzorem $s = v \cdot t$:

      $$
      s = 340\ \text{m/s} \cdot 12\ \text{s} = 4080\ \text{m}
      $$

      To ok. $4{,}1\ \text{km}$, czyli niemal dokładnie $4\ \text{km}$.
```

## Podsumowanie

- **Każde źródło dźwięku drga** – struna, membrana głośnika, fałdy głosowe, ramiona kamertonu.
- W powietrzu dźwięk rozchodzi się jako **fala podłużna**: wędrujące **zagęszczenia i rozrzedzenia** cząsteczek, które same drgają w miejscu.
- Dźwięk jest falą mechaniczną, więc wymaga **ośrodka materialnego** – w **próżni** (i w kosmosie) panuje całkowita cisza.
- Dźwięk biegnie najszybciej w ciałach stałych (stal: ok. $5000\ \text{m/s}$), wolniej w cieczach (woda: ok. $1500\ \text{m/s}$), a najwolniej w gazach (powietrze: ok. $340\ \text{m/s}$).
- Odległość burzy w kilometrach można oszacować, dzieląc liczbę sekund między błyskiem a grzmotem przez $3$.
