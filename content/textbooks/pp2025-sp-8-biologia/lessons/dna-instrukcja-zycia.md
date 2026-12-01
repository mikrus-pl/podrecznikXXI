---
title: 'DNA i mutacje: wspólny język wszystkich komórek'
requirements: ["V.1", "V.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jaką rolę pełni DNA w komórkach wszystkich organizmów,'
  - 'opiszesz, czym jest mutacja i dlaczego mutacje mogą być neutralne, szkodliwe lub korzystne,'
  - 'odróżnisz zmienność genetyczną (mutacyjną) od zmienności środowiskowej na przykładach z życia,'
  - 'wyjaśnisz, jak oba rodzaje zmienności wpływają na różnorodność organizmów.'
keywords: [DNA, kwas deoksyrybonukleinowy, informacja genetyczna, mutacja, zmienność genetyczna, zmienność środowiskowa, różnorodność organizmów]
---

## Ten sam alfabet w liściu, bakterii i człowieku

Spójrz na trzy zupełnie różne organizmy: mikroskopijną bakterię w kubeczku jogurtu, wysoki dąb za oknem i psa biegnącego po parku. Wydaje się, że nie łączy ich prawie nic. A jednak w każdej komórce każdego z nich kryje się instrukcja napisana **dokładnie tym samym alfabetem**.

Tą instrukcją jest **DNA**. Skąd młoda komórka liścia „wie”, jak wytworzyć zielony chlorofil, a komórka trzustki człowieka – jak zbudować insulinę? Właśnie dzięki zapisowi w DNA.

Z drugiej strony popatrz na dwie osoby ze swojej klasy – albo na dwa liście zerwane z jednego krzewu bzu. Choć należą do tego samego gatunku, różnią się od siebie. Na tej lekcji sprawdzisz, skąd biorą się te różnice: kiedy wynikają ze zmian w samym zapisie DNA, a kiedy rzeźbi je wyłącznie środowisko.

## Czym właściwie jest DNA?

Nazwa **DNA** to skrót od pełnej nazwy chemicznej: **kwas deoksyrybonukleinowy**. Nie musisz się jej obawiać – najważniejsze jest to, jak ta cząsteczka działa.

Najpierw zobacz, jaki kształt ma ta cząsteczka.

```scene
model: biologia/dna-z-czastek
title: Podwójna helisa – i ta sama drabina po rozkręceniu
caption: 'Rysunek z cząstek światła – możesz go złapać i obrócić. Pokazuje 24 szczeble; prawdziwa cząsteczka DNA ma ich miliony.'
height: 460
steps:
  - title: Skręcona jak schody
    text: 'Tak wygląda fragment DNA: **dwie nici** okręcone wokół siebie jak kręcone schody. Ten kształt nazywa się **podwójną helisą**. Między nićmi biegną **szczeble**.'
    state: { ksztalt: dna }
  - title: Rozkręć ją w myślach
    text: 'Po rozkręceniu helisy zostaje **drabina**: dwa boki i szczeble. Każdy szczebel składa się z dwóch połówek, które do siebie pasują. Tak rozprostowaną drabinę zobaczysz w następnym modelu – łatwiej z niej czytać zapis.'
    state: { ksztalt: dna-drabina }
```

```scene
model: biologia/dna-i-mutacje
title: Od chromosomu do cechy
caption: 'Model bardzo uproszczony: drabinę DNA rozprostowano, pokazano 12 szczebli z milionów, a prawdziwy gen ma tysiące liter. Kolory liter są umowne.'
height: 460
start: steps
params: { widok: 1, mutacja: brak, przyklad: barwnik, klikanie: false }
steps:
  - title: Zajrzyj do środka
    text: 'W jądrze komórki DNA jest ciasno nawinięte na białka. Taki pakunek to **chromosom** – poznasz go bliżej na następnej lekcji. Ramka pokazuje maleńki kawałek, który oglądasz w powiększeniu.'
    focus: chromosom
    state: { widok: 1, mutacja: brak }
  - title: Dwie nici jak drabina
    text: 'W powiększeniu widać **dwie długie nici** połączone szczeblami. W komórce ta drabina jest skręcona w **podwójną helisę** – tutaj rozprostowano ją, żeby łatwiej było czytać.'
    focus: nici
    state: { widok: 1, mutacja: brak }
  - title: Cztery litery
    text: 'Każdy szczebel to dwie cegiełki. Są tylko cztery rodzaje: **A**, **T**, **G** i **C**. Przeczytaj górną nić od lewej – to właśnie zapis w DNA.'
    state: { widok: 2, mutacja: brak }
  - title: Litery chodzą parami
    text: 'Porównaj górną nić z dolną. Naprzeciw **A** zawsze stoi **T**, a naprzeciw **G** zawsze **C**. Dzięki temu z jednej nici komórka potrafi odtworzyć drugą, gdy kopiuje DNA przed podziałem.'
    focus: pary-zasad
    state: { widok: 2, mutacja: brak }
  - title: Gen, czyli jeden przepis
    text: 'Zaznaczony odcinek to **gen**: przepis na jedno białko. Tak jak z tych samych liter układasz różne słowa, tak inna kolejność liter daje przepis na inne białko.'
    focus: gen
    state: { widok: 3, mutacja: brak }
  - title: Białko daje cechę
    text: 'Według przepisu komórka składa **białko**. To białko pomaga wytwarzać brązowy barwnik w sierści, więc zając jest brązowy. Tak zapis w DNA zamienia się w **cechę**.'
    state: { widok: 3, mutacja: brak }
parts:
  - id: chromosom
    name: Chromosom
    text: 'Długa nić DNA ciasno nawinięta na białka. Ramka i przerywane linie pokazują, który kawałek oglądasz w powiększeniu.'
  - id: nici
    name: Dwie nici
    text: 'DNA ma **dwie nici** biegnące obok siebie jak boki drabiny. W komórce ta drabina jest jeszcze skręcona w podwójną helisę – tu ją rozprostowano.'
  - id: pary-zasad
    name: Pary liter
    text: 'Szczeble drabiny. Każdy tworzą dwie cegiełki: **A zawsze z T**, a **G zawsze z C**. Kolejność liter wzdłuż nici to zapis informacji genetycznej.'
  - id: gen
    name: Gen
    text: 'Odcinek DNA, który jest przepisem na jedno białko. Prawdziwy gen ma zwykle tysiące liter, a nie siedem.'
  - id: mutacja
    name: Mutacja
    text: 'Trwała zmiana w zapisie DNA – tutaj zamiana jednej litery. Druga litera ze szczebla zmienia się razem z nią, bo pary muszą do siebie pasować.'
  - id: bialko
    name: Białko
    text: 'Łańcuch zbudowany według przepisu z genu. O tym, jak białko działa, decyduje jego kształt.'
  - id: cecha
    name: Cecha
    text: 'To, co widać albo da się zmierzyć w organizmie: wynik pracy białek (a często także wpływu środowiska).'
controls:
  - { id: widok, label: Powiększenie, type: slider, min: 1, max: 3, step: 1, value: 1 }
```

Wyobraź sobie niezwykle długą książkę z przepisami, która opisuje, jak zbudować cały organizm i jak utrzymać przy życiu każdą jego komórkę. Zamiast 32 liter polskiego alfabetu DNA używa tylko **czterech cegiełek chemicznych**, oznaczanych w skrócie literami **A**, **T**, **C** i **G**. Dwie długie nici tych cegiełek łączą się jak szczeble drabiny i skręcają spiralnie w charakterystyczny kształt **podwójnej helisy**.

```callout
kind: definicja
title: DNA (kwas deoksyrybonukleinowy)
text: 'Cząsteczka zawierająca **informację genetyczną** – zapisaną instrukcję budowy i funkcjonowania organizmu. DNA występuje w komórkach **wszystkich** żywych organizmów: bakterii, grzybów, roślin i zwierząt.'
```

Kolejność liter wzdłuż nici DNA nie jest przypadkowa – to kod. Tak jak z tych samych liter można ułożyć różne słowa („las” i „sal”), tak różne odcinki DNA niosą instrukcje budowy różnych **białek**. A białka wykonują w komórce prawie całą pracę: budują tkanki, transportują tlen, przyspieszają reakcje chemiczne, bronią organizm przed drobnoustrojami i decydują o wielu cechach, np. o barwie oczu czy rodzaju barwnika w płatkach kwiatu.

```steps
title: Jak instrukcja z DNA zamienia się w cechę organizmu?
steps:
  - icon: 🧬
    title: Zapis w DNA
    text: 'W komórce znajduje się DNA z dokładną kolejnością czterech cegiełek (A, T, C, G). Wybrany fragment tej instrukcji to przepis na konkretne białko.'
  - icon: 🏭
    title: Budowa białka
    text: 'Na podstawie kopii przepisu rybosomy w komórce składają białko – na przykład enzym potrzebny do wytworzenia barwnika melaniny w skórze albo enzym trawienny w jelicie.'
  - icon: 🌿
    title: Widoczna cecha lub funkcja
    text: 'Działanie białek przekłada się na to, jak organizm wygląda i jak funkcjonuje – od koloru oczu po umiejętność wytwarzania chlorofilu w liściu.'
  - icon: 🔁
    title: Przekazanie dalej
    text: 'Przed każdym podziałem komórka kopiuje swoje DNA, żeby nowe komórki – a w rozmnażaniu także potomstwo – dostały kompletny zestaw instrukcji.'
done: Mechanizm jasny!
```

Gdzie dokładnie leży DNA? To zależy od typu komórki, ale zasada działania jest wszędzie taka sama:

| grupa organizmów | gdzie znajduje się DNA w komórce | co to oznacza |
|---|---|---|
| **bakterie** | swobodnie w cytoplazmie (obszar zwany nukleoidem), bez otoczki jądrowej | najprostsza budowa komórki, ale ten sam czteroliterowy kod DNA |
| **grzyby** (np. drożdże, borowik) | głównie w **jądrze komórkowym** (oraz niewielkie ilości w mitochondriach) | DNA chronione przez otoczkę jądrową |
| **rośliny** (np. sosna, mniszek) | głównie w **jądrze komórkowym** (plus małe cząsteczki w mitochondriach i chloroplastach) | instrukcja dla fotosyntezy, budowy liści, korzeni i nasion |
| **zwierzęta** (w tym człowiek) | głównie w **jądrze komórkowym** (plus małe cząsteczki w mitochondriach) | instrukcja dla tkanek, narządów i wszystkich czynności życiowych |

```callout
kind: ciekawostka
title: Dwa metry nici w niewidzialnym punkciku
text: 'Gdyby rozprostować całe DNA z jądra **jednej** ludzkiej komórki, powstałaby cieniutka nić o długości około **2 metrów**! Mieści się w mikroskopijnym jądrze tylko dlatego, że jest niezwykle ciasno i precyzyjnie nawinięta na specjalne białka.'
```

Fakt, że bakteria, pieczarka, stokrotka i człowiek korzystają z dokładnie tego samego chemicznego „języka” DNA, to jedna z najważniejszych wskazówek w biologii: **całe życie na Ziemi ma wspólne korzenie**.

## Mutacje – literówki w instrukcji życia

Wyobraź sobie, że przepisujesz ręcznie grubą książkę mającą 3 miliardy znaków. Nawet przy największej ostrożności od czasu do czasu zdarzy się pomyłka: inna litera, pominięty wyraz albo podwojone zdanie.

Dokładnie tak samo zachowuje się komórka, gdy kopiuje DNA przed podziałem. Choć ma świetny system „korekty” wyłapujący niemal wszystkie błędy, niektóre zmiany zostają na stałe. Taką nagłą, trwałą zmianę w zapisie DNA nazywamy **mutacją**.

```callout
kind: definicja
title: Mutacja
text: 'Nagła, trwała zmiana w zapisie DNA (w kolejności „liter” lub w budowie albo liczbie większych odcinków DNA). Mutacje są pierwotnym źródłem **nowych wersji genów** i napędzają zmienność genetyczną organizmów.'
```

Skąd biorą się mutacje? Powstają na dwa sposoby:

- **Spontanicznie (samoistnie)** – jako przypadkowe błędy podczas kopiowania DNA w dzielących się komórkach.
- **Pod wpływem czynników mutagennych** – czynników zewnętrznych, które uszkadzają nici DNA, takich jak silne **promieniowanie UV** (ze słońca lub solarium), **promieniowanie rentgenowskie**, substancje z **dymu tytoniowego** czy niektóre silne związki chemiczne.

Zobacz najpierw na modelu, co robi jedna zmieniona litera.

```scene
model: biologia/dna-i-mutacje
title: Jedna litera – trzy różne skutki
caption: 'Uproszczenie: w tym modelu każda zmiana litery w genie zmienia białko. W rzeczywistości część takich zmian niczego nie zmienia, a gen ma tysiące liter. Możesz kliknąć dowolną parę liter.'
height: 460
start: steps
params: { widok: 3, mutacja: brak, przyklad: barwnik }
steps:
  - title: Zapis bez zmian
    text: 'Gen barwnika jest zapisany poprawnie, białko ma zwykły kształt i wytwarza barwnik. Zając ma brązową sierść.'
    state: { przyklad: barwnik, mutacja: brak }
  - title: Literówka poza genem
    text: 'Przy kopiowaniu DNA jedna litera została zamieniona – razem z nią zmieniła się litera z pary. Zmiana trafiła jednak **poza gen**. Białko i cecha są takie same jak przedtem: to **mutacja neutralna**.'
    focus: mutacja
    state: { przyklad: barwnik, mutacja: poza }
  - title: Literówka w genie
    text: 'Teraz zmieniła się litera **w genie**. Przepis jest inny, więc białko ma inny kształt i nie wytwarza barwnika. Zając jest biały – to **albinizm**. Na wolności taki zając jest łatwo widoczny dla drapieżników i wrażliwy na słońce: to **mutacja szkodliwa**.'
    state: { przyklad: barwnik, mutacja: gen }
  - title: Inny organizm, ta sama zasada
    text: 'Roślina rośnie na zasolonej glebie. Jej białko w zwykłej wersji nie radzi sobie z nadmiarem soli, więc roślina więdnie.'
    state: { przyklad: sol, mutacja: brak }
  - title: Mutacja, która pomaga
    text: 'Przypadkowa zmiana litery w genie dała białko, które działa inaczej – i roślina lepiej znosi sól. W tym środowisku to **mutacja korzystna**. Mutacja nie pojawiła się „po to”, żeby pomóc: była przypadkiem, który akurat się przydał.'
    state: { przyklad: sol, mutacja: gen }
  - title: Twoja kolej
    text: 'Klikaj różne pary liter – w genie i poza nim. Sprawdź, kiedy zmienia się białko i cecha, a kiedy nie. Ponowne kliknięcie cofa zmianę.'
    state: { mutacja: brak }
parts:
  - id: chromosom
    name: Chromosom
    text: 'Długa nić DNA ciasno nawinięta na białka. Ramka i przerywane linie pokazują, który kawałek oglądasz w powiększeniu.'
  - id: nici
    name: Dwie nici
    text: 'DNA ma **dwie nici** biegnące obok siebie jak boki drabiny. W komórce ta drabina jest jeszcze skręcona w podwójną helisę – tu ją rozprostowano.'
  - id: pary-zasad
    name: Pary liter
    text: 'Szczeble drabiny. Każdy tworzą dwie cegiełki: **A zawsze z T**, a **G zawsze z C**. Kolejność liter wzdłuż nici to zapis informacji genetycznej.'
  - id: gen
    name: Gen
    text: 'Odcinek DNA, który jest przepisem na jedno białko. Prawdziwy gen ma zwykle tysiące liter, a nie siedem.'
  - id: mutacja
    name: Mutacja
    text: 'Trwała zmiana w zapisie DNA – tutaj zamiana jednej litery. Druga litera ze szczebla zmienia się razem z nią, bo pary muszą do siebie pasować.'
  - id: bialko
    name: Białko
    text: 'Łańcuch zbudowany według przepisu z genu. O tym, jak białko działa, decyduje jego kształt.'
  - id: cecha
    name: Cecha
    text: 'To, co widać albo da się zmierzyć w organizmie: wynik pracy białek (a często także wpływu środowiska).'
controls:
  - id: mutacja
    label: Zmieniona litera
    type: choice
    value: brak
    options: [{ value: brak, label: brak }, { value: poza, label: poza genem }, { value: gen, label: w genie }]
  - id: przyklad
    label: Przykład
    type: choice
    value: barwnik
    options: [{ value: barwnik, label: barwnik sierści }, { value: sol, label: roślina i sól }]
```

W filmach i grach słowo „mutant” kojarzy się z potworem albo katastrofą. W prawdziwej biologii sprawa wygląda zupełnie inaczej.

```callout
kind: uwaga
title: Nie każda mutacja jest szkodliwa!
text: 'Większość mutacji jest **neutralna** – trafiają we fragmenty DNA, które nie zmieniają działania komórki, albo nie wpływają na szanse przetrwania organizmu. Część mutacji jest **szkodliwa** (może wywołać chorobę lub utrudnić życie). Zdarzają się jednak także mutacje **korzystne** – dają organizmowi nową, przydatną cechę w jego środowisku.'
```

Spójrz na trzy oblicza mutacji w przyrodzie:

- **Mutacja neutralna** – np. drobna zmiana w niekodującym fragmencie DNA albo wariant dający u człowieka przyrośnięty lub wolny płatek ucha. Organizm radzi sobie dokładnie tak samo dobrze.
- **Mutacja szkodliwa** – np. uszkodzenie genu białka krzepnięcia krwi albo brak barwnika melaniny (albinizm) u dzikiego zwierzęcia, które przez białe ubarwienie staje się łatwym celem dla drapieżników i jest wrażliwe na słońce.
- **Mutacja korzystna** – np. mutacja, dzięki której wiele dorosłych osób nadal wytwarza enzym laktazę i może trawić mleko (u większości ssaków po okresie niemowlęcym ta zdolność zanika), albo przypadkowa mutacja u rośliny pozwalająca jej lepiej znosić zasoloną glebę.

Ważne jest też **gdzie** zaszła mutacja. Jeśli zmiana pojawi się w **komórce ciała (somatycznej)** – na przykład w komórce skóry po oparzeniu słonecznym – dotyczy tylko tego jednego organizmu i **nie przechodzi na potomstwo**. Dopiero mutacja w **komórkach rozrodczych (gametach)** – komórce jajowej lub plemniku – może zostać przekazana kolejnym pokoleniom.

## Geny czy środowisko? Dwa źródła różnorodności

Pomyśl o dwóch sytuacjach:

1. Dwie siostry – **bliźnięta jednojajowe** – mają na starcie dokładnie taki sam zapis DNA. Jedna z nich spędza wakacje nad morzem i wraca mocno opalona, a druga uczy się w cieniu w mieście i pozostaje blada.
2. W tym samym lesie wśród setek zwykłych ciemnych wiewiórek albo kretów rodzi się osobnik zupełnie biały, z powodu mutacji w genie barwnika.

W obu przypadkach obserwujemy **zmienność** – różnice między osobnikami tego samego gatunku. Ale przyczyna każdej z nich jest inna.

```callout
kind: definicja
title: Zmienność genetyczna a zmienność środowiskowa
text: '**Zmienność genetyczna (dziedziczna)** wynika z różnic w zapisie DNA – m.in. z mutacji (zmienność mutacyjna) i nowych połączeń genów przy rozmnażaniu. Jest **przekazywana potomstwu**. **Zmienność środowiskowa (niedziedziczna)** to różnice w wyglądzie lub funkcjonowaniu wywołane przez czynniki otoczenia (światło, pokarm, trening, urazy). **Nie zmienia DNA** i **nie przechodzi na potomstwo**.'
```

Porównaj oba rodzaje zmienności w tabeli:

| cecha porównania | zmienność genetyczna (mutacyjna) | zmienność środowiskowa |
|---|---|---|
| **przyczyna** | zmiany w zapisie DNA (mutacje) | wpływ warunków otoczenia (światło, temperatura, woda, dieta, wysiłek) |
| **czy zmienia DNA?** | tak | nie |
| **czy jest dziedziczona?** | tak (jeśli dotyczy komórek rozrodczych) | nie |
| **trwałość u osobnika** | trwała przez całe życie | często odwracalna (np. opalenizna blednie zimą, mięśnie słabną bez ruchu) |
| **przykłady u ludzi** | grupa krwi, naturalna barwa oczu, albinizm, zdolność trawienia laktozy u dorosłych | opalenizna, rozbudowane mięśnie po treningu, blizna po rozcięciu skóry, znajomość języka |
| **przykłady u roślin i zwierząt** | biała barwa kwiatów u zwykle fioletowej rośliny, ciemna lub jasna odmiana barwna ćmy | większe liście w cieniu i mniejsze w pełnym słońcu na tym samym drzewie, niższy wzrost sosny na ubogiej glebie |

```callout
kind: zapamietaj
title: Oba rodzaje zmienności budują bogactwo przyrody
text: 'Zmienność środowiskowa pozwala pojedynczemu organizmowi elastycznie dopasować się do bieżących warunków (np. roślinie wykształcić szersze liście w cieniu). Zmienność genetyczna mutacyjna dostarcza natomiast nowych, dziedzicznych cech, dzięki którym cały gatunek może się zmieniać przez pokolenia.'
```

## Poćwicz rozróżnianie

```match
title: Zmienność genetyczna czy środowiskowa?
task: Połącz każdy przykład z rodzajem zmienności, do którego należy.
pairs:
  - { left: 'Opalenizna skóry po dwóch tygodniach w górach', right: 'zmienność środowiskowa – wynik działania promieniowania UV' }
  - { left: 'Biała sierść i różowe oczy u zająca albinosa', right: 'zmienność genetyczna mutacyjna – brak działającego genu barwnika' }
  - { left: 'Różna wielkość liści bluszczu na słońcu i w głębokim cieniu', right: 'zmienność środowiskowa – reakcja na ilość światła' }
  - { left: 'Mocniejsze mięśnie nóg u osoby trenującej bieganie', right: 'zmienność środowiskowa – efekt aktywności fizycznej' }
  - { left: 'Pojawienie się w populacji bakterii szczepu opornego na antybiotyk', right: 'zmienność genetyczna mutacyjna – nowa cecha zapisana w DNA' }
```

```flashcards
title: Najważniejsze pojęcia lekcji
cards:
  - { front: 'DNA', back: 'Kwas deoksyrybonukleinowy – cząsteczka przechowująca informację genetyczną we wszystkich komórkach żywych organizmów.' }
  - { front: 'informacja genetyczna', back: 'Zapisana w kolejności „liter” DNA instrukcja budowy białek oraz cech i czynności życiowych organizmu.' }
  - { front: 'mutacja', back: 'Nagła, trwała zmiana w zapisie DNA; może być neutralna, szkodliwa albo korzystna.' }
  - { front: 'czynniki mutagenne', back: 'Czynniki zwiększające ryzyko mutacji, np. promieniowanie UV, promieniowanie rentgenowskie, dym papierosowy.' }
  - { front: 'zmienność genetyczna mutacyjna', back: 'Różnice między osobnikami wywołane zmianami w DNA; może być przekazywana potomstwu.' }
  - { front: 'zmienność środowiskowa', back: 'Różnice wywołane przez czynniki otoczenia (światło, pokarm, trening); nie zmienia DNA i nie jest dziedziczona.' }
```

```reveal
title: Zadanie 1 – zagadka o opaleniznie i treningu
prompt: 'Znany kolarz przez dziesięć lat ciężko trenował – rozwinął silne mięśnie nóg i mocno opalił ramiona. Kiedy rodzi się jego dziecko, czy odziedziczy po nim gotową opaleniznę i wyćwiczone mięśnie? Uzasadnij odpowiedź.'
hint: 'Zastanów się, czy jazda na rowerze i słońce zmieniają kolejność „liter” w DNA komórek rozrodczych.'
answer: 'Nie. Opalenizna i rozbudowane mięśnie to przykład **zmienności środowiskowej**. Powstają w trakcie życia w odpowiedzi na słońce i wysiłek fizyczny, ale **nie zmieniają zapisu DNA** w komórkach rozrodczych (plemnikach). Dziecko może natomiast odziedziczyć po rodzicach zapisane w DNA predyspozycje (np. budowę ciała czy zdolność skóry do wytwarzania melaniny), jednak mięśnie i opaleniznę musi wypracować samo.'
```

```reveal
title: Zadanie 2 – dwa krzaki tej samej rośliny
prompt: 'Z jednego nasiona wyrosła truskawka, która wypuściła rozłogi. Dwie młode sadzonki o identycznym DNA posadzono w dwóch miejscach: pierwszą w żyznej, regularnie podlewanej ziemi, a drugą w suchym piasku. Pierwsza roślina jest duża i ma mnóstwo owoców, a druga jest drobna i prawie nie owocuje. Jaki to rodzaj zmienności? Co się stanie, jeśli przeniesiesz drobniejszą roślinę do żyznej gleby?'
hint: 'Skoro obie sadzonki powstały z rozłogów tej samej rośliny, mają dokładnie takie samo DNA.'
answer: 'To **zmienność środowiskowa**, wywołana różnicą w dostępności wody i soli mineralnych w glebie. DNA obu roślin jest identyczne. Po przeniesieniu drobniejszej rośliny do żyznej, wilgotnej gleby w kolejnym sezonie zacznie rosnąć bujniej i wyda znacznie więcej owoców – cechy środowiskowe są w dużej mierze odwracalne.'
```

## Sprawdź się

```quiz
title: Pięć pytań o DNA, mutacjach i zmienności
questions:
  - question: Które zdanie najtrafniej opisuje rolę DNA w świecie ożywionym?
    options:
      - text: DNA występuje w komórkach wszystkich organizmów – bakterii, grzybów, roślin i zwierząt – i przechowuje instrukcję ich budowy oraz działania.
        correct: true
      - text: DNA mają wyłącznie zwierzęta i rośliny, ponieważ bakterie są zbyt małe na informację genetyczną.
        feedback: Bakterie także mają DNA – leży ono w ich cytoplazmie (w nukleoidzie), bez otoczki jądrowej.
      - text: DNA służy wyłącznie do dostarczania komórce energii zamiast cukru.
        feedback: Energię komórka uwalnia w oddychaniu komórkowym – DNA jest nośnikiem informacji genetycznej.
    explanation: Wszystkie znane organizmy żywe korzystają z tego samego czteroliterowego zapisu DNA.
  - question: Które stwierdzenie o mutacjach jest **prawdziwe**?
    options:
      - text: Mutacje mogą być neutralne, szkodliwe albo korzystne – zależy to od tego, co zmieniają i w jakim środowisku żyje organizm.
        correct: true
      - text: Każda mutacja jest śmiertelna i od razu prowadzi do ciężkiej choroby.
        feedback: Wiele mutacji jest neutralnych, a część daje korzystne cechy, np. odporność na trudne warunki.
      - text: Mutacje powstają wyłącznie pod wpływem promieniowania rentgenowskiego.
        feedback: Mutacje mogą powstawać też spontanicznie przy zwykłym kopiowaniu DNA podczas podziału komórki.
    explanation: Mutacje są przypadkowymi zmianami w DNA i stanowią źródło nowych wersji genów.
  - question: Kiedy mutacja w organizmie człowieka może zostać przekazana jego dzieciom?
    options:
      - text: Gdy zajdzie w komórkach rozrodczych (komórce jajowej lub plemniku).
        correct: true
      - text: Gdy zajdzie w pojedynczej komórce naskórka na dłoni po oparzeniu słonecznym.
        feedback: Mutacja w komórce skóry jest mutacją somatyczną – dotyczy tylko tej osoby i nie trafia do gamet.
      - text: Zawsze, niezależnie od tego, w którym narządzie powstała.
        feedback: Potomstwo otrzymuje DNA wyłącznie z połączonych gamet rodziców.
    explanation: Tylko zmiany obecne w DNA gamet mogą przejść na kolejne pokolenie.
  - question: Zaznacz wszystkie przykłady **zmienności środowiskowej**.
    multiple: true
    options:
      - { text: 'blizna na kolanie po upadku z roweru', correct: true }
      - { text: 'większe, szersze liście u mniszka rosnącego w cieniu niż w pełnym słońcu', correct: true }
      - { text: 'ciemna opalenizna po wakacjach w górach', correct: true }
      - { text: 'albinizm spowodowany zmianą w genie barwnika', feedback: 'To zmiana w DNA – zmienność genetyczna mutacyjna.' }
    explanation: Zmienność środowiskowa zależy od warunków życia i doświadczeń organizmu, nie zmienia zapisu DNA.
  - question: Dlaczego w przyrodzie tak duże znaczenie ma zmienność genetyczna mutacyjna?
    options:
      - text: Ponieważ wprowadza do gatunku nowe, dziedziczne cechy, które mogą pomóc przetrwać, gdy zmienią się warunki środowiska.
        correct: true
      - text: Ponieważ sprawia, że wszystkie osobniki jednego gatunku są zupełnie identyczne.
        feedback: Jest dokładnie odwrotnie – mutacje zwiększają różnorodność w obrębie gatunku.
      - text: Ponieważ zastępuje działanie światła i wody w życiu roślin.
        feedback: Rośliny zawsze potrzebują światła i wody – zmienność genetyczna wpływa na ich cechy dziedziczne.
    explanation: Bez zmienności genetycznej gatunki nie miałyby puli nowych cech pozwalających na stopniowe przystosowywanie się do zmian w przyrodzie.
```

## Podsumowanie

- **DNA** to cząsteczka z informacją genetyczną obecna w komórkach **wszystkich organizmów** (u bakterii w cytoplazmie, a u grzybów, roślin i zwierząt głównie w jądrze komórkowym).
- Instrukcja w DNA jest zapisana wspólnym dla całej przyrody „alfabetem” czterech cegiełek i kieruje budową białek oraz cechami organizmu.
- **Mutacja** to nagła, trwała zmiana w zapisie DNA; może być **neutralna**, **szkodliwa** albo **korzystna**, a na potomstwo przechodzi tylko wtedy, gdy dotyczy komórek rozrodczych.
- **Zmienność genetyczna mutacyjna** wynika ze zmian w DNA i jest dziedziczna; **zmienność środowiskowa** wynika z wpływu otoczenia (światło, woda, pokarm, trening), nie zmienia DNA i nie przechodzi na potomstwo.
- Oba rodzaje zmienności współtworzą bogactwo i różnorodność organizmów na Ziemi.
