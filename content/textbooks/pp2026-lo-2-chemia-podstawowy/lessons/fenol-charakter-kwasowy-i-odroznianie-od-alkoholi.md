---
title: "Fenol: charakter kwasowy i odróżnianie fenoli od alkoholi"
requirements: ["XIV.1", "XIV.4"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz, dlaczego bezpośrednie połączenie grupy –OH z pierścieniem benzenowym nadaje fenolowi słaby charakter kwasowy,'
  - 'zapiszesz równania reakcji fenolu z sodem oraz z wodorotlenkiem sodu w formie cząsteczkowej i jonowej skróconej,'
  - 'wyjaśnisz, dlaczego fenol nie wypiera dwutlenku węgla z roztworu NaHCO₃, i porównasz jego moc z kwasem węglowym oraz alkoholami,'
  - 'zaprojektujesz i zinterpretujesz doświadczenia odróżniające fenol od alkoholu (próba z NaOH oraz próba z FeCl₃).'
keywords: [fenol, benzenol, hydroksybenzen, charakter kwasowy fenolu, fenolan sodu, odróżnianie alkoholi i fenoli, chlorek żelaza(III), kwas węglowy]
---

## „Kwas karbolowy”, który wcale nie ma grupy kwasów karboksylowych

W XIX wieku szkocki chirurg Joseph Lister zaczął odkażać narzędzia operacyjne i opatrunki roztworem **fenolu**, zwanego wtedy kwasem karbolowym, dzięki czemu śmiertelność pacjentów spadła niemal trzykrotnie. Dziś pochodne fenolu spotkasz w przemyśle tworzyw sztucznych, żywic, klejów, leków (na przykład aspiryny) oraz środków antyseptycznych. Zrozumienie budowy fenolu pozwala rozwiązać zaskakującą zagadkę: dlaczego związek o tej samej grupie funkcyjnej co obojętny etanol zachowuje się jak słaby kwas?

Ta lekcja odsłania ważną regułę całej chemii organicznej – właściwości cząsteczki zależą nie tylko od rodzaju grupy funkcyjnej, lecz także od tego, z jakim szkieletem ta grupa sąsiaduje. W praktyce nauczysz się projektować proste testy laboratoryjne, które w kilka sekund pozwalają odróżnić fenol od alkoholi oraz od mocniejszych kwasów organicznych.

```recap
title: Zanim zaczniesz – odśwież budowę benzenu i alkoholi
prompt: Jeśli chcesz przypomnieć sobie różnicę między alkoholem a fenolem, delokalizację w benzenie albo reakcję zobojętniania, wybierz kartę.
tabs:
  - label: Alkohole a fenole
    text: 'W alkoholach grupa $-\text{OH}$ łączy się z nasyconym węglem, a w fenolach bezpośrednio z węglem pierścienia benzenowego. Alkohole nie reagują z $\text{NaOH}$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/alkohole-reakcje-chemiczne-i-eliminacja-wody
    linkLabel: Wróć do lekcji o alkoholach
  - label: Pierścień benzenowy
    text: 'Sześć elektronów w pierścieniu benzenowym tworzy wspólną zdelokalizowaną chmurę ponad i pod płaszczyzną pierścienia.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Przypomnij sobie pierścień benzenowy
  - label: Reakcja zobojętniania
    text: 'Kwas reaguje z zasadą (wodorotlenkiem), tworząc sól i wodę. Zdolność do reakcji z $\text{NaOH}$ świadczy o kwasowym charakterze substancji.'
    link: /lekcja/pp2026-sp-8-chemia/laboratorium-reakcja-zobojetniania
    linkLabel: Przypomnij sobie reakcję zobojętniania
```

## Budowa i właściwości fizyczne fenolu

**Fenol** (benzenol, hydroksybenzen, $\text{C}_6\text{H}_5\text{OH}$) ma tę samą **grupę funkcyjną** co alkohole – czyli aktywny fragment kilku atomów doczepiony do szkieletu węglowego, a nie osobną cząsteczkę. Jest nią **grupa hydroksylowa** ($-\text{OH}$), połączona tu jednak bezpośrednio z atomem węgla pierścienia benzenowego (a nie z nasyconym łańcuchem węglowym).

W temperaturze pokojowej czysty fenol tworzy bezbarwne, igiełkowate kryształy o ostrym, charakterystycznym zapachu przypominającym dawne środki dezynfekujące. Na powietrzu i świetle kryształy fenolu stopniowo różowieją na skutek powolnego utleniania.

Fenol topi się już w temperaturze $41^\circ\text{C}$. W zimnej wodzie rozpuszcza się słabo i po wstrząśnięciu tworzy **emulsję** – białą, mętną zawiesinę drobnych kropelek jednej cieczy w drugiej (nie jest to ani klarowny roztwór, ani stały osad). Dopiero powyżej $66^\circ\text{C}$ miesza się z wodą w każdym stosunku. Jest substancją **silnie toksyczną i żrącą** – w kontakcie ze skórą wywołuje bolesne oparzenia, dlatego w pracowni zawsze używaj rękawiczek i okularów ochronnych.

```scene
model: chemia/fenol-czy-alkohol
title: Czy obecność pierścienia wystarcza do rozpoznania fenolu?
experiment: Porównaj A i B, a potem B i C. Które dwie cząsteczki są podobne tuż przy OH?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Związek
    type: choice
    value: 0
    options:
      - value: 0
        label: A
      - value: 1
        label: B
      - value: 2
        label: C
steps:
  - state:
      wartosc: 0
    title: Idź od grupy OH
    text: Przesuń wzrok po kresce od OH do pierwszego węgla. W fenolu trafisz od razu na pierścień aromatyczny, oznaczony sześciokątem z kółkiem.
  - state:
      wartosc: 1
    title: Zatrzymaj się po jednym wiązaniu
    text: Sprawdź tylko pierwszego sąsiada OH. Czy należy on do pierścienia, czy jest osobną grupą?
  - state:
      wartosc: 2
    title: Porównaj z poprzednią cząsteczką
    text: Po lewej stronie zmienił się duży fragment. Co pozostało takie samo po prawej? Zdecyduj, czy należy zmienić odpowiedź.
caption: Wybierz odpowiedź pod każdym rysunkiem. Po próbie zobaczysz, który węgiel decyduje o klasyfikacji.
```

## Dlaczego fenol ma słaby charakter kwasowy?

**Charakter kwasowy fenolu** oznacza zdolność jego cząsteczek do oddawania jonu wodorowego $\text{H}^+$ i reagowania z mocną zasadą (taką jak $\text{NaOH}$) z utworzeniem soli i wody. Nie oznacza to jednak, że fenol jest mocnym kwasem jak kwas solny ani że zawiera grupę karboksylową $-\text{COOH}$.

W etanolu ($\text{CH}_3-\text{CH}_2-\text{OH}$) niepolarny łańcuch węglowodorowy nie przyciąga elektronów od atomu tlenu. Wiązanie $\text{O}-\text{H}$ jest bardzo mocne, dlatego etanol praktycznie nie odszczepia jonu $\text{H}^+$ w wodzie.

W fenolu ($\text{C}_6\text{H}_5-\text{OH}$) grupa $-\text{OH}$ styka się bezpośrednio ze zdelokalizowaną chmurą elektronową pierścienia benzenowego. Wolna para elektronowa atomu tlenu częściowo przesuwa się w stronę pierścienia. Aby zrekompensować ten ubytek elektronów, atom tlenu **mocniej ściąga parę elektronową wiązania $\text{O}-\text{H}$**.

Skutek tego przesunięcia jest podwójny:

- wiązanie $\text{O}-\text{H}$ w fenolu staje się słabsze i łatwiej odrywa jon wodorowy $\text{H}^+$,
- powstały **anion fenolanowy** ($\text{C}_6\text{H}_5\text{O}^-$) rozprasza ładunek ujemny na cały pierścień benzenowy, co czyni go znacznie trwalszym niż anion etanolanowy.

Dzięki temu fenol w bardzo niewielkim stopniu dysocjuje w wodzie jak słaby kwas:

$$
\text{C}_6\text{H}_5\text{OH} + \text{H}_2\text{O} \rightleftharpoons \text{C}_6\text{H}_5\text{O}^- + \text{H}_3\text{O}^+
$$

## Reakcje fenolu z sodem i z wodorotlenkiem sodu

Najważniejszym dowodem kwasowego charakteru fenolu jest zestawienie jego zachowania wobec **sodu ($\text{Na}$)** oraz **wodorotlenku sodu ($\text{NaOH}$)** z zachowaniem alkoholu (np. etanolu).

1. **Reakcja z sodem ($\text{Na}$):** Po wrzuceniu kawałka sodu do stopionego fenolu (powyżej $41^\circ\text{C}$) wydziela się gazowy wodór i powstaje **fenolan sodu** ($\text{C}_6\text{H}_5\text{ONa}$). Z sodem reagują jednak także alkohole, więc ta próba **nie odróżnia** fenolu od alkoholu.

2. **Reakcja z zasadą sodową ($\text{NaOH}$):** Do mętnej, białej emulsji fenolu w zimnej wodzie dodajemy kilka kropli roztworu $\text{NaOH}$. W jednej chwili mętna ciecz staje się **całkowicie przezroczystym, klarownym roztworem**! Fenol uległ zobojętnieniu i utworzył dobrze rozpuszczalny w wodzie **fenolan sodu**.

Gdy dodamy roztworu $\text{NaOH}$ do etanolu, nie zajdzie żadna reakcja. To właśnie reakcja z $\text{NaOH}$ jest bezpośrednim, laboratoryjnym dowodem, że fenol ma charakter kwasowy, a alkohol – nie.

```derivation
title: 'Reakcje fenolu z sodem i z wodorotlenkiem sodu'
intro: 'Zapisujemy osobno reakcję ze stopionym sodem oraz reakcję zobojętniania z wodorotlenkiem sodu potwierdzającą charakter kwasowy fenolu.'
idea: 'W obu reakcjach atom wodoru z grupy $-\text{OH}$ zostaje zastąpiony kationem sodu $\text{Na}^+$, dając sól – fenolan sodu ($\text{C}_6\text{H}_5\text{ONa}$).'
parts:
  - label: '1. Reakcja stopionego fenolu z sodem (wydziela się wodór)'
    steps:
      - eq: '2\,\text{C}_6\text{H}_5\text{OH} + 2\,\text{Na} \rightarrow 2\,\text{C}_6\text{H}_5\text{ONa} + \text{H}_2\uparrow'
        op: 'Reakcja wspólna dla fenoli i alkoholi'
        why: 'Aktywny metal (sód) wypiera wodór z grupy $-\text{OH}$. Do utworzenia jednej cząsteczki $\text{H}_2$ potrzebne są dwa mole fenolu i dwa mole sodu.'
    final: '2\,\text{C}_6\text{H}_5\text{OH} + 2\,\text{Na} \rightarrow 2\,\text{C}_6\text{H}_5\text{ONa} + \text{H}_2\uparrow'
  - label: '2. Reakcja fenolu z zasadą sodową (zapis cząsteczkowy i jonowy skrócony)'
    steps:
      - eq: '\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{ONa} + \text{H}_2\text{O}'
        op: 'Przechodzimy do zapisu jonowego skróconego'
        why: 'Fenol jest bardzo słabym elektrolitem, więc zapisujemy go w formie cząsteczkowej. Zasada $\text{NaOH}$ i dobrze rozpuszczalny fenolan sodu dysocjują całkowicie, a kationy $\text{Na}^+$ skracają się po obu stronach.'
      - eq: '\text{C}_6\text{H}_5\text{OH} + \text{OH}^- \rightarrow \text{C}_6\text{H}_5\text{O}^- + \text{H}_2\text{O}'
        op: 'Dowód charakteru kwasowego – mętna emulsja fenolu natychmiast się klaruje'
    final: '\text{C}_6\text{H}_5\text{OH} + \text{OH}^- \rightarrow \text{C}_6\text{H}_5\text{O}^- + \text{H}_2\text{O}'
result: 'Fenol reaguje zarówno z $\text{Na}$, jak i z $\text{NaOH}$, natomiast alkohol reaguje wyłącznie z $\text{Na}$.'
```

## Jak słaby jest fenol? Porównanie z kwasem węglowym

Choć fenol reaguje z mocną zasadą $\text{NaOH}$, nie daj się zwieść jego dawnej nazwie „kwas karbolowy”. Fenol jest kwasem **wyjątkowo słabym** – słabszym nawet od nietrwałego **kwasu węglowego ($\text{H}_2\text{CO}_3$)**, znanego z wody gazowanej!

Wniosek ten łatwo sprawdzić w probówce. Gdy do fenolu dodamy roztworu wodorowęglanu sodu ($\text{NaHCO}_3$, czyli roztworu sody oczyszczonej), **nie wydzielają się żadne pęcherzyki $\text{CO}_2$**. Natomiast gdybyśmy do klarownego roztworu fenolanu sodu ($\text{C}_6\text{H}_5\text{ONa}$) wdmuchali tlenek węgla(IV) ($\text{CO}_2$), mocniejszy kwas węglowy natychmiast wyparłby fenol z jego soli i ciecz znowu by zmętniała:

$$
\text{C}_6\text{H}_5\text{ONa} + \text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{C}_6\text{H}_5\text{OH} + \text{NaHCO}_3
$$

Porządek rosnącej mocy kwasowej wygląda więc następująco:

$$
\text{alkohol (np. etanol)} < \text{woda} < \text{fenol} < \text{kwas węglowy } (\text{H}_2\text{CO}_3) < \text{kwasy karboksylowe (np. octowy)}
$$

## Wirtualna pracownia: odróżnianie alkoholi od fenolu

Oprócz reakcji z zasadą sodową ($\text{NaOH}$) chemicy wykorzystują **reakcję charakterystyczną** fenoli – czyli szybki test laboratoryjny dający wyraźną, jednoznaczną zmianę wyglądu próbki, a nie tylko niewidoczny zapis na papierze. Dodatek żółtego wodnego roztworu **chlorku żelaza(III) ($\text{FeCl}_3$)** do fenolu natychmiast wywołuje **intensywnie fioletową barwę** (powstaje barwny związek kompleksowy), podczas gdy z alkoholami barwa nie zmienia się.

Przetestuj wszystkie odczynniki w pracowni na trzech probówkach: z etanolem, glicerolem i fenolem. Kliknij wybraną probówkę po dodaniu odczynnika, aby odczytać szczegóły reakcji!

```scene
model: chemia/utlenianie-alkoholi-i-fenol
title: 'Odróżnianie alkoholi (etanol, glicerol) od fenolu'
caption: 'Wybierz odczynnik i kliknij przycisk na dole sceny albo przechodź przez kolejne kroki. Kliknięcie probówki pokazuje równanie i wniosek.'
height: 500
params: { zestaw: hydroksy, odczynnik: naoh, dodano: false, probowka: 0 }
controls:
  - id: odczynnik
    label: Odczynnik
    type: choice
    value: naoh
    options:
      - { value: naoh, label: 'NaOH (zasada)' }
      - { value: fecl3, label: 'FeCl₃ (próba barwna)' }
      - { value: nahco3, label: 'NaHCO₃ (soda)' }
      - { value: bromowa, label: 'woda bromowa' }
  - id: probowka
    label: Szczegóły probówki
    type: choice
    value: 0
    options:
      - { value: 0, label: 'żadna' }
      - { value: 1, label: '1. etanol' }
      - { value: 2, label: '2. glicerol' }
      - { value: 3, label: '3. fenol' }
steps:
  - title: Próba z zasadą sodową (NaOH)
    text: 'Emulsja fenolu w probówce 3 jest początkowo mętna. Po dodaniu $\text{NaOH}$ klaruje się – powstaje rozpuszczalny fenolan sodu. Etanol i glicerol nie reagują.'
    state: { zestaw: hydroksy, odczynnik: naoh, dodano: true, probowka: 3 }
    focus: probowki
  - title: Charakterystyczna próba z FeCl₃
    text: 'Żółty roztwór $\text{FeCl}_3$ po dodaniu do fenolu natychmiast zmienia barwę na intensywnie fioletową. W probówkach z alkoholami nie zachodzi żadna zmiana.'
    state: { zestaw: hydroksy, odczynnik: fecl3, dodano: true, probowka: 3 }
    focus: obserwacje
  - title: Test mocy kwasowej z NaHCO₃
    text: 'Dodajemy roztwór wodorowęglanu sodu ($\text{NaHCO}_3$). W żadnej probówce nie widać pęcherzyków gazu – fenol jest słabszym kwasem niż kwas węglowy.'
    state: { zestaw: hydroksy, odczynnik: nahco3, dodano: true, probowka: 3 }
    focus: opis
  - title: Próba z wodą bromową
    text: 'Woda bromowa odbarwia się z fenolem i wytrąca biały osad (2,4,6-tribromofenol), natomiast z etanolem i glicerolem nie reaguje.'
    state: { zestaw: hydroksy, odczynnik: bromowa, dodano: true, probowka: 3 }
    focus: opis
parts:
  - id: probowki
    name: Zestaw trzech probówek
    text: 'Porównanie dwóch alkoholi (etanolu i glicerolu) z fenolem w identycznych warunkach.'
  - id: obserwacje
    name: Obserwacje makroskopowe
    text: 'Widoczne zmiany pod probówkami: klarowanie emulsji z $\text{NaOH}$, fioletowa barwa z $\text{FeCl}_3$ lub biały osad z wodą bromową.'
  - id: opis
    name: Wniosek i równanie dla wybranej probówki
    text: 'Kliknij dowolną probówkę, aby sprawdzić interpretację wyniku dla tej substancji.'
```

```callout
kind: definicja
title: Jak doświadczalnie odróżnić alkohol od fenolu?
text: |
  Najskuteczniejsze są dwa proste testy laboratoryjne:
  1. **Dodatek wodnego roztworu $\text{NaOH}$:** mętna emulsja fenolu klaruje się wskutek powstania rozpuszczalnego fenolanu sodu, natomiast alkohol nie reaguje.
  2. **Dodatek roztworu $\text{FeCl}_3$:** wyłącznie fenol daje intensywne fioletowe zabarwienie, podczas gdy alkohole nie zmieniają barwy roztworu.
```

```steps
title: Plan identyfikacji nieznanej próbki (alkohol czy fenol?)
steps:
  - icon: 1️⃣
    title: Obejrzyj próbkę i wymieszaj ją z zimną wodą
    text: 'Krótki alkohol (jak etanol) miesza się z wodą klarownie, a fenol tworzy mętną, białą emulsję.'
  - icon: 2️⃣
    title: Dodaj kroplami wodny roztwór NaOH
    text: 'Jeśli mętna mieszanina staje się całkowicie przejrzysta, badana substancja ma charakter kwasowy – to fenol.'
  - icon: 3️⃣
    title: Potwierdź wynik próbą z roztworem FeCl₃
    text: 'Dodaj do świeżej porcji badanej próbki kilka kropli żółtego roztworu $\text{FeCl}_3$. Intensywny fiolet jednoznacznie potwierdza obecność fenolu.'
done: Potrafisz pewnie rozróżnić alkohol i fenol zarówno ze wzoru, jak i w pracowni!
```

## Poćwicz identyfikację i równania dla fenolu

```reveal
title: 'Zadanie 1: Dlaczego samo wrzucenie sodu nie wystarczy?'
prompt: |
  Uczennica otrzymała dwie nieopisane próbki w postaci ciekłej (w temperaturze $50^\circ\text{C}$): **etanol** i stopiony **fenol**. Zaproponowała wrzucenie małego kawałka sodu do obu probówek, aby je rozróżnić. Oceń ten pomysł i zaproponuj lepsze doświadczenie wraz z równaniem zachodzącej reakcji.
hint: 'Przypomnij sobie, co dzieje się po wrzuceniu sodu do etanolu oraz po wrzuceniu sodu do fenolu.'
idea: 'Zarówno alkohol, jak i fenol mają atom wodoru w grupie $-\text{OH}$, który reaguje z aktywnym sodem z wydzieleniem wodoru. Do ich rozróżnienia trzeba wykorzystać różnicę w charakterze kwasowym (np. $\text{NaOH}$) albo próbę barwną ($\text{FeCl}_3$).'
parts:
  - label: 'Ocena pomysłu z sodem'
    steps:
      - text: 'W obu probówkach sód wypiera gazowy wodór ($\text{H}_2$):'
        eq: |
          \begin{aligned}
          2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{Na} &\rightarrow 2\,\text{C}_2\text{H}_5\text{ONa} + \text{H}_2\uparrow \\
          2\,\text{C}_6\text{H}_5\text{OH} + 2\,\text{Na} &\rightarrow 2\,\text{C}_6\text{H}_5\text{ONa} + \text{H}_2\uparrow
          \end{aligned}
        op: 'Wniosek: brak różnicy jakościowej'
        why: 'W obu probówkach widać pęcherzyki bezbarwnego gazu, więc wyłącznie próba z sodem nie pozwala na pewne rozróżnienie etanolu i fenolu.'
    final: '\text{pomysł nieskuteczny – obie substancje reagują z Na}'
  - label: 'Lepsze doświadczenie (NaOH lub FeCl₃)'
    steps:
      - text: 'Dodanie wodnego roztworu $\text{NaOH}$ (po wcześniejszym zmieszaniu z zimną wodą) daje reakcję wyłącznie z fenolem:'
        eq: '\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{ONa} + \text{H}_2\text{O}'
        op: 'Można też dodać roztwór FeCl₃'
        why: 'Emulsja fenolu klaruje się z $\text{NaOH}$, a z $\text{FeCl}_3$ fenol barwi się na fioletowo. Etanol nie daje pozytywnego wyniku w żadnej z tych dwóch prób.'
    final: '\text{użyć } \text{NaOH} \text{ (klarowanie emulsji) lub } \text{FeCl}_3 \text{ (fioletowe zabarwienie)}'
```

```reveal
title: 'Zadanie 2: Fenol czy kwas octowy?'
prompt: |
  Do dwóch probówek z białą etykietą A i B (w jednej jest wodna emulsja fenolu, w drugiej roztwór kwasu octowego $\text{CH}_3\text{COOH}$) dodano kolejno:
  - w probówce A i B dodatek $\text{NaOH}$ dał klarowny roztwór,
  - po dodaniu $\text{NaHCO}_3$ tylko w probówce B zaobserwowano burzliwe wydzielanie bezbarwnego gazu.
  Zidentyfikuj zawartość probówek A i B oraz wyjaśnij obserwacje.
hint: 'Porównaj moc kwasową fenolu, kwasu węglowego ($\text{H}_2\text{CO}_3$) i kwasu octowego ($\text{CH}_3\text{COOH}$).'
idea: 'Kwas wypiera inny kwas z jego soli tylko wtedy, gdy jest od niego mocniejszy. Kwas octowy jest mocniejszy od kwasu węglowego, a fenol jest od niego słabszy.'
steps:
  - text: 'W probówce B mocniejszy kwas octowy wypiera nietrwały kwas węglowy, który rozkłada się na $\text{H}_2\text{O}$ i gazowy $\text{CO}_2$:'
    eq: '\text{CH}_3\text{COOH} + \text{NaHCO}_3 \rightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O} + \text{CO}_2\uparrow'
    op: 'W probówce A reakcja z NaHCO₃ nie zachodzi'
    why: 'Fenol jest słabszy od kwasu węglowego, więc nie wypiera $\text{CO}_2$ z $\text{NaHCO}_3$, choć wcześniej reagował z mocną zasadą $\text{NaOH}$.'
final: '\text{probówka A: fenol; \quad probówka B: kwas octowy}'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego fenol ma słabe właściwości kwasowe, podczas gdy etanol wykazuje odczyn obojętny?'
    options:
      - text: 'Pierścień benzenowy przyciąga wolną parę elektronową tlenu z grupy $-\text{OH}$, co osłabia wiązanie $\text{O}-\text{H}$ i stabilizuje anion fenolanowy ($\text{C}_6\text{H}_5\text{O}^-$).'
        correct: true
      - text: 'W cząsteczce fenolu znajduje się ukryta grupa karboksylowa $-\text{COOH}$.'
        feedback: 'Fenol ($\text{C}_6\text{H}_5\text{OH}$) ma tylko jeden atom tlenu w grupie $-\text{OH}$ – nie zawiera grupy $-\text{COOH}$.'
      - text: 'Fenol zawiera więcej atomów wodoru niż etanol, więc łatwiej je oddaje.'
        feedback: 'Liczba atomów wodoru jest taka sama ($6$ w fenolu i $6$ w etanolu), a decyduje wpływ pierścienia aromatycznego na wiązanie $\text{O}-\text{H}$.'
    explanation: 'Oddziaływanie grupy $-\text{OH}$ ze zdelokalizowaną chmurą elektronową pierścienia benzenowego ułatwia odszczepienie jonu $\text{H}^+$ i stabilizuje powstały anion.'
  - question: 'Co zaobserwujesz po dodaniu wodnego roztworu NaOH do mętnej wodnej emulsji fenolu?'
    options:
      - text: 'Mętna emulsja natychmiast się sklaruje, ponieważ powstanie dobrze rozpuszczalny w wodzie fenolan sodu ($\text{C}_6\text{H}_5\text{ONa}$).'
        correct: true
      - text: 'Wydzieli się burzliwie gazowy wodór i wytrąci czarny osad.'
        feedback: 'Wodór wydziela się w reakcji fenolu z metalicznym sodem ($\text{Na}$), a nie z wodorotlenkiem sodu ($\text{NaOH}$).'
      - text: 'Nie zajdzie żadna widoczna zmiana, ponieważ fenol nie reaguje z zasadami.'
        feedback: 'Fenol ma charakter słabokwasowy i reaguje z mocną zasadą $\text{NaOH}$.'
    explanation: 'Reakcja $\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{ONa} + \text{H}_2\text{O}$ przekształca słabo rozpuszczalny fenol w świetnie rozpuszczalną sól sodową.'
  - question: 'Które zestawienie prawidłowo porządkuje substancje według rosnącej mocy kwasowej (od najsłabszej do najmocniejszej)?'
    options:
      - text: '$\text{etanol} < \text{fenol} < \text{kwas węglowy } (\text{H}_2\text{CO}_3) < \text{kwas octowy}$'
        correct: true
      - text: '$\text{etanol} < \text{kwas węglowy } (\text{H}_2\text{CO}_3) < \text{fenol} < \text{kwas octowy}$'
        feedback: 'Gdyby fenol był mocniejszy od kwasu węglowego, wypierałby $\text{CO}_2$ z $\text{NaHCO}_3$ – a tak się nie dzieje.'
      - text: '$\text{fenol} < \text{etanol} < \text{kwas octowy} < \text{kwas węglowy } (\text{H}_2\text{CO}_3)$'
        feedback: 'Fenol ma silniejszy charakter kwasowy niż etanol, a kwas octowy jest mocniejszy niż kwas węglowy.'
    explanation: 'Fenol jest silniejszym kwasem niż etanol, ale słabszym niż kwas węglowy i kwasy karboksylowe.'
  - question: 'Który odczynnik pozwala natychmiast odróżnić fenol od etanolu za pomocą charakterystycznej zmiany barwy roztworu na fioletową?'
    options:
      - text: 'wodny roztwór chlorku żelaza(III) ($\text{FeCl}_3$).'
        correct: true
      - text: 'metaliczny sód ($\text{Na}$).'
        feedback: 'Metaliczny sód reaguje z obydwoma związkami z wydzieleniem bezbarwnego wodoru i nie daje fioletowego zabarwienia.'
      - text: 'wodny roztwór wodorowęglanu sodu ($\text{NaHCO}_3$).'
        feedback: 'Z $\text{NaHCO}_3$ nie reaguje ani etanol, ani fenol.'
    explanation: 'Żółty roztwór $\text{FeCl}_3$ tworzy z fenolami charakterystyczny fioletowy kompleks, podczas gdy z alkoholami nie reaguje.'
```

## Podsumowanie

- **Fenol** ($\text{C}_6\text{H}_5\text{OH}$) ma grupę $-\text{OH}$ połączoną bezpośrednio z pierścieniem benzenowym, co wzmacnia polaryzację wiązania $\text{O}-\text{H}$ i nadaje mu **słaby charakter kwasowy**.
- Fenol reaguje zarówno z **sodem** (dając fenolan sodu i $\text{H}_2$), jak i z **wodorotlenkiem sodu ($\text{NaOH}$)** (dając rozpuszczalny fenolan sodu i wodę – mętna emulsja fenolu klaruje się).
- Fenol jest kwasem **słabszym od kwasu węglowego ($\text{H}_2\text{CO}_3$)**, dlatego nie reaguje z $\text{NaHCO}_3$ i nie wypiera $\text{CO}_2$.
- Aby doświadczalnie odróżnić **fenol od alkoholu**, stosuje się reakcję z **$\text{NaOH}$** (reaguje wyłącznie fenol) albo próbę barwną z **$\text{FeCl}_3$** (fioletowe zabarwienie wyłącznie z fenolem).
