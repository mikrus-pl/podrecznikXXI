---
title: "Podróż kanapki przez przewód pokarmowy"
requirements: ["III.3.1", "III.3.2"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz narządy przewodu pokarmowego od gruczołów trawiennych,'
  - 'wymienisz po kolei odcinki przewodu pokarmowego, przez które przechodzi treść pokarmowa,'
  - 'wyjaśnisz rolę zębów, śliny, nagłośni, ruchów perystaltycznych oraz kwasu solnego w żołądku,'
  - 'opiszesz współpracę jelita cienkiego z wątrobą i trzustką oraz zadania jelita grubego.'
keywords: [układ pokarmowy, przewód pokarmowy, gruczoły trawienne, jama ustna, gardło, nagłośnia, przełyk, ruchy perystaltyczne, żołądek, dwunastnica, jelito cienkie, wątroba, żółć, trzustka, jelito grube]
---

## Osiem metrów w jednym brzuchu

Odgryzasz kęs kanapki z serem i pomidorem, żujesz go kilka sekund i połykasz. Na tym świadoma kontrola się kończy. Resztą zajmuje się bez Twojego udziału **układ pokarmowy**. Zanim niestrawione resztki opuszczą organizm (zwykle po 24–36 godzinach), ten jeden kęs pokona trasę długą na około **8–9 metrów** – dłuższą niż cały szkolny korytarz w małej szkole albo wysokość dwupiętrowego domu!

Jak taka długa trasa mieści się w ludzkim brzuchu? Dzięki temu, że jelita są ciasno i sprytnie poskręcane. A dlaczego pokarm przesuwa się dalej nawet wtedy, gdy leżysz na kanapie – albo staniesz na rękach? Za chwilę poznasz każdy przystanek tej niezwykłej podróży.

## Dwa zespoły: rura i dostawcy soków

Układ pokarmowy składa się z dwóch współpracujących części. Warto je od razu wyraźnie odróżnić, bo to jedna z najczęstszych szkolnych pułapek!

```scene
model: biologia/podroz-kesa
title: Podróż kęsa kanapki
caption: 'Schemat: głowa z boku, tułów od przodu – dlatego wątroba (leży po prawej stronie ciała) jest po lewej stronie rysunku. Długości odcinków nie są zachowane. Przycisk w scenie prowadzi kęs od przystanku do przystanku i zatrzymuje podróż.'
height: 470
start: steps
params: { widok: droga, etap: 0, pokaz: trasa, odtwarzaj: false }
controls:
  - { id: etap, label: Przystanek, type: slider, min: 0, max: 7, step: 1, value: 0 }
  - id: pokaz
    label: Pokaż
    type: choice
    value: trasa
    options:
      - { value: trasa, label: trasę kęsa }
      - { value: podzial, label: rurę i gruczoły }
steps:
  - title: Rura i dostawcy soków
    text: 'Przerywaną linią obwiedzione są **gruczoły trawienne**: ślinianki, wątroba z pęcherzykiem żółciowym i trzustka. Kęs przejdzie tylko przez **przewód pokarmowy** – ciągłą rurę od jamy ustnej do odbytu.'
    state: { etap: 0, pokaz: podzial }
  - title: 1. Jama ustna
    text: 'Zęby rozdrabniają kęs, a z trzech par **ślinianek** spływa przewodami ślina. Limonkowy kolor oznacza w scenie sok z enzymem – ślina już zaczyna trawić skrobię.'
    state: { etap: 1, pokaz: trasa }
  - title: 2. Gardło i nagłośnia
    text: 'W lupie widać skrzyżowanie dróg: z przodu krtań i tchawica, z tyłu przełyk. Gdy kęs przechodzi przez gardło, **nagłośnia** zamyka krtań – powietrze ma swoją drogę, pokarm swoją.'
    state: { etap: 2, pokaz: trasa }
  - title: 3. Przełyk – fala skurczów
    text: 'Za kęsem ściana przełyku zaciska się i fala skurczów pcha go w dół – to **ruchy perystaltyczne**. Cofnij suwak na 2 i przesuń na 3, żeby obejrzeć falę jeszcze raz.'
    state: { etap: 3, pokaz: trasa }
  - title: 4. Żołądek
    text: 'Kęs wpada do żołądka. Ściana miesza go z kwaśnym sokiem żołądkowym – ze stałego kęsa robi się półpłynna papka.'
    state: { etap: 4, pokaz: trasa }
  - title: 5. Dwunastnica
    text: 'Do dwunastnicy spływają dwa soki: oliwkowa **żółć** z pęcherzyka żółciowego i limonkowy **sok trzustkowy**. Papka płynie obok wątroby i trzustki – nigdy przez nie.'
    state: { etap: 5, pokaz: trasa }
  - title: 6. Jelito cienkie
    text: 'Najdłuższy odcinek przewodu. Kończy się trawienie, a drobne cząsteczki przechodzą przez ścianę jelita do krwi i limfy – to kolorowe kropki, które wychodzą z rury.'
    state: { etap: 6, pokaz: trasa }
  - title: 7. Jelito grube
    text: 'Ściany odzyskują wodę i sole mineralne (błękitne kropki), w środku żyją bakterie jelitowe, a resztki gęstnieją w kał, który opuszcza ciało przez odbyt. Teraz naciśnij **Od nowa** i obejrzyj całą podróż bez przerw.'
    state: { etap: 7, pokaz: trasa }
parts:
  - id: kes
    name: Kęs kanapki
    text: 'Rozdrobniony i nawilżony kęs przesuwa się przez cały przewód pokarmowy. Po drodze zmienia się w papkę, a na końcu w kał.'
  - id: jama-ustna
    name: Jama ustna
    text: '**Zęby** rozdrabniają pokarm, **język** miesza go i formuje kęs, a ślina go nawilża. Tu zaczyna się trawienie skrobi.'
  - id: slinianki
    name: Ślinianki
    text: 'Trzy pary gruczołów. Wydzielają **ślinę** z enzymem trawiącym skrobię. Pokarm przez nie nie przechodzi – ślina spływa przewodami do jamy ustnej.'
  - id: gardlo
    name: Gardło
    text: 'Skrzyżowanie drogi pokarmu i powietrza. Stąd kęs trafia do przełyku.'
  - id: naglosnia
    name: Nagłośnia
    text: 'Elastyczna chrząstka. Podczas połykania zamyka wejście do krtani i chroni drogi oddechowe przed zakrztuszeniem.'
  - id: przelyk
    name: Przełyk
    text: 'Rura o długości ok. 25 cm. **Ruchy perystaltyczne** jego ściany wyciskają kęs do żołądka – niezależnie od grawitacji.'
  - id: zoladek
    name: Żołądek
    text: 'Umięśniony worek w kształcie litery J. Miesza pokarm z sokiem żołądkowym: kwas solny zabija większość drobnoustrojów, a enzym zaczyna trawić białka. Ścianę chroni gruba warstwa **śluzu**.'
  - id: watroba
    name: Wątroba
    text: 'Największy gruczoł w ciele (ok. 1,5 kg), pod prawymi żebrami. Wytwarza **żółć**, która rozbija tłuszcz na drobne kropelki.'
  - id: pecherzyk
    name: Pęcherzyk żółciowy
    text: 'Mały woreczek pod wątrobą, w którym gromadzi się żółć. Przewodem żółć spływa do dwunastnicy.'
  - id: trzustka
    name: Trzustka
    text: 'Leży tuż za żołądkiem. **Sok trzustkowy** zobojętnia kwaśną papkę i dostarcza enzymów trawiących węglowodany, białka i tłuszcze.'
  - id: dwunastnica
    name: Dwunastnica
    text: 'Początek jelita cienkiego (ok. 25–30 cm). Uchodzą do niej przewody z wątroby i trzustki.'
  - id: jelito-cienkie
    name: Jelito cienkie
    text: 'Najdłuższy odcinek (ok. 5–6 m), ciasno poskręcany. Tu kończy się trawienie i zachodzi główne **wchłanianie** składników odżywczych do krwi i limfy.'
  - id: jelito-grube
    name: Jelito grube
    text: 'Krótsze (ok. 1,5 m), ale szersze. Odzyskuje wodę i sole mineralne, formuje kał. Mieszkają w nim miliardy pożytecznych bakterii.'
  - id: odbyt
    name: Odbyt
    text: 'Koniec przewodu pokarmowego – tędy organizm usuwa kał.'
```

```callout
kind: definicja
title: Przewód pokarmowy a gruczoły trawienne
text: '**Przewód pokarmowy** to ciągły kanał (rura o różnej szerokości), przez który bezpośrednio przesuwa się jedzenie: jama ustna → gardło → przełyk → żołądek → jelito cienkie → jelito grube → odbyt. **Gruczoły trawienne** (**ślinianki**, **wątroba** i **trzustka**) leżą obok przewodu – pokarm **nigdy przez nie nie przechodzi**, ale wlewają do przewodu soki pomagające w trawieniu.'
```

```callout
kind: uwaga
title: Najczęstszy błąd na sprawdzianach
text: 'Kęs kanapki **nie wchodzi** do wątroby ani do trzustki! Te dwa narządy łączą się z dwunastnicą (początkiem jelita cienkiego) cienkimi przewodami, którymi spływają żółć i sok trzustkowy.'
```

## Stacja po stacji – cała trasa kęsa

Prześledźmy podróż naszej kanapki krok po kroku – od pierwszego kęsa aż do samego końca.

```steps
title: Podróż kanapki przez przewód pokarmowy
steps:
  - icon: 👄
    title: 1. Jama ustna – rozdrabnianie i pierwszy enzym
    text: '**Zęby** tną, rozrywają i rozcierają pokarm na drobne kawałki (im mniejsze kawałki, tym łatwiej potem działają soki trawienne). **Język** bada smak, miesza jedzenie i formuje kęs do połknięcia. Trzy pary **ślinianek** wydzielają ślinę, która nawilża kęs i zawiera enzym (amylazę ślinową) – już tutaj zaczyna się wstępne trawienie skrobi z pieczywa!'
  - icon: 🔀
    title: 2. Gardło i przełyk – sprytna klapka i ruchoma fala
    text: '**Gardło** to skrzyżowanie drogi pokarmu i powietrza. Podczas połykania elastyczna chrząstka – **nagłośnia** – zamyka wejście do krtani, chroniąc drogi oddechowe przed zakrztuszeniem. Kęs trafia do **przełyku** (ok. 25 cm). Mięśnie w jego ścianie kurczą się kolejno jak fala – to **ruchy perystaltyczne** (robaczkowe). Wyciskają one jedzenie w dół do żołądka jak pastę z tubki, niezależnie od grawitacji.'
  - icon: 🧪
    title: 3. Żołądek – kwaśna mieszalnia
    text: '**Żołądek** to umięśniony worek w kształcie litery J, w którym pokarm przebywa około 2–4 godzin. Mięśnie mieszają go na półpłynną papkę, a gruczoły w ścianie wydzielają sok żołądkowy. Zawiera on silny **kwas solny** (zabija większość drobnoustrojów z jedzenia i uaktywnia enzym) oraz enzym trawiący **białka** (z sera w naszej kanapce). Dlaczego kwas nie wypali dziury w żołądku? Bo od środka pokrywa go gruba, stale odnawiana warstwa **śluzu**!'
  - icon: 🌀
    title: 4. Jelito cienkie (z dwunastnicą) – główne centrum trawienia i wchłaniania
    text: 'Najdłuższy odcinek przewodu pokarmowego (ok. 5–6 m). Pierwsze 25–30 cm to **dwunastnica** – tu spływają soki z dwóch wielkich gruczołów: **wątroby** (daje **żółć**) i **trzustki** (daje sok trzustkowy ze wszystkimi najważniejszymi enzymami). W jelicie cienkim kończy się trawienie węglowodanów, białek i tłuszczów, a uwolnione składniki odżywcze **wchłaniają się** przez ścianę jelita do krwi i limfy.'
  - icon: 💧
    title: 5. Jelito grube – odzyskiwanie wody i finał podróży
    text: 'Krótsze (ok. 1,5 m), ale szersze niż jelito cienkie. Trafiają tu głównie woda, sole mineralne i niestrawione resztki (np. błonnik ze skórki pomidora i pełnoziarnistego chleba). Ściany jelita grubego **odzyskują wodę i sole mineralne** z powrotem do krwi, dzięki czemu organizm się nie odwadnia. Pozostała masa zagęszcza się w **kał**, który zostaje usunięty przez **odbyt**. Żyją tu także miliardy pożytecznych bakterii.'
done: Cała trasa znana!
```

## Dwaj wielcy pomocnicy: wątroba i trzustka

Bez współpracy **wątroby** i **trzustki** jelito cienkie nie poradziłoby sobie z dokładnym rozłożeniem posiłku. Każdy z tych gruczołów ma własną specjalność.

**Wątroba** to największy gruczoł w ciele człowieka – waży około $1{,}5\ \text{kg}$ i leży pod prawymi żebrami. W trawieniu jej najważniejszym zadaniem jest wytwarzanie **żółci** (magazynowanej w małym woreczku pod wątrobą – pęcherzyku żółciowym). Żółć **nie zawiera enzymów trawiennych**, ale robi coś bardzo sprytnego: rozbija duże krople tłuszczu na tysiące mikroskopijnych kropelek. Działa dokładnie tak samo jak płyn do mycia naczyń wlany na tłustą patelnię! Dzięki temu enzymy mogą łatwo dotrzeć do tłuszczu ze wszystkich stron.

**Trzustka** leży tuż za żołądkiem. Produkuje **sok trzustkowy**, który trafia do dwunastnicy i pełni dwie role: zobojętnia kwaśną papkę z żołądka (żeby nie uszkodziła jelita) oraz dostarcza zestaw silnych **enzymów** trawiących jednocześnie węglowodany, białka i tłuszcze.

| Narząd | Czy przechodzi tędy pokarm? | Najważniejsze zadanie w trawieniu |
|---|---|---|
| Jama ustna | tak | rozdrabnianie pokarmu zębami, nawilżanie śliną, początek trawienia skrobi |
| Ślinianki | nie (gruczoł) | wytwarzanie śliny z enzymem trawiącym skrobię |
| Gardło i przełyk | tak | skierowanie kęsa do przełyku (nagłośnia) i przesuwanie go ruchami perystaltycznymi |
| Żołądek | tak | mieszanie pokarmu, zabijanie bakterii kwasem solnym, początek trawienia białek |
| Wątroba | nie (gruczoł) | wytwarzanie żółci rozbijającej tłuszcz na drobne kropelki |
| Trzustka | nie (gruczoł) | wytwarzanie soku trzustkowego z enzymami trawiącymi węglowodany, białka i tłuszcze |
| Jelito cienkie | tak | dokończenie trawienia wszystkich składników i główne wchłanianie ich do krwi oraz limfy |
| Jelito grube | tak | wchłanianie wody i soli mineralnych, formowanie kału, dom dla bakterii jelitowych |

```callout
kind: ciekawostka
title: Skąd bierze się burczenie w brzuchu i dlaczego nie mówimy z pełnymi ustami?
text: 'Burczenie w brzuchu to dźwięk **ruchów perystaltycznych** żołądka i jelit, które przesuwają powietrze i soki trawienne, gdy przewód pokarmowy jest pusty – przypominając o jedzeniu. A dlaczego przy stole warto nie śmiać się ani nie mówić w trakcie przełykania? Ponieważ mówienie wymaga otwarcia krtani, a połykanie – jej zamknięcia przez **nagłośnię**. Gdy próbujesz robić obie rzeczy naraz, okruszek może wpaść do dróg oddechowych i wywołać gwałtowny kaszel.'
```

```callout
kind: zapamietaj
title: Zęby to pierwszy warsztat trawienia mechanicznego
text: 'Człowiek ma cztery rodzaje zębów o różnych kształtach: **siekacze** odgryzają kęsy, **kły** rozrywają twardsze włókna, a **przedtrzonowce i trzonowce** dokładnie rozcierają pokarm. Dokładne przeżucie każdego kęsa sprawia, że w żołądku i jelicie enzymy mają wielokrotnie większą powierzchnię do działania – trawienie jest wtedy szybsze i lżejsze dla brzucha.'
```

## Poćwicz i sprawdź w praktyce

```flashcards
title: Szybka powtórka narządów – kliknij, aby sprawdzić
cards:
  - { front: 'Ślinianki', back: 'Gruczoły uchodzące do jamy ustnej. Produkują ślinę, która nawilża kęs i zaczyna wstępne trawienie skrobi.' }
  - { front: 'Nagłośnia', back: 'Elastyczna chrząstka w gardle – podczas połykania zamyka wejście do krtani, chroniąc drogi oddechowe.' }
  - { front: 'Dwunastnica', back: 'Pierwszy odcinek jelita cienkiego (ok. 25–30 cm), do którego uchodzą przewody z wątroby (żółć) i trzustki (sok trzustkowy).' }
  - { front: 'Żółć', back: 'Płyn wytwarzany w wątrobie i magazynowany w pęcherzyku żółciowym. Nie zawiera enzymów – rozbija tłuszcze na mikroskopijne kropelki.' }
```

```order
task: 'Ułóż odcinki przewodu pokarmowego w kolejności, w jakiej pokonuje je kęs kanapki.'
items:
  - 'jama ustna'
  - 'gardło'
  - 'przełyk'
  - 'żołądek'
  - 'dwunastnica i dalsza część jelita cienkiego'
  - 'jelito grube'
  - 'odbyt'
```

```match
title: Kto za co odpowiada w układzie pokarmowym?
pairs:
  - { left: 'nagłośnia', right: 'zamyka krtań podczas połykania, chroni przed zakrztuszeniem' }
  - { left: 'ruchy perystaltyczne przełyku', right: 'przesuwają kęs do żołądka falami skurczów' }
  - { left: 'śluz w żołądku', right: 'chroni ściany żołądka przed działaniem kwasu solnego' }
  - { left: 'żółć z wątroby', right: 'rozbija duże krople tłuszczu na drobne kropelki' }
  - { left: 'trzustka', right: 'dostarcza sok z enzymami trawiącymi białka, cukry i tłuszcze' }
  - { left: 'jelito grube', right: 'odzyskuje wodę i sole mineralne z niestrawionych resztek' }
```

```reveal
title: Proste doświadczenie w domu – słodki chleb
prompt: 'Weź kawałek zwykłego, niesłodkiego chleba lub bułki i żuj go powoli przez około minutę bez połykania. Co poczujesz pod koniec żucia i skąd bierze się ten smak?'
hint: 'Przypomnij sobie, co zawiera chleb i jaki enzym znajduje się w ślinie produkowanej w jamie ustnej.'
answer: 'Po około minucie chleb zacznie wydawać się **wyraźnie słodszy**. Pieczywo jest bogate w **skrobię** (węglowodan złożony, który nie ma słodkiego smaku). Enzym zawarty w ślinie – amylaza ślinowa – tnie długie łańcuchy skrobi na krótsze, słodkie w smaku cukry! To najlepszy dowód na to, że trawienie zaczyna się już w jamie ustnej.'
```

```reveal
title: Pytanie problemowe – dlaczego można jeść w kosmosie?
prompt: 'Astronauci na Międzynarodowej Stacji Kosmicznej unoszą się w stanie nieważkości, gdzie nic samo nie spada „w dół”. Mimo to bez problemu połykają jedzenie, a pokarm dociera do ich żołądków i jelit. Dzięki jakiemu mechanizmowi jest to możliwe?'
hint: 'Pomyśl, co napędza przesuwanie pokarmu w ścianach przełyku i jelit.'
answer: 'Dzięki **ruchom perystaltycznym** (robaczkowym). Mięśnie gładkie w ścianach przełyku i jelit kurczą się rytmicznie falami za kęsem pokarmu i aktywnie przepychają go dalej. Grawitacja tylko lekko pomaga, ale nie jest konieczna – dlatego przewód pokarmowy działa sprawnie także w kosmosie albo podczas leżenia.'
```

## Sprawdź się

```quiz
title: Pięć pytań o drogę pokarmu
questions:
  - question: 'Przez które narządy NIE przechodzi bezpośrednio kęs pokarmu?'
    multiple: true
    options:
      - { text: 'wątroba', correct: true }
      - { text: 'trzustka', correct: true }
      - { text: 'ślinianki', correct: true }
      - { text: 'dwunastnica', feedback: 'Dwunastnica to pierwszy odcinek jelita cienkiego – pokarm przechodzi przez nią prosto z żołądka.' }
      - { text: 'przełyk', feedback: 'Przełyk jest częścią przewodu pokarmowego – łączy gardło z żołądkiem.' }
  - question: 'Co chroni ściany żołądka przed samotrawieniem pod wpływem kwasu solnego i enzymów?'
    options:
      - { text: 'Gruba, stale odnawiana warstwa śluzu wyścielająca żołądek od wewnątrz.', correct: true }
      - { text: 'Żółć spływająca z wątroby prosto do żołądka.', feedback: 'Żółć trafia do dwunastnicy, nie do żołądka.' }
      - { text: 'To, że kwas solny w żołądku jest bardzo słaby i nieszkodliwy.', feedback: 'Kwas solny w żołądku jest silny – skutecznie zabija większość bakterii z pokarmu.' }
  - question: 'Jaką rolę pełni żółć produkowana przez wątrobę?'
    options:
      - { text: 'Rozbija duże krople tłuszczu na drobne kropelki, ułatwiając pracę enzymom.', correct: true }
      - { text: 'Trawi skrobię już w jamie ustnej.', feedback: 'Skrobię w jamie ustnej zaczyna trawić ślina ze ślinianek.' }
      - { text: 'Odzyskuje wodę z resztek pokarmowych w jelicie grubym.', feedback: 'To zadanie ścian jelita grubego.' }
  - question: 'Który odcinek przewodu pokarmowego jest głównym miejscem dokończenia trawienia i wchłaniania składników odżywczych?'
    options:
      - { text: 'jelito cienkie', correct: true }
      - { text: 'żołądek', feedback: 'W żołądku zaczyna się głównie trawienie białek, a wchłanianie jest tam minimalne.' }
      - { text: 'jelito grube', feedback: 'Jelito grube wchłania przede wszystkim wodę i sole mineralne z resztek.' }
  - question: 'Dlaczego nie warto rozmawiać ani śmiać się podczas połykania pokarmu?'
    options:
      - { text: 'Nagłośnia może nie zdążyć szczelnie zamknąć krtani i pokarm wpadnie do dróg oddechowych.', correct: true }
      - { text: 'Ślinianki przestają wtedy produkować ślinę.', feedback: 'Głównym zagrożeniem jest zakrztuszenie w gardle, gdzie krzyżują się drogi pokarmowa i oddechowa.' }
      - { text: 'Zatrzymują się ruchy perystaltyczne w żołądku.', feedback: 'Problem dotyczy zamknięcia wejścia do krtani w gardle.' }
```

## Podsumowanie

- **Układ pokarmowy** tworzą **przewód pokarmowy** (przez który przechodzi pokarm) oraz **gruczoły trawienne** (ślinianki, wątroba, trzustka), które dostarczają do niego soki trawienne.
- Kolejność odcinków przewodu pokarmowego: **jama ustna → gardło → przełyk → żołądek → jelito cienkie (z dwunastnicą) → jelito grube → odbyt**.
- **Nagłośnia** chroni przed zakrztuszeniem, a **ruchy perystaltyczne** przesuwają pokarm niezależnie od pozycji ciała.
- W **żołądku** kwas solny zabija drobnoustroje, zaczyna się trawienie białek, a ścianę przed samotrawieniem chroni gruba warstwa **śluzu**.
- W **jelicie cienkim** przy udziale **żółci z wątroby** (rozbija tłuszcze) i **soku z trzustki** kończy się trawienie i zachodzi główne **wchłanianie** składników odżywczych.
- **Jelito grube** odzyskuje z resztek wodę i sole mineralne oraz formuje kał.
