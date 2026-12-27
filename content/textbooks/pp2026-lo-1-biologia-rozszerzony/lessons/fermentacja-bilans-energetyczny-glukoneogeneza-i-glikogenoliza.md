---
title: "Fermentacje, bilans ATP oraz glukoneogeneza i glikogenoliza"
requirements: ["III.5.5", "III.5.6", "III.5.7"]
minutes: 50
status: recenzja
goals:
  - porównasz drogi przemiany pirogronianu w fermentacji mleczanowej, fermentacji alkoholowej oraz w oddychaniu tlenowym,
  - wyjaśnisz biochemiczne przyczyny wielokrotnie wyższej wydajności energetycznej oddychania tlenowego niż fermentacji,
  - przeanalizujesz przebieg i lokalizację glikogenolizy oraz glukoneogenezy i wykażesz ich rolę w dostarczaniu paliwa komórkom.
keywords: [fermentacja mleczanowa, fermentacja alkoholowa, pirogronian, regeneracja NAD+, wydajność energetyczna, glikogenoliza, glukoneogeneza, cykl Corich, glikemia]
---

## Co robi komórka, gdy zabraknie tlenu albo skończy się glukoza?

Podczas sprintu na $400$ metrów mięśnie pracują szybciej, niż krew dowozi tlen, a w kuchni bez tlenu rośnie ciasto drożdżowe i kiszą się ogórki czy jogurt. Z kolei podczas dziesięciogodzinnego snu nic nie jesz, a Twój mózg i erytrocyty nadal otrzymują stały dopływ glukozy.

W tej lekcji zrozumiesz, jak komórki ratują produkcję ATP bez tlenu, dlaczego fermentacja zużywa kilkanaście razy więcej cukru oraz skąd wątroba bierze glukozę podczas postu. Ten temat domyka metabolizm komórkowy i stanowi pomost do późniejszych lekcji o fizjologii człowieka, regulacji hormonalnej glikemii i metabolizmie drobnoustrojów.

```recap
title: 'Zanim zaczniesz – odśwież oddychanie tlenowe, glikogen i rolę wątroby'
prompt: 'Ta lekcja zamyka dział metabolizmu, łącząc losy pirogronianu z budową glikogenu oraz gospodarką glukozą w całym organizmie.'
tabs:
  - label: Glikoliza i oddychanie tlenowe
    text: 'Glikoliza zachodzi w cytozolu bez tlenu i przekształca glukozę w 2 cząsteczki pirogronianu, 2 ATP netto oraz 2 NADH.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/oddychanie-tlenowe-glikoliza-cykl-krebsa-i-chemiosmoza
    linkLabel: Oddychanie tlenowe – etapy i chemiosmoza
  - label: Anabolizm, katabolizm i NAD⁺
    text: 'Katabolizm rozkłada związki złożone, anabolizm buduje nowe kosztem ATP, a NAD⁺/NADH przenosi elektrony między reakcjami.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/zasady-metabolizmu-atp-i-przenosniki-elektronow
    linkLabel: Szlaki metaboliczne, ATP i przenośniki elektronów
  - label: Glikogen jako polisacharyd zapasowy
    text: 'Glikogen to rozgałęziony polimer glukozy połączonej wiązaniami α-glikozydowymi, magazynowany u zwierząt w wątrobie i mięśniach.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: Węglowodany, lipidy, białka i kwasy nukleinowe
  - label: Wątroba i regulacja glikemii
    text: 'Wątroba magazynuje glikogen i pod wpływem glukagonu uwalnia glukozę do krwi, utrzymując stałą glikemię.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/watroba-centrum-metabolizmu-i-profilaktyka
    linkLabel: Wątroba – centrum metabolizmu
```

## Trzy drogi przemiany pirogronianu

Wspólnym początkiem oddychania tlenowego i fermentacji jest **glikoliza** w cytozolu, dająca dwie trójwęglowe cząsteczki **pirogronianu**, $2\,\text{ATP}$ netto i $2\,\text{NADH} + 2\text{H}^+$. **Fermentacja** to beztlenowy, niecałkowity rozkład glukozy w cytozolu kończący się związkiem organicznym – w biologii nie oznacza psucia się żywności ani „oddychania w mitochondrium bez tlenu”. Dalszy los pirogronianu zależy od tlenu i zestawu enzymów w komórce:

1. **W obecności tlenu (oddychanie tlenowe):** pirogronian trafia do mitochondrium, ulega dekarboksylacji oksydacyjnej w reakcji pomostowej, a powstały acetylo-CoA wchodzi do cyklu Krebsa. Cała glukoza utlenia się całkowicie do $6\,\text{CO}_2$ i $6\,\text{H}_2\text{O}$, dając ok. $30\text{–}32\,\text{ATP}$.
2. **W warunkach beztlenowych – fermentacja mleczanowa:** zachodzi w **cytozolu** bakterii mleczanowych, dojrzałych erytrocytów oraz ludzkich mięśni szkieletowych przy deficycie tlenu. Pirogronian ($C_3$) przyjmuje elektrony i protony bezpośrednio z $\text{NADH} + \text{H}^+$ i zamienia się w **mleczan / kwas mlekowy ($C_3$)**. Podczas tej przemiany **nie wydziela się $\text{CO}_2$**.
3. **W warunkach beztlenowych – fermentacja alkoholowa:** zachodzi w **cytozolu** drożdży, części bakterii oraz przejściowo w korzeniach roślin zalanych wodą. Najpierw następuje **dekarboksylacja**, czyli enzymatyczne odłączenie cząsteczki **$\text{CO}_2$** od pirogronianu ($C_3$), co daje dwuwęglowy **aldehyd octowy ($C_2$)**. Następnie aldehyd octowy zostaje zredukowany kosztem $\text{NADH} + \text{H}^+$ do **etanolu ($C_2$)**.

```callout
kind: zapamietaj
title: Po co w ogóle zachodzi redukcja pirogronianu w fermentacji, skoro nie daje ATP?
text: 'Redukcja pirogronianu do mleczanu albo aldehydu octowego do etanolu **nie wytwarza ani jednej cząsteczki ATP**! Jej jedynym zadaniem jest **regeneracja $\text{NAD}^+$** – odtworzenie utlenionej, gotowej do pracy formy koenzymu przez odebranie elektronów od $\text{NADH}$ (nie jest to budowanie nowych cząsteczek koenzymu od zera). Bez wolnego $\text{NAD}^+$ glikoliza natychmiast by się zatrzymała, a komórka straciłaby jedyne beztlenowe źródło $2\,\text{ATP}$!'
```

```scene
model: biologia/eksperyment-drozdze
title: 'Doświadczenie: fermentacja alkoholowa drożdży i wydzielanie CO₂'
caption: 'Zwiększ czas doświadczenia i obserwuj obie kolby. W kolbie A drożdże rozkładają cukier i w etapie dekarboksylacji pirogronianu wydzielają dwutlenek węgla, który napełnia balonik.'
height: 440
start: steps
params: { czas: 0, temperatura: 35, cukierB: false, etykiety: true, dane: tabela, cukier: 5, pomiar: true }
controls:
  - { id: czas, label: Czas doświadczenia, type: slider, min: 0, max: 30, step: 5, value: 0, unit: min }
  - { id: temperatura, label: Temperatura, type: slider, min: 5, max: 70, step: 5, value: 35, unit: "°C" }
  - { id: cukierB, label: Dodaj cukier do kolby B, type: toggle, value: false }
steps:
  - title: Układ startowy – próba badawcza i kontrolna
    text: 'Kolba A (próba badawcza) zawiera drożdże, wodę i $5\%$ roztwór cukru. Kolba B (próba kontrolna) ma tylko drożdże i wodę ($0\%$ cukru). Oba baloniki są puste.'
    focus: proba-badawcza
    state: { czas: 0, temperatura: 35, cukierB: false }
  - title: Po 20 minutach – dowód dekarboksylacji
    text: 'W kolbie A powstaje ok. $110\text{ ml }\text{CO}_2$, co mocno napełnia balonik. W próbie kontrolnej B balonik pozostaje wiotki – bez substratu cukrowego fermentacja alkoholowa niemal nie zachodzi.'
    focus: balony
    state: { czas: 20, temperatura: 35, cukierB: false }
  - title: Dlaczego fermentacja mleczanowa nie nadmuchałaby balonika?
    text: 'W fermentacji mleczanowej pirogronian ($C_3$) przechodzi bezpośrednio w mleczan ($C_3$) bez odłączania węgla. Wydzielanie gazu ($\text{CO}_2$) jest cechą odróżniającą fermentację alkoholową od mleczanowej.'
    focus: pecherzyki
    state: { czas: 20, temperatura: 35, cukierB: false }
parts:
  - id: proba-badawcza
    name: Próba badawcza (kolba A)
    text: 'Drożdże + woda + cukier: przeprowadzają glikolizę i fermentację alkoholową.'
  - id: proba-kontrolna
    name: Próba kontrolna (kolba B)
    text: 'Drożdże + woda bez cukru: punkt odniesienia dowodzący roli substratu.'
  - id: balony
    name: Baloniki
    text: 'Zbierają wydzielany dwutlenek węgla z dekarboksylacji pirogronianu.'
  - id: pecherzyki
    name: Pęcherzyki CO₂
    text: 'Produkt etapu przekształcania pirogronianu w aldehyd octowy.'
  - id: termometr
    name: Termometr
    text: 'Kontroluje stałą temperaturę kąpieli wodnej.'
  - id: kapiel-wodna
    name: Kąpiel wodna
    text: 'Zapewnia identyczne warunki termiczne obu kolbom.'
```

| Cecha porównawcza | Fermentacja mleczanowa | Fermentacja alkoholowa | Oddychanie tlenowe |
|---|---|---|---|
| **Lokalizacja w komórce** | wyłącznie cytozol | wyłącznie cytozol | cytozol (glikoliza) i **mitochondrium** |
| **Udział tlenu ($\text{O}_2$)** | nie | nie | **tak** (ostateczny akceptor elektronów) |
| **Los pirogronianu ($C_3$)** | bezpośrednia redukcja do mleczanu ($C_3$) | dekarboksylacja do aldehydu octowego ($C_2$), potem redukcja do etanolu ($C_2$) | utlenienie w reakcji pomostowej i cyklu Krebsa do $\text{CO}_2$ |
| **Wydzielanie $\text{CO}_2$** | **nie** | **tak** ($2\,\text{CO}_2$ na glukozę) | **tak** ($6\,\text{CO}_2$ na glukozę) |
| **Sposób odtwarzania $\text{NAD}^+$** | redukcja pirogronianu | redukcja aldehydu octowego | łańcuch oddechowy w mitochondrium |
| **Mechanizm syntezy ATP** | wyłącznie fosforylacja substratowa (w glikolizie) | wyłącznie fosforylacja substratowa (w glikolizie) | fosforylacja substratowa + **fosforylacja oksydacyjna** |
| **Zysk ATP z 1 glukozy** | **$2\,\text{ATP}$** | **$2\,\text{ATP}$** | ok. **$30\text{–}32\,\text{ATP}$** |

```scene
model: biologia/obieg-nad
title: Czy wystarczy NAD⁺ na kolejną glukozę?
experiment: Cofnij suwak o jeden. Który nośnik nie może jeszcze przyjąć elektronów? Sprawdź, czy odzyskanie NAD⁺ zmienia zysk ATP z pierwszej glukozy.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Przemienione pirogroniany
    min: 0
    max: 2
    step: 1
    value: 0
steps:
  - title: Po glikolizie
    text: Każdy z dwóch nośników przyjął parę elektronów (żółte kropki). Oba są w formie NADH. Przy kolejnej glukozie trzeba znowu dwukrotnie przekazać elektrony na NAD⁺. Skąd go wziąć?
    state:
      wartosc: 0
  - title: Jeden nośnik znów wolny
    text: Jeden pirogronian przyjął elektrony od NADH i stał się mleczanem. Odzyskany NAD⁺ może przyjąć następną parę elektronów. Drugi nośnik wciąż ją przenosi.
    state:
      wartosc: 1
  - title: Gotowe na kolejną rundę
    text: Mamy z powrotem dwa NAD⁺. Wystarczą na kolejną cząsteczkę glukozy bez dalszej regeneracji w trakcie tej rundy. Dwa ATP netto powstały w glikolizie. Sama przemiana pirogronianu w mleczan nie dodała ATP.
    state:
      wartosc: 2
```

## Dlaczego oddychanie tlenowe jest ok. 15–16 razy wydajniejsze od fermentacji?

```derivation
title: 'Porównanie równań i bilansu energetycznego fermentacji oraz oddychania tlenowego'
intro: 'Zapisz równania obu fermentacji oraz wyznacz stosunek wydajności energetycznej oddychania tlenowego do fermentacji dla $1$ cząsteczki glukozy.'
idea: 'Obie fermentacje zatrzymują się po glikolizie ($2\,\text{ATP}$ netto) i zostawiają większość energii uwięzioną w organicznych produktach.'
steps:
  - eq: '\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{CH}_3\text{CH(OH)COOH}\quad (\text{zysk: } 2\,\text{ATP})'
    op: 'Fermentacja mleczanowa (produkt: $2$ cząsteczki kwasu mlekowego / mleczanu)'
    why: 'W każdej trójwęglowej cząsteczce mleczanu pozostaje dużo nieutlenionych wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$ bogatych w energię.'
  - eq: '\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow\quad (\text{zysk: } 2\,\text{ATP})'
    op: 'Fermentacja alkoholowa (produkty: $2$ cząsteczki etanolu i $2\,\text{CO}_2$)'
    why: 'Etanol nadal jest doskonałym paliwem (łatwo się pali w płomieniu), co dowodzi, że rozkład glukozy był niecałkowity.'
  - eq: '\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \longrightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}\quad (\text{zysk: ok. } 30\text{–}32\,\text{ATP})'
    op: 'Oddychanie tlenowe – całkowite utlenienie substratu'
  - eq: '\frac{30\text{–}32\,\text{ATP}}{2\,\text{ATP}} = 15\text{–}16'
    op: 'Obliczamy stosunek wydajności energetycznej'
    why: 'Wyższa wydajność wynika z dwóch przyczyn: (1) całkowitego rozkładu glukozy do ubogich w energię $\text{CO}_2$ i $\text{H}_2\text{O}$ oraz (2) wykorzystania elektronów z $\text{NADH}$ i $\text{FADH}_2$ w wydajnej fosforylacji oksydacyjnej w mitochondriach.'
final: '\text{Wydajność tlenowa} \approx 15\text{–}16 \times \text{wydajność fermentacji}'
result: 'Aby wytworzyć tę samą ilość ATP, komórka w warunkach beztlenowych musi zużyć **$15\text{–}16$ razy więcej glukozy** niż w oddychaniu tlenowym.'
```

Zobacz w animacji komórki mięśniowej, jak gwałtownie rośnie zapotrzebowanie na glukozę i tlen podczas biegu – gdy tlenu przestaje wystarczać, mięsień wspomaga mitochondrium szybką fermentacją mleczanową.

```scene
model: biologia/oddychanie-komorkowe
title: Komórka mięśniowa w spoczynku i podczas biegu
caption: 'Przełącz wysiłek na „bieg” i naciśnij „Rozłóż glukozę”. Zwróć uwagę, jak szybko krew oddaje tlen i jak intensywnie kurczą się włókienka mięśniowe.'
height: 430
start: steps
params: { czas: 0, wysilek: bieg }
controls:
  - id: wysilek
    label: Wysiłek
    type: choice
    value: bieg
    options:
      - { value: spoczynek, label: spoczynek }
      - { value: bieg, label: bieg }
steps:
  - title: Maksymalny pobór tlenu i glukozy w biegu
    text: 'Podczas intensywnego biegu krew oddaje tkance mięśniowej znacznie większą część niesionego tlenu, a **mitochondria** pracują z pełną wydajnością.'
    focus: mitochondrium
    state: { czas: 2.2, wysilek: bieg }
  - title: Gdy tlenu jest za mało – włącza się fermentacja
    text: 'Kiedy zapotrzebowanie włókienek na $\text{ATP}$ przekracza wydolność dostaw tlenu, mięsień uruchamia w cytozolu **fermentację mleczanową**. Daje ona mało ATP z jednej glukozy, ale działa natychmiast.'
    focus: ruch
    state: { czas: 4.0, wysilek: bieg }
parts:
  - id: naczynie-wlosowate
    name: Naczynie włosowate
    text: 'Dowozi tlen i glukozę oraz odbiera CO₂ (a po sprincie także mleczan transportowany do wątroby).'
  - id: blona
    name: Błona komórkowa
    text: 'Miejsce wymiany glukozy, gazów i jonów mleczanu.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Wytwarza ok. 30–32 ATP z glukozy w obecności tlenu.'
  - id: energia
    name: Porcje energii
    text: 'Zasilają skurcz mięśnia i rozpraszają się częściowo jako ciepło.'
  - id: ruch
    name: Włókienka kurczliwe
    text: 'Podczas biegu zużywają ogromne ilości ATP.'
  - id: cieplo
    name: Ciepło
    text: 'Podczas biegu produkcja ciepła wyraźnie rośnie.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Kieruje metabolizmem włókna mięśniowego.'
  - id: rownanie
    name: Równanie tlenowe
    text: 'W warunkach niedoboru tlenu wspomagane jest przez cytozolową fermentację mleczanową.'
```

## Glikogenoliza i glukoneogeneza – skąd komórki biorą glukozę między posiłkami?

Mózg i dojrzałe erytrocyty człowieka potrzebują stałego dopływu glukozy z krwi – jej stężenie we krwi nazywamy **glikemią** (prawidłowo na czczo $70\text{–}99\text{ mg/dl}$; nie myl jej z zapasem glikogenu w tkankach). Kiedy kilka godzin po posiłku glikemia zaczyna spadać, organizm uruchamia kolejno dwa różne procesy, których nazwy warto wyraźnie odróżnić:

```steps
title: 'Dwa mechanizmy dostarczania glukozy z rezerw organizmu'
steps:
  - icon: 📦
    title: '1. Glikogenoliza – rozkład zapasowego glikogenu (katabolizm)'
    text: 'Człon „-liza” oznacza rozkład, więc **glikogenoliza** to enzymatyczne rozkładanie zgromadzonego **glikogenu** do glukozo-1-fosforanu, a potem glukozo-6-fosforanu (nie jest to budowanie glikogenu!). W **wątrobie** glukozo-6-fosforan traci resztę fosforanową i jako wolna **glukoza trafia do krwi**, zasilając mózg i erytrocyty. W **mięśniach szkieletowych** brak enzymu odłączającego fosforan, więc glukozo-6-fosforan od razu wchodzi w glikolizę na własne potrzeby mięśnia.'
  - icon: 🔄
    title: '2. Glukoneogeneza – budowa nowej glukozy ze związków niecukrowych (anabolizm)'
    text: 'Przedrostek „neo-” oznacza „nowy”: gdy po ok. $18\text{–}24$ godzinach postu wyczerpie się glikogen wątrobowy, **wątroba** (i częściowo kora nerek) uruchamia **glukoneogenezę** (nie jest to uwalnianie gotowej glukozy z glikogenu!). Ten anaboliczny szlak wymaga $\text{ATP}$ i $\text{GTP}$, budując nową glukozę ze związków niecukrowych: z **mleczanu**, **glicerolu** (z tłuszczów) oraz **aminokwasów glukogennych**.'
  - icon: 🏃
    title: '3. Cykl Corich – recykling mleczanu między mięśniami a wątrobą'
    text: 'Mleczan wytworzony w mięśniach podczas intensywnego sprintu nie marnuje się! Krew transportuje go do wątroby, gdzie jest przekształcany z powrotem w pirogronian, a następnie w drodze **glukoneogenezy** w wolną glukozę. Glukoza wraca krwią do mięśni, gotowa do kolejnej rundy pozyskiwania energii.'
done: 'Dzięki glikogenolizie i glukoneogenezie Twoje komórki nie tracą paliwa nawet w czasie snu lub intensywnego wysiłku!'
```

```callout
kind: definicja
title: Zestawienie glikogenolizy i glukoneogenezy
text: '**Glikogenoliza** jest szybkim procesem **katabolicznym** (rozkład istniejącego wielocukru glikogenu) zachodzącym w wątrobie i mięśniach. **Glukoneogeneza** jest energochłonnym procesem **anabolicznym** (synteza glukozy ze związków niecukrowych: mleczanu, glicerolu, aminokwasów) zachodzącym głównie w wątrobie i nerkach. Oba procesy bezpośrednio zabezpieczają dopływ glukozy jako substratu do oddychania komórkowego.'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie: Dlaczego mięśnie nie potrafią podnieść poziomu glukozy we krwi?'
prompt: 'Mięśnie szkieletowe magazynują łącznie więcej glikogenu niż wątroba, a mimo to w czasie spadku glikemii (np. podczas snu) poziom glukozy we krwi uzupełnia wyłącznie glikogen wątrobowy, a nie mięśniowy. Wyjaśnij przyczynę tej różnicy.'
hint: 'Przypomnij sobie, w jakiej postaci ufosforylowanej powstaje glukoza w glikogenolizie i czy taka cząsteczka może opuścić komórkę przez białko nośnikowe.'
answer: |
  Podczas glikogenolizy powstaje ufosforylowany **glukozo-6-fosforan**, który z powodu ujemnego ładunku grupy fosforanowej **nie może przeniknąć przez błonę komórkową** na zewnątrz komórki. Komórki **wątroby** posiadają swoisty enzym (fosfatazę glukozo-6-fosforanową), który odłącza fosforan i uwalnia wolną glukozę do krwi. Komórki **mięśni szkieletowych** nie mają tego enzymu, dlatego glukozo-6-fosforan z glikogenu mięśniowego zostaje w całości uwięziony wewnątrz mięśnia i zużyty w jego własnej glikolizie.
```

## Sprawdź się

```quiz
title: Sprawdź się – fermentacje, bilans ATP, glikogenoliza i glukoneogeneza
questions:
  - question: 'Czym różni się bezpośrednia przemiana pirogronianu w fermentacji alkoholowej od jego przemiany w fermentacji mleczanowej?'
    options:
      - text: 'W fermentacji alkoholowej pirogronian najpierw ulega dekarboksylacji (wydziela CO₂) do aldehydu octowego, a potem redukcji do etanolu; w mleczanowej redukuje się bezpośrednio do mleczanu bez wydzielania CO₂.'
        correct: true
      - text: 'Fermentacja alkoholowa zachodzi w mitochondriach z udziałem tlenu, a mleczanowa w cytozolu.'
        feedback: 'Obie fermentacje są procesami beztlenowymi zachodzącymi wyłącznie w cytozolu.'
      - text: 'Fermentacja alkoholowa daje 32 ATP z jednej glukozy, a mleczanowa tylko 2 ATP.'
        feedback: 'Obie fermentacje dają identyczny, niski zysk energetyczny: zaledwie 2 ATP netto z glikolizy.'
    explanation: 'Kluczową różnicą chemiczną jest obecność etapu dekarboksylacji (uwalniania CO₂) w fermentacji alkoholowej i jego brak w fermentacji mleczanowej.'
  - question: 'Dlaczego w obu rodzajach fermentacji komórka musi przekształcić pirogronian w mleczan lub etanol, skoro etap ten nie wytwarza żadnego ATP?'
    options:
      - text: 'Aby utlenić NADH z powrotem do NAD⁺, który jest niezbędny do podtrzymania glikolizy (jedynego beztlenowego źródła ATP).'
        correct: true
      - text: 'Aby wytworzyć tlen potrzebny do uruchomienia cyklu Krebsa.'
        feedback: 'Fermentacje nigdy nie wytwarzają tlenu.'
      - text: 'Aby zmagazynować glikogen w wakuolach mięśniowych.'
        feedback: 'Redukcja pirogronianu nie prowadzi do syntezy glikogenu.'
    explanation: 'Bez regeneracji utlenionego NAD⁺ glikoliza stanęłaby w miejscu z powodu braku akceptora elektronów.'
  - question: 'Wskaż dwie główne przyczyny, dla których oddychanie tlenowe dostarcza ok. 15–16 razy więcej ATP z jednej cząsteczki glukozy niż fermentacja.'
    options:
      - text: 'Całkowite utlenienie glukozy do ubogich w energię CO₂ i H₂O oraz wykorzystanie zredukowanych przenośników (NADH, FADH₂) w wydajnej fosforylacji oksydacyjnej.'
        correct: true
      - text: 'Brak etapu glikolizy w oddychaniu tlenowym oraz zużywanie mniejszej ilości enzymów.'
        feedback: 'Glikoliza jest obecna w obu procesach, a oddychanie tlenowe wymaga znacznie większej liczby enzymów (również mitochondrialnych).'
      - text: 'Powstawanie bogatego w energię etanolu, który dodatkowo zasila syntazę ATP.'
        feedback: 'Etanol powstaje w fermentacji alkoholowej (nie w oddychaniu tlenowym) i właśnie uwięzienie w nim energii obniża wydajność fermentacji.'
    explanation: 'W fermentacjach większość energii zostaje w organicznych produktach (mleczanie lub etanolu), a brak łańcucha oddechowego wyklucza fosforylację oksydacyjną.'
  - question: 'Po 24 godzinach głodzenia, gdy zapas glikogenu w wątrobie uległ wyczerpaniu, wątroba nadal utrzymuje prawidłowe stężenie glukozy we krwi, wykorzystując m.in. glicerol i aminokwasy. Jak nazywa się ten proces?'
    options:
      - text: 'Glukoneogeneza (proces anaboliczny).'
        correct: true
      - text: 'Glikogenoliza (proces kataboliczny).'
        feedback: 'Glikogenoliza to rozkład glikogenu, który według treści pytania uległ już wyczerpaniu.'
      - text: 'Fermentacja mleczanowa.'
        feedback: 'Fermentacja mleczanowa rozkłada glukozę do mleczanu, a nie buduje glukozę ze związków niecukrowych.'
    explanation: 'Synteza glukozy ze związków niecukrowych (mleczanu, glicerolu, aminokwasów) w wątrobie to glukoneogeneza.'
```

## Podsumowanie

- **Pirogronian** powstały w glikolizie trafia w warunkach tlenowych do mitochondrium, gdzie ulega całkowitemu utlenieniu do $\text{CO}_2$ i $\text{H}_2\text{O}$. Bez tlenu przechodzi w cytozolu **fermentację mleczanową** (do mleczanu bez $\text{CO}_2$) albo **fermentację alkoholową** (do etanolu z wydzieleniem $\text{CO}_2$).
- Celem redukcji pirogronianu lub aldehydu octowego w fermentacji jest **regeneracja utlenionego $\text{NAD}^+$**, która umożliwia dalszy przebieg glikolizy.
- **Oddychanie tlenowe** dostarcza ok. $30\text{–}32\,\text{ATP}$ (wobec $2\,\text{ATP}$ w fermentacjach), ponieważ całkowicie utlenia substrat do ubogich w energię $\text{CO}_2$ i $\text{H}_2\text{O}$ oraz wykorzystuje $\text{NADH}$ i $\text{FADH}_2$ w **fosforylacji oksydacyjnej**.
- **Glikogenoliza** (kataboliczny rozkład glikogenu w wątrobie i mięśniach) oraz **glukoneogeneza** (anaboliczna synteza glukozy z mleczanu, glicerolu i aminokwasów w wątrobie i nerkach) zapewniają komórkom ciągłe dostawy paliwa do oddychania.
