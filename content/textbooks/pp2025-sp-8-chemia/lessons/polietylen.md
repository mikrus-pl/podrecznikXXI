---
title: "Polietylen: od etenu do folii"
requirements: ["VIII.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega polimeryzacja etenu, i nazwiesz monomer, polimer i mer,'
  - 'zapiszesz równanie reakcji polimeryzacji etenu,'
  - 'opiszesz właściwości polietylenu i powiążesz je z jego zastosowaniami,'
  - 'zaproponujesz, jak postępować z odpadami z polietylenu.'
keywords: [polimeryzacja, monomer, polimer, mer, polietylen, PE, tworzywo sztuczne, termoplast, recykling, mikroplastik]
---

## Torebka z gazu

Foliowa torebka, worek na śmieci, butelka po płynie do mycia, rura w ogrodzie. Wszystkie te rzeczy są z tego samego tworzywa – **polietylenu**. A polietylen powstaje z gazu – z etenu, o którym była mowa na lekcji o [etenie i etynie](/lekcja/pp2025-sp-8-chemia/eten-i-etyn).

Jak z lekkiego, bezbarwnego gazu może powstać mocna folia? Odpowiedź kryje się w wiązaniu podwójnym.

## Cząsteczki etenu łączą się w łańcuch

```scene
model: chemia/polimeryzacja-addycyjna
title: Od czterech cząsteczek etenu do łańcucha
caption: 'Naciśnij „Polimeryzuj” (w trakcie – pauza). Cztery cząsteczki to tylko wycinek: w prawdziwym łańcuchu polietylenu są ich tysiące. Zapis płaski, jak we wzorze strukturalnym.'
height: 470
params: { monomer: eten }
controls:
  - { id: polimer, label: Gotowy łańcuch, type: toggle, value: false }
  - { id: mer, label: Zaznacz mer, type: toggle, value: true }
steps:
  - title: Cztery cząsteczki etenu
    text: 'Każda cząsteczka ma dwa atomy węgla i cztery atomy wodoru. Między atomami węgla są dwie kreski – wiązanie podwójne. Wyróżniona kreska to słabsze, „drugie” wiązanie.'
    state: { polimer: false, mer: true }
    focus: wiazanie-podwojne
  - title: Uruchom reakcję
    text: 'Naciśnij **Polimeryzuj**. W pierwszej cząsteczce słabsze wiązanie się otwiera. Każdy z dwóch atomów węgla ma teraz jedną wolną kreskę (kropka) i może połączyć się z sąsiadem.'
    state: { polimer: false, mer: true }
  - title: Cząsteczka za cząsteczką
    text: 'Każda kolejna cząsteczka otwiera swoje wiązanie podwójne i dołącza pojedynczym wiązaniem $\text{C}-\text{C}$ do końca łańcucha. Spójrz na liczniki: cząsteczek i wiązań podwójnych ubywa.'
    state: { polimer: true, mer: false }
    focus: lancuch
  - title: Nic nie odpada
    text: 'Liczba atomów przed reakcją i po niej jest taka sama – wszystkie weszły do łańcucha. Powstał jeden produkt i nic poza nim.'
    state: { polimer: true, mer: false }
    focus: licznik
  - title: Mer – klocek, który się powtarza
    text: 'Nawias obejmuje dwa atomy węgla łańcucha z ich atomami wodoru: $-\text{CH}_2-\text{CH}_2-$. To **mer**. Litera $n$ mówi, ile razy się powtarza; przerywane linie – że łańcuch biegnie dalej.'
    state: { polimer: true, mer: true }
    focus: mer
parts:
  - id: wiazanie-podwojne
    name: Wiązanie podwójne C=C
    text: 'Jedno z dwóch wiązań jest słabsze. Pod wpływem katalizatora, ciśnienia i temperatury otwiera się – tak zaczyna się polimeryzacja.'
  - id: lancuch
    name: Łańcuch polimeru
    text: 'Atomy węgla połączone pojedynczymi wiązaniami $\text{C}-\text{C}$. Wyróżnione kreski to nowe wiązania między dawnymi cząsteczkami etenu.'
  - id: podstawnik
    name: Atomy wodoru
    text: 'Zostają na swoich miejscach – w etenie i w polietylenie przy każdym atomie węgla są dwa atomy wodoru.'
  - id: mer
    name: Mer
    text: 'Najmniejszy powtarzający się fragment łańcucha: $-\text{CH}_2-\text{CH}_2-$.'
  - id: rownanie
    name: Równanie reakcji
    text: '$n$ cząsteczek etenu daje łańcuch z $n$ merów. Po prawej stronie nie ma żadnego innego produktu.'
  - id: licznik
    name: Liczniki
    text: 'Liczone z rysunku: ile jest osobnych cząsteczek, ile wiązań podwójnych i ile atomów razem.'
```

```callout
kind: definicja
title: Polimeryzacja
text: '**Polimeryzacja** to reakcja, w której wiele małych cząsteczek – **monomerów** – łączy się w jedną bardzo dużą cząsteczkę – **polimer**. Powtarzający się fragment łańcucha polimeru to **mer**. W polimeryzacji etenu monomerem jest eten, polimerem – polietylen.'
```

Równanie polimeryzacji etenu zapisujemy tak:

$$
n\,\text{CH}_2=\text{CH}_2 \xrightarrow{\text{katalizator},\ p,\ T} \left(-\text{CH}_2-\text{CH}_2-\right)_n
$$

Litera $n$ to liczba cząsteczek etenu, które weszły do łańcucha – zwykle wiele tysięcy. Nad strzałką zapisujemy warunki: katalizator, podwyższone ciśnienie ($p$) i temperaturę ($T$).

Dlaczego eten może polimeryzować, a etan nie? W etanie każdy atom węgla ma cztery pojedyncze wiązania i nie ma czego otworzyć. W etenie jedna z dwóch kresek wiązania podwójnego może się otworzyć i połączyć cząsteczkę z sąsiednią. To ta sama cecha, dzięki której eten przyłącza brom.

## Właściwości polietylenu

Weź kawałek foliowej torebki albo nakrętkę z polietylenu i zbadaj tę próbkę. Pierwsze trzy próby wykonasz w klasie, dwie ostatnie pokaże nauczyciel.

```steps
title: Badamy kawałek polietylenu
steps:
  - title: Wygląd i dotyk
    text: 'Cienka folia jest prawie przezroczysta, gruby kawałek – biały i matowy. W dotyku jest śliski i woskowaty. Daje się rozciągać i zginać.'
  - title: Woda
    text: 'Wrzuć kawałek do wody – pływa. Gęstość polietylenu (ok. $0{,}92$–$0{,}96\ \text{g/cm}^3$) jest mniejsza niż gęstość wody. W wodzie się nie rozpuszcza.'
  - title: Ocet, soda, rozcieńczony kwas
    text: 'Kawałki polietylenu zanurzone w occie, roztworze sody i rozcieńczonym kwasie solnym nie zmieniają się. Polietylen jest odporny na działanie wielu substancji.'
  - title: Ogrzewanie (pokaz nauczyciela)
    text: 'Ogrzany polietylen mięknie i się topi. Po ostygnięciu twardnieje w nowym kształcie. Takie tworzywo nazywamy **termoplastem** – można je wielokrotnie przetapiać.'
  - title: Spalanie (pokaz nauczyciela, pod wyciągiem)
    text: 'Polietylen pali się, a stopione krople spadają, płonąc. Jest węglowodorem, więc produkty spalania są takie same jak przy spalaniu innych węglowodorów: $\text{CO}_2$ i woda, a przy małym dostępie tlenu – też $\text{CO}$ i sadza.'
done: Teraz połącz właściwości z zastosowaniami.
```

| Właściwość | Zastosowanie |
|---|---|
| elastyczny, cienki, nie przepuszcza wody | folie, torebki, worki, opakowania żywności |
| odporny na kwasy, zasady i wiele rozpuszczalników | butelki i kanistry na środki czystości i chemikalia |
| nie przewodzi prądu elektrycznego | izolacja przewodów i kabli |
| lekki, wytrzymały, nie rdzewieje | rury wodociągowe i gazowe, skrzynki, zabawki |
| mięknie po ogrzaniu (termoplast) | łatwo formować wyroby; zużyte można przetopić (recykling) |

```callout
kind: ciekawostka
title: Miękki i twardy polietylen
text: 'Polietylen o łańcuchach rozgałęzionych układa się luźno – jest miękki i elastyczny (folie, torebki). Polietylen o łańcuchach prostych układa się ciaśniej – jest sztywniejszy (butelki, skrzynki, rury). Na wyrobach znajdziesz trójkąt recyklingu z cyfrą: **4** (PE-LD, polietylen niskiej gęstości) albo **2** (PE-HD, polietylen wysokiej gęstości).'
```

## Co dzieje się z polietylenem po wyrzuceniu

Odporność polietylenu to zaleta w kuchni, ale kłopot w przyrodzie. Bakterie i grzyby prawie nie potrafią go rozłożyć. Wyrzucona torebka może przetrwać w środowisku dziesiątki, a nawet setki lat.

Na słońcu i w wodzie folia kruszy się na coraz mniejsze kawałki. Te najmniejsze – **mikroplastik** – trafiają do rzek, mórz i gleby. Zwierzęta mylą kawałki folii z pokarmem. Mikroplastik znajduje się już nawet w wodzie pitnej.

```callout
kind: zapamietaj
title: Jak ograniczać odpady z polietylenu
text: '1) Używaj rzeczy wielokrotnie: torba z materiału zamiast foliowej, pojemnik zamiast woreczka. 2) Wyrzucaj opakowania z tworzyw sztucznych do pojemnika na **metale i tworzywa sztuczne** – z nich powstają nowe wyroby. 3) Nigdy nie spalaj plastiku w piecu ani w ognisku. Spalanie odpadów w domowych piecach jest zabronione: powstają sadza i tlenek węgla(II), a z innymi tworzywami – także trujące związki.'
```

```reveal
title: Mini-projekt – polietylen w moim domu
prompt: 'Znajdź w domu pięć przedmiotów z polietylenu (szukaj trójkąta z cyfrą 2 albo 4 i liter PE). Uporządkuj informacje w tabeli: przedmiot, symbol, właściwość polietylenu, która zdecydowała o jego użyciu, i co zrobisz z nim po zużyciu. Przedstaw tabelę w klasie.'
hint: 'Zajrzyj pod umywalkę (butelki po środkach czystości), do kuchni (woreczki, folia, nakrętki) i do garażu (kanistry, rury).'
answer: 'Przykład: butelka po płynie do podłóg – 2 (PE-HD) – odporna na środki czystości, sztywna – po opróżnieniu do pojemnika na tworzywa sztuczne; woreczek śniadaniowy – 4 (PE-LD) – cienki, elastyczny, nie przepuszcza wody – użyć ponownie, potem do segregacji; nakrętka – 2 – wytrzymała – razem z butelką do segregacji. Ważne, żeby przy każdym przedmiocie wskazać konkretną właściwość, a nie tylko „jest z plastiku”.'
```

## Poćwicz

```reveal
title: Zadanie 1 – fragment łańcucha
prompt: 'Zapisz wzorem półstrukturalnym fragment łańcucha polietylenu, który powstał z trzech cząsteczek etenu.'
idea: 'Każda cząsteczka etenu po otwarciu wiązania podwójnego to jeden mer $-\text{CH}_2-\text{CH}_2-$. Trzy mery łączymy pojedynczymi wiązaniami.'
steps:
  - eq: '3\,\text{CH}_2=\text{CH}_2 \longrightarrow -\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-'
final: '-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_2-'
result: 'Na końcach zostają kreski, bo łańcuch biegnie dalej w obie strony – to tylko wycinek długiej cząsteczki.'
```

```reveal
title: Zadanie 2 – ile cząsteczek etenu w łańcuchu?
prompt: 'Masa cząsteczkowa jednego łańcucha polietylenu wynosi $280\,000\ \text{u}$. Z ilu cząsteczek etenu powstał? Przyjmij masy atomowe: C – $12\ \text{u}$, H – $1\ \text{u}$.'
idea: 'W polimeryzacji nic nie odpada, więc masa łańcucha to masa wszystkich cząsteczek etenu. Dzielimy masę łańcucha przez masę jednej cząsteczki $\text{C}_2\text{H}_4$.'
steps:
  - eq: 'm_{\text{C}_2\text{H}_4} = 2 \cdot 12\ \text{u} + 4 \cdot 1\ \text{u} = 28\ \text{u}'
    op: 'Dzielimy masę łańcucha przez masę cząsteczki etenu'
  - eq: 'n = 280\,000\ \text{u} : 28\ \text{u} = 10\,000'
final: 'n = 10\,000'
result: 'Łańcuch powstał z $10\,000$ cząsteczek etenu – i to wcale nie jest długi łańcuch jak na polietylen.'
```

```match
title: Połącz pojęcie z opisem
pairs:
  - { left: monomer, right: 'mała cząsteczka, z której powstaje polimer (np. eten)' }
  - { left: polimer, right: 'bardzo duża cząsteczka z tysięcy połączonych monomerów' }
  - { left: mer, right: 'powtarzający się fragment łańcucha, np. $-\text{CH}_2-\text{CH}_2-$' }
  - { left: termoplast, right: 'tworzywo, które mięknie po ogrzaniu i można je przetopić' }
  - { left: mikroplastik, right: 'drobne kawałki tworzyw sztucznych w wodzie i glebie' }
```

## Sprawdź się

```quiz
title: Polimeryzacja i polietylen
questions:
  - question: 'Co jest monomerem w produkcji polietylenu?'
    options:
      - text: 'eten'
        correct: true
        feedback: 'Cząsteczki etenu $\text{CH}_2=\text{CH}_2$ łączą się w łańcuch polietylenu.'
      - text: 'etan'
        feedback: 'Etan ma tylko wiązania pojedyncze – nie ma czego otworzyć, więc nie polimeryzuje.'
      - text: 'etyn'
        feedback: 'Z etynu też można otrzymywać polimery, ale polietylen powstaje z etenu – stąd nazwa.'
  - question: 'Które równanie przedstawia polimeryzację etenu?'
    options:
      - text: '$n\,\text{CH}_2=\text{CH}_2 \longrightarrow \left(-\text{CH}_2-\text{CH}_2-\right)_n$'
        correct: true
        feedback: '$n$ cząsteczek etenu daje łańcuch z $n$ merów – bez innych produktów.'
      - text: '$n\,\text{CH}_2=\text{CH}_2 \longrightarrow \left(-\text{CH}=\text{CH}-\right)_n + n\,\text{H}_2$'
        feedback: 'W polimeryzacji nic się nie odłącza. Atomy wodoru zostają przy atomach węgla.'
      - text: '$\text{C}_2\text{H}_4 + 3\,\text{O}_2 \longrightarrow 2\,\text{CO}_2 + 2\,\text{H}_2\text{O}$'
        feedback: 'To równanie spalania etenu, nie polimeryzacji.'
  - question: 'Które wiązania są w łańcuchu polietylenu między atomami węgla?'
    options:
      - text: 'same pojedyncze'
        correct: true
        feedback: 'Każde wiązanie podwójne etenu otworzyło się i dało pojedyncze wiązanie z sąsiednią cząsteczką.'
      - text: 'na przemian pojedyncze i podwójne'
        feedback: 'W czasie polimeryzacji wszystkie wiązania podwójne się otwierają.'
      - text: 'same podwójne'
        feedback: 'Gdyby zostały wiązania podwójne, polietylen odbarwiałby wodę bromową. A nie odbarwia.'
  - question: 'Dlaczego z polietylenu robi się kanistry na środki czystości?'
    options:
      - text: 'Jest odporny na działanie kwasów, zasad i wielu innych substancji.'
        correct: true
        feedback: 'Środki czystości bywają kwasowe albo zasadowe – polietylen z nimi nie reaguje.'
      - text: 'Przewodzi prąd elektryczny.'
        feedback: 'Polietylen nie przewodzi prądu – dlatego izoluje się nim przewody.'
      - text: 'Szybko rozkłada się w środowisku.'
        feedback: 'Polietylen rozkłada się bardzo powoli – dziesiątki, a nawet setki lat.'
  - question: 'Co zrobić ze zużytą butelką z polietylenu?'
    options:
      - text: 'Wyrzucić do pojemnika na metale i tworzywa sztuczne.'
        correct: true
        feedback: 'Z posegregowanych tworzyw powstają nowe wyroby – polietylen można przetopić.'
      - text: 'Spalić w domowym piecu.'
        feedback: 'Spalanie odpadów w piecach domowych jest zabronione – powstają sadza, tlenek węgla(II) i inne szkodliwe substancje.'
      - text: 'Zakopać w ogrodzie – sama się rozłoży.'
        feedback: 'Polietylen prawie nie ulega rozkładowi – kruszy się na mikroplastik, który zostaje w glebie.'
```

## Podsumowanie

- **Polimeryzacja** to łączenie wielu małych cząsteczek (**monomerów**) w jedną bardzo dużą (**polimer**). Powtarzający się fragment łańcucha to **mer**.
- Eten polimeryzuje dzięki wiązaniu podwójnemu: jedna z dwóch kresek się otwiera i łączy cząsteczkę z sąsiednią. Równanie: $n\,\text{CH}_2=\text{CH}_2 \longrightarrow \left(-\text{CH}_2-\text{CH}_2-\right)_n$ (katalizator, ciśnienie, temperatura).
- Polietylen jest lekki (pływa po wodzie), elastyczny, odporny na kwasy i zasady, nie przewodzi prądu i mięknie po ogrzaniu. Służy do produkcji folii, torebek, butelek, rur i izolacji przewodów.
- Polietylen rozkłada się w przyrodzie bardzo powoli i kruszy na mikroplastik. Odpady ograniczamy, używając rzeczy wielokrotnie, segregując je i oddając do recyklingu – nigdy nie spalamy ich w domowych piecach.
