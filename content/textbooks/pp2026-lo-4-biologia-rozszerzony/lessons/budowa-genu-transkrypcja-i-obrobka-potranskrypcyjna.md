---
title: Budowa genu, transkrypcja i obróbka potranskrypcyjna RNA
requirements: ["XIII.1", "XIII.2", "XIII.3"]
minutes: 50
status: recenzja
goals:
  - 'porównasz budowę genu prokariotycznego i eukariotycznego, wskazując rolę promotora, eksonów, intronów i terminatora,'
  - 'opiszesz przebieg transkrypcji i wyjaśnisz funkcję polimerazy RNA oraz różnicę między nicią matrycową a kodującą,'
  - 'przedstawisz etapy obróbki potranskrypcyjnej pre-mRNA w komórce eukariotycznej,'
  - 'wyjaśnisz znaczenie alternatywnego składania RNA dla różnorodności białek w organizmie.'
keywords: [gen, promotor, terminator, ekson, intron, operon, transkrypcja, polimeraza RNA, nić matrycowa, pre-mRNA, czapeczka, ogon poli-A, splicing, spliceosom, alternatywne składanie]
---

## Jak komórka bezpiecznie przepisuje instrukcję z DNA na RNA?

W medycynie nowoczesne szczepionki mRNA uczą komórki wytwarzać wybrane białko wirusa, a bakterie w bioreaktorach produkują ludzką insulinę dla osób z cukrzycą. Oba te rozwiązania opierają się na mechanizmie działającym bez przerwy w żywych komórkach – przepisywaniu wybranego odcinka DNA na roboczą nić RNA.

Zrozumienie budowy genu oraz dojrzewania RNA wyjaśnia, dlaczego surowe geny człowieka nie działają prawidłowo w bakteriach i jak jeden gen daje kilka wariantów białka. Ta wiedza otwiera drogę do nauki o kodzie genetycznym, translacji, skutkach mutacji oraz narzędziach inżynierii genetycznej.

```recap
title: Zanim zaczniesz – odśwież budowę DNA, RNA i działanie enzymów
prompt: Rozwiń karty, aby przypomnieć sobie różnice między kwasami nukleinowymi, biegunowość nici DNA oraz rolę enzymów.
tabs:
  - label: Różnice między DNA a RNA
    text: 'DNA ma cukier deoksyrybozę, zasadę tyminę (T) i zwykle dwie nici. RNA ma cukier rybozę, zasadę uracyl (U) zamiast tyminy i przeważnie jedną nić.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: 'Wróć do lekcji o kwasach nukleinowych'
  - label: Biegunowość nici 5' i 3'
    text: 'Każda nić kwasu nukleinowego ma kierunek od końca $5''$ (z grupą fosforanową) do końca $3''$ (z grupą $\text{-OH}$). Nici w helisie DNA biegną antyrównolegle.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organizacja-chromatyny-i-mechanizm-replikacji-dna
    linkLabel: 'Wróć do lekcji o replikacji DNA'
  - label: Swoistość działania enzymów
    text: 'Enzymy to białka przyspieszające reakcje chemiczne dzięki dopasowaniu centrum aktywnego do substratów. Polimeraza RNA jest enzymem rozpoznającym określone sekwencje DNA.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/enzymy-kataliza-inhibicja-i-czynniki-fizykochemiczne
    linkLabel: 'Wróć do lekcji o enzymach'
  - label: Podstawy budowy DNA
    text: 'Zasady azotowe łączą się w pary komplementarne: adenina z tyminą (A–T) oraz guanina z cytozyną (G–C). Kolejność par tworzy zapis informacji genetycznej.'
    link: /lekcja/pp2025-sp-8-biologia/dna-instrukcja-zycia
    linkLabel: 'Wróć do podstaw o DNA'
```

## Czym jest gen i jak różni się u bakterii oraz eukariontów?

W komórce eukariotycznej cały zestaw DNA leży bezpiecznie w jądrze komórkowym, a kompleksy budujące białka – czyli **rybosomy** – pracują poza jądrem. Rybosomy są bezbłonowymi strukturami z RNA i białek działającymi w cytoplazmie, a nie organellami otoczonymi błoną. Komórka nie wynosi DNA z jądra, lecz przepisuje pojedyncze geny na robocze cząsteczki RNA.

Pojedynczy chromosom zawiera miliony par nukleotydów, ale tylko część tej sekwencji niesie przepis na konkretne cząsteczki. Podstawową jednostką informacji dziedzicznej jest **gen**.

```callout
kind: definicja
title: Definicja genu
text: '**Gen** to odcinek DNA zawierający informację o sekwencji aminokwasów w jednym łańcuchu polipeptydowym albo o sekwencji nukleotydów w cząsteczce niekodującego RNA (na przykład rRNA lub tRNA).'
```

Aby komórka mogła odczytać właściwy fragment DNA, każdy gen składa się z części strukturalnej (przepisywanej na RNA) oraz części regulatorowej. Dwa stałe odcinki wyznaczają granice odczytu:

- **Promotor** to krótki odcinek DNA leżący przed częścią kodującą, który wskazuje enzymowi **polimerazie RNA** (i czynnikom transkrypcyjnym) miejsce rozpoczęcia odczytu. Promotor jest fragmentem samego DNA, a nie białkiem ani przepisem na aminokwasy.
- **Terminator** to sekwencja DNA położona na końcu genu, która daje polimerazie RNA sygnał do zakończenia syntezy RNA. Nie należy mylić terminatora z kodonem STOP działającym dopiero w mRNA podczas translacji.

Sposób ułożenia informacji w części strukturalnej genu wyraźnie różni bakterie (prokarionty) od organizmów jądrowych (eukariontów).

U **prokariontów** gen ma budowę **ciągłą**, czyli cała jego część strukturalna koduje kolejność aminokwasów bez wewnętrznych przerw niekodujących. Często kilka sąsiednich genów bakterii o powiązanej funkcji podlega jednemu promotorowi oraz odcinkowi zwanemu **operatorem** (miejscu wiązania białka włączającego lub wyłączającego odczyt). Taki wielogenowy zespół nazywamy **operonem** – powstaje z niego wspólny **mRNA policistronowy** kodujący kilka białek, podczas gdy typowe geny człowieka nie tworzą operonów.

U **eukariontów** większość genów ma budowę **nieciągłą (mozaikową)**. Wewnątrz części transkrybowanej występują na przemian dwa rodzaje odcinków:

- **Eksony** to sekwencje kodujące, które po obróbce pozostają w dojrzałej cząsteczce mRNA i wyznaczają kolejność aminokwasów w białku.
- **Introny** to sekwencje niekodujące rozdzielające eksony wewnątrz genu DNA i pierwotnego transkryptu. Introny zostają wycięte przed translacją, więc nie wchodzą w skład gotowego białka.

Geny eukariotyczne mają również rozbudowane sekwencje regulatorowe (takie jak **wzmacniacze**, czyli enhancery, oraz **wyciszacze**), położone czasem w dużej odległości od promotora. Każdy gen eukariotyczny ma zazwyczaj własny promotor (często zawierający bogatą w pary A–T **kasetę TATA**, ułatwiającą ustawienie polimerazy RNA) i daje mRNA dla jednego białka (**mRNA monocistronowy**).

| Cecha budowy genu | Gen prokariotyczny (np. bakterie) | Gen eukariotyczny (np. zwierzęta, rośliny) |
| --- | --- | --- |
| Ciągłość części kodującej | gen ciągły (brak intronów) | gen nieciągły / mozaikowy (eksony i introny) |
| Liczba genów pod jednym promotorem | często kilka genów w jednym operonie (zapis policistronowy) | zazwyczaj jeden gen na jeden promotor (zapis monocistronowy) |
| Sekwencje regulatorowe | proste (promotor, operator tuż przed genem) | rozbudowane (promotor z kasetą TATA, odległe enhancery i wyciszacze) |

```scene
model: biologia/dna-i-mutacje
title: Od chromosomu i sekwencji DNA do genu i białka
caption: 'Uproszczony model pokazujący związek między fragmentem DNA (genem), białkiem a cechą organizmu. Prawdziwy gen liczy tysiące par zasad, a u eukariontów zawiera także introny wycinane po transkrypcji.'
height: 480
start: steps
params: { widok: 3, mutacja: brak, przyklad: barwnik, klikanie: false }
steps:
  - title: Fragment DNA wewnątrz chromosomu
    text: 'Każdy chromosom kryje długą, podwójną nić DNA. Na tym etapie widzisz szkielet dwóch nici bez jeszcze odsłoniętych zasad azotowych.'
    state: { widok: 1, mutacja: brak, przyklad: barwnik, klikanie: false }
    focus: chromosom
  - title: Komplementarne pary zasad azotowych
    text: 'Informacja genetyczna jest zapisana w kolejności par A–T oraz G–C. Podczas transkrypcji komórka wykorzysta jedną z tych nici jako matrycę.'
    state: { widok: 2, mutacja: brak, przyklad: barwnik, klikanie: false }
    focus: pary-zasad
  - title: Gen jako przepis na białko
    text: 'Wyodrębniony odcinek DNA oznaczony klamrą to **gen**. Na jego podstawie powstanie najpierw RNA, a potem łańcuch aminokwasów tworzący funkcjonalne białko.'
    state: { widok: 3, mutacja: brak, przyklad: barwnik, klikanie: false }
    focus: gen
parts:
  - id: chromosom
    name: Chromosom
    text: 'Skondensowana struktura chromatynowa zawierająca cząsteczkę DNA z tysiącami genów.'
  - id: nici
    name: Szkielet dwóch nici DNA
    text: 'Dwie antyrównoległe nici zbudowane z naprzemiennych reszt deoksyrybozy i kwasu fosforowego.'
  - id: pary-zasad
    name: Pary zasad azotowych
    text: 'Komplementarne zasady A–T i G–C utrzymywane wiązaniami wodorowymi.'
  - id: gen
    name: Odcinek genowy
    text: 'Fragment DNA ograniczony promotorem i terminatorem, ulegający transkrypcji.'
  - id: bialko
    name: Białko
    text: 'Końcowy produkt ekspresji genu, którego kształt decyduje o funkcji w komórce.'
  - id: cecha
    name: Cecha fenotypowa
    text: 'Obserwowalna właściwość organizmu wynikająca z aktywności konkretnego białka.'
controls:
  - id: widok
    label: Poziom zbliżenia
    type: choice
    value: 3
    options:
      - { value: 1, label: 'Chromosom i nici' }
      - { value: 2, label: 'Pary zasad' }
      - { value: 3, label: 'Gen → białko → cecha' }
```

## Transkrypcja – jak polimeraza RNA przepisuje gen?

Pierwszy etap odczytywania informacji genetycznej nazywamy **transkrypcją**. Polega ona na syntezie pojedynczej nici RNA na matrycy jednego wybranego genu w DNA, a nie na powielaniu całego genomu jak w replikacji. U eukariontów transkrypcja zachodzi w **jądrze komórkowym** (oraz w mitochondriach i chloroplastach), a u prokariontów w **cytoplazmie**.

Podczas transkrypcji dwie nici DNA w obrębie genu pełnią zupełnie różne role:

- **Nić matrycowa (antysensowna)** biegnie w kierunku $3' \to 5'$ i to bezpośrednio na niej enzym dobudowuje komplementarne rybonukleotydy. Nie ma ona takiej samej sekwencji jak powstający RNA, lecz jest do niego komplementarna.
- **Nić kodująca (sensowna)** biegnie w kierunku $5' \to 3'$ i nie służy enzymowi jako matryca, więc nie wiąże rybonukleotydów. Jej sekwencja odpowiada jednak sekwencji powstającego RNA (z jedną różnicą: zamiast tyminy w RNA występuje uracyl).

Głównym enzymem tego procesu jest **polimeraza RNA** – białko syntetyzujące nić RNA na matrycy DNA, a nie polimeraza DNA powielająca podwójną helisę. Polimeraza RNA ma dwie cechy ułatwiające start transkrypcji:

1. Polimeraza RNA **sama lokalnie rozplata podwójną helisę DNA**, tworząc krótkie oczko transkrypcyjne.
2. Polimeraza RNA **nie potrzebuje startera (primera)** – potrafi rozpocząć syntezę nici RNA od pierwszego nukleotydu.

Podobnie jak w replikacji, **nowa nić RNA zawsze rośnie w kierunku $5' \to 3'$**. Oznacza to, że polimeraza RNA przesuwa się wzdłuż nici matrycowej DNA w kierunku przeciwnym, czyli $3' \to 5'$.

```steps
title: Trzy etapy przebiegu transkrypcji
steps:
  - icon: 🎯
    title: 1. Inicjacja (rozpoczęcie)
    text: 'U eukariontów białkowe **czynniki transkrypcyjne** rozpoznają promotor (m.in. sekwencję TATA) i rekrutują **polimerazę RNA**. Enzym rozrywa wiązania wodorowe między nićmi DNA i odsłania nić matrycową.'
  - icon: 🧵
    title: 2. Elongacja (wydłużanie)
    text: 'Polimeraza RNA przesuwa się po nici matrycowej w kierunku $3'' \to 5''$ i syntetyzuje nić RNA w kierunku $5'' \to 3''$. Dobierając wolne rybonukleotydy, przestrzega komplementarności: naprzeciw A wstawia **U**, naprzeciw T – **A**, naprzeciw C – **G**, a naprzeciw G – **C**.'
  - icon: 🏁
    title: 3. Terminacja (zakończenie)
    text: 'Gdy enzym dotrze do sekwencji **terminatora**, odłącza się od matrycy DNA i uwalnia gotowy transkrypt RNA. Za przesuwającą się polimerazą obie nici DNA ponownie łączą się w podwójną helisę.'
done: Przebieg transkrypcji jest jasny
```

W wyniku transkrypcji różnych genów komórka wytwarza trzy podstawowe klasy RNA zaangażowane w budowę białek:

- **mRNA** (informacyjny RNA) – przenosi przepis na kolejność aminokwasów w białku,
- **rRNA** (rybosomowy RNA) – buduje podjednostki rybosomów i katalizuje powstawanie wiązań peptydowych,
- **tRNA** (transportujący RNA) – dostarcza odpowiednie aminokwasy do rybosomu.

## Obróbka potranskrypcyjna RNA u eukariontów

U bakterii powstała cząsteczka mRNA jest od razu gotowa do odczytania przez rybosomy. W komórce eukariotycznej bezpośredni produkt transkrypcji to dopiero surowy transkrypt pierwotny zwany **pre-mRNA**, który zawiera jeszcze niekodujące introny i nie nadaje się od razu do translacji.

Zanim pre-mRNA opuści jądro przez pory jądrowe, musi przejść **obróbkę potranskrypcyjną**. Składają się na nią trzy precyzyjne modyfikacje, w tym **splicing (składanie RNA)** – kontrolowane wycinanie intronów i sklejanie eksonów w RNA, a nie zmiana samej cząsteczki DNA.

```steps
title: Jak z pre-mRNA powstaje dojrzały mRNA?
steps:
  - icon: 🧢
    title: 1. Dodanie czapeczki na końcu 5'
    text: 'Do końca $5''$ pre-mRNA przyłącza się zmodyfikowany nukleotyd guaninowy (7-metyloguanozyna), zwany **czapeczką** (ang. *cap*). Chroni on RNA przed enzymami trawiącymi i pomaga rybosomowi rozpoznać początek nici.'
  - icon: 🐍
    title: 2. Poliadenylacja – ogon poli-A na końcu 3'
    text: 'Na końcu $3''$ specjalny enzym dobudowuje łańcuch liczący od około 100 do 250 nukleotydów adeninowych, czyli **ogon poli-A**. Zwiększa on trwałość mRNA w cytoplazmie i ułatwia transport cząsteczki przez pory jądrowe.'
  - icon: ✂️
    title: 3. Składanie RNA (splicing)
    text: 'Kompleks białek i małych cząsteczek RNA zwany **spliceosomem** precyzyjnie wycina wszystkie **introny**, a pozostałe **eksony** skleja w jeden ciągły odcinek kodujący. Powstaje dojrzały **mRNA**.'
done: Etapy dojrzewania mRNA są jasne
```

```callout
kind: uwaga
title: Najczęstszy błąd dotyczący intronów
text: 'Dojrzała cząsteczka **mRNA** opuszczająca jądro komórkowe **nie zawiera już żadnych intronów**. Introny występują w genie (w DNA) oraz w pierwotnym transkrypcie (**pre-mRNA**), ale zostają całkowicie wycięte podczas splicingu.'
```

Obecność intronów i eksonów na pierwszy rzut oka wygląda na marnotrawstwo energii, ale daje komórkom eukariotycznym potężne narzędzie: **alternatywne składanie RNA (alternatywny splicing)**. Polega ono na regulowanym łączeniu różnych zestawów eksonów z tego samego pre-mRNA, a nie na przypadkowym pozostawianiu intronów ani zmianie sekwencji genu w DNA.

W jednej tkance spliceosom może wyciąć introny wraz z wybranym eksonem, a w innej tkance ten sam ekson zachować. W efekcie **jeden gen może kodować kilka różnych wariantów białek** (izoform) o nieco odmiennych właściwościach.

Dzięki alternatywnemu składaniu ludzki genom zawierający około 20 tysięcy genów kodujących białka potrafi wytworzyć znacznie ponad 100 tysięcy różnych cząsteczek białkowych.

```scene
model: biologia/skladanie-rna
title: Jak z tego samego zapisu powstają różne mRNA?
experiment: Porównaj oba produkty. Potem wróć na początek i zmień wariant. Czy zmieniła się nić wyjściowa?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Etap
    value: 0
    options:
      - label: Transkrypt
        value: 0
      - label: Wycięcie
        value: 1
      - label: Połączenie
        value: 2
  - id: pomin
    label: Pomiń środkowy ekson
    type: toggle
    value: false
steps:
  - title: Ten sam początek
    text: Przyjrzyj się kolejności trzech eksonów. Między nimi leżą dwa introny. Wyobraź sobie dwie identyczne kopie takiego pre-mRNA.
    state:
      wartosc: 0
  - title: Dwa warianty
    text: Różowe introny są usuwane w obu wariantach. W jednym z nich komórka pomija również środkowy ekson E2. Przełącz wariant i przewidź, które końce zostaną połączone.
    state:
      wartosc: 1
  - title: Inne sąsiedztwo
    text: Sprawdź, który ekson znajduje się tuż za E1. Z tego samego genu mogą powstać różne mRNA, a z nich różne białka. To przykład alternatywnego składania RNA.
    state:
      wartosc: 2
```

## Praktyka: od nici DNA do dojrzałego mRNA

Na egzaminie maturalnym często trzeba zapisać sekwencję pre-mRNA oraz dojrzałego mRNA na podstawie podanego fragmentu DNA z oznaczonymi intronami. Prześledź taki zapis krok po kroku.

```derivation
title: 'Zapis pre-mRNA i dojrzałego mRNA na podstawie genu z intronem'
intro: 'Mamy fragment nici matrycowej genu eukariotycznego, w którym środkowy odcinek w nawiasie kwadratowym jest intronem. Wyznacz sekwencję nici kodującej DNA, transkryptu pre-mRNA oraz dojrzałego mRNA.'
parts:
  - label: 'a) Wyznaczenie nici kodującej DNA i pre-mRNA'
    task: '3''\text{-TAC GGA [AGT CTA] CCT ATT-}5'''
    idea: 'Nić kodująca DNA jest komplementarna do matrycy ($5'' \to 3''$). Transkrypt pre-mRNA ma taką samą biegunowość jak nić kodująca, ale zamiast tyminy (T) zawiera uracyl (U).'
    steps:
      - eq: '\text{matryca DNA: } 3''\text{-TAC GGA [AGT CTA] CCT ATT-}5'''
        op: 'Dobuduj komplementarną nić kodującą DNA'
        why: 'Pary w DNA to A–T oraz G–C, a obie nici biegną antyrównolegle.'
      - eq: '\text{kodująca DNA: } 5''\text{-ATG CCT [TCA GAT] GGA TAA-}3'''
        op: 'Zapisz pre-mRNA na matrycy DNA ($3'' \to 5''$)'
        why: 'Polimeraza RNA wstawia U naprzeciw A, A naprzeciw T, G naprzeciw C oraz C naprzeciw G.'
      - eq: '\text{pre-mRNA: } 5''\text{-AUG CCU [UCA GAU] GGA UAA-}3'''
        note: 'Zauważ, że pre-mRNA jest identyczne z nicią kodującą DNA, poza zamianą T na U.'
    final: '5''\text{-AUG CCU [UCA GAU] GGA UAA-}3'''
  - label: 'b) Splicing i dodanie zakończeń dojrzałego mRNA'
    task: '5''\text{-AUG CCU [UCA GAU] GGA UAA-}3'' \xrightarrow{\text{splicing}} \text{mRNA}'
    idea: 'Spliceosom usuwa intron i skleja sąsiednie eksony, a końce $5''$ i $3''$ zyskują czapeczkę oraz ogon poli-A.'
    steps:
      - eq: '\text{Usunięty intron: } \text{UCA GAU (6 nukleotydów)}'
        op: 'Połącz ekson 1 (AUG CCU) z eksonem 2 (GGA UAA)'
        why: 'W dojrzałym mRNA pozostają wyłącznie eksony połączone w jedną ciągłą sekwencję.'
      - eq: '\text{dojrzały mRNA: } 5''\text{-[czapeczka]-AUG CCU GGA UAA-[poli-A]-}3'''
        note: 'Długość analizowanego odcinka RNA zmniejszyła się po wycięciu niekodującego intronu z 18 do 12 nukleotydów.'
    final: '5''\text{-AUG CCU GGA UAA-}3'''
result: 'Pamiętaj o biegunowości: matryca DNA $3'' \to 5''$ daje RNA $5'' \to 3''$, a splicing skraca cząsteczkę o długość wyciętych intronów.'
```

```reveal
title: 'Zadanie maturalne: dlaczego bakteria nie odczyta ludzkiego genu z intronami?'
prompt: 'Naukowcy wprowadzili do komórki bakterii *Escherichia coli* niezmieniony ludzki gen kodujący insulinę (wycięty bezpośrednio z ludzkiego DNA jądrowego, wraz z intronami). Mimo że bakteria przeprowadziła transkrypcję, nie wytworzyła prawidłowej ludzkiej insuliny. Wyjaśnij przyczynę tego niepowodzenia.'
hint: 'Porównaj budowę genów i zestaw enzymów obróbki RNA u bakterii oraz u człowieka.'
answer: 'Ludzki gen insuliny jest genem nieciągłym i zawiera **introny**. Komórki bakterii (prokariontów) mają geny ciągłe i **nie posiadają aparatu do składania RNA (spliceosomów)**. Bakteria nie potrafi więc wyciąć intronów z powstałego transkryptu RNA, przez co rybosomy odczytają niekodujące fragmenty jako część przepisu i zbudują nieprawidłowe, niefunkcjonalne białko.'
```

## Sprawdź się

```quiz
title: Budowa genu, transkrypcja i obróbka RNA
questions:
  - question: 'Które zestawienie prawidłowo charakteryzuje budowę genu eukariotycznego w odróżnieniu od genu bakterii?'
    options:
      - text: 'Zawiera eksony rozdzielone niekodującymi intronami i zazwyczaj ma własny promotor.'
        correct: true
      - text: 'Ma budowę ciągłą bez intronów i tworzy operony z kilkoma genami pod jednym promotorem.'
        feedback: 'To opis genu prokariotycznego (bakteryjnego), a nie eukariotycznego.'
      - text: 'Nie posiada promotora ani terminatora, ponieważ polimeraza RNA rozpoczyna odczyt w dowolnym miejscu.'
        feedback: 'Każdy gen wymaga promotora do startu transkrypcji i terminatora do jej zakończenia.'
    explanation: 'Geny eukariotyczne mają budowę mozaikową (nieciągłą) złożoną z eksonów i intronów, a każdy gen jest zwykle sterowany przez własny promotor i rozbudowane sekwencje regulatorowe.'
  - question: 'Fragment nici matrycowej DNA ma sekwencję $3''\text{-GCT TAA-}5''$. Która sekwencja odpowiada cząsteczce RNA zsyntetyzowanej na tej matrycy?'
    options:
      - text: '$5''\text{-CGA AUU-}3''$'
        correct: true
      - text: '$5''\text{-CGA ATT-}3''$'
        feedback: 'W cząsteczce RNA nie występuje tymina (T) – naprzeciw adeniny (A) polimeraza RNA wstawia uracyl (U).'
      - text: '$3''\text{-CGA AUU-}5''$'
        feedback: 'Nić RNA jest antyrównoległa do matrycy DNA, więc naprzeciw końca $3''$ matrycy zawsze powstaje koniec $5''$ RNA.'
    explanation: 'Polimeraza RNA odczytuje matrycę w kierunku $3'' \to 5''$ i syntetyzuje RNA w kierunku $5'' \to 3''$, stosując parowanie G–C, C–G, T–A oraz A–U.'
  - question: 'Jaką funkcję pełni dodanie czapeczki na końcu $5''$ oraz ogona poli-A na końcu $3''$ podczas obróbki pre-mRNA?'
    options:
      - text: 'Chronią mRNA przed rozkładem przez enzymy, ułatwiają transport z jądra i wiązanie z rybosomem.'
        correct: true
      - text: 'Służą do bezpośredniego wycinania intronów bez udziału spliceosomu.'
        feedback: 'Wycinaniem intronów i łączeniem eksonów zajmuje się spliceosom, a nie czapeczka i ogon poli-A.'
      - text: 'Kodują początkowe i końcowe aminokwasy powstającego łańcucha białkowego.'
        feedback: 'Czapeczka i ogon poli-A są elementami niekodującymi – nie ulegają translacji na aminokwasy.'
    explanation: 'Czapeczka ($5''$) i ogon poli-A ($3''$) stabilizują dojrzały mRNA w cytoplazmie, chronią go przed degradacją enzymatyczną oraz wspomagają jego eksport z jądra i rozpoczęcie translacji.'
  - question: 'Na czym polega alternatywne składanie RNA (alternatywny splicing) w komórkach eukariotycznych?'
    options:
      - text: 'Na łączeniu różnych kombinacji eksonów z tego samego pre-mRNA, co pozwala uzyskać kilka wariantów białek z jednego genu.'
        correct: true
      - text: 'Na przypadkowym pozostawianiu intronów w dojrzałym mRNA podczas każdorazowej transkrypcji.'
        feedback: 'Alternatywny splicing jest precyzyjnie regulowany i dotyczy doboru eksonów, a nie przypadkowego zostawiania intronów.'
      - text: 'Na zastępowaniu polimerazy RNA przez polimerazę DNA w trakcie przepisywania genu.'
        feedback: 'Splicing zachodzi już po transkrypcji i jest przeprowadzany przez spliceosom, a nie polimerazy.'
    explanation: 'Różne tkanki mogą łączyć nieco inne zestawy eksonów z jednego pre-mRNA, dzięki czemu z ograniczonej liczby genów powstaje znacznie bogatszy zestaw białek.'
```

## Podsumowanie

- **Budowa genu:** gen prokariotyczny jest ciągły (bez intronów) i często wchodzi w skład operonu, natomiast gen eukariotyczny ma budowę nieciągłą – składa się z kodujących **eksonów** i niekodujących **intronów**.
- **Transkrypcja:** **polimeraza RNA** rozpoznaje promotor, rozplata DNA bez pomocy startera, odczytuje nić matrycową w kierunku $3' \to 5'$ i syntetyzuje nić RNA w kierunku $5' \to 3'$ (z uracylem zamiast tyminy).
- **Obróbka potranskrypcyjna u eukariontów:** pierwotny transkrypt **pre-mRNA** otrzymuje **czapeczkę** na końcu $5'$ oraz **ogon poli-A** na końcu $3'$, a **spliceosom** wycina wszystkie introny i skleja eksony.
- **Alternatywny splicing:** różne kombinacje eksonów z jednego pre-mRNA umożliwiają komórce eukariotycznej wytwarzanie wielu odmiennych białek na podstawie tego samego genu.
