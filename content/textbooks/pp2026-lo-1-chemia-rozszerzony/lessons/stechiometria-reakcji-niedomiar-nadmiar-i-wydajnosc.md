---
title: "Stechiometria reakcji: substrat w niedomiarze, zanieczyszczenia i wydajność procesu"
requirements: ["I.6", "I.7"]
minutes: 50
status: recenzja
goals:
  - zinterpretujesz zbilansowane równanie reakcji jakościowo i ilościowo (w ujęciu molowym i masowym),
  - wskażesz substrat w niedomiarze oraz obliczysz masę i liczbę moli produktu i nieprzereagowanego nadmiaru,
  - wykonasz obliczenia stechiometryczne z uwzględnieniem czystości próbki oraz wydajności reakcji (także w procesach dwuetapowych).
keywords: [stechiometria, substrat w niedomiarze, nadmiar substratu, czystość próbki, wydajność reakcji, proces wieloetapowy, prawo zachowania masy]
---

## Dlaczego z teoretycznych 100 g produktu w pracowni często dostajesz tylko 82 g?

Na papierze równanie reakcji działa idealnie: każdy atom substratu zamienia się w produkt, a odczynniki są idealnie czyste i zmieszane co do ułamka grama. W prawdziwym laboratorium i w przemyśle niemal nigdy tak nie jest. Jeden z substratów celowo dodaje się w nadmiarze, minerał zawiera zanieczyszczenia, reakcja bywa odwracalna, a część osadu zawsze zostaje na ściankach zlewki lub na sączku. Umiejętność policzenia tych efektów to serce stechiometrii maturalnej.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz odświeżyć bilansowanie masy w reakcji lub podstawy wydajności z poziomu podstawowego, wybierz odpowiednią kartę.
tabs:
  - label: Prawo zachowania masy
    text: 'W układzie zamkniętym łączna masa substratów przed reakcją jest dokładnie równa łącznej masie produktów (i ewentualnego nadmiaru substratu) po reakcji.'
    link: /lekcja/pp2025-sp-7-chemia/prawo-zachowania-masy-i-stalosci-skladu
    linkLabel: Wróć do prawa zachowania masy (klasa VII)
  - label: Stechiometria podstawowa
    text: 'Współczynniki stechiometryczne w zbilansowanym równaniu mówią o stosunku liczby moli reagujących substancji.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: Wróć do stechiometrii (zakres podstawowy)
  - label: Wydajność w laboratorium
    text: 'Wydajność $W$ porównuje masę rzeczywiście wyizolowanego produktu z maksymalną masą teoretyczną.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/stezenie-procentowe-i-wydajnosc
    linkLabel: Wróć do wydajności reakcji (zakres podstawowy)
```

## Interpretacja ilościowa równania i prawo zachowania masy

Rozważ zbilansowane równanie syntezy chlorku glinu:

$$
2\,\text{Al} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{AlCl}_3
$$

Ten krótki zapis zawiera naraz trzy warstwy informacji:
- **jakościową**: glin reaguje z chlorem, tworząc chlorek glinu;
- **molową**: $2\ \text{mole}$ atomów $\text{Al}$ reagują z $3\ \text{molami}$ cząsteczek $\text{Cl}_2$, dając $2\ \text{mole}$ $\text{AlCl}_3$;
- **masową** ($M_{\text{Al}} = 27$, $M_{\text{Cl}_2} = 71$, $M_{\text{AlCl}_3} = 133{,}5\ \text{g/mol}$): $2 \cdot 27\ \text{g} = 54\ \text{g}\ \text{Al}$ reaguje z $3 \cdot 71\ \text{g} = 213\ \text{g}\ \text{Cl}_2$, tworząc $2 \cdot 133{,}5\ \text{g} = 267\ \text{g}\ \text{AlCl}_3$.

Sprawdź bilans masy: $54\ \text{g} + 213\ \text{g} = 267\ \text{g}$. W żadnej reakcji chemicznej atomy nie giną ani nie powstają z niczego.

```callout
kind: wskazowka
title: 'Obowiązkowe doświadczenie: porównanie masy substratów i produktów'
text: |
  1. **Reakcja strąceniowa w układzie otwartym**: na wadze postaw zlewki z roztworami $\text{BaCl}_2$ i $\text{Na}_2\text{SO}_4$, zanotuj łączną masę, po czym zlej roztwory razem. Wytrąci się biały osad $\text{BaSO}_4$, ale wskazanie wagi **nie ulegnie zmianie**.
  2. **Reakcja z wydzieleniem gazu** ($\text{CaCO}_3 + 2\,\text{HCl} \rightarrow \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$): w **otwartej** kolbie wskazanie wagi spadnie o masę ulatniającego się $\text{CO}_2$. Jeśli jednak na szyjkę kolby przed reakcją założysz szczelny balonik, który zbierze gaz (**układ zamknięty**), masa układu pozostanie stała (z dokładnością do siły wyporu powietrza działającej na napompowany balonik).
```

## Substrat w niedomiarze (limitujący) i obliczanie nadmiaru

Gdy w zadaniu podano ilości **obu** (lub więcej) substratów, niemal na pewno nie zostały one zmieszane w dokładnym stosunku stechiometrycznym. Reakcja zatrzyma się w chwili całkowitego wyczerpania jednego z nich – tego, którego „starczy na krócej”. Nazywasz go **substratem w niedomiarze (limitującym)**.

Zobacz to najpierw na drobinach – w tej samej reakcji i na tych samych liczbach co w przykładzie 1:

```scene
model: chemia/stechiometria-niedomiar
title: 'Porcje reakcji glinu z chlorem: który substrat skończy się pierwszy?'
caption: 'Jedna drobina na rysunku to umownie 0,05 mol. Jedna porcja reakcji to tyle drobin, ile mówią współczynniki: 2 atomy glinu i 3 cząsteczki chloru. Zmień ilości substratów suwakami i przełączaj etapy.'
height: 500
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: przed }, { value: 1, label: porcje }, { value: 2, label: po reakcji }]
  - { id: nAl, label: 'Glin', type: slider, min: 0.1, max: 0.8, step: 0.1, value: 0.6, unit: mol }
  - { id: nCl2, label: 'Chlor', type: slider, min: 0.15, max: 0.9, step: 0.15, value: 0.75, unit: mol }
steps:
  - title: Kogo jest więcej?
    text: '$16{,}2\ \text{g}$ glinu i $53{,}25\ \text{g}$ chloru to $0{,}60\ \text{mol}$ Al i $0{,}75\ \text{mol}$ $\text{Cl}_2$ – na rysunku $12$ atomów i $15$ cząsteczek. Chloru jest więcej i w gramach, i w molach.'
    state: { etap: 0, nAl: 0.6, nCl2: 0.75 }
  - title: Reakcja idzie porcjami
    text: 'Współczynniki równania mówią, ile drobin wchodzi w jedną porcję reakcji: $2$ atomy Al i $3$ cząsteczki $\text{Cl}_2$. Drobiny ustawiają się w kolumny – każda pełna kolumna to jedna porcja.'
    state: { etap: 1, nAl: 0.6, nCl2: 0.75 }
  - title: Liczba porcji to n/ν
    text: 'Glinu starczy na $\frac{0{,}60}{2} = 0{,}30\ \text{mol}$ porcji (6 kolumn), chloru – tylko na $\frac{0{,}75}{3} = 0{,}25\ \text{mol}$ (5 kolumn). W szóstej kolumnie glin czeka na chlor, którego już nie ma: w niedomiarze jest chlor, choć ma więcej moli.'
    state: { etap: 1, nAl: 0.6, nCl2: 0.75 }
  - title: Po reakcji zostaje nadmiar
    text: 'Każda pełna porcja daje $2$ drobiny $\text{AlCl}_3$ – razem $0{,}50\ \text{mol}$, czyli $66{,}75\ \text{g}$. Zostają $2$ atomy glinu: $0{,}10\ \text{mol}$ ($2{,}70\ \text{g}$) nadmiaru. Masa przed reakcją i po niej jest taka sama.'
    state: { etap: 2, nAl: 0.6, nCl2: 0.75 }
  - title: Stosunek stechiometryczny
    text: 'Przy $0{,}90\ \text{mol}$ chloru oba substraty dają po $6$ porcji, bo $n_{\text{Al}} : n_{\text{Cl}_2} = 0{,}60 : 0{,}90 = 2 : 3$. Wtedy żaden substrat nie zostaje.'
    state: { etap: 2, nAl: 0.6, nCl2: 0.9 }
  - title: Twoja kolej
    text: 'Ustaw $0{,}80\ \text{mol}$ glinu i $0{,}90\ \text{mol}$ chloru. Policz $q = \frac{n}{\nu}$ dla obu substratów i przewidź, ile moli produktu powstanie i co zostanie. Sprawdź, przełączając etapy.'
    state: { etap: 0, nAl: 0.8, nCl2: 0.9 }
parts:
  - id: glin
    name: Glin
    text: 'Atomy glinu; jedna drobina na rysunku to $0{,}05\ \text{mol}$.'
  - id: chlor
    name: Chlor
    text: 'Cząsteczki $\text{Cl}_2$ – po dwa atomy chloru.'
  - id: porcje
    name: Porcje reakcji
    text: 'Kolumny: jedna porcja to $2$ atomy Al i $3$ cząsteczki $\text{Cl}_2$. Przerywane kółka pokazują brakującego partnera w niepełnej porcji.'
  - id: produkt
    name: Chlorek glinu
    text: 'Drobiny $\text{AlCl}_3$ – po dwie z każdej pełnej porcji.'
  - id: rachunek
    name: Rachunek
    text: 'Liczby z modelu: $n = \frac{m}{M}$, liczba porcji $q = \frac{n}{\nu}$, produkt z substratu w niedomiarze, nadmiar i bilans masy.'
```

```callout
kind: zapamietaj
title: 'Niezawodny test substratu limitującego – zawsze dziel przez współczynnik!'
text: |
  Nigdy nie zgaduj niedomiaru po samej masie ani nawet po samej liczbie moli substratu! Dla każdego substratu oblicz iloraz liczby moli przez jego współczynnik stechiometryczny $\nu$:

  $q_i = \frac{n_i}{\nu_i}$

  - Substrat o **mniejszej** wartości $\frac{n_i}{\nu_i}$ jest w **niedomiarze** – to WYŁĄCZNIE z jego ilości obliczasz ilość produktu i ilość przereagowanego drugiego substratu.
  - Ilość nieprzereagowanego nadmiaru obliczasz z różnicy: $n_{\text{nadm}} = n_{\text{pocz}} - n_{\text{przereag}}$.
```

Zobacz, dlaczego samo porównanie mas albo moli potrafi zmylić – w poniższym przykładzie chlor ma i ponad trzykrotnie większą masę, i większą liczbę moli niż glin, a mimo to właśnie chlor kończy się pierwszy!

```derivation
title: 'Przykład 1 – identyfikacja niedomiaru i obliczanie nieprzereagowanego nadmiaru'
intro: 'Zmieszano $16{,}2\ \text{g}$ glinu z $53{,}25\ \text{g}$ chloru i przeprowadzono reakcję $2\,\text{Al} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{AlCl}_3$ z wydajnością $100\%$. Wskaż substrat w niedomiarze, oblicz masę otrzymanego $\text{AlCl}_3$ oraz masę nieprzereagowanego nadmiaru.'
task: 'm_{\text{Al}} = 16{,}2\ \text{g},\; m_{\text{Cl}_2} = 53{,}25\ \text{g} \;\longrightarrow\; m_{\text{AlCl}_3} = ?,\; m_{\text{nadm}} = ?'
idea: 'Przelicz obie masy na mole, porównaj ilorazy $n / \nu$, a wszystkie dalsze rachunki oprzyj na substracie o mniejszym ilorazie.'
steps:
  - eq: 'n_{\text{Al}} = \frac{16{,}2\ \text{g}}{27\ \text{g/mol}} = 0{,}60\ \text{mol}, \qquad n_{\text{Cl}_2} = \frac{53{,}25\ \text{g}}{71\ \text{g/mol}} = 0{,}75\ \text{mol}'
    op: 'Obliczamy ilorazy $n / \nu$ zgodnie ze współczynnikami $2$ dla $\text{Al}$ i $3$ dla $\text{Cl}_2$'
    why: 'Każde $2\ \text{mole}$ glinu wymagają aż $3\ \text{moli}$ chloru – dzielenie przez współczynnik sprowadza oba substraty do liczby „porcji reakcji”.'
  - eq: 'q_{\text{Al}} = \frac{0{,}60\ \text{mol}}{2} = 0{,}30\ \text{mol}, \qquad q_{\text{Cl}_2} = \frac{0{,}75\ \text{mol}}{3} = 0{,}25\ \text{mol}'
    op: 'Porównujemy ilorazy: $0{,}25 < 0{,}30$, więc $\text{Cl}_2$ jest w niedomiarze'
  - eq: 'n_{\text{AlCl}_3} = \frac{2}{3} \cdot n_{\text{Cl}_2} = \frac{2}{3} \cdot 0{,}75\ \text{mol} = 0{,}50\ \text{mol}'
    op: 'Przeliczamy mole produktu na masę ($M_{\text{AlCl}_3} = 133{,}5\ \text{g/mol}$)'
  - eq: 'm_{\text{AlCl}_3} = 0{,}50\ \text{mol} \cdot 133{,}5\ \text{g/mol} = 66{,}75\ \text{g}'
    op: 'Obliczamy, ile moli glinu przereagowało z całym chlorem'
  - eq: 'n_{\text{Al, zużyty}} = \frac{2}{3} \cdot 0{,}75\ \text{mol} = 0{,}50\ \text{mol}'
    op: 'Wyznaczamy nieprzereagowany nadmiar glinu i jego masę'
  - eq: 'n_{\text{Al, nadm}} = 0{,}60\ \text{mol} - 0{,}50\ \text{mol} = 0{,}10\ \text{mol} \implies m_{\text{Al, nadm}} = 0{,}10\ \text{mol} \cdot 27\ \text{g/mol} = 2{,}70\ \text{g}'
final: 'm_{\text{AlCl}_3} = 66{,}75\ \text{g}, \quad m_{\text{Al, nadm}} = 2{,}70\ \text{g}'
result: 'Sprawdzenie prawem zachowania masy: przed reakcją $16{,}20 + 53{,}25 = 69{,}45\ \text{g}$, po reakcji $66{,}75 + 2{,}70 = 69{,}45\ \text{g}$ – bilans zgadza się co do setnej grama.'
```

## Zanieczyszczenia próbki (czystość substratu)

Surowce mineralne (np. wapień, piryt, ruda żelaza) i odczynniki techniczne niemal zawsze zawierają **zanieczyszczenia** (skałę płonną, balast), które nie biorą udziału w reakcji. Jeśli próbka o masie $m_{\text{próbki}}$ ma czystość $p\%$ (czyli zawiera $z\% = 100\% - p\%$ zanieczyszczeń), to masa czystego substratu wynosi:

$$
m_{\text{czystego}} = m_{\text{próbki}} \cdot \frac{p\%}{100\%}
$$

Do równania reakcji wstawiasz **wyłącznie** $m_{\text{czystego}}$ (lub $n_{\text{czystego}}$). Gdy zadanie jest „od końca” – czyli pytasz, jaką masę zanieczyszczonego surowca trzeba odważyć, aby dostarczyć wymaganą masę czystego składnika – dzielisz przez ułamek czystości:

$$
m_{\text{próbki}} = \frac{m_{\text{czystego}}}{p\%} \cdot 100\%
$$

Zawsze wykonaj szybki test logiczny: masa zanieczyszczonej próbki musi być **większa** niż masa zawartego w niej czystego składnika.

## Wydajność reakcji i procesy wieloetapowe

Nawet gdy odważysz czysty substrat, rzeczywista ilość wyizolowanego produktu $m_{\text{rzecz}}$ (lub $n_{\text{rzecz}}$) jest zwykle mniejsza od obliczonej z równania ilości teoretycznej $m_{\text{teor}}$ (lub $n_{\text{teor}}$).

```callout
kind: definicja
title: Wydajność reakcji chemicznej
text: |
  **Wydajność reakcji** $W$ określa, jaka część produktu teoretycznego została rzeczywiście otrzymana:

  $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\% = \frac{n_{\text{rzecz}}}{n_{\text{teor}}} \cdot 100\%$

  Główne przyczyny wydajności niższej niż $100\%$:
  - **odwracalność reakcji** (ustalenie stanu równowagi zanim substraty przereagują do końca),
  - **reakcje uboczne** zużywające część substratów na inne produkty,
  - **straty mechaniczne** podczas sączenia, dekantacji, suszenia i przenoszenia produktu.
```

W laboratorium uczniowskim bada się wydajność reakcji np. w dwuetapowej syntezie tlenku miedzi(II) $\text{CuO}$ z pięciowodnego siarczanu(VI) miedzi(II) i roztworu $\text{NaOH}$ (obowiązkowe doświadczenie nr 2):

$$
\text{CuSO}_4 + 2\,\text{NaOH} \longrightarrow \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4
$$

$$
\text{Cu(OH)}_2 \xrightarrow{\;T\;} \text{CuO}\downarrow + \text{H}_2\text{O}
$$

Prześledź etapy tej syntezy w scenie poniżej i zwróć uwagę, w których momentach pojawiają się realne straty obniżające wydajność poniżej $100\%$.

```scene
model: chemia/synteza-i-wydajnosc
title: 'Obowiązkowe doświadczenie: synteza tlenku miedzi(II) i pomiar wydajności'
caption: 'Liczby z pracowni: 6,28 g CuSO₄·5H₂O (w niedomiarze), 25,0 g roztworu NaOH 10% (w nadmiarze), pusty sączek 0,64 g. Pasek u dołu pokazuje teoretyczną i rzeczywistą masę CuO. Kliknij kółko etapu albo „Dalej”.'
height: 480
start: steps
params: { widok: linia, przyklad: lab, etap: 1 }
controls:
  - { id: etap, label: Etap syntezy, type: slider, min: 1, max: 7, step: 1, value: 1 }
steps:
  - title: Ważenie sączka i hydratu
    text: 'Najpierw pusty, suchy sączek ($0{,}64\ \text{g}$), potem $6{,}28\ \text{g}$ kryształów $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ – tyle potrzeba na teoretyczne $2{,}00\ \text{g}$ $\text{CuO}$, z uwzględnieniem masy wody krystalizacyjnej.'
    state: { etap: 1 }
  - title: Dwa roztwory
    text: 'Kryształy rozpuszczamy w $34\ \text{cm}^3$ wody destylowanej. W odważce jest $\frac{6{,}28}{249{,}5} = 0{,}0252\ \text{mol}$ $\text{CuSO}_4$, a w $25{,}0\ \text{g}$ roztworu $\text{NaOH}$ ($10\%$) – $0{,}0625\ \text{mol}$ $\text{NaOH}$. Test niedomiaru: $\frac{0{,}0252}{1} < \frac{0{,}0625}{2} = 0{,}0313$, więc w niedomiarze jest siarczan miedzi(II), a $\text{NaOH}$ ma ok. $24\%$ zapasu. Okulary i rękawice obowiązkowo.'
    state: { etap: 2 }
  - title: Niebieski osad
    text: 'Roztwór $\text{NaOH}$ wlewamy powoli przy ciągłym mieszaniu. Wytrąca się niebieski, galaretowaty osad $\text{Cu(OH)}_2$.'
    state: { etap: 3 }
  - title: Ogrzewanie i kontrola kompletności strącania
    text: 'W $70$–$90\,^\circ\text{C}$ osad rozkłada się na czarny, ciężki $\text{CuO}$. Kropla $\text{NaOH}$ dodana do klarownej cieczy znad osadu nie powoduje zmętnienia – to dowód, że $\text{Cu}^{2+}$ był substratem w niedomiarze i przereagował całkowicie.'
    focus: aparatura
    state: { etap: 4 }
  - title: Dekantacja i sączenie – główne źródło strat
    text: 'Zlewamy ciecz znad osadu i przenosimy $\text{CuO}$ na zważony sączek. Osad pozostający na ściankach zlewki i bagietce powoduje ubytek masy rzeczywistej.'
    focus: masa
    state: { etap: 5 }
  - title: Przemywanie do pH 7
    text: 'Przemywamy osad małymi porcjami ciepłej wody destylowanej do obojętnego odczynu przesączu. Pozostawienie nieusuniętych soli ($\text{NaOH}$, $\text{Na}_2\text{SO}_4$) sztucznie zawyżyłoby masę produktu!'
    state: { etap: 6 }
  - title: Suszenie do stałej masy i wydajność
    text: 'Suchy sączek z osadem waży $2{,}46\ \text{g}$, więc $m_{\text{rzecz}} = 2{,}46 - 0{,}64 = 1{,}82\ \text{g}$. Wydajność procesu: $W = \frac{1{,}82}{2{,}00} \cdot 100\% = 91{,}0\%$.'
    focus: wydajnosc
    state: { etap: 7 }
parts:
  - id: etapy
    name: Etapy syntezy
    text: 'Siedem etapów laboratoryjnych – od ważenia sączka i odczynników do wyznaczenia wydajności.'
  - id: aparatura
    name: Stanowisko
    text: 'Waga, zlewki, płyta grzejna, lejek z sączkiem i tryskawka. Barwy zmieniają się od błękitnej ($\text{Cu}^{2+}$), przez niebieską ($\text{Cu(OH)}_2$), po czarną ($\text{CuO}$).'
  - id: dane
    name: Liczby etapu
    text: 'Masy i objętości z bilansu stechiometrycznego oraz z pomiarów; na różowo zaznaczono źródła strat.'
  - id: masa
    name: Pasek masy
    text: 'Cały pasek to $m_{\text{teor}} = 2{,}00\ \text{g}$ $\text{CuO}$. Kreskowana część odpowiada stratom mechanicznym ($0{,}18\ \text{g}$).'
  - id: wydajnosc
    name: Wydajność
    text: '$W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$; masę produktu wyznaczasz dopiero po odjęciu masy pustego sączka.'
```

```derivation
title: 'Przykład 2 – zanieczyszczony surowiec i wydajność (obliczenia „w przód”)'
intro: 'Próbkę $250\ \text{g}$ wapienia zawierającego $80\%$ masowych czystego $\text{CaCO}_3$ poddano termicznemu rozkładowi ($\text{CaCO}_3 \xrightarrow{T} \text{CaO} + \text{CO}_2\uparrow$) z wydajnością $85\%$. Oblicz masę otrzymanego tlenku wapnia $\text{CaO}$ ($M_{\text{CaCO}_3} = 100\ \text{g/mol}$, $M_{\text{CaO}} = 56\ \text{g/mol}$).'
task: 'm_{\text{wapienia}} = 250\ \text{g}\ (80\%\ \text{CaCO}_3),\; W = 85\% \;\longrightarrow\; m_{\text{CaO, rzecz}} = ?'
idea: 'Najpierw wyodrębnij masę czystego $\text{CaCO}_3$, policz z równania masę teoretyczną $\text{CaO}$, a na końcu uwzględnij wydajność $85\%$.'
steps:
  - eq: 'm_{\text{CaCO}_3} = 250\ \text{g} \cdot \frac{80\%}{100\%} = 200\ \text{g}'
    op: 'Przeliczamy masę czystego węglanu wapnia na mole'
  - eq: 'n_{\text{CaCO}_3} = \frac{200\ \text{g}}{100\ \text{g/mol}} = 2{,}00\ \text{mol}'
    op: 'Ze stechiometrii $1:1$ odczytujemy teoretyczną liczbę moli i masę $\text{CaO}$'
  - eq: 'n_{\text{CaO, teor}} = 2{,}00\ \text{mol} \implies m_{\text{CaO, teor}} = 2{,}00\ \text{mol} \cdot 56\ \text{g/mol} = 112\ \text{g}'
    op: 'Uwzględniamy wydajność procesu $W = 85\%$'
    why: 'Szukamy masy rzeczywiście otrzymanego produktu, więc wynik musi być mniejszy od teoretycznego – mnożymy przez $0{,}85$.'
  - eq: 'm_{\text{CaO, rzecz}} = 112\ \text{g} \cdot 0{,}85 = 95{,}2\ \text{g}'
final: 'm_{\text{CaO, rzecz}} = 95{,}2\ \text{g}'
```

### Procesy wieloetapowe: wydajność całkowita W = W₁ · W₂

W przemyśle chemicznym końcowy produkt powstaje zwykle w ciągu kilku kolejnych reakcji ($A \xrightarrow{W_1} B \xrightarrow{W_2} C$). Jeśli pierwszy etap zachodzi z wydajnością $W_1$, a drugi z wydajnością $W_2$, to w drugim etapie przereaguje tylko ułamek $W_2$ produktu pośredniego, którego wcześniej powstał ułamek $W_1$. Dlatego **wydajności etapów mnożymy** (jako ułamki dziesiętne):

$$
W_{\text{całk}} = W_1 \cdot W_2
$$

```callout
kind: uwaga
title: 'Wydajności etapów nigdy nie uśredniasz!'
text: |
  Jeśli etap I ma wydajność $80\%$ ($0{,}80$), a etap II ma wydajność $75\%$ ($0{,}75$), to wydajność całkowita wynosi:
  $W_{\text{całk}} = 0{,}80 \cdot 0{,}75 = 0{,}60 = 60\%$ (a **nie** średnia arytmetyczna $77{,}5\%$!). W procesie wieloetapowym straty kumulują się na każdym kolejnym stopniu.
```

Przeanalizuj zadanie „od końca”, które łączy proces dwuetapowy z zanieczyszczonym surowcem.

```derivation
title: 'Przykład 3 – synteza dwuetapowa i obliczenia „od końca”'
intro: 'Tlenek siarki(VI) otrzymuje się z siarki w procesie dwuetapowym: etap I $\text{S} + \text{O}_2 \rightarrow \text{SO}_2$ ($W_1 = 80\%$) oraz etap II $2\,\text{SO}_2 + \text{O}_2 \xrightarrow{\text{V}_2\text{O}_5} 2\,\text{SO}_3$ ($W_2 = 75\%$). Jaką masę siarki o czystości $96\%$ należy zużyć, aby otrzymać $288\ \text{g}$ tlenku siarki(VI)? ($M_{\text{S}} = 32\ \text{g/mol}$, $M_{\text{SO}_3} = 80\ \text{g/mol}$).'
task: 'm_{\text{SO}_3, \text{rzecz}} = 288\ \text{g},\; W_1 = 80\%,\; W_2 = 75\%,\; p_{\text{S}} = 96\% \;\longrightarrow\; m_{\text{próbki S}} = ?'
idea: 'Wyznacz wydajność całkowitą $W = W_1 \cdot W_2$, podziel rzeczywistą liczbę moli produktu przez $W$, aby uzyskać potrzebną liczbę moli siarki (z bilansu pierwiastka S jest to $1:1$), a potem podziel masę czystej siarki przez czystość $0{,}96$.'
steps:
  - eq: 'W_{\text{całk}} = W_1 \cdot W_2 = 0{,}80 \cdot 0{,}75 = 0{,}60 = 60\%'
    op: 'Obliczamy rzeczywistą liczbę moli oczekiwanego produktu $\text{SO}_3$'
  - eq: 'n_{\text{SO}_3, \text{rzecz}} = \frac{288\ \text{g}}{80\ \text{g/mol}} = 3{,}60\ \text{mol}'
    op: 'Wyznaczamy teoretyczną liczbę moli $\text{SO}_3$, którą musielibyśmy zaplanować przy stratach $40\%$'
    why: 'Skoro $n_{\text{rzecz}} = W_{\text{całk}} \cdot n_{\text{teor}}$, to szukając zapotrzebowania na substrat dzielimy przez $W_{\text{całk}}$ – musimy użyć więcej surowca, aby zrekompensować straty.'
  - eq: 'n_{\text{SO}_3, \text{teor}} = \frac{3{,}60\ \text{mol}}{0{,}60} = 6{,}00\ \text{mol}'
    op: 'Z bilansu atomów siarki ($\text{S} \rightarrow \text{SO}_2 \rightarrow \text{SO}_3$) wyznaczamy masę czystej siarki'
  - eq: 'n_{\text{S, czystej}} = 6{,}00\ \text{mol} \implies m_{\text{S, czystej}} = 6{,}00\ \text{mol} \cdot 32\ \text{g/mol} = 192\ \text{g}'
    op: 'Uwzględniamy czystość surowca ($96\%$)'
  - eq: 'm_{\text{próbki}} = \frac{192\ \text{g}}{0{,}96} = 200\ \text{g}'
final: 'm_{\text{próbki}} = 200\ \text{g}'
result: 'Aby wyprodukować $288\ \text{g}$ $\text{SO}_3$, potrzeba dokładnie $200\ \text{g}$ siarki o czystości $96\%$ ($192\ \text{g}$ czystej siarki).'
```

Sprawdź, czy dobrze rozróżniasz, kiedy w zadaniach mnożyć, a kiedy dzielić przez wydajność i czystość!

```match
title: 'Mnożyć czy dzielić? Dobierz właściwą operację'
pairs:
  - left: 'Masz $m_{\text{teor}}$ produktu i wydajność $W$, szukasz $m_{\text{rzecz}}$ produktu'
    right: 'Pomnóż przez $W$ (jako ułamek dziesiętny)'
  - left: 'Masz $m_{\text{rzecz}}$ produktu i wydajność $W$, szukasz potrzebnego substratu'
    right: 'Podziel ilość produktu przez $W$ (substratu trzeba więcej)'
  - left: 'Masz masę zanieczyszczonej rudy i jej czystość $p$, szukasz czystego składnika'
    right: 'Pomnóż masę rudy przez $p$'
  - left: 'Znasz masę czystego składnika, szukasz masy zanieczyszczonej rudy o czystości $p$'
    right: 'Podziel masę czystego składnika przez $p$ (rudy trzeba więcej)'
```

```order
title: Algorytm rozwiązywania złożonego zadania stechiometrycznego
task: 'Ułóż etapy postępowania w zadaniu z zanieczyszczonym substratem, niedomiarem i wydajnością.'
items:
  - 'Zapisanie i zbilansowanie równania reakcji chemicznej.'
  - 'Wyznaczenie mas czystych substratów (po odjęciu zanieczyszczeń) i przeliczenie ich na mole.'
  - 'Porównanie ilorazów $n_i / \nu_i$ w celu wskazania substratu w niedomiarze (limitującego).'
  - 'Obliczenie teoretycznej ilości produktu wyłącznie z substratu limitującego.'
  - 'Uwzględnienie wydajności reakcji $W$ w celu wyznaczenia rzeczywistej ilości produktu.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – synteza azotku magnezu z nadmiarem jednego substratu'
prompt: 'Ogrzano $14{,}4\ \text{g}$ magnezu z $8{,}4\ \text{g}$ azotu w reakcji $3\,\text{Mg} + \text{N}_2 \longrightarrow \text{Mg}_3\text{N}_2$ (wydajność $100\%$). Oblicz masę otrzymanego azotku magnezu oraz masę nieprzereagowanego substratu ($M_{\text{Mg}} = 24$, $M_{\text{N}_2} = 28$, $M_{\text{Mg}_3\text{N}_2} = 100\ \text{g/mol}$).'
hint: 'Zamień obie masy na mole i porównaj $n_{\text{Mg}}/3$ z $n_{\text{N}_2}/1$.'
idea: 'Wyznacz ilorazy $n / \nu$ dla obu substratów, policz masę produktu z substratu limitującego, a na końcu odejmij zużyty azot od jego masy początkowej.'
steps:
  - eq: 'n_{\text{Mg}} = \frac{14{,}4\ \text{g}}{24\ \text{g/mol}} = 0{,}60\ \text{mol}, \qquad n_{\text{N}_2} = \frac{8{,}4\ \text{g}}{28\ \text{g/mol}} = 0{,}30\ \text{mol}'
    op: 'Porównujemy $n / \nu$ dla obu substratów'
  - eq: 'q_{\text{Mg}} = \frac{0{,}60}{3} = 0{,}20\ \text{mol}, \qquad q_{\text{N}_2} = \frac{0{,}30}{1} = 0{,}30\ \text{mol} \implies \text{Mg w niedomiarze}'
    op: 'Obliczamy ilość powstałego $\text{Mg}_3\text{N}_2$ z magnezu'
  - eq: 'n_{\text{Mg}_3\text{N}_2} = \frac{1}{3} \cdot 0{,}60\ \text{mol} = 0{,}20\ \text{mol} \implies m_{\text{Mg}_3\text{N}_2} = 0{,}20\ \text{mol} \cdot 100\ \text{g/mol} = 20{,}0\ \text{g}'
    op: 'Obliczamy nieprzereagowany nadmiar azotu'
  - eq: 'n_{\text{N}_2, \text{nadm}} = 0{,}30\ \text{mol} - 0{,}20\ \text{mol} = 0{,}10\ \text{mol} \implies m_{\text{N}_2, \text{nadm}} = 0{,}10\ \text{mol} \cdot 28\ \text{g/mol} = 2{,}8\ \text{g}'
final: 'm_{\text{Mg}_3\text{N}_2} = 20{,}0\ \text{g}, \quad m_{\text{N}_2, \text{nadm}} = 2{,}8\ \text{g}'
result: 'Sprawdzenie: $14{,}4 + 8{,}4 = 22{,}8\ \text{g}$ przed reakcją i $20{,}0 + 2{,}8 = 22{,}8\ \text{g}$ po reakcji.'
```

```reveal
title: 'Zadanie 2 – obliczanie wydajności przy substracie w niedomiarze'
prompt: 'Ogrzano mieszaninę $16{,}8\ \text{g}$ sproszkowanego żelaza i $12{,}8\ \text{g}$ siarki ($\text{Fe} + \text{S} \longrightarrow \text{FeS}$), otrzymując $21{,}12\ \text{g}$ siarczku żelaza(II). Oblicz wydajność tej reakcji ($M_{\text{Fe}} = 56$, $M_{\text{S}} = 32$, $M_{\text{FeS}} = 88\ \text{g/mol}$).'
hint: 'Zanim obliczysz masę teoretyczną $\text{FeS}$, sprawdź, czy w niedomiarze jest żelazo, czy siarka.'
idea: 'Przelicz masy substratów na mole, z mniejszej liczby moli oblicz $m_{\text{FeS, teor}}$, a potem oblicz iloraz $m_{\text{rzecz}} / m_{\text{teor}} \cdot 100\%$.'
steps:
  - eq: 'n_{\text{Fe}} = \frac{16{,}8\ \text{g}}{56\ \text{g/mol}} = 0{,}30\ \text{mol}, \qquad n_{\text{S}} = \frac{12{,}8\ \text{g}}{32\ \text{g/mol}} = 0{,}40\ \text{mol}'
    op: 'Współczynniki wynoszą $1:1$, więc w niedomiarze jest żelazo ($0{,}30\ \text{mol}$)'
  - eq: 'n_{\text{FeS, teor}} = 0{,}30\ \text{mol} \implies m_{\text{FeS, teor}} = 0{,}30\ \text{mol} \cdot 88\ \text{g/mol} = 26{,}40\ \text{g}'
    op: 'Obliczamy wydajność reakcji'
  - eq: 'W = \frac{21{,}12\ \text{g}}{26{,}40\ \text{g}} \cdot 100\% = 80{,}0\%'
final: 'W = 80{,}0\%'
```

```reveal
title: 'Zadanie 3 – wyznaczanie zawartości tlenku w rudzie żelaza'
prompt: 'Z $400\ \text{g}$ rudy hematytowej (zawierającej $\text{Fe}_2\text{O}_3$ oraz niereagującą skałę płonną) otrzymano w wyniku redukcji tlenkiem węgla(II) ($\text{Fe}_2\text{O}_3 + 3\,\text{CO} \longrightarrow 2\,\text{Fe} + 3\,\text{CO}_2$) dokładnie $168\ \text{g}$ czystego żelaza przy wydajności procesu $75\%$. Oblicz zawartość procentową masową $\text{Fe}_2\text{O}_3$ w tej rudzie ($M_{\text{Fe}} = 56$, $M_{\text{Fe}_2\text{O}_3} = 160\ \text{g/mol}$).'
hint: 'Zacznij od końca: przelicz $168\ \text{g}$ żelaza na mole, podziel przez wydajność $0{,}75$, a dopiero potem ze współczynników $1:2$ znajdź liczbę moli $\text{Fe}_2\text{O}_3$.'
idea: 'Oblicz teoretyczną liczbę moli żelaza, wyznacz liczbę moli i masę $\text{Fe}_2\text{O}_3$ w rudzie, a na końcu podziel ją przez masę całej próbki rudy ($400\ \text{g}$).'
steps:
  - eq: 'n_{\text{Fe, rzecz}} = \frac{168\ \text{g}}{56\ \text{g/mol}} = 3{,}00\ \text{mol}'
    op: 'Dzielimy przez wydajność $0{,}75$, aby uzyskać teoretyczną liczbę moli Fe'
  - eq: 'n_{\text{Fe, teor}} = \frac{3{,}00\ \text{mol}}{0{,}75} = 4{,}00\ \text{mol}'
    op: 'Z równania $1\ \text{mol}\ \text{Fe}_2\text{O}_3 \to 2\ \text{mole}\ \text{Fe}$ wyznaczamy ilość tlenku'
  - eq: 'n_{\text{Fe}_2\text{O}_3} = \frac{1}{2} \cdot 4{,}00\ \text{mol} = 2{,}00\ \text{mol} \implies m_{\text{Fe}_2\text{O}_3} = 2{,}00\ \text{mol} \cdot 160\ \text{g/mol} = 320\ \text{g}'
    op: 'Obliczamy zawartość procentową $\text{Fe}_2\text{O}_3$ w $400\ \text{g}$ rudy'
  - eq: '\%\text{Fe}_2\text{O}_3 = \frac{320\ \text{g}}{400\ \text{g}} \cdot 100\% = 80{,}0\%'
final: '\%\text{Fe}_2\text{O}_3 = 80{,}0\%'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – niedomiar, czystość i wydajność'
questions:
  - question: 'W reakcji $\text{N}_2 + 3\,\text{H}_2 \longrightarrow 2\,\text{NH}_3$ zmieszano $4\ \text{mole}$ $\text{N}_2$ i $9\ \text{moli}$ $\text{H}_2$. Ile maksymalnie moli $\text{NH}_3$ może powstać?'
    options:
      - text: '$8\ \text{moli}$'
        feedback: 'To wynik policzony z azotu, który jest w nadmiarze – na $4\ \text{mole}$ $\text{N}_2$ potrzeba $12\ \text{moli}$ $\text{H}_2$.'
      - text: '$6\ \text{moli}$'
        correct: true
      - text: '$9\ \text{moli}$'
        feedback: 'Z $3\ \text{moli}$ $\text{H}_2$ powstają $2\ \text{mole}$ $\text{NH}_3$, nie $3$.'
      - text: '$13\ \text{moli}$'
        feedback: 'Liczba moli w reakcji gazowej nie musi być zachowana – zachowana jest liczba atomów i masa.'
    explanation: 'Porównujemy $n/\nu$: dla $\text{N}_2$ jest $4/1 = 4$, a dla $\text{H}_2$ jest $9/3 = 3$. Wodór jest w niedomiarze: $n_{\text{NH}_3} = \frac{2}{3} \cdot 9 = 6\ \text{moli}$ (zostanie $1\ \text{mol}$ nieprzereagowanego $\text{N}_2$).'
  - question: 'Dwuetapowa synteza przebiega z wydajnością $W_1 = 90\%$ w pierwszym etapie oraz $W_2 = 50\%$ w drugim etapie. Jaka jest całkowita wydajność procesu?'
    options:
      - text: '$70\%$'
        feedback: 'To średnia arytmetyczna, a wydajności kolejnych etapów zawsze mnożysz.'
      - text: '$45\%$'
        correct: true
      - text: '$40\%$'
        feedback: 'Wydajności nie odejmujesz od siebie.'
      - text: '$50\%$'
        feedback: 'Już w pierwszym etapie stracono $10\%$ materiału, więc w drugim powstaje $50\%$ z pozostałych $90\%$.'
    explanation: 'Wydajność całkowita to iloczyn wydajności poszczególnych etapów: $W = 0{,}90 \cdot 0{,}50 = 0{,}45 = 45\%$.'
  - question: 'Podczas syntezy $\text{CuO}$ z $\text{CuSO}_4$ i nadmiaru $\text{NaOH}$ nie przemyto dokładnie osadu na sączku i nie dosuszono go do stałej masy. Jak wpłynie to na obliczoną wydajność?'
    options:
      - text: 'Obliczona wydajność będzie sztucznie zawyżona (może nawet przekroczyć $100\%$).'
        correct: true
      - text: 'Obliczona wydajność będzie zaniżona.'
        feedback: 'Pozostała woda i nieusunięte sole zwiększają masę ważonego osadu, a nie zmniejszają.'
      - text: 'Nie wpłynie na wynik, bo woda nie jest produktem reakcji.'
        feedback: 'Waga mierzy łączną masę wszystkiego, co znajduje się na sączku – w tym wilgoci i zanieczyszczeń.'
      - text: 'Masa teoretyczna wzrośnie proporcjonalnie do masy wody.'
        feedback: 'Masa teoretyczna zależy wyłącznie od ilości substratu limitującego.'
    explanation: 'Niewypłukane sole ($\text{Na}_2\text{SO}_4$, $\text{NaOH}$) i wilgoć zawyżają zmierzoną masę $m_{\text{rzecz}}$, co prowadzi do błędnie zawyżonej wartości $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$.'
  - question: 'Aby otrzymać $56\ \text{g}$ $\text{CaO}$ ($1\ \text{mol}$) z prażenia wapienia o czystości $80\%$ (wydajność $100\%$), jaka masa tego wapienia jest potrzebna? ($M_{\text{CaCO}_3} = 100\ \text{g/mol}$)'
    options:
      - text: '$80\ \text{g}$'
        feedback: 'W $80\ \text{g}$ wapienia jest tylko $64\ \text{g}$ czystego $\text{CaCO}_3$ – za mało na $1\ \text{mol}$ produktu!'
      - text: '$100\ \text{g}$'
        feedback: 'Tyle wystarczyłoby czystego $\text{CaCO}_3$, ale wapień zawiera $20\%$ zanieczyszczeń.'
      - text: '$120\ \text{g}$'
        feedback: '$80\%$ z $120\ \text{g}$ to tylko $96\ \text{g}$ czystego $\text{CaCO}_3$.'
      - text: '$125\ \text{g}$'
        correct: true
    explanation: 'Potrzeba $100\ \text{g}$ czystego $\text{CaCO}_3$. Ponieważ stanowi on $80\%$ wapienia, to $m_{\text{wapienia}} = \frac{100\ \text{g}}{0{,}80} = 125\ \text{g}$.'
  - question: 'Z reakcji $2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}$ wynika, że z $10\ \text{g}$ wodoru i $64\ \text{g}$ tlenu powstanie ($M_{\text{H}_2} = 2$, $M_{\text{O}_2} = 32$, $M_{\text{H}_2\text{O}} = 18\ \text{g/mol}$, $W = 100\%$):'
    options:
      - text: '$90\ \text{g}$ wody i $0\ \text{g}$ nadmiaru'
        feedback: 'Na $10\ \text{g}$ wodoru ($5\ \text{moli}$) potrzeba aż $80\ \text{g}$ tlenu ($2{,}5\ \text{mola}$).'
      - text: '$74\ \text{g}$ wody'
        feedback: 'Nie można po prostu dodać mas substratów, bo zostały zmieszane niestechiometrycznie.'
      - text: '$72\ \text{g}$ wody i pozostanie $2\ \text{g}$ wodoru'
        correct: true
      - text: '$36\ \text{g}$ wody i pozostanie $32\ \text{g}$ tlenu'
        feedback: 'Z $2\ \text{moli}$ tlenu powstają $4\ \text{mole}$ wody ($72\ \text{g}$), a nie $2\ \text{mole}$.'
    explanation: 'Mamy $n_{\text{H}_2} = 5\ \text{moli}$ ($q = 2{,}5$) i $n_{\text{O}_2} = 2\ \text{mole}$ ($q = 2{,}0$). Tlen jest w niedomiarze: powstają $4\ \text{mole}$ wody ($72\ \text{g}$), zużywa się $4\ \text{mole}$ wodoru ($8\ \text{g}$), a pozostaje $1\ \text{mol}$ ($2\ \text{g}$) wodoru.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - Zbilansowane równanie reakcji określa stosunki molowe i masowe reagentów; w układzie zamkniętym całkowita masa substancji przed reakcją równa się ich masie po reakcji.
  - Substrat w **niedomiarze** (limitujący) ma najmniejszy iloraz $\frac{n_i}{\nu_i}$; zawsze z niego obliczasz ilość produktu i ilość przereagowanego drugiego substratu.
  - **Czystość próbki** wyznacza masę składnika aktywnego ($m_{\text{czysty}} = p \cdot m_{\text{próbki}}$), a **wydajność reakcji** porównuje produkt rzeczywisty z teoretycznym ($W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$).
  - W procesach wieloetapowych wydajności kolejnych etapów **mnożysz**: $W_{\text{całk}} = W_1 \cdot W_2 \cdot \dots$
```
