---
title: "Laboratorium: prawo zachowania masy i prawo stałości składu"
requirements: ["III.2", "III.1"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz i omówisz doświadczenie w układzie otwartym oraz zamkniętym sprawdzające prawo zachowania masy,'
  - 'wyjaśnisz, dlaczego masa spalanego drewna lub otwartej kolby z octem i sodą pozornie maleje,'
  - 'omówisz doświadczenie ilustrujące prawo stałości składu związku chemicznego i zinterpretujesz wyniki pomiarów,'
  - 'powiążesz oba prawa ilościowe chemii z atomową budową materii.'
keywords: [prawo zachowania masy, prawo stałości składu, Antoine Lavoisier, Joseph Proust, układ zamknięty, stosunek masowy]
---

## Dwie zagadki, które zmieniły historię nauki

Wyobraź sobie dwa pozornie sprzeczne zjawiska. Pierwsze znasz z ogniska: ciężkie, dwukilogramowe polano drewna płonie przez godzinę, a rano zostaje po nim zaledwie garstka lekkiego popiołu – gdzie zniknęła niemal cała masa? Drugie zjawisko działa dokładnie odwrotnie: gdy zważysz nowy, błyszczący gwóźdź żelazny, a po kilku miesiącach na deszczu zważysz go ponownie pokrytego rdzą, okazuje się **cięższy** – skąd przybyła dodatkowa masa?

Przez stulecia badacze głowili się nad tymi pytaniami, aż pod koniec XVIII wieku francuski chemik **Antoine Lavoisier** postanowił ważyć absolutnie wszystko – nie tylko ciała stałe i ciecze, lecz także **niewidzialne gazy**, zamykając doświadczenia w szczelnych naczyniach! Sprawdźmy jego odkrycie w naszym laboratorium.

## Laboratorium 1: ocet i soda – układ otwarty kontra układ zamknięty

Przeprowadzimy reakcję dobrze znaną z kuchni: połączenie octu (wodnego roztworu kwasu octowego) z sodą oczyszczoną (wodorowęglanem sodu). W jej wyniku powstaje m.in. bezbarwny gaz – **tlenek węgla(IV)** ($\text{CO}_2$).

- **Pytanie badawcze:** Czy łączna masa substancji zmienia się podczas reakcji chemicznej, w której wydziela się gaz?
- **Hipoteza:** Jeśli zamkniemy naczynie tak, aby gaz nie mógł uciec do otoczenia, łączna masa układu przed reakcją i po reakcji pozostanie dokładnie taka sama.
- **Sprzęt i odczynniki:** waga elektroniczna (o dokładności $0{,}1\ \text{g}$), dwie kolby stożkowe, szpatułka, małe papierowe łódeczki do ważenia, gumowy balonik, lejek, ocet spożywczy ($10\%$), soda oczyszczona.

```callout
kind: uwaga
title: Bezpieczeństwo w pracowni
text: 'Załóż okulary ochronne. Podczas reakcji wydzielającej gaz **nigdy nie zamykaj szklanej kolby sztywnym korkiem na siłę** – rosnące ciśnienie gazu mogłoby wystrzelić korek lub rozbić szkło. Elastyczny balonik bezpiecznie zbierze cały gaz i pokaże jego obecność.'
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Ocet i soda na wadze – kolba otwarta i zamknięta
caption: 'Model doświadczenia z pracowni (okulary ochronne; kolbę zamykamy tylko elastycznym balonikiem, nigdy korkiem). Przycisk w scenie wsypuje sodę do octu.'
height: 460
params: { widok: masa }
controls:
  - id: uklad
    label: Kolba
    type: choice
    value: otwarty
    options: [{ value: otwarty, label: 'A – otwarta' }, { value: zamkniety, label: 'B – zamknięta balonikiem' }]
steps:
  - title: Wariant A – przed reakcją
    text: 'Na wadze stoi kolba z octem, a obok na papierku leży soda. Waga pokazuje łączną masę wszystkiego, co na niej stoi.'
    state: { uklad: otwarty, etap: 0 }
  - title: Wariant A – po reakcji
    text: 'Soda trafiła do octu, ciecz się pieni. Z otwartej kolby ulatują cząsteczki $\text{CO}_2$, a wskazanie wagi maleje.'
    state: { uklad: otwarty, etap: 1 }
  - title: Wariant B – przed reakcją
    text: 'Teraz soda czeka w baloniku naciągniętym na szyjkę kolby. Balonik też ma masę, więc zestaw waży więcej niż poprzednio.'
    state: { uklad: zamkniety, etap: 0 }
  - title: Wariant B – po reakcji
    text: 'Balonik sam się nadyma: cały gaz został w środku. Porównaj wskazanie wagi przed reakcją i po niej.'
    state: { uklad: zamkniety, etap: 1 }
  - title: Gdzie jest gaz?
    text: 'Te same cząsteczki $\text{CO}_2$ powstały w obu wariantach. Masa „znika” z wagi tylko wtedy, gdy gaz ucieka z naczynia.'
    focus: gaz
    state: { uklad: zamkniety, etap: 1 }
  - title: Twoja kolej
    text: 'Przełączaj kolbę i wsypuj sodę przyciskiem w scenie. Który układ jest zamknięty i co to znaczy dla wagi?'
    state: { uklad: otwarty, etap: 0 }
parts:
  - id: kolba
    name: Kolba stożkowa z octem
    text: 'W occie jest kwas octowy. Po wsypaniu sody zachodzi reakcja chemiczna i wydziela się gaz.'
  - id: soda
    name: Soda oczyszczona
    text: 'Biały proszek (wodorowęglan sodu). W wariancie A leży na papierku obok kolby, w wariancie B czeka w baloniku.'
  - id: balonik
    name: Balonik
    text: 'Zamyka kolbę i zatrzymuje gaz. Jest elastyczny, więc bezpiecznie mieści rosnącą objętość gazu.'
  - id: gaz
    name: Tlenek węgla(IV)
    text: 'Bezbarwny gaz, produkt reakcji. Jego cząsteczki też mają masę – trzeba je zatrzymać, żeby waga mogła je „policzyć”.'
  - id: wyswietlacz
    name: Waga elektroniczna
    text: 'Pokazuje masę tylko tego, co na niej stoi. Gaz, który uleciał do powietrza, nie naciska już na szalkę.'
```

```steps
title: 'Instrukcja doświadczenia – dwa warianty na wadze'
steps:
  - icon: 1
    title: 'Wariant A – układ otwarty (start)'
    text: 'Do pierwszej kolby stożkowej (o masie $86{,}0\ \text{g}$) wlej $50{,}0\ \text{g}$ octu. Na małym skrawku papieru odważ $4{,}0\ \text{g}$ sody oczyszczonej i połóż go na szalce wagi obok kolby. Odczytaj łączną masę przed reakcją: **$140{,}0\ \text{g}$**.'
  - icon: 2
    title: 'Wariant A – układ otwarty (po reakcji)'
    text: 'Wsyp sodę do otwartej kolby (pusty papierek połóż z powrotem na szalce!). Ciecz gwałtownie się pieni i syczy. Po ustaniu wydzielania pęcherzyków odczytaj wskazanie wagi: spadło do **$137{,}9\ \text{g}$**. Pozornie „ubył” $2{,}1\ \text{g}$!'
  - icon: 3
    title: 'Wariant B – układ zamknięty (start)'
    text: 'Do drugiej kolby ($86{,}0\ \text{g}$) znów wlej $50{,}0\ \text{g}$ octu. Tym razem przez lejek wsyp $4{,}0\ \text{g}$ sody do wnętrza nienadmuchanego balonika (masa balonika: $2{,}5\ \text{g}$) i **szczelnie naciągnij szyjkę balonika na szyjkę kolby**, tak aby soda jeszcze nie wpadła do środka. Zważ cały zestaw: **$142{,}5\ \text{g}$**.'
  - icon: 4
    title: 'Wariant B – układ zamknięty (po reakcji)'
    text: 'Unieś balonik pionowo w górę, żeby cała soda zsypała się do octu. Znów pojawia się gęsta piana, a **balonik sam się nadyma**, zatrzymując gaz w środku. Spójrz na wyświetlacz wagi: wciąż pokazuje dokładnie **$142{,}5\ \text{g}$**!'
done: Widzę różnicę między układem otwartym a zamkniętym!
```

| Wariant doświadczenia | Masa zestawu przed reakcją | Masa zestawu po reakcji | Zmiana wskazania wagi | Co się wydarzyło? |
| :--- | :--- | :--- | :--- | :--- |
| A – kolba otwarta | $140{,}0\ \text{g}$ | $137{,}9\ \text{g}$ | $-2{,}1\ \text{g}$ | Gazowy $\text{CO}_2$ uciekł do powietrza |
| B – kolba zamknięta balonikiem | $142{,}5\ \text{g}$ | $142{,}5\ \text{g}$ | $0{,}0\ \text{g}$ | Cały $\text{CO}_2$ pozostał w układzie |

Podobny wynik daje doświadczenie bez żadnego gazu, na przykład **strącanie osadu w zamkniętym naczyniu**: w zakręconym słoiczku umieszczamy roztwór węglanu sodu ($\text{Na}_2\text{CO}_3$) oraz małą otwartą probówkę z roztworem chlorku wapnia ($\text{CaCl}_2$). Całość waży np. $118{,}4\ \text{g}$. Po przechyleniu słoiczka ciecze mieszają się i natychmiast wytrąca się biały osad węglanu wapnia ($\text{CaCO}_3$), ale waga nadal pokazuje dokładnie **$118{,}4\ \text{g}$**!

```callout
kind: definicja
title: Prawo zachowania masy (Antoine Lavoisier, 1789)
text: 'W **układzie zamkniętym** (bez wymiany substancji z otoczeniem) **łączna masa substratów zużytych w reakcji chemicznej jest dokładnie równa łącznej masie powstałych produktów**: $m_{\text{substratów}} = m_{\text{produktów}}$.'
```

Dlaczego to prawo działa zawsze bez wyjątku? Już to wiesz z poprzedniej lekcji! Reakcja chemiczna polega wyłącznie na przegrupowaniu atomów. Skoro po obu stronach reakcji jest **dokładnie taka sama liczba atomów każdego pierwiastka**, a każdy atom ma swoją niezmienną masę, to łączna masa przed reakcją i po reakcji musi być identyczna!

Teraz rozwiążesz zagadki z początku lekcji w sekundę:
- **Spalone polano** wcale nie straciło masy – większość atomów węgla i wodoru połączyła się z tlenem i uleciała w powietrze jako gazy ($\text{CO}_2$ i para wodna). Gdyby zebrać cały dym, gazy i popiół, ich suma byłaby dokładnie równa masie drewna plus masie zużytego tlenu!
- **Zardzewiały gwóźdź** jest cięższy, ponieważ atomy żelaza przyłączyły do siebie niewidzialne wcześniej cząsteczki tlenu i pary wodnej z powietrza.

## Laboratorium 2: stały przepis przyrody – prawo stałości składu

Wyobraź sobie, że przygotowujesz herbatę z cukrem. Możesz wsypać pół łyżeczki, jedną albo trzy – za każdym razem powstanie słodka herbata, bo to zwykła **mieszanina**. Czy ze związkami chemicznymi też można dowolnie zmieniać proporcje składników?

Sprawdźmy to doświadczalnie, spalając w tyglu trzy różne porcje oczyszczonej wstążki magnezowej w dostępie tlenu z powietrza ($\text{2 Mg} + \text{O}_2 \to \text{2 MgO}$). Ważymy czysty magnez przed ogrzaniem, a potem dokładnie ważymy biały produkt – tlenek magnezu ($\text{MgO}$). Różnica obu pomiarów to masa tlenu pobranego z powietrza!

```scene
model: chemia/bilans-i-masa-reakcji
title: Trzy próbki magnezu – ten sam stosunek mas
caption: 'Długość słupka odpowiada masie. Przesuwaj suwak masy magnezu i patrz, ile tlenu przyłącza się za każdym razem.'
height: 460
params: { widok: sklad, tryb: proba, zwiazek: MgO, skala: 1.6 }
controls:
  - { id: mA, label: Masa magnezu, type: slider, min: 0.15, max: 0.9, step: 0.15, value: 0.3, unit: g }
steps:
  - title: Próbka 1
    text: 'Spalamy $0{,}30\ \text{g}$ magnezu. Biały proszek waży więcej niż wstążka – różnica to masa przyłączonego tlenu.'
    state: { mA: 0.3 }
  - title: Próbka 2
    text: 'Dwa razy więcej magnezu przyłącza dwa razy więcej tlenu. Oba słupki urosły tak samo.'
    state: { mA: 0.6 }
  - title: Próbka 3
    text: 'Trzy razy więcej magnezu – trzy razy więcej tlenu. Stosunek mas pod słupkami się nie zmienił.'
    state: { mA: 0.9 }
  - title: Skąd ta stałość?
    text: 'W tlenku magnezu na jeden atom magnezu ($24\ \text{u}$) przypada jeden atom tlenu ($16\ \text{u}$). Stosunek $24 : 16 = 3 : 2$ jest taki sam w jednej parze atomów i w całej próbce.'
    state: { mA: 0.9 }
  - title: Twoja kolej
    text: 'Ustaw dowolną masę magnezu. Czy uda Ci się znaleźć próbkę, w której stosunek mas jest inny?'
    state: { mA: 0.45 }
parts:
  - id: zwiazek
    name: Tlenek magnezu
    text: 'Najmniejszy zestaw atomów ze wzoru $\text{MgO}$: jeden atom magnezu i jeden atom tlenu.'
  - id: stosunek
    name: Stosunek masowy
    text: 'Wynika z mas atomów: $24\ \text{u} : 16\ \text{u} = 3 : 2$. Dlatego jest stały dla każdej próbki tego związku.'
  - id: pierwiastek-a
    name: Masa magnezu
    text: 'Tyle magnezu zważono przed spaleniem.'
  - id: pierwiastek-b
    name: Masa przyłączonego tlenu
    text: 'Tlen pochodzi z powietrza. Jego masę obliczamy jako różnicę: masa produktu minus masa magnezu.'
  - id: produkt
    name: Masa tlenku magnezu
    text: 'Suma masy magnezu i masy tlenu – zgodnie z prawem zachowania masy.'
```

| Numer próbki | Masa magnezu $m_{\text{Mg}}$ | Masa produktu $\text{MgO}$ | Masa przyłączonego tlenu $m_{\text{O}}$ | Stosunek masowy $m_{\text{Mg}} : m_{\text{O}}$ |
| :--- | :--- | :--- | :--- | :--- |
| Próbka 1 | $0{,}30\ \text{g}$ | $0{,}50\ \text{g}$ | $0{,}50 - 0{,}30 = 0{,}20\ \text{g}$ | $0{,}30 : 0{,}20 = 3 : 2$ ($1{,}50$) |
| Próbka 2 | $0{,}60\ \text{g}$ | $1{,}00\ \text{g}$ | $1{,}00 - 0{,}60 = 0{,}40\ \text{g}$ | $0{,}60 : 0{,}40 = 3 : 2$ ($1{,}50$) |
| Próbka 3 | $0{,}90\ \text{g}$ | $1{,}50\ \text{g}$ | $1{,}50 - 0{,}90 = 0{,}60\ \text{g}$ | $0{,}90 : 0{,}60 = 3 : 2$ ($1{,}50$) |

Wynik zapiera dech w piersiach: bez względu na to, czy spalasz maleńki skrawek, czy długą wstążkę magnezu, stosunek masy magnezu do masy tlenu w tlenku magnezu wynosi zawsze dokładnie **$3 : 2$**! (W szkolnym laboratorium wynik może lekko wahać się w okolicy 1,48–1,53, jeśli przy uchyleniu pokrywki tygla ucieknie odrobina białego dymu $\text{MgO}$ – zawsze warto o tym pamiętać przy analizie błędów pomiarowych).

Tę samą zasadę odkrył francuski badacz **Joseph Proust**, badając m.in. tlenek miedzi(II) i wodę z najróżniejszych źródeł: deszczówki, destylowanej wody z rzeki czy wody otrzymanej w laboratorium ze spalania wodoru. W każdej czystej próbce wody stosunek masy wodoru do masy tlenu wynosi zawsze dokładnie **$1 : 8$**!

```callout
kind: definicja
title: Prawo stałości składu związku chemicznego (Joseph Proust, 1799)
text: 'Każdy **związek chemiczny**, niezależnie od miejsca pochodzenia i sposobu otrzymania, ma zawsze **stały skład jakościowy i ilościowy** – oznacza to, że stosunek masowy pierwiastków tworzących ten związek jest zawsze stały (np. w wodzie $m_{\text{H}} : m_{\text{O}} = 1 : 8$, w $\text{MgO}$ wynosi $3 : 2$, a w $\text{CuO}$ wynosi $4 : 1$).'
```

Skąd bierze się ten niezłomny porządek? Znów wyjaśniają go atomy! Każda cząsteczka wody ma zawsze dokładnie $2$ atomy wodoru (o masie po $1\ \text{u}$) i $1$ atom tlenu (o masie $16\ \text{u}$). Stosunek masowy wynosi więc $2\ \text{u} : 16\ \text{u} = 1 : 8$ – zarówno w jednej cząsteczce, jak i w całym oceanie!

A co się stanie, jeśli spróbujesz „oszukać” prawo stałości składu i w zamkniętym naczyniu ogrzejesz $3\ \text{g}$ magnezu z aż $5\ \text{g}$ tlenu? Magnez połączy się wyłącznie z $2\ \text{g}$ tlenu, tworząc $5\ \text{g}$ $\text{MgO}$, a pozostałe $3\ \text{g}$ tlenu zostaną w naczyniu jako **nieprzereagowany nadmiar**.

```timeline
title: 'Jak odkryto prawa rządzące masą w chemii?'
events:
  - { year: 1661, label: 'Robert Boyle obala teorię czterech żywiołów', text: 'Wprowadza nowoczesne pojęcie pierwiastka i stawia na precyzyjne eksperymenty zamiast domysłów.' }
  - { year: 1789, label: 'Antoine Lavoisier formułuje prawo zachowania masy', text: 'Dzięki dokładnemu ważeniu reakcji w naczyniach zamkniętych udowadnia, że $m_{\text{substratów}} = m_{\text{produktów}}$.' }
  - { year: 1799, label: 'Joseph Proust ogłasza prawo stałości składu', text: 'Wykazuje, że każdy czysty związek chemiczny ma zawsze ten sam stosunek masowy pierwiastków – niezależnie od sposobu otrzymania.' }
  - { year: 1808, label: 'John Dalton przedstawia teorię atomistyczną', text: 'Łączy oba prawa jedną prostą ideą: materia składa się z niezniszczalnych w reakcjach atomów o charakterystycznych masach.' }
```

## Zadania laboratoryjne do przemyślenia

```reveal
title: 'Zadanie 1 – Sprawdzenie prawa zachowania masy'
prompt: 'W zamkniętym naczyniu zmieszano roztwór zawierający $10{,}6\ \text{g}$ węglanu sodu z roztworem zawierającym $11{,}1\ \text{g}$ chlorku wapnia. Wytrącił się biały osad węglanu wapnia o masie $10{,}0\ \text{g}$ oraz powstał rozpuszczony w wodzie chlorek sodu. Jaka była masa powstałego chlorku sodu?'
hint: 'Zastosuj równanie $m_{\text{substratów}} = m_{\text{produktów}}$. Najpierw zsumuj masy obu substratów!'
intro: 'Dane: węglan sodu $10{,}6\ \text{g}$, chlorek wapnia $11{,}1\ \text{g}$, osad węglanu wapnia $10{,}0\ \text{g}$. Szukane: masa chlorku sodu $m_{\text{NaCl}}$.'
task: 'm_{\text{substratów}} = m_{\text{produktów}}'
idea: 'W reakcji atomy nie znikają i nie powstają – tylko łączą się w nowe substancje. Dlatego w zamkniętym naczyniu produkty ważą razem dokładnie tyle, ile substraty. Chlorek sodu to ta część masy produktów, której nie stanowi osad.'
steps:
  - eq: 'm_{\text{substratów}} = 10{,}6\ \text{g} + 11{,}1\ \text{g} = 21{,}7\ \text{g}'
    op: 'Odejmujemy masę osadu $\text{CaCO}_3$'
    why: 'Osad węglanu wapnia i rozpuszczony chlorek sodu są zbudowane z tych samych atomów co substraty, a z zamkniętego naczynia nic nie uciekło. Razem ważą więc $21{,}7\ \text{g}$.'
  - eq: 'm_{\text{NaCl}} = 21{,}7\ \text{g} - 10{,}0\ \text{g}'
final: 'm_{\text{NaCl}} = 11{,}7\ \text{g}'
```

```reveal
title: 'Zadanie 2 – Nadmiar jednego ze składników'
prompt: 'W tlenku miedzi(II) ($\text{CuO}$) stosunek masowy miedzi do tlenu wynosi $m_{\text{Cu}} : m_{\text{O}} = 4 : 1$. Do ogrzewanej kolby wprowadzono $8\ \text{g}$ miedzi i $5\ \text{g}$ tlenu. Ile gramów tlenku miedzi(II) powstanie i który substrat pozostanie w nadmiarze (w jakiej ilości)?'
hint: 'Skoro na każde $4\ \text{g}$ miedzi przypada dokładnie $1\ \text{g}$ tlenu, oblicz, ile tlenu potrzebuje $8\ \text{g}$ miedzi.'
intro: 'Dane: w $\text{CuO}$ $m_{\text{Cu}} : m_{\text{O}} = 4 : 1$; do kolby wprowadzono $8\ \text{g}$ miedzi i $5\ \text{g}$ tlenu. Szukane: masa $\text{CuO}$ oraz substrat w nadmiarze i jego masa.'
idea: 'Prawo stałości składu: w $\text{CuO}$ na jeden atom miedzi ($64\ \text{u}$) przypada jeden atom tlenu ($16\ \text{u}$), więc na każde $4\ \text{g}$ miedzi zawsze przypada $1\ \text{g}$ tlenu. Substraty łączą się tylko w tym stosunku – czego jest za dużo, to zostaje.'
parts:
  - label: 'a) Ile powstanie tlenku miedzi(II)?'
    steps:
      - eq: '8\ \text{g} : 4\ \text{g} = 2'
        op: 'Każda porcja miedzi wiąże $1\ \text{g}$ tlenu'
        why: '$8\ \text{g}$ miedzi to dwie porcje po $4\ \text{g}$. Każda z nich potrzebuje do połączenia $1\ \text{g}$ tlenu.'
      - eq: 'm_{\text{O, zużyty}} = 2 \cdot 1\ \text{g} = 2\ \text{g}'
        op: 'Dodajemy masy miedzi i tlenu, które przereagowały'
        why: 'Do produktu wchodzi tylko to, co się rzeczywiście połączyło: cała miedź i $2\ \text{g}$ tlenu. Tlenek waży tyle, ile atomy, z których jest zbudowany.'
      - eq: 'm_{\text{CuO}} = 8\ \text{g} + 2\ \text{g}'
    final: 'm_{\text{CuO}} = 10\ \text{g}'
  - label: 'b) Który substrat zostanie i ile?'
    idea: 'Miedź związała tylko $2\ \text{g}$ z wprowadzonych $5\ \text{g}$ tlenu. Gdy miedź się skończy, reszta tlenu nie ma już z czym reagować – zostaje w nadmiarze.'
    final: 'm_{\text{O, nadmiar}} = 5\ \text{g} - 2\ \text{g} = 3\ \text{g}'
result: 'Powstanie **$10\ \text{g}$ tlenku miedzi(II)**, a w nadmiarze zostanie **tlen ($3\ \text{g}$)**. Masa się zgadza: $8\ \text{g} + 5\ \text{g} = 10\ \text{g} + 3\ \text{g} = 13\ \text{g}$.'
```

```reveal
title: 'Zadanie 3 – Dlaczego waga z balonikiem może oszukać o 0,1 g?'
prompt: 'Na bardzo precyzyjnej wadze laboratoryjnej po napompowaniu się dużego balonika z $\text{CO}_2$ odczyt potrafi spaść o ok. $0{,}1\ \text{g}$, mimo że układ jest idealnie szczelny. Z fizyki znasz siłę, która „unosi” w górę przedmioty o dużej objętości zanurzone w płynie (także w powietrzu). Jak nazywa się to zjawisko?'
hint: 'Pomyśl, dlaczego balon z helem leci do nieba, a piłka plażowa wyskakuje spod wody!'
answer: 'To **siła wyporu powietrza** (prawo Archimedesa)! Nadymający się balonik zwiększa objętość całego zestawu, wypierając większą objętość otaczającego powietrza – powietrze lekko „podpiera” balonik od dołu, odciążając szalkę wagi o drobny ułamek grama. Masa gazu w środku nadal pozostaje jednak w $100\%$ zachowana!'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – prawo zachowania masy i prawo stałości składu'
questions:
  - question: 'Dlaczego w doświadczeniu z octem i sodą oczyszczoną w otwartej kolbie wskazanie wagi po reakcji maleje?'
    options:
      - text: 'Ponieważ w reakcjach z kwasami część atomów ulega zniszczeniu.'
        feedback: 'Atomy w reakcjach chemicznych nigdy nie ulegają zniszczeniu.'
      - text: 'Ponieważ jeden z produktów (tlenek węgla(IV)) jest gazem i ucieka z otwartego naczynia do otoczenia.'
        correct: true
      - text: 'Ponieważ soda po rozpuszczeniu staje się lżejsza niż przed wsypaniem.'
        feedback: 'Rozpuszczanie ani reakcja chemiczna nie zmieniają łącznej masy substancji w układzie zamkniętym.'
      - text: 'Ponieważ prawo zachowania masy nie działa dla reakcji w kuchni.'
        feedback: 'Prawo zachowania masy jest prawem przyrody i obowiązuje w każdej reakcji chemicznej.'
    explanation: 'Otwarta kolba nie jest układem zamkniętym – wydzielający się gazowy $\text{CO}_2$ opuszcza naczynie, przez co waga nie mierzy już masy wszystkich produktów.'
  - question: 'W zamkniętym naczyniu spalono całkowicie $6\ \text{g}$ magnezu, który przereagował dokładnie z $4\ \text{g}$ tlenu. Jaka jest masa powstałego tlenku magnezu ($\text{MgO}$)?'
    options:
      - text: '$2\ \text{g}$'
        feedback: 'Masy substratów dodajemy do siebie, a nie odejmujemy.'
      - text: '$6\ \text{g}$'
        feedback: 'Przyłączony tlen także ma swoją masę – wchodzi w skład produktu $\text{MgO}$.'
      - text: '$10\ \text{g}$'
        correct: true
      - text: '$24\ \text{g}$'
        feedback: 'Nie mnożymy mas substratów, tylko je sumujemy.'
    explanation: |
      Zgodnie z prawem zachowania masy masa produktu równa się sumie mas przereagowanych substratów:

      $$
      m_{\text{MgO}} = m_{\text{Mg}} + m_{\text{O}_2}
      $$

      $$
      m_{\text{MgO}} = 6\ \text{g} + 4\ \text{g} = 10\ \text{g}
      $$
  - question: 'Co głosi prawo stałości składu związku chemicznego sformułowane przez Josepha Prousta?'
    options:
      - text: 'Każdą mieszaninę można sporządzić tylko w jednym określonym stosunku masowym.'
        feedback: 'To właśnie mieszaniny (np. woda z solą) mogą mieć dowolny skład – prawo dotyczy związków chemicznych!'
      - text: 'Stosunek masowy pierwiastków w danym związku chemicznym jest zawsze stały, niezależnie od sposobu jego otrzymania.'
        correct: true
      - text: 'Wszystkie związki chemiczne zawierają wodór i tlen w stosunku $1 : 8$.'
        feedback: 'Stosunek $1 : 8$ jest charakterystyczny konkretnie dla wody, a każdy inny związek ma własny stały stosunek (np. $\text{MgO}$ ma $3 : 2$).'
      - text: 'Masa produktów jest zawsze większa od masy substratów.'
        feedback: 'W układzie zamkniętym masa produktów jest równa masie substratów (to prawo zachowania masy).'
    explanation: 'Prawo stałości składu mówi, że każdy czysty związek chemiczny ma niezmienny skład jakościowy i ilościowy – np. woda z deszczu i woda ze spalania wodoru mają zawsze $m_{\text{H}} : m_{\text{O}} = 1 : 8$.'
  - question: 'W wodzie stosunek masowy wodoru do tlenu wynosi $m_{\text{H}} : m_{\text{O}} = 1 : 8$. Ile gramów tlenu znajduje się w $27\ \text{g}$ czystej wody?'
    options:
      - text: '$3\ \text{g}$'
        feedback: '$3\ \text{g}$ to masa wodoru w tej próbce wody (1 część z 9).'
      - text: '$8\ \text{g}$'
        feedback: '$8\ \text{g}$ tlenu znajduje się w $9\ \text{g}$ wody ($1 + 8 = 9$), a tutaj mamy trzy razy więcej wody.'
      - text: '$24\ \text{g}$'
        correct: true
      - text: '$26\ \text{g}$'
        feedback: 'Sprawdź proporcję: $1 + 8 = 9$ równych części, z których $8$ przypada na tlen.'
    explanation: |
      Stosunek $1 : 8$ oznacza łącznie $1 + 8 = 9$ równych części. Wyznaczamy masę jednej części:

      $$
      m_{1\ \text{części}} = 27\ \text{g} : 9 = 3\ \text{g}
      $$

      Tlen stanowi $8$ takich części:

      $$
      m_{\text{O}} = 8 \cdot 3\ \text{g} = 24\ \text{g}
      $$
  - question: 'Dlaczego zardzewiały gwóźdź żelazny jest cięższy niż taki sam nowy gwóźdź przed rdzewieniem?'
    options:
      - text: 'Ponieważ podczas rdzewienia powstają nowe atomy żelaza.'
        feedback: 'Atomy nie mogą powstawać z niczego.'
      - text: 'Ponieważ żelazo połączyło się z tlenem i wodą z otoczenia, które zwiększyły masę produktu na gwoździu.'
        correct: true
      - text: 'Ponieważ rdza łamie prawo zachowania masy.'
        feedback: 'Prawo zachowania masy jest zachowane – trzeba tylko uwzględnić masę tlenu i pary wodnej pobranych z powietrza.'
      - text: 'Ponieważ atomy żelaza stają się cięższe pod wpływem koloru rudego.'
        feedback: 'Masa pojedynczego atomu żelaza nie ulega zmianie.'
    explanation: 'Gwóźdź leżący na powietrzu znajduje się w układzie otwartym – pobiera substraty gazowe (tlen i wilgoć), dlatego masa stałej rdzy przewyższa masę samego wyjściowego żelaza.'
```

## Podsumowanie

- **Prawo zachowania masy** (Antoine Lavoisier): w **układzie zamkniętym** łączna masa substratów zużytych w reakcji chemicznej jest dokładnie równa łącznej masie powstałych produktów ($m_{\text{substratów}} = m_{\text{produktów}}$).
- Pozorny „ubytek” masy w układzie otwartym (np. ocet z sodą bez balonika albo ognisko) wynika z ucieczki gazowych produktów do powietrza; pozorny „przyrost” (np. rdzewienie, spalanie magnezu) wynika z przyłączenia tlenu z powietrza.
- **Prawo stałości składu związku chemicznego** (Joseph Proust): każdy związek chemiczny, niezależnie od źródła i metody otrzymania, ma zawsze ten sam stosunek masowy tworzących go pierwiastków (np. w wodzie $m_{\text{H}} : m_{\text{O}} = 1 : 8$, w $\text{MgO}$ $m_{\text{Mg}} : m_{\text{O}} = 3 : 2$).
- Jeśli w reakcji użyjemy jednego substratu w większej ilości, niż wynika ze stałego stosunku masowego, jego nadmiar pozostanie nieprzereagowany.
- Oba prawa wynikają bezpośrednio z budowy atomowej materii: w reakcjach atomy nie znikają, nie zmieniają swojej masy i łączą się w związkach w ściśle określonych proporcjach liczbowych.
