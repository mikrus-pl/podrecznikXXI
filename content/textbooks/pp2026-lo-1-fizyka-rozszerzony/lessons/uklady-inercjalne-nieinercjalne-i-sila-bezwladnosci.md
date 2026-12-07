---
title: "Układy inercjalne i nieinercjalne, siła bezwładności i zasada względności Galileusza"
requirements: ["II.18", "II.19", "II.26.a"]
minutes: 45
status: recenzja
goals:
  - rozróżnisz układy inercjalne i nieinercjalne oraz wyjaśnisz treść i konsekwencje zasady względności Galileusza,
  - poprawnie wyznaczysz kierunek, zwrot i wartość siły bezwładności oraz wyjaśnisz, dlaczego nie ma ona pary z III zasady dynamiki Newtona,
  - rozwiążesz ten sam problem dynamiczny w układzie inercjalnym oraz w układzie nieinercjalnym, wykazując identyczność obu wyników,
  - obliczysz wskazanie wagi w przyspieszającej lub hamującej windzie (przeciążenie, niedociążenie, nieważkość) oraz warunek spoczynku ciał w pojazdach przyspieszanych,
  - opiszesz i zinterpretujesz proste doświadczenia demonstrujące zachowanie ciał w układach poruszających się z przyspieszeniem.
keywords: [układ inercjalny, układ nieinercjalny, zasada względności Galileusza, siła bezwładności, wahadło w przyspieszającym pojeździe, przeciążenie, niedociążenie, nieważkość]
---

## Kto naprawdę pcha pasażera na przednią szybę przy hamowaniu?

Wyobraź sobie, że siedzisz w jadącym autobusie, a na gładkiej podłodze obok stoi walizka na kółkach. Dopóki autobus jedzie równym tempem po prostej ulicy, walizka spoczywa nieruchomo. Nagle kierowca ostro wciska hamulec – walizka z impetem rusza w stronę przedniej szyby, choć nikt jej nie kopnął ani nie pociągnął żadną liną!

Czy pojawiło się jakieś niewidzialne ciało, które popchnęło walizkę do przodu? Z punktu widzenia osoby stojącej na chodniku – **absolutnie nie**! Na walizkę nie zadziałała żadna pozioma siła: to asfalt wyhamował koła i podłogę autobusu, natomiast walizka po prostu zachowała swoją dotychczasową prędkość (I zasada dynamiki Newtona). Natomiast z punktu widzenia pasażera patrzącego ze środka kabiny wygląda to tak, jakby na walizkę zadziałała tajemnicza siła skierowana do przodu.

W tej lekcji uporządkujemy oba sposoby opisu świata – inercjalny i nieinercjalny – i przekonamy się na twardych rachunkach, że **obie perspektywy opisują tę samą rzeczywistość i prowadzą do identycznych wyników liczbowych**.

```recap
title: Zanim zaczniesz – odśwież podstawy układów odniesienia, windy i trygonometrii
prompt: Jeśli potrzebujesz szybkiego przypomnienia wcześniejszych tematów, otwórz odpowiednią kartę.
tabs:
  - label: Układy nieinercjalne (podstawy)
    text: 'W układzie poruszającym się ruchem postępowym z przyspieszeniem $\vec{a}_0$ (np. ruszającym lub hamującym autobusie) dopisujemy pozorną siłę bezwładności $\vec{F}_b = -m\vec{a}_0$ skierowaną przeciwnie do przyspieszenia układu.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/uklady-inercjalne-i-sila-bezwladnosci
    linkLabel: Przypomnij wprowadzenie do siły bezwładności
  - label: Przeciążenie i nieważkość
    text: 'Waga sprężynowa wskazuje wartość siły nacisku (równą reakcji podłogi $N$), a nie bezpośrednio ciężar $mg$. Gdy $N > mg$, mówimy o przeciążeniu; gdy $N < mg$ – o niedociążeniu; gdy $N = 0$ – o stanie nieważkości.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/przeciazenie-niedociazenie-i-niewazkosc
    linkLabel: Przypomnij lekcję o windzie i nieważkości
  - label: Dynamika i tarcie statyczne
    text: 'Diagram sił dla każdego ciała oraz nierówność tarcia statycznego $0 \le T_s \le \mu_s N$ pozostają kluczowe także w układach przyspieszanych.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Wróć do dynamiki i tarcia
  - label: Funkcje trygonometryczne
    text: 'Przy analizie wahadła odchylonego o kąt $\alpha$ od pionu korzystamy z rozkładu naciągu nici na składowe oraz z zależności $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij trygonometrię kąta ostrego
```

## Układ inercjalny i zasada względności Galileusza

Zasady dynamiki Newtona nie obowiązują automatycznie w każdym dowolnym układzie odniesienia. Ich naturalnym „domem” jest szczególna klasa układów zwanych układami inercjalnymi.

```callout
kind: definicja
title: Układ inercjalny i układ nieinercjalny
text: |
  **Układ inercjalny** to taki układ odniesienia, w którym spełniona jest I zasada dynamiki Newtona: ciało, na które nie działają żadne siły zewnętrzne (albo działające siły się równoważą), spoczywa lub porusza się ruchem jednostajnym prostoliniowym ($\vec{a} = \vec{0}$). Każdy układ odniesienia poruszający się względem układu inercjalnego ruchem postępowym (bez obrotu) ze stałym wektorem prędkości ($\vec{v}_0 = \text{const}$) jest również układem inercjalnym.

  **Układ nieinercjalny** to każdy układ odniesienia, który względem układu inercjalnego porusza się z niezerowym przyspieszeniem ($\vec{a}_0 \neq \vec{0}$) – czyli przyspiesza, hamuje, jedzie po zakręcie lub wykonuje ruch obrotowy.
```

W XVII wieku Galileusz sformułował fundamentalną zasadę mechaniki, ilustrując ją słynnym eksperymentem myślowym pod pokładem żaglowca płynącego po idealnie gładkim morzu ze stałą prędkością. Gdyby zamknąć wszystkie okna w kabinie nowoczesnego pociągu jadącego bez wstrząsów po idealnie prostym torze z prędkością $160\ \text{km/h}$:
- upuszczona piłka spadnie pionowo w dół dokładnie pod ręką pasażera (tak samo jak na stacji),
- wahadło zawieszone pod sufitem będzie wisiało ściśle pionowo i wahało się z takim samym okresem jak w klasie,
- herbata nalana z termosu trafi dokładnie do kubka.

```callout
kind: zapamietaj
title: Zasada względności Galileusza (równoważność układów inercjalnych)
text: 'Wszystkie układy inercjalne są fizycznie całkowicie równoważne: prawa mechaniki mają w nich identyczną postać. Za pomocą **żadnego doświadczenia mechanicznego** przeprowadzonego wewnątrz zamkniętego układu inercjalnego nie można odróżnić ruchu jednostajnego prostoliniowego od spoczynku. Prędkość ma sens wyłącznie jako prędkość względna, natomiast przyspieszenie (zmiana prędkości) można wykryć bez wyglądania przez okno.'
```

Warto pamiętać o założeniu modelu: Ziemia obraca się wokół własnej osi i obiega Słońce, więc ściśle rzecz biorąc jest układem lekko nieinercjalnym (stąd np. odchylenie pasatów i cyklonów przez siłę Coriolisa w skali całej planety). Jednak w doświadczeniach laboratoryjnych i zadaniach z mechaniki trwających sekundy lub minuty przyspieszenie związane z ruchem Ziemi jest znikomo małe, dlatego traktujemy Ziemię jako układ inercjalny z bardzo dużą dokładnością.

## Układ nieinercjalny i pozorna siła bezwładności

Zobacz na interaktywnym modelu ten sam autobus filmowany z dwóch kamer – najpierw z chodnika (układ inercjalny), a potem ze środka kabiny (układ nieinercjalny). Zwróć uwagę na odstępy między kropkami wyznaczającymi położenie ładunku na kółkach.

```scene
model: fizyka/autobus-uklad-nieinercjalny
title: 'Ten sam autobus z dwóch kamer'
caption: 'Przełącz kamerę: z chodnika albo z wnętrza. Ładunek na kółkach stoi na gładkiej podłodze i nic go nie trzyma. Film jest zwolniony 1,5 raza; autobus i ładunek są narysowane wyżej, niż wynika ze skali drogi.'
height: 440
markers: false
params: { pokaz: plecak, m: 10 }
controls:
  - id: widok
    label: Kamera
    type: choice
    value: chodnik
    options: [{ value: chodnik, label: z chodnika }, { value: wnetrze, label: z wnętrza autobusu }]
  - { id: a, label: 'Przyspieszenie autobusu (minus – hamuje)', type: slider, min: -8, max: 4, step: 1, value: -8, unit: 'm/s²' }
  - { id: sily, label: Pokaż siłę bezwładności, type: toggle, value: true }
steps:
  - title: Stała prędkość – nic się nie dzieje
    text: 'Autobus i ładunek (10 kg) jadą razem $15\ \text{m/s}$. Kropki pod drogą to ślady ładunku w równych odstępach czasu – leżą co tyle samo metrów. Przełącz kamerę na „z wnętrza”: ładunek stoi. Taki autobus jest układem **inercjalnym**.'
    state: { widok: chodnik, a: 0, m: 10 }
  - title: Hamowanie widziane z chodnika
    text: 'Kierowca hamuje: $a = -8\ \text{m/s}^2$. Asfalt ciągnie opony do tyłu, więc autobus w ciągu 1 s zwalnia z 15 do $7\ \text{m/s}$ – kreski (ślady przodu autobusu) gęstnieją. Ładunku nic poziomo nie ciągnie, więc jego kropki nadal są w równych odstępach: jedzie dalej $15\ \text{m/s}$ i dogania przednią ścianę.'
    state: { widok: chodnik, a: -8, m: 10 }
  - title: To samo hamowanie z wnętrza
    text: 'Kamera jedzie teraz z autobusem. Podłoga „stoi”, a ładunek sam rusza do przodu, choć nikt go nie dotknął. Żeby II zasada dynamiki zgadzała się także tutaj, dopisujemy **siłę bezwładności** przeciwną do przyspieszenia autobusu: $F_{\text{b}} = m \cdot |a| = 10\ \text{kg} \cdot 8\ \text{m/s}^2 = 80\ \text{N}$, do przodu.'
    focus: sila-bezwladnosci
    state: { widok: wnetrze, a: -8, m: 10 }
  - title: Ruszanie z przystanku – z wnętrza
    text: 'Teraz na kółkach stoi pasażer na rolkach, $60\ \text{kg}$, a autobus rusza z $a = 2\ \text{m/s}^2$. Przyspieszenie celuje do przodu, więc siła bezwładności – **do tyłu**: $F_{\text{b}} = 60 \cdot 2 = 120\ \text{N}$.'
    state: { widok: wnetrze, a: 2, m: 60 }
  - title: Ruszanie z przystanku – z chodnika
    text: 'Z chodnika widać, co się naprawdę dzieje: pasażer na rolkach **stoi w miejscu** względem ulicy ($v = 0$), bo nic go nie pcha. To autobus odjeżdża spod niego, aż dogoni go tylna ściana.'
    state: { widok: chodnik, a: 2, m: 60 }
  - title: Hamowanie awaryjne
    text: 'Ten sam pasażer i hamowanie $8\ \text{m/s}^2$: $F_{\text{b}} = 60 \cdot 8 = 480\ \text{N}$ do przodu – cztery razy więcej niż przy ruszaniu, bo przyspieszenie jest cztery razy większe.'
    state: { widok: wnetrze, a: -8, m: 60 }
  - title: Twoja kolej
    text: 'Ustaw hamowanie $-4\ \text{m/s}^2$. Zanim puścisz film, przewidź: ile wyniesie siła bezwładności i czy ładunek dotrze do ściany szybciej, czy wolniej niż przy $-8\ \text{m/s}^2$? Potem sprawdź z obu kamer.'
    state: { widok: wnetrze, a: -4, m: 60 }
parts:
  - id: autobus
    name: Autobus (przekrój)
    text: 'Układ odniesienia „z wnętrza”. Gdy przyspiesza albo hamuje, jest układem **nieinercjalnym**.'
  - id: plecak
    name: Ładunek na kółkach
    text: 'Stoi na gładkiej podłodze: żadna pozioma siła od autobusu na niego nie działa, więc względem chodnika zachowuje swoją prędkość.'
  - id: przyspieszenie
    name: Przyspieszenie autobusu
    text: 'Przy hamowaniu celuje do tyłu, przy ruszaniu – do przodu. Nadaje je siła tarcia między oponami a asfaltem.'
  - id: sila-bezwladnosci
    name: Siła bezwładności
    text: 'Pojawia się tylko w opisie „z wnętrza”: $\vec{F}_{\text{b}} = -m\vec{a}_{\text{ukł}}$. Nie pochodzi od żadnego ciała, więc nie ma pary z III zasady dynamiki.'
  - id: predkosc
    name: Prędkości
    text: 'Z chodnika: prędkość autobusu maleje (albo rośnie), prędkość ładunku się nie zmienia. Z wnętrza: prędkość ładunku względem podłogi.'
  - id: droga
    name: Droga ze słupkami
    text: 'Słupki stoją co 5 m. W widoku z wnętrza to one „jadą” do tyłu.'
  - id: slady
    name: Ślady
    text: 'Kropki – położenia ładunku, kreski – położenia przodu autobusu, w równych odstępach czasu. Równe odstępy kropek oznaczają stałą prędkość.'
```

Jak zapisać pojawienie się siły bezwładności matematycznie, bez żadnych luk? Niech układ nieinercjalny (np. autobus lub winda) porusza się ruchem postępowym z przyspieszeniem $\vec{a}_0$ względem układu inercjalnego (chodnika). Jeżeli badane ciało ma względem układu nieinercjalnego przyspieszenie $\vec{a}_{\text{wzgl}}$, to jego całkowite przyspieszenie względem chodnika wynosi:

$$
\vec{a}_{\text{inerc}} = \vec{a}_0 + \vec{a}_{\text{wzgl}}
$$

Zapiszmy teraz II zasadę dynamiki Newtona w układzie inercjalnym (gdzie działają wyłącznie siły rzeczywiste pochodzące od oddziaływań z innymi ciałami, o sumie $\vec{F}_{\text{w, rzecz}}$):

$$
m(\vec{a}_0 + \vec{a}_{\text{wzgl}}) = \vec{F}_{\text{w, rzecz}}
$$

Rozwińmy lewą stronę i przenieśmy wyraz $m\vec{a}_0$ na prawą stronę:

$$
m\vec{a}_{\text{wzgl}} = \vec{F}_{\text{w, rzecz}} - m\vec{a}_0
$$

Ten jeden prosty ruch algebraiczny ujawnia całą tajemnicę siły bezwładności! Wyraz $\vec{F}_b = -m\vec{a}_0$ zachowuje się w równaniu ruchu wewnątrz układu przyspieszanego dokładnie tak jak dodatkowa siła.

```callout
kind: definicja
title: Siła bezwładności w układzie poruszającym się ruchem postępowym
text: |
  W układzie nieinercjalnym poruszającym się ruchem postępowym z przyspieszeniem $\vec{a}_0$ względem układu inercjalnego równanie ruchu ciała o masie $m$ zapisujemy jako:

  $$
  m\vec{a}_{\text{wzgl}} = \vec{F}_{\text{w, rzecz}} + \vec{F}_b, \qquad \vec{F}_b = -m\vec{a}_0
  $$

  **Trzy kluczowe cechy pozornej siły bezwładności $\vec{F}_b$:**
  1. Ma kierunek zgodny z wektorem przyspieszenia układu $\vec{a}_0$, ale **przeciwny zwrot** (znak minus).
  2. Jest proporcjonalna do masy ciała $m$ (podobnie jak siła grawitacji), więc w nieobecności innych sił nadaje wszystkim ciałom w kabinie identyczne przyspieszenie względne $-\vec{a}_0$.
  3. **Nie pochodzi od żadnego innego ciała** – wynika wyłącznie z wyboru przyspieszanego układu odniesienia, dlatego **nie posiada siły reakcji z III zasady dynamiki Newtona**.
```

```callout
kind: uwaga
title: 'Złota zasada bezpieczeństwa: nigdy nie mieszaj dwóch układów odniesienia!'
text: 'Przed napisaniem pierwszego równania zdecyduj jednoznacznie, z której kamery opisujesz zjawisko. **W układzie inercjalnym (z chodnika)** nie ma żadnej siły bezwładności – wpisujesz wyłącznie siły rzeczywiste, a po prawej stronie stoi $m\vec{a}_{\text{inerc}}$. **W układzie nieinercjalnym (z wnętrza pojazdu)** dopisujesz $\vec{F}_b = -m\vec{a}_0$, a po prawej stronie stoi $m\vec{a}_{\text{wzgl}}$ (jeśli ciało spoczywa względem pojazdu, to po prawej stronie stoi po prostu zero!). Wpisanie jednocześnie $\vec{F}_b$ po stronie sił oraz przyspieszenia względem ziemi $\vec{a}_{\text{inerc}}$ po prawej stronie równania (zamiast $\vec{a}_{\text{wzgl}}$) oznacza dwukrotne uwzględnienie przyspieszenia układu i prowadzi do błędnego wyniku.'
```

## Dwie perspektywy, ten sam wynik: wahadło w przyspieszającym autobusie

Najlepszym dowodem na pełną równoważność opisu inercjalnego i nieinercjalnego jest klasyczny przykład wahadła zawieszonego pod sufitem przyspieszającego autobusu. Rozwiążemy to samo zadanie dwiema metodami i porównamy równania linia po linii.

```scene
model: fizyka/autobus-uklad-nieinercjalny
title: 'Wahadełko w ruszającym autobusie – dwie kamery'
caption: 'Zbliżenie kabiny; pasek na dole pokazuje ruch autobusu po drodze. Scena liczy kąt z $\text{tg}\,\alpha = a_0/g$ dla $g = 10\ \text{m/s}^2$, jak w przykładzie 1. Kreski w kabinie to powierzchnie równego ciśnienia powietrza (umowne). Kołysanie po szarpnięciu jest pominięte.'
height: 440
markers: false
params: { pokaz: balonik, g: 10 }
controls:
  - id: widok
    label: Opis
    type: choice
    value: chodnik
    options: [{ value: chodnik, label: z chodnika }, { value: wnetrze, label: z wnętrza }]
  - { id: a, label: 'Przyspieszenie autobusu (minus – hamuje)', type: slider, min: -6, max: 4, step: 0.5, value: 2.5, unit: 'm/s²' }
  - { id: sily, label: Pokaż siły, type: toggle, value: true }
steps:
  - title: Z chodnika – tylko siły rzeczywiste
    text: 'Autobus rusza z przyspieszeniem $a_0 = 2{,}5\ \text{m/s}^2$. Na kulkę działają tylko ciężar i naciąg nici. Nić odchyla się do tyłu, a wypadkowa tych dwóch sił (pomarańczowa strzałka $m \cdot a$) celuje poziomo do przodu i nadaje kulce przyspieszenie autobusu.'
    state: { widok: chodnik, a: 2.5, sily: true }
  - title: Z wnętrza – kulka w równowadze
    text: 'Dla pasażera kulka wisi nieruchomo. Żeby trzy siły się równoważyły, do ciężaru i naciągu dopisujemy siłę bezwładności $F_b = m a_0$ skierowaną **do tyłu** – przeciwnie do przyspieszenia autobusu.'
    state: { widok: wnetrze, a: 2.5, sily: true }
    focus: sila-bezwladnosci
  - title: Ten sam kąt z obu opisów
    text: 'W obu opisach pozioma składowa naciągu równa się $m a_0$, a pionowa – $mg$. Stąd $\text{tg}\,\alpha = \frac{a_0}{g} = \frac{2{,}5}{10} = 0{,}25$, czyli $\alpha \approx 14{,}0^\circ$ – niezależnie od masy kulki.'
    state: { widok: wnetrze, a: 2.5, sily: true }
    focus: wahadlo
  - title: Większe przyspieszenie, większy kąt
    text: 'Przy $a_0 = 4\ \text{m/s}^2$: $\text{tg}\,\alpha = 0{,}4$, $\alpha \approx 21{,}8^\circ$. Kąt rośnie razem z przyspieszeniem, więc wahadełko działa jak przyspieszeniomierz.'
    state: { widok: chodnik, a: 4, sily: true }
  - title: Balonik z helem – do przodu
    text: 'Obok wahadełka balonik z helem odchyla się **do przodu**, o ten sam kąt. Gęstsze od helu powietrze zbiera się przy tylnej ścianie, ciśnienie rośnie tam bardziej niż z przodu, a wypór działa w stronę niższego ciśnienia.'
    state: { widok: wnetrze, a: 2.5, sily: true }
    focus: balonik
  - title: Hamowanie
    text: 'Przy hamowaniu ($a_0 = -4\ \text{m/s}^2$) wszystko się odwraca: przyspieszenie celuje do tyłu, siła bezwładności – do przodu. Wahadełko odchyla się do przodu, balonik do tyłu.'
    state: { widok: wnetrze, a: -4, sily: true }
  - title: Twoja kolej
    text: 'Ustaw $a_0 = 3\ \text{m/s}^2$. Zanim spojrzysz na rysunek, policz kąt odchylenia i powiedz, którą siłę dopisuje pasażer, a której nie widzi obserwator z chodnika.'
    state: { widok: chodnik, a: 0, sily: true }
parts:
  - id: wahadlo
    name: Wahadełko
    text: 'Kulka na nici. W stanie ustalonym nić ustawia się wzdłuż „skutecznego pionu” $\vec{g} - \vec{a}_0$: $\text{tg}\,\alpha = a_0/g$.'
  - id: sila-bezwladnosci
    name: Siła bezwładności
    text: 'Pojawia się tylko w opisie z wnętrza: $\vec{F}_b = -m\vec{a}_0$. Nie pochodzi od żadnego ciała.'
  - id: balonik
    name: Balonik z helem
    text: 'Lżejszy od wypieranego powietrza. Wypór pcha go w stronę niższego ciśnienia – przy ruszaniu do przodu.'
  - id: powietrze
    name: Powietrze w kabinie
    text: 'Ma masę, więc przy przyspieszaniu gromadzi się przy tylnej ścianie. Kreski równego ciśnienia przechylają się prostopadle do $\vec{g} - \vec{a}_0$.'
  - id: przyspieszenie
    name: Przyspieszenie autobusu
    text: 'Przy ruszaniu do przodu, przy hamowaniu do tyłu.'
  - id: autobus
    name: Kabina autobusu
    text: 'Układ odniesienia pasażera – nieinercjalny, gdy autobus przyspiesza albo hamuje.'
```

```recap
title: Narzędzie przed złotym przykładem – rozkład siły naciągu nici i tangens
prompt: Za chwilę rozłożymy ukośny wektor siły naciągu nici $\vec{F}_{\text{n}}$ na składową poziomą i pionową.
tabs:
  - label: Składowe ukośnego naciągu nici
    text: 'Jeśli nić tworzy kąt $\alpha$ z **pionem**, to składowa pionowa naciągu leży przy kącie $\alpha$ ($F_{\text{n}y} = F_{\text{n}}\cos\alpha$), a składowa pozioma naprzeciw kąta $\alpha$ ($F_{\text{n}x} = F_{\text{n}}\sin\alpha$). Sprawdź testem granicznym: dla $\alpha = 0^\circ$ (nić pionowa) $F_{\text{n}y} = F_{\text{n}}$ i $F_{\text{n}x} = 0$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Wróć do rozkładu wektorów
  - label: Tangens oraz jedynka trygonometryczna
    text: 'Dzielenie równania z $\sin\alpha$ przez równanie z $\cos\alpha$ eliminuje nieznaną siłę $F_{\text{n}}$ i daje $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$. Podniesienie obu równań do kwadratu i dodanie stronami eliminuje kąt $\alpha$ dzięki tożsamości $\sin^2\alpha + \cos^2\alpha = 1$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij trygonometrię kąta ostrego
```

```derivation
title: 'Przykład 1 (Złoty przykład dwoma metodami) – Wahadło pod sufitem przyspieszającego autobusu'
intro: 'Dane: pod sufitem autobusu przyspieszającego po poziomej drodze ze stałym przyspieszeniem $a_0$ (w prawo) wisi na lekkiej, nierozciągliwej nici kulka o masie $m = 0{,}20\ \text{kg}$. Nić odchyla się do tyłu o stały kąt $\alpha$ względem pionu. Wyprowadź wzory na $\tan\alpha$ oraz wartość siły naciągu nici $F_{\text{n}}$ dwiema metodami, a następnie oblicz je dla $a_0 = 2{,}5\ \text{m/s}^2$, przyjmując $g = 10\ \text{m/s}^2$.'
idea: 'Rozwiązujemy ten sam problem najpierw z chodnika (tylko siły rzeczywiste $\vec{Q}$ i $\vec{F}_{\text{n}}$, przyspieszenie kulki równe $a_0$), a potem z wnętrza autobusu (kulka spoczywa, więc $\vec{Q}$, $\vec{F}_{\text{n}}$ oraz $\vec{F}_b$ się równoważą). Oba układy równań okazują się algebraicznie identyczne.'
parts:
  - label: 'Metoda A – układ inercjalny (obserwator na chodniku)'
    task: '\tan\alpha = \frac{a_0}{g},\quad F_{\text{n}} = m\sqrt{g^2 + a_0^2}'
    steps:
      - text: 'Z chodnika na kulkę działają wyłącznie dwie siły rzeczywiste: ciężar $mg$ w dół oraz siła naciągu nici $\vec{F}_{\text{n}}$. Ponieważ kąt $\alpha$ jest stały, kulka przyspiesza w prawo razem z autobusem ($a_x = a_0$, $a_y = 0$): to pozioma składowa naciągu $F_{\text{n}}\sin\alpha$ nadaje kulce przyspieszenie $a_0$.'
        eq: '\begin{cases} F_{\text{n}}\sin\alpha = m a_0 \\ F_{\text{n}}\cos\alpha - mg = 0 \end{cases}'
        op: 'Przenosimy $mg$ na prawą stronę drugiego równania'
        why: 'Porządkujemy oba równania tak, aby po lewej stronie stały wyłącznie wyrazy z $F_{\text{n}}$, co umożliwi podzielenie równań stronami oraz skorzystanie z jedynki trygonometrycznej.'
      - eq: '\begin{cases} F_{\text{n}}\sin\alpha = m a_0 \\ F_{\text{n}}\cos\alpha = mg \end{cases}'
        op: 'Dzielimy pierwsze równanie stronami przez drugie'
        why: 'Ponieważ $F_{\text{n}} > 0$ i kąt $\alpha$ jest ostry ($\cos\alpha > 0$), po podzieleniu skracają się jednocześnie nieznany naciąg nici $F_{\text{n}}$ oraz masa kulki $m$.'
      - eq: '\begin{gathered} \frac{F_{\text{n}}\sin\alpha}{F_{\text{n}}\cos\alpha} = \frac{m a_0}{mg} \\ \tan\alpha = \frac{a_0}{g} \end{gathered}'
        op: 'Wracamy do układu równań z poprzedniego kroku, podnosimy oba równania do kwadratu i dodajemy je stronami'
        why: 'Aby wyznaczyć samą wartość siły naciągu $F_{\text{n}}$ bez kąta $\alpha$, eliminujemy $\sin\alpha$ i $\cos\alpha$ za pomocą jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$.'
      - eq: '\begin{gathered} F_{\text{n}}^2\sin^2\alpha + F_{\text{n}}^2\cos^2\alpha = (ma_0)^2 + (mg)^2 \\ F_{\text{n}}^2(\sin^2\alpha + \cos^2\alpha) = m^2(a_0^2 + g^2) \end{gathered}'
        op: 'Korzystamy z tożsamości $\sin^2\alpha + \cos^2\alpha = 1$ i wyciągamy pierwiastek kwadratowy (ponieważ $F_{\text{n}} > 0$ i $m > 0$)'
        why: 'Jednostka pod pierwiastkiem to $\text{m}^2/\text{s}^4$, po spierwiastkowaniu $\text{m/s}^2$, a po pomnożeniu przez masę $\text{kg}$ dostajemy niutony ($\text{N}$).'
    final: '\tan\alpha = \frac{a_0}{g},\quad F_{\text{n}} = m\sqrt{g^2 + a_0^2}'
  - label: 'Metoda B – układ nieinercjalny (pasażer w autobusie)'
    task: '\tan\alpha = \frac{a_0}{g},\quad F_{\text{n}} = m\sqrt{g^2 + a_0^2}'
    steps:
      - text: 'Dla pasażera w autobusie kulka spoczywa ($\vec{a}_{\text{wzgl}} = \vec{0}$). Równowagę zapewniają trzy wektory: ciężar $\vec{Q}$ w dół, naciąg $\vec{F}_{\text{n}}$ ukośnie oraz pozorna siła bezwładności $\vec{F}_b = -m\vec{a}_0$ skierowana poziomo w lewo (do tyłu):'
        eq: '\begin{cases} F_{\text{n}}\sin\alpha - F_b = 0 \\ F_{\text{n}}\cos\alpha - mg = 0 \end{cases}'
        op: 'Podstawiamy wartość siły bezwładności $F_b = m a_0$ i przenosimy wyrazy na prawą stronę'
        why: 'Po podstawieniu $F_b = m a_0$ i uporządkowaniu stron otrzymujemy układ algebraicznie identyczny z Metodą A.'
      - eq: '\begin{cases} F_{\text{n}}\sin\alpha = m a_0 \\ F_{\text{n}}\cos\alpha = mg \end{cases}'
        op: 'Rozwiązujemy ten układ dokładnie tak samo jak w Metodzie A'
        why: 'Oba równania są **co do symbolu identyczne** z układem z Metody A! Dowodzi to, że wybór układu odniesienia jest wyłącznie kwestią wygody rachunkowej, a nie zmiany praw fizyki.'
    final: '\tan\alpha = \frac{a_0}{g},\quad F_{\text{n}} = m\sqrt{g^2 + a_0^2}'
  - label: 'c) podstawienie liczb dla $m = 0{,}20\ \text{kg}$, $a_0 = 2{,}5\ \text{m/s}^2$, $g = 10\ \text{m/s}^2$'
    task: '\tan\alpha = \frac{2{,}5}{10},\quad F_{\text{n}} = 0{,}20\sqrt{10^2 + 2{,}5^2}'
    steps:
      - eq: '\begin{gathered} \tan\alpha = \frac{2{,}5\ \text{m/s}^2}{10\ \text{m/s}^2} = 0{,}25 \\ \alpha \approx 14{,}0^\circ \end{gathered}'
        note: 'Wartość $\tan\alpha = 0{,}25$ jest bezwymiarowa i odpowiada kątowi odchylenia ok. $14{,}0^\circ$ (niezależnie od masy kulki!).'
        op: 'Obliczamy wartość siły naciągu nici $F_{\text{n}}$ z wyprowadzonego wzoru $F_{\text{n}} = m\sqrt{g^2 + a_0^2}$'
        why: 'Korzystamy z wzoru z pierwiastkiem zamiast $F_{\text{n}} = \frac{mg}{\cos\alpha}$, aby nie przenosić błędu zaokrąglenia kąta $\alpha$.'
      - eq: '\begin{gathered} F_{\text{n}} = 0{,}20\ \text{kg} \cdot \sqrt{(10\ \text{m/s}^2)^2 + (2{,}5\ \text{m/s}^2)^2} \\ F_{\text{n}} = 0{,}20\ \text{kg} \cdot \sqrt{100 + 6{,}25}\ \text{m/s}^2 \\ F_{\text{n}} = 0{,}20\ \text{kg} \cdot \sqrt{106{,}25}\ \text{m/s}^2 \end{gathered}'
        op: 'Obliczamy pierwiastek ($\sqrt{106{,}25} \approx 10{,}308$), mnożymy przez $0{,}20\ \text{kg}$ i porównujemy z ciężarem'
        why: 'W spoczynku naciąg nici wynosił $mg = 2{,}00\ \text{N}$; podczas przyspieszania rośnie do ok. $2{,}06\ \text{N}$, ponieważ nić musi jednocześnie podtrzymywać ciężar i nadawać kulce przyspieszenie poziome.'
    final: '\begin{gathered} \tan\alpha = 0{,}25\ (\alpha \approx 14{,}0^\circ) \\ F_{\text{n}} \approx 2{,}06\ \text{N} \end{gathered}'
result: 'Obie metody – inercjalna i nieinercjalna – dają identyczne wzory $\tan\alpha = \frac{a_0}{g}$ oraz $F_{\text{n}} = m\sqrt{g^2 + a_0^2}$. Dla podanych danych wahadło odchyla się do tyłu o ok. $14{,}0^\circ$, a naciąg nici wynosi ok. $2{,}06\ \text{N}$.'
```

## Waga w windzie i skrzynia na pionowej ścianie

Siła bezwładności pozwala błyskawicznie przewidywać dwa klasyczne zjawiska techniczne: zmiany wskazania wagi w windzie oraz utrzymywanie się ciał na pionowej ścianie przyspieszanego pojazdu.

### Przeciążenie, niedociążenie i nieważkość w windzie

Waga łazienkowa (sprężynowa) **nie mierzy bezpośrednio siły grawitacji $mg$** – mierzy wartość siły nacisku stóp na platformę, która z III zasady Newtona równa się wartości siły reakcji normalnej podłogi $N$. W układzie nieinercjalnym windy pasażer spoczywa względem podłogi ($a_{\text{wzgl}} = 0$), a zwrot siły bezwładności $\vec{F}_b = -m\vec{a}_0$ zależy wyłącznie od zwrotu **przyspieszenia** windy $\vec{a}_0$, a **nie** od zwrotu prędkości $\vec{v}$!

| Sytuacja w windzie | Zwrot prędkości $\vec{v}$ | Zwrot przyspieszenia $\vec{a}_0$ | Zwrot siły bezwładności $\vec{F}_b$ | Wskazanie wagi $N$ | Zjawisko |
|---|---|---|---|---|---|
| Winda rusza w górę | w górę | w górę | **w dół** (wspomaga ciężar) | $N = m(g + a_0) > mg$ | **Przeciążenie** |
| Winda jedzie w dół i hamuje | w dół | w górę | **w dół** (wspomaga ciężar) | $N = m(g + a_0) > mg$ | **Przeciążenie** |
| Winda rusza w dół ($0 < a_0 < g$) | w dół | w dół | **w górę** (odciąża wagę) | $N = m(g - a_0) < mg$ | **Niedociążenie** |
| Winda jedzie w górę i hamuje ($0 < a_0 < g$) | w górę | w dół | **w górę** (odciąża wagę) | $N = m(g - a_0) < mg$ | **Niedociążenie** |
| Winda spada swobodnie ($a_0 = g$) | w dół | w dół ($a_0 = g$) | **w górę** ($F_b = mg$) | $N = m(g - g) = 0$ | **Nieważkość** |

Zwróć uwagę na ostatni wiersz: w swobodnie spadającej windzie (a także na Międzynarodowej Stacji Kosmicznej krążącej po orbicie) grawitacja wcale nie znika! Siła ciężkości nadal przyciąga astronautę ku Ziemi, ale ponieważ stacja i astronauta spadają z dokładnie takim samym przyspieszeniem grawitacyjnym, zanika siła nacisku na podłoże ($N = 0$).

```derivation
title: 'Przykład 2 – Wskazanie wagi w hamującej windzie'
intro: 'Dane: pasażerka o masie $m = 60\ \text{kg}$ stoi na wadze sprężynowej wyskalowanej w niutonach wewnątrz windy. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Oblicz wskazanie wagi $N$ oraz krotność ciężaru $\frac{N}{mg}$ (wyniki zaokrąglij do trzech cyfr znaczących): a) gdy winda zjeżdża w dół i hamuje z opóźnieniem o wartości $a_0 = 2{,}0\ \text{m/s}^2$, b) gdy winda jedzie w górę i hamuje z opóźnieniem o wartości $a_0 = 2{,}0\ \text{m/s}^2$.'
idea: 'Kluczowe jest poprawne ustalenie zwrotu wektora przyspieszenia $\vec{a}_0$: podczas hamowania przyspieszenie ma zwrot przeciwny do prędkości. W układzie windy pasażerka spoczywa, więc $N$ wyznaczamy z równowagi ciężaru $mg$ i siły bezwładności $\vec{F}_b = -m\vec{a}_0$.'
parts:
  - label: 'a) zjazd w dół i hamowanie ($\vec{v}$ w dół $\implies \vec{a}_0$ w górę)'
    task: 'N_1 = m(g + a_0)'
    steps:
      - text: 'Winda jedzie w dół i zwalnia, więc jej przyspieszenie $\vec{a}_0$ skierowane jest **w górę**, a siła bezwładności $\vec{F}_b$ działa na pasażerkę **w dół** – zgodnie z ciężarem $mg$ (oś $OY$ w górę):'
        eq: 'N_1 - mg - F_b = 0'
        op: 'Podstawiamy $F_b = m a_0$, przenosimy wyrazy na prawą stronę i wyłączamy $m$ przed nawias'
        why: 'Izolujemy reakcję wagi $N_1$, aby zobaczyć wprost, że dodaje się tu ciężar i siła bezwładności.'
      - eq: 'N_1 = mg + m a_0 = m(g + a_0)'
        op: 'Podstawiamy $m = 60\ \text{kg}$, $g = 9{,}81\ \text{m/s}^2$ i $a_0 = 2{,}0\ \text{m/s}^2$'
        why: 'Sprawdzamy jednostki: $\text{kg}\cdot\text{m/s}^2 = \text{N}$.'
      - eq: '\begin{gathered} N_1 = 60\ \text{kg} \cdot (9{,}81\ \text{m/s}^2 + 2{,}0\ \text{m/s}^2) \\ N_1 = 60\ \text{kg} \cdot 11{,}81\ \text{m/s}^2 \\ N_1 = 708{,}6\ \text{N} \approx 709\ \text{N} \end{gathered}'
        op: 'Obliczamy krotność ciężaru $\frac{N_1}{mg}$ ze wzoru symbolicznego $N_1 = m(g + a_0)$'
        why: 'Podstawienie wyrażenia $N_1 = m(g + a_0)$ przed wstawieniem liczb skraca masę $m$ i chroni przed błędem zaokrąglenia wyniku $709\ \text{N}$.'
      - eq: '\begin{gathered} \frac{N_1}{mg} = \frac{m(g + a_0)}{mg} = \frac{g + a_0}{g} \\ \frac{N_1}{mg} = \frac{11{,}81\ \text{m/s}^2}{9{,}81\ \text{m/s}^2} \approx 1{,}20 \end{gathered}'
        op: 'Zapisujemy odpowiedź dla podpunktu a)'
    final: 'N_1 \approx 709\ \text{N}\quad (\text{przeciążenie } 1{,}20\,g)'
  - label: 'b) jazda w górę i hamowanie ($\vec{v}$ w górę $\implies \vec{a}_0$ w dół)'
    task: 'N_2 = m(g - a_0)'
    steps:
      - text: 'Winda jedzie w górę i zwalnia, więc jej przyspieszenie $\vec{a}_0$ skierowane jest **w dół**, a siła bezwładności $\vec{F}_b$ działa na pasażerkę **w górę**, odciążając wagę (oś $OY$ w górę):'
        eq: 'N_2 + F_b - mg = 0'
        op: 'Podstawiamy $F_b = m a_0$, przenosimy wyrazy na prawą stronę i wyłączamy $m$ przed nawias'
        why: 'Izolujemy reakcję $N_2$, co od razu pokazuje, że siła bezwładności odejmuje się od ciężaru pasażerki.'
      - eq: 'N_2 = mg - m a_0 = m(g - a_0)'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Dla porównania w spoczynku waga wskazywałaby $mg = 60\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 = 588{,}6\ \text{N} \approx 589\ \text{N}$.'
      - eq: '\begin{gathered} N_2 = 60\ \text{kg} \cdot (9{,}81\ \text{m/s}^2 - 2{,}0\ \text{m/s}^2) \\ N_2 = 60\ \text{kg} \cdot 7{,}81\ \text{m/s}^2 \\ N_2 = 468{,}6\ \text{N} \approx 469\ \text{N} \end{gathered}'
        op: 'Obliczamy krotność ciężaru $\frac{N_2}{mg}$ ze wzoru symbolicznego $N_2 = m(g - a_0)$'
        why: 'Stosunek mniejszy od $1$ potwierdza stan niedociążenia, a skrócenie masy $m$ eliminuje błąd zaokrąglenia.'
      - eq: '\begin{gathered} \frac{N_2}{mg} = \frac{m(g - a_0)}{mg} = \frac{g - a_0}{g} \\ \frac{N_2}{mg} = \frac{7{,}81\ \text{m/s}^2}{9{,}81\ \text{m/s}^2} \approx 0{,}796 \end{gathered}'
        op: 'Zapisujemy odpowiedź dla podpunktu b)'
    final: 'N_2 \approx 469\ \text{N}\quad (\text{niedociążenie } 0{,}796\,g)'
result: 'Przy hamowaniu podczas zjazdu w dół waga wskazuje ok. $709\ \text{N}$ (przeciążenie $1{,}20\,g$), a przy hamowaniu podczas wjazdu w górę spada do ok. $469\ \text{N}$ (niedociążenie $0{,}796\,g$, czyli ok. $0{,}80\,g$), mimo że ciężar pasażerki pozostaje stały i wynosi ok. $589\ \text{N}$.'
```

### Skrzynia dociśnięta do pionowej ściany przyspieszanego pojazdu

W kolejnym przykładzie połączymy siłę bezwładności z nierównością tarcia statycznego.

```recap
title: Narzędzia do Przykładu 3 – nierówność tarcia statycznego i nierówności liniowe
prompt: Za chwilę użyjemy warunku $T_s \le \mu_s N$ do wyznaczenia minimalnego przyspieszenia pojazdu.
tabs:
  - label: Nierówność tarcia statycznego
    text: 'Aby ciało nie zsunęło się w dół wzdłuż pionowej ściany, tarcie statyczne $T_s$ równoważące ciężar $mg$ nie może przekroczyć maksymalnego tarcia statycznego $\mu_s N$, gdzie $N$ jest poziomą siłą nacisku ściany na ciało.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Wróć do tarcia statycznego
  - label: Przekształcanie nierówności
    text: 'Dzieląc obie strony nierówności przez liczbę **dodatnią** (np. dodatnią masę $m$ i dodatni współczynnik $\mu_s$), zachowujemy zwrot znaku nierówności bez zmian.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Przypomnij nierówności liniowe
```

```derivation
title: 'Przykład 3 – Jak mocno musi przyspieszać wózek, aby klocek nie zsunął się z jego pionowej ściany?'
intro: 'Dane: do pionowej ścianki wózka rozpędzanego w prawo (np. do wewnętrznej tylnej ścianki lub do zewnętrznej przedniej ścianki) przyłożono klocek o masie $m$. Współczynnik tarcia statycznego między klockiem a ścianką wynosi $\mu_s = 0{,}80$. Przyjmujemy $g = 10\ \text{m/s}^2$. Jakie minimalne poziome przyspieszenie $a_{0,\min}$ musi mieć wózek (w prawo), aby klocek nie zsunął się w dół?'
idea: 'W układzie nieinercjalnym wózka siła bezwładności $\vec{F}_b$ przyciska klocek poziomo w lewo do pionowej ścianki, co wywołuje poziomą reakcję normalną ściany $N = m a_0$. To właśnie ten nacisk „włącza” pionowe tarcie statyczne $T_{s,\max} = \mu_s N$ skierowane w górę, które musi utrzymać ciężar $mg$.'
steps:
  - text: 'W układzie wózka klocek pozostaje w spoczynku ($\vec{a}_{\text{wzgl}} = \vec{0}$). W poziomie ścianka wypycha go w prawo siłą reakcji normalnej $N$, a siła bezwładności przyciska go w lewo siłą $F_b$. W pionie tarcie statyczne $T_s$ w górę równoważy ciężar $mg$ w dół:'
    eq: '\begin{cases} N - F_b = 0 \\ T_s - mg = 0 \end{cases}'
    op: 'Podstawiamy $F_b = m a_0$ do pierwszego równania oraz warunek $T_s \le \mu_s N$ do drugiego'
    why: 'Aby klocek nie zsunął się w dół po ścianie, wymagane do utrzymania ciężaru tarcie statyczne $T_s = mg$ nie może przekroczyć maksymalnego progu $\mu_s N$.'
  - eq: 'N = m a_0,\qquad mg = T_s \le \mu_s N'
    op: 'Wstawiamy $N = m a_0$ do nierówności tarcia statycznego'
    why: 'Sprawdzenie z zewnątrz (układ inercjalny): jedyną poziomą siłą rzeczywistą rozpędzającą klocek z przyspieszeniem $a_0$ jest reakcja ściany, więc $N = m a_0$ – wynik jest identyczny!'
  - eq: 'mg \le \mu_s m a_0'
    op: 'Dzielimy obie strony nierówności przez dodatni iloczyn $\mu_s m$'
    why: 'Ponieważ $\mu_s > 0$ i $m > 0$, zwrot nierówności nie ulega zmianie, a masa klocka $m$ skraca się całkowicie!'
  - eq: 'a_0 \ge \frac{g}{\mu_s}'
    op: 'Odczytujemy minimalne przyspieszenie $a_{0,\min} = \frac{g}{\mu_s}$ i podstawiamy dane liczbowe'
    why: 'Współczynnik $\mu_s$ jest bezwymiarowy, więc wynik otrzymujemy w jednostce $\text{m/s}^2$.'
  - eq: 'a_{0,\min} = \frac{10\ \text{m/s}^2}{0{,}80}'
    op: 'Wykonujemy dzielenie'
    why: 'Podzielenie przez $0{,}80 = \frac{4}{5}$ to pomnożenie przez $\frac{5}{4} = 1{,}25$, więc $10 \cdot 1{,}25 = 12{,}5\ \text{m/s}^2$.'
final: 'a_{0,\min} = 12{,}5\ \text{m/s}^2'
result: 'Aby klocek nie zsunął się po pionowej ścianie, wózek musi przyspieszać z przyspieszeniem co najmniej $12{,}5\ \text{m/s}^2$ (ponad $1{,}25\,g$). Wartość ta nie zależy od masy klocka.'
```

## Proste doświadczenia w układach przyspieszanych

Zachowanie ciał w układach nieinercjalnych łatwo i bezpiecznie zademonstrować w szkolnej pracowni lub w codziennych sytuacjach.

```callout
kind: doswiadczenie
title: 'Doświadczenie: trzy pokazy zachowania ciał w układach przyspieszanych'
text: |
  **Pokaz 1 – Ciężarek na siłomierzu sprężynowym w windzie:**
  Zawieś odważnik o masie $0{,}5\ \text{kg}$ na szkolnym siłomierzu i obserwuj wskazanie podczas przejazdu windą. W spoczynku i podczas jazdy ze stałą prędkością w środku szybu siłomierz wskazuje stałą wartość ok. $4{,}9\ \text{N}$ (układ inercjalny!). W chwili ruszania w górę sprężyna wyraźnie się wydłuża i wskazanie rośnie powyżej $4{,}9\ \text{N}$ (przeciążenie: siła bezwładności w dół), a tuż przed zatrzymaniem u góry wskazanie spada poniżej $4{,}9\ \text{N}$ (niedociążenie: siła bezwładności w górę).

  **Pokaz 2 – Poziomica wodna na rozpędzanym wózku:**
  Przymocuj do wózka laboratoryjnego płaską, przezroczystą butelkę napełnioną do połowy zabarwioną wodą i zakręć ją szczelnie. Gdy nadasz wózkowi poziome przyspieszenie $\vec{a}_0$ w prawo, powierzchnia wody przestanie być pozioma – woda spiętrzy się przy tylnej ściance butelki, a jej tafla ustawi się pod kątem $\alpha$ takim, że $\tan\alpha = \frac{a_0}{g}$ (prostopadle do efektywnego wektora $\vec{g}_{\text{ef}} = \vec{g} - \vec{a}_0$).

  **Pokaz 3 – Zaskakujący balon z helem w przyspieszającym samochodzie:**
  Przywiąż lekki balon wypełniony helem do podłogi w zamkniętej kabinie pojazdu (tak, aby nie przesłaniał widoczności kierowcy) oraz obok zawieś pod sufitem małe wahadło. Podczas przyspieszania auta do przodu wahadło odchyli się **do tyłu**, lecz balon z helem pochyli się **do przodu** – w stronę przyspieszenia $\vec{a}_0$! Dlaczego? Powietrze w kabinie ma większą gęstość niż hel w balonie, więc to powietrze jest silniej spychane siłą bezwładności ku tylnej szybie. Z tyłu kabiny powstaje nieco wyższe ciśnienie, które wypycha lżejszy balon helowy do przodu – dokładnie tak samo, jak woda wypycha korek pionowo w górę przeciwnie do grawitacji!
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce. W każdym z nich wyraźnie nazwij wybrany układ odniesienia i nie mieszaj obu perspektyw w jednym równaniu.

```reveal
title: 'Zadanie 1: Wahadło-akcelerometr w hamującym pociągu'
prompt: 'Podczas jednostajnego hamowania pociągu jadącego po poziomym torze zawieszka na lekkim sznurku odchyliła się **do przodu** o stały kąt $\alpha = 30^\circ$ względem pionu. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. a) Oblicz wartość opóźnienia pociągu $a_0$ (wynik zaokrąglij do trzech cyfr znaczących). b) Oblicz bezwymiarowy stosunek wartości siły naciągu sznurka podczas hamowania do ciężaru zawieszki $\frac{F_{\text{n}}}{mg}$.'
hint: 'Skoro pociąg hamuje, wektor przyspieszenia $\vec{a}_0$ skierowany jest do tyłu, a siła bezwładności $\vec{F}_b$ – do przodu. Z równowagi w układzie pociągu nadal zachodzą zależności $F_{\text{n}}\sin\alpha = m a_0$ oraz $F_{\text{n}}\cos\alpha = mg$.'
intro: 'Dane: $\alpha = 30^\circ$, $g = 9{,}81\ \text{m/s}^2$, stałe opóźnienie pociągu $a_0$.'
idea: 'Z równowagi zawieszki w układzie nieinercjalnym pociągu (oś $OX$ w przód, oś $OY$ w górę) wyznaczamy $a_0 = g\tan\alpha$ oraz z równania pionowego stosunek $\frac{F_{\text{n}}}{mg} = \frac{1}{\cos\alpha}$.'
parts:
  - label: 'a) wartość opóźnienia pociągu $a_0$'
    task: 'a_0 = g\tan\alpha'
    steps:
      - text: 'Podczas hamowania wektor $\vec{a}_0$ wskazuje do tyłu, więc siła bezwładności o wartości $F_b = m a_0$ wskazuje do przodu i równoważy przednią składową naciągu $F_{\text{n}}\sin\alpha$, a w pionie $F_{\text{n}}\cos\alpha$ równoważy ciężar $mg$:'
        eq: '\begin{cases} F_{\text{n}}\sin\alpha = m a_0 \\ F_{\text{n}}\cos\alpha = mg \end{cases}'
        op: 'Dzielimy pierwsze równanie stronami przez drugie'
        why: 'Ponieważ $F_{\text{n}} > 0$ i $\cos\alpha > 0$, w ilorazie skracają się jednocześnie naciąg $F_{\text{n}}$ oraz masa $m$, a po lewej stronie dostajemy $\frac{\sin\alpha}{\cos\alpha} = \tan\alpha$.'
      - eq: '\tan\alpha = \frac{a_0}{g} \implies a_0 = g\tan\alpha'
        op: 'Podstawiamy $g = 9{,}81\ \text{m/s}^2$ oraz $\tan 30^\circ = \frac{\sqrt{3}}{3} \approx 0{,}57735$'
        why: 'Tangens kąta jest bezwymiarowy, więc otrzymamy przyspieszenie w $\text{m/s}^2$.'
      - eq: '\begin{gathered} a_0 = 9{,}81\ \text{m/s}^2 \cdot \frac{\sqrt{3}}{3} \\ a_0 \approx 9{,}81\ \text{m/s}^2 \cdot 0{,}57735 \\ a_0 \approx 5{,}664\ \text{m/s}^2 \end{gathered}'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących'
    final: 'a_0 \approx 5{,}66\ \text{m/s}^2'
  - label: 'b) stosunek siły naciągu sznurka do ciężaru $\frac{F_{\text{n}}}{mg}$'
    task: '\frac{F_{\text{n}}}{mg} = \frac{1}{\cos\alpha}'
    steps:
      - eq: 'F_{\text{n}}\cos\alpha = mg'
        op: 'Dzielimy obie strony przez $mg\cos\alpha$'
        why: 'Z drugiego równania równowagi natychmiast otrzymujemy szukany stosunek bez znajomości masy zawieszki.'
      - eq: '\frac{F_{\text{n}}}{mg} = \frac{1}{\cos\alpha}'
        op: 'Podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$'
        why: 'Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $\sqrt{3}$.'
      - eq: '\begin{gathered} \frac{F_{\text{n}}}{mg} = \frac{1}{\frac{\sqrt{3}}{2}} = \frac{2}{\sqrt{3}} \\ \frac{F_{\text{n}}}{mg} = \frac{2\sqrt{3}}{3} \approx 1{,}155 \end{gathered}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
    final: '\frac{F_{\text{n}}}{mg} = \frac{2\sqrt{3}}{3} \approx 1{,}15'
result: 'Pociąg hamuje z opóźnieniem ok. $5{,}66\ \text{m/s}^2$, a siła naciągu sznurka stanowi ok. $1{,}15$ ciężaru zawieszki (jest więc o ok. $15{,}5\%$ większa niż w spoczynku).'
```

```reveal
title: 'Zadanie 2: Skrzynia na podłodze przyspieszającej ciężarówki'
prompt: 'Na płaskiej poziomej podłodze skrzyni ładunkowej ciężarówki stoi nieprzymocowana skrzynia o masie $m = 50\ \text{kg}$. Współczynnik tarcia statycznego między skrzynią a podłogą wynosi $\mu_s = 0{,}40$, a kinetycznego $\mu_k = 0{,}30$. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Jakie maksymalne przyspieszenie $a_{0,\max}$ może mieć ciężarówka na prostej drodze, aby skrzynia nie przesunęła się względem podłogi? b) Jakie przyspieszenie $a_{\text{wzgl}}$ względem podłogi ciężarówki uzyska skrzynia, jeśli ciężarówka przyspieszy z $a_0 = 5{,}0\ \text{m/s}^2$?'
hint: 'W układzie nieinercjalnym ciężarówki siła bezwładności $F_b = ma_0$ ciągnie skrzynię do tyłu, a tarcie podłogi trzyma ją do przodu! W podpunkcie b) skrzynia zaczyna się ślizgać do tyłu, więc działa już tarcie kinetyczne $T_k = \mu_k mg$.'
intro: 'Dane: $m = 50\ \text{kg}$, $\mu_s = 0{,}40$, $\mu_k = 0{,}30$, $g = 10\ \text{m/s}^2$, $a_0 = 5{,}0\ \text{m/s}^2$ w podpunkcie b).'
idea: 'Pracujemy w układzie nieinercjalnym ciężarówki: w spoczynku siła bezwładności nie może przekroczyć $T_{s,\max} = \mu_s mg$, a w poślizgu nadwyżka $F_b - T_k$ nadaje skrzyni przyspieszenie względne w tył.'
parts:
  - label: 'a) maksymalne przyspieszenie bez poślizgu $a_{0,\max}$'
    task: 'a_{0,\max} = \mu_s g'
    steps:
      - eq: 'F_b \le T_{s,\max}'
        op: 'Podstawiamy $F_b = m a_0$ oraz $T_{s,\max} = \mu_s N = \mu_s mg$'
        why: 'Na poziomej podłodze reakcja normalna wynosi $N = mg$. Dopóki $F_b$ nie przekracza progu tarcia statycznego, skrzynia nie rusza się względem podłogi.'
      - eq: 'm a_0 \le \mu_s m g'
        note: 'Sprawdzenie z ulicy (układ inercjalny): to tarcie statyczne rozpędza skrzynię do przodu razem z ciężarówką, więc $m a_0 = T_s \le \mu_s mg$.'
        op: 'Dzielimy obie strony przez dodatnią masę $m$'
        why: 'Ponieważ $m > 0$, znak nierówności pozostaje bez zmian, a próg poślizgu okazuje się niezależny od masy skrzyni.'
      - eq: 'a_0 \le \mu_s g \implies a_{0,\max} = \mu_s g'
        op: 'Podstawiamy $\mu_s = 0{,}40$ i $g = 10\ \text{m/s}^2$'
      - eq: 'a_{0,\max} = 0{,}40 \cdot 10\ \text{m/s}^2'
        op: 'Wykonujemy mnożenie'
    final: 'a_{0,\max} = 4{,}0\ \text{m/s}^2'
  - label: 'b) przyspieszenie względne skrzyni dla $a_0 = 5{,}0\ \text{m/s}^2$'
    task: 'a_{\text{wzgl}} = a_0 - \mu_k g'
    steps:
      - text: 'Ponieważ $5{,}0\ \text{m/s}^2 > 4{,}0\ \text{m/s}^2$, skrzynia zrywa przyczepność i ślizga się do tyłu – oś $OX$ kierujemy więc do tyłu (zgodnie z $\vec{F}_b$), a tarcie kinetyczne działa do przodu:'
        eq: 'm a_{\text{wzgl}} = F_b - T_k'
        op: 'Podstawiamy $F_b = m a_0$ oraz $T_k = \mu_k N = \mu_k mg$'
        why: 'Na poziomej podłodze reakcja normalna wynosi $N = mg$, skąd $T_k = \mu_k mg$.'
      - eq: 'm a_{\text{wzgl}} = m a_0 - \mu_k m g'
        op: 'Dzielimy obie strony przez masę $m$'
        why: 'Masa $m$ skraca się w każdym wyrazie – przyspieszenie względne nie zależy od tego, jak ciężka jest skrzynia.'
      - eq: 'a_{\text{wzgl}} = a_0 - \mu_k g'
        note: 'Sprawdzenie z ulicy (układ inercjalny): skrzynia przyspiesza do przodu z $a_{\text{ulica}} = \frac{T_k}{m} = \mu_k g = 3{,}0\ \text{m/s}^2$, a ciężarówka z $5{,}0\ \text{m/s}^2$, więc skrzynia zostaje w tyle z przyspieszeniem $5{,}0 - 3{,}0 = 2{,}0\ \text{m/s}^2$.'
        op: 'Podstawiamy $a_0 = 5{,}0\ \text{m/s}^2$, $\mu_k = 0{,}30$ i $g = 10\ \text{m/s}^2$'
      - eq: '\begin{gathered} a_{\text{wzgl}} = 5{,}0\ \text{m/s}^2 - 0{,}30 \cdot 10\ \text{m/s}^2 \\ a_{\text{wzgl}} = 5{,}0\ \text{m/s}^2 - 3{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Wykonujemy odejmowanie'
    final: '\begin{gathered} a_{\text{wzgl}} = 2{,}0\ \text{m/s}^2 \\ (\text{w tył względem podłogi}) \end{gathered}'
result: 'Ciężarówka może przyspieszać maksymalnie z $4{,}0\ \text{m/s}^2$ bez przesunięcia ładunku. Przy przyspieszeniu $5{,}0\ \text{m/s}^2$ skrzynia zsuwa się ku tylnej burcie z przyspieszeniem względnym $2{,}0\ \text{m/s}^2$.'
```

```reveal
title: 'Zadanie 3: Klocek w spoczynku na gładkim przyspieszanym klinie'
prompt: 'Na idealnie gładkiej (bez tarcia) pochyłej ścianie klina o kącie nachylenia $\alpha = 45^\circ$ położono klocek o masie $m$. W którą stronę i z jakim poziomym przyspieszeniem $a_0$ należy poruszać klin po poziomym podłożu, aby klocek nie zsuwał się ani nie wsuwał względem klina? Przyjmujemy $g = 9{,}81\ \text{m/s}^2$.'
hint: 'W układzie nieinercjalnym klina pozioma siła bezwładności $\vec{F}_b = -m\vec{a}_0$ musi mieć składową skierowaną w górę pochyłości, aby zrównoważyć składową zsuwającą ciężaru $mg\sin\alpha$. Zatem klin musi przyspieszać w stronę, w którą opada pochyła ściana klina.'
intro: 'Dane: klin bez tarcia ($\mu = 0$), $\alpha = 45^\circ$, $g = 9{,}81\ \text{m/s}^2$, warunek spoczynku klocka względem klina ($\vec{a}_{\text{wzgl}} = \vec{0}$).'
idea: 'W układzie nieinercjalnym klina wybieramy oś $OX$ wzdłuż pochyłej ściany. Pozioma siła bezwładności $F_b = ma_0$ daje składową $ma_0\cos\alpha$ w górę równi, która musi dokładnie zrównoważyć składową zsuwającą ciężaru $mg\sin\alpha$.'
steps:
  - text: 'Klin przyspiesza poziomo w stronę, w którą opada jego pochyła ściana (np. w prawo), więc siła bezwładności działa poziomo w lewo („w głąb i w górę” klina). Jej rzut na oś równoległą do pochyłości wynosi $F_b\cos\alpha$ w górę równi (a w kierunku prostopadłym dodatkowo dociska klocek do klina, więc $N = mg\cos\alpha + F_b\sin\alpha > 0$):'
    eq: 'mg\sin\alpha - F_b\cos\alpha = 0'
    op: 'Podstawiamy wartość siły bezwładności $F_b = m a_0$'
    why: 'Wyrażamy siłę bezwładności przez masę klocka $m$ i przyspieszenie klina $a_0$, aby zobaczyć, jak masa skraca się w równaniu.'
  - eq: 'mg\sin\alpha - m a_0\cos\alpha = 0'
    op: 'Przenosimy drugi wyraz na prawą stronę i dzielimy przez $m\cos\alpha$'
    why: 'Ponieważ $\alpha = 45^\circ$ jest kątem ostrym ($\cos\alpha > 0$) i $m > 0$, masa skraca się całkowicie.'
  - eq: 'a_0 = g\,\frac{\sin\alpha}{\cos\alpha} = g\tan\alpha'
    note: 'Kontrola w układzie inercjalnym (z podłogi): na klocek działają tylko $\vec{Q}$ i reakcja $\vec{N}$ odchylona od pionu o $\alpha$, skąd $N\cos\alpha = mg$ i $N\sin\alpha = m a_0$, więc $\tan\alpha = \frac{a_0}{g} \implies a_0 = g\tan\alpha$ – wynik jest identyczny!'
    op: 'Podstawiamy $g = 9{,}81\ \text{m/s}^2$ oraz $\tan 45^\circ = 1$'
  - eq: 'a_0 = 9{,}81\ \text{m/s}^2 \cdot 1'
    op: 'Zapisujemy wynik końcowy'
final: 'a_0 = 9{,}81\ \text{m/s}^2'
result: 'Klin musi przyspieszać poziomo z przyspieszeniem $9{,}81\ \text{m/s}^2$ w stronę, w którą opada jego pochyła ściana (czyli w prawo, jeśli pochyłość opada w prawo).'
```

## Sprawdź się

```quiz
title: 'Quiz: Układy inercjalne, nieinercjalne i siła bezwładności'
questions:
  - question: 'Pociąg jedzie bez wstrząsów po idealnie prostym, poziomym torze ze stałą prędkością $180\ \text{km/h}$. Pasażer siedzący w zamkniętym przedziale podrzuca monetę pionowo do góry. Gdzie upadnie moneta względem ręki pasażera (zaniedbujemy opór powietrza)?'
    options:
      - text: 'Znacznie za ręką pasażera, ponieważ pociąg w tym czasie przejedzie kilkanaście metrów do przodu.'
        feedback: 'W chwili podrzucenia moneta miała już prędkość poziomą $180\ \text{km/h}$ równą prędkości pociągu – podczas lotu nie działa na nią żadna pozioma siła, więc leci naprzód razem z pasażerem!'
      - text: 'Przed ręką pasażera, ponieważ pcha ją siła bezwładności.'
        feedback: 'Pociąg jedzie ze stałą prędkością ($\vec{a}_0 = \vec{0}$), więc jest układem inercjalnym – siła bezwładności wynosi zero.'
      - text: 'Tylko wtedy do ręki, gdy pociąg jedzie wolniej niż $50\ \text{km/h}$.'
        feedback: 'Zasada względności Galileusza obowiązuje dla każdej stałej prędkości ruchu prostoliniowego.'
      - text: 'Dokładnie z powrotem do ręki pasażera, tak samo jak w stojącym pociągu.'
        correct: true
    explanation: 'Pociąg jadący ruchem jednostajnym prostoliniowym jest układem inercjalnym. Zgodnie z zasadą względności Galileusza żadne doświadczenie mechaniczne (w tym podrzucenie monety) nie odróżni stałej prędkości od spoczynku.'
  - question: 'Które z poniższych stwierdzeń na temat siły bezwładności $\vec{F}_b = -m\vec{a}_0$ jest **prawdziwe**?'
    options:
      - text: 'Siła bezwładności działa na ciało zarówno w układzie inercjalnym, jak i w nieinercjalnym.'
        feedback: 'W układzie inercjalnym siły bezwładności w ogóle się nie wprowadza – opis opiera się wyłącznie na siłach rzeczywistych.'
      - text: 'Siła bezwładności ma zwrot przeciwny do wektora przyspieszenia układu nieinercjalnego i nie posiada pary akcji–reakcji z III zasady dynamiki.'
        correct: true
      - text: 'Siła bezwładności ma zawsze zwrot przeciwny do wektora prędkości pojazdu.'
        feedback: 'Gdy autobus hamuje, jedzie nadal do przodu, ale przyspieszenie jest do tyłu, więc siła bezwładności działa DO PRZODU – zgodnie z prędkością!'
      - text: 'Siłą reakcji do siły bezwładności działającej na pasażera jest nacisk pleców pasażera na fotel.'
        feedback: 'Nacisk pleców na fotel tworzy parę z III zasady Newtona z siłą reakcji fotela na plecy. Sama siła bezwładności nie pochodzi od żadnego ciała i nie ma siły reakcji.'
    explanation: 'Siła bezwładności $\vec{F}_b = -m\vec{a}_0$ pojawia się wyłącznie w opisie w układzie nieinercjalnym, ma zwrot przeciwny do przyspieszenia układu $\vec{a}_0$ i nie ma ciała będącego jej źródłem, przez co nie ma pary z III zasady Newtona.'
  - question: 'Winda zjeżdża w dół z wysokiego piętra i zaczyna hamować przed parterem z opóźnieniem o wartości $a_0 = 2{,}0\ \text{m/s}^2$. Jak zachowuje się w tym czasie wskazanie wagi łazienkowej pod stopami pasażera o masie $m$?'
    options:
      - text: 'Spada poniżej $mg$ (niedociążenie), ponieważ winda porusza się w dół.'
        feedback: 'O znaku decyduje zwrot przyspieszenia, a nie zwrot prędkości! Hamowanie podczas jazdy w dół oznacza przyspieszenie skierowane w górę.'
      - text: 'Pozostaje dokładnie równe $mg$, ponieważ winda zwalnia, a nie przyspiesza.'
        feedback: 'Hamowanie to ruch z niezerowym przyspieszeniem skierowanym przeciwnie do prędkości, więc winda jest układem nieinercjalnym.'
      - text: 'Rośnie powyżej $mg$ do wartości $m(g + a_0)$ (przeciążenie), ponieważ przyspieszenie windy skierowane jest w górę.'
        correct: true
      - text: 'Spada do zera (stan nieważkości).'
        feedback: 'Stan nieważkości wymagałby swobodnego spadku w dół z przyspieszeniem $a_0 = g$ skierowanym w dół.'
    explanation: 'Skoro winda jedzie w dół i hamuje, wektor jej przyspieszenia $\vec{a}_0$ jest skierowany pionowo w górę. W układzie windy siła bezwładności działa więc w dół i dodaje się do ciężaru: $N = m(g + a_0) > mg$ (przeciążenie).'
  - question: 'Wahadło zawieszone pod sufitem przyspieszającego po prostej drodze wagonu odchyliło się do tyłu o stały kąt $45^\circ$ względem pionu. Przyjmując $g = 10\ \text{m/s}^2$, oblicz wartość przyspieszenia wagonu $a_0$.'
    options:
      - text: '$10\ \text{m/s}^2$'
        correct: true
      - text: '$5{,}0\ \text{m/s}^2$'
        feedback: 'Z równań równowagi mamy $\tan\alpha = \frac{a_0}{g}$, a $\tan 45^\circ = 1$, nie $0{,}5$.'
      - text: '$7{,}1\ \text{m/s}^2$'
        feedback: '$0{,}71$ to $\sin 45^\circ$ oraz $\cos 45^\circ$, podczas gdy przyspieszenie wyznaczamy z tangensa: $a_0 = g\tan 45^\circ$.'
      - text: 'Nie da się obliczyć bez znajomości masy kulki wahadła.'
        feedback: 'Masa kulki skraca się po podzieleniu równania poziomego przez pionowe: $\tan\alpha = \frac{ma_0}{mg} = \frac{a_0}{g}$.'
    explanation: 'Z obu metod (inercjalnej i nieinercjalnej) wynika wzór $\tan\alpha = \frac{a_0}{g}$. Dla $\alpha = 45^\circ$ mamy $\tan 45^\circ = 1$, zatem $a_0 = 10\ \text{m/s}^2 \cdot 1 = 10\ \text{m/s}^2$.'
  - question: 'W zamkniętym samochodzie ruszającym dynamicznie do przodu ze stałym przyspieszeniem $\vec{a}_0$ wiszący pod sufitem ciężarek odchyla się do tyłu. Jak w tym czasie zachowuje się balon wypełniony helem przywiązany do podłogi?'
    options:
      - text: 'Odchyla się do tyłu pod tym samym kątem co ciężarek, bo siła bezwładności działa na wszystko tak samo.'
        feedback: 'Na balon działa nie tylko jego niewielka siła bezwładności, lecz także siła wyporu powietrza, które jako znacznie gęstsze jest silniej spychane do tyłu kabiny.'
      - text: 'Odchyla się do tyłu, ale pod mniejszym kątem niż ciężarek.'
        feedback: 'Gdyby wokół balonu była próżnia, sam balon odchyliłby się do tyłu tak jak ciężarek! Ponieważ jednak otaczające powietrze jest znacznie gęstsze od helu, jego siła bezwładności wywołuje wzrost ciśnienia z tyłu kabiny i siła wyporu wypycha balon **do przodu**.'
      - text: 'Pozostaje ściśle pionowy, bo gazy nie podlegają bezwładności.'
        feedback: 'Każda materia posiadająca masę (w tym powietrze i hel) podlega bezwładności.'
      - text: 'Pochyla się do przodu (zgodnie z kierunkiem przyspieszenia samochodu), ponieważ gęstsze powietrze jest spychane siłą bezwładności do tyłu i wypycha lżejszy balon naprzód.'
        correct: true
    explanation: 'W układzie przyspieszającego samochodu efektywne pole „grawitacyjno-bezwładnościowe” $\vec{g}_{\text{ef}} = \vec{g} - \vec{a}_0$ jest pochylone w dół i do tyłu. Ciężarek ustawia się wzdłuż tego pola (do tyłu), a wypierany przez gęstsze powietrze balon helowy ustawia się przeciwnie do niego – w górę i do przodu!'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Układ inercjalny** to układ, w którym obowiązuje I zasada Newtona; zgodnie z **zasadą względności Galileusza** żadne doświadczenie mechaniczne nie odróżni w nim spoczynku od ruchu jednostajnego prostoliniowego.
  - W **układzie nieinercjalnym** poruszającym się ruchem postępowym z przyspieszeniem $\vec{a}_0$ dopisujemy pozorną **siłę bezwładności** $\vec{F}_b = -m\vec{a}_0$ (przeciwną do $\vec{a}_0$, nieposiadającą ciała źródłowego ani pary z III zasady Newtona).
  - **Opis inercjalny i nieinercjalny zawsze dają identyczne wyniki liczbowe** – np. dla wahadła w przyspieszającym pojeździe oba prowadzą do $\tan\alpha = \frac{a_0}{g}$ oraz $F_{\text{n}} = m\sqrt{g^2 + a_0^2}$. Nigdy nie mieszaj obu układów w jednym równaniu!
  - W windzie wskazanie wagi wynosi $N = m(g + a_0)$ przy przyspieszeniu skierowanym w górę (ruszanie w górę lub hamowanie w dół – przeciążenie) oraz $N = m(g - a_0)$ przy przyspieszeniu skierowanym w dół (ruszanie w dół lub hamowanie w górę: dla $a_0 < g$ niedociążenie, dla $a_0 = g$ stan nieważkości).
```
