---
title: "Ciepło właściwe i przemiany stanów skupienia"
requirements: ["III.3", "III.4", "III.6"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz sens fizyczny ciepła właściwego i zastosujesz wzór Q = m · c · ΔT,'
  - 'zastosujesz bilans cieplny (Q_oddane = Q_pobrane) do wyznaczania ciepła właściwego lub temperatury końcowej,'
  - 'wyjaśnisz płaskie odcinki krzywej grzania i przemian fazowych na poziomie cząsteczkowym,'
  - 'obliczysz ciepło topnienia i parowania oraz wyjaśnisz, dlaczego poparzenie parą wodną 100 °C jest groźniejsze niż wodą 100 °C.'
keywords: [ciepło właściwe, bilans cieplny, kalorymetr, stany skupienia, krzywa grzania, ciepło topnienia, ciepło parowania]
---

## Gorący piasek i chłodne morze pod tym samym Słońcem

Wyobraź sobie upalne lipcowe popołudnie na plaży. Przez całe przedpołudnie Słońce świeciło jednakowo mocno na pas piasku i na morską wodę dwa metry dalej. Kiedy jednak biegniesz boso po plaży, piasek aż parzy stopy – potrafi rozgrzać się powyżej $50\ ^\circ\text{C}$! Wskakujesz do wody i czujesz natychmiastową ulgę: morze ma przyjemne $20\ ^\circ\text{C}$. A późnym wieczorem role się odwracają – piasek staje się szybko chłodny, podczas gdy woda nadal długo trzyma ciepło.

Dlaczego dwie substancje otrzymujące tę samą porcję promieniowania słonecznego zachowują się tak skrajnie odmiennie? Odpowiedzią jest jedna z najważniejszych właściwości materii: **ciepło właściwe**.

## Ciepło właściwe – cieplna „pojemność” kilograma substancji

Każda substancja inaczej reaguje na dopływ energii cieplnej. Żeby podnieść temperaturę $1\ \text{kg}$ piasku o $1\ ^\circ\text{C}$, wystarczy dostarczyć około $800\ \text{J}$. Tymczasem $1\ \text{kg}$ wody potrzebuje na taki sam skok temperatury aż **$4200\ \text{J}$** – ponad pięć razy więcej! Woda jest jak gigantyczny akumulator energii cieplnej: bardzo powoli się nagrzewa, ale też bardzo powoli oddaje zgromadzoną energię.

```callout
kind: definicja
title: Ciepło właściwe
text: |
  **Ciepło właściwe** $c$ danej substancji określa, ile ciepła trzeba dostarczyć $1\ \text{kg}$ tej substancji, aby podnieść jej temperaturę o $1\ \text{K}$ (czyli o $1\ ^\circ\text{C}$):

  $$
  Q = m \cdot c \cdot \Delta T
  $$

  Po przekształceniu względem ciepła właściwego $c$:

  $$
  c = \frac{Q}{m \cdot \Delta T}
  $$

  Jednostką ciepła właściwego w układzie SI jest $\frac{\text{J}}{\text{kg}\cdot\text{K}}$ (równoważnie $\frac{\text{J}}{\text{kg}\cdot{^\circ\text{C}}}$).
```

Porównaj orientacyjne wartości ciepła właściwego popularnych substancji – zwróć uwagę, jak bardzo woda wybija się na szczyt tej tabeli:

| Substancja | Ciepło właściwe $c\ \left[\frac{\text{J}}{\text{kg}\cdot\text{K}}\right]$ | Jak reaguje na ogrzewanie? |
| --- | --- | --- |
| **Woda (ciekła)** | **$4200$** | Nagrzewa się i stygnie wyjątkowo wolno |
| Lód | $2100$ | Dwukrotnie mniejsze niż ciekłej wody |
| Olej roślinny | ok. $2000$ | Nagrzewa się na patelni dwa razy szybciej niż woda |
| Aluminium | $900$ | Lekki metal o dość dużym cieple właściwym |
| Piasek, szkło | ok. $800$ | Szybko się nagrzewa w słońcu, szybko stygnie w nocy |
| Żelazo, stal | $450$ | Nagrzewa się prawie $10$ razy szybciej niż woda |
| Miedź | $385$ | Bardzo szybko zmienia temperaturę |
| Ołów | $130$ | Wystarczy niewielka dawka ciepła do dużego wzrostu temperatury |

Wyjątkowo duże ciepło właściwe wody ma kolosalne znaczenie dla życia na Ziemi:
- **Łagodzi klimat**: morza i oceany pochłaniają w lecie ogromne ilości energii słonecznej, chłodząc wybrzeża, a zimą oddają ją powoli, chroniąc przed ekstremalnymi mrozami (dlatego nad Bałtykiem zimy są łagodniejsze niż na wschodzie kontynentu!).
- **Stabilizuje temperaturę naszego ciała**: człowiek składa się w około $60\text{–}70\%$ z wody, więc trudniej doprowadzić do gwałtownego przegrzania lub wychłodzenia organizmu.
- **Sprawdza się w technice**: woda (z dodatkiem płynu przeciw zamarzaniu) chłodzi silniki samochodowe i przenosi energię w domowych kaloryferach, bo każdy jej litr potrafi przetransportować dużo dżuli.

## Bilans cieplny – jak zmierzyć ciepło właściwe w szkole?

Jak wyznaczyć ciepło właściwe nieznanej metalowej kostki albo śruby? Wykorzystujemy dobrze izolowane naczynie – **kalorymetr** (w domowych warunkach świetnie zastępuje go kubek termiczny!).

Rozgrzewamy metalową próbkę w gorącej wodzie do znanej temperatury $t_1$ (np. $90\ ^\circ\text{C}$) i szybko przekładamy do chłodnej wody w kalorymetrze o znanej masie $m_w$ i temperaturze $t_2$ (np. $20\ ^\circ\text{C}$). Gorący metal oddaje ciepło chłodnej wodzie, aż układ osiągnie wspólną temperaturę końcową $t_k$.

Jeśli straty ciepła do otoczenia są pomijalnie małe, zasada zachowania energii daje nam równanie **bilansu cieplnego**:

$$
Q_{\text{oddane}} = Q_{\text{pobrane}}
$$

$$
m_{\text{met}} \cdot c_{\text{met}} \cdot (t_1 - t_k) = m_w \cdot c_w \cdot (t_k - t_2)
$$

```callout
kind: wskazowka
title: Zawsze odejmuj niższą temperaturę od wyższej!
text: 'W bilansie cieplnym obie wartości ciepła zapisujemy jako liczby dodatnie: dla ciała stygnącego bierzemy $\Delta T_{\text{odd}} = t_1 - t_k$, a dla ogrzewającego się $\Delta T_{\text{pob}} = t_k - t_2$. Dzięki temu unikniesz pomyłek ze znakami minus.'
```

```derivation
title: 'Przykład – Wyznaczenie ciepła właściwego metalowej śruby'
intro: 'Do $m_w = 0{,}2\ \text{kg}$ wody o temperaturze $t_2 = 20\ ^\circ\text{C}$ ($c_w = 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$) wrzucono metalową śrubę o masie $m_{\text{met}} = 0{,}2\ \text{kg}$ rozgrzaną do $t_1 = 90\ ^\circ\text{C}$. Temperatura wyrównała się na $t_k = 26{,}8\ ^\circ\text{C}$.'
steps:
  - label: 'Krok 1 – Ciepło pobrane przez wodę'
    text: 'Woda ogrzała się z $20\ ^\circ\text{C}$ do $26{,}8\ ^\circ\text{C}$, czyli o $\Delta T_w = 6{,}8\ \text{K}$:'
    eq: 'Q_{\text{pob}} = m_w \cdot c_w \cdot (t_k - t_2)'
    op: 'Podstawiamy dane liczbowe dla wody'
    why: 'Symbol $Q$ (od ang. *quantity of heat*) oznacza przekazaną energię cieplną, a $c$ (od ang. *specific heat capacity*) to ciepło właściwe. Przyrost temperatury w kelwinach i w stopniach Celsjusza jest liczbowo identyczny.'
  - eq: 'Q_{\text{pob}} = 0{,}2\ \text{kg} \cdot 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 6{,}8\ \text{K}'
    op: 'Obliczamy iloczyn ($0{,}2 \cdot 4200 = 840$, następnie $840 \cdot 6{,}8$)'
    why: 'Kilogramy i kelwiny skracają się, więc wynik otrzymujemy bezpośrednio w dżulach ($\text{J}$).'
  - eq: 'Q_{\text{pob}} = 5712\ \text{J}'
    op: 'Z bilansu cieplnego $Q_{\text{odd}} = Q_{\text{pob}}$ wyznaczamy ciepło właściwe metalu $c_{\text{met}}$'
    why: 'W izolowanym kalorymetrze dokładnie tyle samo ciepła oddała metalowa śruba, stygnąc z $90\ ^\circ\text{C}$ do $26{,}8\ ^\circ\text{C}$ (spadek o $\Delta T_{\text{met}} = 63{,}2\ \text{K}$).'
  - label: 'Krok 2 – Ciepło właściwe metalu'
    eq: 'c_{\text{met}} = \frac{Q_{\text{odd}}}{m_{\text{met}} \cdot (t_1 - t_k)}'
    op: 'Podstawiamy $Q_{\text{odd}} = 5712\ \text{J}$, $m_{\text{met}} = 0{,}2\ \text{kg}$ i $\Delta T_{\text{met}} = 63{,}2\ \text{K}$'
    why: 'Dzielimy oddane ciepło przez masę próbki i jej zmianę temperatury, aby otrzymać energię przypadającą na $1\ \text{kg}$ i $1\ \text{K}$.'
  - eq: 'c_{\text{met}} = \frac{5712\ \text{J}}{0{,}2\ \text{kg} \cdot 63{,}2\ \text{K}} \approx 452\ \frac{\text{J}}{\text{kg}\cdot\text{K}}'
result: 'Spoglądamy do tabeli: wynik ok. $452\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$ idealnie pasuje do **stali / żelaza** ($450\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$)!'
```

## Przemiany stanów skupienia i zagadka „zastygłego” termometru

Substancje nie tylko zmieniają temperaturę – mogą też zmieniać **stan skupienia** (fazę): stały, ciekły lub gazowy.

| Przemiana | Zmiana stanu skupienia | Przepływ energii | Przykład z życia |
| --- | --- | --- | --- |
| **Topnienie** | Ciało stałe → ciecz | Pobiera ciepło | Topnienie kostki lodu w napoju |
| **Krzepnięcie** | Ciecz → ciało stałe | Oddaje ciepło | Zamarzanie wody w zamrażarce |
| **Parowanie / wrzenie** | Ciecz → gaz | Pobiera ciepło | Wysychanie prania, gotowanie wody w czajniku |
| **Skraplanie** | Gaz → ciecz | Oddaje ciepło | Rosa na trawie, zaparowane lustro w łazience |
| **Sublimacja** | Ciało stałe → gaz | Pobiera ciepło | „Dymiący” suchy lód ($\text{CO}_2$), wysychanie prania na mrozie |
| **Resublimacja** | Gaz → ciało stałe | Oddaje ciepło | Szron na szybach i gałęziach zimą |

Wyobraź sobie teraz proste, lecz zdumiewające doświadczenie. Wyjmujesz z zamrażarki skruszony lód o temperaturze $-10\ ^\circ\text{C}$, wkładasz do zlewki termometr i stawiasz wszystko na palniku o stałej mocy. Obserwujesz temperaturę minuta po minucie i rysujesz **krzywą grzania**:

```scene
model: fizyka/krzywa-grzania
title: Krzywa grzania 1 kg lodu
caption: 'Palnik ma stałą moc, więc oś $Q$ jest też osią czasu. Długości odcinków policzono z $c_{\text{lodu}} = 2100$, $c_{\text{wody}} = 4200\ \text{J/(kg·K)}$, $L_t = 334\ \text{kJ/kg}$ i $L_p = 2260\ \text{kJ/kg}$ (dla pary przyjęto $c \approx 2000\ \text{J/(kg·K)}$). Okno pokazuje tylko kilkadziesiąt cząsteczek, a ich ruch jest bardzo spowolniony.'
height: 480
start: steps
params: { q: 0, zakres: poczatek, odtwarzaj: false }
controls:
  - { id: q, label: Dostarczone ciepło, type: slider, min: 0, max: 3075, step: 5, value: 0, unit: kJ }
  - id: zakres
    label: Oś Q
    type: choice
    value: poczatek
    options:
      - { value: poczatek, label: '0–1000 kJ' }
      - { value: calosc, label: cały proces }
  - { id: odtwarzaj, label: Palnik włączony (odtwarzaj), type: toggle, value: false }
steps:
  - title: Lód o temperaturze −10 °C
    text: 'Niebieskie kulki to cząsteczki wody, sprężynki to **wiązania** między nimi. W lodzie każda cząsteczka ma stałe miejsce w sieci krystalicznej i tylko **drga** wokół niego.'
    state: { q: 0, zakres: poczatek, odtwarzaj: false }
  - title: Ogrzewanie lodu
    text: 'Pierwsze $21\ \text{kJ}$ podnosi temperaturę lodu do $0\ ^\circ\text{C}$ ($1\ \text{kg} \cdot 2100 \cdot 10\ \text{K}$). Cząsteczki drgają trochę szybciej, rośnie pomarańczowy wskaźnik średniej $E_k$.'
    state: { q: 21, zakres: poczatek, odtwarzaj: false }
  - title: Topnienie – temperatura stoi
    text: 'Palnik dalej grzeje, ale termometr stoi na $0\ ^\circ\text{C}$. Średnia $E_k$ się nie zmienia, rośnie za to limonkowy wskaźnik: ciepło **zrywa wiązania** sieci. Tu stopiła się połowa lodu.'
    state: { q: 188, zakres: poczatek, odtwarzaj: false }
  - title: Woda się ogrzewa
    text: 'Cały lód się stopił ($334\ \text{kJ}$). Teraz ciepło znowu przyspiesza cząsteczki i temperatura rośnie. Cząsteczki są blisko siebie, ale przesuwają się obok siebie – wiązania co chwilę pękają i tworzą się na nowo (kreski).'
    state: { q: 565, zakres: poczatek, odtwarzaj: false }
  - title: Wrzenie – najdłuższy odcinek
    text: 'W $100\ ^\circ\text{C}$ temperatura znowu stoi. Cząsteczki odrywają się od siebie i odlatują jako para. Spójrz na całą oś: wrzenie zabiera $2260\ \text{kJ}$ – więcej niż wszystkie pozostałe etapy razem.'
    state: { q: 1905, zakres: calosc, odtwarzaj: false }
  - title: Para wodna
    text: 'Gdy zniknie ostatnia kropla, ciepło znowu podnosi temperaturę – teraz pary. Limonkowy wskaźnik stoi na $334 + 2260 = 2594\ \text{kJ}$: tyle energii poszło na zerwanie wiązań.'
    state: { q: 3075, zakres: calosc, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Włącz **palnik (odtwarzaj)** przy osi „cały proces”. Na którym etapie lód i woda spędzają najwięcej czasu? Kiedy pomarańczowy wskaźnik stoi, a limonkowy rośnie?'
    state: { q: 0, zakres: calosc, odtwarzaj: false }
parts:
  - id: wykres
    name: Wykres T(Q)
    text: 'Temperatura w zależności od dostarczonego ciepła. Pochyłe odcinki – ciepło podnosi temperaturę ($Q = m \cdot c \cdot \Delta T$), poziome – zmienia stan skupienia ($Q = m \cdot L$).'
  - id: polka-topnienia
    name: Płaski odcinek w 0 °C
    text: 'Topnienie lodu: $Q = 1\ \text{kg} \cdot 334\ \text{kJ/kg} = 334\ \text{kJ}$, a termometr przez cały ten czas pokazuje $0\ ^\circ\text{C}$.'
  - id: polka-wrzenia
    name: Płaski odcinek w 100 °C
    text: 'Wrzenie: $Q = 1\ \text{kg} \cdot 2260\ \text{kJ/kg} = 2260\ \text{kJ}$ – najdłuższy odcinek wykresu, ponad pięć razy dłuższy niż ogrzanie wody od $0$ do $100\ ^\circ\text{C}$ ($420\ \text{kJ}$).'
  - id: czasteczki
    name: Cząsteczki wody
    text: 'W lodzie drgają w stałych miejscach, w wodzie przesuwają się obok siebie, w parze latają daleko od siebie. Szybkość ruchu zależy tylko od temperatury.'
  - id: wiazania
    name: Wiązania między cząsteczkami
    text: 'Sprężynki to sztywne wiązania sieci lodu, kreski – słabsze, chwilowe wiązania w wodzie. W parze wiązań nie ma.'
  - id: wskaznik-ek
    name: Średnia energia kinetyczna (temperatura)
    text: 'Pasek jest proporcjonalny do temperatury w kelwinach. Na płaskich odcinkach stoi – choć ciepło cały czas dopływa.'
  - id: wskaznik-wiazan
    name: Energia zrywania wiązań
    text: 'Ile ciepła poszło na zwiększenie energii potencjalnej cząsteczek, czyli na rozrywanie wiązań. Rośnie tylko podczas topnienia (do kreski) i wrzenia.'
```

1. **Od $-10\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$**: temperatura lodu rośnie. Cząsteczki w krysztale drgają coraz gwałtowniej.
2. **Płaski odcinek w $0\ ^\circ\text{C}$ (topnienie)**: lód zaczyna topnieć, ale… **termometr nagle staje w miejscu!** Palnik cały czas dostarcza setki dżuli w każdej sekundzie, a mieszanina wody i lodu uparcie trzyma dokładnie $0\ ^\circ\text{C}$, dopóki nie zniknie ostatni kryształek lodu!
3. **Od $0\ ^\circ\text{C}$ do $100\ ^\circ\text{C}$**: gdy cały lód jest już ciekłą wodą, temperatura znowu zaczyna równo rosnąć.
4. **Drugi płaski odcinek w $100\ ^\circ\text{C}$ (wrzenie)**: woda zaczyna wrzeć (paruje całą objętością) i termometr **znów zastyga w miejscu** na $100\ ^\circ\text{C}$ aż do wyparowania całej cieczy!

**Gdzie podziewa się energia dostarczana przez palnik na płaskich odcinkach wykresu?!**
Pamiętasz z poprzedniej lekcji, że temperatura mierzy wyłącznie średnią **energię kinetyczną** cząsteczek? Podczas topnienia i wrzenia dostarczana energia **nie przyspiesza już cząsteczek**, lecz w całości zwiększa ich **energię potencjalną** – jest zużywana na **osłabianie i zrywanie wiązań między cząsteczkami** (przy topnieniu na rozbicie sztywnej sieci krystalicznej, a przy wrzeniu na całkowite oderwanie cząsteczek od siebie w gaz!).

```callout
kind: definicja
title: Ciepło topnienia i ciepło parowania
text: |
  Ilość ciepła potrzebna do stopienia (w temperaturze topnienia) substancji o masie $m$ wynosi:

  $$
  Q = m \cdot L_t
  $$

  Ilość ciepła potrzebna do odparowania (w temperaturze wrzenia) substancji o masie $m$ wynosi:

  $$
  Q = m \cdot L_p
  $$

  Dla wody pod normalnym ciśnieniem:
  - **ciepło topnienia lodu**: $L_t \approx 334\,000\ \frac{\text{J}}{\text{kg}}$ (czyli $334\ \text{kJ/kg}$),
  - **ciepło parowania wody (w $100\ ^\circ\text{C}$)**: $L_p \approx 2\,260\,000\ \frac{\text{J}}{\text{kg}}$ (czyli $2260\ \text{kJ/kg}$).

  Podczas krzepnięcia i skraplania substancja **oddaje** otoczeniu dokładnie takie same ilości energii!
```

Spójrz na liczby dla $1\ \text{kg}$ wody – to robi ogromne wrażenie:
- Stopienie $1\ \text{kg}$ lodu w $0\ ^\circ\text{C}$ wymaga $334\ \text{kJ}$.
- Ogrzanie tego $1\ \text{kg}$ wody od $0\ ^\circ\text{C}$ aż do wrzenia ($100\ ^\circ\text{C}$) wymaga $420\ \text{kJ}$.
- Ale zamiana tego samego $1\ \text{kg}$ wrzątku w parę wodną wymaga aż **$2260\ \text{kJ}$** – ponad pięć razy więcej niż całe podgrzewanie od lodu do wrzenia!

```callout
kind: uwaga
title: Dlaczego poparzenie parą wodną 100 °C jest znacznie groźniejsze niż wodą 100 °C?
text: 'Jeśli na dłoń wyleje się kropla wrzącej wody o temperaturze $100\ ^\circ\text{C}$, woda stygnie do temperatury skóry ($37\ ^\circ\text{C}$) i oddaje około $265\ \text{kJ}$ na każdy kilogram. Gdy jednak skóry dotknie **para wodna o temperaturze $100\ ^\circ\text{C}$**, to najpierw **skrapla się** w wodę $100\ ^\circ\text{C}$, uwalniając błyskawicznie potężne **ciepło skraplania** ($2260\ \text{kJ/kg}$!), a dopiero potem ta wrząca woda dodatkowo stygnie! Ta sama masa pary oddaje skórze prawie **dziesięć razy więcej energii** niż wrzątek w tej samej temperaturze!'
```

Ten sam mechanizm – tylko działający w naszą korzyść – ratuje nas w upał. Kiedy skóra jest wilgotna od potu, parująca woda pobiera z naszego ciała olbrzymie ciepło parowania i skutecznie nas chłodzi!

## Zadania i ćwiczenia

```order
task: Uporządkuj etapy ogrzewania bryłki lodu na stałym palniku od najniższej do najwyższej energii wewnętrznej (krzywa grzania).
items:
  - 'Ogrzewanie lodu od $-15\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$ – temperatura rośnie.'
  - 'Topnienie lodu w $0\ ^\circ\text{C}$ – płaski odcinek wykresu, energia rozbija sieć krystaliczną.'
  - 'Ogrzewanie ciekłej wody od $0\ ^\circ\text{C}$ do $100\ ^\circ\text{C}$ – temperatura znowu rośnie.'
  - 'Wrzenie wody w $100\ ^\circ\text{C}$ – długi płaski odcinek, energia zrywa wiązania między cząsteczkami.'
  - 'Ogrzewanie pary wodnej powyżej $100\ ^\circ\text{C}$ – temperatura rośnie dalej.'
```

```reveal
title: 'Zadanie 1: Zagotowanie wody na herbatę'
prompt: 'W czajniku elektrycznym o mocy $P = 2000\ \text{W}$ znajduje się $m = 1\ \text{kg}$ wody o temperaturze początkowej $t_1 = 20\ ^\circ\text{C}$ ($c_w = 4200\ \text{J/(kg}\cdot\text{K)}$). a) Ile ciepła trzeba dostarczyć wodzie, aby doprowadzić ją do wrzenia ($100\ ^\circ\text{C}$)? b) Ile czasu to zajmie, jeśli pominiemy straty ciepła do otoczenia?'
hint: 'Oblicz $Q = m \cdot c_w \cdot \Delta T$, a następnie wyznacz czas z relacji $t = \frac{Q}{P}$.'
steps:
  - label: 'Część a) – Przyrost temperatury i potrzebne ciepło'
    text: 'Obliczamy przyrost temperatury wody od $20\ ^\circ\text{C}$ do $100\ ^\circ\text{C}$:'
    eq: '\Delta T = 100\ ^\circ\text{C} - 20\ ^\circ\text{C} = 80\ \text{K}'
    op: 'Podstawiamy dane do wzoru $Q = m \cdot c_w \cdot \Delta T$'
    why: 'Różnica temperatur w stopniach Celsjusza i w kelwinach ma tę samą wartość liczbową ($\Delta T = \Delta t$). Symbol $Q$ (od ang. *quantity of heat*) oznacza ciepło, a $c_w$ to ciepło właściwe wody.'
  - eq: 'Q = 1\ \text{kg} \cdot 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 80\ \text{K}'
    op: 'Obliczamy iloczyn'
    why: 'Kilogramy i kelwiny się skracają, dając energię cieplną w dżulach ($\text{J}$).'
  - eq: 'Q = 336\,000\ \text{J}'
    note: 'W kilodżulach to $Q = 336\ \text{kJ}$.'
    op: 'W części b) wyznaczamy czas grzania ze związku mocy z energią ($P = \frac{Q}{t}$)'
    why: 'Moc $P$ (od ang. *power*) oznacza liczbę dżuli przekazywanych w każdej sekundzie ($1\ \text{W} = 1\ \text{J/s}$), więc czas wynosi $t = \frac{Q}{P}$.'
  - label: 'Część b) – Czas zagotowania wody'
    eq: 't = \frac{336\,000\ \text{J}}{2000\ \text{W}}'
    op: 'Wykonujemy dzielenie i przeliczamy sekundy na minuty'
    why: 'Dżule podzielone przez waty ($\text{J/s}$) dają sekundy ($\text{s}$), a $1\ \text{min} = 60\ \text{s}$.'
  - eq: 't = 168\ \text{s}'
    note: 'Czyli $2\ \text{min}\ 48\ \text{s}$ (ponieważ $2 \cdot 60\ \text{s} + 48\ \text{s} = 168\ \text{s}$).'
result: 'a) Wodzie trzeba dostarczyć $336\ \text{kJ}$ ciepła. b) Bez strat ciepła potrwa to $168\ \text{s}$, czyli $2\ \text{min}\ 48\ \text{s}$ (w praktyce nieco ponad $3$ minuty, bo nagrzewa się też obudowa i część ciepła ucieka do powietrza).'
```

```reveal
title: 'Zadanie 2: Bilans cieplny – mieszanie zimnej i gorącej wody'
prompt: 'Do termosu wlano $0{,}3\ \text{kg}$ gorącej wody o temperaturze $80\ ^\circ\text{C}$ i dolano $0{,}2\ \text{kg}$ zimnej wody o temperaturze $20\ ^\circ\text{C}$. Zakładając brak strat ciepła, oblicz końcową temperaturę mieszaniny $t_k$.'
hint: 'Zapisz bilans cieplny $m_1 c_w (t_1 - t_k) = m_2 c_w (t_k - t_2)$. Zauważ, że $c_w$ występuje po obu stronach i skraca się!'
steps:
  - label: 'Krok 1 – Zapisanie bilansu cieplnego'
    text: 'Ciepło oddane przez wodę gorącą równa się ciepłu pobranemu przez wodę zimną:'
    eq: 'm_1 \cdot c_w \cdot (t_1 - t_k) = m_2 \cdot c_w \cdot (t_k - t_2)'
    op: 'Dzielimy obie strony równania przez ciepło właściwe wody $c_w$'
    why: 'Obie porcje to ta sama substancja (woda), więc niezerowy czynnik $c_w$ występuje po obu stronach i skraca się. W obu nawiasach odejmujemy temperaturę niższą od wyższej, by uniknąć pomyłek ze znakami.'
  - eq: 'm_1 (t_1 - t_k) = m_2 (t_k - t_2)'
    op: 'Podstawiamy masy ($m_1 = 0{,}3\ \text{kg}$, $m_2 = 0{,}2\ \text{kg}$) oraz temperatury ($80\ ^\circ\text{C}$ i $20\ ^\circ\text{C}$)'
    why: 'Jednostka masy ($\text{kg}$) stoi po obu stronach równania, więc się skraca, a szukaną temperaturę $t_k$ otrzymamy w stopniach Celsjusza.'
  - label: 'Krok 2 – Rozwiązanie równania względem $t_k$'
    eq: '0{,}3 \cdot (80 - t_k) = 0{,}2 \cdot (t_k - 20)'
    op: 'Wymnażamy oba nawiasy'
    why: 'Rozwijamy iloczyny, aby uwolnić niewiadomą $t_k$ z nawiasów.'
  - eq: '24 - 0{,}3\,t_k = 0{,}2\,t_k - 4'
    op: 'Dodajemy obustronnie $0{,}3\,t_k$ oraz $4$'
    why: 'Przenosimy wszystkie wyrazy z $t_k$ na prawą stronę ($0{,}2\,t_k + 0{,}3\,t_k = 0{,}5\,t_k$), a liczby na lewą ($24 + 4 = 28$).'
  - eq: '28 = 0{,}5\,t_k'
    op: 'Dzielimy obie strony przez $0{,}5$ (czyli mnożymy przez $2$)'
    why: 'Wyznaczamy szukaną temperaturę końcową $t_k$.'
  - eq: 't_k = 56\ ^\circ\text{C}'
result: 'Końcowa temperatura mieszaniny wynosi **$56\ ^\circ\text{C}$** (wynik leży bliżej $80\ ^\circ\text{C}$ niż $20\ ^\circ\text{C}$, bo gorącej wody było więcej – świetny test intuicji!).'
```

```reveal
title: 'Zadanie 3: Ile energii pochłania topnienie lodu w napoju?'
prompt: 'Oblicz całkowitą ilość ciepła potrzebną do stopienia $m = 0{,}5\ \text{kg}$ lodu o temperaturze $0\ ^\circ\text{C}$ ($L_t = 334\ \text{kJ/kg}$) i ogrzania powstałej z niego wody do $20\ ^\circ\text{C}$ ($c_w = 4{,}2\ \text{kJ/(kg}\cdot\text{K)}$).'
hint: 'Zadanie składa się z dwóch etapów: $Q_1 = m \cdot L_t$ (topnienie bez zmiany temperatury) oraz $Q_2 = m \cdot c_w \cdot \Delta T$ (ogrzewanie wody).'
steps:
  - label: 'Etap 1 – Topnienie lodu w temperaturze $0\ ^\circ\text{C}$'
    text: 'Korzystamy ze wzoru na ciepło topnienia $Q_1 = m \cdot L_t$:'
    eq: 'Q_1 = 0{,}5\ \text{kg} \cdot 334\ \text{kJ/kg}'
    op: 'Obliczamy ciepło topnienia $Q_1$'
    why: 'Podczas topnienia temperatura pozostaje stała ($0\ ^\circ\text{C}$), a dostarczona energia $Q_1$ rozbija sieć krystaliczną lodu ($L_t$ od ang. *latent heat* – ciepło utajone). Kilogramy się skracają i wynik wychodzi w $\text{kJ}$.'
  - eq: 'Q_1 = 167\ \text{kJ}'
    op: 'Obliczamy ciepło $Q_2$ potrzebne na ogrzanie powstałej wody od $0\ ^\circ\text{C}$ do $20\ ^\circ\text{C}$'
    why: 'Po całkowitym stopieniu lodu mamy $0{,}5\ \text{kg}$ ciekłej wody o temperaturze $0\ ^\circ\text{C}$, którą ogrzewamy o $\Delta T = 20\ \text{K}$ według wzoru $Q_2 = m \cdot c_w \cdot \Delta T$.'
  - label: 'Etap 2 – Ogrzewanie powstałej wody'
    eq: 'Q_2 = 0{,}5\ \text{kg} \cdot 4{,}2\ \frac{\text{kJ}}{\text{kg}\cdot\text{K}} \cdot 20\ \text{K}'
    op: 'Wykonujemy mnożenie'
    why: 'Ciepło właściwe podano w $\text{kJ/(kg}\cdot\text{K)}$, więc wynik również wyjdzie w kilodżulach – w tej samej jednostce co $Q_1$.'
  - eq: 'Q_2 = 42\ \text{kJ}'
    op: 'Sumujemy ciepło pobrane w obu etapach ($Q = Q_1 + Q_2$)'
    why: 'Oba procesy zachodzą kolejno po sobie, więc całkowita ilość energii jest sumą obu porcji ciepła.'
  - label: 'Etap 3 – Całkowite ciepło'
    eq: 'Q = 167\ \text{kJ} + 42\ \text{kJ} = 209\ \text{kJ}'
result: 'Całkowite ciepło wynosi **$209\ \text{kJ}$**. Samo topnienie lodu ($167\ \text{kJ}$) pochłania niemal czterokrotnie więcej ciepła niż późniejsze ogrzanie zimnej wody o $20\ ^\circ\text{C}$ ($42\ \text{kJ}$) – właśnie dlatego kostki lodu tak świetnie chłodzą napoje!'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego w słoneczny dzień piasek na plaży nagrzewa się do znacznie wyższej temperatury niż woda w morzu tuż obok?'
    options:
      - text: 'Piasek ma wielokrotnie mniejsze ciepło właściwe niż woda, więc ta sama dawka energii powoduje w nim dużo większy wzrost temperatury.'
        correct: true
      - text: 'Słońce świeci mocniej nad plażą niż nad wodą.'
        feedback: 'Natężenie promieniowania słonecznego w obu miejscach oddalonych o kilka metrów jest takie samo.'
      - text: 'Woda w ogóle nie pochłania energii słonecznej.'
        feedback: 'Woda pochłania mnóstwo energii, ale ze względu na ogromne ciepło właściwe ($4200\ \text{J/(kg}\cdot\text{K)}$) jej temperatura rośnie powoli.'
      - text: 'Piasek nie przewodzi ciepła, a woda jest metalem.'
        feedback: 'Woda nie jest metalem; decydującym czynnikiem różnicy temperatur jest ciepło właściwe (oraz mieszanie wody w morzu).'
  - question: 'Podczas topnienia kostek lodu w szklance na kuchence termometr pokazuje cały czas $0\ ^\circ\text{C}$, mimo że kuchenka nieprzerwanie dostarcza ciepło. Na co zużywana jest ta energia?'
    options:
      - text: 'Na osłabianie i rozrywanie wiązań między cząsteczkami w sieci krystalicznej lodu (wzrost energii potencjalnej cząsteczek).'
        correct: true
      - text: 'Energia znika w procesie topnienia.'
        feedback: 'Energia nigdy nie znika – zmienia się w energię potencjalną oddziaływań międzycząsteczkowych.'
      - text: 'Na szybkie przyspieszanie cząsteczek wody.'
        feedback: 'Gdyby rosła średnia energia kinetyczna cząsteczek, termometr pokazałby wzrost temperatury!'
      - text: 'Wyłącznie na ogrzanie powietrza wokół szklanki.'
        feedback: 'Większość ciepła z kuchenki wnika do mieszaniny i powoduje topnienie lodu.'
  - question: 'Do ogrzania $2\ \text{kg}$ pewnej cieczy o $10\ \text{K}$ potrzeba $40\ \text{kJ}$ ciepła. Ile wynosi ciepło właściwe tej cieczy?'
    options:
      - text: '$2000\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$'
        correct: true
      - text: '$2\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$'
        feedback: 'Najpierw zamień kilodżule na dżule ($40\ \text{kJ} = 40\,000\ \text{J}$), a potem podziel przez $2\ \text{kg} \cdot 10\ \text{K}$ – wynik to $2000\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$.'
      - text: '$800\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$'
        feedback: 'Ze wzoru $c = \frac{Q}{m \cdot \Delta T}$ podziel $40\,000\ \text{J}$ przez iloczyn $2\ \text{kg} \cdot 10\ \text{K}$, co daje $2000\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$.'
      - text: '$4000\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$'
        feedback: 'Nie zapomnij podzielić przez masę $m = 2\ \text{kg}$.'
  - question: 'Które przemiany stanów skupienia wymagają **dostarczenia** (pobrania) ciepła z otoczenia?'
    options:
      - text: 'Topnienie, parowanie i sublimacja.'
        correct: true
      - text: 'Krzepnięcie, skraplanie i resublimacja.'
        feedback: 'Te trzy przemiany wiążą cząsteczki ściślej, więc **oddają** ciepło do otoczenia.'
      - text: 'Topnienie, skraplanie i krzepnięcie.'
        feedback: 'Podczas skraplania i krzepnięcia substancja oddaje ciepło.'
      - text: 'Wyłącznie wrzenie.'
        feedback: 'Zarówno topnienie, parowanie (w tym wrzenie), jak i sublimacja pobierają energię na osłabianie wiązań.'
  - question: 'Dlaczego strumień pary wodnej o temperaturze $100\ ^\circ\text{C}$ powoduje znacznie cięższe oparzenia niż taka sama masa wrzącej wody o temperaturze $100\ ^\circ\text{C}$?'
    options:
      - text: 'Ponieważ para najpierw skrapla się na skórze, oddając ogromne ciepło skraplania ($2260\ \text{kJ/kg}$), a dopiero potem powstała wrząca woda dodatkowo stygnie.'
        correct: true
      - text: 'Ponieważ para wodna ma zawsze temperaturę powyżej $200\ ^\circ\text{C}$.'
        feedback: 'W pytaniu wyraźnie porównujemy parę i wodę o dokładnie tej samej temperaturze $100\ ^\circ\text{C}$.'
      - text: 'Ponieważ para wodna jest znacznie gęstsza niż ciekła woda.'
        feedback: 'Para wodna ma tysiące razy mniejszą gęstość niż woda ciekła – decyduje ciepło przemiany fazowej (skraplania).'
      - text: 'Ponieważ woda o $100\ ^\circ\text{C}$ nie oddaje skórze żadnego ciepła.'
        feedback: 'Wrzątek oczywiście mocno parzy, ale para o tej samej masie i temperaturze oddaje skórze wielokrotnie więcej energii.'
```

## Podsumowanie

- **Ciepło właściwe** $c$ określa, ile energii trzeba dostarczyć $1\ \text{kg}$ substancji, aby podnieść jej temperaturę o $1\ \text{K}$: $Q = m \cdot c \cdot \Delta T$.
- Ogromne ciepło właściwe wody ($4200\ \text{J/(kg}\cdot\text{K)}$) łagodzi klimat nad morzami, chroni organizm przed nagłymi skokami temperatury i czyni wodę świetnym nośnikiem ciepła.
- W izolowanym układzie (kalorymetrze) obowiązuje **bilans cieplny**: $Q_{\text{oddane}} = Q_{\text{pobrane}}$.
- Podczas topnienia i wrzenia temperatura **stoi w miejscu** (płaskie odcinki krzywej grzania), ponieważ dostarczana energia służy do zrywania wiązań między cząsteczkami ($Q = m \cdot L_t$ oraz $Q = m \cdot L_p$).
- **Ciepło parowania wody** ($2260\ \text{kJ/kg}$) jest ogromne – dlatego parujący pot skutecznie chłodzi organizm, a skraplająca się para wodna o $100\ ^\circ\text{C}$ wyjątkowo silnie parzy.
