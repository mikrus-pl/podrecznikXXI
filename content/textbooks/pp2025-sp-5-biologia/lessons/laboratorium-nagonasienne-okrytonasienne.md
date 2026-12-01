---
title: "Laboratorium: sosna i jabłoń pod lupą"
requirements: ["II.4.3.a", "II.4.4.b", "II.4.4.c", "II.4.5"]
minutes: 45
status: szkic
goals:
  - 'przeprowadzisz obserwację makroskopową roślin nagonasiennych i okrytonasiennych z użyciem lupy,'
  - 'rozpoznasz w praktyce igły, szyszki, nagie nasiona oraz liście, kwiaty i owoce skrywające nasiona,'
  - 'odróżnisz na żywych okazach rośliny zarodnikowe (mech i paproć) od roślin nasiennych,'
  - 'zapiszesz wyniki obserwacji w tabeli porównawczej i sformułujesz poprawne wnioski.'
keywords: [obserwacja makroskopowa, lupa, szyszka, igły, nagonasienne, okrytonasienne, owocnia, nasiono, mech, paproć, klucz do rozpoznawania]
---

## Z pracowni wprost do lasu i sadu

Na zdjęciach w internecie wszystko wydaje się proste, ale prawdziwa biologia zaczyna się w chwili, gdy bierzesz do ręki prawdziwą gałązkę, otwartą szyszkę i lupę. Dopiero z bliska widać, że igły sosny wyrastają parami z maleńkiego wspólnego „pochewkowatego” pędu, że na zdrewniałej łusce szyszki zostaje dokładny odcisk po nagim nasieniu ze skrzydełkiem, a przekrojone jabłko kryje w środku pięć równiutkich komór osłaniających pestki.

Dziś zamieniamy szkolną ławkę w stanowisko badawcze. Przeprowadzimy **obserwację makroskopową** – czyli taką, do której wystarczy ludzkie oko i prosta lupa ręczna (powiększająca 5–10 razy).

## Cel i problem badawczy

Zanim otworzysz lupę, sformułuj jasno cel pracy – dokładnie tak, jak robią to przyrodnicy:

- **Problem badawczy:** *Jakie widoczne cechy budowy (morfologiczne) pozwalają odróżnić roślinę nagonasienną (np. sosnę lub świerk) od rośliny okrytonasiennej (np. jabłoni, klonu lub dębu), a także rośliny nasienne od zarodnikowych (mchu i paproci)?*
- **Przykładowa hipoteza:** *Rośliny nagonasienne i okrytonasienne różnią się budową liści oraz sposobem ochrony nasion – u nagonasiennych nasiona leżą odkryte na łuskach szyszki, a u okrytonasiennych są zamknięte wewnątrz owocu.*

## Co przygotować na stanowisku

| sprzęt | materiał roślinny (dobierany do pory roku) |
|---|---|
| lupa ręczna (5×–10×) | gałązka z igłami oraz otwarta szyszka **sosny zwyczajnej** lub **świerka pospolitego** |
| pęseta i szalka Petriego (lub biała kartka) | gałązka z liściem **jabłoni, klonu lub dębu** |
| bezpieczny nożyk i deseczka (do owocu) | **owoc** rośliny okrytonasiennej: jabłko, gruszka, papryka, strąk fasoli lub żołądź/skrzydlak klonu |
| ołówek i zeszyt obserwacji | wiosną/latem: **kwiat** okrytonasienny (np. jabłoni, tulipana, rzepaku lub pelargonii) |
| linijka | niewielki okaz **mchu** oraz fragment liścia **paproci** (np. doniczkowej nefrolepis lub leśnej z zarodniami) |

```callout
kind: uwaga
title: 'Zasady bezpieczeństwa i szacunku do przyrody'
text: 'Do obserwacji zbieraj wyłącznie spadłe szyszki, żołędzie oraz pojedyncze gałązki z ogrodu lub terenu szkolnego – **nie wyrywaj całych kęp mchu w lesie i nigdy nie zrywaj roślin chronionych**! Owoce przekrawaj ostrożnie na deseczce, kierując ostrze od siebie. Po zajęciach dokładnie umyj ręce (żywica sosny i sok niektórych roślin mogą podrażniać oczy).'
```

## Instrukcja obserwacji krok po kroku

```scene
model: biologia/rosliny-ladowe
title: 'Co zobaczysz pod lupą'
caption: 'Uproszczone rysunki tego, co widać pod lupą ręczną (5–10×); kolory i proporcje są umowne. To ściąga do prawdziwej obserwacji, a nie jej zastępstwo – porównaj rysunek z okazem na stanowisku.'
height: 460
start: steps
params: { widok: lupa, okaz: igly }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: igly
    options:
      - { value: igly, label: igły }
      - { value: luska, label: łuska szyszki }
      - { value: lisc, label: liść }
      - { value: kwiat, label: kwiat }
      - { value: owoc, label: owoc }
      - { value: mech, label: mech }
      - { value: paproc, label: paproć }
      - { value: szkic, label: szkic }
steps:
  - title: 'Krok 1: igły'
    text: 'Policz igły wyrastające z jednego miejsca. U sosny zwyczajnej są **po dwie** na krótkopędzie, u świerka – **pojedynczo**.'
    state: { okaz: igly }
  - title: 'Krok 2: łuska szyszki'
    text: 'Na górnej stronie odchylonej łuski leżą dwa **nagie nasiona**, każde ze **skrzydełkiem** (albo zostały po nich dwa zagłębienia). Nic ich nie otacza.'
    state: { okaz: luska }
  - title: 'Krok 3: liść okrytonasiennej'
    text: 'Liść jabłoni ma szeroką, płaską **blaszkę** z siecią **nerwów** i **ogonek liściowy**. Porównaj go z igłą sosny.'
    state: { okaz: lisc }
  - title: 'Krok 3: kwiat'
    text: 'Odszukaj od zewnątrz do środka: zielone **działki kielicha**, barwne **płatki korony**, **pręciki** z pyłkiem i stojący w środku **słupek**.'
    state: { okaz: kwiat }
  - title: 'Krok 4: przekrój owocu'
    text: 'W przekrojonym jabłku widać mięsistą **owocnię**, a w środku **gniazdo nasienne** z pięcioma komorami. W komorach siedzą zamknięte **nasiona**.'
    state: { okaz: owoc }
  - title: 'Krok 5: mech'
    text: 'Pęd mchu: maleńkie listki, na dole same **chwytniki**, na szczycie trzonka **zarodnia**. Nasion nie ma.'
    state: { okaz: mech }
  - title: 'Krok 5: paproć'
    text: 'Spód liścia paproci: regularne brązowe kropki to skupienia **zarodni**. Nasion też nie ma.'
    state: { okaz: paproc }
  - title: 'Krok 6: szkic do zeszytu'
    text: 'Taki szkic warto narysować: łuska szyszki z nagimi nasionami obok przekroju jabłka. Nie zapomnij o podpisach!'
    state: { okaz: szkic }
parts:
  - id: igly
    name: Igły
    text: 'Wąskie, sztywne liście nagonasiennych, pokryte woskiem ograniczającym utratę wody.'
  - id: luska
    name: Łuska szyszki
    text: 'Zdrewniała łuska, na której górnej stronie leżą nasiona.'
  - id: nasiono
    name: Nasiono
    text: 'U sosny leży odkryte na łusce (nagie). U jabłoni jest zamknięte w owocu (okryte).'
  - id: skrzydelko
    name: Skrzydełko nasienia
    text: 'Błoniasty wyrostek nasienia sosny – ułatwia lot z wiatrem.'
  - id: blaszka
    name: Blaszka liściowa
    text: 'Szeroka, płaska część liścia.'
  - id: nerwy
    name: Nerwy liścia
    text: 'Sieć wiązek przewodzących widoczna na blaszce.'
  - id: ogonek
    name: Ogonek liściowy
    text: 'Łączy blaszkę liścia z gałązką.'
  - id: dzialki
    name: Działki kielicha
    text: 'Zielone listki u nasady kwiatu.'
  - id: platki
    name: Płatki korony
    text: 'Barwne – wabią owady zapylające.'
  - id: preciki
    name: Pręciki
    text: 'Wytwarzają pyłek.'
  - id: slupek
    name: Słupek
    text: 'Stoi w środku kwiatu. W jego dolnej części – zalążni – rozwijają się nasiona.'
  - id: owocnia
    name: Owocnia
    text: 'Ściana owocu – u jabłka mięsista. Osłania nasiona.'
  - id: gniazdo
    name: Gniazdo nasienne
    text: 'Środek jabłka: pięć komór z nasionami.'
  - id: listki
    name: Listki mchu
    text: 'Bardzo drobne i cienkie – mech chłonie wodę całą ich powierzchnią.'
  - id: zarodnia
    name: Zarodnia mchu
    text: 'Pudełkowata, na szczycie trzonka. Wysypują się z niej zarodniki.'
  - id: chwytniki
    name: Chwytniki
    text: 'Nitkowate wyrostki zamiast korzeni – przytwierdzają mech do podłoża.'
  - id: zarodnie
    name: Zarodnie paproci
    text: 'Brązowe skupienia na spodniej stronie liścia. Powstają w nich zarodniki.'
```

```steps
title: 'Obserwacja makroskopowa – sześć etapów'
steps:
  - icon: 🌲
    title: 'Krok 1: Igły pod lupą (nagonasienne)'
    text: 'Obejrzyj gałązkę sosny lub świerka. Policz, czy igły wyrastają pojedynczo (świerk), czy po dwie z jednego punktu – krótkopędu (sosna zwyczajna). Dotknij igieł: są sztywne, wąskie i pokryte gładką warstwą wosku chroniącą przed utratą wody.'
  - icon: 🌰
    title: 'Krok 2: Szyszka i nagie nasiona'
    text: 'Delikatnie odchyl pęsetą jedną zdrewniałą łuskę otwartej szyszki. Przyjrzyj się jej górnej stronie pod lupą: widać na niej dwa wyraźne zagłębienia albo leżące w nich **nagie nasiona ze skrzydełkiem**. Nic ich nie otacza – nie ma tu żadnego owocu!'
  - icon: 🍃
    title: 'Krok 3: Liść i kwiat okrytonasiennej'
    text: 'Porównaj liść jabłoni, klonu lub dębu z igłą sosny. Zwróć uwagę na szeroką, płaską **blaszkę liściową** z wyraźną siecią nerwów i **ogonek liściowy**. Jeśli masz kwiat, odszukaj pod lupą zielone działki kielicha, barwne płatki korony, pręciki z pyłkiem oraz stojący w środku **słupek**.'
  - icon: 🍎
    title: 'Krok 4: Przekrój owocu (gdzie kryją się nasiona?)'
    text: 'Przekrój jabłko (albo paprykę lub otwórz strąk fasoli) w poprzek. Zobaczysz mięsistą ścianę owocu (**owocnię**), a w samym środku – starannie zamknięte, chronione przed wyschnięciem i urazami **nasiona** (pestki).'
  - icon: 🌿
    title: 'Krok 5: Porównanie z mchem i paprocią'
    text: 'Obejrzyj pod lupą pęd mchu: maleńkie, cienkie listki, brak korzeni (na dole widać tylko nitkowate **chwytniki**). Następnie odwróć liść paproci na spodnią stronę – poszukaj regularnych, brązowych kropek lub kresek (**zarodni**). Ani mech, ani paproć nie mają nasion!'
  - icon: 📝
    title: 'Krok 6: Zapisanie wyników i wnioski'
    text: 'Przepisz lub uzupełnij tabelę obserwacyjną, wykonaj prosty szkic łuski szyszki z nasieniem obok przekroju jabłka i porównaj wyniki z postawioną na początku hipotezą.'
done: 'Obserwacja zakończona!'
```

## Karta wyników – tabela porównawcza

Poniżej znajduje się wzorcowe zestawienie cech, które można zaobserwować podczas zajęć. Porównaj je ze swoimi notatkami z ławki:

| obserwowana cecha | sosna zwyczajna (nagonasienna) | jabłoń domowa / klon (okrytonasienna) | mech i paproć (zarodnikowe) |
|---|---|---|---|
| kształt i powierzchnia liści | wąskie, twarde igły (u sosny po 2 na krótkopędzie), gruby wosk | szeroka, płaska blaszka liściowa z siecią nerwów | u mchu: bardzo drobne listki; u paproci: duże, pierzaste liście |
| organy podziemne (jeśli widoczne) | mocny system korzeniowy | mocny system korzeniowy | mech: tylko chwytniki; paproć: korzenie i kłącze |
| obecność barwnych kwiatów | brak (kwiaty niepozorne, wiatropylne) | obecne (np. białoróżowe kwiaty jabłoni z pręcikami i słupkiem) | całkowity brak kwiatów |
| gdzie powstają i leżą nasiona? | **nagie nasiona** leżą odkryte na zdrewniałych łuskach szyszki | **okryte nasiona** zamknięte wewnątrz owocu (np. jabłka, skrzydlaka, żołędzia) | brak nasion – rozmnażają się przez **zarodniki** z zarodni |
| przystosowanie do rozsiewania | skrzydełko przy nasieniu (wiatr) | soczysty owoc (zwierzęta) lub skrzydlak (wiatr) | lekkie, mikroskopijne zarodniki (wiatr) |

```callout
kind: wskazowka
title: 'Jak zrobić świetny szkic biologiczny?'
text: 'Na lekcji biologii nie oceniamy talentu malarskiego, lecz dokładność! Rysuj twardym ołówkiem ciągłą linią bez cieniowania, proporcjonalnie i **zawsze dodaj podpisy** wskazujące najważniejsze elementy: np. *łuska szyszki*, *nagie nasiono*, *skrzydełko* albo *owocnia*, *gniazdo nasienne*, *nasiono*.'
```

## Kieszonkowy klucz do rozpoznawania roślin w terenie

Kiedy znajdziesz na spacerze nieznaną roślinę, zadaj sobie po kolei trzy proste pytania – działają jak drogowskaz (w biologii nazywamy to **kluczem dychotomicznym**, czyli dwudzielnym):

```steps
title: 'Rozpoznaj grupę rośliny w 3 pytania'
steps:
  - icon: '1️⃣'
    title: 'Pytanie 1: Czy roślina tworzy kwiaty, szyszki lub owoce (nasiona)?'
    text: 'Jeśli **NIE** (i rozmnaża się przez zarodniki) → przejdź do **Pytania 2**. Jeśli **TAK** → przejdź do **Pytania 3**.'
  - icon: '2️⃣'
    title: 'Pytanie 2 (rośliny zarodnikowe): Czy ma duże pierzaste liście z zarodniami od spodu i korzenie?'
    text: 'Jeśli **TAK** → to **paproć**. Jeśli jest bardzo niska, tworzy miękką poduszkę, ma drobne listki i tylko chwytniki → to **mech**.'
  - icon: '3️⃣'
    title: 'Pytanie 3 (rośliny nasienne): Czy nasiona są schowane w owocu, czy leżą nago na łuskach szyszki?'
    text: 'Jeśli leżą **nago na łuskach szyszki** (a roślina ma zwykle igły lub łuski) → to roślina **nagonasienna**. Jeśli nasiona są **zamknięte w owocu** (mięsistym albo suchym) → to roślina **okrytonasienna**.'
done: 'Klucz opanowany!'
```

## Wnioski i zagadki z laboratorium

Na podstawie przeprowadzonych obserwacji można sformułować jasny wniosek: **hipoteza została potwierdzona**. Rośliny nagonasienne (jak sosna) i okrytonasienne (jak jabłoń czy klon) różnią się wyraźnie budową liści oraz sposobem ochrony nasion, a obie te grupy różnią się od mchów i paproci obecnością nasion.

Sprawdź swoją czujność w trzech podchwytliwych zagadkach laboratoryjnych!

```reveal
title: 'Zagadka 1 – jesienny modrzew'
prompt: 'W październiku przyniesiono na lekcję gałązkę drzewa z pożółkłymi, opadającymi igłami oraz drobnymi brązowymi szyszkami. Ktoś stwierdził: „Skoro zrzuca liście na zimę jak dąb, to musi być roślina okrytonasienna!”. Czy to prawda?'
hint: 'Która cecha decyduje o przynależności do nagonasiennych: zrzucanie liści czy sposób ułożenia nasion?'
answer: 'Nie! To **modrzew** – roślina **nagonasienna**. O przynależności do nagonasiennych decydują **nagie nasiona w szyszkach** (brak owoców), a nie to, czy drzewo jest zimozielone. Modrzew jest po prostu wyjątkiem wśród naszych drzew iglastych i zrzuca igły przed zimą.'
```

```reveal
title: 'Zagadka 2 – warzywa z kuchni pod lupą biologa'
prompt: 'Na desce leżą: pomidor, ogórek, strąk groszku i orzech włoski. W sklepie część z nich kupujemy na dziale z warzywami. Czym z biologicznego punktu widzenia są wszystkie cztery obiekty i do której grupy roślin należą?'
hint: 'Co znajdziesz w środku, gdy przekroisz pomidora, ogórka albo otworzysz strąk groszku?'
answer: 'Z biologicznego punktu widzenia wszystkie cztery są **owocami**, ponieważ powstały z kwiatów i osłaniają ukryte w środku **nasiona**. Oznacza to, że pomidor, ogórek, groch i orzech włoski należą do **roślin okrytonasiennych**.'
```

```reveal
title: 'Domowy mini-eksperyment: ile wody wypije szyszka?'
prompt: 'Weź całkowicie otwartą, suchą szyszkę sosny i zanurz ją na godzinę w misce z letnią wodą. Zgadnij, co stanie się z jej łuskami – i dlaczego to sprytne przystosowanie sosny!'
hint: 'Kiedy nasionom ze skrzydełkiem łatwiej polecieć daleko z wiatrem: w ulewny deszcz czy w suchy, słoneczny dzień?'
answer: 'W wodzie łuski szyszki **zamkną się** (a po wyschnięciu na kaloryferze znów się otworzą!). Dzięki temu sosna uwalnia swoje uskrzydlone nasiona wyłącznie w suchą, wietrzną pogodę, kiedy mogą polecieć daleko, a nie w czasie deszczu, gdy od razu spadłyby w błoto pod samym drzewem.'
```

## Sprawdź się

```order
task: 'Ułóż etapy pracy w laboratorium biologicznym w poprawnej kolejności – od początku do końca.'
items:
  - 'sformułowanie problemu badawczego i hipotezy'
  - 'przygotowanie bezpiecznego stanowiska, lupy i okazów roślinnych'
  - 'obserwacja makroskopowa igieł, szyszki, liścia, kwiatu i przekroju owocu'
  - 'zapisanie zaobserwowanych cech w tabeli porównawczej i wykonanie szkicu'
  - 'sformułowanie wniosków oraz ocena, czy wyniki potwierdzają hipotezę'
```

```quiz
title: 'Cztery pytania z laboratorium botanicznego'
questions:
  - question: 'Co zobaczysz pod lupą po odchyleniu łuski otwartej szyszki sosny zwyczajnej?'
    options:
      - text: 'Nagie nasiona (często ze skrzydełkiem) albo ślad po nich leżący bezpośrednio na łusce.'
        correct: true
      - text: 'Mięsistą owocnię osłaniającą pestki.'
        feedback: 'Owocnia występuje wyłącznie u roślin okrytonasiennych, np. w jabłku lub śliwce.'
      - text: 'Brązowe zarodnie produkujące zarodniki.'
        feedback: 'Zarodnie znajdują się na spodzie liści paproci lub na szczycie łodyżki mchu.'
  - question: 'Podczas obserwacji znaleziono liść o szerokiej blaszce z siecią nerwów oraz owoc w kształcie skrzydełek kryjący dwa nasiona (skrzydlak klonu). Do jakiej grupy należy ta roślina?'
    options:
      - text: 'Do roślin okrytonasiennych.'
        correct: true
      - text: 'Do roślin nagonasiennych, ponieważ ma skrzydełka jak nasiono sosny.'
        feedback: 'U sosny skrzydełko ma samo nagie nasiono; u klonu skrzydełko tworzy suchy owoc (owocnia), który szczelnie otacza nasiono!'
      - text: 'Do paproci.'
        feedback: 'Paprocie w ogóle nie tworzą nasion ani owoców.'
  - question: 'Który zestaw narzędzi jest najbardziej odpowiedni do wykonania obserwacji makroskopowej szyszki i owocu jabłoni?'
    options:
      - text: 'Lupa ręczna, pęseta, szalka (lub kartka) i bezpieczny nożyk z deseczką.'
        correct: true
      - text: 'Mikroskop elektronowy i płyn Lugola.'
        feedback: 'Obserwacja makroskopowa dotyczy cech widocznych gołym okiem i pod prostą lupą.'
      - text: 'Termometr i stoper.'
        feedback: 'Te przyrządy mierzą temperaturę i czas, ale nie pomagają obejrzeć drobnych szczegółów szyszki.'
  - question: 'Na spodniej stronie dużego, pierzastego liścia widać pod lupą rzędy drobnych, brązowych wypukłości. Co udało się zaobserwować?'
    options:
      - text: 'Skupienia zarodni na liściu paproci.'
        correct: true
      - text: 'Nagie nasiona rośliny nagonasiennej.'
        feedback: 'Nagonasienne nie wytwarzają nasion na spodzie pierzastych liści, lecz w szyszkach.'
      - text: 'Owoce rośliny okrytonasiennej.'
        feedback: 'Owoce powstają z kwiatów, a nie jako brązowe kropki pod liściem.'
```

## Podsumowanie

- **Obserwacja makroskopowa** z użyciem lupy pozwala zobaczyć detale rozstrzygające o przynależności rośliny do właściwej grupy systematycznej.
- **Rośliny nagonasienne** (np. sosna, świerk) rozpoznajemy po igłach lub łuskach oraz **szyszkach z nagimi nasionami** leżącymi bezpośrednio na łuskach (brak owoców).
- **Rośliny okrytonasienne** (np. jabłoń, klon, dąb) mają zwykle szerokie liście z siecią nerwów, prawdziwe **kwiaty** oraz **owoce**, których owocnia osłania nasiona.
- **Mchy** (chwytniki, drobne listki) i **paprocie** (pierzaste liście, zarodnie od spodu) nie wytwarzają kwiatów, owoców ani nasion.
- Dobrze przeprowadzona obserwacja obejmuje problem badawczy, bezpieczne stanowisko, staranny zapis w tabeli, opisany szkic oraz wniosek oparty na faktach.
