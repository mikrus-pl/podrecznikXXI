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
title: 'Przykład – ciepło właściwe metalowej śruby'
intro: 'Dane: woda $m_w = 0{,}2\ \text{kg}$ o temperaturze $t_2 = 20\ ^\circ\text{C}$, $c_w = 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$; metalowa śruba $m_{\text{met}} = 0{,}2\ \text{kg}$ rozgrzana do $t_1 = 90\ ^\circ\text{C}$; po wrzuceniu śruby temperatura wyrównała się na $t_k = 26{,}8\ ^\circ\text{C}$. Szukane: ciepło właściwe metalu $c_{\text{met}}$.'
idea: 'Ciepło płynie z ciała cieplejszego do zimniejszego, aż temperatury się wyrównają. Jeśli nic nie ucieka na zewnątrz, śruba oddaje dokładnie tyle energii, ile pobiera woda: $Q_{\text{odd}} = Q_{\text{pob}}$. Najpierw liczymy ciepło pobrane przez wodę – o niej wiemy wszystko – a potem z niego ciepło właściwe metalu.'
steps:
  - eq: 'Q_{\text{pob}} = m_w \cdot c_w \cdot (t_k - t_2)'
    op: 'Podstawiamy dane wody'
    why: 'Ciepło właściwe mówi, ile dżuli trzeba, żeby ogrzać $1\ \text{kg}$ substancji o $1\ \text{K}$. Na $m_w$ kilogramów i na przyrost o $(t_k - t_2)$ kelwinów potrzeba odpowiednio więcej. Woda ogrzała się o $26{,}8 - 20 = 6{,}8$ stopnia, czyli o $6{,}8\ \text{K}$ – przyrost w obu skalach jest taki sam.'
  - eq: 'Q_{\text{pob}} = 0{,}2\ \text{kg} \cdot 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 6{,}8\ \text{K}'
    op: 'Mnożymy: $0{,}2 \cdot 4200 = 840$, potem $840 \cdot 6{,}8$'
    why: 'Kilogramy i kelwiny skracają się z mianownikiem jednostki ciepła właściwego – zostają dżule.'
  - eq: 'Q_{\text{pob}} = 5712\ \text{J}'
    op: 'Śruba oddała tyle samo ciepła'
    why: 'Energia nie znika: w izolowanym naczyniu całe ciepło oddane przez stygnącą śrubę przeszło do wody. Zatem $Q_{\text{odd}} = 5712\ \text{J}$.'
  - eq: 'Q_{\text{odd}} = m_{\text{met}} \cdot c_{\text{met}} \cdot (t_1 - t_k)'
    op: 'Dzielimy obie strony przez $m_{\text{met}} \cdot (t_1 - t_k)$'
    why: 'Szukane $c_{\text{met}}$ jest pomnożone przez masę i spadek temperatury – dzielenie przez nie zostawia samo $c_{\text{met}}$. Sens: ile ciepła przypada na $1\ \text{kg}$ metalu i na $1\ \text{K}$.'
  - eq: 'c_{\text{met}} = \frac{Q_{\text{odd}}}{m_{\text{met}} \cdot (t_1 - t_k)}'
    op: 'Podstawiamy; śruba ostygła o $90 - 26{,}8 = 63{,}2\ \text{K}$'
    why: 'Śruba stygła, więc w nawiasie od jej temperatury początkowej odejmujemy końcową – spadek temperatury wychodzi dodatni.'
  - eq: 'c_{\text{met}} = \frac{5712\ \text{J}}{0{,}2\ \text{kg} \cdot 63{,}2\ \text{K}}'
    op: 'Liczymy mianownik $0{,}2 \cdot 63{,}2 = 12{,}64$ i dzielimy'
final: 'c_{\text{met}} \approx 452\ \frac{\text{J}}{\text{kg}\cdot\text{K}}'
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
intro: 'Dane: $P = 2000\ \text{W}$, $m = 1\ \text{kg}$, $t_1 = 20\ ^\circ\text{C}$, wrzenie w $100\ ^\circ\text{C}$, $c_w = 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}}$. Szukane: a) ciepło $Q$, b) czas grzania $t$.'
idea: 'Ciepło potrzebne do ogrzania wody rośnie z jej masą i z przyrostem temperatury: $Q = m \cdot c_w \cdot \Delta T$. Moc czajnika mówi, ile dżuli dostarcza on w każdej sekundzie – czas to więc potrzebne ciepło podzielone przez moc.'
parts:
  - label: 'a) potrzebne ciepło'
    task: 'Q = m \cdot c_w \cdot \Delta T'
    steps:
      - eq: '\Delta T = 100\ ^\circ\text{C} - 20\ ^\circ\text{C} = 80\ \text{K}'
        op: 'Podstawiamy do wzoru'
        why: 'Kelwin i stopień Celsjusza to działki tej samej szerokości, więc przyrost o $80\ ^\circ\text{C}$ to przyrost o $80\ \text{K}$.'
      - eq: 'Q = 1\ \text{kg} \cdot 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 80\ \text{K}'
        op: 'Mnożymy'
        why: '$4200\ \text{J}$ ogrzewa $1\ \text{kg}$ wody o $1\ \text{K}$, więc na $80\ \text{K}$ potrzeba $80$ razy więcej. Kilogramy i kelwiny się skracają, zostają dżule.'
    final: 'Q = 336\,000\ \text{J} = 336\ \text{kJ}'
  - label: 'b) czas grzania'
    task: 't = \frac{Q}{P}'
    steps:
      - eq: 't = \frac{336\,000\ \text{J}}{2000\ \text{W}}'
        op: 'Dzielimy'
        why: 'Moc $2000\ \text{W}$ to $2000\ \text{J}$ w każdej sekundzie ($1\ \text{W} = 1\ \text{J/s}$). Pytamy, ile takich sekund trzeba, żeby zebrać $336\,000\ \text{J}$ – dżule się skracają, zostają sekundy.'
      - eq: 't = 168\ \text{s}'
        op: 'Zamieniamy na minuty i sekundy'
        why: 'Minuta ma $60\ \text{s}$: w $168\ \text{s}$ mieszczą się $2$ pełne minuty ($120\ \text{s}$) i zostaje $48\ \text{s}$.'
    final: 't = 168\ \text{s} = 2\ \text{min}\ 48\ \text{s}'
result: 'a) Wodzie trzeba dostarczyć $336\ \text{kJ}$ ciepła. b) Bez strat ciepła potrwa to $168\ \text{s}$, czyli $2\ \text{min}\ 48\ \text{s}$ (w praktyce nieco ponad $3$ minuty, bo nagrzewa się też obudowa i część ciepła ucieka do powietrza).'
```

```reveal
title: 'Zadanie 2: Bilans cieplny – mieszanie zimnej i gorącej wody'
prompt: 'Do termosu wlano $0{,}3\ \text{kg}$ gorącej wody o temperaturze $80\ ^\circ\text{C}$ i dolano $0{,}2\ \text{kg}$ zimnej wody o temperaturze $20\ ^\circ\text{C}$. Zakładając brak strat ciepła, oblicz końcową temperaturę mieszaniny $t_k$.'
hint: 'Zapisz bilans cieplny $m_1 c_w (t_1 - t_k) = m_2 c_w (t_k - t_2)$. Zauważ, że $c_w$ występuje po obu stronach i skraca się!'
intro: 'Dane: gorąca woda $m_1 = 0{,}3\ \text{kg}$, $t_1 = 80\ ^\circ\text{C}$; zimna woda $m_2 = 0{,}2\ \text{kg}$, $t_2 = 20\ ^\circ\text{C}$; brak strat ciepła. Szukane: temperatura końcowa $t_k$.'
idea: 'Gorąca woda stygnie, a zimna się ogrzewa, aż obie mają tę samą temperaturę $t_k$. Bez strat ciepło oddane przez gorącą wodę jest równe ciepłu pobranemu przez zimną – zapisujemy tę równość (bilans cieplny) i rozwiązujemy ją jak równanie z niewiadomą $t_k$.'
steps:
  - eq: 'm_1 \cdot c_w \cdot (t_1 - t_k) = m_2 \cdot c_w \cdot (t_k - t_2)'
    op: 'Dzielimy obie strony przez $c_w$'
    why: 'Po lewej ciepło oddane przez gorącą wodę, po prawej – pobrane przez zimną. W każdym nawiasie od wyższej temperatury odejmujemy niższą, żeby oba ciepła były dodatnie. Obie porcje to woda, więc to samo $c_w$ stoi po obu stronach i się skraca.'
  - eq: 'm_1 (t_1 - t_k) = m_2 (t_k - t_2)'
    op: 'Podstawiamy masy i temperatury'
    why: 'Kilogramy stoją po obu stronach, więc też się skracają – $t_k$ wyjdzie w stopniach Celsjusza.'
  - eq: '0{,}3 \cdot (80 - t_k) = 0{,}2 \cdot (t_k - 20)'
    op: 'Wymnażamy nawiasy'
    why: 'Liczbę przed nawiasem mnożymy przez każdy wyraz w nawiasie: $0{,}3 \cdot 80 = 24$ i $0{,}3 \cdot t_k$, a po prawej $0{,}2 \cdot t_k$ i $0{,}2 \cdot 20 = 4$.'
  - eq: '24 - 0{,}3\,t_k = 0{,}2\,t_k - 4'
    op: 'Dodajemy $0{,}3\,t_k$ do obu stron'
    why: 'Zbieramy niewiadomą po jednej stronie. Dodanie tego samego do obu stron nie psuje równości – jak dołożenie jednakowego odważnika na obie szalki wagi: $0{,}2\,t_k + 0{,}3\,t_k = 0{,}5\,t_k$.'
  - eq: '24 = 0{,}5\,t_k - 4'
    op: 'Dodajemy $4$ do obu stron'
    why: 'Teraz liczbę bez $t_k$ przenosimy na lewą stronę: $24 + 4 = 28$.'
  - eq: '28 = 0{,}5\,t_k'
    op: 'Dzielimy obie strony przez $0{,}5$'
    why: 'Połowa $t_k$ to $28$, więc całe $t_k$ jest dwa razy większe. Dzielenie przez $0{,}5$ to mnożenie przez $2$.'
final: 't_k = 56\ ^\circ\text{C}'
result: 'Końcowa temperatura mieszaniny wynosi **$56\ ^\circ\text{C}$** (wynik leży bliżej $80\ ^\circ\text{C}$ niż $20\ ^\circ\text{C}$, bo gorącej wody było więcej – świetny test intuicji!).'
```

```reveal
title: 'Zadanie 3: Ile energii pochłania topnienie lodu w napoju?'
prompt: 'Oblicz całkowitą ilość ciepła potrzebną do stopienia $m = 0{,}5\ \text{kg}$ lodu o temperaturze $0\ ^\circ\text{C}$ ($L_t = 334\ \text{kJ/kg}$) i ogrzania powstałej z niego wody do $20\ ^\circ\text{C}$ ($c_w = 4{,}2\ \text{kJ/(kg}\cdot\text{K)}$).'
hint: 'Zadanie składa się z dwóch etapów: $Q_1 = m \cdot L_t$ (topnienie bez zmiany temperatury) oraz $Q_2 = m \cdot c_w \cdot \Delta T$ (ogrzewanie wody).'
intro: 'Dane: $m = 0{,}5\ \text{kg}$ lodu w $0\ ^\circ\text{C}$, ciepło topnienia $L_t = 334\ \text{kJ/kg}$, ciepło właściwe wody $c_w = 4{,}2\ \frac{\text{kJ}}{\text{kg}\cdot\text{K}}$, temperatura końcowa $20\ ^\circ\text{C}$. Szukane: całkowite ciepło $Q$.'
idea: 'Ogrzewanie idzie w dwóch etapach. Najpierw lód się topi: temperatura stoi w miejscu na $0\ ^\circ\text{C}$, a cała energia idzie na rozerwanie sieci krystalicznej. Potem woda z lodu ogrzewa się od $0$ do $20\ ^\circ\text{C}$. Każdy etap potrzebuje własnej porcji ciepła – całość to ich suma.'
parts:
  - label: 'a) topnienie lodu w $0\ ^\circ\text{C}$'
    task: 'Q_1 = m \cdot L_t'
    steps:
      - eq: 'Q_1 = 0{,}5\ \text{kg} \cdot 334\ \text{kJ/kg}'
        op: 'Mnożymy; kilogramy się skracają'
        why: 'Ciepło topnienia $334\ \text{kJ/kg}$ znaczy: każdy kilogram lodu potrzebuje $334\ \text{kJ}$, żeby stać się wodą o tej samej temperaturze. Mamy pół kilograma, więc potrzeba połowy tej energii.'
    final: 'Q_1 = 167\ \text{kJ}'
  - label: 'b) ogrzanie wody od $0$ do $20\ ^\circ\text{C}$'
    task: 'Q_2 = m \cdot c_w \cdot \Delta T'
    steps:
      - eq: 'Q_2 = 0{,}5\ \text{kg} \cdot 4{,}2\ \frac{\text{kJ}}{\text{kg}\cdot\text{K}} \cdot 20\ \text{K}'
        op: 'Mnożymy'
        why: 'Z lodu powstało tyle samo wody – $0{,}5\ \text{kg}$ – i ogrzewamy ją o $20\ ^\circ\text{C}$, czyli o $20\ \text{K}$. Ciepło właściwe podano w kilodżulach, więc wynik też wyjdzie w kilodżulach, jak $Q_1$.'
    final: 'Q_2 = 42\ \text{kJ}'
  - label: 'c) całe ciepło'
    task: 'Q = Q_1 + Q_2'
    steps:
      - eq: 'Q = 167\ \text{kJ} + 42\ \text{kJ}'
        op: 'Dodajemy'
        why: 'Etapy następują po sobie i każdy zużywa własną porcję energii, więc porcje się sumują.'
    final: 'Q = 209\ \text{kJ}'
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
