---
title: 'Laboratorium: siatki graniastosłupów i ostrosłupów'
requirements: ["kl4-6.X.3", "kl4-6.X.4"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz poprawną siatkę sześcianu, prostopadłościanu, graniastosłupa i ostrosłupa od „oszukanej”,'
  - 'wskażesz, które ściany znajdą się naprzeciwko siebie po złożeniu siatki,'
  - 'zaprojektujesz siatkę graniastosłupa prostego trójkątnego oraz ostrosłupa prawidłowego czworokątnego,'
  - 'samodzielnie wytniesz i skleisz dokładne modele przestrzenne krok po kroku.'
keywords: [siatka bryły, model przestrzenny, sześcian, prostopadłościan, graniastosłup prosty, ostrosłup prawidłowy, laboratorium]
---

## Rozłożone pudełko – czym jest siatka bryły?

Rozklej ostrożnie puste pudełko po herbacie albo po małych płatkach śniadaniowych i rozłóż je całkowicie na płasko na biurku. Właśnie patrzysz na **siatkę prostopadłościanu**!

```callout
kind: definicja
title: Siatka wielościanu
text: |-
  **Siatka bryły** to płaska figura złożona ze wszystkich ścian tej bryły połączonych ze sobą wzdłuż wybranych krawędzi tak, że po zagięciu wzdłuż linii zgięcia wszystkie ściany zamykają się dokładnie w całą bryłę – bez dziur i bez nakładania się na siebie.
```

W tym laboratorium wcielisz się w konstruktora opakowań i modeli przestrzennych: najpierw nauczysz się bezbłędnie rozpoznawać „oszukane” siatki, a potem zaprojektujesz i skleisz własne bryły z kartonu!

## Jak wyłapać „oszukaną” siatkę sześcianu bez wycinania?

```scene
model: matematyka/skladana-siatka
title: Detektyw siatek sześcianu
caption: Wybierz układ i złóż go suwakiem. Kliknij kwadrat, żeby zrobić z niego dno. Różowe ściany nachodzą na siebie, różowa ramka to dziura.
height: 450
params: { numer: 1 }
controls:
  - id: pulapka
    label: Układ
    type: choice
    value: brak
    options:
      - { value: brak, label: krzyż (poprawna) }
      - { value: pasek, label: pięć w rzędzie }
      - { value: blok, label: blok 2 × 2 }
      - { value: wieczka, label: dwa daszki z jednej strony }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Wybierz podłogę
    text: Sześć kwadratów w kształcie krzyża. Kwadrat w zielonej ramce przyciskamy do stołu – to **dno**. Zielone linie to zgięcia.
    state: { pulapka: brak, numer: 1, zloz: 0 }
  - title: Klapki pudełka
    text: Sąsiedzi dna unoszą się jak klapki pudełka, a ostatni kwadrat zamyka je od góry. Przód, tył, lewo, prawo i góra dostały po jednej ścianie – siatka jest poprawna.
    state: { pulapka: brak, numer: 1, zloz: 100 }
  - title: Pułapka pięciu w rzędzie
    text: Tu wszystkie kwadraty leżą w jednym rzędzie. Pas dookoła sześcianu ma tylko $4$ ściany – co stanie się z piątym?
    state: { pulapka: pasek, zloz: 0 }
  - title: Piąty wpada na pierwszy
    text: Cztery kwadraty zamykają pętlę jak opaska. Piąty kładzie się na pierwszym, szósty na drugim, a dwie przeciwległe ściany zostają otwarte.
    state: { pulapka: pasek, zloz: 100 }
  - title: Pułapka bloku 2 × 2
    text: W tym układzie cztery kwadraty tworzą większy kwadrat $2 \times 2$. Przy jednym wierzchołku sześcianu mieszczą się tylko $3$ ściany – czwarta wpada na sąsiada.
    state: { pulapka: blok, zloz: 100 }
  - title: Dwa daszki z jednej strony
    text: Pasek z $4$ kwadratów jest dobry, ale oba dodatkowe kwadraty są po tej samej stronie paska. Na górze ściana jest podwójna, a dół zostaje dziurawy.
    state: { pulapka: wieczka, zloz: 100 }
  - title: Twoja kolej
    text: Wróć do krzyża, kliknij inny kwadrat jako dno i złóż siatkę jeszcze raz. Potem złóż każdą pułapkę i sprawdź, czy zmiana dna coś pomaga.
    state: { pulapka: brak, numer: 1, zloz: 0 }
parts:
  - id: dno
    name: Dno („podłoga”)
    text: Kwadrat, który zostaje na stole. Kliknij inny kwadrat w modelu, a stanie się nowym dnem.
  - id: sciany
    name: Pozostałe ściany
    text: Podnoszą się na zawiasach – najpierw sąsiedzi dna, potem kwadraty przyczepione do nich.
  - id: zgiecia
    name: Zgięcia
    text: Krawędzie, których nie rozcinamy. W każdej siatce sześcianu jest ich dokładnie $5$.
  - id: kolizja
    name: Kolizja i dziura
    text: Na różowo ściany, które trafiły w to samo miejsce. Różowa ramka to miejsce, w którym ściany zabrakło.
```

Narysowanie sześciu połączonych ze sobą kwadratów wcale nie gwarantuje, że złożą się w kostkę! Zanim weźmiesz do ręki nożyczki, sprawdź trzy zasady detektywa siatek:

1. **Test liczby i kształtu ścian:** czy są dokładnie wszystkie ściany bryły i czy stykające się po złożeniu krawędzie mają równą długość?
2. **Test nakładania się (pułapki w sześcianie):**
   - **Pułapka bloku $2 \times 2$:** jeśli gdziekolwiek w siatce sześcianu cztery kwadraty tworzą większy kwadrat $2 \times 2$, siatka jest **błędna** – przy zginaniu dwie ściany wpadną na siebie!
   - **Pułapka pięciu w jednym rzędzie:** pas boczny sześcianu ma tylko $4$ ściany. Jeśli $5$ kwadratów leży w jednej prostej linii, piąty nałoży się dokładnie na pierwszy!
   - **Pułapka „dwóch daszków z jednej strony”:** jeśli masz pasek z $4$ kwadratów, jedna podstawa musi wystawać u góry paska, a druga u dołu. Gdy obie są po tej samej stronie, obie złożą się na górze, a dół kostki zostanie dziurawy!
3. **Test wyobraźni (wybierz „podłogę”):** w myślach przyciśnij jeden ze środkowych kwadratów do stołu jako dno, a sąsiednie ściany unoś do góry jak klapki pudełka. Od razu poczujesz, czy każde miejsce (przód, tył, lewo, prawo, góra) dostanie dokładnie jedną ścianę!

```callout
kind: ciekawostka
title: Jedenaście prawdziwych twarzy sześcianu
text: |-
  Ile różnych poprawnych siatek ma zwykły sześcian (nie licząc obrotów i odbić lustrzanych)? Dokładnie **$11$**! Najbardziej znane przypominają krzyż (układ $1-4-1$, w sześciu wariantach przesunięcia „uszek”), ale działają także układy $1-3-2$, schodkowy układ $2-2-2$ oraz dwa przesunięte paski po trzy kwadraty ($3-3$)!
```

## Jak zbudowane są siatki różnych graniastosłupów i ostrosłupów?

Każda rodzina brył ma swoją czytelną „architekturę” siatki:

| Bryła | Z jakich figur składa się siatka? | Najważniejsza zasada dopasowania krawędzi |
|---|---|---|
| Prostopadłościan ($a \times b \times c$) | $3$ pary identycznych prostokątów ($a \times b$, $a \times c$, $b \times c$) | W pasku czterech ścian bocznych szerokości przeplatają się naprzemiennie: **$a, b, a, b$** |
| Graniastosłup prosty trójkątny | $3$ prostokąty o tej samej wysokości $H$ oraz $2$ identyczne trójkąty | Szerokości prostokątów paska muszą być równe bokom trójkąta podstawy ($a, b, c$); trójkąty po przeciwnych stronach paska |
| Ostrosłup prawidłowy czworokątny | $1$ kwadrat podstawy oraz $4$ identyczne trójkąty równoramienne | Najwygodniej ułożyć w „gwiazdę” wokół kwadratu; wysokość trójkąta musi być **większa niż połowa boku kwadratu**! |
| Ostrosłup prawidłowy trójkątny | $1$ trójkąt równoboczny podstawy oraz $3$ identyczne trójkąty równoramienne | Trzy trójkąty doklejone do boków podstawy; w czworościanie foremnym wszystkie $4$ ściany są równoboczne |

```scene
model: matematyka/siatka-skladana
title: Jak wysoki musi być trójkąt?
caption: 'Kwadrat ma bok 6 cm. Ustaw wysokość trójkątów i złóż siatkę. Żółty odcinek to wysokość trójkąta, przerywany – połowa boku kwadratu.'
height: 460
params: { bryla: ostroslup, a: 6 }
controls:
  - { id: h, label: Wysokość trójkąta, type: slider, min: 1, max: 9, step: 0.5, value: 7, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
steps:
  - title: Gwiazda na stole
    text: 'Kwadrat $6\ \text{cm} \times 6\ \text{cm}$ i cztery trójkąty o wysokości $7\ \text{cm}$. Przerywany odcinek biegnie od środka kwadratu do jego boku – ma $3\ \text{cm}$.'
    state: { h: 7, zloz: 0 }
  - title: Wysoka piramida
    text: 'Trójkąty unoszą się na zawiasach i ich czubki spotykają się wysoko nad środkiem kwadratu, bo $7\ \text{cm} > 3\ \text{cm}$.'
    state: { h: 7, zloz: 100 }
  - title: Niższe trójkąty
    text: 'Przy wysokości $4\ \text{cm}$ czubki też się spotykają, ale piramida jest dużo niższa.'
    state: { h: 4, zloz: 100 }
  - title: Dokładnie połowa boku
    text: 'Wysokość $3\ \text{cm}$ to dokładnie połowa boku. Trójkąty kładą się płasko i przykrywają kwadrat – wychodzi koperta zamiast piramidy. Żółta wysokość trójkąta przykryła dokładnie przerywaną połowę boku.'
    state: { h: 3, zloz: 100 }
  - title: Za krótkie
    text: 'Przy $2\ \text{cm}$ nawet położone płasko trójkąty nie sięgają środka. Różowe pole to miejsce, którego nic nie przykryło – boki trójkątów nigdzie się nie stykają.'
    state: { h: 2, zloz: 100 }
  - title: Twoja kolej
    text: Ustaw wysokość suwakiem i złóż siatkę. Poniżej jakiej wysokości piramida nie może się zamknąć?
    state: { h: 5, zloz: 0 }
parts:
  - id: podstawy
    name: Podstawa
    text: Kwadrat o boku $6\ \text{cm}$ – zostaje na stole.
  - id: sciany-boczne
    name: Ściany boczne
    text: Cztery jednakowe trójkąty równoramienne doklejone do boków kwadratu.
  - id: wysokosc
    name: Wysokość trójkąta
    text: Odcinek od środka boku kwadratu do czubka trójkąta. Po złożeniu biegnie po ścianie bocznej aż do wierzchołka piramidy.
  - id: polowa-boku
    name: Połowa boku
    text: 'Odcinek od środka kwadratu do środka jego boku: $6 : 2 = 3\ \text{cm}$. Wysokość trójkąta musi być od niego dłuższa.'
```

```callout
kind: uwaga
title: Pułapka płaskiej piramidy!
text: |-
  Jeśli projektujesz siatkę **ostrosłupa prawidłowego czworokątnego** o podstawie kwadratu o boku $6\ \text{cm}$, to wysokość każdego trójkąta ściany bocznej **musi być dłuższa niż $3\ \text{cm}$** (połowa boku kwadratu).

  Gdyby miała dokładnie $3\ \text{cm}$, cztery trójkąty po złożeniu spotkałyby się płasko w samym środku kwadratu – wyszłaby płaska koperta zamiast przestrzennej piramidy!
```

## Laboratorium: projektujesz i sklejasz dwa modele krok po kroku

Przygotuj: kartkę z bloku technicznego (albo cieńszy brystol), zaostrzony ołówek, linijkę, ekierkę, cyrkiel, nożyczki oraz klej w sztyfcie. Wybierz jeden z projektów – albo wykonaj oba!

- **Projekt A – graniastosłup prosty trójkątny:** podstawą jest trójkąt równoboczny o boku $5\ \text{cm}$, a wysokość graniastosłupa wynosi $8\ \text{cm}$.
- **Projekt B – ostrosłup prawidłowy czworokątny:** podstawą jest kwadrat o boku $6\ \text{cm}$, a wysokość każdej trójkątnej ściany bocznej wynosi $7\ \text{cm}$ (zauważ: $7\ \text{cm} > 3\ \text{cm}$, więc piramida będzie wysoka i smukła!).

```scene
model: matematyka/siatka-skladana
title: Projekty A i B na stole
caption: Wybierz projekt i przejdź kroki instrukcji. Szare paski to zakładki do klejenia – przy składaniu chowają się do środka.
height: 470
controls:
  - id: bryla
    label: Projekt
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: A – graniastosłup }
      - { value: ostroslup, label: B – ostrosłup }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: zakladki, label: Zakładki, type: toggle, value: false }
steps:
  - title: A – część główna
    text: 'Prostokąt $15\ \text{cm} \times 8\ \text{cm}$ podzielony na trzy prostokąty $5\ \text{cm} \times 8\ \text{cm}$. To trzy ściany boczne.'
    state: { bryla: graniastoslup, etap: glowna, zloz: 0, zakladki: false }
  - title: A – podstawy
    text: 'Nad środkowym prostokątem i pod nim dwa trójkąty równoboczne o boku $5\ \text{cm}$ – podstawy graniastosłupa.'
    state: { bryla: graniastoslup, etap: siatka, zloz: 0, zakladki: false }
  - title: A – zakładki
    text: 'Jedna zakładka na wolnym brzegu paska i po dwie na wolnych bokach obu trójkątów – razem $5$, tyle ile krawędzi trzeba skleić.'
    state: { bryla: graniastoslup, etap: siatka, zloz: 0, zakladki: true }
  - title: A – składamy
    text: Boczne prostokąty podnoszą się i spotykają nad środkowym. Potem trójkąty zamykają oba końce.
    state: { bryla: graniastoslup, etap: siatka, zloz: 100, zakladki: true }
  - title: B – część główna
    text: 'Kwadrat $6\ \text{cm} \times 6\ \text{cm}$ w środku kartki – podstawa ostrosłupa.'
    state: { bryla: ostroslup, etap: glowna, zloz: 0, zakladki: false }
  - title: B – gwiazda i zakładki
    text: 'Przy każdym boku kwadratu trójkąt o wysokości $7\ \text{cm}$. Zakładka zawsze po prawej stronie trójkąta – $4$ zakładki na $4$ krawędzie boczne.'
    state: { bryla: ostroslup, etap: siatka, zloz: 0, zakladki: true }
  - title: B – składamy
    text: Trójkąty unoszą się, a ich boki schodzą się parami. Czubki spotykają się nad środkiem kwadratu.
    state: { bryla: ostroslup, etap: siatka, zloz: 100, zakladki: true }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Projekt A: dwa trójkąty równoboczne. Projekt B: kwadrat.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Projekt A: trzy prostokąty $5\ \text{cm} \times 8\ \text{cm}$. Projekt B: cztery trójkąty równoramienne.'
  - id: zakladki
    name: Zakładki
    text: 'Paski szerokości ok. $0{,}7\ \text{cm}$ przy krawędziach, które trzeba skleić. Widać je na płaskiej siatce (przełącznik „Zakładki”).'
```

```steps
title: Instrukcja laboratoryjna – od kartki do sztywnego modelu 3D
steps:
  - icon: '📐'
    title: 'Krok 1: Narysuj dokładnie część główną siatki'
    text: 'W **Projekcie A** narysuj duży prostokąt o szerokości $15\ \text{cm}$ i wysokości $8\ \text{cm}$, a potem podziel go pionowo na trzy równe prostokąty $5\ \text{cm} \times 8\ \text{cm}$. W **Projekcie B** narysuj za pomocą ekierki dokładny kwadrat $6\ \text{cm} \times 6\ \text{cm}$ w samym środku kartki.'
  - icon: '🧭'
    title: 'Krok 2: Doklej brakujące ściany (cyrklem lub z wysokością)'
    text: 'W **Projekcie A** nad środkowym prostokątem i pod nim skonstruuj cyrklem (rozwartość $5\ \text{cm}$) dwa trójkąty równoboczne – to będą podstawy. W **Projekcie B** na środku każdego z czterech boków kwadratu odłóż na zewnątrz prostopadły odcinek długości $7\ \text{cm}$ i połącz jego koniec z dwoma narożnikami boku – powstanie symetryczna gwiazda czterech trójkątów.'
  - icon: '🏷️'
    title: 'Krok 3: Dodaj zakładki do klejenia (ok. 7 mm)'
    text: 'Pamiętaj o wąskich „skrzydełkach” (trapezach o szerokości ok. $0{,}7\ \text{cm}$) przy co drugiej parze krawędzi, które mają się ze sobą zetknąć! W **Projekcie A** dorysuj zakładkę na jednym wolnym pionowym brzegu paska oraz po dwie zakładki na wolnych bokach obu trójkątów. W **Projekcie B** dorysuj zakładkę zawsze po prawej stronie każdego z czterech trójkątów.'
  - icon: '✂️'
    title: 'Krok 4: Wytnij po obrysie zewnętrznym'
    text: 'Tnij starannie wyłącznie wzdłuż zewnętrznych krawędzi (nie odcinaj zakładek ani wewnętrznych linii zgięcia!).'
  - icon: '📏'
    title: 'Krok 5: Zrób rowki zgięcia (bigowanie)'
    text: 'Przyłóż linijkę do każdej wewnętrznej linii zgięcia i delikatnie przejedź po niej czubkiem zamkniętych nożyczek (albo wypisanym długopisem). Karton zegnie się potem idealnie równo jak fabryczne pudełko!'
  - icon: '🧴'
    title: 'Krok 6: Przymierz „na sucho” i sklej model'
    text: 'Zegnij wszystkie ściany i zakładki do środka, sprawdź, czy krawędzie schodzą się bez szczelin, a następnie posmaruj zakładki klejem i dociskaj kolejno palcami przez kilka sekund. Gotowe!'
done: Mój model stoi równo na biurku!
```

## Zagadki z wyobraźni przestrzennej

```match
title: Połącz opis siatki z bryłą, która powstanie po jej złożeniu
pairs:
  - { left: 'Sześć jednakowych kwadratów w kształcie krzyża', right: 'Sześcian' }
  - { left: 'Kwadrat w środku i cztery trójkąty równoramienne wokół niego', right: 'Ostrosłup prawidłowy czworokątny' }
  - { left: 'Cztery jednakowe trójkąty równoboczne ułożone w jeden duży trójkąt', right: 'Czworościan foremny (ostrosłup trójkątny)' }
  - { left: 'Pasek trzech prostokątów i dwa przystające trójkąty po obu jego stronach', right: 'Graniastosłup prosty trójkątny' }
  - { left: 'Pasek pięciu prostokątów i dwa przystające pięciokąty po obu stronach', right: 'Graniastosłup prosty pięciokątny' }
```

```reveal
title: Zadanie 1 – kostka do gry i przeciwległe ściany
prompt: 'Na siatce sześcianu w kształcie krzyża poziomy pasek ma kolejno ściany oznaczone literami **A, B, C, D**. Nad ścianą **B** doklejona jest ściana **E**, a pod ścianą **B** – ściana **F**. Po złożeniu sześcianu które pary ścian znajdą się naprzeciwko siebie? Ile oczek należy wpisać na ścianach **C, D, F**, jeśli na kostce suma oczek na przeciwległych ścianach wynosi $7$, a na **A** jest $1$, na **B** jest $2$, a na **E** są $3$ oczka?'
hint: 'Wyobraź sobie, że ściana B leży płasko na stole jako dno pudełka. Które ściany staną pionowo, a która przykryje pudełko z góry?'
answer: |-
  Gdy ściana **B** jest dnem pudełka:
  - **A** staje się lewą ścianą, **C** prawą ścianą, więc **A leży naprzeciwko C**,
  - **D** zagina się z prawej strony aż na samą górę jako pokrywka, więc **B leży naprzeciwko D**,
  - **E** staje się tylną ścianą, a **F** przednią, więc **E leży naprzeciwko F**.

  Liczba oczek (suma naprzeciwko równa $7$):
  - na **C** (naprzeciwko A = $1$): $7 - 1 = 6$ oczek,
  - na **D** (naprzeciwko B = $2$): $7 - 2 = 5$ oczek,
  - na **F** (naprzeciwko E = $3$): $7 - 3 = 4$ oczka.
```

```reveal
title: Zadanie 2 – wykryj błąd w siatce prostopadłościanu!
prompt: 'Kacper zaprojektował siatkę prostopadłościanu o wymiarach $4\ \text{cm} \times 2\ \text{cm} \times 5\ \text{cm}$. Narysował w jednym pasku cztery prostokąty o wysokości $5\ \text{cm}$ i szerokościach kolejno: $4\ \text{cm}$, $4\ \text{cm}$, $2\ \text{cm}$, $2\ \text{cm}$. U góry i u dołu dokleił prostokąty $4\ \text{cm} \times 2\ \text{cm}$. Dlaczego jego pudełko nie zamknie się poprawnie?'
hint: 'Prześledź krawędzie prostokątnej podstawy $4\ \text{cm} \times 2\ \text{cm}$ po kolei dookoła obwodu!'
answer: |-
  Boki prostokąta w podstawie biegną **naprzemiennie**: $4\ \text{cm}$, $2\ \text{cm}$, $4\ \text{cm}$, $2\ \text{cm}$.

  W pasku Kacpra dwa prostokąty szerokości $4\ \text{cm}$ stoją tuż obok siebie! Po zagięciu drugi prostokąt szerokości $4\ \text{cm}$ trafi na krawędź podstawy o długości zaledwie $2\ \text{cm}$ – będzie więc za szeroki o $2\ \text{cm}$, a w innym miejscu zabraknie materiału. Poprawna kolejność w pasku to **$4, 2, 4, 2$**.
```

```reveal
title: Zadanie 3 – zaskakująca zagadka obwodu siatki sześcianu
prompt: 'Wycinasz z kartonu dowolną poprawną siatkę sześcianu o krawędzi $3\ \text{cm}$. Jaką łączną długość ma linia cięcia nożyczkami (czyli zewnętrzny obwód siatki)? Czy wynik zależy od tego, którą z 11 siatek sześcianu wybierzesz?'
hint: 'Policz krawędzie zewnętrzne na siatce w kształcie krzyża (albo zastanów się, ile krawędzi jest wspólnych wewnątrz siatki łączącej $6$ kwadratów).'
answer: |-
  Sześć oddzielnych kwadratów miałoby razem $6 \cdot 4 = 24$ krawędzie. Aby połączyć $6$ kwadratów w jedną spójną siatkę bez pętli, dokładnie **$5$ krawędzi** znajduje się wewnątrz siatki (jako linie zgięcia). Każda linia zgięcia łączy dwa boki sąsiednich kwadratów, więc „zabiera” $2$ brzegi z zewnątrz:

  $$
  24 - 2 \cdot 5 = 14\ \text{krawędzi zewnętrznych}
  $$

  Dla krawędzi $3\ \text{cm}$ długość cięcia wynosi $14 \cdot 3\ \text{cm} = 42\ \text{cm}$ – i **zawsze wynosi tyle samo**, niezależnie od tego, którą z $11$ siatek sześcianu wybierzesz!
```

## Sprawdź się

```quiz
title: Siatki graniastosłupów i ostrosłupów
questions:
  - question: 'Z jakich figur składa się siatka graniastosłupa prostego trójkątnego?'
    options:
      - text: 'Z $3$ prostokątów i $2$ przystających trójkątów'
        correct: true
      - text: 'Z $2$ prostokątów i $3$ przystających trójkątów'
        feedback: 'Graniastosłup trójkątny ma dwie trójkątne podstawy i trzy prostokątne ściany boczne.'
      - text: 'Z $4$ trójkątów'
        feedback: 'To siatka ostrosłupa trójkątnego, a nie graniastosłupa!'
      - text: 'Z $3$ kwadratów i $2$ kół'
    explanation: 'Graniastosłup trójkątny ma dwie identyczne podstawy w kształcie trójkątów i trzy prostokątne ściany boczne.'
  - question: 'Który z poniższych układów $6$ jednakowych kwadratów NIE złoży się w sześcian?'
    options:
      - text: 'Pasek $4$ kwadratów w rzędzie oraz $2$ dodatkowe kwadraty doklejone z tej samej (górnej) strony paska'
        correct: true
      - text: 'Pasek $4$ kwadratów w rzędzie oraz po $1$ kwadracie doklejonym po przeciwnych stronach paska'
        feedback: 'To klasyczny poprawny układ $1-4-1$ – złoży się idealnie w sześcian!'
      - text: 'Dwa przesunięte względem siebie paski po $3$ kwadraty (stykające się jedną krawędzią)'
        feedback: 'Układ $3-3$ jest jedną z $11$ poprawnych siatek sześcianu!'
      - text: 'Trzy schodkowo przesunięte pary kwadratów (układ $2-2-2$)'
        feedback: 'Układ schodkowy $2-2-2$ bez bloku $2 \times 2$ również poprawnie złoży się w sześcian.'
    explanation: 'Jeśli oba „wieczka” są po tej samej stronie paska $4$ ścian bocznych, nałożą się na siebie z jednej strony, a dół sześcianu zostanie pusty.'
  - question: 'W siatce prostopadłościanu o wymiarach $3\ \text{cm} \times 5\ \text{cm} \times 8\ \text{cm}$ pasek ścian bocznych ma wysokość $8\ \text{cm}$. W jakiej kolejności muszą pojawiać się szerokości czterech kolejnych prostokątów w pasku?'
    options:
      - text: '$3\ \text{cm},\ 5\ \text{cm},\ 3\ \text{cm},\ 5\ \text{cm}$'
        correct: true
      - text: '$3\ \text{cm},\ 3\ \text{cm},\ 5\ \text{cm},\ 5\ \text{cm}$'
        feedback: 'Krawędzie podstawy $3\ \text{cm} \times 5\ \text{cm}$ nie stoją po dwie takie same obok siebie – muszą się przeplatać!'
      - text: '$8\ \text{cm},\ 5\ \text{cm},\ 8\ \text{cm},\ 5\ \text{cm}$'
        feedback: '$8\ \text{cm}$ to wysokość paska, więc krawędzie podstawy to $3\ \text{cm}$ i $5\ \text{cm}$.'
      - text: '$3\ \text{cm},\ 5\ \text{cm},\ 8\ \text{cm},\ 3\ \text{cm}$'
    explanation: 'Obchodząc prostokątną podstawę o bokach $3\ \text{cm}$ i $5\ \text{cm}$, mijamy boki naprzemiennie: $3, 5, 3, 5$.'
  - question: 'Z jakich figur składa się siatka ostrosłupa prawidłowego czworokątnego?'
    options:
      - text: 'Z $1$ kwadratu i $4$ identycznych trójkątów równoramiennych'
        correct: true
      - text: 'Z $2$ kwadratów i $4$ prostokątów'
        feedback: 'To siatka graniastosłupa prawidłowego czworokątnego, nie ostrosłupa!'
      - text: 'Z $1$ kwadratu i $4$ prostokątów'
      - text: 'Z $1$ trójkąta i $4$ kwadratów'
    explanation: 'Ostrosłup prawidłowy czworokątny ma kwadrat w podstawie i cztery przystające trójkąty równoramienne jako ściany boczne.'
  - question: 'Projektujesz siatkę ostrosłupa prawidłowego czworokątnego o podstawie kwadratu o boku $8\ \text{cm}$. Która wysokość trójkątnej ściany bocznej pozwoli poprawnie zamknąć model w przestrzeni?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: '$4\ \text{cm}$ to dokładnie połowa boku kwadratu! Trójkąty położyłyby się całkiem płasko na podstawie.'
      - text: '$3\ \text{cm}$'
        feedback: 'Trójkąty byłyby za krótkie – w ogóle by się ze sobą nie zetknęły!'
      - text: '$2\ \text{cm}$'
    explanation: 'Aby czubki trójkątów mogły się podnieść ponad podstawę i połączyć w jednym punkcie, wysokość ściany bocznej musi być większa niż połowa boku kwadratu (większa niż $4\ \text{cm}$).'
```

## Podsumowanie

- **Siatka** pokazuje wszystkie ściany bryły rozłożone na płaszczyźnie; po zagięciu nie może zostawiać dziur ani nakładać ścian na siebie.
- W siatce **sześcianu** wystrzegaj się bloku $2 \times 2$, pięciu kwadratów w jednej linii oraz dwóch podstaw po tej samej stronie paska.
- W siatce **prostopadłościanu** i **graniastosłupa prostego** krawędzie stykające się po złożeniu muszą mieć równe długości (w pasku prostopadłościanu wymiary przeplatają się naprzemiennie: $a, b, a, b$).
- W **ostrosłupie prawidłowym czworokątnym** wysokość trójkątnych ścian bocznych musi być większa niż połowa boku kwadratu podstawy.
- Przy budowie modeli przestrzennych pamiętaj o **zakładkach do klejenia** i delikatnym zaznaczeniu linii zgięcia przy linijce.
