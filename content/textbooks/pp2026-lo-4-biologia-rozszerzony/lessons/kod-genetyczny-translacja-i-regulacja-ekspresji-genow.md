---
title: Kod genetyczny, translacja i regulacja ekspresji genów
requirements: ["XIII.4", "XIII.5", "XIII.6", "XIII.7"]
minutes: 50
status: recenzja
goals:
  - 'wymienisz i wyjaśnisz wszystkie sześć cech kodu genetycznego oraz unikniesz mylenia degeneracji z niejednoznacznością,'
  - 'opiszesz etapy translacji i rolę mRNA, tRNA oraz rybosomów, a także znaczenie modyfikacji potranslacyjnych białek,'
  - 'porównasz przebieg ekspresji genów w komórce prokariotycznej i eukariotycznej,'
  - 'wyjaśnisz, na jakich poziomach komórka eukariotyczna reguluje aktywność swoich genów.'
keywords: [kod genetyczny, kodon, antykodon, translacja, tRNA, rybosom, polisom, modyfikacje potranslacyjne, ekspresja genów, regulacja ekspresji, epigenetyka, czynniki transkrypcyjne, miRNA]
---

## Dlaczego antybiotyki działają na bakterie, a neuron różni się od wątroby?

Część popularnych antybiotyków zwalcza zakażenia bakteryjne, ponieważ blokuje bakteryjne rybosomy bez zatrzymywania syntezy białek w komórkach człowieka. W naszym ciele neuron w mózgu i komórka wątroby zawierają identyczne DNA, lecz produkują odmienne zestawy białek i pełnią zupełnie inne zadania.

Wyjaśnienie obu zjawisk wymaga poznania zasad odczytu mRNA przez rybosomy oraz mechanizmów sterujących aktywnością genów. Opanowanie kodu genetycznego, translacji i regulacji ekspresji przygotowuje do analizy skutków mutacji, mechanizmów powstawania nowotworów oraz projektowania leków biologicznych.

```recap
title: Zanim zaczniesz – odśwież transkrypcję, budowę białek i rybosomy
prompt: Rozwiń karty, aby przypomnieć sobie powstawanie dojrzałego mRNA, wiązania peptydowe oraz miejsce pracy rybosomów.
tabs:
  - label: Transkrypcja i dojrzały mRNA
    text: 'Polimeraza RNA przepisuje nić matrycową DNA na RNA w kierunku $5'' \to 3''$. U eukariontów dojrzały mRNA powstaje po dodaniu czapeczki, ogona poli-A oraz wycięciu intronów.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/budowa-genu-transkrypcja-i-obrobka-potranskrypcyjna
    linkLabel: 'Wróć do lekcji o transkrypcji'
  - label: Budowa białek i wiązania peptydowe
    text: 'Białka powstają z aminokwasów połączonych wiązaniami peptydowymi. O aktywności białka decyduje jego przestrzenny kształt (struktura III- i IV-rzędowa).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: 'Wróć do lekcji o białkach'
  - label: Rybosomy i aparat Golgiego
    text: 'Rybosomy (70S u prokariontów, 80S u eukariontów) składają białka z aminokwasów. Aparat Golgiego modyfikuje, sortuje i pakuje gotowe białka.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: 'Wróć do lekcji o organellach'
```

## Cechy kodu genetycznego

Dojrzała cząsteczka mRNA niesie przepis zapisany czterema rodzajami nukleotydów (A, U, G, C), a komórka buduje białka z 20 aminokwasów. Gdyby jeden nukleotyd oznaczał jeden aminokwas, komórka zakodowałaby tylko $4^1 = 4$ aminokwasy, a pary nukleotydów dałyby zaledwie $4^2 = 16$ kombinacji.

Dopiero trójki kolejnych nukleotydów w mRNA, zwane **kodonami**, tworzą $4^3 = 64$ możliwe kombinacje. **Kodon** to trójka nukleotydów leżąca w mRNA (a nie w tRNA ani w białku), natomiast **kod genetyczny** to uniwersalny słownik przypisujący kodonom aminokwasy, a nie indywidualny zapis DNA konkretnego człowieka.

Spośród 64 kodonów dokładnie **61 kodonów sensownych** oznacza aminokwasy. Kodon **AUG** pełni podwójną rolę: wyznacza początek translacji (**kodon START**) oraz koduje aminokwas metioninę. Pozostałe 3 kodony (**UAA, UAG, UGA**) to **kodony STOP**, które nie kodują żadnego aminokwasu, lecz kończą syntezę łańcucha białkowego.

Kod genetyczny ma sześć ściśle określonych właściwości:

- **Trójkowy:** pojedynczy aminokwas jest kodowany przez dokładnie trzy kolejne nukleotydy (jeden kodon).
- **Jednoznaczny:** każdy konkretny kodon wskazuje zawsze wyłącznie jeden aminokwas (na przykład UGG zawsze oznacza tryptofan), a nigdy dwóch różnych zamiennie.
- **Zdegenerowany:** jeden aminokwas może być kodowany przez kilka różnych kodonów (np. glicynę kodują GGU, GGC, GGA i GGG). Degeneracja oznacza więc nadmiarowość kodonów, a nie psucie się kodu ani jego niejednoznaczność.
- **Bezprzecinkowy:** między sąsiednimi kodonami w mRNA nie ma żadnych wolnych nukleotydów rozdzielających.
- **Niezachodzący:** każdy nukleotyd w danej ramce odczytu należy tylko do jednego kodonu, więc rybosom przesuwa się skokowo o pełne trzy nukleotydy.
- **Uniwersalny:** niemal we wszystkich organizmach na Ziemi te same kodony oznaczają te same aminokwasy. Drobne wyjątki dotyczą między innymi DNA mitochondriów oraz niektórych orzęsków.

```callout
kind: uwaga
title: Nie myl degeneracji z niejednoznacznością!
text: 'To klasyczna pułapka egzaminacyjna. Kod genetyczny jest **zdegenerowany**, ale **jednoznaczny**. Kilka kodonów może wskazywać ten sam aminokwas (degeneracja), natomiast żaden kodon nie wskazuje raz jednego, a raz drugiego aminokwasu (jednoznaczność). Dzięki degeneracji zamiana trzeciej litery w kodonie często nie zmienia aminokwasu i chroni organizm przed skutkami części mutacji.'
```

```scene
model: biologia/dna-z-czastek
title: Podwójna helisa DNA – pierwotny nośnik zapisu trójkowego
caption: 'Wizualizacja cząsteczki DNA zwiniętej w helisę oraz rozprostowanej w drabinę. Kolejność par zasad w genie wyznacza sekwencję kodonów w mRNA, a przez to kolejność aminokwasów w białku.'
height: 420
start: steps
params: { ksztalt: dna }
steps:
  - title: Podwójna helisa DNA
    text: 'W stanie natywnym dwie nici DNA skręcają się wokół wspólnej osi. Kolejność par zasad wzdłuż tej helisy przechowuje informację o wszystkich białkach komórki.'
    state: { ksztalt: dna }
  - title: Rozprostowana drabina par zasad
    text: 'Po rozprostowaniu wyraźnie widać kolejne szczeble – pary zasad. Każde trzy kolejne szczeble w części kodującej genu odpowiadają jednemu kodonowi w cząsteczce mRNA.'
    state: { ksztalt: dna-drabina }
controls:
  - id: ksztalt
    label: Widok cząsteczki
    type: choice
    value: dna
    options:
      - { value: dna, label: 'Podwójna helisa' }
      - { value: dna-drabina, label: 'Rozprostowana drabina' }
```

```scene
model: biologia/czytanie-trojkami
title: Co się zmienia, gdy przesuniesz granicę trójek?
experiment: Śledź podkreśloną czwartą literę. Jak zmienia się trójka, do której należy, jeśli przesuniesz ramkę?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Początek
    value: 0
    options:
      - label: Pierwsza
        value: 0
      - label: Druga
        value: 1
      - label: Trzecia
        value: 2
steps:
  - title: Trzy po trzy
    text: Umowny fragment RNA dzielimy od pierwszej litery. Każda kolorowa ramka obejmuje trzy kolejne znaki, czyli jeden kodon.
    state:
      wartosc: 0
  - title: Przesunięcie
    text: Ta sama nić czytana od drugiej pozycji daje inne trójki. Nie zmieniliśmy ani jednej litery.
    state:
      wartosc: 1
  - title: Trzecia możliwość
    text: Na jednej nici są trzy możliwe ramki. W komórce o użytej ramce decyduje rozpoczęcie translacji. Tu porównujemy wyłącznie grupowanie liter.
    state:
      wartosc: 2
```

## Translacja – jak rybosom buduje łańcuch białkowy?

**Translacja** to proces tłumaczenia sekwencji kodonów mRNA na kolejność aminokwasów w łańcuchu polipeptydowym, a nie przepisywanie DNA na RNA (tym jest transkrypcja). Zachodzi ona w cytoplazmie oraz na powierzchni siateczki śródplazmatycznej szorstkiej.

W translacji współpracują trzy główne elementy:

1. **mRNA** dostarcza matrycę z kolejnymi kodonami czytaną przez rybosom w kierunku od końca $5'$ do $3'$.
2. **tRNA** wiąże na jednym końcu konkretny aminokwas, a na środkowej pętli niesie **antykodon**. **Antykodon** to trójka nukleotydów na cząsteczce tRNA dopasowująca się komplementarnie do kodonu mRNA, a nie sam aminokwas ani fragment mRNA.
3. **Rybosom** to bezbłonowy kompleks rRNA i białek (a nie organellum otoczone błoną) złożony z małej i dużej podjednostki. Mała podjednostka dopasowuje kodony do antykodonów, a duża ma trzy miejsca robocze: **A** (aminoacylowe), **P** (peptydylowe) i **E** (wyjścia).

```steps
title: Przebieg translacji w trzech etapach
steps:
  - icon: 🏁
    title: 1. Inicjacja (rozpoczęcie)
    text: 'Mała podjednostka rybosomu wiąże się z końcem $5''$ mRNA i odnajduje kodon START (**AUG**). Dołącza się pierwszy tRNA z antykodonem UAC niosący metioninę, a następnie zamyka się duża podjednostka tak, że pierwszy tRNA leży w miejscu **P**.'
  - icon: 🔗
    title: 2. Elongacja (wydłużanie łańcucha)
    text: 'Do wolnego miejsca **A** wchodzi kolejny tRNA z antykodonem pasującym do następnego kodonu. Enzymatyczna część rRNA tworzy **wiązanie peptydowe** między aminokwasami, po czym rybosom przesuwa się o jeden kodon w stronę końca $3''$, uwalniając pusty tRNA przez miejsce **E**.'
  - icon: 🛑
    title: 3. Terminacja (zakończenie)
    text: 'Gdy w miejscu **A** pojawi się kodon STOP (UAA, UAG lub UGA), nie wiąże się z nim żaden tRNA, lecz białkowy **czynnik uwalniający**. Gotowy łańcuch polipeptydowy odłącza się, a podjednostki rybosomu rozchodzą się.'
done: Przebieg translacji jest jasny
```

Aby szybko wyprodukować dużo tego samego białka, do jednej nici mRNA przyłącza się równocześnie kilkanaście rybosomów przesuwających się jeden za drugim. Taki szereg rybosomów na jednej nici mRNA nazywamy **polisomem (polirybosomem)** – nie jest to więc pojedynczy powiększony rybosom.

## Modyfikacje potranslacyjne białek

Świeżo powstały łańcuch polipeptydowy rzadko jest od razu gotowy do pracy w komórce. Aby zyskał pełną aktywność biologiczną i trafił we właściwe miejsce, przechodzi **modyfikacje potranslacyjne** – czyli przekształcenia gotowego łańcucha białkowego, a nie obróbkę mRNA w jądrze.

Najważniejsze rodzaje modyfikacji potranslacyjnych to:

- **Fałdowanie przestrzenne** – zwijanie łańcucha w strukturę II- i III-rzędową z pomocą białek opiekuńczych (szaperonów) oraz tworzenie stabilizujących mostków disiarczkowych.
- **Przyłączanie grup chemicznych** – na przykład dołączanie łańcuchów cukrowych (**glikozylacja** w siateczce śródplazmatycznej i aparacie Golgiego) lub reszt fosforanowych (**fosforylacja** zmieniająca aktywność enzymów).
- **Obróbka proteolityczna** – precyzyjne wycięcie fragmentu łańcucha w celu aktywacji białka (na przykład przekształcenie nieaktywnej proinsuliny w czynną insulinę).
- **Łączenie podjednostek** – składanie kilku osobnych łańcuchów polipeptydowych w kompleks o strukturze IV-rzędowej, jak w cząsteczce hemoglobiny.

```derivation
title: 'Od nici matrycowej DNA do liczby aminokwasów w peptydzie'
intro: 'Prześledź pełną ścieżkę odczytu krótkiego fragmentu genu pozbawionego intronów i policz długość powstałego łańcucha.'
parts:
  - label: 'a) Zapis mRNA i antykodonów tRNA'
    task: '3''\text{-TAC GGA TTT CCA ATT-}5'''
    idea: 'Najpierw zapisujemy komplementarny mRNA ($5'' \to 3''$), dzielimy go na trójki od kodonu START (AUG) i dobieramy antykodony tRNA do kodonów sensownych.'
    steps:
      - eq: '\text{matryca DNA: } 3''\text{-TAC \; GGA \; TTT \; CCA \; ATT-}5'''
        op: 'Transkrypcja (A→U, T→A, C→G, G→C)'
        why: 'Polimeraza RNA buduje nić komplementarną w kierunku $5'' \to 3''$.'
      - eq: '\text{mRNA: } 5''\text{-AUG \; CCU \; AAA \; GGU \; UAA-}3'''
        op: 'Odszukaj kodon START i kodon STOP'
        why: 'AUG rozpoczyna translację (metionina), a UAA jest kodonem STOP kończącym syntezę.'
      - eq: '\text{antykodony tRNA: } 3''\text{-UAC-}5'', \; 3''\text{-GGA-}5'', \; 3''\text{-UUU-}5'', \; 3''\text{-CCA-}5'''
        note: 'Kodon UAA nie ma pasującego tRNA – wiąże czynnik uwalniający.'
    final: '4 \text{ aminokwasy w powstałym peptydzie}'
  - label: 'b) Przeliczanie długości części kodującej mRNA na liczbę aminokwasów'
    task: 'N_{\text{nukleotydów}} = 303 \text{ (włącznie z kodonem STOP)}'
    idea: 'Dzielimy liczbę nukleotydów przez 3, aby uzyskać liczbę kodonów, a następnie odejmujemy 1 kodon STOP, który nie koduje aminokwasu.'
    steps:
      - eq: 'N_{\text{kodonów}} = \frac{303}{3} = 101'
        op: 'Odejmij kodon STOP (nie koduje aminokwasu)'
        why: 'Każdy z pozostałych 100 kodonów sensownych (w tym AUG) wstawia jeden aminokwas.'
      - eq: 'N_{\text{aminokwasów}} = 101 - 1 = 100'
        note: 'Gdyby w zadaniu podano długość bez kodonu STOP, nie odejmowalibyśmy jedynki.'
    final: '100 \text{ aminokwasów}'
result: 'Jeden aminokwas wymaga 3 nukleotydów w mRNA, a kodon STOP zawsze wchodzi w długość ramki odczytu, lecz nie dokłada aminokwasu.'
```

## Ekspresja genów u prokariontów i eukariontów – porównanie

Choć sam kod genetyczny i zasada pracy rybosomów są wspólne, organizacja komórki silnie wpływa na przebieg ekspresji genów. Kluczową różnicą jest obecność otoczki jądrowej u eukariontów.

| Cecha ekspresji genów | Komórka prokariotyczna (bakterie) | Komórka eukariotyczna (rośliny, zwierzęta, grzyby) |
| --- | --- | --- |
| Miejsce transkrypcji | cytoplazma (obszar nukleoidu) | jądro komórkowe (także mitochondria i chloroplasty) |
| Miejsce translacji | cytoplazma (rybosomy 70S) | cytoplazma i szorstka siateczka śródplazmatyczna (rybosomy 80S) |
| Czas i przestrzeń obu etapów | transkrypcja i translacja są **sprzężone** – zachodzą jednocześnie | rozdzielone w czasie i przestrzeni przez otoczkę jądrową |
| Obróbka potranskrypcyjna mRNA | brak (geny ciągłe bez intronów) | zachodzi w jądrze (czapeczka, ogon poli-A, splicing) |
| Budowa mRNA | często policistronowy (kilka białek z jednego mRNA) | zazwyczaj monocistronowy (jedno białko z jednego mRNA) |

## Regulacja ekspresji genów u prokariontów i eukariontów

Wszystkie komórki somatyczne człowieka powstały przez mitozę z jednej zygoty, więc mają identyczny zestaw genów. Neuron przewodzi impulsy, a komórka trzustki wydziela insulinę wyłącznie dlatego, że w każdej z nich **aktywna jest inna część genomu**.

Sterowanie tym, które geny, kiedy i jak intensywnie ulegają odczytowi, nazywamy **regulacją ekspresji genów**. U bakterii powiązane geny często tworzą **operon** – wspólny zestaw genów pod jednym promotorem i operatorem, który bakteria włącza lub wyłącza naraz w odpowiedzi na składniki pokarmowe. Operon nie występuje w typowych genach człowieka; u eukariontów pojedyncze geny podlegają wielopoziomowej kontroli aż w pięciu punktach, w tym **regulacji epigenetycznej**, która zmienia dostępność chromatyny bez zmiany samej sekwencji nukleotydów DNA.

```steps
title: Pięć poziomów regulacji ekspresji genów u eukariontów
steps:
  - icon: 🧬
    title: 1. Poziom chromatyny (regulacja epigenetyczna)
    text: 'Komórka zmienia gęstość upakowania DNA. **Acetylacja histonów** rozluźnia chromatynę (euchromatyna) i ułatwia dostęp polimerazie RNA, natomiast **metylacja DNA** sprzyja kondensacji (heterochromatyna) i wycisza geny.'
  - icon: 🎛️
    title: 2. Poziom transkrypcji (najważniejszy punkt kontroli)
    text: 'Swoiste białka zwane **czynnikami transkrypcyjnymi** (aktywatory i represory) wiążą się z promotorami, wzmacniaczami lub wyciszaczami. Decydują one, czy i jak często polimeraza RNA rozpocznie przepisywanie genu.'
  - icon: ✂️
    title: 3. Poziom potranskrypcyjny
    text: 'Komórka steruje **alternatywnym składaniem** pre-mRNA, szybkością eksportu z jądra oraz trwałością mRNA w cytoplazmie. Małe cząsteczki regulatorowe (**miRNA**) mogą wiązać się z wybranym mRNA, blokując jego translację lub kierując je do rozkładu.'
  - icon: ⚙️
    title: 4. Poziom translacji
    text: 'Aktywność czynników inicjacji translacji oraz białek wiążących mRNA określa, jak często rybosomy odczytują daną cząsteczkę mRNA.'
  - icon: 🧪
    title: 5. Poziom potranslacyjny
    text: 'Gotowe białko można szybko włączyć lub wyłączyć przez przyłączenie grupy fosforanowej, wycięcie fragmentu peptydowego albo skierowanie niepotrzebnego białka do rozkładu w **proteasomach**.'
done: Poziomy regulacji ekspresji są jasne
```

```reveal
title: 'Zadanie maturalne: dlaczego komórka najchętniej reguluje ekspresję na etapie transkrypcji?'
prompt: 'Komórka eukariotyczna potrafi zahamować powstawanie niepotrzebnego białka zarówno przez zablokowanie inicjacji transkrypcji, jak i przez rozkład już zsyntetyzowanego białka w proteasomach. Wyjaśnij, dlaczego w dłuższej perspektywie regulacja na poziomie transkrypcji jest dla komórki korzystniejsza energetycznie.'
hint: 'Pomyśl, ile cząsteczek ATP i GTP komórka zużywa na syntezę mRNA, jego obróbkę oraz połączenie setek aminokwasów podczas translacji.'
answer: 'Zablokowanie ekspresji już na etapie **inicjacji transkrypcji** oszczędza komórce ogromną ilość energii (ATP i GTP) oraz substratów (rybonukleotydów i aminokwasów). Gdyby komórka najpierw syntetyzowała pre-mRNA, poddawała je obróbce, budowała na rybosomach gotowy łańcuch białkowy, a potem trawiła go w proteasomach, zmarnowałaby całą energię zużytą na wszystkie wcześniejsze etapy.'
```

## Sprawdź się

```quiz
title: Kod genetyczny, translacja i regulacja ekspresji
questions:
  - question: 'Co dokładnie oznacza stwierdzenie, że kod genetyczny jest zdegenerowany, ale jednoznaczny?'
    options:
      - text: 'Jeden aminokwas może być kodowany przez kilka kodonów, lecz każdy konkretny kodon oznacza zawsze tylko jeden aminokwas.'
        correct: true
      - text: 'Jeden kodon może kodować kilka różnych aminokwasów w zależności od tkanki organizmu.'
        feedback: 'Gdyby jeden kodon oznaczał różne aminokwasy, kod byłby niejednoznaczny – w przyrodzie tak nie jest.'
      - text: 'Kod ulega stopniowemu niszczeniu wraz z wiekiem komórki i traci kolejne trójki.'
        feedback: 'Termin „zdegenerowany” w genetyce oznacza nadmiarowość kodonów (61 kodonów sensownych na 20 aminokwasów), a nie psucie się DNA.'
    explanation: 'Degeneracja (nadmiarowość) sprawia, że większość aminokwasów ma od 2 do 6 kodonów, natomiast jednoznaczność gwarantuje wierność translacji: każdy kodon przypisany jest dokładnie jednemu aminokwasowi.'
  - question: 'Dlaczego w komórce bakteryjnej translacja może rozpocząć się jeszcze przed zakończeniem transkrypcji tej samej cząsteczki mRNA?'
    options:
      - text: 'Ponieważ bakteria nie ma otoczki jądrowej, a jej geny nie wymagają wycinania intronów.'
        correct: true
      - text: 'Ponieważ bakterie mają rybosomy 80S zdolne do przenikania przez pory jądrowe.'
        feedback: 'Bakterie nie mają jądra komórkowego i posiadają rybosomy 70S, a nie 80S.'
      - text: 'Ponieważ w komórkach bakterii polimeraza RNA sama buduje łańcuch aminokwasów.'
        feedback: 'Polimeraza RNA zawsze syntetyzuje wyłącznie RNA; białka powstają na rybosomach.'
    explanation: 'Brak otoczki jądrowej i brak obróbki potranskrypcyjnej mRNA sprawiają, że rybosomy bakterii mogą przyłączać się do wolnego końca $5''$ mRNA w trakcie trwania transkrypcji.'
  - question: 'Który proces jest przykładem modyfikacji potranslacyjnej białka?'
    options:
      - text: 'Przyłączenie reszt cukrowych (glikozylacja) w aparacie Golgiego lub wycięcie fragmentu proinsuliny.'
        correct: true
      - text: 'Wycięcie intronów z pre-mRNA przez spliceosom w jądrze komórkowym.'
        feedback: 'Splicing to modyfikacja potranskrypcyjna RNA, a nie modyfikacja potranslacyjna białka.'
      - text: 'Dobudowanie ogona poli-A do końca $3''$ transkryptu.'
        feedback: 'Poliadenylacja dotyczy dojrzewania mRNA przed translacją, a nie gotowego łańcucha białkowego.'
    explanation: 'Modyfikacje potranslacyjne obejmują zmiany zachodzące już w powstałym polipeptydzie: fałdowanie, glikozylację, fosforylację, obróbkę proteolityczną czy składanie podjednostek.'
  - question: 'W jaki sposób silna kondensacja chromatyny (przejście w heterochromatynę) wpływa na ekspresję zawartych w niej genów?'
    options:
      - text: 'Hamuje ekspresję, ponieważ ciasno upakowany DNA jest niedostępny dla czynników transkrypcyjnych i polimerazy RNA.'
        correct: true
      - text: 'Przyspiesza ekspresję, ponieważ geny leżą bliżej siebie i rybosomy szybciej je odczytują.'
        feedback: 'Rybosomy nie odczytują DNA, a gęste upakowanie fizycznie blokuje dostęp enzymów transkrypcji.'
      - text: 'Nie wpływa na ekspresję, ponieważ polimeraza RNA zawsze rozplata heterochromatynę.'
        feedback: 'Aktywna transkrypcyjnie jest luźna euchromatyna, natomiast heterochromatyna pozostaje zazwyczaj nieaktywna.'
    explanation: 'Regulacja na poziomie chromatyny (epigenetyczna) polega na udostępnianiu lub ukrywaniu DNA przed aparatem transkrypcyjnym przez zmianę stopnia kondensacji chromatyny.'
```

## Podsumowanie

- **Kod genetyczny** jest trójkowy, jednoznaczny, zdegenerowany, bezprzecinkowy, niezachodzący i niemal uniwersalny; 61 kodonów koduje aminokwasy, a 3 (UAA, UAG, UGA) kończą translację.
- **Translacja** zachodzi na rybosomach w trzech etapach (inicjacja od AUG, elongacja z udziałem tRNA i wiązań peptydowych, terminacja na kodonie STOP), a powstały łańcuch często wymaga **modyfikacji potranslacyjnych**.
- **Prokarionty vs eukarionty:** u bakterii transkrypcja i translacja są sprzężone w cytoplazmie, natomiast u eukariontów otoczka jądrowa rozdziela transkrypcję i obróbkę RNA od translacji.
- **Regulacja ekspresji genów u eukariontów** działa na pięciu poziomach (chromatyny, transkrypcji, potranskrypcyjnym, translacji i potranslacyjnym), umożliwiając specjalizację tkanek mimo identycznego DNA.
