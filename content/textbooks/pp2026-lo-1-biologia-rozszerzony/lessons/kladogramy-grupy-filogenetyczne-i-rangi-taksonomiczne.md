---
title: Kladogramy, grupy filogenetyczne i hierarchia taksonomiczna
requirements: ["V.1", "V.2", "V.3"]
minutes: 45
status: recenzja
goals:
  - 'odczytasz pokrewieństwo ewolucyjne organizmów z kladogramu na podstawie położenia najbliższego wspólnego przodka,'
  - 'odróżnisz na drzewie filogenetycznym grupy monofiletyczne, parafiletyczne i polifiletyczne,'
  - 'wykażesz, dlaczego współczesna systematyka opiera się na filogenezie, a nie wyłącznie na podobieństwie zewnętrznym,'
  - 'uporządkujesz hierarchicznie podstawowe rangi taksonomiczne oraz zapiszesz poprawną nazwę gatunkową.'
keywords: [kladogram, drzewo filogenetyczne, filogeneza, klad, grupa monofiletyczna, grupa parafiletyczna, grupa polifiletyczna, rangi taksonomiczne, domena, nomenklatura binominalna]
---

## Kto jest bliższym krewnym krokodyla – jaszczurka czy ptak?

Na pierwszy rzut oka krokodyl i jaszczurka wyglądają jak bliscy kuzyni – oba mają łuski, cztery łapy i zmienną temperaturę ciała, podczas gdy ptak ma pióra i skrzydła. Tymczasem badania DNA oraz skamieniałości pokazują zaskakujący fakt: krokodyl jest bliżej spokrewniony z wróblem niż z jaszczurką. Podobne drzewa pokrewieństwa wykorzystują dziś lekarze i epidemiolodzy, śledząc pochodzenie nowych wariantów wirusów.

Odróżnienie prawdziwego pokrewieństwa od mylącego podobieństwa wyglądu pozwala zrozumieć historię ewolucji i sens współczesnej klasyfikacji gatunków. Umiejętność czytania drzew pokrewieństwa i rang taksonomicznych przyda Ci się we wszystkich kolejnych lekcjach – od wirusów, bakterii i protistów aż po rośliny i zwierzęta.

```recap
title: Zanim zaczniesz – przypomnij sobie podział komórek i królestw
prompt: Otwórz wybraną kartę, aby odświeżyć podstawy sprzed lekcji o systematyce filogenetycznej.
tabs:
  - label: Komórki prokariotyczne i eukariotyczne
    text: 'Organizmy komórkowe różnią się obecnością jądra komórkowego, budową ściany komórkowej oraz organelli półautonomicznych powstałych na drodze endosymbiozy.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: 'Wróć do lekcji o porównaniu komórek'
  - label: Tradycyjny podział na królestwa
    text: 'W szkole podstawowej rozpoznaje się organizmy na podstawie widocznych cech komórki i sposobu odżywiania, dzieląc je na bakterie, protisty, grzyby, rośliny i zwierzęta.'
    link: /lekcja/pp2025-sp-5-biologia/krolestwa-organizmow
    linkLabel: 'Wróć do lekcji o królestwach organizmów'
```

## Jak poprawnie czytać kladogram?

Współczesna systematyka nie grupuje organizmów wyłącznie według wyglądu, lecz odtwarza ich **filogenezę**, czyli rzeczywistą historię rodową i pokrewieństwo ewolucyjne. To pokrewieństwo przedstawia się na **drzewie filogenetycznym**, a jego schematyczną wersją pokazującą kolejność rozdzielania się linii ewolucyjnych jest **kladogram**.

Kladogram nie jest więc „drabiną postępu” od organizmów gorszych do lepszych i nie pokazuje, że jedna współczesna grupa wyewoluowała z innej współczesnej grupy. Wskazuje wyłącznie, jak dawno dane linie miały wspólnego wymarłego przodka.

Spójrz na poniższy kladogram pięciu grup kręgowców (czas biegnie od podstawy drzewa ku górze):

```text
  Płazy     Ssaki     Jaszczurki    Krokodyle    Ptaki
    \         \            \            \         /
     \         \            \            \_______/  ← węzeł C (wspólny przodek krokodyli i ptaków)
      \         \            \               /
       \         \            \_____________/       ← węzeł B (wspólny przodek gadów i ptaków)
        \         \                  /
         \         \________________/               ← węzeł A (wspólny przodek owodniowców)
          \                /
           \______________/                         ← korzeń (wspólny przodek czworonogów)
```

W czytaniu kladogramu obowiązują trzy żelazne reguły:

- **Każdy węzeł (rozgałęzienie)** oznacza ostatniego wspólnego przodka wszystkich grup leżących powyżej tego punktu.
- **Stopień pokrewieństwa** zależy wyłącznie od tego, jak „młody” (położony wyżej, bliżej wierzchołków) jest najbliższy wspólny przodek dwóch grup. Krokodyle i ptaki dzielą węzeł C, natomiast krokodyle i jaszczurki dopiero starszy węzeł B – dlatego krokodyle są bliżej spokrewnione z ptakami.
- **Kolejność napisów na górze nie ma znaczenia.** Każdą gałąź można obrócić wokół jej węzła jak ramiona wiszącej karuzeli. Gdybyśmy zamienili miejscami krokodyle i ptaki wokół węzła C, drzewo pokazywałoby dokładnie to samo pokrewieństwo!

```callout
kind: definicja
title: Cechy pierwotne i cechy pochodne (synapomorfie)
text: 'Do budowania kladogramów służą wspólne cechy pochodne, zwane **synapomorfiami**, które pojawiły się u wspólnego przodka danej grupy i przeszły na jego potomków (np. obecność owodni w węźle A). Sama obecność kręgosłupa jest dla owodniowców cechą pierwotną (**plezjomorfią**), więc nie pozwala rozstrzygnąć pokrewieństwa między ssakami a ptakami.'
```

```scene
model: biologia/czytanie-drzewa
title: Czy obrót gałęzi zmienia pokrewieństwo?
experiment: Wskaż najbliższego krewnego ptaka na obu rysunkach. Wróć po gałęziach do pierwszego wspólnego punktu.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Drzewo
    value: 0
    options:
      - label: Układ A
        value: 0
      - label: Obrót
        value: 1
      - label: Wspólny węzeł
        value: 2
steps:
  - title: Trzy końce
    text: Zacznij od ptaka. Prowadź palec w lewo do pierwszego rozgałęzienia. Do której drugiej nazwy możesz stąd dotrzeć, nie cofając się już dalej?
    state:
      wartosc: 0
  - title: Zamiana kolejności
    text: Dwie końcówki zamieniły się miejscami. Ptak jest teraz na kartce bliżej jaszczurki. Spróbuj ponownie odszukać jego najbliższego krewnego, zanim włączysz sprawdzenie.
    state:
      wartosc: 1
  - title: Najmłodszy wspólny przodek
    text: Wyróżnione linie ptaka i krokodyla spotykają się w jednym punkcie. Żeby dotrzeć do wspólnego przodka z jaszczurką, trzeba cofnąć się o jeszcze jedno rozgałęzienie.
    state:
      wartosc: 2
```

## Grupy monofiletyczne, parafiletyczne i polifiletyczne

Współczesna klasyfikacja biologiczna dąży do tego, aby każda wyróżniana grupa (takson) odpowiadała rzeczywistej gałęzi drzewa życia. Na podstawie kladogramu dzielimy grupy organizmów na trzy typy.

```steps
title: Trzy typy grup na drzewie filogenetycznym
steps:
  - icon: ✅
    title: 1. Grupa monofiletyczna (klad)
    text: 'Obejmuje wspólnego przodka oraz **wszystkich** jego potomków i nie pomija żadnej wywodzącej się od niego gałęzi. Można ją odciąć od kladogramu jednym cięciem (np. krokodyle z ptakami od węzła C). Tylko klady są naturalnymi taksonami.'
  - icon: ⚠️
    title: 2. Grupa parafiletyczna
    text: 'Zawiera wspólnego przodka, lecz **nie obejmuje wszystkich jego potomków**, bo pomija silnie zmienione gałęzie. Przykładem są tradycyjne „gady” (bez ptaków) oraz tradycyjne „protisty” (eukarionty bez roślin, grzybów i zwierząt).'
  - icon: ❌
    title: 3. Grupa polifiletyczna
    text: 'Łączy niespokrewnione gałęzie **bez ich najbliższego wspólnego przodka**, zwykle na podstawie podobieństwa z **konwergencji** (niezależnego przystosowania do podobnego środowiska). Przykładem są „kręgowce stałocieplne” (ssaki i ptaki bez gadów).'
done: Rozróżniam trzy typy grup
```

```callout
kind: uwaga
title: Dlaczego systematyka nie opiera się na samym wyglądzie?
text: 'Podobieństwo zewnętrzne bywa wynikiem przystosowania niespokrewnionych grup do tego samego środowiska (np. opływowe ciało delfina i rekina albo skrzydła nietoperza i ptaka). Dopiero analiza cech pochodnych oraz sekwencji DNA i białek ujawnia prawdziwe pokrewieństwo ewolucyjne i pozwala zastępować sztuczne grupy naturalnymi kladami.'
```

## Tradycyjny klucz a współczesne domeny życia

Przez dziesięciolecia organizmy dzielono na pięć królestw (bakterie, protisty, grzyby, rośliny, zwierzęta) na podstawie widocznych cech komórkowych. Sprawdź w interaktywnym kluczu, jak działają takie kryteria fenotypowe, a następnie porównaj je ze współczesnym podziałem na trzy domeny.

```scene
model: biologia/krolestwa-organizmow
title: Klucz fenotypowy a grupy filogenetyczne
caption: 'Interaktywny klucz rozróżnia pięć tradycyjnych królestw na podstawie cech komórki (jądro, chloroplasty, ściana komórkowa, liczba komórek). Przejdź przez kroki i zwróć uwagę, które z tych grup nie są kladami we współczesnej systematyce.'
height: 500
start: steps
params: { okaz: auto, sciezka: '' }
steps:
  - title: Pierwsze rozgałęzienie – obecność jądra komórkowego
    text: 'Klucz zaczyna od najstarszej cechy komórkowej: obecności jądra. Komórki bez jądra trafiają do prokariontów (w kluczu oznaczonych jako bakterie), jednak badania rRNA wykazały, że prokarionty tworzą **dwie odrębne domeny: Bakterie i Archeowce**.'
    state: { okaz: auto, sciezka: '' }
    focus: pytanie
  - title: Dlaczego „protisty” są grupą parafiletyczną?
    text: 'Spójrz na **euglenę** i **pantofelka**. W tradycyjnym kluczu oba organizmy trafiają do „protistów”, ponieważ są jednokomórkowymi eukariontami. Filogenetycznie to sztuczny worek obejmujący eukarionty, z których wykluczono rośliny, grzyby i zwierzęta.'
    state: { okaz: pantofelek, sciezka: z-jadrem/cudzozywny/sciana-nie/jedna-c }
    focus: wynik
  - title: Sprawdź samodzielnie inny okaz
    text: 'Wybierz z listy dowolny okaz (np. drożdże albo sinicę) i oznacz go krok po kroku. Zastanów się, które cechy użyte w kluczu wynikają z pokrewieństwa, a które mogły pojawić się wielokrotnie w toku ewolucji.'
    state: { okaz: drozdze, sciezka: '' }
    focus: okaz
parts:
  - id: okaz
    name: Badany organizm
    text: 'Przedstawiciele różnych grup organizmów wraz z powiększeniem ich komórek.'
  - id: pytanie
    name: Pytanie klucza dychotomicznego
    text: 'Każde pytanie dzieli zbiór na dwie rozłączne grupy według jednej cechy diagnostycznej.'
  - id: wynik
    name: Rozpoznana grupa
    text: 'Wynik tradycyjnej klasyfikacji pięciokrólestwowej – punkt wyjścia do dyskusji o filogenezie.'
controls:
  - id: okaz
    label: Okaz do oznaczenia
    type: choice
    value: auto
    options:
      - { value: auto, label: 'Wszystkie (przegląd)' }
      - { value: jogurt, label: 'Bakterie z jogurtu' }
      - { value: sinica, label: 'Sinica' }
      - { value: pantofelek, label: 'Pantofelek' }
      - { value: euglena, label: 'Euglena zielona' }
      - { value: drozdze, label: 'Drożdże' }
      - { value: borowik, label: 'Borowik' }
      - { value: mech, label: 'Mech' }
      - { value: biedronka, label: 'Biedronka' }
```

Współczesny system klasyfikacji dzieli wszystkie organizmy komórkowe na **trzy domeny**: **Bakterie (*Bacteria*)**, **Archeowce (*Archaea*)** oraz **Eukarionty (*Eucarya*)**. W obrębie eukariontów zamiast sztucznego królestwa protistów wyróżnia się wielkie klady zwane **supergrupami** (np. *Archaeplastida* obejmująca zielenice, krasnorosty i rośliny lądowe oraz *Opisthokonta* łącząca grzyby i zwierzęta).

## Hierarchia rang taksonomicznych i nazewnictwo gatunków

Aby uporządkować ponad dwa miliony opisanych gatunków, biologia stosuje hierarchiczny system **rang taksonomicznych** (kategorii systematycznych). Każda niższa ranga mieści się w obrębie rangi wyższej.

Zwróć uwagę na jedną ważną różnicę terminologiczną między zoologią a botaniką i mikologią (nauką o grzybach):

| kolejność (od najszerszej) | ranga u zwierząt | ranga u roślin i grzybów | przykład – wilk szary | przykład – sosna zwyczajna |
|---|---|---|---|---|
| 1 | **domena** | **domena** | Eukarionty (*Eucarya*) | Eukarionty (*Eucarya*) |
| 2 | **królestwo** | **królestwo** | Zwierzęta (*Animalia*) | Rośliny (*Plantae*) |
| 3 | **typ** | **gromada** | Strunowce (*Chordata*) | Nagonasienne (*Pinophyta*) |
| 4 | **gromada** | **klasa** | Ssaki (*Mammalia*) | Iglaste (*Pinopsida*) |
| 5 | **rząd** | **rząd** | Drapieżne (*Carnivora*) | Sosnowce (*Pinales*) |
| 6 | **rodzina** | **rodzina** | Psowate (*Canidae*) | Sosnowate (*Pinaceae*) |
| 7 | **rodzaj** | **rodzaj** | Wilk (*Canis*) | Sosna (*Pinus*) |
| 8 | **gatunek** | **gatunek** | wilk szary (*Canis lupus*) | sosna zwyczajna (*Pinus sylvestris*) |

Od czasów Karola Linneusza każdy gatunek nosi uniwersalną, dwuczłonową nazwę łacińską (**nomenklatura binominalna**). Pierwszy wyraz to nazwa **rodzaju** (pisana wielką literą, np. *Canis*), a drugi to **epitet gatunkowy** (pisany małą literą, np. *lupus*). W druku nazwy łacińskie gatunków i rodzajów zapisujemy kursywą.

```reveal
title: 'Zadanie maturalne: analiza kladogramu kręgowców'
prompt: 'Przeanalizuj kladogram czworonogów z początku lekcji (Płazy, Ssaki, Jaszczurki, Krokodyle, Ptaki). W podpunkcie (a) uzasadnij, czy grupa obejmująca wyłącznie płazy i jaszczurki jest monofiletyczna, parafiletyczna czy polifiletyczna. W podpunkcie (b) uporządkuj rangi taksonomiczne dla człowieka od najmniejszej do największej: rząd, gatunek, domena, typ, rodzina, królestwo, rodzaj, gromada.'
hint: 'W podpunkcie (a) sprawdź, czy najbliższy wspólny przodek płazów i jaszczurek leży na samym korzeniu kladogramu i czy obejmuje również ssaki, krokodyle oraz ptaki.'
steps:
  - label: 'Podpunkt (a) – znalezienie wspólnego przodka płazów i jaszczurek'
    eq: '\text{najbliższy wspólny przodek(płazy, jaszczurki)} = \text{korzeń drzewa}'
    op: 'Sprawdzenie wszystkich potomków tego węzła'
    why: 'Z korzenia drzewa wywodzą się płazy, ssaki, jaszczurki, krokodyle i ptaki – czyli wszystkie czworonogi.'
  - label: 'Ocena typu grupy (płazy + jaszczurki)'
    eq: '\text{grupa pomija ssaki, krokodyle i ptaki oraz nie zawiera wspólnego przodka z pominiętych linii}'
    note: 'Jeśli grupa obejmuje tylko dwie niepołączone ze sobą gałęzie bez ich wspólnego przodka (dobrane np. na podstawie zmiennocieplności), ma charakter **polifiletyczny** (a po włączeniu przodka bez pozostałych potomków byłaby parafiletyczna).'
  - label: 'Podpunkt (b) – rangi od najwęższej do najszerszej (u zwierząt)'
    eq: '\text{gatunek} < \text{rodzaj} < \text{rodzina} < \text{rząd} < \text{gromada} < \text{typ} < \text{królestwo} < \text{domena}'
    note: 'Pamiętaj, że u zwierząt typ stoi wyżej niż gromada.'
final: '\text{(a) grupa polifiletyczna (bez wspólnego przodka) / nie-monofiletyczna}, \quad \text{(b) gatunek } \rightarrow \text{ domena}'
result: 'Sprawdzając typ grupy na kladogramie, zawsze najpierw wskaż najbliższego wspólnego przodka wszystkich jej członków, a potem zweryfikuj, czy uwzględniono każdego jego potomka.'
```

## Sprawdź się

```quiz
title: Kladogramy i systematyka
questions:
  - question: 'Na kladogramie czworonogów węzeł C łączy krokodyle z ptakami, a starszy węzeł B łączy tę parę z jaszczurkami. Który wniosek jest poprawny?'
    options:
      - text: 'Krokodyle są bliżej spokrewnione ewolucyjnie z ptakami niż z jaszczurkami.'
        correct: true
      - text: 'Krokodyle są przodkami współczesnych ptaków.'
        feedback: 'Żadna współczesna grupa na wierzchołkach kladogramu nie jest przodkiem innej współczesnej grupy – krokodyle i ptaki mają jedynie wspólnego wymarłego przodka w węźle C.'
      - text: 'Krokodyle są bliżej spokrewnione z jaszczurkami, ponieważ mają z nimi wspólne łuski.'
        feedback: 'Łuski są cechą starszą (plezjomorfią), a o bliższym pokrewieństwie rozstrzyga młodszy wspólny przodek w węźle C.'
    explanation: 'O bliskości pokrewieństwa decyduje położenie najbliższego wspólnego przodka – węzeł C (krokodyle + ptaki) jest młodszy niż węzeł B (wszystkie gady i ptaki).'
  - question: 'Jaką grupą filogenetyczną są tradycyjne „gady” (obejmujące żółwie, jaszczurki, węże i krokodyle wraz z ich wspólnym przodkiem, lecz z wykluczeniem ptaków)?'
    options:
      - text: 'grupą parafiletyczną'
        correct: true
      - text: 'grupą monofiletyczną'
        feedback: 'Grupa monofiletyczna musi obejmować WSZYSTKICH potomków wspólnego przodka, a tutaj celowo pominięto ptaki.'
      - text: 'grupą polifiletyczną'
        feedback: 'Grupa polifiletyczna nie zawiera najbliższego wspólnego przodka swoich członków (np. ptaki + ssaki).'
    explanation: 'Tradycyjne gady zawierają wspólnego przodka, lecz wykluczają jedną linię jego potomków (ptaki), co stanowi podręcznikową definicję grupy parafiletycznej.'
  - question: 'Która z poniższych grup organizmów jest grupą polifiletyczną?'
    options:
      - text: 'zwierzęta stałocieplne (ptaki i ssaki), bez uwzględnienia gadów i ich wspólnego przodka'
        correct: true
      - text: 'wszystkie ssaki wraz z ich wspólnym przodkiem'
        feedback: 'Ssaki wraz ze swoim wspólnym przodkiem obejmują wszystkich jego potomków, więc są grupą monofiletyczną (kladem).'
      - text: 'ryby (bez płazów, gadów, ptaków i ssaków, ale ze wspólnym przodkiem kręgowców)'
        feedback: 'Ryby z wspólnym przodkiem, ale bez czworonogów, to grupa parafiletyczna.'
    explanation: 'Stałocieplność powstała niezależnie u ssaków i u ptaków (konwergencja), więc połączenie tych dwóch linii bez ich wspólnego przodka tworzy grupę polifiletyczną.'
  - question: 'Który szereg przedstawia prawidłową kolejność rang taksonomicznych u roślin – od rangi najszerszej do najwęższej?'
    options:
      - text: 'domena → królestwo → gromada → klasa → rząd → rodzina → rodzaj → gatunek'
        correct: true
      - text: 'domena → królestwo → typ → gromada → rząd → rodzina → rodzaj → gatunek'
        feedback: 'Kolejność „typ → gromada” dotyczy zwierząt; u roślin i grzybów pod królestwem stoi gromada, a niżej klasa.'
      - text: 'królestwo → domena → gromada → rodzina → rząd → klasa → rodzaj → gatunek'
        feedback: 'Domena jest rangą nadrzędną nad królestwem, a rząd obejmuje rodziny, nie odwrotnie.'
    explanation: 'U roślin i grzybów hierarchia od najszerszej do najwęższej rangi to: domena, królestwo, gromada, klasa, rząd, rodzina, rodzaj, gatunek.'
```

## Podsumowanie

- **Kladogram** odzwierciedla kolejność rozdzielania się linii ewolucyjnych: bliżej spokrewnione są te taksony, które mają młodszego (położonego wyżej) **najbliższego wspólnego przodka**.
- **Grupa monofiletyczna (klad)** obejmuje przodka i wszystkich jego potomków, **parafiletyczna** pomija część potomków (np. gady bez ptaków), a **polifiletyczna** łączy niespokrewnione linie bez ich wspólnego przodka (np. zwierzęta stałocieplne).
- Współczesna systematyka opiera się na **filogenezie** (wspólnych cechach pochodnych i danych molekularnych) oraz dzieli świat komórkowy na trzy domeny: **Bakterie**, **Archeowce** i **Eukarionty**.
- Podstawowa hierarchia rang od najszerszej to: **domena → królestwo → typ (zwierzęta) / gromada (rośliny, grzyby) → gromada (zwierzęta) / klasa (rośliny, grzyby) → rząd → rodzina → rodzaj → gatunek**.
