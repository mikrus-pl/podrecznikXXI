---
title: 'Sprawdzian: dziedziczność, zmienność i ewolucja'
requirements: ["V.1", "V.6", "V.7", "V.9", "VI.1", "VI.2"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie swoją wiedzę o DNA, mutacjach i obu rodzajach zmienności,'
  - 'zapiszesz i przeanalizujesz krzyżówkę jednogenową oraz mechanizm dziedziczenia płci,'
  - 'zastosujesz wiedzę o dowodach ewolucji i doborze naturalnym w zadaniach problemowych,'
  - 'ocenisz swój wynik i wskażesz zagadnienia, które warto jeszcze utrwalić.'
keywords: [sprawdzian, DNA, mutacja, zmienność środowiskowa, pierwsze prawo Mendla, krzyżówka jednogenowa, dziedziczenie płci, dowody ewolucji, dobór naturalny]
---

## Zanim zaczniesz

Ten sprawdzian obejmuje wszystkie obowiązkowe zagadnienia z Rozdziału 1. Składa się z **8 zróżnicowanych zadań** – od pytań wyboru i dopasowań po krzyżówki i zadania otwarte z analizą przypadku. Łącznie można zdobyć **24 punkty**.

```callout
kind: wskazowka
title: Jak pracować ze sprawdzianem
text: 'Przygotuj kartkę i długopis do rozpisania krzyżówek oraz krótkich odpowiedzi otwartych. Zarezerwuj około **45 minut** i pracuj samodzielnie bez zaglądania do poprzednich lekcji. Rozwiązania w zadaniach otwartych otwieraj dopiero po zapisaniu własnej odpowiedzi – dzięki temu wynik uczciwie pokaże, co już umiesz świetnie, a do czego warto wrócić.'
```

## Zadanie 1. Test wiedzy (8 pkt – po 1 pkt za pytanie)

```quiz
title: Zadanie 1 – osiem pytań z całego rozdziału
questions:
  - question: '1. Które stwierdzenie na temat DNA jest **prawdziwe**?'
    options:
      - text: DNA znajduje się w komórkach bakterii, grzybów, roślin i zwierząt i pełni w nich funkcję nośnika informacji genetycznej.
        correct: true
      - text: DNA u bakterii nie istnieje, ponieważ bakterie nie mają jądra komórkowego.
        feedback: Bakterie mają DNA – znajduje się ono w cytoplazmie (w obszarze zwanym nukleoidem).
      - text: Każda grupa organizmów (rośliny, zwierzęta, grzyby) używa zupełnie innego chemicznego alfabetu DNA.
        feedback: Wszystkie organizmy na Ziemi korzystają z tego samego czteroliterowego kodu DNA.
    explanation: DNA jest wspólnym nośnikiem informacji genetycznej wszystkich organizmów żywych.
  - question: '2. Kiedy mutacja powstała w organizmie wielokomórkowym może zostać przekazana potomstwu?'
    options:
      - text: Gdy dotyczy DNA w komórkach rozrodczych (gametach).
        correct: true
      - text: Gdy dotyczy pojedynczej komórki naskórka na ramieniu.
        feedback: Zmiana w komórce somatycznej (np. skóry) nie trafia do gamet, więc nie jest dziedziczona.
      - text: Nigdy – żadna mutacja nie przechodzi z rodziców na potomstwo.
        feedback: Mutacje w komórkach rozrodczych są dziedziczone i stanowią podstawowe źródło zmienności genetycznej.
    explanation: Potomstwo otrzymuje DNA wyłącznie z połączonych gamet rodziców.
  - question: '3. Które z poniższych cech są przykładami **zmienności genetycznej mutacyjnej**, a nie środowiskowej? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'albinizm (brak barwnika melaniny) wynikający ze zmiany w DNA', correct: true }
      - { text: 'pojawienie się dziedzicznej oporności na antybiotyk u szczepu bakterii', correct: true }
      - { text: 'silniejsze mięśnie ramion po roku treningów pływania', feedback: 'To zmienność środowiskowa – wynik wysiłku, nie zmiany DNA.' }
      - { text: 'szersze liście bluszczu rosnącego w głębokim cieniu', feedback: 'To zmienność środowiskowa – reakcja na ilość światła.' }
    explanation: Zmienność genetyczna mutacyjna wynika ze zmian w zapisie DNA i może być dziedziczona.
  - question: '4. Jak zapisujemy **homozygotę recesywną** dla cechy oznaczonej literą G/g?'
    options:
      - text: '$gg$'
        correct: true
      - text: '$GG$'
        feedback: '$GG$ to homozygota dominująca.'
      - text: '$Gg$'
        feedback: '$Gg$ to heterozygota – ma dwa różne allele.'
    explanation: Homozygota ma dwa jednakowe allele, a allel recesywny zapisujemy małą literą.
  - question: '5. Co opisuje pierwsze prawo Mendla?'
    options:
      - text: Do każdej gamety trafia tylko jeden allel z każdej pary alleli danego genu.
        correct: true
      - text: Allel dominujący zawsze niszczy allel recesywny w komórce.
        feedback: Allel dominujący jedynie przykrywa działanie recesywnego w fenotypie heterozygoty, ale nie niszczy go.
      - text: Potomstwo otrzymuje wszystkie chromosomy wyłącznie od jednego rodzica.
        feedback: Potomstwo dostaje połowę chromosomów od mamy i połowę od taty.
    explanation: Pierwsze prawo Mendla (prawo czystości gamet) wynika z podziału par chromosomów przy powstawaniu gamet.
  - question: '6. W komórkach ciała zdrowego mężczyzny 23. para chromosomów to $XY$. Jakie chromosomy płci znajdują się w jego plemnikach?'
    options:
      - text: Połowa plemników zawiera chromosom $X$, a połowa chromosom $Y$.
        correct: true
      - text: Każdy plemnik zawiera jednocześnie parę $XY$.
        feedback: Do gamety trafia tylko jeden chromosom z każdej pary.
      - text: Wszystkie plemniki zawierają wyłącznie chromosom $Y$.
        feedback: Gdyby tak było, nigdy nie rodziłyby się dziewczynki ($XX$).
    explanation: Rozdział pary $XY$ podczas tworzenia plemników daje po 50% plemników $X$ i $Y$.
  - question: '7. Kończyna przednia człowieka, skrzydło nietoperza i płetwa wieloryba mają ten sam plan układu kości, choć służą do różnych czynności. Jak nazywamy takie narządy?'
    options:
      - text: narządy homologiczne
        correct: true
      - text: skamieniałości pośrednie
        feedback: Skamieniałości to utrwalone w skałach szczątki dawnych organizmów.
      - text: mutacje środowiskowe
        feedback: Nie istnieje pojęcie „mutacji środowiskowej” – wspólny plan kości u ssaków to narządy homologiczne.
    explanation: Narządy homologiczne świadczą o pochodzeniu różnych gatunków od wspólnego przodka.
  - question: '8. Które zdanie **najlepiej** opisuje przyczynę wzrostu liczby ciemnych ciem krępaków na pniach brzóz pokrytych sadzą?'
    options:
      - text: W populacji istniały już dziedziczne różnice barwy; na ciemnej korze ciemne ćmy rzadziej padały łupem ptaków, częściej przeżywały i przekazywały swoje allele potomstwu.
        correct: true
      - text: Jasne ćmy ubrudziły się sadzą i przekazały zabrudzone skrzydła kolejnemu pokoleniu.
        feedback: Brud na skrzydłach nie zmienia DNA i nie jest dziedziczony.
      - text: Ćmy zauważyły ciemne pnie i postanowiły zmienić swój kolor dla bezpieczeństwa.
        feedback: Organizmy nie potrafią świadomie sterować mutacjami ani własną ewolucją.
    explanation: Dobór naturalny faworyzuje już istniejące, dziedziczne cechy poprawiające przeżywalność w aktualnym środowisku.
```

## Zadanie 2. Słownik genetyki (3 pkt)

Połącz wszystkie pary bez pomyłki (6/6 poprawnych par = 3 pkt, 4–5 par = 2 pkt, 2–3 pary = 1 pkt).

```match
title: Zadanie 2 – dopasuj pojęcie do jego opisu
task: Połącz każde pojęcie po lewej stronie z właściwym opisem lub przykładem po prawej.
pairs:
  - { left: 'chromosom', right: 'ciasno zwinięta nić DNA na białkach; w komórkach ciała tworzy pary' }
  - { left: 'genotyp', right: 'zapis zestawu alleli organizmu, np. $AA$, $Aa$ lub $aa$' }
  - { left: 'fenotyp', right: 'widoczna lub mierzalna cecha organizmu, np. kolor kwiatów' }
  - { left: 'heterozygota', right: 'organizm mający dwa różne allele danego genu ($Aa$)' }
  - { left: 'allel dominujący', right: 'wersja genu ujawniająca się już przy jednej kopii ($AA$ lub $Aa$)' }
  - { left: 'allel recesywny', right: 'wersja genu ujawniająca się dopiero u homozygoty $aa$' }
```

## Zadanie 3. Jak powstaje oporność bakterii? (2 pkt)

Ułóż etapy we właściwej kolejności (wszystkie 5 w poprawnej kolejności = 2 pkt, jedna zamiana sąsiednich pozycji = 1 pkt).

```order
title: Zadanie 3 – dobór naturalny u bakterii
task: Ułóż etapy rozwoju populacji bakterii opornych na antybiotyk w poprawnej kolejności.
items:
  - 'W dużej populacji bakterii u pojedynczych komórek zachodzi przypadkowa mutacja dająca oporność na antybiotyk.'
  - 'Do środowiska bakterii trafia antybiotyk (np. podczas zbyt krótkiej lub niepotrzebnej kuracji).'
  - 'Większość bakterii wrażliwych ginie, a nieliczne bakterie z korzystną mutacją przeżywają.'
  - 'Oporne bakterie dzielą się i przekazują zmutowane DNA komórkom potomnym.'
  - 'W kolejnych pokoleniach niemal cała populacja bakterii jest już oporna na ten antybiotyk.'
```

## Zadanie 4. Krzyżówka jednogenowa (3 pkt)

```reveal
title: Zadanie 4 – długość sierści u świnek morskich (3 pkt)
solutionFigure:
  model: biologia/dziedziczenie-siersci
  alt: 'Krzyżówka Dd z Dd. Wybierz pole, aby wyróżnić gamety rodziców.'
prompt: 'U świnek morskich allel krótkiej sierści ($D$) dominuje nad allelem długiej sierści ($d$). Skrzyżowano dwie heterozygotyczne świnki morskie o krótkiej sierści. Zapisz: a) genotypy rodziców (P) i ich gamety (1 pkt), b) pełną szachownicę Punnetta (1 pkt), c) stosunek genotypów, stosunek fenotypów oraz procentowe prawdopodobieństwo urodzenia świnki o długiej sierści (1 pkt).'
hint: 'Każdy rodzic jest heterozygotą ($Dd$) i zgodnie z I prawem Mendla tworzy dwa rodzaje gamet: $D$ oraz $d$.'
answer: |
  **Oznaczenia:** $D$ – sierść krótka, $d$ – sierść długa.
  **a) Pokolenie P:** $Dd \times Dd$. **Gamety:** pierwszy rodzic $D, d$; drugi rodzic $D, d$. *(1 pkt)*

  **b) Szachownica Punnetta:** *(1 pkt)*

  | gamety | $D$ | $d$ |
  |---|---|---|
  | **$D$** | $DD$ (krótka) | $Dd$ (krótka) |
  | **$d$** | $Dd$ (krótka) | $dd$ (długa) |

  **c) Analiza wyniku:** *(1 pkt)*
  - Stosunek genotypów: **$1\ DD : 2\ Dd : 1\ dd$** ($25\%\ DD$, $50\%\ Dd$, $25\%\ dd$).
  - Stosunek fenotypów: **$3$ krótkowłose : $1$ długowłosa** ($75\%$ krótkowłosych, $25\%$ długowłosych).
  - Prawdopodobieństwo urodzenia świnki o długiej sierści ($dd$) wynosi **$25\%$**.
```

## Zadanie 5. Dziedziczenie płci u człowieka (2 pkt)

```reveal
title: Zadanie 5 – trzy córki i czwarte dziecko (2 pkt)
prompt: 'W pewnej rodzinie urodziły się już trzy dziewczynki. Sąsiad twierdzi: „Przy czwartym dziecku szansa na chłopca wynosi teraz co najmniej 75%, bo statystyka musi się wyrównać”. Oceń prawdziwość tej wypowiedzi i uzasadnij ją, zapisując krzyżówkę dziedziczenia płci ($XX \times XY$).'
hint: 'Rozpisz gamety kobiety i mężczyzny. Pamiętaj, czy komórki rozrodcze „pamiętają” wcześniejsze ciąże.'
answer: |
  Wypowiedź sąsiada jest **fałszywa** – prawdopodobieństwo urodzenia chłopca przy czwartej ciąży nadal wynosi dokładnie **$50\%$**. *(1 pkt)*

  **Uzasadnienie krzyżówką ($P: XX \times XY$):** *(1 pkt)*

  | gamety | plemnik $X$ | plemnik $Y$ |
  |---|---|---|
  | **komórka jajowa $X$** | $XX$ (dziewczynka) | $XY$ (chłopiec) |
  | **komórka jajowa $X$** | $XX$ (dziewczynka) | $XY$ (chłopiec) |

  Wszystkie komórki jajowe niosą chromosom $X$, a plemniki w połowie $X$ i w połowie $Y$. Każde zapłodnienie jest niezależnym losowaniem (nie „pamięta” płci starszego rodzeństwa), więc zawsze daje stosunek $1:1$ ($50\%$ dziewczynka, $50\%$ chłopiec).
```

## Zadanie 6. Analiza przypadku – geny czy środowisko? (2 pkt)

```reveal
title: Zadanie 6 – dwa stanowiska babki zwyczajnej (2 pkt)
prompt: 'Na słonecznym, wydeptanym trawniku babka zwyczajna ma drobne, twarde liście przyciśnięte do ziemi. Kilkanaście metrów dalej, w wilgotnym cieniu pod żywopłotem, rośliny tego samego gatunku mają wielkie, cienkie liście skierowane w górę. a) Nazwij rodzaj zmienności, który odpowiada za tę różnicę, i wyjaśnij, jaką korzyść dają duże liście w cieniu (1 pkt). b) Jakie liście będą miały młode rośliny, jeśli zbierzesz nasiona z dużej babki z cienia i wysiejesz je na słonecznym trawniku? Uzasadnij (1 pkt).'
hint: 'Zastanów się, czy ilość światła zmienia zapis DNA w nasionach rośliny.'
answer: '**a)** To **zmienność środowiskowa** (modyfikacyjna). Duże, szerokie liście w cieniu mają wysoką wartość przystosowawczą, ponieważ zwiększają powierzchnię pochłaniania rozproszonego światła niezbędnego do fotosyntezy. *(1 pkt)* **b)** Z nasion wysianych na słonecznym trawniku wyrosną rośliny o **mniejszych, grubszych liściach** (typowych dla słońca). Zmienność środowiskowa nie zmienia DNA i **nie jest dziedziczona** – młode rośliny dopasują budowę do nowych warunków. *(1 pkt)*'
```

## Zadanie 7. Dowody ewolucji i precyzja języka (2 pkt)

```reveal
title: Zadanie 7 – błędy w wyjaśnianiu ewolucji (2 pkt)
prompt: 'a) Podaj dwa różne (inne niż narządy homologiczne) przykłady dowodów ewolucji i krótko wyjaśnij, czego każdy z nich dowodzi (1 pkt). b) Popraw błędne zdanie z wypracowania: „Zięby na wyspie z twardymi orzechami chciały je rozłupywać, więc każda zięba wyhodowała sobie mocniejszy dziób i przekazała go pisklętom” (1 pkt).'
hint: 'Przypomnij sobie skamieniałości, biogeografię i dowody molekularne (DNA), a w punkcie b zastosuj mechanizm doboru naturalnego.'
answer: '**a)** Dowolne dwa spośród: **skamieniałości i formy pośrednie** (np. *Archaeopteryx* – pokazują stopniowe zmiany organizmów w czasie i łączenie cech różnych grup), **dowody molekularne** (wspólny kod DNA i tym większe podobieństwo sekwencji DNA, im bliższe pokrewieństwo gatunków), **rozmieszczenie organizmów / biogeografia** (np. zróżnicowanie gatunków na odizolowanych wyspach takich jak Galapagos albo torbacze w Australii). *(1 pkt)* **b)** Poprawne wyjaśnienie: w populacji zięb istniała naturalna, dziedziczna zmienność kształtu dziobów. Na wyspie z twardymi orzechami ptaki o przypadkowo masywniejszych dziobach łatwiej zdobywały pokarm, częściej przeżywały i wydawały więcej potomstwa, przekazując mu allele silniejszego dzioba. Z pokolenia na pokolenie ten kształt dzioba zdominował populację. *(1 pkt)*'
```

## Zadanie 8. Zadanie problemowe – dwie twarze mutacji (2 pkt)

```reveal
title: Zadanie 8 – dlaczego mutacje są niezbędne dla przetrwania życia? (2 pkt)
prompt: 'Wiele osób uważa, że „gdyby w DNA nigdy nie zachodziły żadne mutacje, wszystkie organizmy na Ziemi byłyby zdrowsze i bezpieczniejsze”. Z jednej strony racja – nie byłoby chorób genetycznych. Wyjaśnij jednak, **jakie groźne skutki** dla różnorodności i przetrwania gatunków w zmieniającym się środowisku miałby całkowity brak mutacji.'
hint: 'Połącz rolę mutacji jako źródła zmienności genetycznej z działaniem doboru naturalnego.'
answer: 'Mutacje (w komórkach rozrodczych) są pierwotnym źródłem **nowych alleli i zmienności genetycznej** (1 pkt). Bez nich wszystkie osobniki w populacji miałyby niemal takie same warianty genów. Gdyby zmienił się klimat, pojawił się nowy drapieżnik lub nowa choroba, w populacji zabrakłoby osobników z przypadkowymi, korzystnymi cechami pozwalającymi przetrwać – **dobór naturalny nie miałby z czego wybierać**, co prowadziłoby do wymierania gatunków i zatrzymania ewolucji (1 pkt).'
```

## Samoocena – sprawdź swój wynik

Zsumuj punkty ze wszystkich 8 zadań (maksymalnie **24 pkt**) i zobacz, co mówi Twój wynik:

| liczba punktów | jak poszło? | co warto zrobić dalej? |
|---|---|---|
| **21–24 pkt** | **Świetny wynik!** Swobodnie łączysz DNA, prawa Mendla, zmienność i ewolucję. | Możesz przejść z czystym sumieniem do Rozdziału 2 albo pomóc koledze lub koleżance w powtórce krzyżówek! |
| **16–20 pkt** | **Bardzo dobry poziom.** Rozumiesz główne idee, zostały tylko drobne potknięcia. | Zajrzyj do tych 1–2 zadań, w których uciekły punkty, i powtórz odpowiednie fiszki z lekcji powtórkowej. |
| **11–15 pkt** | **Solidne podstawy, ale coś jeszcze wymaga treningu.** | Sprawdź, czy trudniejsze były krzyżówki (wróć do lekcji *Pierwsze prawo Mendla* i *Dziedziczenie płci*), czy ewolucja (wróć do lekcji *Ewolucja i dobór naturalny*). |
| **0–10 pkt** | **Dobra diagnoza przed kartkówką w szkole!** Wiesz już dokładnie, nad czym popracować. | Przejdź jeszcze raz lekcję *Powtórka: dziedziczność, zmienność i ewolucja*, zrób 3 krzyżówki na kartce i wróć do tego sprawdzianu za dwa dni. |

## Podsumowanie

- Ten sprawdzian pozwala ocenić opanowanie czterech kluczowych filarów Rozdziału 1: **roli DNA i mutacji**, **rozróżniania zmienności genetycznej i środowiskowej**, **stosowania I prawa Mendla w krzyżówkach i dziedziczeniu płci** oraz **rozumienia dowodów ewolucji i mechanizmu doboru naturalnego**.
- Każdy błąd na próbnym sprawdzianie to cenna wskazówka – dokładnie wiesz, którą część materiału jeszcze raz przećwiczyć.
