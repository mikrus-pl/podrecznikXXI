---
title: "Co przyspiesza reakcję? Temperatura, stężenie, rozdrobnienie i katalizator"
requirements: ["5.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie zderzeń drobin, dlaczego reakcje chemiczne mogą przyspieszać lub zwalniać,'
  - 'przeanalizujesz tabele pomiarów dla temperatury, stężenia, rozdrobnienia i katalizatora oraz sformułujesz wnioski,'
  - 'przewidzisz, jak zmiana jednego z czterech czynników wpłynie na czas i szybkość reakcji,'
  - 'podasz przykłady kontrolowania szybkości reakcji w codziennym życiu, przyrodzie i technice.'
keywords: [szybkość reakcji, temperatura, stężenie substratów, stopień rozdrobnienia, katalizator, zderzenia skuteczne, powierzchnia styku, enzym]
---

## Cztery codzienne zagadki

Dlaczego mleko postawione w lodówce wytrzymuje kilka dni, a zostawione na słońcu kwaśnieje już po kilku godzinach? Dlaczego ognisko rozpala się od cienkich wiórków i gałązek, a nie od grubego pnia? Dlaczego mocniejszy odkamieniacz błyskawicznie usuwa osad w czajniku? I wreszcie – dlaczego woda utleniona ($\text{H}_2\text{O}_2$) stoi spokojnie w butelce przez wiele miesięcy, a polana na skaleczone kolano albo na plasterek surowego ziemniaka w sekundę zamienia się w gęstą pianę?

Wszystkie cztery zagadki mają jedną wspólną odpowiedź. Kryje się ona w mikroświecie – w tym, jak **zderzają się ze sobą drobiny substratów**.

## Dlaczego reakcja w ogóle przyspiesza?

Wyobraź sobie, że masz koszyk orzechów włoskich, które trzeba rozłupać, rzucając nimi o ścianę. Żeby orzech pękł, muszą wydarzyć się dwie rzeczy:
1. orzech musi **trafić** w ścianę (dochodzi do zderzenia),
2. musi uderzyć **wystarczająco mocno** (przekroczyć pewien próg energii – słabe muśnięcie nic nie da).

Z drobinami substratów jest dokładnie tak samo! Aby doszło do reakcji chemicznej, drobiny muszą się **zderzyć**, a ich zderzenie musi mieć **wystarczająco dużą energię**, by rozerwać stare wiązania i utworzyć nowe. Takie udane spotkania nazywamy **zderzeniami skutecznymi**.

```callout
kind: zapamietaj
title: Klucz do zrozumienia wszystkich czterech czynników
text: 'Reakcja chemiczna przebiega tym szybciej, im **częściej** dochodzi do zderzeń drobin substratów i im większa część tych zderzeń ma **wystarczającą energię** (jest skuteczna). Każdy z czterech czynników wpływa właśnie na liczbę albo skuteczność tych zderzeń!'
```

Przyjrzyjmy się po kolei wszystkim czterem czynnikom – na wynikach prawdziwych pomiarów laboratoryjnych!

## Czynnik 1 – Temperatura

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: Temperatura a zderzenia drobin
caption: 'Wybierz temperaturę wody, naciśnij **Start** i porównaj czasy zaniku tabletki. Czasy pochodzą z tabeli w lekcji, czas w animacji biegnie szybciej. W powiększeniu różnice prędkości drobin są przesadzone, a drobiny nie są w skali.'
height: 460
params: { doswiadczenie: temperatura }
controls:
  - id: temperatura
    label: Temperatura wody
    type: choice
    options: [{ value: 10, label: "10 °C" }, { value: 20, label: "20 °C" }, { value: 40, label: "40 °C" }, { value: 60, label: "60 °C" }]
    value: 20
steps:
  - title: Zderzenie skuteczne
    text: 'Drobiny uderzają w powierzchnię tabletki. Reakcja zachodzi tylko wtedy, gdy zderzenie ma **dość energii** – takie drobiny mają limonkową obwódkę. Naciśnij **Start**: błysk to zderzenie skuteczne, szary pierścień – zwykłe odbicie.'
    focus: zderzenia
    state: { temperatura: 20 }
  - title: 'Zimna woda: 10 °C'
    text: 'W zimnej wodzie drobiny są wolniejsze i tylko nieliczne mają dość energii (w modelu 1 na 12). Skutecznych zderzeń jest mało, więc tabletka znika dopiero po $120\ \text{s}$. Naciśnij **Start**.'
    state: { temperatura: 10 }
  - title: 'Ciepła woda: 60 °C'
    text: 'W $60^\circ\text{C}$ drobiny pędzą szybciej, zderzają się częściej i mocniej – dość energii ma aż 10 na 12. Tabletka znika po $12\ \text{s}$, czyli $10$ razy szybciej niż w $10^\circ\text{C}$.'
    state: { temperatura: 60 }
  - title: Cztery próby na jednym wykresie
    text: 'Szare krzywe to próby z tabeli: $120$, $62$, $25$ i $12\ \text{s}$. Im szybciej krzywa spada do zera, tym szybsza reakcja – **krótszy czas oznacza większą szybkość**.'
    focus: wykres
    state: { temperatura: 60, wszystkie: true }
  - title: Twoja kolej
    text: 'Przełączaj temperaturę i uruchamiaj kolejne próby – każda ukończona zostaje na wykresie. Zmienia się tylko temperatura: tabletka i ilość wody są takie same.'
    state: { temperatura: 20, wszystkie: false }
parts:
  - id: warunki
    name: Reakcja i stałe warunki
    text: Tabletka musująca w 150 cm³ wody. W każdej próbie zmieniamy tylko temperaturę wody.
  - id: drobiny
    name: Drobiny
    text: Fioletowe kółka w powiększeniu. W wyższej temperaturze poruszają się szybciej (w modelu różnice są przesadzone).
  - id: energia
    name: Dość energii
    text: Obwódka oznacza drobinę, której zderzenie może zakończyć się reakcją. Im wyższa temperatura, tym więcej takich drobin.
  - id: powierzchnia
    name: Powierzchnia tabletki
    text: Tu dochodzi do zderzeń. W miarę reakcji tabletka maleje, aż znika.
  - id: zderzenia
    name: Zderzenia
    text: 'Błysk – zderzenie skuteczne: powstaje pęcherzyk gazu. Szary pierścień – drobina tylko się odbiła.'
  - id: kolba
    name: Zlewka z tabletką
    text: Pęcherzyki to tlenek węgla(IV). Stoper zatrzymujemy, gdy zniknie ostatni okruch tabletki.
  - id: stoper
    name: Stoper
    text: Mierzy czas od wrzucenia tabletki. W animacji czas biegnie szybciej niż naprawdę.
  - id: wykres
    name: Wykres
    text: Ile tabletki jeszcze zostało. Czas zaniku pochodzi z tabeli, kształt krzywej to model.
  - id: wynik
    name: Wynik pomiaru
    text: Czas całkowitego zaniku tabletki – im krótszy, tym szybsza reakcja.
```

W wyższej temperaturze drobiny cieczy i gazów poruszają się znacznie szybciej (mają większą energię kinetyczną). Skutek jest podwójny: pędzące drobiny **zderzają się ze sobą częściej**, a ponadto ich zderzenia są **silniejsze**, więc dużo większy odsetek zderzeń przekracza próg energii potrzebny do reakcji.

Spójrz na wyniki doświadczenia, w którym identyczne tabletki musujące wrzucano do $150\ \text{cm}^3$ wody o różnej temperaturze:

| Próba | Temperatura wody | Czas całkowitego zaniku tabletki | Względna szybkość reakcji |
|---|---|---|---|
| **1** | $10^\circ\text{C}$ | $120\ \text{s}$ | najwolniejsza |
| **2** | $20^\circ\text{C}$ | $62\ \text{s}$ | prawie $2$ razy szybsza niż w $10^\circ\text{C}$ |
| **3** | $40^\circ\text{C}$ | $25\ \text{s}$ | prawie $5$ razy szybsza niż w $10^\circ\text{C}$ |
| **4** | $60^\circ\text{C}$ | $12\ \text{s}$ | $10$ razy szybsza niż w $10^\circ\text{C}$ |

**Wniosek:** Wzrost temperatury **zwiększa szybkość reakcji chemicznej** (skraca czas jej trwania), a obniżenie temperatury ją spowalnia.

- **W życiu codziennym:** Lodówka i zamrażarka obniżają temperaturę żywności, dzięki czemu reakcje psucia (rozkładu) biegną wielokrotnie wolniej. Odwrotnie – gotowanie i pieczenie w wysokiej temperaturze przyspieszają przemiany białek i skrobi w potrawach.

## Czynnik 2 – Stężenie substratów

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: Stężenie – ile drobin w tej samej objętości
caption: 'Wybierz stężenie octu i zmierz czas zebrania $50\ \text{cm}^3$ tlenku węgla(IV). Czasy pochodzą z tabeli w lekcji, czas w animacji biegnie szybciej, a powiększenie po lewej to model.'
height: 460
params: { doswiadczenie: stezenie }
controls:
  - id: stezenie
    label: Stężenie octu
    type: choice
    options: [{ value: 3, label: "3%" }, { value: 6, label: "6%" }, { value: 10, label: "10%" }]
    value: 3
steps:
  - title: 'Ocet 3%: mało drobin kwasu'
    text: 'W powiększeniu jest tylko 6 drobin kwasu. Rzadko trafiają w kredę, więc gazu przybywa powoli. Naciśnij **Start** – zebranie $50\ \text{cm}^3$ trwa $88\ \text{s}$.'
    state: { stezenie: 3 }
  - title: 'Ocet 10%: tłok jak na korytarzu'
    text: 'W tej samej objętości jest ponad trzy razy więcej drobin (w modelu 20). Częściej uderzają w kredę, więc $50\ \text{cm}^3$ gazu zbiera się już w $26\ \text{s}$.'
    focus: drobiny
    state: { stezenie: 10 }
  - title: Ten sam odsetek szybkich drobin
    text: 'Temperatura się nie zmienia, więc mniej więcej co trzecia drobina ma dość energii – przy każdym stężeniu. Rośnie tylko **liczba** drobin, a z nią liczba zderzeń.'
    focus: energia
    state: { stezenie: 10 }
  - title: Porównaj trzy próby
    text: 'Szare krzywe: $3\%$ – $88\ \text{s}$, $6\%$ – $45\ \text{s}$, $10\%$ – $26\ \text{s}$. Im większe stężenie, tym bardziej stroma krzywa i tym krótszy czas.'
    focus: wykres
    state: { stezenie: 6, wszystkie: true }
  - title: Jeden czynnik naraz
    text: 'W każdej próbie jest $1\ \text{g}$ kredy, $50\ \text{cm}^3$ octu i $20^\circ\text{C}$. Zmieniamy tylko stężenie – dlatego wiadomo, co skróciło czas. Twoja kolej: uruchom wszystkie trzy próby.'
    focus: warunki
    state: { stezenie: 3, wszystkie: false }
parts:
  - id: warunki
    name: Reakcja i stałe warunki
    text: 1 g kredy, 50 cm³ octu, 20 °C. W każdej próbie zmieniamy tylko stężenie octu.
  - id: drobiny
    name: Drobiny kwasu
    text: 'Fioletowe kółka w powiększeniu. Liczba drobin rośnie razem ze stężeniem: 6, 12 i 20 (jak 3%, 6% i 10%).'
  - id: energia
    name: Dość energii
    text: Drobiny z obwódką mają dość energii. W stałej temperaturze ich odsetek jest stały.
  - id: powierzchnia
    name: Powierzchnia kredy
    text: Kwas reaguje tylko tam, gdzie styka się z kredą. Kreda jest w nadmiarze – do zebrania 50 cm³ gazu zużywa się jej niewiele.
  - id: zderzenia
    name: Zderzenia
    text: 'Błysk – zderzenie skuteczne: powstaje pęcherzyk $\text{CO}_2$. Szary pierścień – drobina tylko się odbiła.'
  - id: kolba
    name: Kolba z kredą i octem
    text: Zamknięta korkiem z rurką odprowadzającą gaz do cylindra.
  - id: cylinder
    name: Odwrócony cylinder miarowy
    text: Gaz wypiera wodę. Pomiar kończymy, gdy zbierze się 50 cm³.
  - id: stoper
    name: Stoper
    text: Mierzy czas od zamknięcia kolby. W animacji czas biegnie szybciej niż naprawdę.
  - id: wykres
    name: Wykres objętości gazu
    text: Objętość CO₂ w czasie. Przerywana linia – 50 cm³. Czasy z tabeli, kształt krzywej to model.
  - id: wynik
    name: Wynik pomiaru
    text: Czas zebrania 50 cm³ gazu – im krótszy, tym szybsza reakcja.
```

Co się stanie, gdy na szkolny korytarz wpuścimy nie 10, lecz 100 osób biegnących w różne strony? Liczba przypadkowych zderzeń gwałtownie wzrośnie!

Tak samo działa **stężenie roztworu** (albo ciśnienie gazu). Większe stężenie oznacza **więcej drobin substratu w tej samej objętości**. Drobiny mają do siebie bliżej i trafiają na siebie znacznie częściej, więc w każdej sekundzie powstaje więcej produktu.

Oto wyniki doświadczenia, w którym jednakowe porcje kredy ($\text{CaCO}_3$, po $1\ \text{g}$) reagowały z $50\ \text{cm}^3$ roztworu kwasu octowego (octu) o różnym stężeniu procentowym, w tej samej temperaturze $20^\circ\text{C}$:

| Próba | Stężenie roztworu octu | Czas wydzielenia $50\ \text{cm}^3$ $\text{CO}_2$ |
|---|---|---|
| **A** | $3\%$ | $88\ \text{s}$ |
| **B** | $6\%$ | $45\ \text{s}$ |
| **C** | $10\%$ | $26\ \text{s}$ |

**Wniosek:** Wzrost stężenia substratu **zwiększa szybkość reakcji chemicznej** (skraca czas zebrania tej samej objętości gazu).

- **W życiu codziennym:** $10\%$ ocet znacznie szybciej usuwa biały kamień kotłowy z czajnika niż ten sam ocet mocno rozcieńczony wodą. Z kolei żarzące się łuczywko tli się spokojnie w powietrzu (gdzie tlen stanowi $21\%$), ale po wsunięciu do probówki z czystym tlenem ($100\%$) natychmiast wybucha jasnym płomieniem!

## Czynnik 3 – Stopień rozdrobnienia substancji stałej

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: Bryłka, grudki, proszek
caption: 'Ta sama masa kredy – $2\ \text{g}$ – w trzech postaciach. Zmierz czas jej zaniku w occie. Czasy pochodzą z tabeli w lekcji, czas w animacji biegnie szybciej. W powiększeniu bryłka, grudki i proszek mają tę samą masę, ale różną powierzchnię.'
height: 460
params: { doswiadczenie: rozdrobnienie }
controls:
  - id: rozdrobnienie
    label: Postać kredy
    type: choice
    options: [{ value: brylka, label: bryłka }, { value: grudki, label: grudki }, { value: proszek, label: proszek }]
    value: brylka
steps:
  - title: Jedna duża bryłka
    text: 'Kwas może uderzać tylko w **zewnętrzną powierzchnię** bryłki – drobiny kredy w środku czekają na swoją kolej. Naciśnij **Start**: bryłka znika dopiero po $145\ \text{s}$.'
    focus: powierzchnia
    state: { rozdrobnienie: brylka }
  - title: Osiem małych kostek
    text: 'Gdy kostkę pokroić na 8 kostek o połowę mniejszych, masa się nie zmienia, a powierzchnia rośnie **dwa razy**. W powiększeniu obwód grudek jest dwa razy dłuższy. Grudki znikają po $64\ \text{s}$.'
    state: { rozdrobnienie: grudki }
  - title: Proszek
    text: 'W proszku prawie każda drobina kredy leży na powierzchni. W modelu powierzchnia jest 8 razy większa niż bryłki – prawdziwy proszek ma ją jeszcze większą. Czas zaniku: $19\ \text{s}$.'
    state: { rozdrobnienie: proszek }
  - title: Porównaj wyniki
    text: 'Szare krzywe pokazują masę kredy w czasie: $145$, $64$ i $19\ \text{s}$. Na początku masa jest wszędzie taka sama – różni się tylko tempo jej ubywania.'
    focus: wykres
    state: { rozdrobnienie: proszek, wszystkie: true }
  - title: Twoja kolej
    text: 'Uruchom wszystkie trzy próby. W każdej są te same: $2\ \text{g}$ kredy, $50\ \text{cm}^3$ octu o stężeniu $10\%$ i $20^\circ\text{C}$ – zmienia się tylko rozdrobnienie.'
    focus: warunki
    state: { rozdrobnienie: brylka, wszystkie: false }
parts:
  - id: warunki
    name: Reakcja i stałe warunki
    text: 2 g węglanu wapnia, 50 cm³ octu 10%, 20 °C. Zmienia się tylko postać kredy.
  - id: powierzchnia
    name: Powierzchnia styku
    text: 'Limonkowy brzeg kawałków to miejsca, w które może uderzyć kwas. Bryłka, grudki i proszek: ta sama masa, powierzchnia jak 1 : 2 : 8.'
  - id: drobiny
    name: Drobiny kwasu
    text: Fioletowe kółka w powiększeniu. W każdej próbie jest ich tyle samo.
  - id: energia
    name: Dość energii
    text: Drobiny z obwódką mają dość energii, żeby zderzenie z kredą zakończyło się reakcją.
  - id: zderzenia
    name: Zderzenia
    text: 'Błysk – zderzenie skuteczne: powstaje pęcherzyk $\text{CO}_2$. Szary pierścień – drobina tylko się odbiła.'
  - id: kolba
    name: Zlewka z kredą
    text: Jedna kostka, osiem małych kostek albo kupka proszku – zawsze 2 g.
  - id: stoper
    name: Stoper
    text: Mierzy czas do całkowitego zaniku kredy. W animacji czas biegnie szybciej niż naprawdę.
  - id: wykres
    name: Wykres masy kredy
    text: Ile kredy jeszcze zostało. Czasy zaniku pochodzą z tabeli, kształt krzywej to model.
  - id: wynik
    name: Wynik pomiaru
    text: Czas całkowitego zaniku kredy – im krótszy, tym szybsza reakcja.
```

Gdy ciało stałe (np. kawałek wapienia, żelaza lub drewna) reaguje z cieczą albo gazem, drobiny cieczy mogą uderzać **wyłącznie w zewnętrzną powierzchnię** ciała stałego. Drobiny schowane głęboko w środku bryłki muszą cierpliwie czekać na swoją kolej.

Jeśli jednak tę samą bryłkę pokruszymy na drobne kawałki albo utrzemy w moździerzu na drobny proszek, jej **masa się nie zmieni**, ale **powierzchnia styku z drugim substratem wzrośnie dziesiątki lub setki razy**! Nagle niemal wszystkie drobiny ciała stałego są dostępne jednocześnie.

Sprawdź wyniki dla reakcji $2\ \text{g}$ węglanu wapnia ($\text{CaCO}_3$) z $50\ \text{cm}^3$ $10\%$ octu w temperaturze $20^\circ\text{C}$:

| Próba | Postać próbki $\text{CaCO}_3$ (masa $2\ \text{g}$) | Czas całkowitego zaniku ciała stałego |
|---|---|---|
| **I** | jedna duża bryłka wapienia | $145\ \text{s}$ |
| **II** | pokruszone drobne grudki | $64\ \text{s}$ |
| **III** | drobno utarty proszek | $19\ \text{s}$ |

**Wniosek:** Większy stopień rozdrobnienia substancji stałej (większa powierzchnia styku) **zwiększa szybkość reakcji chemicznej**.

```callout
kind: ciekawostka
title: Dlaczego w młynie albo kopalni grozi wybuch pyłu?
text: 'Zwykła garść mąki albo bryła węgla pali się powoli, a nawet gaśnie. Gdy jednak mąka lub pył węglowy unoszą się w powietrzu jako gęsta chmura mikroskopijnych drobinek, ich łączna powierzchnia styku z tlenem jest gigantyczna! Jedna iskra może wtedy zapoczątkować błyskawiczne spalanie – czyli wybuch pyłowy. Dlatego w młynach i kopalniach stosuje się rygorystyczną wentylację i zakaz otwartego ognia.'
```

## Czynnik 4 – Katalizator

A co zrobić, gdy nie chcemy podgrzewać mieszaniny do wysokiej temperatury (bo to kosztowne albo zniszczyłoby żywą komórkę), a reakcja wciąż biegnie zbyt wolno? Wtedy z pomocą przychodzi **katalizator**.

```callout
kind: definicja
title: Katalizator
text: '**Katalizator** to substancja, która przyspiesza reakcję chemiczną, sama nie ulegając trwałemu zużyciu. Po zakończeniu reakcji masa i skład chemiczny katalizatora są takie same jak na początku – dlatego nie jest on ani substratem, ani produktem, a w równaniu zapisujemy go nad strzałką.'
```

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: Katalizator obniża próg energii
caption: 'Rozkład wody utlenionej bez dodatku, z tlenkiem manganu(IV) i z kawałkiem surowego ziemniaka. Zbieramy tlen przez $15\ \text{s}$ albo do $50\ \text{cm}^3$. Liczby pochodzą z tabeli w lekcji, czas w animacji biegnie szybciej, a powiększenie po lewej to model.'
height: 460
params: { doswiadczenie: katalizator }
controls:
  - id: katalizator
    label: Dodatek
    type: choice
    options: [{ value: brak, label: bez dodatku }, { value: mno2, label: MnO₂ }, { value: ziemniak, label: ziemniak }]
    value: brak
steps:
  - title: Bez katalizatora
    text: 'Drobiny $\text{H}_2\text{O}_2$ bez przerwy się zderzają, ale żadna nie ma dość energii, żeby pokonać **wysoki próg** – nie ma obwódek. Naciśnij **Start**: po $15\ \text{s}$ jest poniżej $1\ \text{cm}^3$ tlenu.'
    state: { katalizator: brak }
  - title: 'Tunel pod górą: MnO₂'
    text: 'Na powierzchni ziaren $\text{MnO}_2$ reakcja biegnie łatwiejszą drogą o **niższym progu energii**. Teraz dość energii ma większość drobin (obwódki), a $50\ \text{cm}^3$ tlenu zbiera się już po $8\ \text{s}$.'
    state: { katalizator: mno2 }
  - title: Katalaza w ziemniaku
    text: 'Surowy ziemniak zawiera enzym **katalazę** – biologiczny katalizator. Po $15\ \text{s}$ jest $42\ \text{cm}^3$ tlenu. W modelu ziemniak to jeden kawałek, więc ma mniejszą powierzchnię niż rozsypane ziarenka $\text{MnO}_2$.'
    state: { katalizator: ziemniak }
  - title: Katalizator się nie zużywa
    text: 'Ziarna $\text{MnO}_2$ po reakcji są takie same jak na początku – drobiny $\text{H}_2\text{O}_2$ reagują na ich powierzchni, ale ich nie zużywają. Dlatego katalizator nie jest ani substratem, ani produktem i piszemy go nad strzałką.'
    focus: katalizator
    state: { katalizator: mno2 }
  - title: Porównaj trzy próby
    text: 'Szare krzywe: bez dodatku – prawie zero, $\text{MnO}_2$ – $50\ \text{cm}^3$ po $8\ \text{s}$, ziemniak – $42\ \text{cm}^3$ po $15\ \text{s}$. Pomiar kończymy po $15\ \text{s}$ – z tej samej porcji $\text{H}_2\text{O}_2$ powstałoby w końcu tyle samo tlenu, tylko szybciej albo wolniej.'
    focus: wykres
    state: { katalizator: mno2, wszystkie: true }
parts:
  - id: warunki
    name: Reakcja i stałe warunki
    text: '20 cm³ 3% wody utlenionej, 20 °C. Zmienia się tylko dodatek: brak, $\text{MnO}_2$ albo ziemniak.'
  - id: drobiny
    name: Drobiny H₂O₂
    text: Fioletowe kółka w powiększeniu. W każdej próbie jest ich tyle samo i poruszają się tak samo szybko.
  - id: energia
    name: Dość energii
    text: 'Obwódka – drobina ma dość energii, żeby zareagować. Temperatura jest stała; zmienia się **próg**: z katalizatorem jest niższy, więc wystarcza energii większej liczbie drobin.'
  - id: katalizator
    name: Katalizator
    text: 'Ziarna $\text{MnO}_2$ albo kawałek ziemniaka. Na ich powierzchni zderzenia są skuteczne. Po reakcji katalizatora jest tyle samo.'
  - id: zderzenia
    name: Zderzenia
    text: 'Błysk – zderzenie skuteczne na powierzchni katalizatora: powstaje pęcherzyk tlenu. Szary pierścień – drobina tylko się odbiła.'
  - id: kolba
    name: Kolba z wodą utlenioną
    text: Na dnie – katalizator. Pęcherzyki to tlen.
  - id: cylinder
    name: Odwrócony cylinder miarowy
    text: Tlen wypiera wodę. Pomiar kończymy po 15 s albo po zebraniu 50 cm³.
  - id: stoper
    name: Stoper
    text: Mierzy czas od dodania katalizatora. W animacji czas biegnie szybciej niż naprawdę.
  - id: wykres
    name: Wykres objętości tlenu
    text: Objętość O₂ w czasie. Przerywana linia – 50 cm³. Liczby z tabeli, kształt krzywej to model.
  - id: wynik
    name: Wynik pomiaru
    text: Ile tlenu zebrano i w jakim czasie. Na końcu – co stało się z katalizatorem.
```

Jak katalizator dokonuje tej sztuczki? Wyobraź sobie drogę między dwiema dolinami biegnącą przez wysoką górę. Tylko nieliczne samochody mają dość mocy, żeby wjechać na szczyt. Katalizator działa jak **tunel wydrążony pod górą**: otwiera nową, łatwiejszą trasę o **niższym progu energetycznym**! Dzięki temu znacznie więcej zwykłych zderzeń drobin staje się od razu zderzeniami skutecznymi.

Przeanalizuj wyniki doświadczenia z rozkładem $20\ \text{cm}^3$ $3\%$ wody utlenionej ($\text{H}_2\text{O}_2$) w temperaturze pokojowej ($20^\circ\text{C}$):

$$
2\text{H}_2\text{O}_2 \xrightarrow{\text{katalizator}} 2\text{H}_2\text{O} + \text{O}_2
$$

| Próba | Dodatek do $20\ \text{cm}^3$ roztworu $\text{H}_2\text{O}_2$ | Objętość tlenu zebranego w czasie $15\ \text{s}$ | Obserwacja |
|---|---|---|---|
| **1** | brak dodatku (próba kontrolna) | poniżej $1\ \text{cm}^3$ | brak widocznych pęcherzyków |
| **2** | szczypta tlenku manganu(IV) ($\text{MnO}_2$) | $50\ \text{cm}^3$ (już w $8\ \text{s}$!) | bardzo burzliwe wydzielanie gazu |
| **3** | kawałek surowego ziemniaka lub wątróbki | $42\ \text{cm}^3$ | intensywne pienienie się cieczy |

**Wniosek:** Obecność właściwego katalizatora **gwałtownie zwiększa szybkość reakcji chemicznej**.

- **Katalizatory wokół nas:**
  - **Enzymy** to biologiczne katalizatory w organizmach żywych. W komórkach ziemniaka, wątroby oraz w naszej krwi znajduje się enzym **katalaza**, który błyskawicznie rozkłada szkodliwy nadtlenek wodoru na wodę i tlen – dlatego woda utleniona tak gwałtownie pieni się na skaleczeniu!
  - **Katalizator samochodowy** (reaktor katalityczny w układzie wydechowym) przyspiesza przemianę trującego tlenku węgla(II) ($\text{CO}$) i tlenków azotu w znacznie mniej szkodliwe gazy, zanim opuszczą rurę wydechową.

```callout
kind: uwaga
title: Dwa ważne mity o katalizatorze i eksperymencie!
text: '1. Katalizator **NIE zwiększa końcowej ilości produktu** – z tej samej porcji $\text{H}_2\text{O}_2$ powstanie tyle samo tlenu, tylko wielokrotnie szybciej! 2. Kiedy w doświadczeniu badamy wpływ **jednego** czynnika (np. temperatury), **wszystkie pozostałe czynniki muszą pozostać bez zmian** (ta sama masa, to samo stężenie, to samo rozdrobnienie) – inaczej nie wiadomo, co naprawdę wywołało zmianę czasu.'
```

## Wszystkie cztery czynniki w jednej tabeli

| Czynnik | Co zwiększamy, żeby przyspieszyć reakcję? | Wyjaśnienie na poziomie drobin | Przykład z codzienności |
|---|---|---|---|
| **Temperatura** | Podnosimy temperaturę | Drobiny pędzą szybciej → zderzają się częściej i mocniej | Lodówka spowalnia psucie mleka; gotowanie przyspiesza przemiany |
| **Stężenie substratów** | Zwiększamy stężenie roztworu lub gazu | Więcej drobin w tej samej objętości → częstsze zderzenia | $10\%$ ocet szybciej usuwa kamień niż $3\%$ ocet |
| **Rozdrobnienie ciała stałego** | Kruszymy lub proszkujemy ciało stałe | Większa powierzchnia styku → więcej drobin reaguje naraz | Wiórki drewna zapalają się znacznie szybciej niż grube polano |
| **Katalizator** | Dodajemy właściwy katalizator | Obniża próg energetyczny reakcji → więcej zderzeń jest skutecznych | $\text{MnO}_2$ i enzym katalaza rozkładają $\text{H}_2\text{O}_2$; katalizator w aucie |

## Przewidywanie skutków zmian – poćwicz!

```order
task: 'W czterech zlewkach reaguje po $1\ \text{g}$ kredy ($\text{CaCO}_3$) z $50\ \text{cm}^3$ octu. Ułóż próby w kolejności od NAJWOLNIEJSZEJ do NAJSZYBSZEJ reakcji.'
items:
  - 'Jedna duża bryłka kredy w zimnym ($10^\circ\text{C}$) occie o stężeniu $3\%$'
  - 'Jedna duża bryłka kredy w ciepłym ($40^\circ\text{C}$) occie o stężeniu $3\%$'
  - 'Pokruszone grudki kredy w ciepłym ($40^\circ\text{C}$) occie o stężeniu $6\%$'
  - 'Sproszkowana kreda w ciepłym ($40^\circ\text{C}$) occie o stężeniu $10\%$'
```

```match
title: Dopasuj codzienną sytuację do czynnika wpływającego na szybkość reakcji
pairs:
  - { left: 'Przechowywanie mięsa i nabiału w lodówce', right: 'temperatura' }
  - { left: 'Łamanie suchych gałęzi na cienkie szczapki do rozpalenia ogniska', right: 'stopień rozdrobnienia substancji stałej' }
  - { left: 'Użycie nierozcieńczonego octu zamiast rozcieńczonego do odkamieniania', right: 'stężenie substratów' }
  - { left: 'Pienienie się wody utlenionej po dodaniu kawałka surowego ziemniaka', right: 'obecność katalizatora (enzymu katalazy)' }
```

```reveal
title: Zadanie 1 – zaplanuj zmianę i przewidź czas
prompt: 'W kolbie zmieszano $2\ \text{g}$ wapienia w postaci jednej bryłki z $50\ \text{cm}^3$ roztworu kwasu o stężeniu $5\%$ w temperaturze $20^\circ\text{C}$. Zebranie $40\ \text{cm}^3$ gazu zajęło dokładnie $60\ \text{s}$. Przewidź, czy czas zebrania $40\ \text{cm}^3$ gazu będzie **krótszy**, **dłuższy** czy **taki sam**, jeśli wprowadzimy osobno każdą ze zmian: a) roztrzemy bryłkę na drobny proszek, b) rozcieńczymy kwas wodą do stężenia $2{,}5\%$, c) ogrzejemy kwas przed doświadczeniem do $45^\circ\text{C}$.'
hint: 'Pamiętaj: szybsza reakcja = krótszy czas na stoperze; wolniejsza reakcja = dłuższy czas na stoperze.'
answer: 'a) **Krótszy niż $60\ \text{s}$** – sproszkowanie zwiększa powierzchnię styku wapienia z kwasem, więc reakcja przyspiesza. b) **Dłuższy niż $60\ \text{s}$** – mniejsze stężenie kwasu oznacza mniej drobin w tej samej objętości i rzadsze zderzenia, więc reakcja zwalnia. c) **Krótszy niż $60\ \text{s}$** – wyższa temperatura sprawia, że drobiny poruszają się szybciej oraz zderzają częściej i mocniej.'
```

```reveal
title: Zadanie 2 – znajdź błąd w projekcie doświadczenia
prompt: 'Zosia chciała sprawdzić, jak **temperatura** wpływa na szybkość reakcji tabletki musującej z wodą. Do szklanki A wlała zimną wodę ($15^\circ\text{C}$) i wrzuciła **całą** tabletkę. Do szklanki B wlała ciepłą wodę ($45^\circ\text{C}$) i wsypała **pokruszoną na proszek** tabletkę. Reakcja w szklance B skończyła się dużo szybciej. Dlaczego z tego doświadczenia NIE wolno wyciągnąć pewnego wniosku o samym wpływie temperatury?'
hint: 'Policz, ile czynników zmieniło się naraz między szklanką A i szklanką B.'
answer: 'Zosia zmieniła **dwa czynniki jednocześnie**: temperaturę wody ORAZ stopień rozdrobnienia tabletki! Dlatego nie można rozstrzygnąć, jaka część przyspieszenia wynikała z wyższej temperatury, a jaka z rozkruszenia tabletki. Aby poprawnie zbadać wpływ temperatury, w obu szklankach tabletki muszą mieć identyczną postać (obie całe albo obie jednakowo sproszkowane).'
```

## Sprawdź się

```quiz
title: Sprawdź się – cztery czynniki szybkości reakcji
questions:
  - question: 'Dlaczego podniesienie temperatury przyspiesza niemal każdą reakcję chemiczną?'
    options:
      - text: 'Drobiny poruszają się szybciej, więc zderzają się częściej i z większą energią (więcej zderzeń jest skutecznych).'
        correct: true
      - text: 'W wyższej temperaturze przybywa dodatkowych atomów substratów.'
        feedback: 'Ogrzewanie nie tworzy nowych atomów – zmienia jedynie szybkość ich ruchu i energię zderzeń!'
      - text: 'Wyższa temperatura zamienia wszystkie substraty w katalizatory.'
        feedback: 'Temperatura nie zmienia rodzaju substancji; przyspiesza ruch drobin.'
      - text: 'Drobiny stają się większe i dlatego łatwiej na siebie wpadają.'
        feedback: 'Rozmiar atomów i cząsteczek nie rośnie od podgrzewania – rośnie ich prędkość ruchu.'
  - question: 'Do dwóch probówek wlano po $10\ \text{cm}^3$ $3\%$ wody utlenionej ($\text{H}_2\text{O}_2$). Do probówki 1 dodano szczyptę $\text{MnO}_2$, a probówkę 2 zostawiono bez dodatków. Po zakończeniu obu reakcji porównano łączną ilość wydzielonego tlenu oraz masę $\text{MnO}_2$. Które zdanie jest prawdziwe?'
    options:
      - text: 'W probówce 1 reakcja zaszła znacznie szybciej, masa $\text{MnO}_2$ po reakcji nie zmieniła się, a całkowita ilość tlenu z obu probówek (gdy obie całkiem przereagują) jest taka sama.'
        correct: true
      - text: 'W probówce 1 powstało dwa razy więcej tlenu, bo $\text{MnO}_2$ też zamienił się w tlen.'
        feedback: '$\text{MnO}_2$ jest katalizatorem – nie zużywa się w reakcji i nie zwiększa końcowej ilości produktu!'
      - text: 'W probówce 1 cały $\text{MnO}_2$ uległ rozkładowi i zniknął po zakończeniu reakcji.'
        feedback: 'Katalizator nie ulega trwałemu zużyciu – po odsączeniu i wysuszeniu jego masa jest taka sama jak przed doświadczeniem.'
      - text: 'Dodanie $\text{MnO}_2$ spowolniło rozkład wody utlenionej.'
        feedback: 'Tlenek manganu(IV) jest skutecznym katalizatorem, który gwałtownie przyspiesza rozkład $\text{H}_2\text{O}_2$.'
  - question: 'Mamy $5\ \text{g}$ magnezu w postaci jednej blaszki oraz $5\ \text{g}$ magnezu w postaci drobnych opiłków. Obie próbki wrzucamy do identycznych porcji rozcieńczonego kwasu w tej samej temperaturze. Która reakcja skończy się wcześniej i dlaczego?'
    options:
      - text: 'Opiłki zareagują szybciej, ponieważ przy tej samej masie mają znacznie większą powierzchnię styku z kwasem.'
        correct: true
      - text: 'Blaszka zareaguje szybciej, bo tworzy jedną zwartą całość.'
        feedback: 'W zwartej blaszce większość atomów magnezu jest schowana wewnątrz i kwas nie ma do nich dostępu.'
      - text: 'Obie reakcje skończą się w tym samym czasie, ponieważ masa magnezu jest identyczna.'
        feedback: 'Masa jest taka sama, więc powstanie tyle samo produktu, ale czas reakcji zależy od wielkości powierzchni styku!'
      - text: 'Opiłki w ogóle nie zareagują, bo są zbyt małe.'
        feedback: 'Im drobniejsze cząstki ciała stałego, tym większa powierzchnia styku i tym szybsza reakcja.'
  - question: 'Podczas badania wpływu stężenia kwasu na czas zaniku wstążki magnezu należy utrzymywać stałe:'
    options:
      - text: 'temperaturę roztworu, objętość roztworu oraz masę i kształt wstążki magnezu'
        correct: true
      - text: 'wyłącznie rodzaj użytego stopera'
        feedback: 'Jeśli zmienią się też temperatura albo masa magnezu, nie będzie wiadomo, jaki jest wpływ samego stężenia.'
      - text: 'stężenie kwasu w obu probówkach'
        feedback: 'Stężenie kwasu to właśnie czynnik badany (zmienna niezależna) – musi być różne w porównywanych próbach!'
      - text: 'czas trwania reakcji – zawsze trzeba wyłączyć stoper po $30\ \text{s}$'
        feedback: 'Czas trwania reakcji to wielkość mierzona (skutek), więc nie narzucamy go z góry.'
  - question: 'Które z poniższych działań SPOWOLNI reakcję chemiczną?'
    options:
      - text: 'Wstawienie zlewki z mieszaniną reakcyjną do naczynia z zimną wodą i lodem oraz rozcieńczenie roztworu substratu.'
        correct: true
      - text: 'Ogrzanie zlewki i dodanie katalizatora.'
        feedback: 'Zarówno wyższa temperatura, jak i katalizator przyspieszają reakcję!'
      - text: 'Rozdrobnienie stałego substratu na drobny proszek.'
        feedback: 'Rozdrobnienie zwiększa powierzchnię styku, czyli przyspiesza reakcję.'
      - text: 'Zwiększenie stężenia substratu w roztworze.'
        feedback: 'Większe stężenie zwiększa liczbę zderzeń drobin, czyli przyspiesza reakcję.'
```

## Podsumowanie

- Aby doszło do reakcji chemicznej, drobiny substratów muszą zderzać się ze sobą z odpowiednio dużą energią (**zderzenia skuteczne**).
- **Wyższa temperatura** przyspiesza ruch drobin – zderzenia są częstsze i silniejsze, więc reakcja przyspiesza (czas się skraca).
- **Większe stężenie substratów** zagęszcza drobiny w tej samej objętości – zderzenia zachodzą częściej, więc reakcja przyspiesza.
- **Większe rozdrobnienie ciała stałego** zwiększa powierzchnię styku z drugim substratem – więcej drobin reaguje naraz, więc reakcja przyspiesza.
- **Katalizator** (np. $\text{MnO}_2$, enzym katalaza, katalizator samochodowy) obniża próg energetyczny reakcji i przyspiesza jej przebieg, sam nie ulegając trwałemu zużyciu ani nie zwiększając końcowej ilości produktu.
- W rzetelnym doświadczeniu badającym wpływ jednego czynnika wszystkie pozostałe czynniki muszą pozostać niezmienione.
