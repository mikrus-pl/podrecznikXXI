---
title: "Laboratorium: moje pierwsze doświadczenie i raport"
requirements: ["2.1", "2.2", "2.3", "2.4", "2.5", "p1.1"]
minutes: 45
status: szkic
goals:
  - 'przeprowadzisz bezpiecznie rozdzielenie mieszaniny piasku i soli kuchennej według instrukcji laboratoryjnej,'
  - 'zastosujesz w praktyce poznany sprzęt laboratoryjny (m.in. zlewkę, bagietkę, lejek z bibułą, statyw, kolbę stożkową i parownicę),'
  - 'zapiszesz obserwacje w dzienniku laboratoryjnym i sporządzisz pełny raport z tabelą, analizą wyników i wnioskami.'
keywords: [laboratorium, rozdzielanie mieszanin, sączenie, przesącz, odparowanie, krystalizacja, raport laboratoryjny, dziennik laboratoryjny]
---

## Misja: odzyskać czystą sól z zanieczyszczonej mieszaniny!

Wyobraź sobie taką sytuację: podczas prac kuchennych lub w dawnej kopalni soli do worka z białą solą kuchenną ($\text{NaCl}$) wsypał się drobny piasek. Przebieranie ziarenek pęsetą zajęłoby tygodnie! A jednak w pracowni chemicznej można rozdzielić taką mieszaninę w kilkanaście minut, otrzymując osobno czysty piasek i osobno białe kryształki soli.

Jak to możliwe? Wykorzystasz jedną prostą różnicę we właściwościach obu substancji: **sól kuchenna bardzo dobrze rozpuszcza się w wodzie, natomiast piasek nie rozpuszcza się w wodzie wcale**.

Dziś wykonasz swoje **pierwsze w pełni udokumentowane laboratorium** – od sprawdzenia stanowiska i zasad BHP, przez przeprowadzenie trzech kolejnych operacji laboratoryjnych, aż po wpis do dziennika laboratoryjnego i końcowy raport.

## Przygotowanie stanowiska i zasady BHP

Zanim zaczniesz, sprawdź, czy na stanowisku znajduje się cały potrzebny sprzęt oraz odczynniki.

**Sprzęt i szkło laboratoryjne:**
- waga laboratoryjna, szkiełko zegarkowe, szpatułka,
- cylinder miarowy ($50\ \text{cm}^3$ lub $100\ \text{cm}^3$),
- zlewka ($150\ \text{cm}^3$) i szklana bagietka,
- lejek szklany, krążek bibuły filtracyjnej,
- statyw laboratoryjny z pierścieniem (lub uchwytem do lejka),
- kolba stożkowa ($150\ \text{cm}^3$),
- parownica porcelanowa, trójnóg z siatką ceramiczną, palnik laboratoryjny (albo płyta grzejna), szczypce metalowe,
- okulary ochronne i fartuch.

**Odczynniki:**
- ok. $10\ \text{g}$ mieszaniny soli kuchennej ($\text{NaCl}$) i czystego piasku (np. w proporcji $1:1$),
- woda ($40\ \text{cm}^3$).

```callout
kind: uwaga
title: BHP w tym laboratorium – trzy złote reguły
text: |
  1. Podczas ogrzewania parownicy **obowiązkowo noś okulary ochronne** – pod koniec odparowywania drobinki gorącej soli potrafią delikatnie odpryskiwać!
  2. Zwiąż długie włosy i zwiń luźne rękawy przed zapaleniem palnika.
  3. Gorącej parownicy nigdy nie dotykaj palcami – zdejmuj ją ze stojaka wyłącznie za pomocą **szczypiec** i odstawiaj na płytkę żaroodporną.
```

## Instrukcja laboratoryjna krok po kroku

```scene
model: chemia/plan-doswiadczenia
title: Rozdzielanie mieszaniny soli i piasku
caption: 'Wybierz etap i naciśnij Start. Lupa pokazuje model drobinowy: drobiny wody są niebieskie, drobiny soli – fioletowe i zielone, ziarno piasku – brązowe. Model nie zachowuje proporcji.'
height: 460
params: { widok: rozdzielanie }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 1, label: '1 ważenie' }, { value: 2, label: '2 rozpuszczanie' }, { value: 3, label: '3 sączenie' }, { value: 4, label: '4 odparowanie' }]
    value: 1
  - { id: drobiny, label: Lupa – drobiny, type: toggle, value: false }
steps:
  - title: Odważenie próbki
    text: 'Na wadze leży szkiełko zegarkowe, a waga jest wyzerowana przyciskiem **TARE**. Naciśnij **Start** – mieszaniny przybywa aż do **10,0 g**.'
    state: { etap: 1, drobiny: false }
  - title: Pod lupą
    text: 'W powiększeniu widać dwa rodzaje ziarenek: białe kryształki soli i żółtawoszare ziarenka piasku. To mieszanina **niejednorodna**.'
    state: { etap: 1, drobiny: true, wyniki: true }
  - title: Rozpuszczanie
    text: 'Do zlewki z mieszaniną wlewamy $40\ \text{cm}^3$ wody i mieszamy bagietką. Naciśnij **Start**: kryształki soli znikają, a piasek opada na dno.'
    state: { etap: 2, drobiny: false }
  - title: Dokąd znika sól?
    text: 'Sól nie znika naprawdę – rozpada się na drobiny, które rozchodzą się między drobinami wody. Ziarno piasku zostaje w całości. Uruchom etap jeszcze raz i patrz w lupę.'
    state: { etap: 2, drobiny: true }
  - title: Sączenie
    text: 'Ciecz przelewamy po bagietce na sączek w lejku. Piasek zostaje na bibule – to **osad**. Do kolby stożkowej spływa klarowny roztwór soli – **przesącz**.'
    state: { etap: 3, drobiny: false }
  - title: Dlaczego sól przechodzi przez bibułę?
    text: 'Drobiny wody i soli są dużo mniejsze od porów bibuły, więc przez nie przechodzą. Ziarno piasku jest za duże i zostaje na sączku.'
    state: { etap: 3, drobiny: true }
  - title: Odparowanie
    text: 'Przesącz ogrzewamy w parownicy na trójnogu z siatką – w **okularach ochronnych**. Gdy na dnie zostaje wilgotna biała papka, palnik gaśnie: resztę wody odparuje ciepło parownicy.'
    state: { etap: 4, drobiny: false }
  - title: Woda odlatuje, sól zostaje
    text: 'Drobiny wody odlatują jako para, a drobiny soli zbliżają się do siebie i znów tworzą kryształki.'
    state: { etap: 4, drobiny: true }
parts:
  - id: waga
    name: Waga laboratoryjna
    text: 'Najpierw kładziemy szkiełko zegarkowe i zerujemy wagę (**TARE**), potem dosypujemy mieszaninę szpatułką.'
  - id: mieszanina
    name: Mieszanina soli i piasku
    text: 'Około 10 g – mniej więcej po połowie soli i piasku. Gołym okiem widać oba składniki.'
  - id: zlewka
    name: Zlewka z wodą
    text: '$40\ \text{cm}^3$ wody odmierzonej cylindrem. Sól się w niej rozpuszcza, piasek – nie.'
  - id: bagietka
    name: Bagietka
    text: 'Mieszamy nią zawartość zlewki, a potem przelewamy ciecz po niej na sączek – bez rozchlapywania.'
  - id: statyw
    name: Statyw z pierścieniem
    text: 'Trzyma lejek nieruchomo nad kolbą.'
  - id: lejek
    name: Lejek
    text: 'Podtrzymuje sączek. Jego nóżka dotyka wewnętrznej ścianki kolby.'
  - id: bibula
    name: Sączek z bibuły
    text: 'Bibuła złożona w stożek. Przepuszcza wodę z rozpuszczoną solą, a zatrzymuje ziarenka piasku.'
  - id: kolba
    name: Kolba stożkowa
    text: 'Zbiera ciecz, która przeszła przez sączek.'
  - id: osad
    name: Osad
    text: 'Wilgotny piasek, który został na bibule.'
  - id: przesacz
    name: Przesącz
    text: 'Klarowny, bezbarwny roztwór soli w kolbie.'
  - id: parownica
    name: Parownica
    text: 'Porcelanowa miseczka – w niej odparowuje woda z przesączu, a zostaje sól.'
  - id: trojnog
    name: Trójnóg z siatką
    text: 'Podpiera parownicę nad palnikiem; siatka rozprowadza ciepło.'
  - id: palnik
    name: Palnik
    text: 'Gaśnie, zanim sól całkiem wyschnie – inaczej gorące kryształki zaczęłyby pryskać.'
  - id: okulary
    name: Okulary ochronne
    text: 'Obowiązkowe przy ogrzewaniu parownicy: pod koniec drobinki gorącej soli mogą odpryskiwać. Gorącą parownicę zdejmuje się szczypcami.'
  - id: lupa
    name: Lupa – model drobinowy
    text: 'Niebieskie kółka to drobiny wody, fioletowe i zielone – drobiny soli, brązowy kształt – ziarno piasku. Proporcje umowne: naprawdę drobiny są miliony razy mniejsze od ziarenka.'
```

Wykonuj czynności spokojnie, w dokładnie podanej kolejności, notując obserwacje w dzienniku po każdym etapie.

```steps
title: Rozdzielanie mieszaniny soli kuchennej i piasku
steps:
  - icon: ⚖️
    title: 'Krok 1: Oględziny i odważenie próbki'
    text: 'Połóż szkiełko zegarkowe na wadze laboratoryjnej, wciśnij przycisk **TARE** i odważ szpatułką dokładnie $10{,}0\ \text{g}$ mieszaniny soli z piaskiem. Przyjrzyj się jej – widać drobne, półprzezroczyste kryształki soli i żółtawoszare ziarenka piasku.'
  - icon: 💧
    title: 'Krok 2: Rozpuszczanie w zlewce'
    text: 'Przesyp mieszaninę do zlewki. Odmierz cylindrem miarowym $40\ \text{cm}^3$ wody (odczyt przy dolnym menisku!), wlej do zlewki i mieszaj spokojnie **bagietką** przez 1–2 minuty, aż wszystkie kryształki soli znikną.'
  - icon: 📐
    title: 'Krok 3: Przygotowanie zestawu do sączenia'
    text: 'Złóż okrągłą **bibułę filtracyjną** na pół, a potem jeszcze raz na ćwiartkę. Rozchyl tak, aby po jednej stronie była 1 warstwa, a po drugiej 3 warstwy papieru – powstanie stożkowaty sączek. Włóż go do **lejka**, zwilż kilkoma kroplami wody, żeby przylegał do szkła, i umieść lejek w pierścieniu **statywu laboratoryjnego** nad **kolbą stożkową** (nóżka lejka powinna dotykać wewnętrznej ścianki kolby).'
  - icon: 🧪
    title: 'Krok 4: Sączenie po bagietce'
    text: 'Przelewaj zawartość zlewki powoli na sączek, kierując strumień cieczy po szklanej **bagietce** (zapobiega to rozchlapywaniu!). Nie nalewaj cieczy powyżej górnej krawędzi bibuły. Czysta ciecz spływająca do kolby stożkowej to **przesącz**, a piasek zostaje na bibule jako **osad**.'
  - icon: 🔥
    title: 'Krok 5: Odparowanie przesączu w parownicy'
    text: 'Przelej część przesączu (ok. $15\text{–}20\ \text{cm}^3$, żeby zdążyć na lekcji) z kolby stożkowej do **parownicy** ustawionej na **trójnogu z siatką**. Podgrzewaj ostrożnie nad **palnikiem laboratoryjnym** (lub na płycie grzejnej) aż woda niemal całkowicie odparuje. Gdy zacznie pojawiać się biały osad i usłyszysz lekkie trzaski, zmniejsz płomień lub wyłącz ogrzewanie – reszta wody odparuje od ciepła parownicy!'
  - icon: ❄️
    title: 'Krok 6: Ostudzenie, oględziny i porządek'
    text: 'Zdejmij gorącą parownicę **szczypcami** na płytkę żaroodporną i poczekaj kilka minut, aż ostygnie. Obejrzyj biały nalot krystaliczny w parownicy i ziarenka na sączku. Umyj szkło, wytrzyj blat i umyj ręce.'
done: Znam wszystkie 6 etapów laboratorium
```

```callout
kind: wskazowka
title: Dlaczego w kroku 5 wyłączamy ogień chwilę przed wyschnięciem?
text: 'Rozgrzana porcelanowa parownica długo trzyma ciepło. Wyłączenie palnika, gdy na dnie jest już wilgotna biała papka, chroni przed gwałtownym pryskaniem drobnych kryształków soli i pozwala zaoszczędzić czas.'
```

## Wariant badawczy: co przyspiesza rozpuszczanie? (eksperyment)

Jeśli nauczyciel rozszerzy lekcję o część eksperymentalną (lub wykonasz tę próbę bezpiecznie w domu z solą kuchenną i wodą), możesz zbadać, jak **rozdrobnienie** oraz **mieszanie** wpływają na czas rozpuszczania soli.

- **Pytanie badawcze:** Jak stopień rozdrobnienia soli i mieszanie roztworu wpływają na czas rozpuszczenia $5\ \text{g}$ soli w $50\ \text{cm}^3$ wody w temperaturze $20^\circ\text{C}$?
- **Zmienna niezależna (przyczyna):** sposób przygotowania próby (grube kryształy bez mieszania vs drobna sól bez mieszania vs drobna sól z mieszaniem).
- **Zmienna zależna (skutek):** czas całkowitego rozpuszczenia soli mierzony stoperem w sekundach.
- **Zmienne kontrolowane:** masa soli ($5{,}0\ \text{g}$), objętość wody ($50\ \text{cm}^3$), temperatura wody ($20^\circ\text{C}$), rozmiar zlewek.

```scene
model: chemia/plan-doswiadczenia
title: Trzy próby, jedna zmiana naraz
caption: 'Wybierz parę prób i naciśnij Start (czas przyspieszony 50 razy). Uczciwa para różni się tylko jedną rzeczą.'
height: 460
params: { widok: plan }
controls:
  - id: porownaj
    label: Porównuję
    type: choice
    options: [{ value: brak, label: wszystkie }, { value: '1-2', label: '1 i 2' }, { value: '2-3', label: '2 i 3' }, { value: '1-3', label: '1 i 3' }]
    value: brak
steps:
  - title: Trzy zlewki
    text: 'W każdej zlewce jest $5\ \text{g}$ soli i $50\ \text{cm}^3$ wody o temperaturze $20^\circ\text{C}$. Próby różnią się rozdrobnieniem soli i mieszaniem.'
    state: { etap: 1, porownaj: brak, wyniki: false }
  - title: Pomiar
    text: 'Naciśnij **Start** i patrz na stopery. Czas jest przyspieszony 50 razy – 240 s trwa w modelu niecałe 5 sekund.'
    state: { etap: 4, porownaj: brak, wyniki: false }
  - title: Para 1 i 2
    text: 'Próby 1 i 2 różnią się **tylko rozdrobnieniem** soli. Próba 1 jest kontrolna, próba 2 – badawcza.'
    state: { etap: 3, porownaj: '1-2', wyniki: true }
  - title: Wniosek z pary 1 i 2
    text: 'Rozdrobnienie skraca czas rozpuszczania: z 240 s do 135 s.'
    state: { etap: 5, porownaj: '1-2', wyniki: true }
  - title: Para 2 i 3
    text: 'Próby 2 i 3 różnią się **tylko mieszaniem**: 135 s → 32 s. Mieszanie też skraca czas.'
    state: { etap: 5, porownaj: '2-3', wyniki: true }
  - title: A para 1 i 3?
    text: 'Tu zmieniły się dwie rzeczy naraz. Razem skróciły czas ponad 7 razy, ale z samej tej pary nie da się powiedzieć, która ile pomogła.'
    state: { etap: 5, porownaj: '1-3', wyniki: true }
parts:
  - id: proba-1
    name: Próba 1
    text: 'Grube kryształy, bez mieszania – 240 s.'
  - id: proba-2
    name: Próba 2
    text: 'Drobna sól utarta w moździerzu, bez mieszania – 135 s.'
  - id: proba-3
    name: Próba 3
    text: 'Drobna sól, spokojne mieszanie bagietką – 32 s.'
  - id: stoper
    name: Stopery
    text: 'Czas całkowitego rozpuszczenia soli w sekundach – zmienna zależna.'
  - id: stale
    name: Zmienne kontrolowane
    text: 'Masa soli (5,0 g), objętość wody (50 cm³), temperatura (20 °C) i rozmiar zlewek – takie same we wszystkich próbach.'
  - id: karta
    name: Karta eksperymentu
    text: 'Problem → hipoteza → próby → obserwacje i pomiary → wniosek. Stuknij numer etapu, żeby go przeczytać.'
```

Spójrz na przykładowe wyniki pomiarów uzyskane przez siódmoklasistów i zastanów się, jak wyglądałby ich wykres słupkowy w zeszycie:

| Numer próby | Rodzaj soli i mieszanie | Czas całkowitego rozpuszczenia [s] |
| --- | --- | --- |
| Próba 1 | Grube kryształy soli, bez mieszania | 240 |
| Próba 2 | Drobna sól (utarta w moździerzu), bez mieszania | 135 |
| Próba 3 | Drobna sól (utarta w moździerzu), spokojne mieszanie bagietką | 32 |

Już na pierwszy rzut oka widać ogromną różnicę: rozdrobnienie skróciło czas niemal dwukrotnie (ze $240\ \text{s}$ do $135\ \text{s}$), a dołożenie mieszania bagietką przyspieszyło rozpuszczanie ponad **siedmiokrotnie** w porównaniu z próbą 1 (do $32\ \text{s}$)! W swoim dzienniku laboratoryjnym narysuj prosty **wykres słupkowy**: na osi poziomej umieść numery prób (1, 2, 3), a na osi pionowej czas rozpuszczania w sekundach (skala co $30\ \text{s}$).

## Karta obserwacji i wzór raportu do dziennika laboratoryjnego

Przerysuj poniższą tabelę do swojego **dziennika laboratoryjnego** i uzupełniaj ją na bieżąco podczas pracy.

| Etap doświadczenia | Zastosowana czynność i sprzęt | Obserwacje |
| --- | --- | --- |
| **1. Przed rozdziałem** | Oględziny i ważenie (waga, szkiełko zegarkowe) | Mieszanina jest niejednorodna – wyraźnie widać białe kryształki soli i ciemniejsze ziarenka piasku. |
| **2. Rozpuszczanie** | Dolanie wody i mieszanie (zlewka, cylinder miarowy, bagietka) | Białe kryształki zniknęły; ciecz jest lekko mętna, a ziarenka piasku opadają na dno zlewki. |
| **3. Sączenie** | Przelewanie przez sączek (lejek, bibuła, statyw, kolba stożkowa) | Na bibule filtracyjnej został wilgotny piasek (osad). Do kolby stożkowej spłynęła klarowna, bezbarwna ciecz (przesącz). |
| **4. Odparowanie** | Ogrzewanie przesączu (parownica, trójnóg z siatką, palnik) | Z parownicy unosiła się para wodna; objętość cieczy malała, aż na dnie i ściankach pozostał suchy, biały, krystaliczny osad (sól). |

```callout
kind: zapamietaj
title: Wzór zwięzłych wniosków do raportu
text: |
  **Wniosek:** Mieszaninę soli kuchennej i piasku można skutecznie rozdzielić metodą dwuetapową: najpierw przez **rozpuszczenie w wodzie i sączenie** (oddzielenie nierozpuszczalnego piasku od roztworu soli), a następnie przez **odparowanie wody** z przesączu (odzyskanie krystalicznej soli).

  **Uogólnienie:** Rozdzielanie składników mieszaniny polega na wykorzystaniu różnic w ich właściwościach fizycznych (tutaj: różnej rozpuszczalności w wodzie oraz różnej lotności wody i soli).
```

## Ćwiczenia i analiza wyników

Sprawdź, czy dobrze pamiętasz kolejność etapów rozdzielania mieszaniny.

```order
task: Ułóż czynności podczas rozdzielania mieszaniny piasku i soli we właściwej kolejności.
items:
  - 'Odważenie próbki mieszaniny soli i piasku na szkiełku zegarkowym'
  - 'Dodanie wody w zlewce i dokładne wymieszanie bagietką'
  - 'Przesączenie zawartości zlewki przez lejek z bibułą filtracyjną do kolby stożkowej'
  - 'Przelanie klarownego przesączu do porcelanowej parownicy'
  - 'Ostrożne odparowanie wody nad palnikiem i ostudzenie otrzymanej soli'
```

```reveal
title: Analiza błędów w raporcie – gdzie „podziało się” 0,4 g soli?
prompt: 'Grupa badawcza odważyła mieszaninę zawierającą dokładnie $5{,}0\ \text{g}$ soli kuchennej i $5{,}0\ \text{g}$ piasku. Po rozpuszczeniu, przesączeniu i odparowaniu **całego** przesączu zważono suchą sól z parownicy i otrzymano $4{,}6\ \text{g}$. W raporcie trzeba wyjaśnić źródło różnicy ($0{,}4\ \text{g}$). Podaj co najmniej dwa realistyczne powody, dlaczego masa odzyskanej soli okazała się nieco mniejsza niż początkowe $5{,}0\ \text{g}$, oraz pomysł, jak zmniejszyć tę stratę.'
hint: 'Pomyśl, gdzie po drodze mogła zostać odrobina słonej wody albo drobinek soli!'
answer: |
  **Możliwe źródła straty masy ($0{,}4\ \text{g}$):**

  1. Część słonego roztworu wsiąkła w mokrą bibułę filtracyjną oraz została między wilgotnymi ziarnami piasku na sączku.
  2. Niewielka ilość roztworu mogła pozostać na ściankach zlewki i kolby stożkowej podczas przelewania.
  3. Kilka drobnych kryształków soli mogło odprysnąć z parownicy w ostatniej chwili odparowywania.

  **Jak poprawić dokładność?** Po przesączeniu warto przepłukać piasek na sączku małą porcją czystej wody (np. $5\ \text{cm}^3$), aby wypłukać resztkę roztworu soli do kolby stożkowej, oraz ostrożnie wyłączyć ogrzewanie tuż przed całkowitym wyschnięciem soli.
```

## Sprawdź się

```quiz
title: Pierwsze laboratorium – procedura i wnioski
questions:
  - question: 'Dlaczego w naszym laboratorium udało się oddzielić piasek od soli kuchennej za pomocą wody i sączenia?'
    options:
      - text: 'Ponieważ sól rozpuszcza się w wodzie i przechodzi przez bibułę filtracyjną, a piasek się nie rozpuszcza i zostaje na sączku.'
        correct: true
      - text: 'Ponieważ piasek wyparowuje podczas mieszania bagietką.'
        feedback: 'Piasek jest ciałem stałym o bardzo wysokiej temperaturze topnienia i wrzenia – nie paruje w wodzie.'
      - text: 'Ponieważ woda zamienia sól w piasek.'
        feedback: 'Rozpuszczanie to proces fizyczny – sól nie zmienia się w piasek, a po odparowaniu wody odzyskujemy tę samą sól.'
      - text: 'Ponieważ ziarna soli są znacznie większe od ziaren piasku.'
        feedback: 'Sól przechodzi przez sączek nie ze względu na wielkość suchych ziaren, lecz dlatego, że rozpuszcza się w wodzie na niewidoczne drobiny.'
    explanation: 'Każda metoda rozdzielania mieszaniny wykorzystuje konkretną różnicę właściwości jej składników.'
  - question: 'Co nazywamy „przesączem” podczas sączenia mieszaniny wody, soli i piasku?'
    options:
      - text: 'Klarowny wodny roztwór soli, który przeszedł przez bibułę filtracyjną i zebrał się w kolbie stożkowej.'
        correct: true
      - text: 'Wilgotny piasek zatrzymany na bibule filtracyjnej.'
        feedback: 'Substancja zatrzymana na sączku to osad, a ciecz, która przez sączek przeszła, to przesącz.'
      - text: 'Złożony krążek bibuły filtracyjnej.'
        feedback: 'Złożony papier w lejku to sączek.'
      - text: 'Parę wodną unoszącą się nad parownicą.'
        feedback: 'Para wodna powstaje dopiero w kolejnym etapie – podczas odparowywania.'
    explanation: 'Zapamiętaj dwa ważne terminy: na sączku zostaje **osad** (piasek), a do kolby spływa **przesącz** (roztwór soli).'
  - question: 'Po co podczas przelewania mieszaniny ze zlewki na sączek używamy szklanej bagietki?'
    options:
      - text: 'Ciecz spływa równo po bagietce wprost na sączek, nie rozchlapuje się i nie ścieka po zewnętrznej ściance zlewki.'
        correct: true
      - text: 'Bagietka rozpuszcza piasek w trakcie przelewania.'
        feedback: 'Bagietka to szklana pałeczka – nie zmienia rozpuszczalności piasku.'
      - text: 'Bagietka służy do dziurawienia bibuły filtracyjnej.'
        feedback: 'Wręcz przeciwnie! Trzeba uważać, żeby nie przebić delikatnej, mokrej bibuły.'
      - text: 'Bagietka podgrzewa przesącz.'
        feedback: 'Bagietka nie ogrzewa cieczy.'
    explanation: 'Przelewanie po bagietce to jedna z najbardziej eleganckich i podstawowych technik laboratoryjnych.'
  - question: 'Na podstawie tabeli z wariantu badawczego ($240\ \text{s}$ – gruba sól bez mieszania; $135\ \text{s}$ – drobna sól bez mieszania; $32\ \text{s}$ – drobna sól z mieszaniem) jaki wniosek jest najbardziej poprawny?'
    options:
      - text: 'Zarówno rozdrobnienie soli, jak i mieszanie roztworu wyraźnie skracają czas rozpuszczania soli w wodzie.'
        correct: true
      - text: 'Mieszanie wydłuża czas rozpuszczania soli.'
        feedback: 'Spójrz na liczby w tabeli: z mieszaniem czas spadł ze 135 s aż do 32 s!'
      - text: 'Grube kryształy rozpuszczają się szybciej niż drobna sól.'
        feedback: 'Grube kryształy rozpuszczały się 240 s, a drobne tylko 135 s.'
      - text: 'Z tabeli nie da się wyciągnąć żadnego wniosku, bo brakuje koloru zlewki.'
        feedback: 'Kolor zlewki nie ma wpływu na szybkość rozpuszczania – mamy wszystkie potrzebne dane liczbowe.'
    explanation: 'Rozdrobnienie zwiększa powierzchnię styku soli z wodą, a mieszanie odsuwa stężony roztwór od kryształków.'
  - question: 'Które zachowanie podczas etapu odparowywania przesączu jest niezgodne z zasadami BHP?'
    options:
      - text: 'Zdjęcie gorącej parownicy z trójnogu gołymi palcami zaraz po zgaszeniu palnika.'
        correct: true
      - text: 'Założenie okularów ochronnych na cały czas ogrzewania przesączu.'
        feedback: 'To wzorowe zachowanie BHP chroniące oczy przed odpryskami soli.'
      - text: 'Postawienie parownicy na siatce ceramicznej umieszczonej na trójnogu.'
        feedback: 'To prawidłowy, bezpieczny sposób ogrzewania parownicy.'
      - text: 'Zmniejszenie płomienia, gdy w parownicy zostanie już tylko wilgotna warstwa soli.'
        feedback: 'To bardzo rozsądny krok zapobiegający pryskaniu kryształków soli.'
    explanation: 'Gorącą porcelanę i szkło chwytamy zawsze szczypcami lub odpowiednią łapą i odkładamy na płytkę żaroodporną.'
```

## Podsumowanie

- Rozdzielenie mieszaniny piasku i soli kuchennej składa się z trzech fizycznych operacji: **rozpuszczania** (zlewka, bagietka), **sączenia** (lejek, bibuła filtracyjna, statyw, kolba stożkowa) oraz **odparowania** (parownica, trójnóg z siatką, palnik).
- Podczas sączenia nierozpuszczalny piasek zostaje na sączku jako **osad**, a przez bibułę spływa klarowny **przesącz** (roztwór soli).
- W poprawnym raporcie w **dzienniku laboratoryjnym** rozdzielamy **obserwacje i pomiary** (tabele, wykresy) od **wniosków** oraz uczciwie omawiamy możliwe **źródła błędów** (np. zatrzymanie resztek roztworu na bibule).
- Rozdrobnienie substancji stałej (np. w moździerzu) i mieszanie roztworu znacznie przyspieszają jej rozpuszczanie.
