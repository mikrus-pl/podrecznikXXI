---
title: 'Dobór sztuczny i tempo współczesnego wymierania gatunków'
requirements: ["VI.2", "VIII.2", "VIII.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest dobór sztuczny, i podasz jego przykłady wśród roślin i zwierząt,'
  - 'porównasz dobór naturalny z doborem sztucznym,'
  - 'wymienisz główne przyczyny współczesnego szybkiego tempa wymierania gatunków, w tym rolę zmiany klimatu,'
  - 'przewidzisz konsekwencje utraty różnorodności biologicznej dla ekosystemów i życia człowieka.'
keywords: [dobór sztuczny, selekcja hodowlana, dobór naturalny, wymieranie gatunków, różnorodność biologiczna, utrata siedlisk, zmiana klimatu, gatunki inwazyjne]
---

## Od jednego dzikiego chwasta do całego straganu warzyw

Wejdź w myślach do sklepu warzywnego i połóż obok siebie sześć warzyw: **kapustę białą, brokuł, kalafior, brukselkę, jarmuż i kalarepę**. Różnią się smakiem, kształtem i tym, którą ich część zjadamy. A teraz niespodzianka: **wszystkie sześć należy do jednego i tego samego gatunku** – kapusty warzywnej! Ich wspólnym przodkiem była niepozorna, dzika roślina rosnąca na nadmorskich klifach Europy.

Podobnie jest ze zwierzętami: maleńki chihuahua, puszysty husky i potężny dog niemiecki to wciąż jeden gatunek psa domowego, wywodzący się od udomowionych wilków.

Jak to możliwe, że w zaledwie kilka tysięcy lat człowiek potrafił stworzyć tak niezwykłą różnorodność ras i odmian – a jednocześnie dziś, w ciągu jednego stulecia, dzikie gatunki znikają z naszej planety setki razy szybciej niż w naturalnej historii Ziemi? Przyjrzyjmy się obu twarzom wpływu człowieka na ewolucję.

## Dobór sztuczny – gdy selekcję prowadzi człowiek

Na poprzedniej lekcji działał dobór naturalny: o tym, kto przeżyje i przekaże geny, decydowała sama przyroda (drapieżniki, klimat, dostęp do pokarmu). Od kilkunastu tysięcy lat, odkąd ludzie zaczęli udomawiać zwierzęta i uprawiać rośliny, pojawił się drugi mechanizm – **dobór sztuczny**.

Zobacz, jak działa, na dzikiej kapuście z nadmorskiego klifu.

```scene
model: biologia/dobor-sztuczny
title: Od dzikiej kapusty do odmian warzyw
caption: 'W pokoleniu rośnie 8 roślin, nasiona zbiera się z 2 (ramki). Wykres pokazuje średnią wielkość wybranej cechy (dzika kapusta = ×1) i rozrzut w każdym pokoleniu. Liczby są umowne – 15 pokoleń w scenie to w rzeczywistości setki pokoleń i ponad 2000 lat uprawy.'
height: 480
start: steps
params: { cecha: pak-szczytowy, wybiera: hodowca, pokolenie: 0, odtwarzaj: false }
steps:
  - title: Dzika kapusta z klifu
    text: 'Na polu rośnie 8 dzikich kapust. Nie są identyczne: jedne mają trochę większy **pąk szczytowy** (zawiązek główki na czubku łodygi), inne mniejszy. Te różnice są dziedziczne.'
    state: { cecha: pak-szczytowy, wybiera: hodowca, pokolenie: 0, odtwarzaj: false }
  - title: Hodowca wybiera
    text: 'Hodowca chce dużej główki. Nasiona zbiera więc tylko z **dwóch roślin o największym pąku** (ramki). Pozostałe nie zostawią potomstwa – o tym decyduje człowiek.'
    focus: wybrane
    state: { cecha: pak-szczytowy, wybiera: hodowca, pokolenie: 0, odtwarzaj: false }
  - title: Pokolenie po pokoleniu
    text: 'Z nasion wyrasta następne pokolenie – podobne do rodziców, z drobnymi różnicami. Hodowca znów wybiera największe. Patrz na wykres: średnia wielkość pąka rośnie z każdym pokoleniem.'
    state: { cecha: pak-szczytowy, wybiera: hodowca, odtwarzaj: true }
  - title: Kapusta głowiasta
    text: 'Po 15 pokoleniach typowa roślina ma pąk szczytowy ok. **5 razy większy** niż dzika – to już kapusta głowiasta. Zmienność nie zniknęła: rośliny wciąż trochę się różnią, więc hodowca może wybierać dalej.'
    state: { cecha: pak-szczytowy, wybiera: hodowca, pokolenie: 15, odtwarzaj: false }
  - title: Inny wybór – inna odmiana
    text: 'Ten sam przodek, inna cecha. Hodowca, który zbierał nasiona roślin o **największych liściach**, otrzymał jarmuż. Wybierając pąki boczne, ludzie uzyskali brukselkę, kwiatostany – brokuł i kalafior, a grubą łodygę – kalarepę.'
    state: { cecha: liscie, wybiera: hodowca, pokolenie: 15, odtwarzaj: false }
  - title: Bez hodowcy
    text: 'Na klifie nikt nie wybiera wielkich główek. Nasiona wydają rośliny, które najlepiej radzą sobie w tych warunkach, a wielki pąk nie daje im żadnej przewagi. Po 15 pokoleniach to wciąż dzika kapusta. Tak działa **dobór naturalny** – bez planu i bez celu.'
    state: { cecha: pak-szczytowy, wybiera: przyroda, pokolenie: 15, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Wybierz cechę i włącz **Odtwarzaj**. Z której cechy powstaje brukselka, a z której brokuł? Po ilu pokoleniach zmianę widać już gołym okiem?'
    state: { cecha: paki-boczne, wybiera: hodowca, pokolenie: 0, odtwarzaj: false }
parts:
  - id: rosliny
    name: Rośliny jednego pokolenia
    text: 'Osiem roślin z tych samych nasion. Różnią się trochę wybraną cechą – to dziedziczna zmienność, z której korzysta każdy dobór.'
  - id: wybrane
    name: Rośliny wybrane do rozmnażania
    text: 'Z nich zebrano nasiona na następny rok. W doborze sztucznym wybiera hodowca (cecha potrzebna człowiekowi), w doborze naturalnym – warunki środowiska.'
  - id: wykres
    name: Średnia cecha w kolejnych pokoleniach
    text: 'Kropki to średnia wielkość cechy w pokoleniu (dzika kapusta = ×1), jasne kreski – rozrzut od najmniejszej do największej rośliny.'
  - id: odmiana
    name: Kto wybiera i co powstaje
    text: 'Pokazuje, kto decyduje o rozmnażaniu, jaka cecha jest wybierana i do jakiej odmiany prowadzi taki wybór.'
controls:
  - id: cecha
    label: Wybierana cecha
    type: choice
    value: pak-szczytowy
    options:
      - { value: liscie, label: liście }
      - { value: pak-szczytowy, label: pąk szczytowy }
      - { value: paki-boczne, label: pąki boczne }
      - { value: kwiatostan, label: kwiatostan }
      - { value: lodyga, label: łodyga }
  - id: wybiera
    label: Kto wybiera?
    type: choice
    value: hodowca
    options:
      - { value: hodowca, label: hodowca (dobór sztuczny) }
      - { value: przyroda, label: przyroda (dobór naturalny) }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 15, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```callout
kind: definicja
title: Dobór sztuczny (selekcja hodowlana)
text: 'Celowy proces prowadzony przez człowieka, w którym do rozmnażania wybiera się wyłącznie osobniki o **cechach pożądanych przez hodowcę lub rolnika** (użytkowych lub ozdobnych), dzięki czemu z pokolenia na pokolenie cechy te ulegają wzmocnieniu.'
```

Jak to działa w praktyce? Jeśli rolnik sprzed tysięcy lat zbierał dziką pszenicę i siał na następny rok wyłącznie ziarna z roślin o **największych kłosach, które nie osypywały się na ziemię**, po kilkuset pokoleniach uzyskał zupełnie inne zboże niż dzika trawa.

Zobacz najsłynniejsze przykłady doboru sztucznego:

- **Odmiany kapusty warzywnej (*Brassica oleracea*):** wybierając rośliny o coraz większym pąku szczytowym, hodowcy uzyskali **kapustę głowiastą**; wzmacniając pąki boczne – **brukselkę**; rozbudowując kwiatostany – **brokuł i kalafior**; powiększając liście – **jarmuż**, a zgrubiałą łodygę – **kalarepę**.
- **Rasy psów:** z udomowionych populacji wilków powstało ponad 300 ras – jedne selekcjonowano do pilnowania stad (owczarki), inne do ciągnięcia sań w mrozie (husky), tropienia zapachów (gończe) albo jako psy towarzyszące.
- **Rośliny uprawne:** dzika kukurydza (teosinte) miała kolbę wielkości ludzkiego kciuka z kilkunastoma twardymi ziarenkami; dzisiejsza kukurydza ma wielkie kolby z setkami miękkich ziaren.
- **Zwierzęta gospodarskie i ozdobne:** krowy dające wielokrotnie więcej mleka niż ich dzicy przodkowie, owce o wyjątkowo gęstej wełnie, kury znoszące prawie codziennie jaja, a także kolorowe odmiany róż, tulipanów i złotych rybek.

```callout
kind: ciekawostka
title: Nawet Darwin zaczął swoją książkę od gołębi!
text: 'Karol Darwin sam hodował gołębie rasowe i uważnie rozmawiał z angielskimi hodowcami. W *O powstawaniu gatunków* użył doboru sztucznego jako prostego dowodu: skoro człowiek w kilkaset lat potrafi wyhodować tak odmienne rasy gołębi czy psów, to wyobraź sobie, co potrafi zrobić przyroda przez **miliony lat**!'
```

Dobór sztuczny ma jednak swoją **ciemną stronę**:

- cechy atrakcyjne dla ludzi bywają szkodliwe dla samych zwierząt (np. bardzo krótkie kufy u mopsów czy buldogów utrudniają oddychanie w upały),
- intensywna selekcja mocno **zmniejsza różnorodność genetyczną** upraw – gdy na milionach hektarów rośnie niemal jedna genetycznie odmiana banana albo pszenicy, pojawienie się jednego nowego grzyba lub szkodnika może zniszczyć ogromną część światowych zbiorów.

## Dobór naturalny kontra dobór sztuczny

Porównaj oba mechanizmy w jednej tabeli – od razu zobaczysz różnice:

| cecha porównania | dobór naturalny | dobór sztuczny |
|---|---|---|
| **kto „wybiera”, kto się rozmnoży?** | środowisko przyrodnicze (klimat, pokarm, drapieżniki, choroby) | człowiek (hodowca, rolnik, ogrodnik) |
| **jakie cechy są premiowane?** | cechy zwiększające szanse przetrwania i rozrodu w naturze | cechy użyteczne lub estetyczne dla człowieka (plon, mleczność, wygląd, łagodność) |
| **czy proces ma z góry zaplanowany cel?** | nie – działa bez planu, reaguje na bieżące warunki | tak – człowiek świadomie dąży do wybranej cechy |
| **tempo zmian** | zwykle powolne (tysiące i miliony lat, choć u bakterii szybkie) | bardzo szybkie (dziesiątki lub setki lat) |
| **szanse przetrwania w dzikiej przyrodzie** | wysokie – organizm jest dobrze dopasowany do siedliska | często niskie bez opieki człowieka (np. psy ras miniaturowych czy bezpestkowe owoce) |
| **przykłady** | zięby Darwina, ćmy krępaki, białe futro lisa polarnego zimą | rasy psów, kalafior i brokuł z dzikiej kapusty, odmiany pszenicy i jabłoni |

## Klimat i człowiek: dlaczego dziś gatunki wymierają tak szybko?

Wymieranie gatunków samo w sobie nie jest nowością w dziejach Ziemi – większość gatunków, które kiedykolwiek istniały (jak trylobity czy nieptasie dinozaury), dawno już wyginęła. Zazwyczaj jednak działo się to bardzo powoli, w tzw. **naturalnym tempie wymierania** (średnio zaledwie pojedyncze gatunki na milion gatunków rocznie), a na miejsce wymarłych przez miliony lat ewoluowały nowe.

Problem polega na tym, co dzieje się **teraz**. Według szacunków przyrodników z ONZ i międzynarodowych zespołów badawczych współczesne tempo wymierania gatunków jest **od 100 do 1000 razy szybsze niż tempo naturalne**! Zagrożonych wyginięciem jest obecnie około miliona gatunków roślin i zwierząt.

Dlaczego szybkie tempo zmian jest tak groźne? Porównaj, ile pokoleń mają różne gatunki na przystosowanie się do ocieplenia.

```scene
model: biologia/tempo-zmian-klimatu
title: Wyścig klimatu z pokoleniami
caption: 'Model upraszcza: ocieplenie o 2 °C rośnie równo, a populacja może przesunąć swoją tolerancję na ciepło tylko raz na pokolenie i najwyżej o 0,04 °C (umownie: ok. 50 pokoleń na całe 2 °C). Dla dębu przyjęto pokolenie co 40 lat. Migracji model nie liczy.'
height: 460
start: steps
params: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
steps:
  - title: Powolna zmiana klimatu
    text: 'Żółta linia to klimat: ocieplenie o **2 °C** rozłożone na **2000 lat**. Mniej więcej w takim tempie ocieplało się po ostatniej epoce lodowcowej.'
    state: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
  - title: Dąb nadąża
    text: 'Zielone schody to przystosowanie populacji dębów. Dobór naturalny działa z pokolenia na pokolenie, więc schodek pojawia się raz na ok. 40 lat. W 2000 lat to **50 pokoleń** – wystarczy, żeby nadążyć za klimatem.'
    state: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
  - title: Te same 2 °C w 100 lat
    text: 'Teraz to samo ocieplenie trwa **100 lat** – w takim tempie klimat zmienia się dziś. Patrz, ile schodków zdąży zrobić dąb.'
    state: { gatunek: dab, tempo: 2, postep: 0, odtwarzaj: true }
  - title: Ewolucja nie nadąża
    text: 'Dąb przeszedł tylko **2–3 pokolenia**. Klimat ocieplił się o 2 °C, a populacja przystosowała się o mniej niż 0,1 °C. Różowy odcinek to **rozbieżność** – groźna jest właśnie ona. Długo żyjące drzewa, ptaki i ssaki często nie zdążą się przystosować.'
    state: { gatunek: dab, tempo: 2, postep: 100, odtwarzaj: false }
  - title: Owad ma więcej szans
    text: 'Owad ma dwa pokolenia w roku. W tych samych 100 latach to **200 pokoleń** – jego schody zlewają się z linią klimatu. Krótkie pokolenie daje doborowi wiele okazji.'
    state: { gatunek: owad, tempo: 2, postep: 100, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Przesuwaj suwak tempa. Przy jakim tempie dąb przestaje nadążać? A bylina górska, która kwitnie dopiero po 12 latach?'
    state: { gatunek: dab, tempo: 1, postep: 100, odtwarzaj: false }
parts:
  - id: klimat
    name: Klimat
    text: 'Ocieplenie o 2 °C. Suwak tempa zmienia tylko to, w ilu latach się dokona: od 2000 lat (0,1 °C na stulecie) do 100 lat (2 °C na stulecie).'
  - id: populacja
    name: Przystosowanie populacji
    text: 'Do jakiej temperatury populacja jest już przystosowana. Zmienia się skokami, raz na pokolenie – bo dobór naturalny działa przez rozmnażanie osobników, które przeżyły.'
  - id: rozbieznosc
    name: Rozbieżność
    text: 'Różnica między klimatem a przystosowaniem populacji. Im większa, tym więcej osobników żyje w warunkach, do których nie są przystosowane.'
  - id: pokolenia
    name: Licznik pokoleń
    text: 'Ile pokoleń każdego z trzech gatunków zmieściło się w czasie zmiany. Ewolucja liczy czas w pokoleniach, nie w latach.'
controls:
  - id: gatunek
    label: Gatunek
    type: choice
    value: dab
    options:
      - { value: owad, label: owad (2 pokolenia w roku) }
      - { value: bylina, label: bylina górska (12 lat) }
      - { value: dab, label: dąb (ok. 40 lat) }
  - { id: tempo, label: Tempo ocieplenia, type: slider, min: 0.1, max: 2, step: 0.1, value: 0.1, unit: " °C / 100 lat" }
  - { id: postep, label: Upływ czasu, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```callout
kind: uwaga
title: Ewolucja nie nadąża za tempem zmian
text: 'Dobór naturalny potrzebuje wielu pokoleń, żeby przystosować gatunek (zwłaszcza długo żyjące drzewa, ptaki czy ssaki) do nowego klimatu lub środowiska. Kiedy las znika w dwa lata, a średnia temperatura rośnie w kilka dekad, wiele gatunków po prostu nie zdąża się przystosować ani przenieść w inne miejsce.'
```

Naukowcy wskazują **pięć głównych przyczyn** współczesnego kryzysu różnorodności biologicznej – wszystkie są powiązane z działalnością człowieka:

```steps
title: Pięć głównych przyczyn szybkiego wymierania gatunków
steps:
  - icon: 🪓
    title: 1. Utrata i fragmentacja siedlisk (przyczyna numer 1 na lądzie)
    text: 'Wycinka lasów tropikalnych i naturalnych, osuszanie mokradeł i torfowisk, rozbudowa miast, autostrad oraz zamiana zróżnicowanych łąk w wielkie pola jednej uprawy (monokultury). Zwierzęta tracą dom, pokarm i możliwość przemieszczania się.'
  - icon: 🌡️
    title: 2. Zmiana klimatu
    text: 'Spalanie paliw kopalnych (węgla, ropy, gazu) zwiększa ilość gazów cieplarnianych i szybko ogrzewa planetę. Skutki to susze, wielkie pożary lasów, topnienie lodu w Arktyce, przesuwanie się stref klimatycznych oraz blaknięcie raf koralowych i zakwaszanie oceanów.'
  - icon: 🎣
    title: 3. Nadmierna eksploatacja zasobów
    text: 'Przełowienie ryb i owoców morza (łowienie szybciej, niż populacje potrafią się odbudować), nielegalne kłusownictwo (np. na słonie, nosorożce, tygrysy) oraz nadmierne pozyskiwanie rzadkich roślin i drewna.'
  - icon: 🏭
    title: 4. Zanieczyszczenie środowiska
    text: 'Pestycydy w rolnictwie trujące pszczoły i motyle, spływy nawozów zamieniające jeziora i zatoki w martwe strefy bez tlenu, miliony ton plastiku w oceanach oraz zanieczyszczenia powietrza i gleb.'
  - icon: 🌿
    title: 5. Gatunki inwazyjne
    text: 'Obce gatunki przeniesione przez człowieka (w transporcie lub z ogrodów) do nowych regionów, gdzie nie mają naturalnych wrogów. Szybko się rozprzestrzeniają i wypierają rodzime rośliny oraz zwierzęta (np. nawłoć kanadyjska, barszcz Sosnowskiego, norka amerykańska).'
done: Znasz pięć filarów problemu!
```

## Co utrata różnorodności biologicznej oznacza dla ludzi?

Czasem słychać pytanie: „Szkoda pszczół, koralowców czy żab, ale czy ich zniknięcie naprawdę obchodzi człowieka?”. Odpowiedź biologii brzmi: **tak – i to bezpośrednio**. Człowiek nie żyje obok przyrody, tylko wewnątrz niej i korzysta z tzw. **usług ekosystemowych**, których żadna technologia nie umie tanio zastąpić.

Prześledź najważniejsze konsekwencje utraty różnorodności biologicznej:

1. **Zagrożenie bezpieczeństwa żywnościowego:** ponad trzy czwarte głównych roślin uprawnych (m.in. jabłonie, czereśnie, truskawki, pomidory, rzepak, kakao, kawa) zależy w mniejszym lub większym stopniu od **owadów zapylających**. Spadek liczby pszczół, trzmieli i motyli oznacza mniejsze plony i droższą żywność. Ponadto zniknięcie dzikich krewniaków zbóż i warzyw odbiera rolnictwu cenne geny odporności na suszę i choroby.
2. **Efekt domina w ekosystemach:** gatunki tworzą powiązane sieci pokarmowe. Zniknięcie jednego ogniwa (np. drapieżnika lub płazów zjadających owady) może wywołać masowe pojawy szkodników albo załamanie całych lasów i raf koralowych.
3. **Słabsza ochrona przed zmianą klimatu i ekstremami pogody:** zdrowe lasy, torfowiska i łąki pochłaniają ogromne ilości dwutlenku węgla ($\text{CO}_2$), oczyszczają wodę i zatrzymują deszczówkę jak gąbka. Ich niszczenie przyspiesza ocieplenie klimatu oraz zwiększa ryzyko susz i powodzi.
4. **Utrata przyszłych leków i wzrost ryzyka chorób:** znaczna część współczesnych leków (od antybiotyków po leki przeciwnowotworowe) powstała na bazie substancji odkrytych w dzikich roślinach, grzybach i mikroorganizmach. Wymieranie gatunków to jak palenie biblioteki, zanim zdążymy przeczytać stojące w niej książki.

```callout
kind: zapamietaj
title: 'Dobra wiadomość: na ten proces mamy wpływ!'
text: 'Skoro główną przyczyną obecnego wymierania gatunków jest działalność człowieka, to również **działania człowieka** mogą je wyhamować. Pomaga ochrona lasów, rzek i mokradeł, ograniczanie emisji gazów cieplarnianych, zrównoważone rolnictwo, mądre zakupy bez marnowania jedzenia oraz tworzenie nawet małych łąk kwietnych dla zapylaczy w miastach.'
```

## Poćwicz rozróżnianie i wnioskowanie

```match
title: Połącz przyczynę wymierania z konkretnym przykładem
pairs:
  - { left: 'utrata i fragmentacja siedlisk', right: 'osuszanie mokradeł i przecinanie lasu szeroką autostradą bez przejść dla zwierząt' }
  - { left: 'zmiana klimatu', right: 'ocieplenie wód oceanu prowadzące do masowego blaknięcia raf koralowych' }
  - { left: 'nadmierna eksploatacja', right: 'przełowienie tuńczyka i dorsza szybciej, niż populacja potrafi się rozmnożyć' }
  - { left: 'zanieczyszczenie środowiska', right: 'opryski pestycydami niszczące kolonie dzikich pszczół i trzmieli' }
  - { left: 'gatunki inwazyjne', right: 'obcy gatunek rośliny bez naturalnych wrogów zarastający całą rodzimą łąkę' }
```

```flashcards
title: Kluczowe pojęcia lekcji
cards:
  - { front: 'dobór sztuczny', back: 'Celowy wybór przez człowieka osobników o pożądanych cechach do dalszego rozmnażania (hodowla ras i odmian).' }
  - { front: 'różnica: kto wybiera?', back: 'W doborze naturalnym „wybiera” środowisko (szansa przetrwania); w doborze sztucznym wybiera człowiek (cechy użytkowe lub ozdobne).' }
  - { front: 'tempo współczesnego wymierania', back: 'Szacowane na 100–1000 razy szybsze od naturalnego (tłowego) tempa wymierania w historii Ziemi.' }
  - { front: 'fragmentacja siedliska', back: 'Podzielenie dużego, ciągłego środowiska (np. lasu) na małe, odizolowane skrawki przez drogi, pola lub zabudowę.' }
  - { front: 'usługi ekosystemowe', back: 'Korzyści, jakie człowiek czerpie z dobrze działającej przyrody: zapylanie upraw, czysta woda, pochłanianie CO₂, gleba, leki.' }
```

```reveal
title: Zadanie 1 – mops i wilk w dzikim lesie
prompt: 'Wyobraź sobie, że w dzikim, mroźnym lesie musiałyby przetrwać bez pomocy człowieka dwa przedstawiciele psowatych: dziki wilk oraz rasowy mops z bardzo krótkim pyskiem i cienką sierścią. Który ma większe szanse przetrwania i jaki rodzaj doboru ukształtował każdego z nich?'
hint: 'Pomyśl, pod kątem jakich cech działał dobór naturalny u wilka, a jakich szukał człowiek, hodując mopsa.'
answer: 'Zdecydowanie większe szanse ma **wilk**, ponieważ ukształtował go **dobór naturalny** pod kątem przetrwania w surowej naturze (ciepłe futro, wytrzymałość, świetny węch i sprawne oddychanie podczas biegu). **Mops** powstał w wyniku **doboru sztucznego** – ludzie wybierali cechy uznawane za urocze (mały rozmiar, płaski pysk), które utrudniają oddychanie, regulację temperatury i zdobywanie pokarmu bez ludzkiej opieki.'
```

```reveal
title: Zadanie 2 – co się stanie, gdy znikną zapylacze?
prompt: 'Przewidź co najmniej trzy konkretne konsekwencje (dla przyrody i dla ludzi), gdyby w danym regionie na skutek pestycydów i utraty łąk kwietnych gwałtownie spadła liczebność pszczół i trzmieli.'
hint: 'Zacznij od roślin kwitnących, potem pomyśl o zwierzętach żywiących się owocami i nasionami, a na końcu o naszym codziennym stole.'
answer: '1. **Spadek plonów i wzrost cen żywności:** wiele drzew owocowych (jabłonie, wiśnie), warzyw i roślin oleistych wyda znacznie mniej owoców i nasion. 2. **Zubożenie dzikiej roślinności:** dzikie rośliny owadopylne przestaną się skutecznie rozmnażać, więc łąki i lasy stracą różnorodność. 3. **Efekt domina u zwierząt:** zabraknie pokarmu (owoców, nasion, ale i samych owadów) dla wielu ptaków i drobnych ssaków, przez co ich liczebność również spadnie.'
```

## Sprawdź się

```quiz
title: Pięć pytań o doborze sztucznym i wymieraniu gatunków
questions:
  - question: Który przykład ilustruje działanie **doboru sztucznego**?
    options:
      - text: Wyhodowanie brokuła, kalafiora, jarmużu i brukselki z jednego gatunku dzikiej kapusty.
        correct: true
      - text: Ciemnienie skrzydeł ciem krępaków w zadymionych miastach XIX-wiecznej Anglii.
        feedback: To klasyczny przykład doboru naturalnego – człowiek nie wybierał ciem do rozmnażania, zrobiły to ptaki drapieżne.
      - text: Powstanie różnych kształtów dziobów u zięb na wyspach Galapagos.
        feedback: Zięby Galapagos zostały ukształtowane przez dobór naturalny bez udziału człowieka.
    explanation: W doborze sztucznym to człowiek świadomie wybiera do rozmnażania rośliny lub zwierzęta o określonych cechach.
  - question: Które zdanie poprawnie wskazuje różnicę między doborem naturalnym a sztucznym?
    options:
      - text: Dobór naturalny premiuje cechy ułatwiające przetrwanie w przyrodzie, a dobór sztuczny – cechy korzystne lub atrakcyjne dla człowieka.
        correct: true
      - text: Dobór sztuczny zawsze trwa miliony lat dłużej niż dobór naturalny.
        feedback: Jest odwrotnie – dobór sztuczny jest zwykle bardzo szybki i daje wyraźne efekty już po dziesiątkach pokoleń.
      - text: W doborze sztucznym nie korzysta się ze zmienności genetycznej organizmów.
        feedback: Oba rodzaje doboru opierają się na dziedzicznej zmienności zapisanej w DNA!
    explanation: Oba procesy korzystają z dziedzicznej zmienności, ale różnią się kryterium wyboru, tempem i celem.
  - question: Jak współczesne tempo wymierania gatunków ma się do naturalnego tempa wymierania w historii Ziemi?
    options:
      - text: Jest obecnie szacowane na 100 do 1000 razy szybsze niż naturalne.
        correct: true
      - text: Jest dokładnie takie samo jak zawsze w ciągu ostatnich milionów lat.
        feedback: Badania pokazują bezprecedensowe przyspieszenie utraty gatunków związane z działalnością człowieka.
      - text: Obecnie żadne gatunki już nie wymierają dzięki technologii.
        feedback: Niestety zagrożonych wyginięciem jest obecnie około miliona gatunków.
    explanation: Gwałtowne przyspieszenie wymierania wynika z nakładania się kilku silnych presji wywołanych przez człowieka.
  - question: Zaznacz wszystkie główne przyczyny współczesnego szybkiego wymierania gatunków.
    multiple: true
    options:
      - { text: 'niszczenie i dzielenie (fragmentacja) naturalnych siedlisk', correct: true }
      - { text: 'szybka zmiana klimatu wywołana emisją gazów cieplarnianych', correct: true }
      - { text: 'zanieczyszczenie środowiska, nadmierna eksploatacja i gatunki inwazyjne', correct: true }
      - { text: 'zbyt wolne tempo ruchów płyt kontynentalnych', feedback: 'Ruchy kontynentów trwają miliony lat i nie odpowiadają za obecny gwałtowny spadek bioróżnorodności.' }
    explanation: Pięć głównych przyczyn współczesnego kryzysu to utrata siedlisk, zmiana klimatu, nadmierna eksploatacja, zanieczyszczenia i gatunki inwazyjne.
  - question: Dlaczego zachowanie dużej różnorodności biologicznej jest ważne dla bezpieczeństwa żywnościowego człowieka?
    options:
      - text: Ponieważ dzikie gatunki zapewniają zapylanie upraw, żyzność gleby oraz cenne geny odporności na suszę i choroby roślin.
        correct: true
      - text: Ponieważ im mniej gatunków w przyrodzie, tym łatwiej rosną wszystkie drzewa owocowe.
        feedback: Zniknięcie zapylaczy i organizmów glebowych gwałtownie obniża plony upraw.
      - text: Ponieważ zróżnicowane ekosystemy nie potrzebują w ogóle wody ani słońca.
        feedback: Każdy ekosystem potrzebuje wody i energii słońca; bioróżnorodność zwiększa jego odporność i stabilność.
    explanation: Człowiek jest ściśle zależny od sprawnego działania ekosystemów, w których każdy gatunek pełni określoną rolę.
```

## Podsumowanie

- **Dobór sztuczny** polega na celowym wybieraniu przez człowieka osobników o pożądanych cechach do dalszego rozmnażania (przykłady: rasy psów od wilka, brokuł, kalafior i kapusta z jednego dzikiego gatunku, współczesne zboża).
- **Dobór naturalny** premiuje przetrwanie w naturze i działa powoli bez planu; **dobór sztuczny** premiuje cechy ważne dla człowieka i przebiega znacznie szybciej, choć może zmniejszać różnorodność genetyczną i zdrowotność ras.
- Współczesne tempo wymierania gatunków jest **100–1000 razy szybsze** od naturalnego.
- Pięć głównych przyczyn współczesnego wymierania to: **utrata i fragmentacja siedlisk**, **zmiana klimatu**, **nadmierna eksploatacja**, **zanieczyszczenie środowiska** oraz **gatunki inwazyjne**.
- Utrata różnorodności biologicznej uderza także w człowieka – zagraża **zapylaniu i produkcji żywności**, osłabia ochronę przed **zmianą klimatu i powodziami**, burzy sieci pokarmowe i pozbawia nas potencjalnych **nowych leków**.
