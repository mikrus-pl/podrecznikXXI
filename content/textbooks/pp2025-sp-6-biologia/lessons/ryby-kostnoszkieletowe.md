---
title: "Ryby kostnoszkieletowe: mistrzowie życia w wodzie"
requirements: ["II.6.8.a", "II.6.8.c", "II.6.8.d"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego ryba dusi się na powietrzu, choć w powietrzu jest znacznie więcej tlenu niż w wodzie,'
  - 'przedstawisz cechy wspólne ryb kostnoszkieletowych i ich przystosowania do życia w wodzie (kształt ciała, łuski ze śluzem, płetwy, skrzela z pokrywami, pęcherz pławny, linia boczna),'
  - 'opiszesz tarło, zapłodnienie zewnętrzne i rozwój ryb od ikry do osobnika dorosłego,'
  - 'wskażesz znaczenie ryb w przyrodzie i dla człowieka oraz wyjaśnisz problem przełowienia.'
keywords: [ryby kostnoszkieletowe, skrzela, pokrywy skrzelowe, łuski, śluz, płetwy parzyste, płetwy nieparzyste, pęcherz pławny, linia boczna, tarło, ikra, mlecz, narybek, przełowienie]
---

## Dlaczego ryba dusi się na powietrzu?

Oto zagadka, która potrafi zaskoczyć nawet dorosłych: w jednym litrze powietrza znajduje się około **30 razy więcej tlenu** niż w jednym litrze wody w jeziorze! A mimo to okoń albo karp wyjęty z wody na brzeg zaczyna rozpaczliwie otwierać pysk i w ciągu kilku minut dusi się. Jak to możliwe, skoro wokół niego jest przecież całe morze tlenu?

Zanim przeczytasz odpowiedź, zobacz, co dzieje się ze skrzelami ryby w wodzie i na powietrzu.

```scene
model: biologia/ryba-skrzela
title: 'Skrzela w wodzie i na powietrzu'
caption: 'U góry głowa okonia: przez pokrywę skrzelową widać skrzela. U dołu jeden łuk skrzelowy w powiększeniu. Rysunek jest uproszczony – prawdziwy łuk ma setki listków, tu jest ich 13. Białe kropki to tlen.'
height: 480
start: steps
controls:
  - id: srodowisko
    label: Ryba jest
    type: choice
    value: woda
    options:
      - { value: woda, label: w wodzie }
      - { value: powietrze, label: na powietrzu }
steps:
  - title: 'Skrzela pod pokrywą'
    text: 'Po bokach głowy, pod twardą **pokrywą skrzelową**, leżą **skrzela**. Na rysunku widać je przez pokrywę jak na prześwietleniu. Lupa pokazuje jeden łuk skrzelowy w powiększeniu.'
    focus: skrzela
    state: { srodowisko: woda, faza: 0 }
  - title: 'Listki skrzelowe w wodzie'
    text: 'Z łuku wyrastają cienkie, gęsto ukrwione **listki skrzelowe**. W wodzie każdy listek jest rozłożony osobno i woda opływa go z obu stron. Tlen rozpuszczony w wodzie (białe kropki) dociera do całej powierzchni listków.'
    focus: listki-skrzelowe
    state: { srodowisko: woda, faza: 0 }
  - title: 'Pysk otwarty: woda wpływa'
    text: 'Ryba otwiera pysk i zasysa porcję wody. Pokrywy skrzelowe przylegają wtedy do ciała.'
    state: { srodowisko: woda, faza: 1 }
  - title: 'Pokrywa uchylona: woda wypływa'
    text: 'Ryba zamyka pysk i uchyla pokrywy. Woda przepływa między listkami skrzelowymi i wypływa spod pokryw. Kliknij **Pompuj**, żeby zobaczyć oba ruchy po kolei.'
    state: { srodowisko: woda, faza: 2 }
  - title: 'Ryba na powietrzu'
    text: 'Bez podparcia wody listki zapadają się i sklejają w jedną mokrą wiązkę. Tlenu jest wokół około 30 razy więcej niż w wodzie, ale styka się z nim tylko zewnętrzna powierzchnia wiązki.'
    state: { srodowisko: powietrze, faza: 0 }
  - title: 'Powierzchnia wymiany gazowej'
    text: 'Pasek pod rysunkiem pokazuje, jaka część powierzchni listków może pobierać tlen. W wodzie – cała. Na powietrzu zostaje niewielka część, a listki dodatkowo wysychają. Dlatego ryba się dusi, choć tlenu jest pod dostatkiem.'
    focus: powierzchnia
    state: { srodowisko: powietrze, faza: 0 }
  - title: 'Twoja kolej'
    text: 'Przełączaj **w wodzie** i **na powietrzu** i obserwuj listki oraz pasek. Na powietrzu kliknij **Pompuj**: czy ruchy pyska i pokryw pomogą rybie?'
    state: { srodowisko: woda, faza: 0 }
parts:
  - id: pysk
    name: Pysk
    text: 'Otwarty pysk zasysa wodę. Gdy ryba go zamyka, woda może odpłynąć tylko przez skrzela.'
  - id: pokrywa-skrzelowa
    name: Pokrywa skrzelowa (wieczko)
    text: 'Twarda, ruchoma płytka z boku głowy. Osłania delikatne skrzela, a uchylona wypuszcza wodę, która przez nie przepłynęła.'
  - id: skrzela
    name: Skrzela
    text: 'Leżą pod pokrywami skrzelowymi, po obu stronach głowy. Czerwony kolor to krew, która płynie w listkach skrzelowych.'
  - id: luk-skrzelowy
    name: Łuk skrzelowy
    text: 'Kostne rusztowanie skrzeli. Wyrastają z niego listki skrzelowe.'
  - id: listki-skrzelowe
    name: Listki skrzelowe
    text: 'Cienkie, delikatne i gęsto ukrwione. Przez ich powierzchnię tlen przenika z wody do krwi. Na powietrzu sklejają się ze sobą.'
  - id: tlen
    name: Tlen
    text: 'Białe kropki. W wodzie tlenu jest mało, więc ryba potrzebuje dużej powierzchni, żeby go wyłapać. W powietrzu jest go około 30 razy więcej – tyle razy więcej jest kropek.'
  - id: powierzchnia
    name: Powierzchnia wymiany gazowej
    text: 'Część powierzchni listków, która styka się z wodą albo z powietrzem i może pobierać tlen. Liczba jest policzona z rysunku: jest umowna, ale pokazuje skalę straty.'
```

Odpowiedź kryje się w budowie **skrzeli**. Skrzela ryby składają się z tysięcy cieniutkich, bardzo delikatnych i gęsto ukrwionych **listków skrzelowych**. Wyobraź sobie miękki pędzelek malarski albo puszek z ptasiego piórka zanurzony w szklance wody – w wodzie każdy włosek swobodnie się rozkłada i obmywa go prąd wody niosący rozpuszczony tlen.

Kiedy jednak wyjmiesz mokry pędzelek na powietrze, wszystkie włoski natychmiast sklejają się w jeden cienki, zbity sopel. Dokładnie to samo dzieje się z listkami skrzelowymi ryby! Bez podparcia wody delikatne listki natychmiast zapadają się i sklejają w jedną mokrą bryłę. Ryba traci niemal całą powierzchnię wymiany gazowej, a powietrze dodatkowo wysusza nabłonek skrzeli (tlen przenika do krwi dopiero po rozpuszczeniu w warstwie wody) – ryba szybko się więc dusi.

Ta jedna obserwacja pokazuje, jak doskonale ryby są dopasowane do podwodnego świata. W tej lekcji przyjrzymy się **rybom kostnoszkieletowym** – grupie o szkielecie zbudowanym z kości (delikatne ości to właśnie kostki w mięśniach!). Należy do nich ogromna większość znanych ryb: **okoń, szczupak, karp, pstrąg, śledź, dorsz, łosoś, węgorz i ciernik** (dla porównania: rekiny i płaszczki to ryby chrzęstnoszkieletowe, których szkielet tworzy sprężysta chrząstka).

## Jak pokonać opór wody? Przystosowania ryb

Spróbuj przebiec kilka metrów po pas w wodzie w basenie. Od razu poczujesz, jak mocno woda hamuje każdy ruch! Nie ma w tym nic dziwnego: **woda jest około 800 razy gęstsza od powietrza**. Aby sprawnie pływać, oddychać, czuć otoczenie i utrzymywać się na wybranej głębokości w tak gęstym środowisku, ryby kostnoszkieletowe wykształciły zestaw wyjątkowych przystosowań.

```scene
model: biologia/ryba-przystosowania
title: 'Okoń: przystosowania do życia w wodzie'
caption: 'Okoń z boku, w toni wodnej. Pęcherz pławny widać w obrysie ciała jak na prześwietleniu. Przyciski pod rysunkiem zmieniają ilość gazu w pęcherzu. Model uproszczony, kolory umowne.'
height: 480
start: steps
controls:
  - id: gaz
    label: Gaz w pęcherzu pławnym
    type: choice
    value: rownowaga
    options:
      - { value: mniej, label: mniej }
      - { value: rownowaga, label: w sam raz }
      - { value: wiecej, label: więcej }
steps:
  - title: 'Opływowy kształt ciała'
    text: 'Ciało okonia zwęża się z przodu i z tyłu, a głowa przechodzi w tułów bez szyi. Woda opływa taki **wrzecionowaty kształt** gładko, prawie bez wirów, które hamowałyby ruch.'
    focus: ksztalt-ciala
    state: { gaz: rownowaga }
  - title: 'Łuski jak dachówki'
    text: 'Każda **łuska** zachodzi na następną, a jej wolny brzeg jest zwrócony ku ogonowi. Woda płynie od pyska do ogona, więc ześlizguje się po łuskach i ich nie podważa. Skórę pokrywa też **śluz**, który zmniejsza tarcie.'
    focus: luski
    state: { gaz: rownowaga }
  - title: 'Pokrywa skrzelowa'
    text: 'Twarda **pokrywa skrzelowa** osłania delikatne skrzela – widać je pod nią jak na prześwietleniu. Jej ruchy przepychają wodę przez skrzela także wtedy, gdy ryba stoi w miejscu.'
    focus: pokrywa-skrzelowa
    state: { gaz: rownowaga }
  - title: 'Pęcherz pławny: więcej gazu'
    text: 'W jamie ciała leży **pęcherz pławny** wypełniony gazem. Gdy gazu przybywa, pęcherz się powiększa. Masa ryby prawie się nie zmienia, ale ciało zajmuje więcej miejsca: staje się mniej gęste niż woda i się unosi.'
    state: { gaz: wiecej, zaznacz: pecherz-plawny }
  - title: 'Pęcherz pławny: mniej gazu'
    text: 'Gdy gazu ubywa, pęcherz się kurczy. Ciało zajmuje mniej miejsca przy tej samej masie, więc jest gęstsze niż woda i opada.'
    state: { gaz: mniej, zaznacz: pecherz-plawny }
  - title: 'W sam raz: ryba wisi w toni'
    text: 'Przy odpowiedniej ilości gazu ciało jest tak samo gęste jak woda. Ryba nie unosi się i nie opada – utrzymuje głębokość bez machania płetwami.'
    state: { gaz: rownowaga, zaznacz: pecherz-plawny }
  - title: 'Linia boczna'
    text: 'Wzdłuż boku biegnie rząd drobnych otworków – **linia boczna**. Otworki prowadzą do kanału z receptorami, które wyczuwają drgania i ruch wody. Dzięki nim ryba omija przeszkody w mętnej wodzie i wyczuwa inne zwierzęta.'
    focus: linia-boczna
    state: { gaz: rownowaga }
  - title: 'Twoja kolej'
    text: 'Kliknij **więcej**, a gdy ryba zbliży się do powierzchni – **w sam raz**. Czy potrafisz zatrzymać ją tuż pod powierzchnią, a potem tuż nad dnem? Na koniec przejdź do **Odkrywaj** i obejrzyj wszystkie elementy.'
    state: { gaz: rownowaga }
parts:
  - id: ksztalt-ciala
    name: Opływowy kształt ciała
    text: 'Wrzecionowate ciało zwęża się z przodu i z tyłu. Głowa łączy się z tułowiem bez szyi, więc woda opływa rybę gładko.'
  - id: luski
    name: Łuski i śluz
    text: 'Cienkie, kostne łuski zachodzą na siebie jak dachówki – od głowy ku ogonowi. Śluz na skórze zmniejsza tarcie o wodę i chroni przed bakteriami, grzybami i pasożytami.'
  - id: pokrywa-skrzelowa
    name: Pokrywa skrzelowa i skrzela
    text: 'Twarda, ruchoma pokrywa (wieczko) osłania skrzela. Ruchy pyska i pokryw działają jak pompka, która przepycha wodę przez listki skrzelowe.'
  - id: pecherz-plawny
    name: Pęcherz pławny
    text: 'Narząd wypełniony gazem. Więcej gazu – ryba się unosi, mniej – opada. Dzięki niemu ryba utrzymuje głębokość bez wysiłku.'
  - id: linia-boczna
    name: Linia boczna
    text: 'Narząd zmysłu: rząd otworków wzdłuż obu boków ciała. Odbiera drgania, prądy i zmiany ciśnienia wody.'
  - id: pletwy-piersiowe
    name: Płetwy piersiowe (parzyste)
    text: 'Po bokach ciała, tuż za pokrywami skrzelowymi. Sterowanie, hamowanie, równowaga i powolne manewry.'
  - id: pletwy-brzuszne
    name: Płetwy brzuszne (parzyste)
    text: 'Na spodzie ciała, dalej ku tyłowi niż piersiowe. Pomagają utrzymać równowagę, skręcać i zatrzymywać się.'
  - id: pletwa-grzbietowa
    name: Płetwa grzbietowa (nieparzysta)
    text: 'Na grzbiecie – okoń ma dwie. Stabilizator: nie pozwala rybie przewrócić się na bok.'
  - id: pletwa-ogonowa
    name: Płetwa ogonowa (nieparzysta)
    text: 'Na końcu ogona. Główny napęd: ruchy ogona na boki odpychają wodę i pchają rybę do przodu.'
  - id: pletwa-odbytowa
    name: Płetwa odbytowa (nieparzysta)
    text: 'Na spodzie ciała, między odbytem a płetwą ogonową. Dodatkowy stabilizator przy szybkim pływaniu.'
```

Odkryj je krok po kroku – każde z nich rozwiązuje konkretny problem podwodnego życia.

```steps
title: 'Sześć wynalazków ryby kostnoszkieletowej'
steps:
  - icon: '1'
    title: 'Opływowy, wrzecionowaty kształt ciała'
    text: 'Ciało typowej ryby zwęża się z przodu i z tyłu, a głowa płynnie łączy się z tułowiem (ryby nie mają szyi!). Dzięki temu woda gładko opływa ciało, prawie nie tworząc hamujących wirów – dokładnie taki kształt mają nowoczesne okręty podwodne.'
  - icon: '2'
    title: 'Łuski ułożone jak dachówki i warstwa śluzu'
    text: 'Skórę pokrywają cienkie, kostne **łuski** zachodzące na siebie dachówkowato od głowy ku ogonowi (dzięki temu woda płynąca od pyska ku ogonowi gładko się po nich ześlizguje i nie podwija ich pod prąd). Gruczoły w skórze wydzielają obfity **śluz**, który dodatkowo zmniejsza tarcie o wodę oraz chroni rybę przed bakteriami, grzybami i pasożytami.'
  - icon: '3'
    title: 'Skrzela z pokrywami skrzelowymi (wieczkami)'
    text: 'Delikatne skrzela osłaniają twarde, ruchome **pokrywy skrzelowe**. Działają one jak pompka: ryba zasysa wodę przez pysk, a potem zamyka pysk i uchyla pokrywy, przepychając wodę przez listki skrzelowe. Dzięki temu może oddychać nawet wtedy, gdy nieruchomo czai się w trzcinach!'
  - icon: '4'
    title: 'Pęcherz pławny – podwodna kamizelka wypornościowa'
    text: 'U większości ryb kostnoszkieletowych wewnątrz jamy ciała znajduje się wypełniony gazem **pęcherz pławny**. Gdy ryba zwiększa w nim ilość gazu, pęcherz się powiększa, średnia gęstość ciała maleje i ryba unosi się wyżej; gdy gazu ubywa, pęcherz się kurczy, a ryba opada niżej. Dzięki temu potrafi bez wysiłku zawisnąć w toni wodnej na dowolnej głębokości.'
  - icon: '5'
    title: 'Linia boczna – podwodny radar'
    text: 'Wzdłuż obu boków ciała biegnie rząd drobnych otworków prowadzących do kanału z czułymi receptorami – to **linia boczna**. Wyczuwa najdrobniejsze drgania, prądy i zmiany ciśnienia wody (fale wody wytwarzane przez płynącą rybę odbijają się od kamieni czy roślin i wracają do jej boków). Pozwala to rybie omijać przeszkody w mętnej wodzie i w ciemności, wyczuwać zbliżającego się drapieżnika oraz płynąć równo w wielotysięcznej ławicy.'
  - icon: '6'
    title: 'Zmiennocieplność – oszczędność pod lodem'
    text: 'Jak wiesz z lekcji o [kręgowcach zmienno- i stałocieplnych](/lekcja/pp2025-sp-6-biologia/kregowce-zmienno-i-stalocieplne), ryby są **zmiennocieplne**. Temperatura ich ciała zależy od temperatury wody. Latem są bardzo ruchliwe i dużo jedzą, a zimą pod lodem ich procesy życiowe zwalniają, więc zużywają minimalne ilości tlenu i energii.'
done: 'Znasz już wszystkie główne przystosowania ryb!'
```

```callout
kind: ciekawostka
title: 'Dlaczego ryby nie mrugają oczami?'
text: 'Ryby kostnoszkieletowe **nie mają powiek**! Na lądzie powieki nawilżają oko i zmywają z niego kurz. Pod wodą gałkę oczną ryby nieustannie obmywa i nawilża otaczająca ją woda – powieki byłyby więc zupełnie zbędne. Z tego samego powodu śpiąca ryba wciąż ma szeroko otwarte oczy!'
```

```callout
kind: uwaga
title: 'Nie wycieraj rybie śluzu!'
text: 'Jeśli w czasie wypoczynku nad jeziorem ktoś łowi ryby i zamierza wypuścić małą rybę z powrotem do wody, powinien najpierw **zmoczyć ręce**. Chwytanie ryby suchymi dłońmi ściera z jej łusek warstwę ochronnego śluzu – w odsłonięte miejsca łatwo wnikają pleśnie i bakterie, co może doprowadzić do choroby, a nawet śmierci ryby.'
```

## Płetwy – napęd, stery i stabilizatory

Zamiast nóg ryby mają **płetwy** – fałdy skóry rozpięte na kostnych promieniach. Każda z nich pełni w wodzie inne zadanie, podobnie jak silnik, ster i kil w łodzi. Dzielimy je na dwie grupy:

- **płetwy parzyste** – występują parami (po jednej z prawej i lewej strony ciała); odpowiadają kończynom kręgowców lądowych,
- **płetwy nieparzyste** – ustawione są pojedynczo (w jednym rzędzie) wzdłuż środkowej płaszczyzny ciała (na grzbiecie, ogonie i od spodu).

```scene
model: biologia/ryba-przystosowania
title: 'Płetwy okonia: parzyste i nieparzyste'
caption: 'Ten sam okoń co wcześniej. Płetwy, o których mowa w kroku, są wyróżnione kolorem. Z boku widać po jednej płetwie z każdej pary.'
height: 460
start: steps
params: { pecherz: false }
steps:
  - title: 'Płetwy parzyste'
    text: '**Płetwy parzyste** rosną parami: jedna z lewej, druga z prawej strony ciała. Okoń ma dwie takie pary – **piersiowe** i **brzuszne**.'
    state: { zaznacz: parzyste, napis: 'płetwy parzyste|piersiowe i brzuszne' }
  - title: 'Płetwy piersiowe'
    text: 'Leżą po bokach ciała, tuż za pokrywami skrzelowymi. Służą do sterowania, hamowania i powolnego manewrowania – ryba potrafi dzięki nim nawet się cofać.'
    focus: pletwy-piersiowe
    state: { zaznacz: '', napis: 'płetwy piersiowe|stery i hamulce' }
  - title: 'Płetwy brzuszne'
    text: 'Wyrastają na spodzie ciała, nieco dalej ku tyłowi niż piersiowe. Pomagają utrzymać równowagę, skręcać i zatrzymywać się.'
    focus: pletwy-brzuszne
    state: { zaznacz: '', napis: 'płetwy brzuszne|równowaga i skręty' }
  - title: 'Płetwy nieparzyste'
    text: '**Płetwy nieparzyste** stoją pojedynczo, w jednej linii wzdłuż środka ciała: na grzbiecie, na końcu ogona i od spodu.'
    state: { zaznacz: nieparzyste, napis: 'płetwy nieparzyste|grzbietowa, ogonowa i odbytowa' }
  - title: 'Płetwa ogonowa: napęd'
    text: 'Znajduje się na samym końcu ogona. Silne ruchy ogona na boki odpychają wodę i pchają rybę do przodu – to **główny napęd**.'
    focus: pletwa-ogonowa
    state: { zaznacz: '', napis: 'płetwa ogonowa|główny napęd' }
  - title: 'Grzbietowa i odbytowa: stabilizatory'
    text: 'Płetwa **grzbietowa** (u okonia są dwie) i **odbytowa** (na spodzie ciała, między odbytem a płetwą ogonową) działają jak kil żaglówki: nie pozwalają rybie przewrócić się na bok.'
    state: { zaznacz: 'pletwa-grzbietowa,pletwa-odbytowa', napis: 'grzbietowa i odbytowa|stabilizatory' }
  - title: 'Twoja kolej'
    text: 'Przejdź do **Odkrywaj** i klikaj płetwy. Zanim przeczytasz opis, odpowiedz: parzysta czy nieparzysta? Napęd, ster czy stabilizator?'
    state: { zaznacz: '', napis: '' }
parts:
  - id: pletwy-piersiowe
    name: Płetwy piersiowe
    text: '**Parzyste.** Po bokach ciała, tuż za pokrywami skrzelowymi. Sterowanie kierunkiem, hamowanie, równowaga i powolne manewry.'
  - id: pletwy-brzuszne
    name: Płetwy brzuszne
    text: '**Parzyste.** Na spodzie ciała, dalej ku tyłowi niż piersiowe. Równowaga, skręcanie, zanurzanie i zatrzymywanie się.'
  - id: pletwa-grzbietowa
    name: Płetwa grzbietowa
    text: '**Nieparzysta.** Na grzbiecie; u okonia dwie, jedna za drugą. Stabilizator – działa jak kil żaglówki.'
  - id: pletwa-ogonowa
    name: Płetwa ogonowa
    text: '**Nieparzysta.** Na samym końcu ogona. Główny napęd, pomaga też w gwałtownych zwrotach.'
  - id: pletwa-odbytowa
    name: Płetwa odbytowa
    text: '**Nieparzysta.** Na spodzie ciała, między odbytem a płetwą ogonową. Dodatkowy stabilizator.'
```

| grupa płetw | nazwa płetwy | położenie | główna rola podczas pływania |
|---|---|---|---|
| **parzyste** | **piersiowe** | po bokach ciała, tuż za pokrywami skrzelowymi | sterowanie kierunkiem (w boki, w górę i w dół), hamowanie, utrzymywanie równowagi, powolne manewrowanie (a nawet cofanie!) |
| **parzyste** | **brzuszne** | na spodzie ciała, dalej ku tyłowi niż piersiowe | utrzymywanie równowagi, pomagają w skręcaniu, zanurzaniu i zatrzymywaniu się |
| **nieparzyste** | **ogonowa** | na samym końcu ogona | **główny napęd!** Silne ruchy ogona na boki odpychają wodę i nadają rybie prędkość; pomaga też w gwałtownych zwrotach |
| **nieparzyste** | **grzbietowa** | na grzbiecie (jedna lub dwie, np. u okonia) | **stabilizator** – działa jak kil żaglówki i nie pozwala rybie przewracać się na bok |
| **nieparzyste** | **odbytowa** | na spodzie ciała, między odbytem a płetwą ogonową | dodatkowy **stabilizator** utrzymujący pionową pozycję ciała przy szybkim płynięciu |

```callout
kind: zapamietaj
title: 'Prosta zasada zapamiętania płetw'
text: '**Parzyste (piersiowe i brzuszne)** to stery, hamulce i równowaga. **Nieparzyste** dzielą pracę: **ogonowa** to silnik dający główny napęd, a **grzbietowa i odbytowa** to stabilizatory chroniące przed kołysaniem i przechylaniem się na bok.'
```

## Tarło, wielkie wędrówki i rozwój ryb

Ryby kostnoszkieletowe są **rozdzielnopłciowe** – w obrębie gatunku występują samice i samce. Okres godowy ryb nazywamy **tarłem**, a miejsce składania jaj – tarliskiem.

Dla wielu ryb tarło wiąże się z jednymi z najbardziej niesamowitych podróży w całym świecie zwierząt!

- **Łosoś atlantycki** dorasta w słonym morzu, gdzie ma pod dostatkiem pokarmu. Gdy jednak przychodzi pora tarła, płynie setki kilometrów pod prąd rzek – pokonując nawet niewielkie wodospady – aż do czystych, chłodnych i świetnie natlenionych bystrych rzek i strumieni o żwirowym dnie, w których sam się wykluł. Drogę do rodzinnej rzeki rozpoznaje między innymi po jej charakterystycznym zapachu!
- **Węgorz europejski** robi dokładnie odwrotnie: większość życia spędza w słodkich europejskich rzekach i jeziorach, a przed tarłem spływa do morza i pokonuje kilka tysięcy kilometrów przez cały Ocean Atlantycki aż do ciepłego **Morza Sargassowego** u wybrzeży Ameryki!

### Jak przebiega rozmnażanie i rozwój?

U niemal wszystkich ryb kostnoszkieletowych zachodzi **zapłodnienie zewnętrzne** w wodzie. Samica składa w wodzie jaja zwane **ikrą** (otoczone cienką, miękką osłonką bez twardej skorupki), a płynący obok samiec natychmiast polewa je białawym płynem z milionami plemników zwanym **mleczem**. Komórki rozrodcze łączą się w toni wodnej, poza ciałem samicy.

```scene
model: biologia/ryba-rozwoj
title: 'Od ikry do dorosłej ryby'
caption: 'Cztery etapy rozwoju ryby kostnoszkieletowej. Rysunki nie są w jednej skali – przy każdym podano przybliżoną wielkość (dla okonia). Suwak zmienia zapas w woreczku żółtkowym larwy.'
height: 500
start: steps
markers: false
controls:
  - { id: zoltko, label: Zapas w woreczku żółtkowym, type: slider, min: 0, max: 100, step: 10, value: 100, unit: "%" }
steps:
  - title: 'Ikra'
    text: 'Zapłodnione jajo otacza cienka, miękka osłonka. W środku rozwija się zarodek, owinięty wokół kuli **żółtka** – zapasu pokarmu. Tlen przenika do niego wprost z wody.'
    focus: ikra
    state: { zoltko: 100 }
  - title: 'Larwa z woreczkiem żółtkowym'
    text: 'Po wykluciu rybka jest prawie przezroczysta i nie ma jeszcze łusek ani osobnych płetw. Pod brzuchem nosi **woreczek żółtkowy** – resztę zapasu z jaja.'
    focus: larwa
    state: { zoltko: 100 }
  - title: 'Zapas maleje'
    text: 'Larwa rośnie, a składniki odżywcze czerpie z woreczka, więc woreczek jest coraz mniejszy. Przesuń suwak i zobacz, jak się kurczy.'
    focus: woreczek-zoltkowy
    state: { zoltko: 40 }
  - title: 'Woreczek wchłonięty'
    text: 'Zapas się skończył. Od tej chwili młoda ryba musi zdobywać pokarm z wody, na przykład drobny plankton.'
    focus: larwa
    state: { zoltko: 0 }
  - title: 'Narybek'
    text: 'Młoda ryba ma już ukształtowane płetwy i łuski. Wygląda jak miniatura dorosłej. Zmiany były stopniowe – bez tak gruntownej przebudowy ciała, jaką poznasz u płazów.'
    focus: narybek
    state: { zoltko: 0 }
  - title: 'Dorosła ryba'
    text: 'Po kilku miesiącach albo latach – zależnie od gatunku – ryba dojrzewa i może przystąpić do tarła. Cykl zaczyna się od nowa.'
    focus: dorosla-ryba
    state: { zoltko: 0 }
  - title: 'Twoja kolej'
    text: 'Porównaj larwę i narybek. Co zniknęło, a co się pojawiło? Ustaw suwak tak, żeby w woreczku została połowa zapasu.'
    state: { zoltko: 100 }
parts:
  - id: ikra
    name: Zapłodnione jajo (ikra)
    text: 'Jajo w miękkiej osłonce, bez twardej skorupki. Zarodek korzysta z żółtka, a tlen pobiera z otaczającej wody.'
  - id: larwa
    name: Larwa (wylęg)
    text: 'Prawie przezroczysta rybka tuż po wykluciu. Zamiast osobnych płetw ma jeden fałd skóry wokół ciała.'
  - id: woreczek-zoltkowy
    name: Woreczek żółtkowy
    text: 'Zapas pokarmu pod brzuchem larwy. Wystarcza do czasu, aż larwa podrośnie i zacznie zdobywać pokarm.'
  - id: narybek
    name: Narybek
    text: 'Młoda ryba po wchłonięciu woreczka żółtkowego. Ma płetwy i łuski, zdobywa pokarm bez pomocy zapasu z jaja.'
  - id: dorosla-ryba
    name: Dorosła ryba
    text: 'Osobnik dojrzały – może przystąpić do tarła.'
```

Rozwój większości ryb kostnoszkieletowych przebiega w czterech wyraźnych etapach – ze stadium **larwy** (wylęgu), lecz bez tak gruntownej przebudowy ciała jak przeobrażenie u płazów:

1. **Zapłodnione jajo (ikra)** – wewnątrz miękkiej osłonki rozwija się zarodek, pobierając tlen wprost z otaczającej wody.
2. **Larwa (wylęg) z woreczkiem żółtkowym** – tuż po wykluciu maleńka rybka jest niemal przezroczysta i ma pod brzuchem wyraźny **woreczek żółtkowy**. To jej „prowiant na start” – czerpie z niego składniki odżywcze, dopóki nie podrośnie i nie zacznie pobierać drobnego pokarmu z wody (np. planktonu).
3. **Narybek** – gdy woreczek żółtkowy się wchłonie, młoda ryba ma już ukształtowane płetwy, łuski i zaczyna samodzielnie zdobywać pokarm. Wygląda już jak miniatura dorosłej ryby.
4. **Dorosła ryba** – po kilku miesiącach lub latach (zależnie od gatunku) osiąga dojrzałość i sama może przystąpić do tarła.

### Dlaczego większość ryb składa aż tysiące jaj?

Karp potrafi złożyć podczas jednego tarła kilkaset tysięcy ziaren ikry, a morski dorsz – nawet kilka milionów! Po co aż tyle?

Odpowiedź kryje się w prostym rachunku przetrwania. Większość ryb **nie opiekuje się potomstwem** – po złożeniu ikry rodzice po prostu odpływają. Prądy wodne znoszą jaja w muł, gdzie brakuje tlenu, a ogromną część ikry i bezbronnych larw zjadają inne ryby, raki, larwy ważek i ptaki wodne. Śmiertelność na wczesnych etapach życia jest olbrzymia! Gdyby samica złożyła tylko kilka jaj, niemal na pewno żadne nie dożyłoby dorosłości. Tysiące lub miliony jaj dają szansę, że chociaż kilka młodych przetrwa i przedłuży gatunek.

```callout
kind: ciekawostka
title: 'Troskliwy tata z polskich wód – ciernik'
text: 'Nie wszystkie ryby zostawiają ikrę bez opieki! Żyjący w polskich rzekach i przy brzegu Bałtyku mały **ciernik** to wzorowy ojciec. Wiosną samiec przybiera godowe barwy (czerwony brzuszek i błękitne oczy), skleja z fragmentów roślin podwodne gniazdo w kształcie tunelu i zaprasza do niego samicę. Po złożeniu ikry samiec pilnuje gniazda, odważnie przegania drapieżniki i nieustannie **wachluje ikrę płetwami piersiowymi**, aby dostarczać zarodkom świeżą, bogatą w tlen wodę. Dzięki takiej opiece samica ciernika składa zaledwie kilkadziesiąt do kilkuset jaj!'
```

## Znaczenie ryb w przyrodzie i dla człowieka

Ryby kostnoszkieletowe są niezwykle ważne zarówno dla równowagi ekosystemów wodnych, jak i dla codziennego życia ludzi.

### Rola w przyrodzie

Ryby stanowią kluczowe ogniwa wodnych łańcuchów pokarmowych i pełnią w nich różne funkcje:

- **ryby roślinożerne** (np. amur biały, wzdręga) – zjadają roślinność wodną i zapobiegają nadmiernemu zarastaniu stawów oraz jezior,
- **ryby planktonożerne** (np. śledź, sielawa, ukleja) – odżywiają się mikroskopijnym planktonem i przekazują energię dalej, w górę łańcucha pokarmowego,
- **ryby drapieżne** (np. szczupak, okoń, sandacz, sum) – regulują liczebność innych gatunków ryb, wyłapując najpierw osobniki słabsze i chore, dzięki czemu utrzymują zdrowie całej populacji.

Same ryby są podstawowym pokarmem wielu innych zwierząt: ptaków żyjących nad wodami (czapli, kormoranów, zimorodków, bielików) oraz ssaków (wydr, fok, delfinów, niedźwiedzi).

### Znaczenie dla człowieka

- **Cenne i zdrowe pożywienie:** mięso ryb dostarcza łatwo przyswajalnego, pełnowartościowego **białka**, **witaminy D** (niezbędnej dla mocnych kości i odporności) oraz zdrowych **kwasów tłuszczowych omega-3** (szczególnie dużo mają ich tłuste ryby morskie, takie jak śledź, makrela i łosoś – wspierają one pracę mózgu, oczu i serca).
- **Rybołówstwo i hodowla ryb:** połowy morskie i śródlądowe oraz gospodarstwa hodowlane (w Polsce słynne są stawy karpiowe oraz pstrągarnie w rejonach podgórskich) dają pracę wielu ludziom i zapewniają żywność milionom odbiorców.
- **Przetwórstwo i medycyna:** z wątroby dorsza i innych ryb dorszowatych produkuje się **tran** (olej bogaty w witaminy A i D), a z niejadalnych części ryb wytwarza się **mączkę rybną** – bogaty w białko dodatek do pasz w hodowli zwierząt.
- **Wędkarstwo i akwarystyka:** dla wielu osób obserwowanie ryb nad wodą lub prowadzenie domowego akwarium to świetny sposób na relaks i poznawanie przyrody.

```callout
kind: uwaga
title: 'Przełowienie – gdy w morzach zaczyna brakować ryb'
text: 'Nowoczesne statki rybackie używają ogromnych sieci i radarów, dzięki którym potrafią wyławiać całe ławice ryb. Gdy łowimy ryby szybciej, niż zdążą dorosnąć i się rozmnożyć, dochodzi do **przełowienia** – populacje gwałtownie maleją (tak stało się m.in. z dorszem w Morzu Bałtyckim). Aby temu zapobiec, wprowadza się **limity połowów**, **okresy ochronne** (zakaz połowu w czasie tarła) oraz **wymiary ochronne** (obowiązek wypuszczania młodych ryb, zanim przystąpią do pierwszego tarła).'
```

## Ćwiczenia utrwalające

```match
title: 'Połącz element budowy ryby z jego zadaniem w wodzie'
pairs:
  - { left: 'pęcherz pławny', right: 'reguluje gęstość ciała i pozwala zawisać na wybranej głębokości' }
  - { left: 'linia boczna', right: 'wyczuwa drgania wody, przeszkody i ruch innych zwierząt' }
  - { left: 'płetwa ogonowa', right: 'stanowi główny napęd podczas pływania' }
  - { left: 'płetwa grzbietowa', right: 'stabilizuje ciało i zapobiega przewracaniu się na bok' }
  - { left: 'pokrywy skrzelowe', right: 'osłaniają skrzela i przepychają przez nie wodę nawet w bezruchu' }
  - { left: 'śluz na łuskach', right: 'zmniejsza tarcie w wodzie i chroni przed pasożytami' }
```

```flashcards
title: 'Słowniczek pojęć o rybach'
cards:
  - { front: 'tarło', back: 'Okres godowy ryb, podczas którego samice składają ikrę, a samce polewają ją mleczem.' }
  - { front: 'ikra', back: 'Jaja ryb składane w wodzie, otoczone cienką, miękką osłonką bez twardej skorupki.' }
  - { front: 'mlecz', back: 'Płyn z plemnikami wydzielany przez samce ryb podczas tarła w celu zapłodnienia ikry w wodzie.' }
  - { front: 'narybek', back: 'Młoda ryba po wchłonięciu woreczka żółtkowego – ma już sprawne płetwy i łuski, samodzielnie zdobywa pokarm.' }
  - { front: 'pęcherz pławny', back: 'Wypełniony gazem narząd w jamie ciała ryby kostnoszkieletowej pozwalający regulować głębokość zanurzenia bez ciągłego machania płetwami.' }
  - { front: 'linia boczna', back: 'Narząd zmysłu biegnący wzdłuż boków ciała ryby, który odbiera drgania i zmiany ciśnienia wody.' }
  - { front: 'przełowienie', back: 'Zbyt intensywne połowy ryb, przez które ich liczebność spada szybciej, niż gatunek potrafi się odrodzić.' }
```

```reveal
title: 'Zagadka znad akwarium'
prompt: 'Kuba obserwuje w szkolnym akwarium dwa zjawiska: po pierwsze, złota rybka potrafi przez dłuższą chwilę wisieć nieruchomo dokładnie w połowie głębokości zbiornika, prawie nie ruszając ogonem; po drugie, nawet w bezruchu ciągle rytmicznie otwiera pysk, a chwilę później odchyla pokrywy skrzelowe. Wyjaśnij oba te zjawiska, podając nazwy odpowiednich narządów.'
hint: 'Przypomnij sobie, który narząd działa jak kamizelka wypornościowa oraz jak pokrywy skrzelowe wymuszają przepływ wody przez skrzela.'
answer: '1. Złota rybka zawisa bez wysiłku w połowie głębokości dzięki **pęcherzowi pławnemu** – wypełnionemu gazem narządowi, który pozwala jej dopasować gęstość ciała dokładnie do gęstości wody. 2. Rytmiczne ruchy pyska i **pokryw skrzelowych (wieczek)** działają jak pompka: zasysają świeżą wodę przez pysk i przepychają ją przez delikatne listki skrzelowe, dzięki czemu ryba może stale pobierać tlen rozpuszczony w wodzie nawet wtedy, gdy w ogóle nie płynie.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o ryby kostnoszkieletowe'
questions:
  - question: 'W powietrzu jest około 30 razy więcej tlenu niż w wodzie. Dlaczego więc ryba wyjęta na brzeg szybko się dusi?'
    options:
      - text: 'Tlen z powietrza jest chemicznie inny niż tlen w wodzie i zatruwa krew ryby.'
        feedback: 'To ten sam tlen! Problem nie dotyczy rodzaju gazu, lecz sposobu, w jaki zachowują się skrzela bez wody.'
      - text: 'Na powietrzu pęcherz pławny natychmiast pęka i blokuje dopływ powietrza do pyska.'
        feedback: 'Pęcherz pławny służy do regulacji głębokości zanurzenia, a nie do pobierania tlenu z powietrza.'
      - text: 'Bez podparcia wody delikatne listki skrzelowe natychmiast się sklejają, przez co gwałtownie spada powierzchnia wymiany gazowej, a skrzela wysychają.'
        correct: true
      - text: 'Ryba zamyka pokrywy skrzelowe, ponieważ na lądzie przestaje jej bić serce.'
        feedback: 'Serce ryby nadal bije – przeszkodą jest sklejenie się i wysychanie listków skrzelowych.'
    explanation: 'Listki skrzelowe są jak bardzo delikatne, mokre piórka: w wodzie rozkładają się szeroko, ale na powietrzu sklejają się w jedną mokrą bryłę i przestają sprawnie pobierać tlen.'
  - question: 'Który zestaw poprawnie przypisuje rolę płetwom ryby podczas pływania?'
    options:
      - text: 'Płetwy piersiowe dają główny napęd, a płetwa ogonowa służy wyłącznie do hamowania.'
        feedback: 'Jest dokładnie odwrotnie – głównym napędem jest silny ogon z płetwą ogonową.'
      - text: 'Płetwa ogonowa jest głównym napędem, płetwy piersiowe i brzuszne odpowiadają za sterowanie i równowagę, a grzbietowa i odbytowa stabilizują ciało przed przechylaniem na bok.'
        correct: true
      - text: 'Wszystkie płetwy nieparzyste służą wyłącznie do obrony, a napęd zapewniają płetwy brzuszne.'
        feedback: 'Płetwa ogonowa (nieparzysta) to główny silnik ryby, a grzbietowa i odbytowa działają jak stabilizatory.'
      - text: 'Płetwa grzbietowa wyczuwa drgania wody, a płetwy piersiowe pompują wodę przez skrzela.'
        feedback: 'Drgania wody wyczuwa linia boczna, a wodę przez skrzela pompują pysk i pokrywy skrzelowe.'
    explanation: 'Płetwy parzyste (piersiowe i brzuszne) pełnią funkcję sterów i hamulców, płetwa ogonowa daje główny napęd, a grzbietowa i odbytowa zapobiegają przewracaniu się ryby na bok.'
  - question: 'Ławica małych ryb płynie w bardzo mętnej wodzie jeziora i nagle cała jednocześnie zawraca, zanim zza roślin zdąży wyłonić się szczupak. Który narząd przede wszystkim ostrzegł ryby o ruchu drapieżnika?'
    options:
      - text: 'Pęcherz pławny.'
        feedback: 'Pęcherz pławny reguluje głębokość zanurzenia, nie wykrywa ruchu innych zwierząt w pobliżu.'
      - text: 'Pokrywy skrzelowe.'
        feedback: 'Pokrywy skrzelowe osłaniają skrzela i przepychają przez nie wodę.'
      - text: 'Woreczek żółtkowy.'
        feedback: 'Woreczek żółtkowy to zapas pokarmu wyłącznie u świeżo wyklutych larw ryb.'
      - text: 'Linia boczna.'
        correct: true
    explanation: 'Linia boczna to rząd receptorów wzdłuż boków ciała ryby, które rejestrują drgania i fale ciśnienia w wodzie – działa jak podwodny radar nawet w całkowitych ciemnościach.'
  - question: 'Dlaczego samica dorsza albo karpia składa podczas tarła setki tysięcy, a nawet miliony ziaren ikry, podczas gdy u ciernika w gnieździe znajduje się ich zaledwie kilkadziesiąt lub kilkaset?'
    options:
      - text: 'Karp i dorsz nie opiekują się potomstwem, więc większość ikry i larw ginie; samiec ciernika buduje gniazdo, strzeże ikry i wachluje ją, przez co przeżywa znacznie większa część młodych.'
        correct: true
      - text: 'U karpia i dorsza zachodzi zapłodnienie wewnętrzne, a u ciernika zewnętrzne.'
        feedback: 'Wszystkie te trzy gatunki ryb kostnoszkieletowych rozmnażają się przez zapłodnienie zewnętrzne w wodzie.'
      - text: 'Jaja karpia mają twardą wapienną skorupkę, więc zajmują bardzo mało miejsca.'
        feedback: 'Ikra ryb nie ma twardej skorupki – jest otoczona miękką, cienką osłonką.'
      - text: 'Ciernik jest zwierzęciem stałocieplnym i ogrzewa swoje jaja własnym ciałem.'
        feedback: 'Wszystkie ryby są zmiennocieplne – samiec ciernika wachluje ikrę po to, by dostarczać jej świeżą wodę z tlenem, a nie ciepło.'
    explanation: 'Liczba składanych jaj ściśle wiąże się z opieką nad potomstwem: brak opieki oznacza ogromną śmiertelność, którą trzeba nadrobić wielką liczbą jaj.'
  - question: 'Które dwa zdania o znaczeniu ryb w przyrodzie i dla człowieka są **prawdziwe**?'
    multiple: true
    options:
      - text: 'Wszystkie ryby żyjące w jeziorach są wyłącznie roślinożerne.'
        feedback: 'W jeziorach żyją ryby roślinożerne (np. wzdręga), planktonożerne (np. ukleja) i drapieżne (np. szczupak, okoń).'
      - text: 'Ryby są cennym źródłem pełnowartościowego białka, witaminy D oraz zdrowych kwasów tłuszczowych omega-3.'
        correct: true
      - text: 'Okresy ochronne i wymiary ochronne wprowadza się po to, aby zwiększyć przełowienie w morzach.'
        feedback: 'Jest dokładnie odwrotnie – te przepisy chronią ryby przed przełowieniem, dając im szansę na dorośnięcie i odbycie tarła.'
      - text: 'Ryby drapieżne, takie jak szczupak i okoń, regulują liczebność innych ryb w zbiornikach wodnych i są ważnym ogniwem łańcuchów pokarmowych.'
        correct: true
    explanation: 'Ryby pełnią różne role w wodnych łańcuchach pokarmowych (roślinożercy, planktonożercy, drapieżniki), a dla człowieka są zdrowym źródłem białka, witaminy D i kwasów omega-3.'
```

## Podsumowanie

- **Ryby kostnoszkieletowe** to zmiennocieplne kręgowce o szkielecie z kości, doskonale przystosowane do gęstego środowiska wodnego dzięki **opływowemu kształtowi ciała**, skórze z **łuskami i śluzem**, **pęcherzowi pławnemu** (regulacja głębokości) oraz **linii bocznej** (wyczuwanie drgań wody).
- Ryby oddychają **skrzelami** osłoniętymi **pokrywami skrzelowymi** (wieczkami), które przepychają wodę przez delikatne listki skrzelowe; na powietrzu listki te sklejają się i wysychają, dlatego ryba szybko się dusi.
- **Płetwy nieparzyste** zapewniają główny napęd (**ogonowa**) i stabilizację (**grzbietowa i odbytowa**), a **płetwy parzyste** (**piersiowe i brzuszne**) służą do sterowania, hamowania i utrzymywania równowagi.
- Ryby są rozdzielnopłciowe; w okresie **tarła** zachodzi zazwyczaj **zapłodnienie zewnętrzne** w wodzie (samica składa **ikrę**, samiec polewa ją **mleczem**), a rozwój przebiega przez stadium **larwy z woreczkiem żółtkowym** i **narybek** aż do dorosłej ryby.
- Ryby są kluczowym ogniwem wodnych łańcuchów pokarmowych oraz cennym źródłem białka, witaminy D i kwasów omega-3 dla człowieka; przed **przełowieniem** chronią je limity, okresy i wymiary ochronne.
