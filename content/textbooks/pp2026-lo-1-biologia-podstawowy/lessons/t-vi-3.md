---
title: "Metody regulacji urodzeń i profilaktyka chorób przenoszonych drogą płciową"
requirements: ["V.10.3", "V.10.6"]
minutes: 45
status: szkic
goals:
  - 'porównasz główne metody regulacji urodzeń pod względem mechanizmu działania, skuteczności w użyciu idealnym i typowym, przeciwwskazań oraz ochrony przed zakażeniami,'
  - 'wyjaśnisz, dlaczego praktyki takie jak stosunek przerywany nie są skuteczną metodą antykoncepcji,'
  - 'scharakteryzujesz najczęstsze zakażenia przenoszone drogą płciową (wirusowe, bakteryjne i pasożytnicze) oraz ich realne drogi transmisji (w odróżnieniu od mitów),'
  - 'uzasadnisz kluczową rolę prezerwatyw, regularnych badań profilaktycznych (testy HIV/STI, cytologia, test HPV) oraz szczepień przeciw HPV i WZW B w ochronie zdrowia reprodukcyjnego.'
keywords: [regulacja urodzeń, antykoncepcja, użycie typowe, prezerwatywa, antykoncepcja hormonalna, STI, HIV, HPV, WZW B, cytologia, profilaktyka]
---

## Rzetelna wiedza zamiast internetowych mitów

Wokół antykoncepcji i chorób przenoszonych drogą płciową krąży zaskakująco wiele półprawd, uproszczeń i szkodliwych mitów. Z perspektywy biologii i medycyny opartej na faktach (EBM) zdrowie reprodukcyjne opiera się na trzech prostych filarach: **zrozumieniu mechanizmów działania ciała**, **umiejętności odróżniania metod skutecznych od zawodnych** oraz **świadomej profilaktyce** chroniącej zarówno własne zdrowie, jak i zdrowie innych osób.

## Metody regulacji urodzeń: użycie idealne kontra użycie typowe

Oceniając skuteczność dowolnej metody zapobiegania ciąży, medycyna zawsze podaje dwie liczby (wyrażane jako odsetek par, u których **nie** doszło do ciąży w ciągu roku stosowania metody – równoważnie przez tzw. wskaźnik Pearla):
- **Użycie idealne** – jak metoda działa przy absolutnie bezbłędnym, książkowym stosowaniu za każdym razem.
- **Użycie typowe** – jak metoda działa w prawdziwym życiu, z uwzględnieniem naturalnych ludzkich pomyłek (np. pominiętej lub spóźnionej tabletki, źle założonej prezerwatywy albo pomylonego pomiaru temperatury w czasie przeziębienia).

W codziennym życiu to właśnie **skuteczność w użyciu typowym** pokazuje realny poziom ochrony. Im mniej metoda wymaga codziennego pamiętania i precyzyjnych czynności przed samym zbliżeniem, tym mniejsza różnica między użyciem idealnym a typowym.

Zanim przeczytasz tabelę, zobacz te liczby na 100 parach.

```scene
model: biologia/skutecznosc-metod
title: Skuteczność metod na 100 parach
caption: 'Liczby z tabeli w tej lekcji (w przybliżeniu). Przerywany obrys = górna granica przedziału albo „mniej niż 1”. Antykoncepcji awaryjnej nie ma w zestawieniu – to nie metoda stosowana przez cały rok i lekcja nie podaje dla niej takiej liczby. Wiersze zestawienia można klikać.'
height: 480
start: steps
params: { metoda: prezerwatywa, uzycie: idealne }
steps:
  - title: Sto par, jeden rok
    text: 'Każde kółko to **jedna para**, która przez rok stosuje prezerwatywę bezbłędnie (**użycie idealne**). Żółte kółka to pary, u których mimo to doszło do ciąży: ok. **2 na 100**.'
    state: { metoda: prezerwatywa, uzycie: idealne }
  - title: Ta sama metoda w prawdziwym życiu
    text: 'W **użyciu typowym** – ze złym rozmiarem, uszkodzeniem czy zbyt późnym założeniem – ciąż jest ok. **13 na 100**. Właśnie ta liczba pokazuje realną ochronę.'
    state: { metoda: prezerwatywa, uzycie: typowe }
  - title: Tabletki – pamięć ma znaczenie
    text: 'Przy bezbłędnym przyjmowaniu: mniej niż 1 ciąża na 100 par. W użyciu typowym (pominięta lub spóźniona tabletka) – ok. **7–9 na 100**.'
    state: { metoda: tabletki, uzycie: typowe }
  - title: Implant i wkładka
    text: 'Te metody nie wymagają codziennego pamiętania, więc użycie typowe prawie nie różni się od idealnego: **mniej niż 1 na 100**.'
    state: { metoda: implant, uzycie: typowe }
  - title: Obserwacja cyklu
    text: 'Metoda objawowo-termiczna w użyciu typowym: ok. **12–24 na 100**. Zakłócają ją stres, infekcja, brak snu i nieregularne cykle.'
    state: { metoda: objawowo, uzycie: typowe }
  - title: Stosunek przerywany to nie metoda
    text: 'W użyciu typowym ok. **20 na 100** par – co piąta – w ciągu roku spodziewa się dziecka.'
    state: { metoda: przerywany, uzycie: typowe }
  - title: Ciąża to nie wszystko
    text: 'Spójrz na kolumnę **STI** w zestawieniu: tylko **prezerwatywa** chroni też przed większością zakażeń przenoszonych drogą płciową. Pozostałe metody – nie.'
    state: { metoda: prezerwatywa, uzycie: typowe }
    focus: tabela
parts:
  - id: pole
    name: Pole 100 par
    text: 'Jedno kółko = jedna para stosująca metodę przez rok. Żółte – doszło do ciąży; przerywany obrys – górna granica przedziału podanego w lekcji.'
  - id: wynik
    name: Wynik dla wybranej metody
    text: 'Liczba ciąż na 100 par w ciągu roku i skuteczność w procentach (100 minus ta liczba).'
  - id: sti
    name: Ochrona przed STI
    text: Czy metoda chroni także przed zakażeniami przenoszonymi drogą płciową. Chroni tylko prezerwatywa (przed większością z nich, w tym HIV).
  - id: tabela
    name: Zestawienie metod
    text: 'Wszystkie metody z tabeli lekcji: pasek to ciąże na 100 par w roku (skala do 25). Kliknij wiersz, żeby zobaczyć metodę na polu 100 par.'
controls:
  - id: metoda
    label: Metoda
    type: choice
    value: prezerwatywa
    options:
      - { value: prezerwatywa, label: prezerwatywa }
      - { value: tabletki, label: 'tabletki, plastry, krążki' }
      - { value: implant, label: implant }
      - { value: wkladka, label: wkładka }
      - { value: objawowo, label: objawowo-termiczna }
      - { value: przerywany, label: stosunek przerywany }
  - id: uzycie
    label: Użycie
    type: choice
    value: idealne
    options:
      - { value: idealne, label: idealne }
      - { value: typowe, label: typowe }
```

| grupa metod | przykłady i mechanizm działania | przybliżona skuteczność (idealne / typowe użycie, 1 rok) | ochrona przed STI | kluczowe uwagi, działania niepożądane i przeciwwskazania |
|---|---|---|---|---|
| **metody barierowe** | prezerwatywa zewnętrzna (męska) i wewnętrzna (żeńska); fizyczna bariera zatrzymująca plemniki i wydzieliny | ok. $98\%$ / ok. $87\%$ (błędy wynikają głównie ze złego rozmiaru, uszkodzenia paznokciem lub założenia zbyt późno) | **TAK** – jedyna metoda chroniąca przed większością STI (w tym HIV) | bez wpływu na gospodarkę hormonalną; przy alergii na lateks dostępne są wersje bezlateksowe; należy używać wyłącznie lubrykantów na bazie wody lub silikonu (tłuszcze niszczą lateks) |
| **metody hormonalne** | tabletki (dwu- i jednoskładnikowe), plastry, krążki dopochwowe, zastrzyki, implant podskórny; hamują owulację i zagęszczają śluz szyjkowy | tabletki/plastry/krążki: $>99\%$ / ok. $91\text{–}93\%$; implant podskórny: $>99\%$ / $>99\%$ | **NIE** | wymagają **doboru przez lekarza**; możliwe działania niepożądane to m.in. plamienia, ból głowy czy wahania nastroju; preparaty z estrogenem mają przeciwwskazania (np. wybrane zaburzenia zakrzepowe, migrena z aurą, nieuregulowane nadciśnienie, palenie tytoniu po 35. r.ż.) |
| **wkładki wewnątrzmaciczne (IUD)** | miedziane (jony miedzi osłabiają ruchliwość plemników) lub hormonalne (zagęszczają śluz szyjkowy i ścieńczają endometrium); zakładane w macicy przez lekarza na kilka lat | $>99\%$ / $>99\%$ (brak ryzyka codziennego błędu) | **NIE** | miedziana może nasilać krwawienia miesiączkowe, hormonalna często je zmniejsza; wymaga badania ginekologicznego i wykluczenia aktywnych infekcji przed założeniem |
| **metody rozpoznawania płodności** | metoda objawowo-termiczna: codzienna obserwacja śluzu szyjkowego, podstawowej temperatury ciała i długości cykli w celu wyznaczenia dni płodnych i powstrzymania się wtedy od współżycia (lub użycia bariery) | ok. $95\text{–}99\%$ / ok. $76\text{–}88\%$ (zwykły „kalendarzyk” jest znacznie mniej skuteczny) | **NIE** | brak działań niepożądanych leków, ale wymaga solidnego szkolenia, wysokiej dyscypliny i stabilnego trybu życia; bardzo podatna na zakłócenia (infekcja, stres, brak snu, nieregularne cykle częste u nastolatek!) |
| **antykoncepcja awaryjna** („tabletka po”) | jednorazowa dawka hormonu lub modulatora receptora progesteronowego przyjęta w sytuacji awaryjnej (np. pęknięcie prezerwatywy) jak najszybciej – do 72 h lub 120 h zależnie od preparatu | znacznie zmniejsza ryzyko ciąży po pojedynczym niezabezpieczonym zbliżeniu (najskuteczniejsza w pierwszych 24 h) | **NIE** | działa przede wszystkim przez **opóźnienie lub zablokowanie owulacji** – nie przerywa już istniejącej ciąży; nie służy do regularnego stosowania zamiast stałej metody |

```callout
kind: uwaga
title: Mity, na których nie wolno polegać
text: '**Stosunek przerywany** NIE jest skuteczną metodą antykoncepcji – przy jego typowym stosowaniu w ciągu roku w ciążę zachodzi średnio ok. 20% par (1 na 5!), m.in. ze względu na plemniki obecne w płynie przedejakulacyjnym oraz trudność w pełnej kontroli momentu wytrysku. Całkowicie fałszywe są również mity o „braku ryzyka ciąży za pierwszym razem”, „skuteczności płukania po stosunku” czy „absolutnej niepłodności w czasie miesiączki” (plemniki mogą przeżyć w drogach rodnych kobiety nawet 3–5 dni, więc przy krótkim cyklu i wczesnej owulacji zapłodnienie jest możliwe).'
```

```match
title: Dopasuj metodę regulacji urodzeń do jej kluczowej właściwości
pairs:
  - { left: 'Prezerwatywa', right: 'Jedyna metoda chroniąca jednocześnie przed ciążą i większością STI' }
  - { left: 'Wkładka wewnątrzmaciczna lub implant', right: 'Skuteczność powyżej 99% także w użyciu typowym, bez ryzyka pominięcia dawki' }
  - { left: 'Tabletka antykoncepcyjna dwuskładnikowa', right: 'Hamuje owulację; wymaga doboru przez lekarza ze względu na przeciwwskazania (np. zakrzepicę)' }
  - { left: 'Metoda objawowo-termiczna', right: 'Wrażliwa na stres, infekcje i nieregularne cykle; wymaga codziennej obserwacji' }
  - { left: 'Antykoncepcja awaryjna', right: 'Stosowana wyłącznie po nagłym zdarzeniu; działa głównie przez opóźnienie owulacji' }
```

## Choroby przenoszone drogą płciową (STI / ZPDP)

Współczesna medycyna częściej używa skrótu **STI** (z ang. *sexually transmitted infections*) lub **ZPDP** (**zakażenia przenoszone drogą płciową**) zamiast dawnego określenia „choroby weneryczne”. Powód jest bardzo praktyczny: **wiele zakażeń przebiega przez miesiące albo lata bez żadnych widocznych objawów**. Osoba zakażona czuje się zupełnie zdrowa, ale nieświadomie może przenosić drobnoustrój na partnera lub partnerkę, a nieleczone zakażenie po cichu uszkadza jej narządy i płodność.

| grupa patogenów | główne przykłady | najważniejsze fakty medyczne |
|---|---|---|
| **wirusowe** | **HIV** (ludzki wirus niedoboru odporności) | atakuje limfocyty T pomocnicze, stopniowo niszcząc odporność; nieleczony prowadzi do stadium **AIDS**; **ważny fakt współczesnej medycyny**: regularna terapia antyretrowirusowa (ART) pozwala osobom z HIV żyć długo i w pełni normalnie, a gdy poziom wirusa we krwi staje się niewykrywalny, osoba nie zakaża drogą płciową (zasada **N=N**: *Niewykrywalny = Niezakażający*) |
| **wirusowe** | **HPV** (wirus brodawczaka ludzkiego) | niezwykle powszechny wirus (istnieje ponad 200 typów); typy wysokoonkogenne odpowiadają za niemal wszystkie przypadki **raka szyjki macicy** oraz część nowotworów odbytu, gardła i prącia; skutecznie chroni przed nimi szczepionka! |
| **wirusowe** | **WZW B i WZW C** (wirusowe zapalenie wątroby) | przenoszone przez krew i kontakty seksualne; przewlekłe zakażenie może prowadzić do marskości i raka wątroby; przeciw WZW B istnieje bardzo skuteczna szczepionka, a WZW C można dziś w większości przypadków całkowicie wyleczyć nowoczesnymi lekami |
| **wirusowe** | **HSV** (wirus opryszczki) | wywołuje nawracające, bolesne pęcherzyki na błonach śluzowych (warg lub narządów płciowych); leczenie przeciwwirusowe łagodzi i skraca nawroty |
| **bakteryjne** | **chlamydioza**, **rzeżączka**, **kiła** | wyleczalne odpowiednio dobranymi **antybiotykami** (konieczne jest jednoczesne leczenie obojga partnerów!); chlamydioza często nie daje objawów, a nieleczona bywa przyczyną przewlekłych stanów zapalnych i niepłodności; kiła (której liczba przypadków znów rośnie w Europie) nieleczona uszkadza po latach układ nerwowy i krążenia; rzeżączka coraz częściej wykazuje groźną lekooporność |
| **pasożytnicze** | **rzęsistkowica** | wywoływana przez pierwotniaka – rzęsistka pochwowego; może przebiegać z podrażnieniem i upławami lub bezobjawowo; skutecznie leczona lekami przeciwpierwotniakowymi u obu partnerów |

### Realne drogi zakażenia a szkodliwe mity

Zakażenia przenoszone drogą płciową szerzą się przez trzy główne drogi:
1. **Kontakty seksualne bez zabezpieczenia barierowego** (waginalne, analne i oralne – kontakt płynów ustrojowych lub zakażonej skóry i błon śluzowych).
2. **Bezpośredni kontakt z zakażoną krwią** (np. wspólne igły i strzykawki, niesterylne narzędzia przy tatuażu, piercingu czy zabiegach kosmetycznych przerywających skórę).
3. **Transmisja wertykalna** (z zakażonej matki na dziecko w czasie ciąży, porodu lub karmienia piersią – dzięki badaniom w ciąży i wdrożeniu leczenia można jej dziś niemal całkowicie zapobiec!).

```callout
kind: zapamietaj
title: 'Jak NIE można się zarazić wirusem HIV?'
text: 'Wirusem HIV (i większością STI) **nie można zarazić się** w zwykłych kontaktach codziennych: przez podanie ręki, przytulanie, wspólne sztućce i kubki, korzystanie z tej samej toalety, pływanie w jednym basenie, kichanie, kaszel ani ukłucie komara. Rzetelna wiedza chroni przed nieuzasadnionym lękiem i krzywdzącym wykluczaniem osób żyjących z HIV.'
```

```callout
kind: ciekawostka
title: 'Przełom medycyny: zasada N=N w leczeniu HIV'
text: 'Jeszcze w latach 80. XX wieku zakażenie HIV nieuchronnie prowadziło do śmierci z powodu AIDS. Dziś nowoczesne leki antyretrowirusowe (w Polsce finansowane ze środków publicznych) hamują namnażanie wirusa tak skutecznie, że osoby wcześnie zdiagnozowane i leczone mają zbliżoną długość życia do reszty populacji, mogą zakładać rodziny i rodzić zdrowe dzieci. Co więcej, badania kliniczne udowodniły zasadę **N=N (Niewykrywalny = Niezakażający)**: osoba z trwale niewykrywalnym poziomem wirusa we krwi nie przenosi HIV drogą płciową.'
```

## Profilaktyka, która ratuje zdrowie i życie

Skuteczna ochrona zdrowia reprodukcyjnego nie polega na lęku, lecz na konkretnych, sprawdzonych nawykach medycznych.

```steps
title: Cztery filary profilaktyki chorób przenoszonych drogą płciową
steps:
  - icon: 🛡️
    title: 1. Bariera ochronna i unikanie zachowań ryzykownych
    text: 'Prawidłowe używanie prezerwatywy drastycznie zmniejsza ryzyko zakażenia HIV, chlamydiozą, rzeżączką i WZW B (warto pamiętać, że przy HPV czy HSV zakażenie może zajść również przez kontakt ze skórą nieosłoniętą prezerwatywą). Ryzykowne decyzje często wiążą się z alkoholem lub innymi substancjami psychoaktywnymi, które obniżają samokontrolę. Wybierając salon tatuażu czy piercingu, zawsze zwracaj uwagę na sterylny, jednorazowy sprzęt.'
  - icon: 💉
    title: 2. Szczepienia ochronne przeciw HPV i WZW B
    text: '**Szczepionka przeciw HPV** (w Polsce bezpłatna w programie powszechnych szczepień dla dziewcząt i chłopców!) to jedno z największych osiągnięć profilaktyki onkologicznej – chroni przed typami wirusa wywołującymi raka szyjki macicy i inne nowotwory. Najskuteczniejsza jest podana przed rozpoczęciem aktywności seksualnej, ale przynosi korzyści także później. **Szczepionka przeciw WZW B** (obowiązkowa od narodzin) chroni wątrobę przed zakażeniem przez krew i kontakty seksualne.'
  - icon: 🧪
    title: 3. Regularne badania profilaktyczne
    text: 'Osoby aktywne seksualnie powinny traktować badania jak rutynowy przegląd zdrowia: testy w kierunku HIV można wykonać w Polsce **bezpłatnie, anonimowo i bez skierowania** w Punktach Konsultacyjno-Diagnostycznych (PKD). Przed rezygnacją z prezerwatyw w stałym związku albo po sytuacji ryzykownej warto wykonać panel badań STI. U kobiet kluczowa jest regularna **cytologia** (szczególnie cytologia płynna LBC) oraz **test HPV HR** – wykrywają zmiany przednowotworowe w stadium niemal w 100% uleczalnym!'
  - icon: 💬
    title: 4. Szybkie leczenie i uczciwa rozmowa
    text: 'Jeśli pojawią się jakiekolwiek niepokojące objawy (pieczenie, ból, nietypowe wydzieliny, owrzodzenia) albo podejrzenie kontaktu z zakażeniem, nie zwlekaj z wizytą u lekarza – brak objawów po kilku dniach wcale nie oznacza wyleczenia (np. objaw pierwotny kiły znika sam, mimo że bakteria nadal niszczy organizm!). W przypadku zakażeń bakteryjnych i pasożytniczych leczyć muszą się zawsze oboje partnerzy.'
done: Zrozumiane!
```

```flashcards
title: 'Szybka powtórka przed quizem'
cards:
  - { front: 'Użycie typowe vs idealne', back: 'Użycie idealne zakłada zero błędów; użycie typowe odzwierciedla realną skuteczność metody z uwzględnieniem ludzkich pomyłek (np. pominiętej tabletki).' }
  - { front: 'Jedyna metoda chroniąca przed ciążą i większością STI', back: 'Prezerwatywa (metoda barierowa); tabletki hormonalne, plastry i wkładki nie chronią przed zakażeniami.' }
  - { front: 'Szczepionka przeciw HPV', back: 'Chroni przed wysokoonkogennymi typami wirusa HPV wywołującymi m.in. raka szyjki macicy oraz nowotwory gardła, odbytu i prącia – zalecana dziewczętom i chłopcom.' }
  - { front: 'Punkt Konsultacyjno-Diagnostyczny (PKD)', back: 'Miejsce, w którym w Polsce można wykonać bezpłatny, anonimowy test w kierunku HIV bez skierowania wraz z rozmową z doradcą.' }
  - { front: 'Cytologia i test HPV HR', back: 'Regularne badania przesiewowe u kobiet wykrywające zakażenie onkogennymi typami HPV i wczesne, całkowicie uleczalne zmiany przednowotworowe szyjki macicy.' }
```

```reveal
title: 'Sytuacja problemowa: Tabletka antykoncepcyjna a pełne bezpieczeństwo'
prompt: 'Para stosuje doustne tabletki antykoncepcyjne dobrane przez lekarza. Jedna ze stron uważa, że skoro tabletki dobrze chronią przed ciążą, to nie trzeba już nigdy myśleć o prezerwatywach, badaniach w kierunku STI ani szczepieniu przeciw HPV. Oceń to rozumowanie na podstawie faktów biologicznych.'
hint: 'Sprawdź, przed czym chroni antykoncepcja hormonalna, a przed czym nie chroni w ogóle.'
answer: 'To rozumowanie jest błędne i ryzykowne. Tabletki hormonalne hamują owulację i skutecznie zapobiegają ciąży (przy regularnym przyjmowaniu), ale **w ogóle nie chronią przed zakażeniami przenoszonymi drogą płciową** (HIV, HPV, chlamydiozą, rzeżączką, kiłą czy WZW B). Aby chronić zdrowie, przed rezygnacją z prezerwatyw w stałym związku oboje partnerzy powinni wykonać badania w kierunku HIV i najczęstszych STI, a niezależnie od metody antykoncepcji warto przyjąć szczepionkę przeciw HPV oraz wykonywać regularną cytologię lub test HPV.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Która metoda regulacji urodzeń jako jedyna chroni jednocześnie przed nieplanowaną ciążą oraz przed większością zakażeń przenoszonych drogą płciową (w tym HIV)?
    options:
      - text: Prezerwatywa (metoda barierowa).
        correct: true
      - text: Doustne tabletki hormonalne.
        feedback: Metody hormonalne nie tworzą fizycznej bariery dla wirusów ani bakterii – nie chronią przed STI.
      - text: Wkładka wewnątrzmaciczna (miedziana lub hormonalna).
        feedback: Wkładki mają bardzo wysoką skuteczność antykoncepcyjną, ale nie zabezpieczają przed przenoszeniem patogenów STI.
  - question: Dlaczego skuteczność tabletek antykoncepcyjnych w „użyciu typowym” (ok. 91–93%) jest niższa niż w „użyciu idealnym” (ponad 99%)?
    options:
      - text: Ponieważ użycie typowe uwzględnia realne ludzkie błędy, takie jak pominięcie dawki, duże opóźnienie w przyjęciu tabletki czy interakcje z innymi lekami lub wymiotami.
        correct: true
      - text: Ponieważ tabletki w aptekach mają o połowę słabszą dawkę niż w laboratoriach.
        feedback: Skład leku jest identyczny – różnica wynika wyłącznie z czynnika ludzkiego i sposobu stosowania na co dzień.
      - text: Ponieważ po trzech miesiącach organizm uodparnia się na hormony i tabletki przestają działać.
        feedback: Organizm nie uodparnia się na tabletki hormonalne; ich skuteczność spada wtedy, gdy nie są przyjmowane regularnie lub gdy ich wchłanianie zostanie zaburzone.
  - question: Które z poniższych chorób przenoszonych drogą płciową można skutecznie profilaktycznie ograniczać za pomocą szczepień ochronnych?
    options:
      - text: Zakażenia wirusem HPV (chroniące przed rakiem szyjki macicy i innymi nowotworami) oraz wirusowe zapalenie wątroby typu B (WZW B).
        correct: true
      - text: Chlamydiozę i kiłę.
        feedback: Chlamydiozę i kiłę wywołują bakterie – nie ma na nie obecnie szczepionek, ale można je skutecznie leczyć odpowiednio dobranymi antybiotykami.
      - text: Rzęsistkowicę i wirusowe zapalenie wątroby typu C (WZW C).
        feedback: Przeciwko rzęsistkowicy i WZW C nie opracowano dotąd powszechnej szczepionki (istnieją natomiast skuteczne leki leczące oba zakażenia).
  - question: Dlaczego chlamydioza i zakażenie HPV bywają szczególnie podstępne dla zdrowia reprodukcyjnego?
    options:
      - text: Ponieważ często przez długi czas przebiegają bez widocznych objawów, a nieleczone mogą prowadzić do poważnych powikłań (odpowiednio niepłodności oraz nowotworów, m.in. raka szyjki macicy).
        correct: true
      - text: Ponieważ można się nimi zarazić przez podanie ręki lub wspólne książki w szkole.
        feedback: Oba patogeny nie przenoszą się przez zwykłe codzienne kontakty towarzyskie – główną drogą transmisji są kontakty seksualne.
      - text: Ponieważ żaden test laboratoryjny nie potrafi ich wykryć.
        feedback: Przeciwnie – istnieją dokładne, łatwo dostępne badania (testy w kierunku chlamydii, cytologia, test HPV HR), które pozwalają wykryć je bardzo wcześnie.
  - question: Które twierdzenia są zgodne z aktualną wiedzą medyczną (EBM)?
    multiple: true
    options:
      - { text: stosunek przerywany jest metodą bardzo zawodną i nie chroni przed STI, correct: true }
      - { text: wirusem HIV nie można się zarazić przez uścisk dłoni, wspólne naczynia ani korzystanie z tego samego basenu, correct: true }
      - { text: szczepionka przeciw HPV jest przydatna wyłącznie dziewczętom, a dla chłopców nie ma żadnego znaczenia }
      - { text: regularna cytologia i test HPV oraz anonimowe testy HIV w punktach PKD to skuteczne elementy profilaktyki zdrowotnej, correct: true }
    explanation: Szczepienie przeciw HPV chroni również chłopców i mężczyzn (przed nowotworami gardła, odbytu i prącia oraz przed dalszym przenoszeniem wirusa), a rzetelna profilaktyka łączy wiedzę, badania i szczepienia.
```

## Podsumowanie

- Oceniając **metody regulacji urodzeń**, należy patrzeć przede wszystkim na ich skuteczność w **użyciu typowym**, mechanizm działania oraz ewentualne przeciwwskazania (metody hormonalne i wkładki dobiera lekarz).
- **Prezerwatywa** to jedyna metoda antykoncepcji chroniąca jednocześnie przed nieplanowaną ciążą i przed większością zakażeń przenoszonych drogą płciową; **stosunek przerywany** jest zawodny i nie stanowi rzetelnej metody.
- Zakażenia przenoszone drogą płciową (**STI**) wywołują wirusy (**HIV**, **HPV**, **WZW B/C**, **HSV**), bakterie (**chlamydioza**, **rzeżączka**, **kiła**) oraz pasożyty (**rzęsistkowica**); wiele z nich przebiega bezobjawowo.
- HIV i większością STI **nie można się zarazić** przez codzienne kontakty (uścisk dłoni, wspólne naczynia, basen); głównymi drogami transmisji są niezabezpieczone kontakty seksualne, kontakt z zakażoną krwią oraz transmisja z matki na dziecko (której w ciąży można zapobiegać).
- Skuteczną profilaktyką ratującą zdrowie i życie są **szczepienia przeciw HPV i WZW B**, stosowanie prezerwatyw oraz regularne **badania profilaktyczne** (testy HIV/STI, cytologia, test HPV).
