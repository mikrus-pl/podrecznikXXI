---
title: "Cykl menstruacyjny i jego regulacja hormonalna"
requirements: ["V.10.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest cykl menstruacyjny, jak liczy się jego długość i dlaczego fizjologiczna zmienność (21–35 dni) jest całkowicie naturalna,'
  - 'opiszesz współpracę przysadki mózgowej (FSH, LH) i jajników (estrogeny, progesteron) oraz działanie sprzężenia zwrotnego w regulacji cyklu,'
  - 'powiążesz cztery fazy cyklu ze zmianami zachodzącymi jednocześnie w jajniku i w błonie śluzowej macicy (endometrium),'
  - 'wskażesz wpływ wahań hormonalnych na samopoczucie oraz rozpoznasz objawy (np. silny ból, skrajnie nieregularne cykle), które wymagają konsultacji lekarskiej.'
keywords: [cykl menstruacyjny, owulacja, endometrium, FSH, LH, estrogeny, progesteron, ciałko żółte, sprzężenie zwrotne, endometrioza, PCOS]
---

## Więcej niż kilka dni w miesiącu i mit idealnych „28 dni”

W rozmowach potocznych cykl menstruacyjny sprowadza się często wyłącznie do kilku dni krwawienia oraz podręcznikowej liczby „28 dni”. Tymczasem krwawienie miesiączkowe to tylko początek precyzyjnie zgranej, nieustannej rozmowy chemicznej między mózgiem a jajnikami. Ta rozmowa trwa przez cały miesiąc, przygotowuje organizm do ewentualnej ciąży, a także wpływa na sen, temperaturę ciała, poziom energii i samopoczucie.

Co niezwykle ważne: „idealny 28-dniowy cykl” to wyłącznie **średnia statystyczna**, a nie jedyna prawidłowa wartość. U zdrowych dorosłych kobiet długość cyklu mieści się zazwyczaj w fizjologicznej normie **21–35 dni**, a u nastolatek w pierwszych latach po pierwszej miesiączce (menarche) bywa jeszcze bardziej zmienna (nawet 21–45 dni), ponieważ układ hormonalny dopiero stabilizuje swój rytm. Za **1. dzień cyklu** uznaje się pierwszy dzień krwawienia miesiączkowego, a ostatni dzień cyklu wypada w przeddzień kolejnej miesiączki. Samo krwawienie trwa zwykle 3–7 dni.

## Czworo głównych bohaterów: rozmowa mózgu z jajnikami

Sterowanie cyklem menstruacyjnym to klasyczny przykład współpracy układu nerwowego i hormonalnego (oś **podwzgórze–przysadka–jajniki**). Biorą w nim udział dwa hormony przysadki mózgowej oraz dwa główne hormony wydzielane przez jajniki:

| gruczoł | hormon | główna rola w cyklu menstruacyjnym |
|---|---|---|
| **przysadka mózgowa** | **FSH** (hormon folikulotropowy) | pobudza wzrost i dojrzewanie pęcherzyków jajnikowych zawierających komórki jajowe |
| **przysadka mózgowa** | **LH** (hormon luteinizujący) | jego nagły, silny wyrzut (**pik LH**) powoduje pęknięcie dojrzałego pęcherzyka (**owulację**) oraz przekształcenie go w ciałko żółte |
| **jajniki** (dojrzewające pęcherzyki) | **estrogeny** | pobudzają odbudowę i pogrubianie błony śluzowej macicy (**endometrium**); zmieniają też śluz szyjkowy na rzadszy i przejrzysty przed owulacją |
| **jajniki** (ciałko żółte) | **progesteron** | przygotowuje rozrośnięte endometrium do przyjęcia zarodka (czyni je dobrze ukrwionym i bogatym w gruczoły wydzielnicze) oraz utrzymuje je w gotowości |

```callout
kind: definicja
title: 'Sprzężenie zwrotne w cyklu menstruacyjnym'
text: 'Przez większą część cyklu hormony jajników działają jak biologiczny termostat – ich rosnące stężenie hamuje przysadkę mózgową, ograniczając wydzielanie FSH i LH (**ujemne sprzężenie zwrotne**). Wyjątkiem jest krótki moment tuż przed owulacją: gdy dojrzały pęcherzyk produkuje przez kilkadziesiąt godzin bardzo dużo **estrogenów**, przysadka reaguje odwrotnie (**dodatnie sprzężenie zwrotne**) i uwalnia potężną falę **LH**, która natychmiast uruchamia owulację.'
```

```match
title: 'Dopasuj hormon do jego głównej roli w cyklu menstruacyjnym'
pairs:
  - { left: 'FSH (hormon folikulotropowy)', right: 'Pobudza wzrost i dojrzewanie pęcherzyków jajnikowych' }
  - { left: 'LH (hormon luteinizujący)', right: 'Jego nagły wyrzut wywołuje owulację i powstanie ciałka żółtego' }
  - { left: 'Estrogeny', right: 'Stymulują odbudowę i pogrubienie endometrium w fazie folikularnej' }
  - { left: 'Progesteron', right: 'Utrzymuje rozpulchnione endometrium w fazie lutealnej i lekko podnosi temperaturę ciała' }
```

## Cztery fazy cyklu: co dzieje się jednocześnie w jajniku i w macicy?

Zanim przeczytasz tabelę, przesuń dzień cyklu i zobacz, jak wszystkie cztery pasma zmieniają się naraz.

```scene
model: biologia/cykl-menstruacyjny
title: Cykl dzień po dniu – przysadka, jajnik i macica
caption: 'Krzywe są schematyczne (bez jednostek) – pokazują kolejność i kierunek zmian, a nie dokładne stężenia. Model zakłada fazę lutealną o stałej długości 14 dni; w rzeczywistości trwa ona zwykle 12–14 dni.'
height: 480
start: steps
params: { dzien: 1, dlugosc: 28, sprzezenie: false, odtwarzaj: false }
steps:
  - title: Dzień 1 to pierwszy dzień krwawienia
    text: 'Oś to dni cyklu 28-dniowego. W macicy gruba **warstwa czynnościowa endometrium** złuszcza się i zostaje wydalona z krwią – to **menstruacja** (czerwone dni 1–5).'
    state: { dzien: 1, dlugosc: 28, sprzezenie: false, odtwarzaj: false }
  - title: FSH budzi pęcherzyki
    text: 'Estrogenów i progesteronu jest mało, więc przysadka nie jest hamowana i wydziela więcej **FSH**. W jajniku rośnie grupa **pęcherzyków** (zielone kółka).'
    state: { dzien: 3, dlugosc: 28, sprzezenie: false }
  - title: Estrogeny odbudowują endometrium
    text: 'Jeden pęcherzyk staje się **dominujący** i wydziela coraz więcej **estrogenów**. Pod ich wpływem błona śluzowa macicy odbudowuje się i grubieje. Jednocześnie estrogeny hamują przysadkę – FSH spada (**ujemne sprzężenie zwrotne**, różowa przerywana linia).'
    state: { dzien: 10, dlugosc: 28, sprzezenie: true }
  - title: Szczyt estrogenów i wyrzut LH
    text: 'Przez kilkadziesiąt godzin estrogenów jest bardzo dużo. Przysadka reaguje wtedy odwrotnie – uwalnia falę **LH** (i mniejszą FSH). To **dodatnie sprzężenie zwrotne** (zielona ciągła linia).'
    state: { dzien: 13, dlugosc: 28, sprzezenie: true }
  - title: Owulacja
    text: 'Wyrzut LH powoduje pęknięcie dojrzałego pęcherzyka: komórka jajowa wychodzi do jajowodu. W cyklu 28-dniowym dzieje się to ok. **14. dnia**.'
    state: { dzien: 14, dlugosc: 28, sprzezenie: true }
  - title: Ciałko żółte i progesteron
    text: 'Pęknięty pęcherzyk zmienia się w **ciałko żółte**, które wydziela **progesteron**. Endometrium jest pulchne i ukrwione – gotowe na zarodek. Progesteron i estrogeny hamują przysadkę, więc FSH i LH są niskie.'
    state: { dzien: 21, dlugosc: 28, sprzezenie: true }
  - title: Bez zapłodnienia – spadek i nowa miesiączka
    text: 'Po kilkunastu dniach ciałko żółte zanika. Progesteron i estrogeny gwałtownie spadają, przysadka przestaje być hamowana (FSH znów rośnie), a endometrium złuszcza się – zaczyna się kolejny cykl.'
    state: { dzien: 28, dlugosc: 28, sprzezenie: true }
  - title: Dłuższy cykl – owulacja później
    text: 'Ten sam przebieg w cyklu **35-dniowym**. Faza po owulacji nadal trwa 14 dni, a wydłużyła się faza **przed** owulacją – owulacja wypada dopiero ok. 21. dnia.'
    state: { dzien: 21, dlugosc: 35, sprzezenie: false }
  - title: Twoja kolej
    text: 'Ustaw długość cyklu na **21 dni**, a potem na **30 dni**. Który dzień pokazuje model jako dzień owulacji? Która część cyklu zmienia długość?'
    state: { dzien: 1, dlugosc: 24, sprzezenie: false }
parts:
  - id: fazy
    name: Fazy cyklu
    text: 'Menstruacja, faza folikularna, owulacja i faza lutealna. Nawiasy nad paskiem pokazują, ile dni trwa część **przed** owulacją, a ile **po** niej.'
  - id: owulacja
    name: Dzień owulacji
    text: 'Biała kropka i przerywana linia. Owulacja wypada mniej więcej **14 dni przed** kolejną miesiączką, więc w dłuższym cyklu – później niż 14. dnia.'
  - id: fsh-lh
    name: FSH i LH (przysadka)
    text: '**FSH** pobudza wzrost pęcherzyków. **LH** ma jeden ostry szczyt tuż przed owulacją – to on wywołuje pęknięcie pęcherzyka i powstanie ciałka żółtego.'
  - id: sprzezenie
    name: Sprzężenie zwrotne
    text: 'Różowa przerywana linia: hormony jajnika **hamują** przysadkę (ujemne sprzężenie zwrotne). Zielony odcinek tuż przed owulacją: bardzo dużo estrogenów **pobudza** wyrzut LH (dodatnie). Ten sam mechanizm hamowania poznajesz w lekcji o osi podwzgórze–przysadka.'
  - id: estrogeny-progesteron
    name: Estrogeny i progesteron (jajnik)
    text: '**Estrogeny** wydziela rosnący pęcherzyk – ich szczyt poprzedza owulację. **Progesteron** wydziela ciałko żółte po owulacji; jego spadek pod koniec cyklu uruchamia menstruację.'
  - id: jajnik
    name: Pęcherzyk i ciałko żółte
    text: 'Zielone kółka to pęcherzyki (wydzielają estrogeny), żółte – ciałko żółte (wydziela progesteron). Bez zapłodnienia ciałko żółte zanika po kilkunastu dniach.'
  - id: endometrium
    name: Błona śluzowa macicy (endometrium)
    text: 'Wysokość pola to grubość błony śluzowej. Ciemny pasek u dołu to warstwa podstawna – z niej po każdej menstruacji odbudowuje się warstwa czynnościowa.'
controls:
  - { id: dzien, label: Dzień cyklu, type: slider, min: 1, max: 35, step: 1, value: 1 }
  - { id: dlugosc, label: Długość cyklu, type: slider, min: 21, max: 35, step: 1, value: 28, unit: dni }
  - { id: sprzezenie, label: Pokaż sprzężenie zwrotne, type: toggle, value: false }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

Najłatwiej zrozumieć cykl, śledząc równolegle to, co dzieje się w **jajniku** (dojrzewanie pęcherzyka i komórki jajowej) oraz w **macicy** (przebudowa jej wewnętrznej wyściółki – **endometrium**). Orientacyjne dni poniżej podano dla modelowego cyklu 28-dniowego:

| faza cyklu | orientacyjne dni (model 28-dniowy) | główne hormony | zmiany w jajniku | zmiany w endometrium (macicy) |
|---|---|---|---|---|
| **1. Menstruacja** (faza złuszczania) | dni 1–5 | niskie estrogeny i progesteron; powoli rośnie FSH | ciałko żółte z poprzedniego cyklu zanikło; rosnące FSH rekrutuje nową grupę pęcherzyków | gruba warstwa czynnościowa endometrium złuszcza się i zostaje wydalona wraz z krwią |
| **2. Faza folikularna** (faza odbudowy / wzrostu) | dni 6–13 | rośnie poziom **estrogenów** produkowanych przez dojrzewający pęcherzyk | spośród pobudzonych pęcherzyków jeden staje się dominujący (pęcherzyk Graafa) i szybko dojrzewa | pod wpływem estrogenów błona śluzowa macicy intensywnie się odbudowuje, grubieje i wzbogaca w naczynia krwionośne |
| **3. Owulacja** | ok. 14. dnia | gwałtowny wyrzut **LH** (i mniejszy FSH) wywołany szczytem estrogenów | dojrzały pęcherzyk pęka i uwalnia komórkę jajową (oocyt II rzędu), która trafia do jajowodu (zdolna do zapłodnienia przez ok. 24 godziny) | endometrium jest już grube i przechodzi z etapu wzrostu w etap przygotowania do przyjęcia zarodka |
| **4. Faza lutealna** (faza wydzielnicza) | dni 15–28 | dominuje **progesteron** (oraz umiarkowany poziom estrogenów) | pęknięty pęcherzyk przekształca się w **ciałko żółte**, które produkuje progesteron; jeśli nie dojdzie do zapłodnienia, po kilkunastu dniach zanika | endometrium staje się pulchne, silnie ukrwione i wydziela substancje odżywcze; nagły spadek progesteronu po zaniku ciałka żółtego uruchamia skurcz naczyń i kolejną menstruację |

```callout
kind: zapamietaj
title: Która część cyklu ma zmienną, a która stałą długość?
text: '**Faza lutealna** (po owulacji) ma u większości kobiet stosunkowo stałą długość – trwa zazwyczaj **12–14 dni**, ponieważ tyle właśnie żyje ciałko żółte bez ciąży. Natomiast długość **fazy folikularnej** (przed owulacją) może się łatwo zmieniać – na przykład wydłużać pod wpływem stresu, choroby, podróży czy intensywnego wysiłku. Dlatego owulacja **nie wypada zawsze 14. dnia cyklu**!'
```

```order
task: Ułóż w prawidłowej kolejności zdarzenia zachodzące w jednym cyklu menstruacyjnym bez zapłodnienia.
items:
  - Złuszczanie endometrium (menstruacja) i początek wydzielania FSH pobudzającego pęcherzyki w jajniku.
  - Wzrost pęcherzyka dominującego, rosnąca produkcja estrogenów i odbudowa błony śluzowej macicy.
  - Wysoki poziom estrogenów wywołuje nagły wyrzut LH z przysadki, co prowadzi do pęknięcia pęcherzyka (owulacji).
  - Przekształcenie pękniętego pęcherzyka w ciałko żółte wydzielające progesteron i rozpulchnienie endometrium.
  - Brak zapłodnienia powoduje zanik ciałka żółtego, spadek poziomu progesteronu i rozpoczęcie kolejnej miesiączki.
```

```reveal
title: 'Zadanie analityczne: Kiedy orientacyjnie wypada owulacja w dłuższym cyklu?'
prompt: 'Pewna osoba ma regularne, fizjologiczne cykle trwające zazwyczaj 34 dni. Zakładając typową długość fazy lutealnej (ok. 14 dni), w którym orientacyjnie dniu cyklu najprawdopodobniej dochodzi u niej do owulacji? Wyjaśnij, dlaczego nie będzie to 14. dzień.'
hint: 'Pamiętaj, że stałą długość ma faza PO owulacji (lutealna), więc czas owulacji szacuje się, odejmując ok. 14 dni od końca cyklu.'
answer: 'Owulacja wypada orientacyjnie około **20. dnia cyklu** ($34 - 14 = 20$). Faza lutealna po owulacji trwa zwykle 12–14 dni, więc przy dłuższym, 34-dniowym cyklu to faza folikularna (przed owulacją) jest dłuższa. Założenie, że owulacja „zawsze wypada w 14. dniu”, jest bardzo częstym błędem.'
```

## Hormony a codzienność – i kiedy warto pójść do lekarza

Receptory dla estrogenów i progesteronu znajdują się nie tylko w macicy i jajnikach, ale także w mózgu, naczyniach krwionośnych i mięśniach. Dlatego naturalne wahania hormonalne w trakcie miesiąca mogą wpływać na codzienne funkcjonowanie:
- W fazie folikularnej rosnący poziom **estrogenów** często sprzyja lepszej koncentracji, wyższemu poziomowi energii i dobremu nastrojowi (estrogeny współdziałają m.in. z układem serotoninowym w mózgu).
- W fazie lutealnej **progesteron** lekko podnosi podstawową temperaturę ciała (o ok. $0{,}2\text{–}0{,}5\ ^\circ\text{C}$) i u części osób wywołuje większą senność, uczucie zatrzymania wody czy tkliwość piersi.
- Na kilka dni przed miesiączką szybki spadek obu hormonów może powodować łagodne wahania nastroju, zmęczenie lub rozdrażnienie, znane jako **zespół napięcia przedmiesiączkowego (PMS)**.

### Nie bagatelizuj silnego bólu!

W społeczeństwie wciąż krąży szkodliwy mit, że „okres musi bardzo boleć, taka uroda”. Warto rozróżnić zwykły dyskomfort od sygnału ostrzegawczego organizmu:
- Łagodne lub umiarkowane skurcze podbrzusza w pierwszych 1–2 dniach miesiączki bywają fizjologiczne – odpowiadają za nie **prostaglandyny**, substancje pobudzające mięsień macicy do sprawnego wydalenia złuszczonego endometrium. Pomaga wtedy ciepły termofor, delikatny ruch lub doraźny lek przeciwbólowy.
- Są jednak sygnały, które **nie są normą** i wymagają konsultacji u lekarza (ginekologa lub ginekologa dziecięco-młodzieżowego). Należą do nich: **bardzo silny ból, który wyłącza z normalnego życia** (nie pozwala pójść do szkoły, wywołuje wymioty albo nie mija po zwykłych lekach przeciwbólowych); bardzo obfite krwawienia (zmiana podpaski lub tamponu co godzinę, duże skrzepy, objawy anemii); brak miesiączki przez kilka miesięcy oraz skrajnie nieregularne cykle.

Dwie częste przyczyny medyczne, których nie warto ignorować, to:
- **Endometrioza** – przewlekła choroba zapalna, w której tkanka podobna do błony śluzowej macicy rozwija się poza jamą macicy (np. na jajnikach lub w jamie brzusznej). Reaguje na cykl hormonalny, wywołując bardzo silny ból w czasie miesiączki (a czasem przez cały miesiąc) i stany zapalne.
- **Zespół policystycznych jajników (PCOS)** – częste zaburzenie hormonalne objawiające się m.in. rzadkimi lub bardzo nieregularnymi cyklami (zaburzeniami owulacji) oraz podwyższonym poziomem androgenów (np. uporczywy trądzik, nadmierne owłosienie).

Wczesna diagnoza nie jest powodem do strachu – przeciwnie, daje dostęp do skutecznego leczenia łagodzącego ból i chroni zdrowie reprodukcyjne na przyszłość.

```callout
kind: wskazowka
title: 'Po co obserwować swój cykl?'
text: 'Zapisywanie pierwszego dnia krwawienia, długości okresu, nasilenia bólu i ewentualnych nietypowych objawów (w zwykłym kalendarzu albo aplikacji) pozwala poznać naturalny rytm własnego ciała. Podczas wizyty lekarskiej taka krótka historia z kilku ostatnich miesięcy jest dla lekarza bezcennym źródłem informacji.'
```

```callout
kind: ciekawostka
title: 'Śluz szyjkowy – fizjologiczny znak zmieniających się hormonów'
text: 'Wydzielina z pochwy w trakcie cyklu w sposób naturalny zmienia wygląd i konsystencję – nie jest to objaw infekcji, lecz efekt gry estrogenów i progesteronu. Tuż przed owulacją wysoki poziom **estrogenów** sprawia, że śluz staje się przejrzysty, rozciągliwy i rzadszy (ułatwia przetrwanie i wędrówkę plemników). Po owulacji **progesteron** zagęszcza go, tworząc barierę utrudniającą wnikanie drobnoustrojów i plemników.'
```

```flashcards
title: 'Powtórz kluczowe pojęcia z cyklu menstruacyjnego'
cards:
  - { front: 'Endometrium', back: 'Błona śluzowa wyściełająca wnętrze macicy; w trakcie cyklu odbudowuje się, rozpulchnia, a bez ciąży złuszcza podczas menstruacji.' }
  - { front: 'Owulacja', back: 'Pęknięcie dojrzałego pęcherzyka jajnikowego (wyzwolone pikiem LH) i uwolnienie komórki jajowej do jajowodu.' }
  - { front: 'Ciałko żółte', back: 'Przejściowy gruczoł powstający z pękniętego pęcherzyka w fazie lutealnej; produkuje progesteron.' }
  - { front: 'Endometrioza', back: 'Przewlekła choroba zapalna polegająca na obecności tkanki podobnej do endometrium poza jamą macicy – częsta przyczyna bardzo silnego bólu miesiączkowego.' }
  - { front: 'PCOS (zespół policystycznych jajników)', back: 'Zaburzenie hormonalne prowadzące m.in. do nieregularnych lub rzadkich owulacji i wydłużonych cykli; wymaga opieki lekarskiej.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jaką długość cyklu menstruacyjnego uznaje się za prawidłową normę fizjologiczną u dorosłych kobiet?
    options:
      - text: Około 21–35 dni (przy czym u nastolatek w pierwszych latach po pierwszej miesiączce zmienność bywa jeszcze większa).
        correct: true
      - text: Wyłącznie dokładnie 28 dni – każde odchylenie o dwa dni oznacza chorobę.
        feedback: 28 dni to tylko podręcznikowa średnia. Zdrowe cykle naturalnie różnią się długością między osobami, a nawet między kolejnymi miesiącami.
      - text: Dokładnie 14 dni, ponieważ tyle trwa pełny cykl zmian w macicy.
        feedback: 14 dni to orientacyjna długość samej fazy lutealnej (po owulacji), a nie całego cyklu.
  - question: Który hormon wydzielany gwałtownym wyrzutem przez przysadkę mózgową bezpośrednio uruchamia owulację?
    options:
      - text: LH (hormon luteinizujący).
        correct: true
      - text: Progesteron.
        feedback: Progesteron pojawia się w dużych ilościach dopiero PO owulacji – wytwarza go ciałko żółte.
      - text: Insulina.
        feedback: Insulina jest hormonem trzustki regulującym poziom glukozy we krwi, a nie hormonem wywołującym owulację.
  - question: Co dzieje się w błonie śluzowej macicy (endometrium) pod wpływem progesteronu w fazie lutealnej?
    options:
      - text: Endometrium staje się grube, silnie ukrwione i bogate w gruczoły wydzielnicze, przygotowane do przyjęcia ewentualnego zarodka.
        correct: true
      - text: Endometrium natychmiast się złuszcza i rozpoczyna się krwawienie miesiączkowe.
        feedback: Złuszczanie (menstruacja) następuje dopiero wtedy, gdy ciałko żółte zanika i poziom progesteronu gwałtownie SPADA.
      - text: Endometrium całkowicie zanika do czasu kolejnej owulacji.
        feedback: Przeciwnie – w fazie lutealnej błona śluzowa osiąga największą grubość i gotowość do zagnieżdżenia zarodka.
  - question: Co jest bezpośrednim bodźcem hormonalnym rozpoczynającym menstruację w cyklu bez zapłodnienia?
    options:
      - text: Zanik ciałka żółtego i wynikający z tego nagły spadek stężenia progesteronu oraz estrogenów.
        correct: true
      - text: Gwałtowny wzrost stężenia progesteronu w 28. dniu cyklu.
        feedback: Wysoki progesteron właśnie UTRZYMUJE endometrium. Dopiero jego spadek uruchamia złuszczanie błony śluzowej.
      - text: Nagły skok poziomu LH tuż przed krwawieniem.
        feedback: Gwałtowny skok LH występuje w połowie cyklu (przed owulacją), a nie przed samą miesiączką.
  - question: Które sytuacje są wyraźnym sygnałem, aby skonsultować się z lekarzem, zamiast je bagatelizować?
    multiple: true
    options:
      - { text: bardzo silny ból miesiączkowy wyłączający ze szkoły i codziennych zajęć, correct: true }
      - { text: wyjątkowo obfite krwawienia z dużymi skrzepami i objawami silnego osłabienia, correct: true }
      - { text: długość cyklu wahająca się między 27 a 30 dni przy dobrym samopoczuciu }
      - { text: brak miesiączki przez kilka miesięcy lub skrajnie nieregularne cykle, correct: true }
    explanation: Niewielkie wahania długości cyklu w granicach normy są naturalne, natomiast paraliżujący ból (np. przy endometriozie), bardzo obfite krwawienia czy długi brak miesiączki wymagają diagnostyki lekarskiej.
```

## Podsumowanie

- **Cykl menstruacyjny** liczy się od pierwszego dnia krwawienia do dnia poprzedzającego kolejną miesiączkę; jego fizjologiczna norma u dorosłych to ok. **21–35 dni** (28 dni to tylko średnia podręcznikowa).
- Cyklem steruje współpraca przysadki mózgowej (**FSH**, **LH**) i jajników (**estrogeny**, **progesteron**) oparta na **sprzężeniu zwrotnym** – szczyt estrogenów wyzwala nagły wyrzut LH, który uruchamia **owulację**.
- W czterech fazach (menstruacja, faza folikularna, owulacja, faza lutealna) dojrzewanie pęcherzyka w jajniku jest ściśle zsynchronizowane z odbudową i rozpulchnianiem **endometrium** w macicy.
- Faza lutealna trwa zwykle ok. 12–14 dni, natomiast długość fazy folikularnej jest zmienna – dlatego owulacja nie wypada zawsze w 14. dniu.
- Wahania hormonalne naturalnie wpływają na energię, sen i samopoczucie, ale silny ból utrudniający życie, bardzo obfite krwawienia lub długotrwałe zaburzenia cyklu (np. w przebiegu endometriozy czy PCOS) wymagają konsultacji z lekarzem.
