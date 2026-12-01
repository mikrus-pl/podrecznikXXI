---
title: "Cykl miesiączkowy"
requirements: ["III.11.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest cykl miesiączkowy i jak liczy się jego długość,'
  - 'opiszesz cztery fazy cyklu miesiączkowego oraz rolę estrogenów i progesteronu,'
  - 'wymienisz czynniki, które mogą wpływać na przebieg i regularność cyklu miesiączkowego.'
keywords: [cykl miesiączkowy, menstruacja, krwawienie miesiączkowe, endometrium, faza przedowulacyjna, owulacja, jajeczkowanie, faza poowulacyjna, estrogeny, progesteron]
---

## Pokój przygotowywany co miesiąc

Wyobraź sobie pokój gościnny, który co miesiąc jest starannie szykowany na przyjazd bardzo ważnego gościa: ścielone jest miękkie łóżko, włączane ogrzewanie i szykowane świeże zapasy. Jeśli gość tym razem nie przyjeżdża, pokój jest sprzątany, a po kilku dniach przygotowania ruszają od nowa.

Dokładnie tak – w powtarzającym się, precyzyjnym rytmie – pracuje układ rozrodczy kobiety. Tym „pokojem” jest **macica** wyścielona od wewnątrz błoną śluzową (**endometrium**), a cykliczny rytm przygotowań i odnowy nazywamy **cyklem miesiączkowym**.

## Co to jest cykl miesiączkowy i jak go liczymy?

```callout
kind: definicja
title: Cykl miesiączkowy
text: '**Cykl miesiączkowy** to powtarzający się szereg zmian w jajnikach i błonie śluzowej macicy, sterowanych przez hormony. Jego celem jest przygotowanie komórki jajowej oraz wnętrza macicy na ewentualną ciążę.'
```

Aby łatwo orientować się w przebiegu cyklu, lekarze i biolodzy przyjęli prostą zasadę liczenia dni:
- **dzień 1. cyklu** to **pierwszy dzień krwawienia miesiączkowego**,
- **ostatni dzień cyklu** to dzień bezpośrednio poprzedzający kolejne krwawienie.

W podręcznikach jako przykład opisuje się zwykle cykl trwający **28 dni**, ponieważ łatwo podzielić go na równe części. W rzeczywistości organizm nie jest zegarkiem ze sztywnym mechanizmem! U dorosłej, zdrowej kobiety prawidłowy cykl może trwać od **21 do 35 dni**. Co więcej, u nastolatek w pierwszych 2–3 latach po pojawieniu się pierwszej miesiączki cykle bardzo często są jeszcze **nieregularne** – mogą być raz dłuższe, raz krótsze – ponieważ układ hormonalny dopiero uczy się pracować w równym rytmie.

## Cztery fazy cyklu miesiączkowego

Dla przejrzystości prześledźmy cztery kolejne etapy na przykładzie modelowego cyklu trwającego 28 dni. W rzeczywistości długość pierwszych dwóch faz może się różnić u różnych osób.

Przesuwaj dzień cyklu i obserwuj naraz jajnik i błonę śluzową macicy.

```scene
model: biologia/cykl-menstruacyjny
title: Cykl dzień po dniu – jajnik i macica
caption: 'Krzywe są schematyczne – pokazują kolejność zmian, a nie dokładne stężenia. Na rysunku faza przedowulacyjna nazywa się „folikularna” (od pęcherzyka), a poowulacyjna – „lutealna”. Model zakłada, że po owulacji mija 14 dni.'
height: 480
start: steps
params: { dzien: 1, dlugosc: 28, sprzezenie: false, odtwarzaj: false }
steps:
  - title: Dzień 1. – początek krwawienia
    text: 'Oś pokazuje dni cyklu 28-dniowego. **Dzień 1.** to pierwszy dzień krwawienia: błona śluzowa macicy (dolne pasmo) złuszcza się i wypływa z krwią – czerwone dni 1–5.'
    state: { dzien: 1, dlugosc: 28, odtwarzaj: false }
  - title: Faza przedowulacyjna – odbudowa
    text: 'W jajniku dojrzewa pęcherzyk z komórką jajową (zielone kółka) i wydziela coraz więcej **estrogenów** (zielona krzywa). Pod ich wpływem błona śluzowa macicy odbudowuje się i grubieje.'
    state: { dzien: 10, dlugosc: 28, odtwarzaj: false }
  - title: Owulacja – ok. 14. dnia
    text: 'Gdy estrogenów jest najwięcej, przysadka mózgowa wysyła silny sygnał (fioletowy szczyt w górnym paśmie). Pęcherzyk pęka i uwalnia komórkę jajową do jajowodu – to **owulacja**.'
    state: { dzien: 14, dlugosc: 28, odtwarzaj: false }
  - title: Faza poowulacyjna – progesteron
    text: 'Z pękniętego pęcherzyka powstaje **ciałko żółte** (żółte kółka), które wydziela **progesteron** (żółta krzywa). Błona śluzowa jest gruba, miękka i bogato ukrwiona – gotowa na przyjęcie zarodka.'
    state: { dzien: 21, dlugosc: 28, odtwarzaj: false }
  - title: Bez zapłodnienia – nowy cykl
    text: 'Gdy nie dojdzie do zapłodnienia, ciałko żółte zanika, progesteron spada, a błona śluzowa znów się złuszcza. Zaczyna się kolejny cykl.'
    state: { dzien: 28, dlugosc: 28, odtwarzaj: false }
  - title: Dłuższy cykl – owulacja później
    text: 'Cykl **32-dniowy**: po owulacji nadal mija ok. 14 dni, więc owulacja wypada ok. **18. dnia** ($32 - 14 = 18$). Wydłużyła się tylko faza przed owulacją.'
    state: { dzien: 18, dlugosc: 32, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Ustaw długość cyklu na 21 dni, a potem na 35 dni. Którego dnia wypada wtedy owulacja? Która faza zmienia długość, a która nie?'
    state: { dzien: 1, dlugosc: 28, odtwarzaj: false }
parts:
  - id: fazy
    name: Fazy cyklu
    text: 'Krwawienie miesiączkowe, faza przedowulacyjna (na rysunku: „folikularna”), owulacja i faza poowulacyjna („lutealna”). Nawiasy nad paskiem pokazują, ile dni trwa część **przed** owulacją, a ile **po** niej.'
  - id: owulacja
    name: Dzień owulacji
    text: 'Biała kropka i przerywana linia. Owulacja wypada ok. **14 dni przed** kolejną miesiączką – w dłuższym cyklu później niż 14. dnia.'
  - id: fsh-lh
    name: Sygnały z przysadki mózgowej
    text: 'Przysadka wysyła do jajnika hormony-sygnały: **FSH** pobudza dojrzewanie pęcherzyka, a szczyt **LH** tuż przed owulacją sprawia, że pęcherzyk pęka.'
  - id: sprzezenie
    name: Jajnik „odpowiada” przysadce
    text: 'Pasek między dwoma górnymi pasmami. Hormony jajnika zwykle hamują przysadkę (różowa przerywana linia), a tuż przed owulacją bardzo dużo estrogenów ją pobudza (zielony odcinek).'
  - id: estrogeny-progesteron
    name: Estrogeny i progesteron
    text: '**Estrogeny** wydziela dojrzewający pęcherzyk – odbudowują błonę śluzową macicy. **Progesteron** wydziela ciałko żółte po owulacji – przygotowuje błonę śluzową na przyjęcie zarodka.'
  - id: jajnik
    name: Pęcherzyk i ciałko żółte
    text: 'Zielone kółka to pęcherzyki z komórką jajową, żółte – ciałko żółte. Bez zapłodnienia ciałko żółte zanika po kilkunastu dniach.'
  - id: endometrium
    name: Błona śluzowa macicy (endometrium)
    text: 'Wysokość pola to grubość błony śluzowej: złuszcza się w czasie krwawienia, odbudowuje pod wpływem estrogenów i najgrubsza jest w fazie poowulacyjnej.'
controls:
  - { id: dzien, label: Dzień cyklu, type: slider, min: 1, max: 35, step: 1, value: 1 }
  - { id: dlugosc, label: Długość cyklu, type: slider, min: 21, max: 35, step: 1, value: 28, unit: dni }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```steps
title: Przebieg cyklu miesiączkowego (przykład 28-dniowy)
steps:
  - icon: 💧
    title: '1. Krwawienie miesiączkowe (menstruacja) – ok. dni 1–5'
    text: 'Jeśli w poprzednim cyklu nie doszło do zapłodnienia, gwałtownie spada stężenie hormonów (zwłaszcza progesteronu). Gruba błona śluzowa macicy nie jest już potrzebna – zaczyna się złuszczać i jest wydalana przez pochwę wraz z niewielką ilością krwi. Krwawienie trwa zwykle 3–7 dni.'
  - icon: 🌱
    title: '2. Faza przedowulacyjna (odbudowy) – ok. dni 6–13'
    text: 'Przysadka mózgowa daje sygnał jajnikowi: w pęcherzyku zaczyna dojrzewać nowa komórka jajowa. Jajnik produkuje coraz więcej **estrogenów**, pod których wpływem błona śluzowa macicy szybko się odbudowuje i grubieje.'
  - icon: ✨
    title: '3. Owulacja (jajeczkowanie) – ok. 14. dnia'
    text: 'Dojrzały pęcherzyk w jajniku pęka i uwalnia komórkę jajową, która zostaje przechwycona przez jajowód. Komórka jajowa jest zdolna do zapłodnienia przez około 12–24 godziny.'
  - icon: 🛏️
    title: '4. Faza poowulacyjna (lutealna) – ok. dni 15–28'
    text: 'W jajniku w miejscu pękniętego pęcherzyka powstaje ciałko żółte wytwarzające **progesteron**. Pod jego wpływem błona śluzowa macicy staje się bardzo gruba, miękka i bogato ukrwiona – gotowa na przyjęcie zarodka. Jeśli nie dojdzie do zapłodnienia, poziom progesteronu spada i znów zaczyna się krwawienie miesiączkowe.'
done: Znam wszystkie cztery fazy cyklu
```

Wszystkie najważniejsze informacje warto zebrać w jednym miejscu:

| Faza cyklu | Orientacyjne dni (cykl 28-dniowy) | Co dzieje się w jajniku? | Co dzieje się z błoną śluzową macicy? | Dominujący hormon |
| --- | --- | --- | --- | --- |
| **Krwawienie miesiączkowe** | Dni 1–5 | Niski poziom hormonów, początek przygotowań nowego pęcherzyka | Złuszczanie niepotrzebnej warstwy i wydalanie jej z krwią | Niskie stężenie estrogenów i progesteronu |
| **Faza przedowulacyjna** | Dni 6–13 | Dojrzewanie pęcherzyka z komórką jajową | Stopniowa odbudowa i pogrubianie | **Estrogeny** |
| **Owulacja** | Ok. 14. dnia | Pęknięcie pęcherzyka i uwolnienie komórki jajowej do jajowodu | Gruba, przygotowywana dalej | Szczyt estrogenów i sygnał z przysadki |
| **Faza poowulacyjna** | Dni 15–28 | Powstanie i działanie ciałka żółtego | Maksymalnie gruba, miękka, bogato ukrwiona | **Progesteron** |

```callout
kind: ciekawostka
title: Ile krwi traci się podczas miesiączki?
text: 'Podczas całej kilkudniowej miesiączki organizm traci średnio zaledwie **30–80 ml krwi** – czyli mniej więcej tyle, ile mieści się w 2–5 łyżkach stołowych. Wydaje się, że jest jej znacznie więcej, ponieważ miesza się ona ze śluzem i fragmentami złuszczonej błony śluzowej.'
```

```callout
kind: zapamietaj
title: Kiedy przypada owulacja?
text: 'Faza poowulacyjna jest najbardziej stałą częścią cyklu – trwa zazwyczaj około **14 dni**. Oznacza to, że owulacja przypada z reguły około 14 dni **przed** następną miesiączką, a nie zawsze w 14. dniu od jej początku! Przykładowo w cyklu 32-dniowym owulacja następuje zazwyczaj około 18. dnia. Pamiętaj też, że plemniki potrafią przetrwać w drogach rodnych kobiety nawet 3–5 dni, dlatego dni płodne obejmują kilka dni przed owulacją i sam czas owulacji.'
```

## Co wpływa na przebieg cyklu miesiączkowego?

Cykl miesiączkowy jest sterowany przez delikatną oś hormonalną łączącą mózg (podwzgórze i przysadkę mózgową) z jajnikami. Dzięki temu regularność cyklu jest czułym „barometrem” ogólnego stanu zdrowia. Kiedy organizm odczuwa przeciążenie, potrafi przesunąć owulację albo czasowo zatrzymać miesiączkowanie, żeby zaoszczędzić energię.

Na długość, regularność oraz przebieg cyklu mogą wpływać:
- **Silny lub długotrwały stres** – hormony stresu potrafią zaburzyć sygnały wysyłane przez mózg do jajników, przez co miesiączka może się opóźnić (np. przed ważnym egzaminem lub po trudnym przeżyciu).
- **Niedożywienie, restrykcyjne diety i gwałtowny spadek masy ciała** – organizm potrzebuje odpowiednich zasobów energii i tkanki tłuszczowej do produkcji hormonów płciowych; zbyt mała ilość jedzenia często prowadzi do zaniku miesiączki.
- **Bardzo intensywny, wyczerpujący trening fizyczny** – zwłaszcza jeśli wysiłkowi nie towarzyszy wystarczająca ilość kalorii i odpoczynku.
- **Niedobór snu i rozregulowany rytm dobowy** – np. częste zarywanie nocy albo podróże ze zmianą strefy czasowej.
- **Infekcje, choroby przewlekłe i leki** – nawet zwykłe przeziębienie z wysoką gorączką potrafi lekko przesunąć termin kolejnego krwawienia.
- **Wahania hormonalne** – naturalne w pierwszych latach dojrzewania, a czasem związane np. z pracą tarczycy.

```callout
kind: wskazowka
title: Kalendarzyk miesiączkowy i sygnały dla lekarza
text: 'Zapisywanie dat początku i końca miesiączki (w notesie lub prostej aplikacji) pomaga lepiej poznać rytm własnego ciała i przygotować się na kolejny cykl. Warto skonsultować się z lekarzem (pediatrą lub ginekologiem), gdy: bóle miesiączkowe są tak silne, że uniemożliwiają chodzenie do szkoły, krwawienia są bardzo obfite lub trwają dłużej niż 7–8 dni, albo gdy miesiączka nie pojawia się przez kilka miesięcy.'
```

```callout
kind: ciekawostka
title: Skąd biorą się skurcze i gorszy nastrój przed miesiączką?
text: 'Na kilka dni przed krwawieniem niektóre osoby odczuwają tzw. **zespół napięcia przedmiesiączkowego (PMS)** – zmęczenie, większą wrażliwość emocjonalną czy lekki ból brzucha. Odpowiadają za to gwałtowne spadki stężenia hormonów pod koniec fazy poowulacyjnej oraz łagodne skurcze mięśni macicy pomagające złuszczać endometrium. Ulgę często przynosi ciepły termofor na podbrzusze, spokojny spacer, rozciąganie, sen i odpowiednie nawodnienie.'
```

## Utrwal wiedzę

Ułóż etapy cyklu miesiączkowego w poprawnej kolejności – zaczynając od pierwszego dnia cyklu.

```order
task: Ułóż fazy cyklu miesiączkowego od dnia 1. do końca cyklu.
items:
  - 'Krwawienie miesiączkowe (złuszczanie niepotrzebnej błony śluzowej macicy)'
  - 'Faza przedowulacyjna (dojrzewanie komórki jajowej i odbudowa endometrium pod wpływem estrogenów)'
  - 'Owulacja (uwolnienie dojrzałej komórki jajowej z jajnika do jajowodu)'
  - 'Faza poowulacyjna (pogrubienie i ukrwienie błony śluzowej pod wpływem progesteronu)'
```

Sprawdź najważniejsze pojęcia na fiszkach – kliknij kartę, aby zobaczyć odpowiedź.

```flashcards
title: Fiszki – słowniczek cyklu miesiączkowego
cards:
  - { front: 'Endometrium', back: 'Błona śluzowa wyścielająca wnętrze macicy; co miesiąc odbudowuje się i grubieje, a jeśli nie dojdzie do zapłodnienia – złuszcza się w czasie miesiączki.' }
  - { front: 'Owulacja (jajeczkowanie)', back: 'Moment uwolnienia dojrzałej komórki jajowej z pęcherzyka jajnikowego do jajowodu.' }
  - { front: 'Dzień 1. cyklu', back: 'Pierwszy dzień krwawienia miesiączkowego.' }
  - { front: 'Rola estrogenów w cyklu', back: 'Pobudzają odbudowę błony śluzowej macicy w fazie przedowulacyjnej i towarzyszą dojrzewaniu komórki jajowej.' }
  - { front: 'Rola progesteronu w cyklu', back: 'Sprawia, że w fazie poowulacyjnej błona śluzowa macicy staje się gruba, miękka i bogato ukrwiona, gotowa na przyjęcie zarodka.' }
```

```reveal
title: Zadanie – oblicz orientacyjny dzień owulacji
prompt: 'Dorosła kobieta ma regularne cykle miesiączkowe trwające 30 dni. Ostatnia miesiączka zaczęła się 1 maja. Około którego dnia maja można spodziewać się owulacji?'
hint: 'Pamiętaj, że owulacja przypada zazwyczaj około 14 dni PRZED końcem cyklu (przed kolejną miesiączką).'
answer: 'Skoro cały cykl trwa 30 dni, a faza poowulacyjna około 14 dni, to owulacja przypada około $30 - 14 = 16.$ dnia cyklu. Jeśli dzień 1. to 1 maja, to 16. dzień cyklu wypada około **16 maja**.'
```

```reveal
title: Zagadka biologiczna – dlaczego skrajne odchudzanie zatrzymuje miesiączkę?
prompt: 'U nastolatki, która zaczęła stosować bardzo restrykcyjną dietę głodówkową i w krótkim czasie gwałtownie schudła, miesiączka całkowicie zniknęła na kilka miesięcy. Dlaczego organizm w ten sposób reaguje i co oznacza ten sygnał?'
hint: 'Pomyśl o wydatkach energetycznych organizmu i roli tkanki tłuszczowej w gospodarce hormonalnej.'
answer: 'Mózg odbiera skrajny niedobór energii i gwałtowną utratę masy ciała jako stan zagrożenia głodem. Aby chronić najważniejsze narządy (serce, mózg), ogranicza wydzielanie hormonów pobudzających jajniki i wstrzymuje owulację oraz miesiączkowanie. **Zanik miesiączki przy odchudzaniu to poważny sygnał ostrzegawczy** (zagrażający m.in. wytrzymałości kości!), z którym należy niezwłocznie zgłosić się do lekarza.'
```

## Sprawdź się

```quiz
title: Sprawdź wiedzę o cyklu miesiączkowym
questions:
  - question: Jaką datę uznaje się za pierwszy dzień cyklu miesiączkowego?
    options:
      - { text: 'Pierwszy dzień krwawienia miesiączkowego.', correct: true }
      - { text: 'Dzień zakończenia krwawienia miesiączkowego.', feedback: 'Cykl liczy się od samego początku krwawienia, a nie od jego końca.' }
      - { text: 'Dzień owulacji.', feedback: 'Owulacja wypada dopiero w trakcie cyklu – zazwyczaj ok. 14 dni przed następną miesiączką.' }
  - question: Co jest bezpośrednią przyczyną krwawienia miesiączkowego?
    options:
      - { text: 'Złuszczanie się niepotrzebnej w danym cyklu, grubej błony śluzowej macicy po spadku stężenia hormonów.', correct: true }
      - { text: 'Pęknięcie pęcherzyka jajnikowego w dniu owulacji.', feedback: 'Pęknięcie pęcherzyka to owulacja, która następuje znacznie później niż miesiączka.' }
      - { text: 'Uraz wewnętrznej ściany pochwy.', feedback: 'Miesiączka jest całkowicie naturalnym procesem fizjologicznym w macicy, a nie wynikiem urazu.' }
  - question: Które zdanie o długości cyklu miesiączkowego jest prawdziwe?
    options:
      - { text: 'Fizjologiczna norma u dorosłych to ok. 21–35 dni, a u nastolatek w pierwszych latach cykle mogą być jeszcze nieregularne.', correct: true }
      - { text: 'Zdrowy cykl musi trwać dokładnie 28 dni co do godziny.', feedback: '28 dni to tylko podręcznikowa średnia – organizm zdrowej kobiety może mieć krótsze lub dłuższe cykle.' }
      - { text: 'Każda różnica o 2 dni oznacza poważną chorobę.', feedback: 'Niewielkie wahania długości cyklu są zupełnie normalne.' }
  - question: W której fazie cyklu dominuje progesteron, sprawiając, że błona śluzowa macicy jest najbardziej ukrwiona i gotowa na zagnieżdżenie zarodka?
    options:
      - { text: 'W fazie poowulacyjnej (lutealnej).', correct: true }
      - { text: 'Podczas krwawienia miesiączkowego.', feedback: 'Podczas krwawienia stężenie progesteronu jest niskie.' }
      - { text: 'W fazie przedowulacyjnej.', feedback: 'W fazie przedowulacyjnej dominują estrogeny odbudowujące endometrium.' }
  - question: Zaznacz wszystkie czynniki, które mogą zaburzyć regularność cyklu miesiączkowego.
    multiple: true
    options:
      - { text: 'silny, długotrwały stres', correct: true }
      - { text: 'restrykcyjna dieta i gwałtowny spadek masy ciała', correct: true }
      - { text: 'bardzo wyczerpujące treningi bez odpoczynku i odpowiedniego jedzenia', correct: true }
      - { text: 'regularny sen i zbilansowane posiłki', feedback: 'Sen i dobre odżywianie wspierają równowagę hormonalną i regularność cyklu.' }
```

## Podsumowanie

- **Cykl miesiączkowy** liczy się od pierwszego dnia krwawienia do dnia przed kolejnym krwawieniem; u dorosłych trwa zwykle **21–35 dni** (średnio 28 dni), a u nastolatek przez pierwsze lata może być nieregularny.
- Cztery kolejne fazy cyklu to: **krwawienie miesiączkowe**, **faza przedowulacyjna**, **owulacja** i **faza poowulacyjna**.
- W fazie przedowulacyjnej **estrogeny** odbudowują błonę śluzową macicy (endometrium), a w fazie poowulacyjnej **progesteron** przygotowuje ją do przyjęcia zarodka.
- Podczas **owulacji** jajnik uwalnia dojrzałą komórkę jajową do jajowodu (zwykle ok. 14 dni przed kolejną miesiączką).
- Na przebieg cyklu silnie wpływają stres, sposób odżywiania, masa ciała, intensywny wysiłek, sen, infekcje i wahania hormonalne.
