---
title: "Transformator i linie wysokiego napięcia: jak prąd dociera do domu bez wielkich strat?"
requirements: ["X.12"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz liczbowo na podstawie wzorów $P = U \cdot I$ i $P_{\text{strat}} = I^2 \cdot R$, dlaczego przesył energii na duże odległości wymaga bardzo wysokiego napięcia,
  - opiszesz budowę i zasadę działania transformatora oraz wyjaśnisz rolę pakietowanego rdzenia z izolowanych blaszek,
  - uzasadnisz, dlaczego transformator działa wyłącznie przy prądzie zmiennym (AC), a nie działa na stały prąd (DC),
  - zastosujesz w obliczeniach równanie przekładni $\frac{U_1}{U_2} = \frac{n_1}{n_2}$ oraz bilans mocy idealnego transformatora $U_1 \cdot I_1 = U_2 \cdot I_2$.
keywords: [transformator, przekładnia zwojowa, uzwojenie pierwotne, uzwojenie wtórne, linie wysokiego napięcia, straty przesyłowe, prądy wirowe, wojna prądów]
---

## Zagadka wielkich słupów: po co na polach 400 000 V, skoro w domu jest 230 V?

Jadąc pociągiem lub samochodem przez Polskę, widzisz co chwila potężne stalowe słupy kratownicowe z grubymi przewodami i żółtymi tabliczkami ostrzegawczymi: `110 kV`, `220 kV`, a na głównych magistralach aż `400 kV` – czyli czterysta tysięcy woltów!

Na pierwszy rzut oka brzmi to jak czyste szaleństwo inżynierów. Przecież żadna lodówka, żaden komputer ani żaden telewizor nie działa na $400\,000\text{ V}$! Budowanie linii najwyższych napięć jest niezwykle drogie, wymaga gigantycznych izolatorów i wysokich słupów z daleka od budynków. A potem i tak tuż obok Twojego domu trzeba postawić kolejne urządzenia, które zbiją te setki tysięcy woltów z powrotem do bezpiecznych $230\text{ V}$.

Po co ta cała gimnastyka z podnoszeniem i ponownym obniżaniem napięcia? Odpowiedź kryje się w jednym jedynym kwadracie ze wzoru na grzanie się przewodów – i to właśnie ten kwadrat ponad sto lat temu rozstrzygnął legendarną **wojnę prądów** (*War of the Currents*)!

## Rachunek, który wygrywa „wojnę prądów”: potęga wzoru I²R

Każdy przewód energetyczny – choćby wykonany z grubego aluminium lub miedzi – ma na długości dziesiątek lub setek kilometrów pewien niezerowy **opór elektryczny** $R$ (ang. *resistance*). Kiedy przez taki przewód płynie prąd o natężeniu $I$, elektrony zderzają się z atomami metalu i rozgrzewają drut – dokładnie tak jak w grzałce tostera. To ciepło ucieka bezpowrotnie w powietrze jako **straty przesyłowe**.

Zestawmy ze sobą dwa kluczowe wzory z nauki o prądzie elektrycznym:

1. **Moc przesyłana** z elektrowni do miasta:

$$
P = U \cdot I \qquad \implies \qquad I = \frac{P}{U}
$$

2. **Moc tracona na grzanie drutów** (prawo Joule'a–Lenza):

$$
P_{\text{strat}} = I^2 \cdot R
$$

Spójrz uważnie na ten drugi wzór: **straty ciepła nie zależą wprost od napięcia linii, lecz od KWADRATU natężenia prądu $I^2$!** To oznacza, że tę samą moc $P$ możesz przesłać albo jako „niskie napięcie i ogromny prąd”, albo jako „ogromne napięcie i malutki prąd”. Zobaczmy na konkretnych liczbach, jaka jest między nimi przepaść!

### Liczbowy eksperyment: dwa sposoby przesłania 1 MW mocy

Załóżmy, że niewielka elektrownia przesyła do miasteczka moc $P = 1\text{ MW} = 1\,000\,000\text{ W}$ (tyle, ile pobiera około $500$ włączonych naraz czajników elektrycznych) linią przesyłową o całkowitym oporze przewodów $R = 2\ \Omega$. Porównajmy dwa warianty – w drugim podnosimy napięcie dokładnie **$100$ razy**:

```scene
model: fizyka/pradnica-i-transformator
title: 'Ta sama moc, różne napięcie przesyłu'
caption: 'Elektrownia wysyła do miasta stale $1\text{ MW}$ linią o oporze $2\ \Omega$. Wybierz napięcie przesyłu i zobacz, jaki prąd musi płynąć i ile mocy zamienia się w ciepło w przewodach. Rysunek jest schematem.'
height: 440
markers: false
params: { tryb: linia, moc: 1, opor: 2, baza: 2 }
controls:
  - id: napiecie
    label: Napięcie przesyłu
    type: choice
    value: 2
    options: [{ value: 2, label: 2 kV }, { value: 20, label: 20 kV }, { value: 200, label: 200 kV }, { value: 400, label: 400 kV }]
steps:
  - title: 'Wariant A: 2 kV'
    text: 'Żeby przy napięciu $2\text{ kV}$ przesłać $1\text{ MW}$, w linii musi płynąć prąd $I = \frac{P}{U} = 500\text{ A}$. Gruba zielona strzałka to ten prąd.'
    focus: linia
    state: { napiecie: 2 }
  - title: Połowa mocy grzeje druty
    text: 'Elektrony zderzają się z atomami metalu i oddają im energię. Moc tych strat to $I^2 R = (500\text{ A})^2 \cdot 2\ \Omega = 500\text{ kW}$ – połowa tego, co wysłała elektrownia. Pomarańczowa część paska nie dociera do miasta.'
    state: { napiecie: 2 }
  - title: 'Wariant B: 200 kV'
    text: 'Napięcie jest $100$ razy wyższe, więc tę samą moc przenosi prąd $100$ razy mniejszy: $5\text{ A}$. Straty zależą od **kwadratu** prądu: $(5\text{ A})^2 \cdot 2\ \Omega = 50\text{ W}$, czyli $10\,000$ razy mniej.'
    state: { napiecie: 200 }
  - title: Sprawdź regułę
    text: 'Ustaw $20\text{ kV}$. Napięcie jest $10$ razy wyższe niż w wariancie A. Zanim spojrzysz na liczby, przewidź: ile razy zmalał prąd i ile razy zmalały straty?'
    state: { napiecie: 20 }
  - title: Twoja kolej
    text: 'Wybierz $400\text{ kV}$ – tyle mają główne linie w Polsce. Policz prąd i straty w zeszycie, a potem porównaj z modelem.'
    state: { napiecie: 400 }
parts:
  - id: elektrownia
    name: Elektrownia
    text: 'Wysyła stałą moc $P = U \cdot I$. Im wyższe napięcie przesyłu, tym mniejszy prąd wystarcza.'
  - id: linia
    name: Linia przesyłowa
    text: 'Przewody o oporze $R$. Płynący prąd ogrzewa je z mocą $I^2 R$.'
  - id: miasto
    name: Odbiorcy
    text: 'Do miasta dociera moc pomniejszona o straty w linii.'
  - id: straty
    name: Bilans mocy
    text: 'Zielona część paska to moc, która dociera do miasta, pomarańczowa – ciepło oddane przez przewody do otoczenia.'
```

**Wariant A: niskie napięcie przesyłowe $U_{\text{A}} = 2\text{ kV} = 2\,000\text{ V}$**

Najpierw obliczamy potrzebne natężenie prądu:

$$
I_{\text{A}} = \frac{P}{U_{\text{A}}} = \frac{1\,000\,000\text{ W}}{2\,000\text{ V}} = 500\text{ A}
$$

Teraz obliczamy straty cieplne w przewodach o oporze $R = 2\ \Omega$:

$$
P_{\text{strat,A}} = I_{\text{A}}^2 \cdot R = (500\text{ A})^2 \cdot 2\ \Omega = 250\,000 \cdot 2\text{ W} = 500\,000\text{ W} = 500\text{ kW}
$$

Katastrofa! **Aż połowa całej wyprodukowanej energii ($50\%$)** marnuje się po drodze na podgrzewanie powietrza i ptaków siedzących na drutach! (A przy próbie przesłania $1\text{ MW}$ pod domowym napięciem $230\text{ V}$ potrzebny byłby prąd ponad $4300\text{ A}$ – na linii o oporze $2\ \Omega$ to wręcz fizycznie niemożliwe, a przewody błyskawicznie by się przegrzały i stopiły!).

**Wariant B: podnosimy napięcie $100$ razy, do $U_{\text{B}} = 200\text{ kV} = 200\,000\text{ V}$**

Potrzebne natężenie prądu maleje dokładnie $100$ razy:

$$
I_{\text{B}} = \frac{P}{U_{\text{B}}} = \frac{1\,000\,000\text{ W}}{200\,000\text{ V}} = 5\text{ A}
$$

Straty cieplne w dokładnie tych samych drutach ($R = 2\ \Omega$) wynoszą teraz:

$$
P_{\text{strat,B}} = I_{\text{B}}^2 \cdot R = (5\text{ A})^2 \cdot 2\ \Omega = 25 \cdot 2\text{ W} = 50\text{ W}
$$

Szokujący rezultat! Zamiast marnować $500\,000\text{ W}$, tracimy zaledwie **$50\text{ W}$** (tyle, ile pobiera jedna stara żarówka) – to zaledwie $0{,}005\%$ przesyłanej mocy!

Porównaj oba wyniki:

$$
\frac{P_{\text{strat,A}}}{P_{\text{strat,B}}} = \frac{500\,000\text{ W}}{50\text{ W}} = 10\,000
$$

**Podniesienie napięcia $100$ razy zmniejszyło prąd $100$ razy, a straty ciepła ($I^2 \cdot R$) spadły aż $100^2 = 10\,000$ razy!** W ogólności: jeśli podniesiesz napięcie $k$ razy przy tej samej przesyłanej mocy, straty w kablach maleją **$k^2$ razy**. Co więcej, skoro przez przewody płynie $100$ razy mniejszy prąd, druty mogą być znacznie cieńsze i lżejsze, co oszczędza tysiące ton metalu!

```callout
kind: ciekawostka
title: Wojna prądów – dlaczego Nikola Tesla i George Westinghouse pokonali Thomasa Edisona?
text: |
  Pod koniec XIX wieku rozgorzała słynna „wojna prądów” (*War of the Currents*). Thomas Edison forsował sieci prądu stałego (DC), ale przy ówczesnej technologii nie potrafił prosto i tanio podnosić ani obniżać napięcia stałego – jego elektrownie musiałyby stać w mieście co 1–2 kilometry, inaczej ogromne straty $I^2 R$ pochłonęłyby niemal cały prąd.

  Nikola Tesla i przemysłowiec George Westinghouse postawili na prąd przemienny (AC), ponieważ jego napięcie można zmieniać niemal bez strat za pomocą prostego urządzenia bez żadnych ruchomych części: **transformatora**. To zwycięstwo pozwoliło budować wielkie elektrownie z dala od miast i przesyłać prąd na setki kilometrów.

  Dziś fizyka zatoczyła ciekawe koło: dzięki nowoczesnej energoelektronice na ultradługich trasach (np. w podmorskim kablu SwePol Link łączącym Polskę ze Szwecją) wraca się do wysokonapięciowego prądu stałego **HVDC** (*High-Voltage Direct Current*), ale w codziennej sieci lądowej nadal niepodzielnie królują transformatory AC!
```

## Jak zbudowany jest transformator i jak działa pod maską?

Skoro wysokie napięcie ratuje sieć przed stratami, potrzebujemy niezawodnego urządzenia, które przy elektrowni podniesie napięcie do $400\text{ kV}$, a pod Twoim blokiem bezpiecznie obniży je z powrotem do $230\text{ V}$. Tym urządzeniem jest **transformator** (ang. *transformer*, od łac. *transformare* = przekształcać).

```scene
model: fizyka/pradnica-i-transformator
title: 'Transformator: dwa uzwojenia na wspólnym rdzeniu'
caption: 'Jedna pętla na rysunku to około 100 zwojów. Fioletowe strzałki pokazują strumień magnetyczny w rdzeniu, wykresy – strumień i napięcie wtórne w czasie (ruch zwolniony, przy prądzie stałym oś czasu jest umowna). Transformator jest idealny.'
height: 480
markers: false
params: { tryb: transformator, i2: 0.8 }
controls:
  - id: zrodlo
    label: Źródło
    type: choice
    value: ac
    options: [{ value: ac, label: 'przemienne 230 V' }, { value: dc, label: 'stałe 12 V' }]
  - { id: n1, label: 'Zwoje pierwotne n₁', type: slider, min: 80, max: 2000, step: 20, value: 1600 }
  - { id: n2, label: 'Zwoje wtórne n₂', type: slider, min: 80, max: 2000, step: 20, value: 80 }
  - { id: ruch, label: Pokaż przebieg w czasie, type: toggle, value: false }
  - { id: bilans, label: Prądy i moc, type: toggle, value: false }
steps:
  - title: Trzy części
    text: 'Z lewej **uzwojenie pierwotne** ($n_1 = 1600$ zwojów) podłączone do sieci, z prawej **uzwojenie wtórne** ($n_2 = 80$ zwojów) z żarówką. Uzwojenia nie są połączone żadnym przewodem – łączy je tylko stalowy **rdzeń**.'
    state: { zrodlo: ac, n1: 1600, n2: 80, ruch: false, bilans: false }
  - title: Zmienny prąd, zmienny strumień
    text: 'Prąd przemienny w uzwojeniu pierwotnym namagnesowuje rdzeń raz w jedną, raz w drugą stronę. Strumień $\Phi$ w rdzeniu (fioletowy wykres) rośnie, maleje i zmienia zwrot. Napięcie wtórne jest największe wtedy, gdy strumień zmienia się najszybciej – gdy fioletowa krzywa przecina oś.'
    state: { zrodlo: ac, n1: 1600, n2: 80, ruch: true, bilans: false }
  - title: Tyle samo woltów na każdy zwój
    text: 'Przez każdy zwój obu uzwojeń przechodzi ten sam zmienny strumień, więc na każdym indukuje się takie samo napięcie: $\frac{230\text{ V}}{1600} \approx 0{,}144\text{ V}$. Uzwojenie wtórne ma $80$ zwojów połączonych szeregowo: $80 \cdot 0{,}144\text{ V} = 11{,}5\text{ V}$.'
    state: { zrodlo: ac, n1: 1600, n2: 80, ruch: false, bilans: false }
  - title: Zamieniamy liczby zwojów
    text: 'Teraz po stronie wtórnej jest $20$ razy **więcej** zwojów niż po pierwotnej. Na każdy zwój przypada $\frac{230\text{ V}}{80}$, a zwojów wtórnych jest $1600$ – transformator podwyższa napięcie $20$ razy.'
    state: { zrodlo: ac, n1: 80, n2: 1600, ruch: false, bilans: false }
  - title: Źródło stałe
    text: 'Podłączamy akumulator $12\text{ V}$. W chwili włączenia strumień narasta i żarówka błyska. Potem prąd pierwotny jest stały, strumień przestaje się zmieniać ($\Delta\Phi = 0$) i napięcie wtórne spada do zera – niezależnie od liczby zwojów.'
    state: { zrodlo: dc, n1: 80, n2: 1600, ruch: true, bilans: false }
  - title: Napięcie w dół, prąd w górę
    text: 'Wracamy do transformatora dzwonkowego. Żarówka pobiera $0{,}8\text{ A}$ przy $11{,}5\text{ V}$, czyli $9{,}2\text{ W}$. Tę samą moc uzwojenie pierwotne pobiera z sieci przy $230\text{ V}$ – wystarcza do tego prąd $20$ razy mniejszy. Transformator nie wytwarza energii.'
    state: { zrodlo: ac, n1: 1600, n2: 80, ruch: false, bilans: true }
parts:
  - id: zrodlo-napiecia
    name: Źródło napięcia
    text: 'Sieć $230\text{ V}$ prądu przemiennego albo akumulator $12\text{ V}$ prądu stałego.'
  - id: uzwojenie-pierwotne
    name: Uzwojenie pierwotne
    text: 'Zwojnica o $n_1$ zwojach podłączona do źródła. Jej prąd wytwarza strumień magnetyczny w rdzeniu.'
  - id: rdzen
    name: Rdzeń
    text: 'Zamknięta ramka ze stalowych blaszek. Prowadzi niemal cały strumień magnetyczny przez oba uzwojenia.'
  - id: uzwojenie-wtorne
    name: Uzwojenie wtórne
    text: 'Zwojnica o $n_2$ zwojach. Zmienny strumień indukuje w niej napięcie $U_2 = U_1 \cdot \frac{n_2}{n_1}$.'
  - id: odbiornik
    name: Odbiornik
    text: 'Żarówka podłączona do uzwojenia wtórnego. Świeci tylko wtedy, gdy strumień w rdzeniu się zmienia.'
```

Jego budowa jest zadziwiająco prosta – nie ma tu żadnych wirników, szczotek ani ścierających się łożysk! Składa się zaledwie z trzech części:

1. **Uzwojenie pierwotne** (ang. *primary coil*) – zwojnica nawinięta z drutu miedzianego o liczbie zwojów $n_1$, podłączona do źródła napięcia przemiennego $U_1$.
2. **Uzwojenie wtórne** (ang. *secondary coil*) – druga, elektrycznie całkowicie oddzielona zwojnica o liczbie zwojów $n_2$, podłączona do odbiornika (napięcie $U_2$).
3. **Rdzeń ferromagnetyczny** (ang. *ferromagnetic core*) – zamknięta ramka z miękkiej stali krzemowej, przez którą przechodzą oba uzwojenia.

```text
          zmienny strumien magnetyczny Phi(t) w rdzeniu
              +===================================+
              |  --->   --->   --->   --->   ---> |
       n1     |                                   |     n2
  U1 (AC) ----)  uzwojenie             uzwojenie  (---- U2 (AC)
    I1   ---->|  pierwotne              wtorne    |---->  I2
              )  (primary)            (secondary) (
  zrodlo ----)|                                   |(---- odbiornik
              |  <---   <---   <---   <---   <--- |
              +===================================+
                rdzen z cienkich izolowanych blaszek
```

```steps
title: Jak energia przeskakuje bez kabli między uzwojeniami transformatora?
steps:
  - icon: 1️⃣
    title: 'Zmienny prąd tworzy zmienne pole'
    text: 'Do uzwojenia pierwotnego podłączasz napięcie przemienne $U_1$. Płynący prąd przemienny $I_1$ zamienia cewkę pierwotną w elektromagnes, którego pole magnetyczne rośnie, maleje i odwraca bieguny $50$ razy na sekundę.'
  - icon: 2️⃣
    title: 'Rdzeń działa jak autostrada dla linii pola'
    text: 'Ferromagnetyczny rdzeń skupia w sobie niemal wszystkie linie pola magnetycznego i prowadzi ten sam zmienny strumień $\Phi(t)$ prosto przez wnętrze uzwojenia wtórnego (prawie nic nie ucieka w powietrze).'
  - icon: 3️⃣
    title: 'Prawo Faradaya daje tyle samo woltów na każdy zwój'
    text: 'Ponieważ przez każdy pojedynczy zwój obu cewek przechodzi ta sama zmiana strumienia $\frac{\Delta \Phi}{\Delta t}$, na **każdym jednym zwoju** indukuje się dokładnie takie samo napięcie! Napięcia z kolejnych zwojów dodają się jak w szeregu baterii.'
  - icon: 4️⃣
    title: 'Liczba zwojów decyduje o napięciu wyjściowym'
    text: 'Jeśli na uzwojeniu wtórnym nawiniesz $10$ razy więcej zwojów niż na pierwotnym ($n_2 = 10 n_1$), otrzymasz napięcie $10$ razy wyższe (**transformator podwyższający**, ang. *step-up transformer*). Jeśli nawiniesz $10$ razy mniej zwojów, napięcie spadnie $10$ razy (**transformator obniżający**, ang. *step-down transformer*).'
done: Rozumiem zasadę działania transformatora
```

### Głębokie „dlaczego?”: dwie tajemnice transformatora

Zatrzymajmy się na moment nad dwoma pytaniami, które oddzielają prawdziwe zrozumienie fizyki od bezmyślnego wkuwania wzorów.

**1. Dlaczego rdzeń transformatora skleja się z setek cienkich, odizolowanych lakierem blaszek, zamiast odlać go z jednego litego kawałka żelaza?**

Przypomnij sobie spadający magnes w miedzianej rurce z lekcji o indukcji elektromagnetycznej! Stalowy rdzeń jest przewodnikiem prądu, w którym pole magnetyczne zmienia się $50$ razy w każdej sekundzie. Gdyby rdzeń był litym blokiem żelaza, indukowałyby się w nim gigantyczne **prądy wirowe** (ang. *eddy currents*), które rozgrzałyby go do czerwoności i zmarnowały ogromną część energii na ciepło!

Pokrojenie rdzenia na cienkie blaszki oddzielone warstwą izolacji (tzw. **rdzeń pakietowany / laminowany**, ang. *laminated core*) działa dokładnie tak jak podłużne rozcięcie miedzianej rurki: przerywa długie pętle prądów wirowych! Dzięki temu współczesne duże transformatory energetyczne osiągają imponującą **sprawność $98\text{–}99\%$**!

**2. Dlaczego transformator w ogóle NIE działa na prąd stały (DC)?**

Wyobraź sobie, że podłączasz akumulator samochodowy ($12\text{ V DC}$) do uzwojenia pierwotnego transformatora. Przez cewkę popłynie prąd stały, który wytworzy w rdzeniu **stałe, nieruchome pole magnetyczne**. A co mówi prawo indukcji Faradaya dla stałego strumienia ($\Delta \Phi = 0$)?

$$
U_2 = n_2 \cdot \frac{\Delta \Phi}{\Delta t} = n_2 \cdot \frac{0}{\Delta t} = 0\text{ V}
$$

Na uzwojeniu wtórnym napięcie pojawi się jedynie na ułamek sekundy w momencie stykania i odłączania przewodów akumulatora – a przez cały pozostały czas na wyjściu będzie **dokładnie zero woltów**! (Co gorsza, bez zmiennego pola nie powstaje w cewce pierwotnej przeciwdziałające napięcie samoindukcji, więc przez gruby drut pierwotny może popłynąć bardzo duży prąd i po prostu ją spalić!).

## Przekładnia zwojowa i bilans mocy (czy transformator daje „darmową energię”?)

Zestawmy najważniejsze wielkości i ich angielskie odpowiedniki – zobaczysz, jak klarownie łączą się z literami we wzorach:

| Pojęcie (polski) | Odpowiednik angielski | Symbol | Znaczenie i jednostka |
| :--- | :--- | :---: | :--- |
| Transformator podwyższający / obniżający | *step-up* / *step-down transformer* | – | Podnosi ($n_2 > n_1$) lub obniża ($n_2 < n_1$) napięcie AC |
| Liczba zwojów pierwotnych / wtórnych | *primary / secondary number of turns* | $n_1,\ n_2$ | Liczba pętli drutu w pierwszej i drugiej cewce |
| Napięcie pierwotne / wtórne | *primary / secondary voltage* | $U_1,\ U_2$ | Napięcia skuteczne (AC) na wejściu i wyjściu ($\text{V}$; w Polsce symbol $U$ od niem. *Unterschied*) |
| Natężenie pierwotne / wtórne | *primary / secondary current* | $I_1,\ I_2$ | Natężenia skuteczne (AC) na wejściu i wyjściu ($\text{A}$; $I$ od fr. *intensité*) |
| Przekładnia zwojowa | *turns ratio* | $k = \frac{n_1}{n_2}$ | Stosunek liczby zwojów (i napięć transformatora) |
| Moc wejściowa / wyjściowa | *input / output power* | $P_1,\ P_2$ | Od ang. *power*; $P = U \cdot I$, jednostka wat ($\text{W}$) |
| Sprawność | *efficiency* | $\eta$ | Grecka litera *eta*; $\eta = \frac{P_2}{P_1} \cdot 100\%$ |

Skoro na każdy pojedynczy zwój obu uzwojeń przypada tyle samo woltów ($\frac{U_1}{n_1} = \frac{U_2}{n_2}$), otrzymujemy podstawowy wzór transformatora – **równanie przekładni**:

$$
\frac{U_1}{U_2} = \frac{n_1}{n_2}
$$

A co z natężeniem prądu? Tu natychmiast wkracza **zasada zachowania energii**! Transformator NIE jest magicznym generatorem – nie potrafi stworzyć ani jednego dodatkowego wata mocy. Dla **transformatora idealnego** (czyli takiego, w którym pomijamy minimalne straty ciepła, $\eta = 100\%$) moc oddawana na uzwojeniu wtórnym musi być dokładnie równa mocy pobieranej przez uzwojenie pierwotne:

$$
P_1 = P_2 \qquad \implies \qquad U_1 \cdot I_1 = U_2 \cdot I_2
$$

Przekształćmy tę równość do postaci proporcji:

$$
\frac{I_2}{I_1} = \frac{U_1}{U_2} = \frac{n_1}{n_2}
$$

```callout
kind: definicja
title: Złota reguła transformatora idealnego
text: |
  Transformator zmienia napięcie wprost proporcjonalnie do liczby zwojów: $\frac{U_1}{U_2} = \frac{n_1}{n_2}$.

  Jednocześnie zgodnie z zasadą zachowania energii moc pozostaje zachowana ($U_1 \cdot I_1 = U_2 \cdot I_2$), więc natężenie prądu zmienia się **odwrotnie** niż napięcie: ile razy transformator **podniesie napięcie**, tyle razy **zmniejszy natężenie prądu** – i na odwrót!
```

Na chłopski rozum transformator działa dokładnie jak **przerzutka w rowerze** albo **dźwignia mechaniczna**:
- Gdy podnosisz napięcie $10$ razy (jak przy elektrowni), natężenie prądu spada $10$ razy – świetnie do przesyłu energii na duże odległości!
- Gdy obniżasz napięcie $10$ razy (jak w spawarce elektrycznej), natężenie prądu rośnie $10$ razy – z domowego gniazdka $230\text{ V}$ przy prądzie kilkunastu amperów spawarka robi bezpieczne kilkadziesiąt woltów i potężny prąd ponad $100\text{ A}$, który bez trudu topi stal!

```callout
kind: ciekawostka
title: Dlaczego osiedlowa stacja transformatorowa cicho buczy?
text: 'Jeśli przystaniesz obok szarej budki „trafo” na osiedlu, usłyszysz charakterystyczne, równomierne buczenie o stałym, niskim tonie. Skąd ten dźwięk, skoro w transformatorze nic się nie obraca? Wywołuje go zjawisko **magnetostrykcji**: stalowe blaszki rdzenia minimalnie wydłużają się i kurczą pod wpływem magnesowania. Ponieważ pole osiąga maksimum zarówno przy dodatniej, jak i przy ujemnej połówce fali $50\text{ Hz}$, blaszki drgają dokładnie **$100$ razy na sekundę**, grając jednostajny dźwięk o częstotliwości $100\text{ Hz}$!'
```

## Droga prądu z elektrowni do Twojego gniazdka

Zanim przejdziesz do rachunków, ułóż w prawidłowej kolejności wszystkie przystanki, jakie pokonuje energia elektryczna w polskiej sieci elektroenergetycznej!

```order
task: Ułóż etapy drogi energii elektrycznej od generatora w elektrowni aż do domowego gniazdka (od początku do końca).
items:
  - 'Generator w elektrowni wytwarza prąd przemienny ($50\text{ Hz}$) o średnim napięciu, zwykle $15\text{–}25\text{ kV}$.'
  - 'Transformator blokowy (podwyższający) przy elektrowni podnosi napięcie do najwyższego napięcia przesyłowego ($220\text{ kV}$ lub $400\text{ kV}$), aby drastycznie zmniejszyć straty $I^2 R$.'
  - 'Krajowe linie najwyższych i wysokich napięć ($400\text{ kV}$, $220\text{ kV}$, $110\text{ kV}$) przenoszą energię na setki kilometrów do regionów i dużych miast.'
  - 'Główny Punkt Zasilania (GPZ) obniża napięcie do średniego napięcia dystrybucyjnego ($15\text{ kV}$ lub $20\text{ kV}$) rozprowadzanego do dzielnic i wsi.'
  - 'Osiedlowa stacja transformatorowa obniża napięcie do domowego poziomu $230\text{ V}$ (międzyfazowo $400\text{ V}$), które trafia kablami prosto do gniazdka w ścianie.'
```

## Przykład rozwiązany krok po kroku

**Zadanie:** Transformator zasilający dzwonek do drzwi obniża napięcie sieciowe $U_1 = 230\text{ V}$ do bezpiecznego napięcia $U_2 = 11{,}5\text{ V}$. Uzwojenie pierwotne ma $n_1 = 1600$ zwojów. Podczas pracy dzwonka przez uzwojenie wtórne płynie prąd $I_2 = 0{,}8\text{ A}$. Przyjmij, że transformator jest idealny, i oblicz:
a) liczbę zwojów uzwojenia wtórnego $n_2$,
b) moc elektryczną $P_2$ pobieraną przez dzwonek,
c) natężenie prądu $I_1$ płynącego w uzwojeniu pierwotnym (pobieranego z sieci).

**Rozwiązanie:**

1. **Liczba zwojów wtórnych $n_2$:** obliczmy najpierw, ile razy transformator obniża napięcie:

$$
\frac{U_1}{U_2} = \frac{230\text{ V}}{11{,}5\text{ V}} = 20
$$

Z równania przekładni $\frac{U_1}{U_2} = \frac{n_1}{n_2}$ wynika, że uzwojenie wtórne musi mieć dokładnie $20$ razy mniej zwojów niż pierwotne:

$$
n_2 = \frac{n_1}{20} = \frac{1600}{20} = 80\text{ zwojów}
$$

2. **Moc dzwonka $P_2$:**

$$
P_2 = U_2 \cdot I_2 = 11{,}5\text{ V} \cdot 0{,}8\text{ A} = 9{,}2\text{ W}
$$

3. **Natężenie prądu pierwotnego $I_1$:** skoro transformator jest idealny ($U_1 \cdot I_1 = U_2 \cdot I_2$), napięcie zmalało $20$ razy, więc prąd wtórny jest $20$ razy większy niż pierwotny (czyli prąd pierwotny jest $20$ razy mniejszy):

$$
I_1 = \frac{I_2}{20} = \frac{0{,}8\text{ A}}{20} = 0{,}04\text{ A} = 40\text{ mA}
$$

Sprawdźmy bilans mocy po stronie pierwotnej: $P_1 = U_1 \cdot I_1 = 230\text{ V} \cdot 0{,}04\text{ A} = 9{,}2\text{ W} = P_2$. Rachunek zgadza się co do joty!

**Odpowiedź:** $n_2 = 80$ zwojów, $P_2 = 9{,}2\text{ W}$, $I_1 = 0{,}04\text{ A}$ ($40\text{ mA}$).

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Transformator w spawarce elektrycznej'
prompt: 'Transformator w spawarce ma na uzwojeniu pierwotnym (podłączonym do sieci $U_1 = 230\text{ V}$) $n_1 = 920$ zwojów, a na uzwojeniu wtórnym $n_2 = 184$ zwoje. Podczas spawania spawarka pobiera z sieci prąd o natężeniu $I_1 = 16\text{ A}$. Przyjmując, że transformator jest idealny, oblicz napięcie wtórne $U_2$ oraz natężenie prądu spawania $I_2$.'
hint: 'Oblicz najpierw stosunek zwojów $\frac{n_1}{n_2}$. Tyle samo razy zmaleje napięcie i tyle samo razy wzrośnie natężenie prądu!'
answer: 'Stosunek zwojów wynosi $\frac{n_1}{n_2} = \frac{920}{184} = 5$. Transformator obniża więc napięcie pięciokrotnie: $U_2 = \frac{230\text{ V}}{5} = 46\text{ V}$. Z bilansu mocy idealnego transformatora ($U_1 I_1 = U_2 I_2$) natężenie prądu rośnie pięciokrotnie: $I_2 = 5 \cdot 16\text{ A} = 80\text{ A}$. Sprawdzenie mocy: $P_1 = 230\text{ V} \cdot 16\text{ A} = 3680\text{ W}$ oraz $P_2 = 46\text{ V} \cdot 80\text{ A} = 3680\text{ W}$.'
```

```reveal
title: 'Zadanie 2: Modernizacja linii ze 110 kV na 220 kV'
prompt: 'Energetycy modernizują linię przesyłową o oporze $R$: podnoszą jej napięcie ze $110\text{ kV}$ do $220\text{ kV}$, przesyłając dokładnie tę samą moc $P$ co wcześniej. Ile razy zmniejszą się straty cieplne w przewodach tej linii?'
hint: 'Sprawdź najpierw ze wzoru $P = U \cdot I$, jak zmieni się natężenie prądu $I$, a potem podstaw nowe natężenie do wzoru na moc strat $P_{\text{strat}} = I^2 \cdot R$.'
answer: 'Napięcie wzrosło dwukrotnie ($\frac{220\text{ kV}}{110\text{ kV}} = 2$). Aby przy dwukrotnie wyższym napięciu przesyłać tę samą moc $P = U \cdot I$, natężenie prądu musi zmaleć **dwukrotnie** ($I_2 = \frac{I_1}{2}$). Ponieważ moc strat jest proporcjonalna do kwadratu natężenia ($P_{\text{strat}} = I^2 \cdot R$), straty ciepła spadają $2^2 = 4$ razy (czterokrotnie)!'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co się stanie, jeśli do uzwojenia pierwotnego transformatora podwyższającego (o przekładni $n_2 = 10 n_1$) podłączysz na stałe samochodowy akumulator $12\text{ V DC}$? Jakie napięcie wskaże woltomierz na uzwojeniu wtórnym po kilku sekundach?'
    explanation: 'Akumulator dostarcza prądu stałego (DC), który wytwarza stałe, niezmienne w czasie pole magnetyczne w rdzeniu. Ponieważ strumień się nie zmienia ($\Delta \Phi = 0$), z prawa Faradaya napięcie na uzwojeniu wtórnym wynosi $0\text{ V}$.'
    options:
      - text: '$0\text{ V}$ – transformator nie działa na prąd stały, bo stałe pole magnetyczne nie wywołuje indukcji.'
        correct: true
      - text: '$120\text{ V}$ prądu stałego.'
        feedback: 'Wzór $\frac{U_1}{U_2} = \frac{n_1}{n_2}$ działa WYŁĄCZNIE dla napięcia zmiennego (AC)! Stały prąd daje stały strumień magnetyczny ($\Delta \Phi = 0$), więc nic się nie indukuje.'
      - text: '$120\text{ V}$ prądu przemiennego.'
        feedback: 'Transformator nie potrafi zamienić prądu stałego w przemienny – do tego służy elektroniczny falownik (inwerter).'
  - question: 'Podczas przesyłania tej samej mocy $P$ tą samą linią energetyczną podniesiono napięcie $10$ razy (np. z $20\text{ kV}$ do $200\text{ kV}$). Jak zmieniły się straty ciepła $P_{\text{strat}} = I^2 \cdot R$ w przewodach?'
    explanation: 'Dziesięciokrotny wzrost napięcia przy stałej mocy $P = U \cdot I$ oznacza $10$-krotny spadek natężenia prądu $I$. Skoro straty zależą od $I^2$, maleją $10^2 = 100$ razy.'
    options:
      - text: 'Zmalały $100$ razy.'
        correct: true
      - text: 'Zmalały $10$ razy.'
        feedback: 'Dziesięciokrotnie zmalało samo natężenie prądu $I$. Ale we wzorze na straty cieplne $P_{\text{strat}} = I^2 \cdot R$ natężenie występuje w kwadracie!'
      - text: 'Wzrosły $100$ razy.'
        feedback: 'Wzór $P = \frac{U^2}{R}$ dotyczy napięcia na samym oporniku, a nie napięcia między przewodami całej linii! Przy przesyle tej samej mocy $P$ wyższe napięcie oznacza MNIEJSZY prąd $I = \frac{P}{U}$, więc mniejszy spadek napięcia i mniejsze straty w kablach.'
  - question: 'Dlaczego rdzeń transformatora wykonuje się z pakietu cienkich, wzajemnie odizolowanych blaszek stalowych zamiast z jednego litego bloku żelaza?'
    explanation: 'Zmienne pole magnetyczne indukuje w przewodzącym rdzeniu prądy wirowe, które nagrzewają metal i powodują straty energii. Cienkie izolowane blaszki przerywają pętle tych prądów i radykalnie ograniczają straty.'
    options:
      - text: 'Aby ograniczyć stratne prądy wirowe (eddy currents) i zmniejszyć nagrzewanie się rdzenia.'
        correct: true
      - text: 'Aby zwiększyć opór uzwojeń miedzianych i ograniczyć napięcie wtórne.'
        feedback: 'Uzwojenia są odizolowane od rdzenia – budowa rdzenia z blaszek nie zmienia liczby zwojów ani oporu miedzianego drutu, lecz blokuje przepływ prądów wirowych w samym rdzeniu.'
      - text: 'Aby rdzeń był lżejszy i mógł szybciej się obracać.'
        feedback: 'W transformatorze nie ma żadnych obracających się części – rdzeń pozostaje całkowicie nieruchomy.'
  - question: 'Idealny transformator podwyższa napięcie czterokrotnie (z $50\text{ V}$ do $200\text{ V}$). Co dzieje się z mocą oraz natężeniem prądu po stronie wtórnej w porównaniu ze stroną pierwotną?'
    explanation: 'Transformator nie produkuje energii – dla transformatora idealnego moc wejściowa równa się wyjściowej ($U_1 I_1 = U_2 I_2$). Skoro napięcie rośnie $4$ razy, natężenie prądu musi zmaleć $4$ razy.'
    options:
      - text: 'Moc pozostaje taka sama, a natężenie prądu maleje czterokrotnie.'
        correct: true
      - text: 'Moc rośnie czterokrotnie, a natężenie prądu pozostaje takie samo.'
        feedback: 'To oznaczałoby tworzenie energii z niczego i łamanie zasady zachowania energii! Transformator nigdy nie zwiększa mocy.'
      - text: 'Zarówno napięcie, jak i natężenie prądu rosną czterokrotnie.'
        feedback: 'Gdyby jednocześnie wzrosły i $U$, i $I$, moc $P = U \cdot I$ wzrosłaby aż $16$ razy z niczego. W rzeczywistości iloczyn $U \cdot I$ pozostaje stały.'
```

## Podsumowanie

- **Dlaczego przesyłamy prąd pod ogromnym napięciem ($110\text{–}400\text{ kV}$)?** Ponieważ przy tej samej przesyłanej mocy $P = U \cdot I$ podniesienie napięcia $k$ razy zmniejsza prąd $k$ razy, a straty cieplne w przewodach ($P_{\text{strat}} = I^2 \cdot R$) spadają aż **$k^2$ razy** (np. $100$ razy wyższe napięcie = $10\,000$ razy mniejsze straty!).
- **Transformator** przekształca napięcie prądu przemiennego bez żadnych ruchomych części dzięki zjawisku indukcji elektromagnetycznej: zmienny prąd w uzwojeniu pierwotnym wytwarza w rdzeniu zmienny strumień magnetyczny, który indukuje napięcie w uzwojeniu wtórnym.
- **Rdzeń ferromagnetyczny** składa się z cienkich, izolowanych blaszek, żeby przeciąć drogi **prądów wirowych** (*eddy currents*) i zmniejszyć straty ciepła (dzięki temu transformatory osiągają sprawność $98\text{–}99\%$).
- **Transformator nie działa na prąd stały (DC)**, ponieważ stały prąd tworzy stałe pole magnetyczne ($\Delta \Phi = 0$), więc w uzwojeniu wtórnym nie indukuje się żadne napięcie.
- Dla transformatora idealnego obowiązują równania: $\frac{U_1}{U_2} = \frac{n_1}{n_2}$ oraz $U_1 \cdot I_1 = U_2 \cdot I_2$ – transformator nie produkuje energii: ile razy podnosi napięcie, tyle razy zmniejsza natężenie prądu.
