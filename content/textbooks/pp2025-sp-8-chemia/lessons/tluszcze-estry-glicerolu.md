---
title: "Tłuszcze – estry glicerolu i kwasów tłuszczowych"
requirements: ["X.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę tłuszczów jako estrów glicerolu i wyższych kwasów tłuszczowych,'
  - 'sklasyfikujesz tłuszcze według pochodzenia, stanu skupienia i charakteru chemicznego oraz wyjaśnisz, dlaczego oleje są ciekłe, a masło i smalec stałe,'
  - 'opiszesz właściwości fizyczne, znaczenie biologiczne i zastosowania tłuszczów,'
  - 'zaplanujesz i opiszesz doświadczenie odróżniające tłuszcz nienasycony od tłuszczu nasyconego.'
keywords: [tłuszcze, estry glicerolu, tristearynian glicerolu, trioleinian glicerolu, tłuszcze roślinne, tłuszcze zwierzęce, tłuszcze nasycone, tłuszcze nienasycone, woda bromowa, witaminy A D E K, biodiesel]
---

## Co łączy oliwę z oliwek, kostkę masła i fokę w arktycznej wodzie?

Oliwa leje się z butelki złotą strużką, masło wyjęte z lodówki daje się kroić nożem, a pod skórą foki żyjącej wśród lodowatych fal kryje się gruba warstwa tkanki bogatej w ten sam rodzaj substancji ochronnych. Na pierwszy rzut oka wydają się zupełnie różne – a z punktu widzenia chemii łączy je jedna rodzina związków organicznych.

To **tłuszcze**. Jeśli pamiętasz budowę [glicerolu](/lekcja/pp2025-sp-8-chemia/glicerol) i reakcję otrzymywania [estrów](/lekcja/pp2025-sp-8-chemia/estry), za chwilę zobaczysz, jak z połączenia tych dwóch pomysłów powstaje każda kropla oleju i każda kostka masła.

```recap
title: Zanim zaczniesz – dwa składniki, z których zbudowany jest tłuszcz
prompt: Rozwiń zakładki, jeśli chcesz odświeżyć budowę glicerolu i reakcję estryfikacji.
tabs:
  - label: Glicerol ma trzy grupy –OH
    text: 'Glicerol (propano-1,2,3-triol) to alkohol polihydroksylowy o wzorze półstrukturalnym $\text{CH}_2(\text{OH})-\text{CH}(\text{OH})-\text{CH}_2(\text{OH})$. Przy każdym z trzech atomów węgla znajduje się grupa hydroksylowa $-\text{OH}$.'
    link: /lekcja/pp2025-sp-8-chemia/glicerol
    linkLabel: Wróć do lekcji o glicerolu
  - label: Jak powstają estry?
    text: 'W reakcji estryfikacji kwas karboksylowy łączy się z alkoholem, tworząc ester (z grupą estrową $-\text{COO}-$) i wodę. Od kwasu odchodzi grupa $-\text{OH}$, a od alkoholu – atom wodoru.'
    link: /lekcja/pp2025-sp-8-chemia/estry
    linkLabel: Wróć do lekcji o estrach
```

## Jak zbudowana jest cząsteczka tłuszczu?

W [lekcji o estrach](/lekcja/pp2025-sp-8-chemia/estry) kwas octowy łączył się z etanolem – alkohol miał jedną grupę $-\text{OH}$, więc przyłączał jedną cząsteczkę kwasu i powstawała jedna cząsteczka wody.

```scene
model: chemia/tluszcz-z-glicerolu-i-kwasow
title: Glicerol + 3 cząsteczki kwasu → tłuszcz + 3 cząsteczki wody
caption: 'Ten sam schemat co we wzorze poniżej, narysowany atomami: węgiel ciemny, tlen czerwony, wodór jasny. Długi łańcuch kwasu jest skrócony do zygzaka, bez atomów wodoru. Przesuwaj suwak etapów.'
height: 500
markers: false
params: { kwas: stearynowy, etap: 0 }
controls:
  - id: kwas
    label: Kwas tłuszczowy
    type: choice
    options: [{ value: stearynowy, label: stearynowy }, { value: oleinowy, label: oleinowy }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Glicerol i trzy cząsteczki kwasu
    text: 'Z lewej glicerol: trzy atomy węgla i przy każdym grupa $-\text{OH}$. Z prawej trzy cząsteczki kwasu stearynowego – każda ma grupę $-\text{COOH}$ i długi łańcuch $\text{C}_{17}\text{H}_{35}-$.'
    state: { kwas: stearynowy, etap: 0 }
  - title: Co odejdzie jako woda?
    text: 'Tak jak w estryfikacji kwasu octowego z etanolem: od kwasu odchodzi grupa $-\text{OH}$, a od alkoholu – atom wodoru. Tu dzieje się to w trzech miejscach.'
    state: { kwas: stearynowy, etap: 1 }
    focus: odchodzi
  - title: Trzy wiązania estrowe
    text: 'Atom węgla każdej grupy $-\text{CO}-$ łączy się z atomem tlenu glicerolu. Powstają trzy wiązania estrowe i jedna duża cząsteczka tłuszczu – tristearynian glicerolu.'
    state: { kwas: stearynowy, etap: 2 }
    focus: wiazanie-estrowe
  - title: Trzy cząsteczki wody
    text: 'Każde połączenie daje jedną cząsteczkę wody, razem $3\,\text{H}_2\text{O}$. W skrócie: glicerol + 3 cząsteczki kwasu → tłuszcz + 3 cząsteczki wody.'
    state: { kwas: stearynowy, etap: 2 }
    focus: woda
  - title: Tłuszcz nienasycony
    text: 'Z glicerolu i trzech cząsteczek kwasu oleinowego powstaje trioleinian glicerolu. Budowa jest taka sama, inny jest tylko łańcuch: limonkowy odcinek to wiązanie podwójne $\text{C}=\text{C}$ w każdej reszcie kwasu.'
    state: { kwas: oleinowy, etap: 2 }
    focus: kwasy
  - title: Twoja kolej
    text: 'Przesuń suwak przez wszystkie etapy dla kwasu oleinowego. Ile cząsteczek wody powstaje i ile wiązań estrowych ma jedna cząsteczka tłuszczu?'
    state: { kwas: oleinowy, etap: 0 }
parts:
  - id: glicerol
    name: Glicerol
    text: 'Alkohol z trzema grupami $-\text{OH}$ – po jednej przy każdym atomie węgla.'
  - id: kwasy
    name: Trzy cząsteczki kwasu tłuszczowego
    text: 'Grupa $-\text{COOH}$ i długi łańcuch węglowodorowy. W kwasie oleinowym w połowie łańcucha jest wiązanie podwójne.'
  - id: odchodzi
    name: Atomy, które odchodzą
    text: 'Atom H z grupy $-\text{OH}$ glicerolu i grupa $-\text{OH}$ kwasu. W każdym rzędzie tworzą jedną cząsteczkę wody.'
  - id: woda
    name: Woda
    text: 'Trzy cząsteczki $\text{H}_2\text{O}$ – po jednej z każdego połączenia glicerolu z kwasem.'
  - id: wiazanie-estrowe
    name: Wiązania estrowe
    text: 'Fragmenty $-\text{O}-\text{CO}-$ łączące resztę glicerolu z trzema resztami kwasów tłuszczowych.'
  - id: rownanie
    name: Zapis słowny
    text: 'Glicerol + 3 cząsteczki kwasu tłuszczowego → tłuszcz + 3 cząsteczki wody.'
```

**Glicerol ma aż trzy grupy $-\text{OH}$**. Dlatego jedna cząsteczka glicerolu może połączyć się jednocześnie z **trzema cząsteczkami wyższych kwasów tłuszczowych**. W każdym z trzech miejsc od kwasu odchodzi grupa $-\text{OH}$, a od glicerolu atom wodoru – razem powstają **trzy cząsteczki wody** oraz jedna duża cząsteczka tłuszczu z trzema wiązaniami estrowymi:

$$
\text{glicerol} + 3\ \text{cząsteczki wyższych kwasów tłuszczowych} \longrightarrow \text{tłuszcz} + 3\ \text{cząsteczki wody}
$$

```callout
kind: definicja
title: Tłuszcze
text: '**Tłuszcze** to naturalne **estry glicerolu i wyższych kwasów tłuszczowych** (wyższych kwasów monokarboksylowych). W jednej cząsteczce tłuszczu reszta jednej cząsteczki glicerolu jest połączona wiązaniami estrowymi z trzema resztami kwasów tłuszczowych.'
```

Zobacz ten schemat na przykładzie powstawania **tristearynianu glicerolu** (z glicerolu i trzech cząsteczek nasyconego kwasu stearynowego $\text{C}_{17}\text{H}_{35}\text{COOH}$):

```text
  CH2 - OH     HO - CO - C17H35           CH2 - O - CO - C17H35
  |                                       |
  CH  - OH  +  HO - CO - C17H35   --->    CH  - O - CO - C17H35  +  3 H2O
  |                                       |
  CH2 - OH     HO - CO - C17H35           CH2 - O - CO - C17H35

   glicerol    3 x kwas stearynowy        tristearynian glicerolu    woda
```

Jeśli zamiast nasyconego kwasu stearynowego do glicerolu przyłączą się trzy cząsteczki nienasyconego kwasu oleinowego ($\text{C}_{17}\text{H}_{33}\text{COOH}$), powstanie **trioleinian glicerolu** – przykład tłuszczu nienasyconego. Porównaj oba wzory:

$$
\begin{array}{l}
\text{CH}_2-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{35} \\
\vert \\
\text{CH}-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{35} \\
\vert \\
\text{CH}_2-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{35}
\end{array}
\qquad \text{oraz} \qquad
\begin{array}{l}
\text{CH}_2-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{33} \\
\vert \\
\text{CH}-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{33} \\
\vert \\
\text{CH}_2-\text{O}-\text{CO}-\text{C}_{17}\text{H}_{33}
\end{array}
$$

Po lewej stoi **tristearynian glicerolu** (tłuszcz nasycony – wszystkie trzy ogony mają po $35$ atomów wodoru i same wiązania pojedyncze). Po prawej stoi **trioleinian glicerolu** (tłuszcz nienasycony – w każdym z trzech ogonów jest wiązanie podwójne $\text{C}=\text{C}$, więc łącznie ma aż o $6$ atomów wodoru mniej).

Warto wiedzieć, że naturalne tłuszcze, które znamy z kuchni (masło, oliwa, olej rzepakowy), nie składają się z jednego czystego związku – są **mieszaninami** wielu różnych tłuszczów, a w jednej cząsteczce obok siebie mogą występować różne reszty kwasowe (na przykład dwie oleinowe i jedna palmitynowa).

## Jak dzielimy tłuszcze? Trzy kryteria klasyfikacji

Tłuszcze można porządkować na trzy różne sposoby. Zobacz je wszystkie w jednej tabeli:

| Kryterium podziału | Rodzaje tłuszczów | Charakterystyka | Przykłady |
|---|---|---|---|
| **Pochodzenie** | **roślinne** | otrzymywane głównie z nasion i owoców roślin oleistych | olej rzepakowy, oliwa z oliwek, olej słonecznikowy, olej lniany, **masło kakaowe**, **olej kokosowy** |
| **Pochodzenie** | **zwierzęce** | pozyskiwane z mleka lub tkanki tłuszczowej zwierząt | masło, smalec, łój wołowy, **tran** (tłuszcz z wątroby ryb morskich) |
| **Stan skupienia** (w $20\ ^\circ\text{C}$) | **ciekłe** | płynne w temperaturze pokojowej | oliwa z oliwek, olej rzepakowy, olej słonecznikowy, **tran** |
| **Stan skupienia** (w $20\ ^\circ\text{C}$) | **stałe** | zachowują kształt w temperaturze pokojowej | masło, smalec, łój, **olej kokosowy**, **masło kakaowe** |
| **Charakter chemiczny** | **nasycone** | duży udział reszt kwasów nasyconych (same wiązania pojedyncze $\text{C}-\text{C}$) | łój, masło, smalec, olej kokosowy, masło kakaowe |
| **Charakter chemiczny** | **nienasycone** | zawierają dużo reszt kwasów nienasyconych (wiązania podwójne $\text{C}=\text{C}$) | oliwa z oliwek, olej rzepakowy, olej lniany, tran |

```callout
kind: uwaga
title: 'Pułapka z wyjątkami: pochodzenie nie zawsze decyduje o stanie skupienia!'
text: 'Wiele osób sądzi, że każdy tłuszcz roślinny jest ciekły, a każdy zwierzęcy – stały. To tylko częste skojarzenie, od którego istnieją ważne wyjątki! **Olej kokosowy** i **masło kakaowe** są tłuszczami **roślinnymi**, a w temperaturze pokojowej są **stałe**, bo przeważają w nich reszty kwasów nasyconych. Z kolei **tran** jest tłuszczem **zwierzęcym**, a mimo to jest **ciekły**, ponieważ zawiera dużo reszt kwasów nienasyconych.'
```

## Dlaczego oliwa jest płynna, a masło i smalec stałe?

Skoro cząsteczki tristearynianu i trioleinianu mają dokładnie taką samą liczbę atomów węgla ($18$ w każdym z trzech ogonów), dlaczego jeden tłuszcz jest twardym ciałem stałym, a drugi płynie jak olej?

Tajemnica nie leży w masie cząsteczek, lecz w ich **kształcie**. Przejdź przez interaktywny model poniżej i przesuwaj suwak temperatury – od razu zobaczysz, jak jedno wiązanie podwójne w środku łańcucha zmienia sposób układania się cząsteczek obok siebie.

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: Proste łańcuchy i łańcuchy z kolankiem
caption: 'Przesuwaj suwak temperatury. Na rysunku widać same długie łańcuchy reszt kwasów tłuszczowych (bez glicerolu i atomów wodoru). Żółte kropki oznaczają miejsca bliskiego styku między sąsiednimi łańcuchami.'
height: 520
markers: false
params: { widok: upakowanie, przyklad: tluszcz, etykiety: sp }
controls:
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 100, step: 1, value: 20, unit: "°C" }
steps:
  - title: Dwa tłuszcze o tej samej długości łańcucha
    text: 'U góry łańcuchy reszt kwasu stearynowego (nasycone), na dole – kwasu oleinowego (nienasycone). Oba mają po $18$ atomów węgla. Czym różni się ich **kształt**?'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
  - title: Łańcuch nasycony – prosty zygzak
    text: 'Same wiązania pojedyncze sprawiają, że łańcuch układa się w równy zygzak. Sąsiednie cząsteczki leżą ciasno jedna przy drugiej jak zapałki w pudełku.'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
    focus: lancuch-nasycony
  - title: Wiązanie podwójne – stałe kolanko
    text: 'Limonkowy odcinek to wiązanie podwójne $\text{C}=\text{C}$ w środku łańcucha. Nie da się go swobodnie wyprostować – łańcuch ma stałe załamanie.'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
    focus: kolanko
  - title: Policz miejsca styku
    text: 'Żółte kropki pokazują, gdzie sąsiednie łańcuchy mocno się do siebie zbliżają i przyciągają. U góry styków jest mnóstwo, a na dole zgięte łańcuchy zostawiają między sobą luki.'
    state: { temperatura: -20, uwodornienie: false, liczby: true }
    focus: styki
  - title: W temperaturze pokojowej jedno jest stałe, a drugie ciekłe
    text: 'Mało styków oznacza słabsze przyciąganie między cząsteczkami. Tłuszcz nienasycony topi się już poniżej $0\ ^\circ\text{C}$ (jest olejem), a nasycony trzyma się mocno aż powyżej $70\ ^\circ\text{C}$ (jest stały).'
    state: { temperatura: 20, uwodornienie: false, liczby: true }
    focus: termometr
  - title: Twoja kolej
    text: 'Przesuń suwak powyżej $75\ ^\circ\text{C}$ i poniżej $-10\ ^\circ\text{C}$. Kiedy oba tłuszcze są ciekłe, a kiedy oba stałe?'
    state: { temperatura: 80, uwodornienie: false, liczby: true }
parts:
  - id: lancuch-nasycony
    name: Łańcuchy nasycone
    text: 'Reszty kwasu stearynowego: same wiązania pojedyncze, równy zygzak i bardzo ciasne ułożenie.'
  - id: lancuch-cis
    name: Łańcuchy nienasycone
    text: 'Reszty kwasu oleinowego: jedno wiązanie podwójne w środku łańcucha tworzy sztywne załamanie.'
  - id: kolanko
    name: Wiązanie podwójne
    text: 'Między 9. a 10. atomem węgla. Blokuje swobodny obrót i na stałe zagina łańcuch.'
  - id: styki
    name: Miejsca styku
    text: 'Tam, gdzie sąsiednie łańcuchy leżą bardzo blisko siebie, wzajemne przyciąganie cząsteczek jest najsilniejsze.'
  - id: termometr
    name: Skala temperatury
    text: 'Porównuje temperatury topnienia tłuszczu nasyconego (ok. $+72\ ^\circ\text{C}$) i nienasyconego (ok. $-5\ ^\circ\text{C}$).'
```

Teraz wszystko układa się w logiczną całość: **proste łańcuchy nasycone** przylegają do siebie ciasno jak zapałki w pudełku, więc silnie się przyciągają i tworzą ciało stałe. **Zgięte łańcuchy nienasycone** mają sztywne „kolanka” w miejscach wiązań $\text{C}=\text{C}$, przez co nie mogą się ciasno upakować – przyciągają się słabiej i już w temperaturze pokojowej swobodnie płyną jako oleje.

```callout
kind: ciekawostka
title: Jak z płynnego oleju powstaje stała margaryna?
text: 'W przemyśle spożywczym z ciekłych olejów roślinnych otrzymuje się stałe tłuszcze do pieczenia i smarowania. Do wiązań podwójnych $\text{C}=\text{C}$ przyłącza się wtedy wodór ($\text{H}_2$) w obecności katalizatora (proces **uwodornienia**, czyli utwardzania tłuszczów). Wiązania podwójne zamieniają się w pojedyncze – „kolanka” w łańcuchach prostują się, cząsteczki mogą ułożyć się ciaśniej i tłuszcz staje się stały.'
```

## Właściwości fizyczne, rola biologiczna i zastosowania tłuszczów

### Najważniejsze właściwości fizyczne tłuszczów

- **Nie rozpuszczają się w wodzie** – w przeciwieństwie do glicerolu (który miał trzy wolne grupy $-\text{OH}$), tłuszcz ma trzy ogromne, niepolarne ogony węglowodorowe. Woda nie potrafi ich otoczyć, dlatego w zupie pływają wyraźne „oczka” tłuszczu.
- **Mają gęstość mniejszą niż gęstość wody** (ok. $0{,}9\ \text{g/cm}^3$) – zawsze tworzą warstwę na powierzchni wody.
- **Rozpuszczają się w rozpuszczalnikach organicznych** (niepolarnych), takich jak **benzyna ekstrakcyjna** – stąd zasada „podobne rozpuszcza się w podobnym” i używanie benzyny ekstrakcyjnej do usuwania tłustych plam.
- **Zostawiają na papierze lub bibule trwałą, półprzezroczystą, tłustą plamę**, która **nie znika po wyschnięciu** (plama po wodzie wysycha bez śladu, a tłuszcz nie paruje – to prosty sposób, by sprawdzić, czy nasiona słonecznika albo orzechy zawierają tłuszcz!).
- Naturalne tłuszcze są mieszaninami różnych estrów, więc **nie mają jednej ostrej temperatury topnienia** – miękną stopniowo w pewnym zakresie temperatur (pomyśl o maśle wyjętym z lodówki).

### Dlaczego organizm potrzebuje tłuszczów i do czego je stosujemy?

| Obszar | Rola lub zastosowanie | Dlaczego właśnie tłuszcze? |
|---|---|---|
| **Zapas energii** | główny materiał zapasowy i „paliwo” organizmu | Spalanie $1\ \text{g}$ tłuszczu dostarcza ponad dwa razy więcej energii niż $1\ \text{g}$ cukru lub białka. |
| **Termoizolacja i ochrona** | podskórna warstwa tłuszczowa oraz osłona narządów wewnętrznych (np. nerek) | Tłuszcz słabo przewodzi ciepło (chroni przed wychłodzeniem) i amortyzuje wstrząsy. |
| **Wchłanianie witamin** | rozpuszczalnik dla witamin **A, D, E i K** | Te cztery witaminy nie rozpuszczają się w wodzie – bez dodatku tłuszczu (np. oliwy w surówce z marchewki) organizm słabo je przyswaja! |
| **Żywność** | oleje do sałatek i smażenia, masło, margaryny, czekolada (masło kakaowe) | Poprawiają smak, dostarczają energii i niezbędnych nienasyconych kwasów tłuszczowych. |
| **Mydła i kosmetyki** | produkcja mydeł, kremów, balsamów i maści | Reakcja tłuszczów z zasadami daje mydła i glicerol; natłuszczają i chronią skórę przed utratą wody. |
| **Paliwa i przemysł** | produkcja **biodiesla** (np. z oleju rzepakowego), pokostów (olej lniany do drewna) i smarów | Długie łańcuchy węglowodorowe mają wysoką wartość opałową, a oleje tworzą wodoodporną warstwę. |

## Doświadczenie: jak odróżnić tłuszcz nienasycony od nasyconego?

Wyobraź sobie, że masz dwie próbki bezbarwnych lub jasnożółtych ciekłych tłuszczów – na przykład olej rzepakowy i podgrzany, stopiony tłuszcz nasycony (np. olej kokosowy lub czysty tristearynian glicerolu). Obie ciecze wyglądają podobnie i obie zostawiają tłustą plamę na bibule. Jak sprawdzić, który z nich jest **nienasycony**, a który **nasycony**?

Rozwiązanie jest takie samo jak w przypadku węglowodorów nienasyconych z [lekcji o etenie i etynie](/lekcja/pp2025-sp-8-chemia/eten-i-etyn) oraz kwasu oleinowego: sięgamy po **wodę bromową** (lub rozcieńczony fioletowy roztwór $\text{KMnO}_4$)!

**Problem badawczy:** Jak odróżnić tłuszcz nienasycony (np. olej rzepakowy lub oliwę z oliwek) od tłuszczu nasyconego (np. stopionego oleju kokosowego lub smalcu)?

**Hipoteza:** Tłuszcz nienasycony zawiera wiązania podwójne $\text{C}=\text{C}$, więc odbarwi pomarańczowobrunatną wodę bromową (albo fioletowy roztwór $\text{KMnO}_4$). Tłuszcz nasycony ma same wiązania pojedyncze, więc nie spowoduje odbarwienia.

**Odczynniki i sprzęt:** olej rzepakowy (lub oliwa z oliwek), tłuszcz nasycony (np. olej kokosowy, masło kakaowe albo smalec – stopiony w ciepłej wodzie), woda bromowa (albo rozcieńczony roztwór $\text{KMnO}_4$), trzy probówki w statywie (1, 2 i 3), zakraplacz, zlewka z ciepłą wodą, okulary ochronne i rękawice.

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: 🥽
    title: Zasady bezpieczeństwa
    text: 'Załóż okulary ochronne i rękawice. Woda bromowa wydziela drażniące i trujące pary bromu – próby z wodą bromową przeprowadza się pod wyciągiem (najczęściej jako pokaz nauczyciela).'
  - icon: 1️⃣
    title: Próba kontrolna i probówki badawcze
    text: 'Do trzech probówek (1, 2 i 3) nalej po około $2\ \text{cm}^3$ pomarańczowobrunatnej wody bromowej (lub rozcieńczonego fioletowego roztworu $\text{KMnO}_4$). Probówka 1 pozostaje bez dodatku tłuszczu jako **próba kontrolna**.'
  - icon: 2️⃣
    title: Dodanie badanych tłuszczów
    text: 'Do probówki 2 wlej około $1\ \text{cm}^3$ **oleju rzepakowego** (albo oliwy). Do probówki 3 wprowadź taką samą porcję wcześniej delikatnie stopionego w ciepłej wodzie **tłuszczu nasyconego** (np. oleju kokosowego).'
  - icon: 3️⃣
    title: Wstrząsanie i obserwacja
    text: 'Energetycznie wstrząśnij probówkami 2 i 3 (ponieważ tłuszcze nie mieszają się z wodą, dokładne wymieszanie zwiększa powierzchnię styku z odczynnikiem). Odstaw probówki obok próby kontrolnej 1 i porównaj ich barwy.'
done: 'Porównaj wyniki i wyciągnij wniosek.'
```

### Obserwacje i wniosek

| Probówka | Zawartość | Obserwacja (woda bromowa) | Obserwacja (roztwór $\text{KMnO}_4$) |
|---|---|---|---|
| **1 (próba kontrolna)** | sama woda bromowa / sam roztwór $\text{KMnO}_4$ | barwa pomarańczowobrunatna bez zmian | barwa fioletowa bez zmian |
| **2 (olej rzepakowy / oliwa)** | odczynnik + tłuszcz nienasycony | **odbarwia się** po wstrząśnięciu | fioletowa barwa znika, może pojawić się brunatny osad |
| **3 (tłuszcz nasycony)** | odczynnik + tłuszcz nasycony | **barwa nie zmienia się** (utrzymuje się jak w próbie kontrolnej) | **barwa nie zmienia się** |

**Wniosek:** Tłuszcze nienasycone (jak olej rzepakowy czy oliwa z oliwek) mają w łańcuchach reszt kwasowych **wiązania podwójne $\text{C}=\text{C}$**, do których przyłącza się brom $\text{Br}_2$ – dlatego odbarwiają wodę bromową. Tłuszcze nasycone w łańcuchach węglowodorowych zawierają wyłącznie wiązania pojedyncze $\text{C}-\text{C}$, więc nie przyłączają bromu i nie odbarwiają wody bromowej.

```callout
kind: wskazowka
title: Dlaczego w praktyce smalec może czasem lekko osłabić barwę wody bromowej?
text: 'Pamiętaj, że naturalne tłuszcze są mieszaninami! Masło, łój czy smalec mają duży udział reszt kwasów nasyconych (dlatego są stałe), ale zawierają też zauważalną ilość reszt nienasyconego kwasu oleinowego, więc po długim wstrząsaniu mogą nieco rozjaśnić bardzo rozcieńczony odczynnik. Najwyraźniejszy kontrast widać wtedy, gdy porównasz olej rzepakowy albo lniany z tłuszczem bardzo bogatym w kwasy nasycone – na przykład z **olejem kokosowym** (ok. 90% reszt nasyconych) albo z czystym tristearynianem glicerolu.'
```

## Poćwicz

```match
title: Połącz pojęcie lub przykład z właściwym opisem
pairs:
  - { left: 'tłuszcz', right: 'ester glicerolu i trzech wyższych kwasów tłuszczowych' }
  - { left: 'olej kokosowy', right: 'tłuszcz roślinny, ale stały (przewaga wiązań pojedynczych)' }
  - { left: 'tran', right: 'tłuszcz zwierzęcy, ale ciekły (bogaty w wiązania podwójne)' }
  - { left: 'witaminy A, D, E, K', right: 'rozpuszczają się w tłuszczach, a nie w wodzie' }
  - { left: 'próba z bibułą', right: 'tłuszcz zostawia trwałą, półprzezroczystą plamę, która nie wysycha' }
```

```reveal
title: Zadanie 1 – bilans powstawania tłuszczu
prompt: 'Jedna cząsteczka glicerolu ($\text{C}_3\text{H}_8\text{O}_3$) połączyła się z trzema cząsteczkami kwasu palmitynowego ($\text{C}_{15}\text{H}_{31}\text{COOH}$), tworząc tripalmitynian glicerolu i trzy cząsteczki wody. Oblicz, ile atomów węgla ma jedna cząsteczka tripalmitynianu glicerolu.'
idea: 'Woda ($\text{H}_2\text{O}$) nie zabiera żadnego atomu węgla, więc wszystkie atomy węgla z glicerolu i z trzech cząsteczek kwasu palmitynowego trafiają do cząsteczki tłuszczu.'
steps:
  - eq: '\text{glicerol: } 3\ \text{atomy C}'
    op: 'Dodajemy atomy węgla z trzech cząsteczek kwasu palmitynowego (każda ma $15 + 1 = 16$ atomów C)'
    why: 'Pamiętaj, że jedna cząsteczka $\text{C}_{15}\text{H}_{31}\text{COOH}$ ma $16$ atomów węgla, a do glicerolu przyłączają się aż trzy takie cząsteczki.'
  - eq: '3 + 3 \cdot 16 = 3 + 48 = 51'
final: '3 + 3 \cdot 16 = 51\ \text{atomów C}'
result: 'Jedna cząsteczka tripalmitynianu glicerolu zawiera aż $51$ atomów węgla.'
```

```reveal
title: Zadanie 2 – dwie zagadki z kuchni
prompt: 'Odpowiedz krótko na dwa pytania: a) Dlaczego do sałatki ze świeżej marchewki i szpinaku warto dodać łyżeczkę oliwy z oliwek? b) Kuba upuścił na kartkę papieru kroplę bezbarwnej cieczy – nie wie, czy to woda, czy bezbarwny olej. Jak to sprawdzić bez wąchania i próbowania?'
hint: 'a) Przypomnij sobie cztery litery witamin związanych z tłuszczami. b) Co dzieje się z wodą na papierze po kilkunastu minutach, a co z tłuszczem?'
answer: 'a) Marchewka i szpinak dostarczają ważnych związków i witamin rozpuszczalnych w tłuszczach (m.in. beta-karotenu – prowitaminy **A**, a także witamin **E** i **K**). Dodatek oliwy sprawia, że organizm może te witaminy rozpuścić i skutecznie wchłonąć. b) Wystarczy zostawić kartkę do wyschnięcia (albo lekko ją ogrzać nad kaloryferem). Kropla **wody** całkowicie wyparuje i ślad zniknie, a **olej** pozostawi trwałą, półprzezroczystą, tłustą plamę.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: tłuszcze jako estry glicerolu'
questions:
  - question: 'Z jakich dwóch rodzajów substancji powstaje cząsteczka tłuszczu?'
    options:
      - text: 'z etanolu i kwasu octowego'
        feedback: 'Z etanolu i kwasu octowego powstaje octan etylu – lotny ester o zapachu owocowym, a nie tłuszcz.'
      - text: 'z glicerolu i kwasu siarkowego(VI)'
        feedback: 'Kwas siarkowy(VI) jest kwasem nieorganicznym, a tłuszcze zawierają reszty wyższych kwasów tłuszczowych.'
      - text: 'z jednej cząsteczki glicerolu i trzech cząsteczek wyższych kwasów tłuszczowych'
        correct: true
      - text: 'z trzech cząsteczek glicerolu i jednej cząsteczki kwasu stearynowego'
        feedback: 'Proporcja jest odwrotna: jedna cząsteczka glicerolu ma trzy grupy $-\text{OH}$, więc łączy się z trzema cząsteczkami kwasów tłuszczowych.'
    explanation: 'Tłuszcze to estry glicerolu (jednej cząsteczki z trzema grupami $-\text{OH}$) i trzech cząsteczek wyższych kwasów tłuszczowych. Produktem ubocznym są trzy cząsteczki wody.'
  - question: 'Dlaczego tłuszcze nienasycone (np. oliwa z oliwek) są w temperaturze pokojowej cieczami, podczas gdy tłuszcze nasycone (np. łój) są stałe?'
    options:
      - text: 'Wiązania podwójne $\text{C}=\text{C}$ tworzą w łańcuchach sztywne załamania („kolanka”), przez co cząsteczki nie mogą się ciasno ułożyć i słabiej się przyciągają.'
        correct: true
      - text: 'Tłuszcze nienasycone są rozpuszczone w wodzie.'
        feedback: 'Żaden tłuszcz nie rozpuszcza się w wodzie – decyduje budowa samych łańcuchów węglowodorowych.'
      - text: 'Tłuszcze nienasycone nie zawierają glicerolu.'
        feedback: 'Zarówno tłuszcze nasycone, jak i nienasycone są estrami glicerolu.'
      - text: 'Łańcuchy w tłuszczach nienasyconych mają tylko po $2$ atomy węgla.'
        feedback: 'Reszty kwasu oleinowego w oliwie mają aż po $18$ atomów węgla – dokładnie tyle samo co reszty kwasu stearynowego!'
    explanation: 'Wiązanie podwójne $\text{C}=\text{C}$ na stałe zagina łańcuch węglowodorowy. Zgięte cząsteczki mają mniej miejsc bliskiego styku, słabiej się przyciągają i topią w znacznie niższej temperaturze.'
  - question: 'Które z poniższych zestawień zawiera DWA poprawne wyjątki pokazujące, że pochodzenie tłuszczu nie zawsze decyduje o jego stanie skupienia?'
    options:
      - text: 'masło (zwierzęce, ciekłe) i oliwa z oliwek (roślinna, stała)'
        feedback: 'Jest odwrotnie: masło jest stałe, a oliwa z oliwek jest ciekła w temperaturze pokojowej.'
      - text: 'smalec (roślinny, stały) i olej rzepakowy (zwierzęcy, ciekły)'
        feedback: 'Smalec jest tłuszczem zwierzęcym, a olej rzepakowy – roślinnym.'
      - text: 'masło (zwierzęce, stałe) i olej słonecznikowy (roślinny, ciekły)'
        feedback: 'To przykłady typowe, a pytanie dotyczy wyjątków od reguły „roślinny = ciekły, zwierzęcy = stały”.'
      - text: 'olej kokosowy (roślinny, stały) i tran (zwierzęcy, ciekły)'
        correct: true
    explanation: 'Olej kokosowy i masło kakaowe są roślinne, ale stałe (dużo reszt nasyconych), natomiast tran jest tłuszczem zwierzęcym (z ryb morskich), ale ciekłym (bogatym w reszty nienasycone).'
  - question: 'Jaką właściwość fizyczną tłuszczów wykorzystuje się przy wywabianiu tłustych plam z ubrań za pomocą benzyny ekstrakcyjnej?'
    options:
      - text: 'Tłuszcze mają większą gęstość niż woda.'
        feedback: 'Tłuszcze mają mniejszą gęstość niż woda (pływają po jej powierzchni), a z plamami nie ma to związku.'
      - text: 'Tłuszcze nie rozpuszczają się w wodzie, ale dobrze rozpuszczają się w niepolarnych rozpuszczalnikach organicznych.'
        correct: true
      - text: 'Tłuszcze odbarwiają benzynę ekstrakcyjną.'
        feedback: 'Benzyna ekstrakcyjna po prostu rozpuszcza tłuszcz (zjawisko fizyczne) i nie ulega odbarwieniu.'
      - text: 'Tłuszcze natychmiast wyparowują po dotknięciu tkaniny.'
        feedback: 'Tłuszcze nie parują w temperaturze pokojowej – właśnie dlatego zostawiają trwałą plamę.'
    explanation: 'Tłuszcze mają niepolarne łańcuchy węglowodorowe, więc nie rozpuszczają się w polarnej wodzie, ale dobrze rozpuszczają się w niepolarnej benzynie ekstrakcyjnej.'
  - question: 'Do dwóch probówek z wodą bromową dodano osobno olej rzepakowy (probówka A) i stopiony tłuszcz nasycony (probówka B), po czym wstrząśnięto. Co zaobserwujesz?'
    options:
      - text: 'Woda bromowa odbarwi się w probówce A (z olejem rzepakowym), a w probówce B barwa pozostanie bez zmian.'
        correct: true
      - text: 'Woda bromowa odbarwi się wyłącznie w probówce B.'
        feedback: 'Tłuszcz nasycony ma same wiązania pojedyncze $\text{C}-\text{C}$ i nie przyłącza bromu.'
      - text: 'Obie probówki natychmiast się odbarwią.'
        feedback: 'Odbarwienie wymaga wiązań podwójnych $\text{C}=\text{C}$, obecnych tylko w tłuszczu nienasyconym.'
      - text: 'W obu probówkach tłuszcz rozpuści się całkowicie w wodzie bromowej.'
        feedback: 'Tłuszcze nie rozpuszczają się w wodzie ani w wodzie bromowej – reagują na granicy warstw podczas wstrząsania.'
    explanation: 'Olej rzepakowy jest tłuszczem nienasyconym – jego wiązania podwójne $\text{C}=\text{C}$ przyłączają brom $\text{Br}_2$, co powoduje odbarwienie wody bromowej.'
```

## Podsumowanie

- **Tłuszcze** to estry **glicerolu** i **wyższych kwasów tłuszczowych**. Jedna cząsteczka glicerolu (trzy grupy $-\text{OH}$) łączy się z trzema cząsteczkami kwasów tłuszczowych z wydzieleniem trzech cząsteczek wody.
- Tłuszcze dzielimy według **pochodzenia** (roślinne i zwierzęce), **stanu skupienia** (ciekłe i stałe) oraz **charakteru chemicznego** (nasycone i nienasycone). Pamiętaj o wyjątkach: olej kokosowy i masło kakaowe są roślinne i stałe, a tran jest zwierzęcy i ciekły.
- **Stan skupienia tłuszczu wynika z kształtu jego łańcuchów:** nasycone, proste łańcuchy układają się ciasno i tworzą ciała stałe, a wiązania podwójne $\text{C}=\text{C}$ w tłuszczach nienasyconych tworzą sztywne „kolanka”, osłabiając przyciąganie między cząsteczkami – dlatego oleje są ciekłe.
- Tłuszcze są nierozpuszczalne w wodzie, lżejsze od niej, rozpuszczają się w benzynie ekstrakcyjnej i zostawiają trwałą, półprzezroczystą plamę na bibule. W organizmie są zapasem energii, termoizolatorem, chronią narządy i rozpuszczają witaminy **A, D, E i K**.
- Tłuszcz nienasycony (np. olej rzepakowy) odróżnisz od nasyconego za pomocą **wody bromowej** (lub roztworu $\text{KMnO}_4$): tłuszcz nienasycony ją **odbarwia**, a nasycony – nie.
