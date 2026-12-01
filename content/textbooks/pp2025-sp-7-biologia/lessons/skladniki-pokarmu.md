---
title: "Co jest w jedzeniu? Składniki pokarmu"
requirements: ["III.3.3", "III.3.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jaką rolę pełnią węglowodany, białka, tłuszcze i woda w organizmie człowieka,'
  - 'omówisz znaczenie błonnika dla pracy układu pokarmowego,'
  - 'wskażesz rolę sodu, wapnia, magnezu i żelaza oraz witamin A, D, B12, C i kwasu foliowego,'
  - 'odczytasz i porównasz zawartość cukru oraz składników mineralnych na etykietach różnych napojów.'
keywords: [składniki pokarmowe, węglowodany, błonnik, białka, aminokwasy, tłuszcze, woda, składniki mineralne, witaminy, etykieta napoju, cukry proste]
---

## Co widzi człowiek, a co widzi komórka?

Na talerzu leży kanapka z pełnoziarnistego chleba z twarożkiem, jajkiem i plastrem czerwonej papryki, a obok stoi szklanka wody. Kiedy na to patrzysz, widzisz śniadanie. Twoje komórki nie znają jednak słowa „kanapka”. Dla nich ten posiłek to zestaw **składników pokarmowych** – substancji chemicznych, z których organizm czerpie energię, buduje nowe tkanki i reguluje wszystkie procesy życiowe.

Można to porównać do budowy i utrzymania domu. Żeby dom powstał i sprawnie działał, potrzebne są trzy rzeczy: cegły na ściany, prąd do zasilania sprzętów oraz ktoś, kto pilnuje porządku i naprawia drobne usterki. Dokładnie trzy takie role pełnią składniki w Twoim jedzeniu.

```scene
model: biologia/talerz-skladnikow
title: Śniadanie okiem komórki
caption: 'Kliknij produkt, a jego składniki przylecą na listę. Ikony przy składnikach to role: cegła – budulcowa, błyskawica – energetyczna, pokrętło – regulacyjna. W trybie „Odkrywaj” kliknij składnik albo rolę i zobacz drogę odwrotną.'
height: 480
start: steps
params: { widok: sniadanie, wybor: wszystko }
controls:
  - id: wybor
    label: Produkt
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: całe śniadanie }
      - { value: chleb, label: chleb }
      - { value: twarozek, label: twarożek }
      - { value: jajko, label: jajko }
      - { value: papryka, label: papryka }
      - { value: szklanka, label: woda }
steps:
  - title: Kanapka okiem komórki
    text: 'To śniadanie z lekcji rozłożone na **składniki pokarmowe**. Komórki nie znają słowa „kanapka” – dostają białka, węglowodany, tłuszcze, witaminy, składniki mineralne, błonnik i wodę.'
    state: { wybor: wszystko }
  - title: Chleb pełnoziarnisty
    text: 'Dostarcza **węglowodanów złożonych** (skrobi), **błonnika**, magnezu i kwasu foliowego.'
    state: { wybor: chleb }
  - title: Twarożek
    text: 'Przede wszystkim **białka** – materiał do budowy i naprawy ciała – a do tego wapń i witamina B12.'
    state: { wybor: twarozek }
  - title: Jajko
    text: 'Białka, tłuszcz w żółtku, witaminy A, D i B12 oraz żelazo.'
    state: { wybor: jajko }
  - title: Papryka i woda
    text: 'Papryka to **witamina C**, błonnik i woda. Kliknij też szklankę: woda nie daje energii, ale bez niej organizm wytrzyma tylko kilka dni.'
    state: { wybor: papryka }
  - title: Rola energetyczna – „prąd”
    text: 'Paliwa do ruchu, myślenia i utrzymania temperatury ciała dostarczają **węglowodany** i **tłuszcze**.'
    state: { wybor: energetyczna }
  - title: Rola budulcowa – „cegły”
    text: 'Materiał do wzrostu i naprawy to głównie **białka**, częściowo tłuszcze i składniki mineralne.'
    state: { wybor: budulcowa }
  - title: Rola regulacyjna – „ktoś, kto pilnuje porządku”
    text: 'Procesami życiowymi sterują **witaminy**, **składniki mineralne**, **woda** i część białek. **Błonnik** nie ma żadnej z trzech ról – dba o pracę jelit.'
    state: { wybor: regulacyjna }
parts:
  - id: bialka
    name: Białka
    text: 'Zbudowane z **aminokwasów**. Główny materiał budulcowy: mięśnie, skóra, włosy, a także enzymy i przeciwciała.'
  - id: weglowodany
    name: Węglowodany
    text: 'Podstawowe źródło energii. **Złożone** (skrobia) uwalniają ją powoli, **proste** (np. glukoza) i dwucukry (np. sacharoza) – szybko.'
  - id: tluszcze
    name: Tłuszcze
    text: 'Najbardziej skoncentrowany zapas energii. Budują błony komórkowe i pomagają wchłaniać witaminy A, D, E i K.'
  - id: witaminy
    name: Witaminy
    text: 'Potrzebne w małych dawkach. Nie dają energii, ale bez nich komórki nie pracują sprawnie – np. A (wzrok), D (kości), C (odporność).'
  - id: mineralne
    name: Składniki mineralne
    text: 'Np. wapń (kości i zęby), żelazo (transport tlenu), magnez (nerwy i mięśnie), sód (gospodarka wodna).'
  - id: blonnik
    name: Błonnik
    text: 'Człowiek go nie trawi, więc nie daje energii. Usprawnia pracę jelit, daje sytość i karmi pożyteczne bakterie jelitowe.'
  - id: woda
    name: Woda
    text: 'Ok. 60–70% masy ciała. Środowisko reakcji w komórkach, transport we krwi i chłodzenie przez pot.'
  - id: budulcowa
    name: Rola budulcowa
    text: 'Materiał do wzrostu, powstawania nowych komórek i naprawy uszkodzeń – głównie białka.'
  - id: energetyczna
    name: Rola energetyczna
    text: 'Paliwo do ruchu, myślenia i utrzymania temperatury ciała – węglowodany i tłuszcze.'
  - id: regulacyjna
    name: Rola regulacyjna
    text: 'Sterowanie tempem procesów życiowych i ochrona przed chorobami – witaminy, składniki mineralne, woda i część białek.'
```

```callout
kind: zapamietaj
title: Trzy główne role składników pokarmowych
text: '**Budulcowa** – dostarczają materiału do wzrostu, powstawania nowych komórek i naprawy uszkodzeń (głównie białka, częściowo tłuszcze i składniki mineralne). **Energetyczna** – dostarczają paliwa do ruchu, myślenia i utrzymania temperatury ciała (węglowodany i tłuszcze). **Regulacyjna** – sterują tempem procesów życiowych i chronią organizm przed chorobami (witaminy, składniki mineralne, woda oraz część białek).'
```

## Paliwo, cegiełki i środowisko życia

W każdym codziennym posiłku powtarzają się cztery wielkie grupy składników: **węglowodany**, **białka**, **tłuszcze** i **woda**. Każda z nich działa zupełnie inaczej.

**Węglowodany** to podstawowe źródło energii dla mózgu i pracujących mięśni. Dzielimy je na dwie ważne grupy:
- **Węglowodany proste** (np. glukoza i fruktoza w owocach) oraz **dwucukry** (np. sacharoza, czyli zwykły cukier w słodyczach i słodzonych napojach) są słodkie i bardzo szybko trafiają do krwi. Dają szybki przypływ energii, ale po chwili jej poziom równie gwałtownie spada – szybko pojawia się głód i zmęczenie.
- **Węglowodany złożone** (np. skrobia w kaszach, pełnoziarnistym pieczywie, makaronie, ryżu i ziemniakach) uwalniają energię powoli i równomiernie. Dzięki nim starcza sił na wiele godzin lekcji i treningu.

Wyjątkowym węglowodanem złożonym pochodzenia roślinnego jest **błonnik pokarmowy** (obecny w warzywach, owocach, otrębach, płatkach owsianych i nasionach roślin strączkowych). Człowiek nie potrafi go strawić, więc błonnik nie daje energii – a mimo to jest bezcenny. Działa jak delikatna „szczotka” dla jelit: pęcznieje w wodzie, przyspiesza przesuwanie resztek pokarmu, zapobiega zaparciom, daje na dłużej uczucie sytości i stanowi ulubioną pożywkę dla pożytecznych bakterii jelitowych.

**Białka** to główny materiał **budulcowy** organizmu. Składają się z drobnych cegiełek zwanych **aminokwasami**. Z białek powstają mięśnie, skóra, włosy, paznokcie, a także **enzymy** (przyspieszające reakcje chemiczne) oraz przeciwciała zwalczające drobnoustroje. W okresie szybkiego wzrostu w siódmej klasie zapotrzebowanie na białko jest szczególnie wysokie. Znajdziesz je w jajach, rybach, mięsie, twarogu i jogurtach, ale też w roślinach strączkowych (soczewicy, fasoli, ciecierzycy), tofu i orzechach.

**Tłuszcze** to najbardziej skoncentrowany **zapas energii** – jeden gram tłuszczu dostarcza ponad dwa razy więcej energii niż gram węglowodanów. Pełnią też inne ważne funkcje: budują **błony komórkowe**, tworzą warstwę ochronną wokół narządów wewnętrznych (np. nerek), chronią ciało przed utratą ciepła i umożliwiają wchłanianie witamin rozpuszczalnych w tłuszczach (A, D, E i K). Najzdrowsze są tłuszcze roślinne (oliwa, olej rzepakowy, orzechy, awokado) oraz tłuszcz z ryb morskich.

**Woda** nie dostarcza energii, a jednak bez niej organizm wytrzyma tylko kilka dni. Stanowi około $60\text{–}70\%$ masy ciała człowieka. Jest środowiskiem wszystkich reakcji chemicznych w komórkach, przenosi składniki odżywcze we krwi, pomaga usuwać zbędne produkty przemiany materii i reguluje **temperaturę** ciała dzięki parowaniu potu.

| Składnik | Główna rola | Przykłady źródeł | Warto wiedzieć |
|---|---|---|---|
| Węglowodany proste i dwucukry | szybka energia | owoce, miód, słodycze | nadmiar słodyczy sprzyja próchnicy i otyłości |
| Węglowodany złożone | długotrwała energia | kasze, pieczywo razowe, ziemniaki | uwalniają energię stopniowo |
| Błonnik | sprawna praca jelit | warzywa, owoce, płatki owsiane, strączki | nie ulega trawieniu, karmi bakterie jelitowe |
| Białka | budulec i naprawa tkanek | jaja, ryby, nabiał, fasola, soczewica | zbudowane z aminokwasów |
| Tłuszcze | zapas energii, ochrona, wchłanianie witamin | oliwa, orzechy, pestki, ryby, masło | potrzebne do przyswojenia witamin A, D, E, K |
| Woda | środowisko reakcji, transport, chłodzenie | czysta woda, zupy, soczyste warzywa i owoce | nastolatek potrzebuje ok. 1,5–2 l płynów dziennie |

```callout
kind: ciekawostka
title: Dlaczego do surówki z marchewki warto dodać kroplę oliwy?
text: 'Marchewka zawiera barwnik, z którego organizm wytwarza witaminę A. Ta witamina rozpuszcza się w tłuszczach, a nie w wodzie. Niewielki dodatek oliwy, oleju albo garści pestek dyni sprawia, że organizm wchłonie jej wielokrotnie więcej.'
```

## Składniki mineralne i witaminy – małe dawki, wielkie znaczenie

Oprócz dużych ilości węglowodanów, białek i tłuszczów organizm potrzebuje znacznie mniejszych, lecz absolutnie niezbędnych porcji **składników mineralnych** i **witamin**. One same nie dają energii, ale bez nich komórki nie potrafią tej energii uwolnić ani sprawnie pracować.

Przyjrzyjmy się czterem kluczowym składnikom mineralnym:

```steps
title: Cztery składniki mineralne, bez których ciało nie działa
steps:
  - icon: 🦴
    title: Wapń (Ca)
    text: 'Główny budulec kości i zębów. Jest też potrzebny do skurczu mięśni i krzepnięcia krwi. Jego niedobór w młodości osłabia szkielet. Źródła: mleko, jogurt, kefir, sery, wzbogacane napoje roślinne, brokuły, migdały, sardynki.'
  - icon: 🩸
    title: Żelazo (Fe)
    text: 'Składnik hemoglobiny – białka w krwinkach czerwonych, które transportuje tlen z płuc do komórek. Niedobór powoduje niedokrwistość (anemię): bladość, ciągłe zmęczenie i kłopoty z koncentracją. Źródła: mięso, wątróbka, żółtko jaja, soczewica, fasola, natka pietruszki, pestki dyni.'
  - icon: ⚡
    title: Magnez (Mg)
    text: 'Wspiera pracę układu nerwowego i prawidłowe skurcze mięśni (w tym serca). Przy jego niedoborze pojawiają się bolesne skurcze łydek, drganie powieki i rozdrażnienie. Źródła: kasza gryczana, kakao, orzechy, pestki dyni, pełnoziarniste pieczywo, szpinak.'
  - icon: 🧂
    title: Sód (Na)
    text: 'Reguluje gospodarkę wodną organizmu i umożliwia przewodzenie impulsów nerwowych. Jest potrzebny, ale uwaga – w przeciwieństwie do innych minerałów najczęściej jemy go ZA DUŻO (w soli kuchennej, chipsach, wędlinach i fast foodach), co podnosi ciśnienie krwi.'
done: Rozumiem rolę minerałów
```

Równie istotne są **witaminy**. Sprawdź pięć witamin, o których szczególnie warto pamiętać – kliknij każdą fiszkę, żeby poznać jej zadanie, źródła i skutki niedoboru.

```flashcards
title: Pięć kluczowych witamin – kliknij, aby odwrócić
cards:
  - { front: 'Witamina A', back: 'Odpowiada za dobre widzenie (zwłaszcza o zmierzchu) oraz zdrową skórę. Niedobór wywołuje tzw. kurzą ślepotę i suchość skóry. Źródła: marchew, dynia, szpinak, jajka, masło.' }
  - { front: 'Witamina D', back: 'Umożliwia wchłanianie wapnia i prawidłową budowę kości oraz wspiera odporność. Niedobór u dzieci i młodzieży grozi krzywicą i osłabieniem kości. Powstaje w skórze pod wpływem słońca; w jedzeniu jest m.in. w tłustych rybach i żółtkach jaj.' }
  - { front: 'Witamina C', back: 'Wspiera odporność, uszczelnia naczynia krwionośne, przyspiesza gojenie ran i poprawia wchłanianie żelaza z roślin. Poważny niedobór powoduje szkorbut (krwawienie dziąseł). Źródła: papryka, natka pietruszki, czarna porzeczka, kiwi, cytrusy, kiszona kapusta.' }
  - { front: 'Witamina B12', back: 'Niezbędna do powstawania krwinek czerwonych i prawidłowej pracy układu nerwowego. Niedobór prowadzi do niedokrwistości, osłabienia i zaburzeń pamięci. Występuje naturalnie w produktach pochodzenia zwierzęcego (mięso, ryby, jaja, nabiał).' }
  - { front: 'Kwas foliowy (witamina B9)', back: 'Potrzebny do prawidłowych podziałów komórek, wzrostu i wytwarzania krwinek czerwonych; szczególnie ważny w okresie intensywnego rozwoju. Niedobór powoduje niedokrwistość. Źródła: zielone warzywa liściaste (szpinak, sałata, brokuły), fasola, pełne ziarna.' }
```

```callout
kind: uwaga
title: Dwie witaminy, których łatwo mieć za mało
text: 'W Polsce od października do kwietnia słońce świeci pod zbyt małym kątem, by skóra mogła wytworzyć wystarczającą ilość **witaminy D** – dlatego w tym okresie lekarze zalecają jej suplementację. Z kolei **witamina B12** nie występuje w nieprzetworzonych roślinach, więc osoby na diecie wegańskiej muszą przyjmować ją w postaci suplementów lub produktów wzbogacanych.'
```

```match
title: Połącz składnik z jego zadaniem w organizmie
pairs:
  - { left: 'żelazo', right: 'transport tlenu w krwinkach czerwonych' }
  - { left: 'wapń i witamina D', right: 'mocne kości i zęby' }
  - { left: 'witamina A', right: 'dobre widzenie o zmierzchu' }
  - { left: 'błonnik', right: 'sprawna praca jelit i pożywka dla bakterii' }
  - { left: 'witamina C', right: 'gojenie ran i lepsze wchłanianie żelaza' }
  - { left: 'kwas foliowy', right: 'prawidłowe podziały komórek i powstawanie krwi' }
```

## Co naprawdę pijesz? Czytamy etykiety napojów

Wiele osób dba o to, co ma na talerzu, ale zupełnie nie zwraca uwagi na zawartość butelki. Tymczasem słodki napój potrafi dostarczyć w kilka minut tyle cukru, ile kilka batoników!

Kiedy bierzesz w sklepie napój do ręki, spójrz na tabelę wartości odżywczych na odwrocie. Są tam dwie pułapki:
1. Zawartość cukru podaje się zwykle **na $100\ \text{ml}$**, a typowa mała butelka ma **$500\ \text{ml}$** (pół litra) – więc liczbę z etykiety trzeba pomnożyć przez $5$.
2. Jedna płaska łyżeczka cukru waży około **$5\ \text{g}$**. Podzielenie ilości cukru w całej butelce przez $5$ od razu pokazuje, ile łyżeczek cukru wypijasz!

Porównaj cztery popularne napoje w butelce o pojemności $0{,}5\ \text{l}$ ($500\ \text{ml}$):

| Rodzaj napoju ($500\ \text{ml}$) | Cukier w $100\ \text{ml}$ | Cukier w całej butelce | Liczba łyżeczek cukru | Składniki mineralne (wapń, magnez, sód) |
|---|---|---|---|---|
| Woda mineralna średniozmineralizowana | $0\ \text{g}$ | $0\ \text{g}$ | $0$ | dużo ($500\text{–}1500\ \text{mg/l}$), stały, opisany skład |
| Woda źródlana | $0\ \text{g}$ | $0\ \text{g}$ | $0$ | niewiele (zwykle poniżej $500\ \text{mg/l}$) |
| Napój owocowy (np. jabłkowo-miętowy, nie 100% sok) | ok. $8\ \text{g}$ | ok. $40\ \text{g}$ | ok. $8$ | śladowe ilości, często dodany cukier lub syrop glukozowo-fruktozowy |
| Słodzony napój gazowany (typu cola) | ok. $11\ \text{g}$ | ok. $55\ \text{g}$ | ok. $11$ | brak korzystnych minerałów; często kwasy niszczące szkliwo i kofeina |

```callout
kind: wskazowka
title: Woda mineralna czy źródlana – jaka jest różnica?
text: 'Obie wody są czyste, pochodzą ze źródeł podziemnych i nie mają cukru. **Woda źródlana** ma mało składników mineralnych – świetnie nadaje się do codziennego picia i gotowania. **Woda mineralna** (średnio- lub wysokozmineralizowana) zawiera stałą, znacznie większą ilość cennych jonów, np. **wapnia** i **magnezu**, co pomaga uzupełniać je po wysiłku fizycznym. Wybierając wodę mineralną, warto sprawdzić zawartość **sodu** – na co dzień lepsze są wody niskosodowe.'
```

Częste picie słodzonych napojów gazowanych i dosładzanych napojów owocowych zamiast wody niesie wyraźne skutki zdrowotne. Dostarczają one ogromnej dawki cukru bez błonnika i bez poczucia sytości, co prowadzi do **nadwagi i otyłości**, zwiększa ryzyko **próchnicy zębów** (zwłaszcza w połączeniu z kwasami z napojów gazowanych) oraz powoduje nagłe skoki energii, po których szybko przychodzi senność na lekcjach.

```numberline
title: Ile to łyżeczek cukru?
task: 'Na etykiecie półlitrowej (500 ml) butelki napoju gazowanego widnieje zapis: „węglowodany, w tym cukry: 11 g w 100 ml”. Oblicz, ile płaskich łyżeczek cukru (po 5 g) kryje się w całej butelce, i zaznacz wynik na osi.'
min: 0
max: 15
subdivisions: 1
target: 11
tolerance: 0.3
```

```reveal
title: Zadanie detektywistyczne – sprawdź etykietę i nawyk
prompt: 'Kuba codziennie po szkole wypija puszkę ($330\ \text{ml}$) słodkiego napoju owocowego, na którym napisano: „cukry: $10\ \text{g}$ w $100\ \text{ml}$”. Oblicz, ile gramów cukru (i w przybliżeniu ile łyżeczek po $5\ \text{g}$) wypija z jednej puszki, a ile przez cały pięciodniowy tydzień szkolny. Jaki błąd żywieniowy popełnia i czym grozi taki nawyk?'
hint: 'Najpierw oblicz ilość cukru w $330\ \text{ml}$: skoro w $100\ \text{ml}$ jest $10\ \text{g}$, to w $330\ \text{ml}$ jest $3{,}3 \cdot 10\ \text{g}$. Potem podziel wynik przez $5\ \text{g}$, żeby zamienić gramy na łyżeczki.'
answer: 'W jednej puszce ($330\ \text{ml}$) znajduje się $3{,}3 \cdot 10\ \text{g} = 33\ \text{g}$ cukru, czyli około **$6{,}6$ łyżeczki cukru**. W ciągu 5 dni szkolnych daje to już $5 \cdot 33\ \text{g} = 165\ \text{g}$ cukru, czyli **33 łyżeczki** z samych popołudniowych puszek! Błąd polega na zastępowaniu wody dosładzanym napojem owocowym. Taki nawyk sprzyja próchnicy zębów, nadwadze, wahaniom poziomu energii i nie dostarcza organizmowi cennych składników mineralnych. Lepszym wyborem jest woda mineralna lub źródlana oraz zjedzenie całego świeżego owocu z błonnikiem.'
```

## Sprawdź się

```quiz
title: Pięć pytań o składniki pokarmu i etykiety
questions:
  - question: 'Dlaczego błonnik pokarmowy jest ważny dla zdrowia, skoro organizm człowieka go nie trawi?'
    options:
      - { text: 'Wspomaga przesuwanie treści pokarmowej w jelitach, daje sytość i karmi pożyteczne bakterie jelitowe.', correct: true }
      - { text: 'Jest głównym źródłem szybkiej energii dla mięśni.', feedback: 'Błonnik nie ulega trawieniu u człowieka, więc nie dostarcza energii – tę rolę pełnią skrobia i cukry proste.' }
      - { text: 'Zastępuje białka w budowie mięśni i kości.', feedback: 'Mięśnie budują białka z aminokwasów, a kości m.in. wapń.' }
  - question: 'Który składnik mineralny jest niezbędny do przenoszenia tlenu w krwinkach czerwonych, a jego niedobór prowadzi do anemii?'
    options:
      - { text: 'żelazo', correct: true }
      - { text: 'sód', feedback: 'Sód reguluje gospodarkę wodną i przewodzenie impulsów nerwowych, a w diecie częściej mamy jego nadmiar.' }
      - { text: 'wapń', feedback: 'Wapń buduje kości i zęby oraz uczestniczy w skurczu mięśni i krzepnięciu krwi.' }
      - { text: 'magnez', feedback: 'Magnez wspiera układ nerwowy i mięśnie, ale za wiązanie tlenu w hemoglobinie odpowiada żelazo.' }
  - question: 'Zaznacz wszystkie prawdziwe zdania o witaminach poznanych w tej lekcji.'
    multiple: true
    options:
      - { text: 'Witamina D pomaga wchłaniać wapń i budować mocne kości.', correct: true }
      - { text: 'Witamina A odpowiada za dobre widzenie o zmierzchu.', correct: true }
      - { text: 'Witamina B12 naturalnie występuje w produktach pochodzenia zwierzęcego.', correct: true }
      - { text: 'Witamina C rozpuszcza się wyłącznie w tłuszczach i powstaje w skórze na słońcu.', feedback: 'Na słońcu powstaje witamina D (rozpuszczalna w tłuszczach), natomiast witamina C rozpuszcza się w wodzie.' }
  - question: 'Na etykiecie butelki napoju o pojemności 500 ml podano zawartość cukru: 9 g w 100 ml. Ile łyżeczek cukru (po 5 g) zawiera cała butelka?'
    options:
      - { text: '9 łyżeczek', correct: true }
      - { text: '4,5 łyżeczki', feedback: 'Uwaga na przeliczenie! W 500 ml jest 5 razy 9 g, czyli 45 g cukru, a 45 g podzielone przez 5 g daje 9 łyżeczek.' }
      - { text: '1,8 łyżeczki', feedback: 'To liczba łyżeczek tylko w 100 ml, a nie w całej półlitrowej butelce.' }
  - question: 'Czym różni się woda mineralna średniozmineralizowana od słodzonego napoju gazowanego?'
    options:
      - { text: 'Nie zawiera cukru, a jednocześnie dostarcza organizmowi cennych minerałów, np. wapnia i magnezu.', correct: true }
      - { text: 'Dostarcza znacznie więcej energii potrzebnej mięśniom.', feedback: 'Woda nie dostarcza energii – i właśnie dzięki temu gasi pragnienie bez nadmiaru cukru.' }
      - { text: 'Zawiera dużo błonnika i witaminy C.', feedback: 'Błonnik i witaminę C znajdziemy w warzywach i owocach, nie w samej wodzie.' }
```

## Podsumowanie

- Składniki pokarmowe pełnią trzy główne role: **budulcową** (głównie białka), **energetyczną** (węglowodany i tłuszcze) oraz **regulacyjną** (witaminy, składniki mineralne i woda).
- **Węglowodany złożone** dają stabilną energię na długo, a nietrawiony przez człowieka **błonnik** usprawnia pracę jelit i odżywia bakterie jelitowe.
- **Tłuszcze** stanowią zapas energii, chronią narządy i pomagają wchłaniać witaminy A, D, E i K, a **woda** tworzy środowisko wszystkich procesów w komórkach.
- **Wapń** buduje kości, **żelazo** pozwala przenosić tlen, **magnez** wspiera nerwy i mięśnie, a **sód** reguluje gospodarkę wodną (łatwo jednak o jego nadmiar z soli).
- Brak witamin **A, D, B12, C** lub **kwasu foliowego** szybko odbija się na wzroku, kościach, odporności, krwi i układzie nerwowym.
- Czytając etykiety napojów, zawsze przeliczaj cukier z $100\ \text{ml}$ na całą butelkę – najlepszym napojem na co dzień pozostaje **woda**.
