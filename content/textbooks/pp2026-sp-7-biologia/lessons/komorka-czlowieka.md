---
title: Zajrzyj do wnętrza komórki
requirements: ["2.1"]
minutes: 45
status: szkic
goals:
  - wskażesz w modelu komórki błonę komórkową, cytozol i jądro komórkowe,
  - wyjaśnisz, do czego te elementy służą,
  - poznasz organelle, które widać dopiero pod mikroskopem elektronowym, i ich zadania,
  - odróżnisz cytozol od cytoplazmy.
keywords: [komórka zwierzęca, błona komórkowa, cytozol, cytoplazma, jądro komórkowe, DNA, mitochondrium, rybosom, siateczka śródplazmatyczna, aparat Golgiego, organellum]
---

## Z płaskiego obrazka do bryły

Pod mikroskopem komórki policzka wyglądały jak płaskie plamki z kropką w środku. Ale komórka to nie rysunek — to **bryła**, maleńki woreczek pełen życia.

Mikroskop optyczny pokazuje tylko trzy elementy: **błonę**, **cytozol** i **jądro**. Mikroskop elektronowy powiększa nawet milion razy. Pod nim widać, że komórka jest pełna drobnych struktur — **organelli**. Każde z nich ma swoje zadanie, jak narządy w ciele.

## Model komórki człowieka

Przejdź przewodnik. Potem przełącz się na „Odkrywaj” i obróć komórkę — kliknij każdy element.

```scene
model: biologia/komorka-zwierzeca
title: Komórka zwierzęca — np. komórka człowieka
caption: Model nie zachowuje proporcji — organelle są w nim dużo większe niż w prawdziwej komórce, a kolory są umowne.
height: 500
controls:
  - { id: ruch, label: Ruch cytozolu, type: toggle, value: true }
  - { id: energia, label: Uwalnianie energii, type: toggle }
  - { id: transport, label: Transport pęcherzyków, type: toggle }
steps:
  - title: Jedna z bilionów
    text: To model **komórki zwierzęcej** — takiej jak komórki Twojego ciała. W ciele człowieka jest ich około 30 bilionów. Większość ma od 10 do 30 mikrometrów.
    state: { ruch: true, energia: false, transport: false }
  - title: Błona komórkowa
    text: Całą komórkę otacza **błona komórkowa** — cienka i elastyczna. Wpuszcza do środka to, co potrzebne (np. tlen, cukier), i wypuszcza to, co zbędne. Zielone kropki to białka błony — m.in. odbierają sygnały z otoczenia.
    focus: blona
  - title: Cytozol
    text: Wnętrze wypełnia **cytozol** — półpłynna substancja, głównie woda z rozpuszczonymi cukrami, solami i białkami. Jest ciągle w ruchu. Zachodzi w nim wiele procesów życiowych.
    focus: cytozol
  - title: Jądro komórkowe
    text: '**Jądro** to centrum dowodzenia. Zawiera **DNA** — zapis informacji o budowie i działaniu komórki. Jądro otacza podwójna otoczka z porami. W środku widać ciemniejsze **jąderko**.'
    focus: jadro
  - title: Mitochondria
    text: '**Mitochondria** uwalniają energię z pokarmu — w procesie zwanym **oddychaniem komórkowym**. Potrzebują do tego tlenu. Tę energię komórka zużywa do wszystkich swoich czynności.'
    focus: mitochondria
    state: { energia: true }
  - title: Rybosomy
    text: Maleńkie kuleczki to **rybosomy**. Według informacji z DNA składają **białka** — budulec komórki.
    focus: rybosomy
    state: { energia: false }
  - title: Siateczka śródplazmatyczna
    text: Wokół jądra rozciąga się **siateczka śródplazmatyczna** — sieć kanalików i woreczków. Przewozi substancje po komórce. Część siateczki pokrywają rybosomy.
    focus: siateczka
  - title: Aparat Golgiego
    text: '**Aparat Golgiego** to stos spłaszczonych woreczków. Pakuje substancje w pęcherzyki i wysyła je w drogę — także na zewnątrz komórki. Popatrz, jak pęcherzyki płyną do błony.'
    focus: golgi
    state: { transport: true }
  - title: Wszystko razem
    text: Cytozol razem z organellami nazywamy **cytoplazmą**. Komórka działa jak zgrany zespół — każda część robi coś innego, ale wszystkie pracują na całość.
    state: { ruch: true, energia: true, transport: true }
parts:
  - id: blona
    name: Błona komórkowa
    text: Cienka, elastyczna granica komórki. **Oddziela** wnętrze od otoczenia i **reguluje**, jakie substancje wnikają do komórki i z niej wychodzą. Ma białka, które odbierają sygnały.
  - id: cytozol
    name: Cytozol
    text: Półpłynna substancja wypełniająca komórkę, głównie woda z rozpuszczonymi substancjami. Zachodzi w niej wiele **procesów życiowych**. Cytozol z organellami to **cytoplazma**.
  - id: jadro
    name: Jądro komórkowe
    text: Zawiera **DNA** — informację genetyczną. **Kieruje** życiem komórki i przekazuje informację komórkom potomnym. Widać je pod mikroskopem optycznym, zwłaszcza po wybarwieniu.
  - id: mitochondria
    name: Mitochondria
    text: '„Elektrownie” komórki: z udziałem tlenu **uwalniają energię** z substancji pokarmowych (oddychanie komórkowe). Najwięcej mają ich komórki, które dużo pracują — np. mięśniowe.'
  - id: rybosomy
    name: Rybosomy
    text: Bardzo małe struktury, które **wytwarzają białka**. Są w cytozolu i na siateczce śródplazmatycznej.
  - id: siateczka
    name: Siateczka śródplazmatyczna
    text: Sieć kanalików i spłaszczonych woreczków. **Transportuje** substancje wewnątrz komórki; na jej powierzchni pracują rybosomy.
  - id: golgi
    name: Aparat Golgiego
    text: Stos spłaszczonych woreczków. **Przerabia, pakuje i wysyła** substancje — w pęcherzykach, które płyną np. do błony komórkowej.
```

```callout
kind: definicja
title: Cytozol czy cytoplazma?
text: "**Cytozol** to sama półpłynna substancja wypełniająca komórkę. **Cytoplazma** to cytozol razem ze wszystkimi organellami — czyli całe wnętrze komórki poza jądrem."
```

## Co zobaczysz, a czego nie

| element | mikroskop optyczny (np. 400×) | mikroskop elektronowy |
|---|---|---|
| błona komórkowa | ✓ jako granica komórki | ✓ widać jej budowę |
| cytozol | ✓ | ✓ |
| jądro komórkowe | ✓ zwłaszcza po wybarwieniu | ✓ z otoczką i porami |
| mitochondria | ledwo — jako drobne ziarenka, po specjalnym barwieniu | ✓ z fałdami w środku |
| rybosomy, siateczka, aparat Golgiego | ✗ | ✓ |

Dlatego w podstawie programowej na lekcji z mikroskopem rozpoznajesz błonę, cytozol i jądro. O pozostałych organellach wiemy dzięki mikroskopom elektronowym.

## Komórka jak miasto

Czasem porównuje się komórkę do miasta. To tylko porównanie — ale pomaga zapamiętać, kto co robi.

```match
title: Kto jest kim w „mieście-komórce”?
pairs:
  - { left: jądro komórkowe, right: ratusz z archiwum planów (DNA) }
  - { left: błona komórkowa, right: mury z bramami — kto może wejść, a kto nie }
  - { left: mitochondria, right: elektrownie }
  - { left: rybosomy, right: małe fabryki białek }
  - { left: siateczka śródplazmatyczna, right: sieć ulic i kanałów transportowych }
  - { left: aparat Golgiego, right: poczta — pakuje i wysyła przesyłki }
```

```callout
kind: ciekawostka
title: Komórki bywają bardzo różne
text: Komórki Twojego ciała różnią się kształtem i wielkością. Komórki nerwowe mają długie wypustki — niektóre ciągną się od rdzenia kręgowego aż do stopy. Dojrzałe **krwinki czerwone** w ogóle nie mają jądra — dzięki temu mieszczą więcej substancji, która przenosi tlen. Poznasz je w następnym rozdziale.
```

## Sprawdź się

```quiz
title: Sześć pytań
questions:
  - question: Który element komórki zawiera DNA i kieruje jej życiem?
    options:
      - { text: jądro komórkowe, correct: true }
      - { text: błona komórkowa, feedback: Błona oddziela komórkę od otoczenia. }
      - { text: cytozol }
      - { text: aparat Golgiego }
  - question: W której części komórki uwalniana jest energia z pokarmu?
    options:
      - { text: w mitochondriach, correct: true }
      - { text: w rybosomach, feedback: Rybosomy wytwarzają białka. }
      - { text: w jąderku }
    explanation: W mitochondriach zachodzi oddychanie komórkowe — z udziałem tlenu uwalnia się energia z substancji pokarmowych.
  - question: Co reguluje, które substancje wnikają do komórki?
    options:
      - { text: błona komórkowa, correct: true }
      - { text: siateczka śródplazmatyczna }
      - { text: jądro komórkowe }
  - question: Czym różni się cytoplazma od cytozolu?
    options:
      - text: Cytoplazma to cytozol razem z organellami.
        correct: true
      - text: To dwie nazwy tego samego.
        feedback: Prawie — ale cytozol to tylko półpłynna substancja, bez organelli.
      - text: Cytoplazma jest w jądrze, a cytozol poza nim.
  - question: Zaznacz elementy komórki, które rozpoznasz pod szkolnym mikroskopem optycznym.
    multiple: true
    options:
      - { text: jądro komórkowe, correct: true }
      - { text: błona komórkowa, correct: true }
      - { text: cytozol, correct: true }
      - { text: rybosomy, feedback: Są za małe — widać je dopiero w mikroskopie elektronowym. }
      - { text: aparat Golgiego, feedback: Widać go dopiero w mikroskopie elektronowym. }
  - question: Które komórki mają najwięcej mitochondriów?
    options:
      - text: Te, które zużywają dużo energii, np. komórki mięśni.
        correct: true
      - text: Te, które są największe.
      - text: Wszystkie mają ich tyle samo.
    explanation: Liczba mitochondriów zależy od zapotrzebowania na energię. Komórki mięśnia sercowego pracują bez przerwy i mają ich bardzo dużo.
```

```reveal
title: Zadanie — pomyśl jak biolog
prompt: Naukowiec usunął z komórki jądro. Komórka żyła jeszcze przez pewien czas, ale nie mogła się podzielić i w końcu obumarła. Co ten eksperyment mówi o roli jądra?
hint: Co przechowuje jądro? Czego potrzebuje komórka, żeby się podzielić i naprawiać swoje części?
answer: Jądro zawiera DNA — informację potrzebną do wytwarzania nowych białek i do podziału. Bez jądra komórka przez chwilę korzysta z tego, co już ma, ale nie może się odnawiać ani dzielić. Wniosek — jądro **kieruje** życiem komórki i jest niezbędne do jej podziału.
```

## Podsumowanie

- **Błona komórkowa** otacza komórkę i reguluje, co do niej wnika i co z niej wychodzi.
- **Cytozol** to półpłynne wnętrze komórki; cytozol z organellami to **cytoplazma**.
- **Jądro komórkowe** zawiera DNA i kieruje życiem komórki.
- **Mitochondria** uwalniają energię (oddychanie komórkowe), **rybosomy** wytwarzają białka, **siateczka śródplazmatyczna** transportuje substancje, a **aparat Golgiego** pakuje je i wysyła.
- Pod mikroskopem optycznym widać błonę, cytozol i jądro; pozostałe organelle — dopiero pod elektronowym.
