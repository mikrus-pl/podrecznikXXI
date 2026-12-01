---
title: "Rozpuszczalność i jej krzywe: nasycony czy nienasycony?"
requirements: ["V.4", "V.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest rozpuszczalność substancji i czym różni się od stężenia procentowego,'
  - 'sporządzisz wykres krzywej rozpuszczalności w wodzie w zależności od temperatury na podstawie tabeli danych,'
  - 'ocenisz na podstawie położenia punktu względem krzywej (albo z tabeli), czy roztwór jest nienasycony, nasycony, czy zawiera nadmiar nierozpuszczonego osadu,'
  - 'przewidzisz i obliczysz masę substancji, która wykrystalizuje podczas schładzania roztworu.'
keywords: [rozpuszczalność, krzywa rozpuszczalności, roztwór nasycony, roztwór nienasycony, osad, krystalizacja, temperatura]
---

## Ile cukru zmieści się w szklance herbaty?

Wsypujesz pierwszą łyżeczkę cukru do zimnej wody – po chwili znika. Drugą, trzecią, piątą – nadal się rozpuszczają. W końcu jednak kolejne kryształki opadają na dno i nie chcą zniknąć, choćby mieszać szklankę przez pół godziny. Woda osiągnęła swój **limit pojemności** dla cukru w tej temperaturze.

Gdyby teraz tę samą szklankę ostrożnie podgrzać, biały osad na dnie nagle się rozpuści – w gorącej wodzie zmieści się znacznie więcej cukru niż w zimnej! Z solą kuchenną jest inaczej: w gorącej wodzie rozpuszcza się jej prawie tyle samo co w zimnej. Jak chemicy opisują i porównują te limity dla różnych substancji?

## Czym dokładnie jest rozpuszczalność?

Żeby uczciwie porównać, jak dobrze rozpuszczają się różne substancje, chemicy ustalili wspólną miarę: zawsze biorą dokładnie **$100\ \text{g}$ czystej wody** i sprawdzają, ile maksymalnie gramów danej substancji zmieści się w niej w wybranej temperaturze.

```callout
kind: definicja
title: Rozpuszczalność (R)
text: '**Rozpuszczalność ($R$)** to maksymalna liczba gramów substancji, jaką można rozpuścić w **$100\ \text{g}$ rozpuszczalnika (wody)** w określonej temperaturze (a dla gazów – także pod określonym ciśnieniem), aby otrzymać **roztwór nasycony**.'
```

```callout
kind: uwaga
title: 'Nie myl rozpuszczalności ze stężeniem procentowym!'
text: '**Stężenie procentowe ($c_p$)** mówi o gramach substancji w **$100\ \text{g}$ całego roztworu**. **Rozpuszczalność ($R$)** mówi o gramach substancji w **$100\ \text{g}$ samej wody**! W tej jednej różnicy kryje się połowa sukcesu w całym dziale o roztworach.'
```

### Roztwór nienasycony, nasycony i z osadem

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Ile soli zmieści się w 100 g wody?'
caption: 'Zlewka ze 100 g wody, powiększenie drobin (każde kolorowe kółko to umownie jedna drobina soli) i wykres. Wartości w 0, 20, 40, 60 i 80 °C pochodzą z tabeli w tej lekcji, pozostałe – z tablic chemicznych.'
height: 460
params: { woda: 100 }
controls:
  - id: sol
    label: Substancja
    type: choice
    options: [{ value: NaCl, label: NaCl }, { value: KNO3, label: KNO₃ }, { value: CuSO4, label: CuSO₄ }]
  - { id: temperatura, label: Temperatura, type: slider, min: 0, max: 80, step: 10, value: 20, unit: '°C' }
  - { id: masa, label: Masa wsypanej substancji, type: slider, min: 0, max: 120, step: 1, value: 20, unit: g }
steps:
  - title: Roztwór nienasycony
    text: 'Do 100 g wody o temperaturze $20^\circ\text{C}$ wsypano **20 g** soli kuchennej. Wszystko się rozpuściło, na dnie nic nie leży. Limit to 36 g, więc zmieści się jeszcze 16 g.'
    state: { sol: NaCl, temperatura: 20, masa: 20 }
  - title: Roztwór nasycony
    text: 'Dokładnie **36 g** – woda jest „pełna”. Na wykresie punkt wszedł na zieloną linię: tyle właśnie wynosi rozpuszczalność $\text{NaCl}$ w $20^\circ\text{C}$.'
    state: { sol: NaCl, temperatura: 20, masa: 36 }
  - title: Roztwór nasycony z osadem
    text: 'Wsypano **45 g**. Rozpuściło się 36 g, a pozostałe 9 g leży na dnie jako osad. Ciecz nad osadem to roztwór nasycony. Punkt jest nad linią – gruba kreska między linią a punktem to właśnie osad.'
    state: { sol: NaCl, temperatura: 20, masa: 45 }
  - title: Podgrzewamy sól kuchenną
    text: 'W $80^\circ\text{C}$ limit dla $\text{NaCl}$ to 38,4 g – prawie tyle samo. Osadu ubyło niewiele: zielona linia jest niemal pozioma.'
    state: { sol: NaCl, temperatura: 80, masa: 45 }
  - title: Inna sól, ta sama masa
    text: 'Teraz 45 g azotanu(V) potasu w $20^\circ\text{C}$. Limit to tylko 32 g, więc 13 g leży na dnie.'
    state: { sol: KNO3, temperatura: 20, masa: 45 }
  - title: Podgrzewamy azotan(V) potasu
    text: 'W $40^\circ\text{C}$ w 100 g wody mieszczą się już 64 g $\text{KNO}_3$. Osad zniknął, a roztwór znów jest nienasycony. Fioletowa linia pnie się stromo w górę.'
    state: { sol: KNO3, temperatura: 40, masa: 45 }
parts:
  - id: zlewka
    name: Zlewka ze 100 g wody
    text: 'Nad zlewką widać temperaturę roztworu.'
  - id: osad
    name: Osad na dnie
    text: 'Kryształki, które już się nie zmieściły w roztworze. Pojawiają się dopiero po przekroczeniu limitu.'
  - id: lupa
    name: Powiększenie
    text: 'Niebieskie kółka to cząsteczki wody, kolorowe – drobiny rozpuszczonej soli (umownie jedno kółko na drobinę). Im więcej soli w roztworze, tym gęściej.'
  - id: odczyty
    name: Odczyty
    text: 'Rodzaj roztworu, limit (ile najwyżej rozpuści się w tej ilości wody w tej temperaturze), masa w roztworze, masa osadu i stężenie procentowe roztworu nad osadem.'
  - id: wykres
    name: Krzywe rozpuszczalności
    text: 'Każda linia pokazuje, ile gramów danej soli rozpuszcza się najwyżej w 100 g wody w kolejnych temperaturach.'
  - id: punkt
    name: Twoja mieszanina
    text: 'Położenie w poziomie to temperatura, w pionie – masa wsypanej substancji przeliczona na 100 g wody.'
```

Wyobraź sobie windę, której udźwig to dokładnie $36\ \text{g}$ soli kuchennej na $100\ \text{g}$ wody w temperaturze $20^\circ\text{C}$:

- **Roztwór nienasycony** – wsypano **mniej** niż $36\ \text{g}$ soli (np. $20\ \text{g}$). Woda ma jeszcze „wolne miejsce”: w tej samej temperaturze da się rozpuścić jeszcze $16\ \text{g}$ soli.
- **Roztwór nasycony** – wsypano **dokładnie** $36\ \text{g}$ soli. Woda jest pełna po brzegi: w $20^\circ\text{C}$ nie rozpuści się już ani jeden dodatkowy kryształek.
- **Roztwór nasycony z osadem** – wsypano **więcej** niż $36\ \text{g}$ soli (np. $45\ \text{g}$). Rozpuści się maksymalnie $36\ \text{g}$, a pozostałe $9\ \text{g}$ opadnie na dno jako **nierozpuszczony osad**. Ciecz nad osadem to właśnie roztwór nasycony.

```callout
kind: ciekawostka
title: 'A czy istnieje roztwór „bardziej niż nasycony”?'
text: 'W szczególnych warunkach, przy bardzo powolnym i spokojnym schładzaniu gorącego roztworu nasyconego bez wstrząsów i pyłków, można czasem otrzymać nietrwały **roztwór przesycony** (zawiera więcej substancji, niż wynika z rozpuszczalności). Wystarczy jednak lekko nim potrząsnąć albo wrzucić jeden mikroskopijny kryształek – i nadmiar błyskawicznie krystalizuje, oddając ciepło. Dokładnie tak działają wielorazowe **żelowe ogrzewacze do rąk** z metalową blaszką w środku!'
```

## Tabela danych i krzywa rozpuszczalności

Poniższa tabela przedstawia przybliżoną rozpuszczalność (w gramach substancji na $100\ \text{g}$ wody) trzech dobrze znanych soli w pięciu temperaturach:

| Substancja | $0^\circ\text{C}$ | $20^\circ\text{C}$ | $40^\circ\text{C}$ | $60^\circ\text{C}$ | $80^\circ\text{C}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Azotan(V) potasu ($\text{KNO}_3$) | $13$ | $32$ | $64$ | $110$ | $169$ |
| Chlorek sodu ($\text{NaCl}$) | $35{,}7$ | $36{,}0$ | $36{,}6$ | $37{,}3$ | $38{,}4$ |
| Siarczan(VI) miedzi(II) bezwodny ($\text{CuSO}_4$) | $14$ | $21$ | $29$ | $40$ | $56$ |

Spójrz na liczby w tabeli! Jak bardzo różnią się te trzy substancje:

- Dla **$\text{KNO}_3$** rozpuszczalność rośnie błyskawicznie – między $0^\circ\text{C}$ a $80^\circ\text{C}$ zwiększa się aż trzynaście razy!
- Dla **$\text{CuSO}_4$** rozpuszczalność rośnie wyraźnie i równomiernie (cztery razy).
- Dla **$\text{NaCl}$** (soli kuchennej) temperatura prawie nie ma znaczenia – linia na wykresie jest niemal pozioma!

### Jak samodzielnie narysować wykres krzywej rozpuszczalności?

Gdy dane z tabeli przeniesiemy na układ współrzędnych, powstaje **krzywa rozpuszczalności**. Zobacz, jak sporządzić ją wzorowo w zeszycie w kratkę lub na papierze milimetrowym:

```steps
title: Sporządzamy wykres krzywej rozpuszczalności w 5 krokach
steps:
  - icon: '1'
    title: 'Narysuj i podpisz osie wraz z jednostkami'
    text: 'Na osi poziomej zaznacz temperaturę $T\ [^\circ\text{C}]$ (np. od $0$ do $80^\circ\text{C}$), a na osi pionowej rozpuszczalność $R\ [\text{g}/100\ \text{g}\ \text{H}_2\text{O}]$ (np. od $0$ do $180$).'
  - icon: '2'
    title: 'Dobierz równomierną skalę na każdej osi'
    text: 'Pilnuj równych odstępów! Na przykład na osi poziomej $2$ kratki to $10^\circ\text{C}$, a na osi pionowej $1$ kratka to $10\ \text{g}/100\ \text{g}\ \text{H}_2\text{O}$. Nie zmieniaj skali w połowie osi.'
  - icon: '3'
    title: 'Nanieś punkty z tabeli'
    text: 'Dla każdego pomiaru znajdź parę $(T, R)$ i zaznacz ją wyraźnym krzyżykiem lub kropką – na przykład dla $\text{KNO}_3$: $(0, 13)$, $(20, 32)$, $(40, 64)$, $(60, 110)$, $(80, 169)$.'
  - icon: '4'
    title: 'Połącz punkty gładką krzywą'
    text: 'Rozpuszczalność zmienia się w przyrodzie płynnie, dlatego punkty łączymy miękką, gładką linią (**krzywą rozpuszczalności**), a nie ostro załamaną łamaną.'
  - icon: '5'
    title: 'Podpisz każdą krzywą i nadaj wykresowi tytuł'
    text: 'Jeśli na jednym wykresie rysujesz kilka substancji ($\text{KNO}_3$, $\text{NaCl}$, $\text{CuSO}_4$), użyj różnych kolorów i podpisz każdą linię jej wzorem chemicznym.'
done: 'Wykres pozwala błyskawicznie odczytać rozpuszczalność nawet w pośrednich temperaturach, np. w 30 °C lub 50 °C!'
```

## Jedno spojrzenie na wykres: trzy strefy roztworu

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Punkt pod krzywą, na krzywej i nad krzywą'
caption: 'Punkt pokazuje masę substancji przeliczoną na 100 g wody. Schładzanie przebiega tu od razu do stanu końcowego (bez roztworu przesyconego).'
height: 460
params: { sol: KNO3 }
controls:
  - id: sol
    label: Substancja
    type: choice
    options: [{ value: KNO3, label: KNO₃ }, { value: NaCl, label: NaCl }, { value: CuSO4, label: CuSO₄ }]
  - { id: temperatura, label: Temperatura, type: slider, min: 0, max: 80, step: 10, value: 60, unit: '°C' }
  - { id: masa, label: Masa wsypanej substancji, type: slider, min: 0, max: 180, step: 5, value: 60, unit: g }
  - { id: woda, label: Masa wody, type: slider, min: 50, max: 200, step: 50, value: 100, unit: g }
steps:
  - title: Punkt pod krzywą
    text: 'W $60^\circ\text{C}$ do 100 g wody wsypano 60 g $\text{KNO}_3$. Punkt leży **pod** fioletową krzywą: roztwór jest nienasycony, zmieściłoby się jeszcze 50 g.'
    state: { sol: KNO3, temperatura: 60, masa: 60, woda: 100 }
  - title: Punkt na krzywej
    text: 'Przy **110 g** punkt trafia dokładnie na krzywą. To roztwór nasycony – bez osadu, ale kolejny kryształek już się nie rozpuści.'
    state: { sol: KNO3, temperatura: 60, masa: 110, woda: 100 }
  - title: Punkt nad krzywą
    text: 'Wsypano 140 g. Punkt jest **nad** krzywą, a odległość od krzywej (gruba kreska) to masa osadu: $140 - 110 = 30\ \text{g}$.'
    state: { sol: KNO3, temperatura: 60, masa: 140, woda: 100 }
  - title: 'Schładzanie: z 60 °C do 20 °C'
    text: 'Wracamy do roztworu nasyconego (110 g) i chłodzimy go. Punkt jedzie w lewo, a krzywa „ucieka” w dół: w $20^\circ\text{C}$ mieszczą się tylko 32 g. Nadmiar wypada jako kryształy: $110 - 32 = 78\ \text{g}$. To **krystalizacja**.'
    state: { sol: KNO3, temperatura: 20, masa: 110, woda: 100, zT: 60 }
  - title: A gdy wody jest 50 g?
    text: 'W $40^\circ\text{C}$ rozpuszczalność $\text{KNO}_3$ to 64 g na 100 g wody, więc w 50 g wody zmieszczą się 32 g. Wsypano 25 g – roztwór nienasycony. Punkt stoi na wysokości 50, bo 25 g w 50 g wody to tyle, co 50 g w 100 g.'
    state: { sol: KNO3, temperatura: 40, masa: 25, woda: 50 }
  - title: '40 g w 50 g wody'
    text: 'Teraz punkt jest nad krzywą. Rozpuściły się 32 g, a $40 - 32 = 8\ \text{g}$ zostało na dnie.'
    state: { sol: KNO3, temperatura: 40, masa: 40, woda: 50 }
  - title: Twoja kolej
    text: 'Wybierz substancję i przesuwaj suwaki. Zanim spojrzysz na odczyty, powiedz: punkt jest pod, na czy nad krzywą? Sprawdź też, jak chłodzenie działa na $\text{NaCl}$, a jak na $\text{KNO}_3$.'
    state: { sol: KNO3, temperatura: 60, masa: 60, woda: 100 }
parts:
  - id: wykres
    name: Krzywe rozpuszczalności
    text: 'Fioletowa – $\text{KNO}_3$ (stroma), zielona – $\text{NaCl}$ (prawie pozioma), błękitna – bezwodny $\text{CuSO}_4$.'
  - id: punkt
    name: Punkt mieszaniny
    text: 'Pod krzywą: roztwór nienasycony. Na krzywej: nasycony. Nad krzywą: nasycony z osadem. Pusty punkt i strzałka pokazują, skąd roztwór „przyjechał” podczas chłodzenia.'
  - id: osad
    name: Osad (kryształy)
    text: 'Jego masa to różnica między masą wsypanej substancji a limitem dla tej ilości wody.'
  - id: zlewka
    name: Zlewka
    text: 'Poziom cieczy zależy od masy wody. Roztwór $\text{CuSO}_4$ jest niebieski – tym mocniej, im więcej soli się rozpuściło.'
  - id: lupa
    name: Powiększenie
    text: 'Gęstość kolorowych kółek pokazuje, ile soli jest w roztworze (nie w osadzie).'
  - id: odczyty
    name: Odczyty
    text: 'Limit jest już przeliczony na wybraną masę wody: dla 50 g to połowa wartości z tabeli, dla 200 g – dwa razy więcej.'
```

Krzywa rozpuszczalności dzieli płaszczyznę wykresu na **trzy obszary**. Wystarczy zaznaczyć punkt odpowiadający Twojej mieszaninie (temperatura i liczba gramów substancji na $100\ \text{g}$ wody), aby natychmiast rozpoznać rodzaj roztworu:

```text
R [g / 100 g H2O]
  ^
  |                                              /
160|                                            /  KNO3
  |         POWYZEJ KRZYWEJ                    /
120|      (roztwor nasycony + OSAD)           /
  |                                         .*  <-- punkt A (60°C, 110 g):
100|                                       / |      NA KRZYWEJ = roztwor nasycony
  |                                      /   |
 80|                                   /     |  schladzanie z 60°C do 20°C:
  |                                  /       |  110 g -> 32 g
 60|                               /         |  wykrystalizuje 78 g KNO3!
  |                              /           v
 40|            . . . . . . . . * <----------'  punkt B (20°C, 32 g)
  |           /                 |  PONIZEJ KRZYWEJ
 20|        /                   |  (roztwor nienasycony)
  |  *----'                     |
  +---------+---------+---------+---------+---------> T [°C]
  0        20        40        60        80
```

- **Punkt PONIŻEJ krzywej** $\rightarrow$ **roztwór nienasycony** (cała substancja się rozpuściła i zmieściłoby się jej jeszcze więcej).
- **Punkt NA krzywej** $\rightarrow$ **roztwór nasycony** (woda mieści dokładnie tyle substancji, ile wynosi limit w tej temperaturze).
- **Punkt POWYŻEJ krzywej** $\rightarrow$ **roztwór nasycony z osadem** (woda nie przyjmie już więcej substancji; różnica między wysokością punktu a krzywą to masa osadu na dnie!).

## Schładzanie i krystalizacja – jak wyhodować kryształy?

Spójrz na strzałkę na powyższym schemacie i prześledź schładzanie krok po kroku:

```derivation
title: 'Przykład – Krystalizacja KNO₃ przy schładzaniu'
intro: 'Dane: $100\ \text{g}$ wody; rozpuszczalność $\text{KNO}_3$ (z tabeli): $110\ \text{g}$ na $100\ \text{g}$ wody w $60^\circ\text{C}$ i $32\ \text{g}$ na $100\ \text{g}$ wody w $20^\circ\text{C}$. Roztwór nasycony w $60^\circ\text{C}$ schładzamy do $20^\circ\text{C}$. Szukane: masa soli, która wykrystalizuje.'
task: 'm_{\text{kryst}} = m_{60^\circ\text{C}} - m_{20^\circ\text{C}}'
idea: 'Rozpuszczalność mówi, ile soli woda może utrzymać w roztworze w danej temperaturze. Gdy roztwór stygnie, ta ilość maleje – sól, która się już nie mieści, wychodzi z roztworu jako kryształy. Masa kryształów to różnica: ile soli było rozpuszczone na początku minus ile może zostać w roztworze po schłodzeniu.'
steps:
  - eq: 'm_{60^\circ\text{C}} = 110\ \text{g}'
    op: 'Odczytujemy, ile soli może zostać w roztworze w $20^\circ\text{C}$'
    why: 'Roztwór był nasycony, więc w $100\ \text{g}$ wody było rozpuszczone dokładnie tyle soli, ile wynosi rozpuszczalność w $60^\circ\text{C}$. W niższej temperaturze woda utrzyma znacznie mniej $\text{KNO}_3$.'
  - eq: 'm_{20^\circ\text{C}} = 32\ \text{g}'
    op: 'Odejmujemy'
    why: 'Nadmiar, który nie mieści się już w chłodnej wodzie, wypada na dno w postaci kryształów – zachodzi **krystalizacja**. Wody jest tyle samo, więc cała różnica to kryształy.'
  - eq: 'm_{\text{kryst}} = 110\ \text{g} - 32\ \text{g}'
final: 'm_{\text{kryst}} = 78\ \text{g}'
```

A jak postępować, gdy wody nie jest dokładnie $100\ \text{g}$, lecz na przykład **$50\ \text{g}$** albo **$200\ \text{g}$**? Wystarczy prosta proporcja!

- W **$50\ \text{g}$ wody** (połowa $100\ \text{g}$) rozpuści się dokładnie **połowa** wartości $R$ z tabeli.
- W **$200\ \text{g}$ wody** (dwa razy więcej niż $100\ \text{g}$) rozpuści się **dwa razy więcej** niż wartość $R$ z tabeli.

Na przykład w $40^\circ\text{C}$ dla $\text{KNO}_3$ mamy $R = 64\ \text{g}/100\ \text{g}$ wody, więc w $50\ \text{g}$ wody maksymalnie rozpuści się $32\ \text{g}$ tej soli. Jeśli wsypiemy $25\ \text{g}$ – roztwór będzie **nienasycony** (zmieści się jeszcze $7\ \text{g}$). Jeśli wsypiemy $40\ \text{g}$ – otrzymamy **roztwór nasycony** oraz **$8\ \text{g}$ osadu** na dnie.

```callout
kind: ciekawostka
title: 'A co z gazami? Dlaczego ciepła cola szybciej traci bąbelki?'
text: 'Rozpuszczalność większości ciał stałych rośnie ze wzrostem temperatury, ale dla **gazów** (np. dwutlenku węgla $\text{CO}_2$ w wodzie gazowanej albo tlenu $\text{O}_2$ w jeziorze) jest dokładnie odwrotnie – **maleje** wraz ze wzrostem temperatury! Dlatego otwarta ciepła woda gazowana błyskawicznie traci bąbelki, a latem w nagrzanych, płytkich stawach spada ilość rozpuszczonego tlenu, co zagraża rybom.'
```

## Poćwicz odczytywanie danych i ocenę roztworu

Korzystaj w zadaniach z tabeli rozpuszczalności umieszczonej wyżej w lekcji.

```match
title: Połącz położenie punktu na wykresie z opisem sytuacji w zlewce
pairs:
  - { left: 'Punkt leży poniżej krzywej rozpuszczalności', right: 'Roztwór nienasycony – można w tej temperaturze dosypać jeszcze więcej substancji' }
  - { left: 'Punkt leży dokładnie na krzywej rozpuszczalności', right: 'Roztwór nasycony – brak osadu, ale kolejny kryształek już się nie rozpuści' }
  - { left: 'Punkt leży powyżej krzywej rozpuszczalności', right: 'Roztwór nasycony z osadem na dnie – wsypano więcej niż wynosi limit' }
  - { left: 'Punkt z krzywej przesuwa się w lewo (niższa temperatura)', right: 'Rozpuszczalność spada, więc nadmiar soli zaczyna krystalizować' }
```

```reveal
title: 'Zadanie 1 – siarczan(VI) miedzi(II) w 200 g wody'
prompt: 'Do $200\ \text{g}$ wody o temperaturze $60^\circ\text{C}$ wsypano $80\ \text{g}$ bezwodnego $\text{CuSO}_4$ i dokładnie wymieszano. Korzystając z tabeli z lekcji, określ, czy powstał roztwór nienasycony, nasycony, czy nasycony z osadem.'
hint: 'Odczytaj $R$ dla $\text{CuSO}_4$ w $60^\circ\text{C}$ (na $100\ \text{g}$ wody) i pomnóż przez $2$, ponieważ mamy $200\ \text{g}$ wody.'
intro: 'Dane: $200\ \text{g}$ wody, $60^\circ\text{C}$, wsypano $80\ \text{g}$ $\text{CuSO}_4$. Szukane: rodzaj roztworu.'
idea: 'Porównujemy, ile soli wsypano, z tym, ile **najwięcej** może się rozpuścić w tej ilości wody. Mniej – roztwór nienasycony; dokładnie tyle – nasycony; więcej – nasycony z osadem.'
steps:
  - eq: 'R(60^\circ\text{C}) = 40\ \text{g/100 g wody}'
    op: 'Przeliczamy limit na $200\ \text{g}$ wody'
    why: 'Rozpuszczalność podaje się zawsze na $100\ \text{g}$ wody. Dwa razy więcej wody utrzyma w roztworze dwa razy więcej soli.'
  - eq: 'm_{\max} = 2 \cdot 40\ \text{g} = 80\ \text{g}'
    op: 'Porównujemy z masą wsypanej soli'
    why: 'Wsypano tyle, ile ta woda najwięcej może rozpuścić: cała sól się rozpuści, ale następny kryształek już by się nie rozpuścił.'
final: 'm_{\text{wsypana}} = m_{\max} = 80\ \text{g} \ \Rightarrow\ \text{roztwór nasycony}'
result: 'Wsypano dokładnie $80\ \text{g}$, czyli tyle, ile wynosi limit – otrzymano **roztwór nasycony** (bez osadu na dnie).'
```

```reveal
title: 'Zadanie 2 – sól kuchenna w 50 g wody'
prompt: 'Do $50\ \text{g}$ wody o temperaturze $20^\circ\text{C}$ wsypano $20\ \text{g}$ $\text{NaCl}$ i mieszano przez kilka minut. Jaki roztwór otrzymano? Czy na dnie zlewki zostanie osad, a jeśli tak – jaka będzie jego masa?'
hint: 'W $20^\circ\text{C}$ w $100\ \text{g}$ wody rozpuszcza się $36{,}0\ \text{g}$ $\text{NaCl}$. Ile zmieści się w połowie tej ilości wody ($50\ \text{g}$)?'
intro: 'Dane: $50\ \text{g}$ wody, $20^\circ\text{C}$, wsypano $20{,}0\ \text{g}$ $\text{NaCl}$. Szukane: rodzaj roztworu i masa osadu.'
idea: 'Porównujemy wsypaną sól z tym, ile najwięcej rozpuści się w $50\ \text{g}$ wody. Czego woda nie utrzyma w roztworze, to zostaje na dnie jako osad.'
steps:
  - eq: 'R(20^\circ\text{C}) = 36{,}0\ \text{g/100 g wody}'
    op: 'Przeliczamy limit na $50\ \text{g}$ wody'
    why: '$50\ \text{g}$ wody to połowa ze $100\ \text{g}$, więc utrzyma w roztworze połowę z $36{,}0\ \text{g}$ soli.'
  - eq: 'm_{\max} = \frac{36{,}0\ \text{g}}{2} = 18{,}0\ \text{g}'
    op: 'Porównujemy z wsypaną masą i odejmujemy'
    why: 'Wsypano więcej, niż wynosi limit ($20{,}0\ \text{g} > 18{,}0\ \text{g}$). Rozpuści się $18{,}0\ \text{g}$, a reszta zostanie na dnie – roztwór nad osadem jest nasycony.'
  - eq: 'm_{\text{osadu}} = 20{,}0\ \text{g} - 18{,}0\ \text{g}'
final: 'm_{\text{osadu}} = 2{,}0\ \text{g}'
result: 'Otrzymano **roztwór nasycony z osadem** – na dnie zostanie **$2{,}0\ \text{g}$** nierozpuszczonego $\text{NaCl}$.'
```

```reveal
title: 'Zadanie 3 – krystalizacja azotanu(V) potasu przy oziębianiu'
prompt: 'W $50\ \text{g}$ wody o temperaturze $80^\circ\text{C}$ sporządzono roztwór nasycony $\text{KNO}_3$, a następnie schłodzono go do temperatury $40^\circ\text{C}$. Oblicz masę $\text{KNO}_3$, która wykrystalizuje na dnie zlewki.'
hint: 'Najpierw oblicz, ile $\text{KNO}_3$ rozpuszcza się w $50\ \text{g}$ wody w $80^\circ\text{C}$ i w $40^\circ\text{C}$, korzystając z tabeli ($169\ \text{g}$ oraz $64\ \text{g}$ na $100\ \text{g}$ wody).'
intro: 'Dane: $50\ \text{g}$ wody; rozpuszczalność $\text{KNO}_3$: $169\ \text{g}$ na $100\ \text{g}$ wody w $80^\circ\text{C}$ i $64\ \text{g}$ na $100\ \text{g}$ wody w $40^\circ\text{C}$. Szukane: masa soli, która wykrystalizuje.'
idea: 'Kryształy to różnica między solą rozpuszczoną w gorącej wodzie a solą, którą woda utrzyma po schłodzeniu. Wody jest $50\ \text{g}$ – połowa ze $100\ \text{g}$ – więc oba limity z tabeli dzielimy przez $2$.'
steps:
  - eq: 'm_{80^\circ\text{C}} = \frac{169\ \text{g}}{2} = 84{,}5\ \text{g}'
    op: 'Liczymy limit dla $50\ \text{g}$ wody w $40^\circ\text{C}$'
    why: 'Roztwór był nasycony, więc w gorącej wodzie było rozpuszczone tyle soli, ile wynosi limit w $80^\circ\text{C}$. Po schłodzeniu limit spada do $64\ \text{g}$ na $100\ \text{g}$ wody – dla połowy wody to połowa z tego.'
  - eq: 'm_{40^\circ\text{C}} = \frac{64\ \text{g}}{2} = 32{,}0\ \text{g}'
    op: 'Odejmujemy'
    why: 'Nadmiar, który nie mieści się już w chłodniejszej wodzie, wypada na dno zlewki w postaci kryształów.'
  - eq: 'm_{\text{kryst}} = 84{,}5\ \text{g} - 32{,}0\ \text{g}'
final: 'm_{\text{kryst}} = 52{,}5\ \text{g}'
```

## Sprawdź się

```quiz
title: Sprawdź się – rozpuszczalność i krzywe rozpuszczalności
questions:
  - question: 'Do jakiej masy wody odnosi się standardowa wartość rozpuszczalności podawana w tablicach i na krzywych rozpuszczalności?'
    options:
      - text: 'do 100 g wody (rozpuszczalnika)'
        correct: true
      - text: 'do 100 g całego roztworu'
        feedback: 'Do 100 g całego roztworu odnosi się stężenie procentowe, natomiast rozpuszczalność dotyczy 100 g samej wody!'
      - text: 'do 1000 g wody'
        feedback: 'W szkolnych tabelach i na wykresach krzywych rozpuszczalności punktem odniesienia jest zawsze 100 g rozpuszczalnika.'
  - question: 'Która z trzech soli omawianych na lekcji (KNO₃, NaCl, CuSO₄) ma krzywą rozpuszczalności niemal poziomą?'
    options:
      - text: 'NaCl (chlorek sodu)'
        correct: true
      - text: 'KNO₃ (azotan(V) potasu)'
        feedback: 'Krzywa KNO₃ pnie się niezwykle stromo w górę – między 0 °C a 80 °C rozpuszczalność rośnie aż 13 razy!'
      - text: 'CuSO₄ (siarczan(VI) miedzi(II))'
        feedback: 'Rozpuszczalność CuSO₄ rośnie wyraźnie (od 14 g do 56 g na 100 g wody), więc jej wykres wyraźnie wznosi się w górę.'
  - question: 'W temperaturze 40 °C rozpuszczalność KNO₃ wynosi 64 g/100 g wody. Do 100 g wody w 40 °C wsypano 50 g KNO₃. Jaki roztwór otrzymano?'
    options:
      - text: 'Roztwór nienasycony (można jeszcze rozpuścić 14 g soli).'
        correct: true
      - text: 'Roztwór nasycony bez osadu.'
        feedback: 'Roztwór byłby nasycony dopiero po wsypaniu pełnych 64 g soli.'
      - text: 'Roztwór nasycony z 14 g osadu na dnie.'
        feedback: '50 g to mniej niż limit 64 g, więc cała sól rozpuści się bez śladu osadu.'
  - question: 'Jak najłatwiej zamienić roztwór nasycony KNO₃ w roztwór nienasycony bez zmiany jego masy?'
    options:
      - text: 'Ogrzać roztwór (podnieść temperaturę).'
        correct: true
      - text: 'Schłodzić roztwór.'
        feedback: 'Schłodzenie zmniejsza rozpuszczalność KNO₃ i powoduje krystalizację (osad), a nie roztwór nienasycony.'
      - text: 'Dolać wody.'
        feedback: 'Dolanie wody również uczyni roztwór nienasyconym, ale zwiększa masę roztworu – pytanie dotyczyło zmiany bez zmiany masy!'
      - text: 'Odparować część wody.'
        feedback: 'Odparowanie wody usuwa rozpuszczalnik i powoduje wytrącanie się kryształów, a dodatkowo zmniejsza masę roztworu.'
  - question: 'Dlaczego w gorące letnie dni w płytkich stawach rybom może brakować tlenu?'
    options:
      - text: 'Ponieważ rozpuszczalność gazów (w tym tlenu) w wodzie maleje wraz ze wzrostem temperatury.'
        correct: true
      - text: 'Ponieważ tlen w wyższej temperaturze krystalizuje na dnie stawu.'
        feedback: 'Tlen jest gazem, w temperaturze letniej nie tworzy stałych kryształów – ucieka z cieplejszej wody do atmosfery.'
      - text: 'Ponieważ rozpuszczalność wszystkich substancji maleje ze wzrostem temperatury.'
        feedback: 'Dla większości ciał stałych rozpuszczalność rośnie ze wzrostem temperatury; odwrotna zależność jest typowa dla gazów.'
```

## Podsumowanie

- **Rozpuszczalność ($R$)** to maksymalna masa substancji (w gramach), jaka może rozpuścić się w **$100\ \text{g}$ wody** w danej temperaturze.
- **Krzywa rozpuszczalności** pokazuje zależność rozpuszczalności od temperatury: dla większości soli rośnie ze wzrostem temperatury (dla $\text{KNO}_3$ gwałtownie, dla $\text{NaCl}$ prawie wcale), natomiast dla gazów **maleje**.
- Punkt leżący **poniżej krzywej** oznacza **roztwór nienasycony**, punkt **na krzywej** – **roztwór nasycony**, a punkt **powyżej krzywej** – **roztwór nasycony z nierozpuszczonym osadem**.
- Gdy roztwór nasycony o stromo rosnącej krzywej (np. $\text{KNO}_3$) schłodzimy, nadmiar substancji wydziela się z roztworu w procesie **krystalizacji**.
- Dla innej masy wody niż $100\ \text{g}$ (np. $50\ \text{g}$ lub $200\ \text{g}$) limit rozpuszczalności skalujemy proporcjonalnie.
