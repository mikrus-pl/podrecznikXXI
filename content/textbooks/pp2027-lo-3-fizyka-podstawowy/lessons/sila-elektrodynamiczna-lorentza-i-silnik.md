---
title: "Siła elektrodynamiczna, siła Lorentza i zasada działania silnika elektrycznego"
requirements: ["X.8", "X.9"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest siła Lorentza, kiedy wynosi zero i dlaczego nie przyspiesza cząstki co do wartości prędkości, lecz zakrzywia jej tor po okręgu lub helisie,
  - wyznaczysz kierunek i zwrot siły Lorentza oraz siły elektrodynamicznej za pomocą reguły lewej dłoni,
  - wytłumaczysz związek między siłą Lorentza a siłą elektrodynamiczną oraz obliczysz ich wartości dla ruchu prostopadłego do linii pola B,
  - opiszesz budowę silnika prądu stałego (stojan, wirnik, szczotki, komutator) i uzasadnisz, dlaczego bez komutatora silnik nie może się kręcić w sposób ciągły.
keywords: [siła Lorentza, siła elektrodynamiczna, reguła lewej dłoni, zorza polarna, głośnik, silnik prądu stałego, komutator, stojan i wirnik]
---

## Co łączy blender w kuchni, hulajnogę elektryczną i zorzę polarną?

Rano włączasz blender do koktajlu, do szkoły jedziesz hulajnogą elektryczną, w słuchawkach gra ulubiona muzyka, a tysiące kilometrów na północ nad kołem podbiegunowym po nocnym niebie tańczą zielone kurtyny **zorzy polarnej**.

Na pierwszy rzut oka te zjawiska nie mają ze sobą nic wspólnego. A jednak napędza je dokładnie ten sam mechanizm fizyczny: **pole magnetyczne działa siłą na każdy poruszający się ładunek elektryczny**. Gdy ten ładunek leci samotnie w kosmosie – mówimy o **sile Lorentza**. Gdy miliardy takich ładunków płyną razem przez miedziany drut – ich wspólny nacisk nazywamy **siłą elektrodynamiczną**.

## Głębokie „dlaczego?”: skoro prąd pcha magnes, to magnes musi pchać prąd!

W poprzedniej lekcji opisaliśmy słynny eksperyment Oersteda: przewód z prądem wytwarza pole magnetyczne i obraca igłę kompasu. A teraz przywołaj **III zasadę dynamiki Newtona** (akcja = reakcja): jeśli prąd działa siłą na magnes, to **zewnętrzny magnes musi działać taką samą co do wartości, przeciwnie skierowaną siłą na prąd – i na każdy poruszający się ładunek!**

Zacznijmy od najmniejszej cegiełki: pojedynczej cząstki naładowanej (np. protonu lub elektronu) wpadającej w pole magnetyczne.

## Siła Lorentza – dlaczego pole magnetyczne tylko zakrzywia tor?

Wyobraź sobie cząstkę o ładunku $q$, która wlatuje z prędkością $\vec{v}$ w pole magnetyczne o indukcji $\vec{B}$. Pole działa na nią **siłą Lorentza** (ang. *Lorentz force*).

```callout
kind: definicja
title: 'Siła Lorentza (Lorentz force)'
text: '**Siła Lorentza** $\vec{F}_L$ to siła magnetyczna działająca na pojedynczą cząstkę o ładunku $q$ poruszającą się z prędkością $\vec{v}$ w polu magnetycznym $\vec{B}$. Gdy prędkość jest prostopadła do linii pola ($\vec{v} \perp \vec{B}$), jej wartość wynosi $F_L = \lvert q \rvert \cdot v \cdot B$.'
```

Zwróć uwagę na trzy niezwykle ważne sytuacje, w których **siła Lorentza wynosi dokładnie ZERO** ($F_L = 0$):
1. Cząstka jest **elektrycznie obojętna** ($q = 0$, np. neutron) – pole magnetyczne jej nie „widzi”.
2. Cząstka **spoczywa** ($v = 0$) – nieruchomy ładunek w polu magnetycznym nie doznaje żadnej siły magnetycznej!
3. Cząstka leci **równolegle** (lub antyrównolegle) do linii pola $\vec{B}$ – wtedy kąt między $\vec{v}$ a $\vec{B}$ wynosi $0^\circ$ lub $180^\circ$ (we wzorze ogólnym występuje czynnik $\sin\alpha$, a $\sin 0^\circ = 0$ oraz $\sin 180^\circ = 0$).

A teraz **najbardziej zadziwiająca własność siły Lorentza**: jest ona ZAWSZE **prostopadła jednocześnie do prędkości $\vec{v}$ oraz do wektora pola $\vec{B}$**!

Pomyśl, co to oznacza dla ruchu cząstki:
- Skoro siła $\vec{F}_L$ działa zawsze pod kątem $90^\circ$ do kierunku ruchu, to **nie wykonuje żadnej pracy** ($W = F \cdot s \cdot \cos 90^\circ$, a ponieważ $\cos 90^\circ = 0$, praca wynosi $W = 0$)!
- Skoro nie wykonuje pracy, to **nie zmienia energii kinetycznej cząstki – nie przyspiesza jej ani nie hamuje co do wartości prędkości**!
- Zamiast tego działa dokładnie jak **siła dośrodkowa** (ang. *centripetal force*): stale skręca kierunek lotu cząstki, zmuszając ją do ruchu po **okręgu** (gdy wleciała prostopadle do $\vec{B}$) albo po **linii śrubowej / helisie** (gdy wleciała ukośnie)!

```callout
kind: ciekawostka
title: 'Zorze polarne, pasy Van Allena i Wielki Zderzacz Hadronów (LHC)'
text: 'Słońce nieustannie wysyła w kosmos strumień szybkich protonów i elektronów – tzw. **wiatr słoneczny**. Gdy cząstki te docierają do Ziemi, siła Lorentza chwyta je w magnetyczną pułapkę (pasy radiacyjne Van Allena) i zmusza do lotu po spiralach wzdłuż linii pola magnetycznego w stronę obu biegunów. Tam cząstki wpadają w górne warstwy atmosfery, zderzają się z atomami tlenu i azotu i pobudzają je do świecenia – na niebie rozkwita **zorza polarna**! Z tego samego zakrzywiania toru korzystają fizycy w akceleratorze **LHC w CERN**: pole elektryczne rozpędza protony, a potężne pole magnetyczne dzięki sile Lorentza utrzymuje je na kołowym tunelu o obwodzie $27\text{ km}$.'
```

## Siła elektrodynamiczna – miliardy elektronów pchają cały przewód

A co się dzieje, gdy w polu magnetycznym umieścimy miedziany drut, przez który płynie prąd elektryczny $I$?

Wewnątrz drutu płyną miliardy elektronów. Na każdy z nich działa maleńka siła Lorentza skierowana w bok – prostopadle do drutu i do pola $\vec{B}$. Elektrony nie mogą jednak wyskoczyć z metalu w powietrze: napierają na sieć krystaliczną atomów miedzi i **pociągają w bok cały przewód**!

Ta zbiorowa siła, będąca sumą sił Lorentza działających na wszystkie poruszające się nośniki ładunku w przewodniku, to **siła elektrodynamiczna** (zwana też siłą Laplace'a, ang. *electrodynamic / Laplace force*). Gdy prosty przewód o długości $l$ umieszczony w jednorodnym polu $\vec{B}$ jest **prostopadły** do linii pola:

$$
F = B \cdot I \cdot l
$$

Podobnie jak w przypadku siły Lorentza, jeśli przewód leży **równolegle** do linii pola magnetycznego, siła elektrodynamiczna wynosi **zero** ($F = 0$).

Sprawdźmy polsko-angielski zestaw symboli dla obu sił:

| wielkość po polsku | po angielsku (źródło symbolu) | symbol | jednostka SI |
|---|---|---|---|
| siła Lorentza / elektrodynamiczna | *Lorentz / electrodynamic force* (*Force*) | $\vec{F}_L, \vec{F}$ | niuton ($\text{N}$) |
| indukcja magnetyczna | *magnetic field / flux density* (oznaczenie Maxwella) | $\vec{B}$ | tesla ($\text{T}$) |
| natężenie prądu | *electric current* (fr. *intensité*) | $I$ | amper ($\text{A}$) |
| długość przewodu w polu | *length* (*Length*) | $l$ | metr ($\text{m}$) |
| prędkość cząstki | *velocity* (*Velocity*) | $\vec{v}$ | $\text{m/s}$ |
| ładunek cząstki | *electric charge* (*quantity*) | $q$ | kulomb ($\text{C}$) |

## Reguła lewej dłoni – jak bezbłędnie wyznaczyć zwrot siły?

Żeby nie pomylić kierunku siły, używamy **reguły lewej dłoni** (pamiętaj o czytelnym podziale: **prawa** dłoń służy do szukania pola $\vec{B}$ wokół prądu, a **lewa** dłoń do szukania **siły $\vec{F}$** działającej na prąd lub ładunek w obcym polu; w podręcznikach anglojęzycznych ten sam wynik daje równoważna reguła trzech palców lewej ręki – *Fleming's left-hand rule*).

```callout
kind: definicja
title: 'Reguła lewej dłoni (Left-hand rule)'
text: |
  Ustaw otwartą **LEWĄ** dłoń z kciukiem odchylonym pod kątem $90^\circ$ od pozostałych czterech wyprostowanych palców:
  1. **Wewnętrzną stroną dłoni** „łap” linie pola magnetycznego $\vec{B}$ (linie $\vec{B}$ mają się wbijać prostopadle w Twoje wnętrze dłoni).
  2. **Cztery wyprostowane palce** skieruj w stronę **umownego prądu $I$ ($+ \to -$)** – albo w stronę prędkości $\vec{v}$ dla cząstki **dodatniej** ($+$). Uwaga: dla cząstki **ujemnej** (np. elektronu) skieruj cztery palce **PRZECIWNIE** do jej prędkości $\vec{v}$!
  3. Wówczas odchylony **kciuk** wskaże zwrot siły elektrodynamicznej $\vec{F}$ (lub siły Lorentza $\vec{F}_L$)!
```

```text
Sprawdź swoją LEWĄ dłonią dwa klasyczne przykłady:

1) Proton (+) leci w PRAWO,            2) Elektron (-) leci w PRAWO,
   pole B wchodzi w ekran (x):            pole B wchodzi w ekran (x):
   (wnętrze dłoni do twarzy, łapie x)     (wnętrze dłoni do twarzy, łapie x)
   4 palce w PRAWO -> kciuk w GÓRĘ!       4 palce w LEWO (bo minus!) -> kciuk w DÓŁ!

             ^ F_L (w górę)                          (x)  B  (x)
             |                                   e- ------> v
        p+ ------> v                                 |
        (x)  B  (x)                                  v F_L (w dół)
```

### Zastosowanie 1: jak drgająca cewka tworzy muzykę w głośniku?

Wewnątrz każdego **głośnika** (ang. *loudspeaker*) kryje się pierścieniowy magnes trwały oraz lekka cewka z cienkiego drutu przyklejona na stałe do papierowej lub plastikowej membrany. Gdy ze wzmacniacza płynie do cewki zmienny prąd odpowiadający dźwiękowi muzyki, pole magnesu działa na cewkę **siłą elektrodynamiczną** raz w przód, raz w tył (zależnie od chwilowego kierunku i natężenia prądu). Cewka wprawia membranę w szybkie drgania – dziesiątki lub tysiące razy na sekundę – a drgająca membrana wypycha powietrze i wytwarza falę dźwiękową, która dociera do Twoich uszu!

## Zastosowanie 2: budowa i zasada działania silnika elektrycznego prądu stałego

**Silnik elektryczny prądu stałego** (ang. *DC electric motor*) to urządzenie, które zamienia **energię elektryczną w energię mechaniczną ruchu obrotowego**. To właśnie on kręci kołami hulajnogi, wiertłem wkrętarki, śmigłami drona i wentylatorem w komputerze.

Zanim nazwiemy jego części, obejrzyj model: obróć go, przejdź kroki i sprawdź, co się dzieje z ramką bez komutatora.

```scene
model: fizyka/silnik-dc-i-komutator
title: 'Silnik prądu stałego: ramka, para sił i komutator'
caption: 'Fioletowe strzałki to pole $\vec{B}$ (od N do S), zielone – umowny kierunek prądu $I$, pomarańczowe – siły elektrodynamiczne $\vec{F}$. Bok A ramki ma jasną opaskę. Model ma jedną ramkę, a tarcie w łożyskach jest umowne.'
height: 480
controls:
  - { id: komutator, label: 'Komutator (przecięty pierścień)', type: toggle, value: true }
  - { id: graj, label: Ruch ramki, type: toggle, value: false }
  - { id: prad, label: Natężenie prądu, type: slider, min: 0, max: 5, step: 0.5, value: 5, unit: A }
  - { id: kat, label: Położenie startowe ramki, type: slider, min: 0, max: 180, step: 5, value: 0, unit: '°' }
  - { id: wektory, label: 'Strzałki B, I, F', type: toggle, value: true }
steps:
  - title: Pole między biegunami
    text: 'Między biegunami magnesu pole $\vec{B}$ biegnie poziomo od **N** do **S**. Ramka z drutu leży poziomo i może się obracać wokół osi skierowanej ku Tobie. Prąd jest wyłączony – na ramkę nie działa żadna siła magnetyczna.'
    state: { komutator: false, graj: false, prad: 0, kat: 0, wektory: true }
  - title: 'Włączamy prąd: para sił'
    text: 'W boku A (z lewej) prąd płynie ku Tobie, w prawym boku – w głąb. Ustaw lewą dłoń: linie $\vec{B}$ wbijają się w jej wnętrze, cztery palce wzdłuż prądu. Kciuk pokazuje siłę **w górę** na lewy bok i **w dół** na prawy. Każda ma wartość $F = B I l = 0{,}4\text{ T} \cdot 5\text{ A} \cdot 0{,}2\text{ m} = 0{,}4\text{ N}$. Taka para sił obraca ramkę.'
    state: { komutator: false, graj: false, prad: 5, kat: 0, wektory: true }
  - title: 'Ramka pionowo: siły są, obrotu nie ma'
    text: 'Po ćwierć obrotu boki nadal są prostopadłe do $\vec{B}$, więc siły mają tę samą wartość i ten sam kierunek: w górę i w dół. Teraz jednak leżą na jednej prostej przechodzącej przez oś – ich ramię jest równe zeru. Nie kręcą ramką, tylko ją rozciągają. Odczyt nad modelem pokazuje moment pary sił: $0\%$.'
    state: { komutator: false, graj: false, prad: 5, kat: 90, wektory: true }
  - title: Bez komutatora ramka staje
    text: 'Tu końce ramki są połączone ze źródłem na stałe, przez dwa pełne pierścienie. W boku A prąd zawsze płynie ku Tobie, więc siła zawsze pcha go w górę. Dopóki bok A jest z lewej, to napędza obrót. Gdy z rozpędu minie pion i znajdzie się z prawej, ta sama siła w górę **zawraca** ramkę. Ramka waha się wokół pionu i staje.'
    state: { komutator: false, graj: true, prad: 5, kat: 0, wektory: true }
  - title: Przecięty pierścień
    text: 'Zamieniamy dwa pierścienie na jeden, przecięty na dwie odizolowane połówki. Każda połówka jest połączona z jednym bokiem ramki i obraca się razem z nią, a szczotki stoją w miejscu. Gdy ramka mija pion, pod szczotkami przesuwają się przerwy i połówki zamieniają się szczotkami.'
    focus: komutator
    state: { komutator: true, graj: false, prad: 5, kat: 0, wektory: true }
  - title: Z komutatorem kręci się dalej
    text: 'Patrz na zielone strzałki prądu: przy każdym przejściu przez pion odwracają się. Dzięki temu w boku, który jest akurat z lewej, prąd zawsze płynie ku Tobie i siła zawsze pcha go w górę. W samym pionie moment jest równy zeru – ramkę przenosi przez to położenie jej bezwładność.'
    state: { komutator: true, graj: true, prad: 5, kat: 0, wektory: true }
  - title: Twoja kolej
    text: 'Zmniejsz natężenie prądu i porównaj siłę $F = B I l$ oraz tempo obrotu. Potem zatrzymaj ruch, ustaw ramkę pionowo ($90^\circ$) i włącz ruch jeszcze raz. Czy silnik z jedną ramką ruszy z tego położenia? Dlatego prawdziwe silniki mają wiele cewek ustawionych pod różnymi kątami.'
    state: { komutator: true, graj: true, prad: 2.5, kat: 0, wektory: true }
parts:
  - id: stojan
    name: Stojan
    text: 'Nieruchomy magnes. Jego bieguny **N** i **S** wytwarzają między sobą stałe pole $\vec{B}$.'
  - id: pole-b
    name: 'Pole magnetyczne B'
    text: 'Linie pola biegną od bieguna N do bieguna S. Długie boki ramki są do nich prostopadłe w każdym położeniu.'
  - id: wirnik
    name: 'Wirnik (ramka)'
    text: 'Obracająca się ramka z prądem. W prawdziwym silniku to wiele zwojów nawiniętych na żelazny rdzeń.'
  - id: sily
    name: Siły elektrodynamiczne
    text: 'Na każdy długi bok działa siła $F = B I l$, zawsze pionowa. O obrocie decyduje ramię tej pary sił: największe przy ramce poziomej, zerowe przy pionowej.'
  - id: komutator
    name: Komutator
    text: 'Pierścień przecięty na dwie odizolowane połówki, obraca się razem z ramką. Co pół obrotu zamienia połączenie boków ramki z biegunami źródła.'
  - id: szczotki
    name: Szczotki
    text: 'Nieruchome grafitowe styki, które ślizgają się po komutatorze i doprowadzają prąd do obracającej się ramki.'
  - id: zrodlo
    name: Źródło prądu stałego
    text: 'Bateria. Prąd umownie płynie od bieguna „+” przez prawą szczotkę, ramkę i lewą szczotkę do bieguna „−”.'
```

Składa się z czterech kluczowych elementów:
- **Stojan** (ang. *stator*) – nieruchomy magnes trwały (lub elektromagnes) wytwarzający stałe pole magnetyczne $\vec{B}$ od bieguna N do bieguna S.
- **Wirnik** (ang. *rotor / armature*) – obracająca się na osi ramka (w praktyce wielozwojowa cewka na żelaznym rdzeniu), przez którą płynie prąd $I$.
- **Szczotki** (ang. *brushes*) – nieruchome styki (zwykle z przewodzącego grafitu), doprowadzające prąd z baterii do obracającej się części.
- **Komutator** (ang. *commutator*) – metalowy pierścień **przecięty na dwie odizolowane połówki** (półpierścienie), połączony na stałe z końcami ramki i obracający się razem z nią!

### Głębokie „dlaczego?”: czemu BEZ komutatora silnik natychmiast by stanął?

Spójrz na przekrój poziomej ramki między biegunami N (po lewej) i S (po prawej). Pole $\vec{B}$ biegnie poziomo w prawo (`N ---> S`). Prześledź uważnie, co dzieje się podczas jednego obrotu!

```text
          ^ F (w górę!)
          |
  +---+   |                          +---+
  |   |  (o)---------ramka----------(x)  |
  | N |  lewy bok         prawy bok  | S |
  |   |  (I do Ciebie)    (I w głąb) |   |
  +---+                              +---+
       ---------> pole B --------->  |
                                     v F (w dół!)

  Lewa strona w górę, prawa strona w dół -> ramka obraca się zgodnie z zegarem!
```

```steps
title: 'Dlaczego komutator jest genialnym sercem silnika prądu stałego?'
steps:
  - title: '1. Położenie poziome – silnik rusza!'
    text: 'W lewym boku ramki prąd płynie ku Tobie ($\odot$), a w prawym w głąb ekranu ($\otimes$). Sprawdź regułą lewej dłoni (pole $\vec{B}$ w prawo, więc wnętrze lewej dłoni patrzy w lewo): na lewy bok działa siła **w górę**, a na prawy bok siła **w dół**. Para sił wprawia ramkę w obrót zgodnie ze wskazówkami zegara!'
  - title: '2. Położenie pionowe – chwila bezwładności'
    text: 'Po ćwierć obrotu ($90^\circ$) lewy bok jest u góry, a prawy u dołu. Siły ciągną teraz prosto w górę i prosto w dół – nie kręcą już ramką, tylko ją rozciągają. Rozpędzona ramka przekracza jednak to „martwe” położenie siłą własnej **bezwładności** (ang. *inertia*).'
  - title: '3. Co wydarzyłoby się BEZ komutatora?'
    text: 'Gdy pierwotnie lewy bok przekroczy pion i znajdzie się po **prawej** stronie, wciąż płynąłby w nim prąd ku Tobie ($\odot$) – więc siła nadal pchałaby go **w górę**! Tymczasem po prawej stronie pchanie w górę cofałoby ramkę **z powrotem do tyłu**! Ramka tylko by się przekręciła o kawałek, pobujała wokół pionu i stanęła w miejscu.'
  - title: '4. Magia komutatora: zamiana kierunku prądu co pół obrotu!'
    text: 'Dokładnie w chwili mijania położenia pionowego obie połówki przeciętego pierścienia (**komutatora**) prześlizgują się pod nieruchomymi szczotkami i **zamieniają podłączenie do plusa i minusa baterii**! Prąd w ramce odwraca kierunek co pół obrotu ($180^\circ$). Dzięki temu bok będący aktualnie po **lewej** stronie ZAWSZE jest pchany w górę, a bok po **prawej** stronie ZAWSZE w dół – wirnik kręci się nieprzerwanie w tę samą stronę!'
done: 'Komutator działa jak automatyczny przełącznik kierunku prądu, który co 180° podtrzymuje obrót w jedną stronę.'
```

W prawdziwych silnikach zamiast jednej ramki stosuje się wiele cewek ustawionych pod różnymi kątami i wielosegmentowy komutator, dzięki czemu silnik startuje płynnie z każdego położenia i ma duży moment obrotowy. (W nowoczesnych dronach czy autach elektrycznych mechaniczne szczotki często zastępuje elektronika w tzw. silnikach bezszczotkowych BLDC – tam funkcję komutatora pełni szybki sterownik elektroniczny!).

## Przykłady rozwiązane krok po kroku

### Przykład 1. Siła elektrodynamiczna działająca na przewód

```derivation
title: 'Przykład 1 – Siła elektrodynamiczna działająca na przewód'
intro: 'Prosty poziomy przewód o długości $l = 20\text{ cm}$ znajduje się całkowicie w jednorodnym polu magnetycznym o indukcji $B = 0{,}4\text{ T}$, skierowanym przed kartkę ku Tobie ($\odot$). Przez przewód płynie prąd $I = 5\text{ A}$ poziomo w prawo. Oblicz wartość siły elektrodynamicznej i określ jej zwrot.'
steps:
  - label: 'Krok 1 – Zamiana długości przewodu na metry'
    text: 'Przedrostek centy ($\text{c}$) oznacza setną część metra, więc zapisujemy długość $l$ w układzie SI.'
    eq: 'l = 0{,}2\text{ m}'
    op: 'Wybieramy wzór na wartość siły elektrodynamicznej dla kąta prostego'
    why: 'Prąd płynie w płaszczyźnie kartki (w prawo), a pole $\vec{B}$ wychodzi prostopadle z kartki ($\odot$), więc kąt wynosi $90^\circ$ i stosujemy $F = B \cdot I \cdot l$ ($B$ – indukcja w teslach $\text{T}$, $I$ – natężenie prądu w amperach $\text{A}$, $l$ – *length* w metrach $\text{m}$).'
  - label: 'Krok 2 – Podstawienie danych do wzoru'
    eq: 'F = B \cdot I \cdot l'
    op: 'Podstawiamy wartości liczbowe wraz z jednostkami'
    why: 'Iloczyn jednostek $\text{T} \cdot \text{A} \cdot \text{m}$ daje dokładnie niuton ($\text{N}$).'
  - eq: 'F = 0{,}4\text{ T} \cdot 5\text{ A} \cdot 0{,}2\text{ m} = 0{,}4\text{ N}'
    op: 'Wyznaczamy zwrot siły za pomocą reguły lewej dłoni'
    why: 'Wzór oblicza wyłącznie wartość siły $F$ (*force*); jej zwrot zależy od wzajemnego ustawienia wektora pola $\vec{B}$ i umownego kierunku prądu $I$.'
  - label: 'Krok 3 – Wyznaczenie zwrotu regułą lewej dłoni'
    text: 'Linie pola wychodzą z kartki ku Tobie ($\odot$), więc odwróć **wewnętrzną** stronę lewej dłoni w stronę kartki, aby je „łapać”. Skieruj cztery wyprostowane palce w **prawo** (wzdłuż umownego prądu $I$) – wówczas odchylony kciuk wskazuje pionowo **w dół**.'
result: 'Na przewód działa siła elektrodynamiczna o wartości $F = 0{,}4\text{ N}$ skierowana pionowo **w dół**.'
```

### Przykład 2. Siła Lorentza działająca na proton

```derivation
title: 'Przykład 2 – Siła Lorentza działająca na proton'
intro: 'Proton ($q = +1{,}6 \cdot 10^{-19}\text{ C}$) wpada prostopadle w jednorodne pole magnetyczne o indukcji $B = 0{,}5\text{ T}$ z prędkością $v = 2 \cdot 10^6\text{ m/s}$. Oblicz wartość siły Lorentza działającej na ten proton.'
steps:
  - label: 'Krok 1 – Wzór na wartość siły Lorentza'
    text: 'Wszystkie wielkości są podane w jednostkach SI, a prędkość jest prostopadła do linii pola ($\vec{v} \perp \vec{B}$).'
    eq: 'F_L = \lvert q \rvert \cdot v \cdot B'
    op: 'Podstawiamy ładunek $q$, prędkość $v$ oraz indukcję $B$'
    why: 'Ładunek $q$ (*quantity*) w kulombach ($\text{C}$), prędkość $v$ (*velocity*) w $\text{m/s}$ i indukcja $B$ w teslach ($\text{T}$) dają siłę Lorentza $F_L$ (*Lorentz force*) w niutonach ($\text{N}$).'
  - label: 'Krok 2 – Podstawienie danych liczbowych'
    eq: 'F_L = 1{,}6 \cdot 10^{-19}\text{ C} \cdot 2 \cdot 10^6\text{ }\frac{\text{m}}{\text{s}} \cdot 0{,}5\text{ T}'
    op: 'Mnożymy współczynniki ($2 \cdot 0{,}5 = 1$) i dodajemy wykładniki ($-19 + 6 = -13$)'
    why: 'Zauważ, jak wygodnie skraca się $2 \cdot 0{,}5 = 1$, dzięki czemu wynik odczytujemy bez żmudnych rachunków.'
  - label: 'Krok 3 – Wynik i sens fizyczny'
    eq: 'F_L = 1{,}6 \cdot 10^{-13}\text{ N}'
    note: 'Choć $1{,}6 \cdot 10^{-13}\text{ N}$ brzmi jak maleńka siła, przy znikomej masie protonu ($m_p \approx 1{,}67 \cdot 10^{-27}\text{ kg}$) nadaje mu ona gigantyczne przyspieszenie dośrodkowe rzędu $10^{14}\text{ m/s}^2$, ciasno zakrzywiając jego tor.'
result: 'Na proton działa siła Lorentza o wartości $F_L = 1{,}6 \cdot 10^{-13}\text{ N}$.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Jakie natężenie prądu płynie w przewodzie?'
prompt: 'Prosty przewód o długości $l = 50\text{ cm}$ umieszczono prostopadle do linii jednorodnego pola magnetycznego o indukcji $B = 0{,}2\text{ T}$. Pole działa na przewód siłą elektrodynamiczną o wartości $F = 0{,}3\text{ N}$. Oblicz natężenie prądu $I$ płynącego w tym przewodzie.'
hint: 'Zamień $50\text{ cm}$ na metry i przekształć wzór $F = B \cdot I \cdot l$, aby wyznaczyć $I$.'
steps:
  - label: 'Krok 1 – Zamiana długości przewodu na metry'
    eq: 'l = 50\text{ cm} = 0{,}5\text{ m}'
    op: 'Przekształcamy wzór $F = B \cdot I \cdot l$ względem natężenia $I$'
    why: 'Ponieważ przewód jest prostopadły do linii pola $\vec{B}$, dzielimy obie strony przez iloczyn $B \cdot l$, aby wyizolować szukane natężenie prądu $I$ (*intensity*).'
  - label: 'Krok 2 – Wyznaczenie natężenia prądu $I$'
    eq: 'I = \frac{F}{B \cdot l}'
    op: 'Podstawiamy dane liczbowe w jednostkach SI'
    why: 'Iloraz niutona ($\text{N}$) przez iloczyn tesli ($\text{T}$) i metra ($\text{m}$) daje bezpośrednio amper ($\text{A}$).'
  - eq: 'I = \frac{0{,}3\text{ N}}{0{,}2\text{ T} \cdot 0{,}5\text{ m}}'
    op: 'Obliczamy mianownik ($0{,}2 \cdot 0{,}5 = 0{,}1$) i wykonujemy dzielenie'
    why: 'Dzielenie $0{,}3$ przez $0{,}1$ jest równoważne dzieleniu $3$ przez $1$.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: 'I = \frac{0{,}3}{0{,}1}\text{ A} = 3\text{ A}'
result: 'Przez przewód płynie prąd o natężeniu $I = 3\text{ A}$.'
```

```reveal
title: 'Zadanie 2: W którą stronę zakręci wiązka elektronów?'
prompt: 'Wiązka elektronów wlatuje poziomo w prawo w obszar jednorodnego pola magnetycznego skierowanego prostopadle w głąb ekranu ($\otimes$). W którą stronę (w górę, w dół, przed ekran czy w głąb ekranu) zostanie odchylona wiązka i czy prędkość elektronów wzrośnie?'
hint: 'Zastosuj regułę lewej dłoni, pamiętając, że elektron ma ładunek **ujemny** (cztery palce ustaw przeciwnie do prędkości $\vec{v}$!). Przypomnij też, jaką pracę wykonuje siła prostopadła do ruchu.'
answer: 'Linie pola wchodzą w ekran ($\otimes$), więc wnętrze lewej dłoni kierujemy ku sobie (przed ekran), aby je „łapać”. Ponieważ elektron jest **ujemny**, cztery palce kierujemy **przeciwnie** do ruchu, czyli w **lewo**. Kciuk pokazuje pionowo **w dół** – wiązka elektronów zakręci w dół po łuku okręgu. Wartość prędkości elektronów **nie zmieni się**, ponieważ siła Lorentza jest zawsze prostopadła do prędkości i nie wykonuje pracy.'
```

## Utrwal słowniczek polsko-angielski i budowę silnika

```flashcards
title: 'Fiszki: siły magnetyczne i silnik prądu stałego'
cards:
  - { front: 'Siła Lorentza ($F_L = \lvert q \rvert v B$)', back: 'ang. *Lorentz force* – siła magnetyczna działająca na pojedynczy poruszający się ładunek; zawsze prostopadła do $\vec{v}$ i $\vec{B}$, zakrzywia tor bez zmiany wartości prędkości.' }
  - { front: 'Siła elektrodynamiczna ($F = B I l$)', back: 'ang. *electrodynamic / Laplace force* – wypadkowa sił Lorentza działających na miliardy nośników prądu w przewodniku umieszczonym w polu $\vec{B}$.' }
  - { front: 'Stojan (w silniku)', back: 'ang. *stator* – nieruchoma część silnika (magnes lub elektromagnes) wytwarzająca zewnętrzne pole magnetyczne.' }
  - { front: 'Wirnik (w silniku)', back: 'ang. *rotor / armature* – obracająca się część silnika (ramka / cewki z prądem), na którą działa para sił elektrodynamicznych.' }
  - { front: 'Komutator', back: 'ang. *commutator* – przecięty pierścień na osi wirnika, który co pół obrotu ($180^\circ$) odwraca kierunek prądu w ramce, zapewniając ciągły obrót.' }
  - { front: 'Szczotki', back: 'ang. *brushes* – nieruchome styki grafitowe ślizgające się po komutatorze i doprowadzające prąd z zasilania do wirnika.' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: siła Lorentza, elektrodynamiczna i silnik'
questions:
  - question: 'Dlaczego stałe pole magnetyczne nie potrafi zwiększyć wartości prędkości (energii kinetycznej) lecącego protonu, a jedynie zakrzywia jego tor?'
    options:
      - text: 'Ponieważ siła Lorentza działa zawsze prostopadle do wektora prędkości, więc wykonuje zerową pracę i pełni rolę wyłącznie siły dośrodkowej.'
        correct: true
      - text: 'Ponieważ pole magnetyczne działa tylko na spoczywające ładunki.'
        feedback: 'Jest dokładnie odwrotnie: na spoczywający ładunek ($v = 0$) siła Lorentza wynosi zero!'
      - text: 'Ponieważ masa protonu rośnie w polu magnetycznym i hamuje go do zera.'
        feedback: 'Masa spoczynkowa protonu się nie zmienia, a jego wartość prędkości pozostaje stała.'
  - question: 'W której z poniższych sytuacji siła magnetyczna działająca na cząstkę lub przewód wynosi dokładnie ZERO?'
    multiple: true
    options:
      - { text: 'Neutron wlatuje prostopadle do linii pola magnetycznego', correct: true }
      - { text: 'Elektron spoczywa nieruchomo między biegunami silnego magnesu', correct: true }
      - { text: 'Prosty przewód z prądem leży równolegle do linii pola magnetycznego', correct: true }
      - { text: 'Proton wlatuje prostopadle do linii pola magnetycznego' }
    explanation: 'Siła znika, gdy $q = 0$ (neutron), gdy $v = 0$ (spoczywający elektron) oraz gdy prąd lub prędkość są równoległe do linii pola $\vec{B}$.'
  - question: 'Prosty przewód o długości $40\text{ cm}$ z prądem $2{,}5\text{ A}$ umieszczono prostopadle do linii jednorodnego pola magnetycznego o indukcji $0{,}8\text{ T}$. Ile wynosi wartość siły elektrodynamicznej?'
    options:
      - text: '$0{,}8\text{ N}$'
        correct: true
      - text: '$80\text{ N}$'
        feedback: 'Pamiętaj o zamianie centymetrów na metry: $40\text{ cm} = 0{,}4\text{ m}$!'
      - text: '$2\text{ N}$'
        feedback: 'Pomnóż wszystkie trzy wielkości ze wzoru $F = B \cdot I \cdot l$, pamiętając o zamianie $40\text{ cm}$ na $0{,}4\text{ m}$ (wynik to $0{,}8\text{ N}$).'
    explanation: |
      Najpierw zamieniamy długość przewodu na metry: $l = 0{,}4\text{ m}$. Następnie korzystamy ze wzoru na siłę elektrodynamiczną:

      $$
      F = B \cdot I \cdot l
      $$

      Podstawiamy dane liczbowe wraz z jednostkami:

      $$
      F = 0{,}8\text{ T} \cdot 2{,}5\text{ A} \cdot 0{,}4\text{ m}
      $$

      Po wykonaniu mnożenia otrzymujemy:

      $$
      F = 0{,}8\text{ N}
      $$
  - question: 'Co by się stało w prostym silniku prądu stałego, gdyby zamiast przeciętego komutatora połączono ramkę ze źródłem na stałe (bez zmiany kierunku prądu)?'
    options:
      - text: 'Ramka przekręciłaby się tylko do położenia pionowego, chwilę pobujała wokół niego i zatrzymała, bo po przekroczeniu pionu siły cofałyby ją z powrotem.'
        correct: true
      - text: 'Ramka kręciłaby się dwa razy szybciej w tę samą stronę.'
        feedback: 'Bez odwrócenia prądu po pół obrocie moment sił zaczyna działać w przeciwną stronę i hamuje obrót.'
      - text: 'Przez ramkę w ogóle nie popłynąłby prąd elektryczny.'
        feedback: 'Prąd płynąłby bez problemu, ale bez jego odwracania co $180^\circ$ nie da się utrzymać ciągłego ruchu obrotowego.'
```

## Podsumowanie

- **Siła Lorentza** (*Lorentz force*, $F_L = \lvert q \rvert v B$ dla $\vec{v} \perp \vec{B}$) działa na poruszający się ładunek zawsze **prostopadle do $\vec{v}$ i $\vec{B}$**. Nie wykonuje pracy, więc nie zmienia wartości prędkości, lecz zakrzywia tor po okręgu lub helisie (zorze polarne, akcelerator LHC).
- **Siła elektrodynamiczna** ($F = B I l$ dla $\vec{I} \perp \vec{B}$) to zbiorowy efekt sił Lorentza działających na miliardy nośników prądu w przewodniku. Napędza m.in. **głośniki** i **silniki elektryczne**.
- Zwrot obu sił wyznacza **reguła lewej dłoni**: linie $\vec{B}$ wchodzą we wnętrze dłoni, cztery palce pokazują prąd $I$ (lub $\vec{v}$ dla $+$ i przeciwnie do $\vec{v}$ dla $-$), a kciuk wskazuje siłę $\vec{F}$.
- **Silnik prądu stałego** zamienia energię elektryczną w mechaniczną. Jego kluczowym elementem jest **komutator** (przecięty pierścień), który co pół obrotu odwraca prąd w wirniku, zapewniając ciągłe kręcenie się w jedną stronę.
