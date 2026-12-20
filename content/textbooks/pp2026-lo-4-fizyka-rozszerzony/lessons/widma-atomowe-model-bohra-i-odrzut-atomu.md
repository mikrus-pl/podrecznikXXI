---
title: 'Widma atomowe, poziomy energetyczne wodoru, pęd fotonu i odrzut atomu'
requirements: ["XI.3", "XI.4", "XI.5", "XI.8"]
minutes: 50
status: recenzja
goals:
  - rozróżnisz widmo ciągłe, liniowe emisyjne i liniowe absorpcyjne oraz wyjaśnisz ich powstawanie na gruncie skwantowanych poziomów energetycznych atomu,
  - obliczysz energie, częstotliwości i długości fal fotonów emitowanych lub pochłanianych podczas przejść w atomie wodoru (serie Lymana, Balmera i Paschena),
  - wyznaczysz pęd fotonu oraz prędkość i energię odrzutu swobodnego atomu podczas emisji i absorpcji promieniowania,
  - zaplanujesz i zinterpretujesz obserwację widm liniowych gazów przez siatkę dyfrakcyjną z analizą źródeł niepewności.
keywords: [widmo ciągłe, widmo liniowe emisyjne, widmo absorpcyjne, model Bohra, poziomy energetyczne wodoru, seria Balmera, seria Lymana, pęd fotonu, odrzut atomu]
---

## Skąd astronomowie znają skład gwiazd odległych o tysiące lat świetlnych?

Żadna sonda kosmiczna nie pobrała próbki z fotosfery odległej gwiazdy ani z międzygwiazdowej mgławicy. Mimo to astrofizycy z ułamkową dokładnością określają, ile w atmosferze gwiazdy jest wodoru, helu, żelaza czy wapnia. Kluczem do tej zagadki jest **światło**, które każdy pierwiastek wysyła i pochłania jak niepowtarzalny kod kreskowy.

Gdy w pracowni fizycznej rozszczepimy przez pryzmat lub siatkę dyfrakcyjną światło żarówki z rozgrzanym włóknem wolframowym, zobaczymy pełną, nieprzerwaną tęczę barw – **widmo ciągłe**. Gdy jednak zrobimy to samo ze światłem rurki wypełnionej rozrzedzonym wodorem pobudzonym wyładowaniem elektrycznym, na ciemnym tle pojawią się zaledwie cztery ostre, barwne prążki: czerwony, niebieskozielony, niebieski i fioletowy! Fizyka klasyczna nie potrafiła tego wytłumaczyć – według niej elektron krążący wokół jądra powinien nieustannie wypromieniowywać energię i w ułamku nanosekundy spaść na jądro. Rozwiązanie przyniosła kwantyzacja energii w atomie, zaproponowana w 1913 roku przez Nielsa Bohra.

```recap
title: Zanim zaczniesz – przypomnij sobie widma, fotony i zasadę zachowania pędu
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko odświeżyć wiadomości potrzebne w tej lekcji.
tabs:
  - label: Widma emisyjne i absorpcyjne
    text: 'Rozrzedzony gorący gaz wysyła tylko wybrane długości fal (jasne linie na ciemnym tle), a chłodny gaz tego samego pierwiastka pochłania dokładnie te same długości fal ze światła białego (ciemne linie na tle tęczy).'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/widma-liniowe-i-kwantyzacja-atomu
    linkLabel: Otwórz lekcję podstawową o widmach liniowych
  - label: Energia fotonu i związek E = hc/λ
    text: 'Światło jest emitowane i pochłaniane w porcjach – fotonach o energii $E = h f = \frac{h c}{\lambda}$, gdzie $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ i $c = 3{,}00 \cdot 10^8\ \text{m/s}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne
    linkLabel: Otwórz poprzednią lekcję o fotonach
  - label: Zasada zachowania pędu
    text: 'W układzie izolowanym suma wektorowa pędów wszystkich ciał pozostaje stała: $\sum \vec{p}_{\text{przed}} = \sum \vec{p}_{\text{po}}$. Gdy spoczywający układ wyrzuca fragment z pędem $\vec{p}_1$, reszta układu doznaje odrzutu z pędem $\vec{p}_2 = -\vec{p}_1$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Otwórz lekcję o pędzie i zasadzie zachowania pędu
```

## Trzy rodzaje widm optycznych – skąd bierze się różnica?

Zanim zapiszemy równania dla atomu wodoru, uporządkujmy fizyczną przyczynę powstawania trzech rodzajów widm, które obserwuje się w laboratorium i w kosmosie:

1. **Widmo ciągłe** – powstaje w ciałach stałych, cieczach oraz bardzo gęstych gazach rozgrzanych do wysokiej temperatury (np. włókno żarówki, roztopiony metal, gęste wnętrze fotosfery gwiazdy). Atomy są tam ściśnięte tak blisko siebie, że ich pola elektryczne silnie na siebie oddziałują i rozmywają pojedyncze poziomy energetyczne w ciągłe pasma. Ciało emituje więc wszystkie długości fal w szerokim zakresie.
2. **Widmo liniowe emisyjne** – powstaje w rozrzedzonym gazie (lub parach pierwiastka) pobudzonym przez wysoką temperaturę albo wyładowanie elektryczne (np. lampy spektralne, neony, świecące mgławice). Odległości między atomami są duże, więc każdy atom zachowuje się jak niezależny układ ze ściśle określonymi, dyskretnymi poziomami energii. Emitowane fotony mają wyłącznie wybrane długości fal – na ekranie widzimy ostre jasne linie na ciemnym tle.
3. **Widmo liniowe absorpcyjne** – powstaje wtedy, gdy wiązka światła o widmie ciągłym przechodzi przez chłodniejszy, rozrzedzony gaz (np. światło z gęstej fotosfery Słońca przechodzące przez chłodniejszą chromosferę). Atomy chłodnego gazu pochłaniają ze światła białego dokładnie te fotony, których energia pasuje do dozwolonych przeskoków wzwyż.
   - **Dlaczego te linie są ciemne, skoro wzbudzony atom po chwili znów odda pochłonięty foton?** Ponieważ wiązka światła ciągłego biegnie w **jednym kierunku** (ku spektroskopowi), natomiast wzbudzony atom emituje foton w **całkowicie losowym kierunku** w przestrzeni 3D! Do naszego detektora wraca znikomy ułamek rozproszonych fotonów, więc w danym miejscu tęczy powstaje wyraźny ciemny prążek (w widmie Słońca są to słynne linie Fraunhofera).

```callout
kind: zapamietaj
title: Złota reguła identyfikacji pierwiastków
text: |
  Dla danego pierwiastka (w stanie atomowym) **ciemne linie widma absorpcyjnego leżą dokładnie w tych samych długościach fal $\lambda$, co jasne linie widma emisyjnego**. Układ linii widmowych działa jak odcisk palca pierwiastka, ponieważ wynika bezpośrednio z rozkładu jego dozwolonych poziomów energetycznych.
```

## Kwantyzacja energii w atomie i model Bohra dla wodoru

Wyobraź sobie elektron w atomie nie jako kulkę mogącą spoczywać na dowolnej wysokości pochyłej rampy, lecz jako osobę stojącą na **drabinie o nierówno rozstawionych szczeblach**. Między szczeblami nie da się zatrzymać – można przebywać wyłącznie na jednym ze szczebli o numerze $n = 1, 2, 3, \dots$ i przeskakiwać między nimi skokowo.

```callout
kind: definicja
title: Postulaty Bohra i poziomy energetyczne atomu wodoru
text: |
  1. **Stany stacjonarne:** elektron w atomie może znajdować się tylko w wybranych, dyskretnych stanach o ściśle określonej energii $E_n$ (bez wypromieniowywania fal elektromagnetycznych w trakcie przebywania w takim stanie).
     - Najniższy poziom ($n = 1$) nazywamy **stanem podstawowym** (najbardziej stabilnym).
     - Poziomy o $n \ge 2$ nazywamy **stanami wzbudzonymi**.
     - Poziom $E_\infty = 0$ odpowiada oderwaniu elektronu od jądra i pozostawieniu go w spoczynku w nieskończoności (**jonizacja atomu**).
  2. **Warunek częstości Bohra (emisja i absorpcja):** przejście elektronu między dwoma poziomami o energiach $E_m$ i $E_k$ ($m > k$) wiąże się z emisją (gdy elektron spada z $m$ na $k$) albo absorpcją (gdy przeskakuje z $k$ na $m$) dokładnie jednego fotonu o energii:

     $$
     E_{\text{fot}} = h f = \frac{h c}{\lambda} = E_m - E_k
     $$

  3. **Wzór na energie poziomów atomu wodoru:** przy wyborze poziomu zerowego $E_\infty = 0$ energie stanów związanych elektronu w atomie wodoru są ujemne i wynoszą:

     $$
     E_n = -\frac{E_1^{\text{jon}}}{n^2} = -\frac{13{,}6\ \text{eV}}{n^2}, \qquad n \in \{1, 2, 3, \dots\}
     $$
```

Policzmy pierwsze pięć szczebli drabiny energetycznej atomu wodoru – te wartości warto dobrze oswoić, ponieważ pojawiają się w niemal każdym zadaniu ze spektroskopii:

| Numer poziomu $n$ | Stan atomu | Energia $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$ | Energia potrzebna do jonizacji z tego stanu ($0 - E_n$) |
| :--- | :--- | :--- | :--- |
| $n = 1$ | stan podstawowy | $E_1 = -13{,}60\ \text{eV}$ | $13{,}60\ \text{eV}$ |
| $n = 2$ | 1. stan wzbudzony | $E_2 = -3{,}40\ \text{eV}$ | $3{,}40\ \text{eV}$ |
| $n = 3$ | 2. stan wzbudzony | $E_3 = -1{,}51\ \text{eV}$ | $1{,}51\ \text{eV}$ |
| $n = 4$ | 3. stan wzbudzony | $E_4 = -0{,}85\ \text{eV}$ | $0{,}85\ \text{eV}$ |
| $n = 5$ | 4. stan wzbudzony | $E_5 = -0{,}54\ \text{eV}$ | $0{,}54\ \text{eV}$ |
| $n \to \infty$ | jonizacja (elektron swobodny) | $E_\infty = 0\ \text{eV}$ | $0\ \text{eV}$ |

Zwróć uwagę na dwie fundamentalne cechy tej drabiny:
- **Szczeble zagęszczają się ku górze:** największy skok to zawsze przejście między $n = 1$ a $n = 2$ ($\Delta E = 10{,}20\ \text{eV}$ – to aż trzy czwarte całej energii jonizacji!). Wyższe poziomy leżą coraz ciaśniej obok siebie.
- **Znak minus oznacza stan związany:** dokładnie tak jak ujemna energia potencjalna w grawitacji i w polu elektrostatycznym przyciągających się ładunków, energia $E_n < 0$ oznacza, że elektron siedzi w „studni potencjału” jądra. Aby go uwolnić ($E = 0$), trzeba dostarczyć z zewnątrz dodatnią energię $|E_n|$.

### Serie widmowe atomu wodoru i maksymalna liczba linii

Wszystkie przejścia kończące się na tym samym dolnym poziomie $k$ tworzą jedną **serię widmową**:

- **Seria Lymana** (przejścia $n \to 1$, dla $n = 2, 3, 4, \dots$): najmniejsza energia fotonu wynosi $10{,}20\ \text{eV}$ ($\lambda \approx 122\ \text{nm}$), a największa (granica serii, $n = \infty \to 1$) to $13{,}60\ \text{eV}$ ($\lambda \approx 91\ \text{nm}$). Cała seria leży w **nadfiolecie (UV)**.
- **Seria Balmera** (przejścia $n \to 2$, dla $n = 3, 4, 5, \dots$): pierwsze cztery linie ($3 \to 2$, $4 \to 2$, $5 \to 2$, $6 \to 2$) leżą w **świetle widzialnym** (odpowiednio ok. $656\ \text{nm}$ – czerwień $H_\alpha$, $486\ \text{nm}$ – turkus $H_\beta$, $434\ \text{nm}$ – błękit $H_\gamma$ i $410\ \text{nm}$ – fiolet $H_\delta$), a wyższe linie zbiegają ku granicy serii ok. $365\ \text{nm}$ w bliskim UV.
- **Seria Paschena** (przejścia $n \to 3$, dla $n = 4, 5, 6, \dots$): energia fotonu zbliża się od dołu do $\frac{13{,}60}{3^2}\ \text{eV} \approx 1{,}51\ \text{eV}$. Nawet na granicy serii długość fali wynosi około $820\ \text{nm}$, więc cała seria leży w **podczerwieni (IR)**.

Sprawdź w interaktywnej scenie, gdzie na logarytmicznej taśmie widma fal elektromagnetycznych wypadają fotony z różnych przeskoków w atomie wodoru.

```scene
experiment: 'Włącz powiększenie pasma widzialnego. Przesuń taśmę od około 656 nm do 486 nm. Jak zmieniły się barwa pod wskaźnikiem i częstotliwość fali?'
model: fizyka/widmo
title: 'Gdzie na taśmie widma leżą linie wodoru?'
caption: 'Taśma to całe widmo fal elektromagnetycznych w skali logarytmicznej; wskaźnik pokazuje długość fali i częstotliwość. Scena nie rysuje samych linii wodoru – ustawiamy wskaźnik w miejscu, w którym leży foton z danego przeskoku. Taśmę można też przeciągać.'
height: 500
markers: false
controls:
  - { id: miejsce, label: Przesuń taśmę, type: slider, min: 0, max: 100, step: 0.01, value: 61.7 }
  - { id: lupa, label: Powiększ pasmo widzialne, type: toggle, value: true }
  - { id: calosc, label: Całe widmo naraz, type: toggle, value: false }
steps:
  - title: Widmo ciągłe – cała tęcza
    text: 'Pod taśmą widać powiększone pasmo widzialne: od ok. $750\text{ nm}$ (czerwień) do ok. $380\text{ nm}$ (fiolet). Rozgrzany żarnik świeci **wszystkimi** tymi długościami fali naraz. Atom wodoru potrafi wysłać tylko kilka z nich.'
    focus: widzialne
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.7 }
  - title: 'Przeskok 3 → 2: czerwona kreska'
    text: 'Różnica poziomów to $\Delta E = -1{,}51\text{ eV} - (-3{,}40\text{ eV}) = 1{,}89\text{ eV}$. Foton o takiej energii ma długość fali ok. $656\text{ nm}$ – wskaźnik stoi w czerwonej części tęczy. To linia $H_\alpha$; rachunek zobaczysz w przykładzie poniżej.'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.22 }
  - title: 'Pytanie: dokąd pojedzie wskaźnik?'
    text: 'Przeskok $2 \to 1$ to największy stopień drabiny: $\Delta E = 10{,}20\text{ eV}$, ponad pięć razy więcej niż $1{,}89\text{ eV}$. Zanim przejdziesz dalej, przewidź: w którą stronę taśmy przesunie się wskaźnik i czy ta linia będzie widoczna dla oka?'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.22 }
  - title: 'Odpowiedź: daleki nadfiolet'
    text: 'Większa energia fotonu to większa częstotliwość i **krótsza** fala: $\lambda = \frac{h \cdot c}{\Delta E} \approx 122\text{ nm}$. Wskaźnik wyjechał poza tęczę, w nadfiolet. Dlatego najsilniejszej linii wodoru nie widać gołym okiem.'
    focus: nadfiolet
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 66.1 }
  - title: 'Przeskok 4 → 3: mały stopień'
    text: 'Wysoko na drabinie szczeble leżą gęsto: $\Delta E = -0{,}85\text{ eV} - (-1{,}51\text{ eV}) = 0{,}66\text{ eV}$. Mała porcja energii to długa fala, ok. $1{,}9\ \mu\text{m}$ – po drugiej stronie tęczy, w podczerwieni.'
    focus: podczerwien
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 58.18 }
  - title: Jeden atom, trzy pasma widma
    text: 'Linie jednego atomu są rozrzucone od nadfioletu po podczerwień. Oko widzi tylko te, które wpadają w wąskie pasmo widzialne – dla wodoru to przeskoki kończące się na poziomie $n = 2$ (seria Balmera).'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: true, lupa: true, miejsce: 61.22 }
  - title: 'Twoja kolej: żółta linia helu'
    text: 'Ustaw wskaźnik na ok. $588\text{ nm}$ – tam w 1868 roku zobaczono linię nieznanego pierwiastka. Jaką ma barwę? Tuż obok, przy $589\text{ nm}$, leży para linii sodu: na tej taśmie tak małej różnicy prawie nie widać, a spektroskop ją rozdziela – dlatego hel dało się odróżnić od sodu.'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.7 }
parts:
  - id: widzialne
    name: Światło widzialne
    text: 'Pasmo od ok. $380\text{ nm}$ do $750\text{ nm}$. Tu leżą cztery widzialne linie wodoru: $656$, $486$, $434$ i $410\text{ nm}$.'
  - id: nadfiolet
    name: Nadfiolet (UV)
    text: 'Krótsze fale i większe energie fotonów. Tu trafiają przeskoki wodoru kończące się na poziomie $n = 1$, np. $2 \to 1$ ($10{,}20\text{ eV}$).'
  - id: podczerwien
    name: Podczerwień
    text: 'Dłuższe fale i mniejsze energie fotonów. Tu trafiają przeskoki między gęsto leżącymi wysokimi poziomami, np. $4 \to 3$ ($0{,}66\text{ eV}$).'
  - id: oko
    name: Ludzkie oko
    text: 'Otwiera się tylko wtedy, gdy wskaźnik stoi w paśmie widzialnym. Linie spoza tego pasma rejestrują detektory nadfioletu i podczerwieni.'
  - id: tasma
    name: Skala logarytmiczna widma
    text: 'Każda główna kreska to fala dziesięć razy krótsza i foton o dziesięć razy większej energii, bo $E = \frac{h \cdot c}{\lambda}$.'
```

**Ile różnych linii widmowych może wyemitować zbiór atomów wodoru wzbudzonych do poziomu $n$?**
Każdy foton odpowiada wyborowi jednej pary poziomów: górnego $m$ i dolnego $k$ ($1 \le k < m \le n$). Liczba takich dwuelementowych podzbiorów spośród $n$ poziomów to liczba kombinacji:

$$
N_{\max} = \frac{n(n - 1)}{2}
$$

Dla przykładu, zbiór atomów wzbudzonych do stanu $n = 4$ wyemituje maksymalnie $\frac{4 \cdot 3}{2} = 6$ różnych linii widmowych ($4 \to 3$, $4 \to 2$, $4 \to 1$, $3 \to 2$, $3 \to 1$, $2 \to 1$).

```callout
kind: uwaga
title: Jeden atom a zbiór wielu atomów – częsta pułapka maturalna
text: |
  - **Zbiór wielu atomów** wodoru wzbudzonych do poziomu $n$ może wyemitować wszystkie $\frac{n(n-1)}{2}$ różnych linii widmowych (różne atomy schodzą kaskadowo po różnych ścieżkach).
  - **Jeden pojedynczy atom** wodoru w stanie $n$ podczas powrotu do stanu podstawowego $n = 1$ wyemituje co najwyżej $n - 1$ fotonów (po jednym na każdy schodek: $n \to n-1 \to \dots \to 1$), a co najmniej $1$ foton (skok bezpośredni $n \to 1$).
```

Przećwiczmy teraz rachunki dla serii Balmera oraz ważną różnicę między wzbudzaniem atomu przez foton i przez zderzenie z elektronem.

```derivation
prediction:
  question: 'Poziomy energii wodoru są ujemne. W jakiej kolejności je odjąć, żeby dostać energię emitowanego fotonu?'
  choices:
    - label: 'Końcowa minus początkowa'
      correct: false
      feedback: 'Tak obliczysz zmianę energii atomu. Przy emisji jest ona ujemna. Foton zabiera dodatnią energię równą tej stracie.'
    - label: 'Początkowa minus końcowa'
      correct: true
      feedback: 'Atom traci energię, którą unosi foton. Z $E_i=E_f+hc/\lambda$ wynika $hc/\lambda=E_i-E_f>0$. Wyższy poziom jest mniej ujemny.'
title: 'Przykład 1 – długość fali czerwonej linii Hα oraz granicy serii Balmera'
intro: 'Przyjmij stałe: $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$ oraz energie poziomów atomu wodoru $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$. Oblicz długość fali fotonu emitowanego w atomie wodoru podczas: a) przejścia $n = 3 \to n = 2$ (czerwona linia $H_\alpha$), b) przejścia z granicy jonizacji $n \to \infty$ na poziom $n = 2$ (najkrótsza fala w serii Balmera – granica serii).'
idea: 'Najpierw wyznaczamy różnicę energii poziomów $\Delta E = E_m - E_k$ w elektronowoltach, przeliczamy ją na dżule i korzystamy z warunku Bohra $\Delta E = \frac{h c}{\lambda}$, skąd $\lambda = \frac{h c}{\Delta E}$.'
parts:
  - label: 'a) Linia Hα (przejście n = 3 → n = 2)'
    task: '\lambda_{H_\alpha} = \,?'
    steps:
      - text: 'Wyznaczamy energie poziomów $E_3$ i $E_2$ oraz ich różnicę $\Delta E_{3\to 2}$:'
        eq: '\begin{gathered} E_3 = -\frac{13{,}6\ \text{eV}}{3^2} \approx -1{,}511\ \text{eV} \\ E_2 = -\frac{13{,}6\ \text{eV}}{2^2} = -3{,}400\ \text{eV} \\ \Delta E_{3\to 2} = E_3 - E_2 = 1{,}889\ \text{eV} \end{gathered}'
        op: 'Przeliczamy energię fotonu z elektronowoltów na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'Aby otrzymać długość fali w metrach przy $h$ i $c$ w jednostkach SI, energię musimy podstawić w dżulach.'
      - eq: '\begin{gathered} \Delta E_{3\to 2} = 1{,}889 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 3{,}026 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Wyznaczamy wzór na długość fali $\lambda = \frac{h c}{\Delta E}$ i kontrolujemy jednostkę SI'
        why: 'Kontrola wymiaru: $\frac{(\text{J}\cdot\text{s})\cdot(\text{m/s})}{\text{J}} = \text{m}$. Iloczyn $h c = 6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^8 = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$.'
      - eq: '\begin{gathered} \lambda_{H_\alpha} = \frac{h c}{\Delta E_{3\to 2}} \\ = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{3{,}026 \cdot 10^{-19}\ \text{J}} \end{gathered}'
        op: 'Wykonujemy dzielenie ($\approx 6{,}573 \cdot 10^{-7}\ \text{m}$), zamieniamy wynik na nanometry i zaokrąglamy do trzech cyfr znaczących'
    final: '\lambda_{H_\alpha} \approx 657\ \text{nm}\ (\text{światło czerwone})'
  - label: 'b) Granica serii Balmera (n = ∞ → n = 2)'
    task: '\lambda_{\min,\text{Balmer}} = \,?'
    steps:
      - text: 'Największa energia fotonu w serii Balmera odpowiada przejściu z $E_\infty = 0$ na $E_2 = -3{,}40\ \text{eV}$:'
        eq: '\Delta E_{\infty\to 2} = 0 - (-3{,}40\ \text{eV}) = 3{,}40\ \text{eV}'
        op: 'Przeliczamy $3{,}40\ \text{eV}$ na dżule'
        why: 'Największa energia fotonu daje najkrótszą możliwą długość fali w całej serii Balmera.'
      - eq: '\begin{gathered} \Delta E_{\infty\to 2} = 3{,}40 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 5{,}447 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Podstawiamy do wzoru $\lambda_{\min} = \frac{h c}{\Delta E_{\infty\to 2}}$'
        why: 'Korzystamy z wcześniej obliczonego iloczynu $h c = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$.'
      - eq: '\lambda_{\min,\text{Balmer}} = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{5{,}447 \cdot 10^{-19}\ \text{J}}'
        op: 'Wykonujemy dzielenie ($\approx 3{,}652 \cdot 10^{-7}\ \text{m}$) i zapisujemy wynik w nanometrach z trzema cyframi znaczącymi'
    final: '\lambda_{\min,\text{Balmer}} \approx 365\ \text{nm}\ (\text{bliski nadfiolet})'
result: 'Przy dokładniejszych stałych tablicowych ($h = 6{,}626 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 2{,}998 \cdot 10^8\ \text{m/s}$, $E_1 = -13{,}60\ \text{eV}$) otrzymujemy $\lambda_{H_\alpha} \approx 656{,}5\ \text{nm}$ (w powietrzu $656{,}3\ \text{nm}$). Zauważ także, że nie cała seria Balmera jest widzialna – wyższe linie (od $n = 10 \to 2$ w górę) schodzą już poniżej $380\ \text{nm}$ w bliski nadfiolet aż do granicy $365\ \text{nm}$!'
```

```derivation
title: 'Przykład 2 – wzbudzenie atomu wodoru przez zderzenie z elektronem o energii 12,5 eV'
intro: 'Swobodny elektron o energii kinetycznej $E_{k,e} = 12{,}5\ \text{eV}$ zderza się ze spoczywającym atomem wodoru znajdującym się w stanie podstawowym ($n = 1$). Wyznacz: a) do jakich stanów wzbudzonych może przejść atom wodoru i jaką energię kinetyczną zachowa elektron po każdym z tych zderzeń, b) ile różnych linii widmowych pojawi się w widmie emisyjnym gazu wodorowego bombardowanego takimi elektronami oraz jakie są ich energie i przybliżone długości fal (przyjmij $h c = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$).'
idea: 'W przeciwieństwie do fotonu (który musi zostać pochłonięty w całości albo wcale), elektron w zderzeniu niesprężystym może oddać atomowi TYLKO CZĘŚĆ swojej energii kinetycznej, a z resztą odlecieć! Wystarczy więc sprawdzić, dla jakich poziomów $n$ energia wzbudzenia $\Delta E_{1\to n} \le 12{,}5\ \text{eV}$.'
parts:
  - label: 'a) Możliwe poziomy wzbudzenia i energia elektronu po zderzeniu'
    task: 'n_{\max} = \,?,\qquad E_{k,e}'' = \,?'
    steps:
      - text: 'Obliczamy energie potrzebne do wzbudzenia atomu wodoru ze stanu $n = 1$ ($E_1 = -13{,}60\ \text{eV}$) na kolejne poziomy:'
        eq: '\begin{gathered} \Delta E_{1\to 2} = E_2 - E_1 = -3{,}40 - (-13{,}60) = 10{,}20\ \text{eV} \\ \Delta E_{1\to 3} = E_3 - E_1 = -1{,}51 - (-13{,}60) = 12{,}09\ \text{eV} \\ \Delta E_{1\to 4} = E_4 - E_1 = -0{,}85 - (-13{,}60) = 12{,}75\ \text{eV} \end{gathered}'
        op: 'Porównujemy te progi z energią kinetyczną nadlatującego elektronu $E_{k,e} = 12{,}5\ \text{eV}$'
        why: 'Ponieważ $12{,}09\ \text{eV} < 12{,}5\ \text{eV} < 12{,}75\ \text{eV}$, elektron może wzbudzić atom do stanu $n = 2$ lub $n = 3$, ale ma za mało energii, aby wzbudzić go do $n = 4$.'
      - eq: '\begin{gathered} \text{dla } 1 \to 2:\quad E_{k,e}'' = 12{,}5\ \text{eV} - 10{,}20\ \text{eV} \\ \text{dla } 1 \to 3:\quad E_{k,e}'' = 12{,}5\ \text{eV} - 12{,}09\ \text{eV} \end{gathered}'
        op: 'Wykonujemy odejmowanie (możliwe jest też zderzenie sprężyste bez wzbudzenia: $E_{k,e}'' = 12{,}5\ \text{eV}$)'
        why: 'Energię odrzutu atomu wodoru pomijamy, ponieważ $M_{\text{H}} \approx 1836\,m_e$, więc ułamek energii przejęty przez ruch postępowy atomu jest znikomy.'
    final: 'n \in \{2, 3\},\quad E_{k,e}'' \in \{2{,}3\ \text{eV},\; 0{,}41\ \text{eV}\}'
  - label: 'b) Linie widmowe wyemitowane przy powrocie do stanu podstawowego'
    task: 'N_{\max} = \,?,\qquad \lambda_i = \,?'
    steps:
      - text: 'Ze stanu $n_{\max} = 3$ zbiór atomów wodoru może wyemitować maksymalnie:'
        eq: 'N_{\max} = \frac{n_{\max}(n_{\max} - 1)}{2} = \frac{3 \cdot 2}{2} = 3\ \text{linie}'
        op: 'Wypisujemy wszystkie trzy możliwe przejścia w dół wraz z energiami emitowanych fotonów'
        why: 'Są to dwa przejścia serii Lymana ($3 \to 1$, $2 \to 1$) oraz jedno przejście serii Balmera ($3 \to 2$).'
      - eq: '\begin{gathered} \Delta E_{3\to 1} = 12{,}09\ \text{eV} \approx 1{,}937 \cdot 10^{-18}\ \text{J} \\ \Delta E_{2\to 1} = 10{,}20\ \text{eV} \approx 1{,}634 \cdot 10^{-18}\ \text{J} \\ \Delta E_{3\to 2} \approx 1{,}889\ \text{eV} \end{gathered}'
        op: 'Podstawiamy energie przejść serii Lymana do wzoru $\lambda = \frac{h c}{\Delta E}$ (dla $3 \to 2$ znamy wynik z Przykładu 1)'
        why: 'Dzielimy $h c = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$ przez odpowiednie energie w dżulach.'
      - eq: '\begin{gathered} \lambda_{3\to 1} = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{1{,}937 \cdot 10^{-18}\ \text{J}} \\ \lambda_{2\to 1} = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{1{,}634 \cdot 10^{-18}\ \text{J}} \end{gathered}'
        op: 'Wykonujemy dzielenia, zamieniamy na nanometry i dopisujemy $\lambda_{3\to 2} \approx 657\ \text{nm}$ z Przykładu 1'
        why: 'Dwie krótsze fale leżą w nadfiolecie (seria Lymana), a trzecia w czerwonej części widma widzialnego (seria Balmera).'
    final: '\begin{gathered} \lambda_{3\to 1} \approx 103\ \text{nm}\ (\text{UV}),\quad \lambda_{2\to 1} \approx 122\ \text{nm}\ (\text{UV}), \\ \lambda_{3\to 2} \approx 657\ \text{nm}\ (\text{czerwień}) \end{gathered}'
result: 'Zwróć uwagę na kluczowy kontrast fizyczny: gdyby zamiast elektronu na atom wodoru w stanie podstawowym padł FOTON o energii $12{,}5\ \text{eV}$, przeszedłby przez gaz zupełnie bez absorpcji, ponieważ żadna różnica poziomów z $n = 1$ nie jest równa $12{,}5\ \text{eV}$ (a $12{,}5\ \text{eV} < 13{,}6\ \text{eV}$ nie wystarcza do jonizacji)!'
```

```scene
experiment: 'Zostaw tę samą serię i zmień linię z α na β. Co dzieje się z różnicą energii, liczbą grzbietów fali i położeniem kreski?'
model: fizyka/linie-wodoru
title: 'Która kreska widma odpowiada temu przejściu?'
caption: 'Poziom końcowy wybiera serię. Linie α, β, γ i δ powstają przy skoku odpowiednio o jeden, dwa, trzy i cztery numery poziomów w dół. Drabina ma liniową skalę energii, a rysunek fali zawsze obejmuje 2000 nm. Dolny pasek powiększa inną część widma dla każdej serii. Biel oznacza promieniowanie niewidzialne. Pomijamy odrzut atomu.'
height: 486
start: steps
controls:
  - id: koniec
    type: choice
    label: 'Poziom końcowy'
    value: 2
    options: [{ value: 1, label: '1 · Lyman' }, { value: 2, label: '2 · Balmer' }, { value: 3, label: '3 · Paschen' }]
  - id: linia
    type: choice
    label: 'Linia w serii'
    value: 1
    options: [{ value: 1, label: 'α' }, { value: 2, label: 'β' }, { value: 3, label: 'γ' }, { value: 4, label: 'δ' }]
steps:
  - title: 'Skąd czerwień?'
    text: 'Przy skoku $3 \to 2$ atom traci około $(-1{,}51)-(-3{,}40)=1{,}89\ \text{eV}$. Tę energię zabiera foton. Odszukaj czerwoną linię $H_\alpha$ przy około 656 nm.'
    state: { koniec: 2, linia: 1 }
  - title: 'Ten sam koniec, wyższy początek'
    text: 'Teraz startujemy z $n=4$. Większa różnica energii daje krótszą falę, bo $\lambda=hc/\Delta E$. Na tym samym odcinku mieści się więcej grzbietów. Linia $H_\beta$ wypada przy 486 nm.'
    state: { koniec: 2, linia: 2 }
  - title: 'Z poziomu 4 aż na 1'
    text: 'Zostawiamy początek bez zmian. Foton zabiera aż 12,75 eV, więc jego fala ma tylko około 97 nm. To nadfiolet. Sprawdź, jak zmieniła się skala dolnego paska.'
    state: { koniec: 1, linia: 3 }
  - title: 'Z poziomu 4 tylko na 3'
    text: 'Te dwa poziomy są blisko siebie. Foton o energii około 0,66 eV ma falę długości prawie 1,9 μm. Leży w podczerwieni. Obie linie α oznaczają skok o jeden poziom, ale różnice energii są inne.'
    state: { koniec: 3, linia: 1 }
  - title: 'Dlaczego kreski się zagęszczają?'
    text: 'Porównaj odstępy od α do β i od γ do δ. Wyższe poziomy energii zbliżają się do siebie. Przy wspólnym poziomie końcowym coraz mniejsze są też różnice energii fotonów i odległości między ich liniami.'
    state: { koniec: 2, linia: 4 }
```

## Obserwacja widm liniowych w pracowni fizycznej

Jak w praktyce mierzy się długości fal linii wodoru, helu, neonu czy rtęci? Wykorzystujemy **siatkę dyfrakcyjną** lub spektroskop ręczny.

```recap
title: Siatka dyfrakcyjna i niepewność pomiarowa – narzędzia do pomiaru widm
prompt: Otwórz kartę, jeśli chcesz przypomnieć sobie równanie siatki dyfrakcyjnej oraz zasady opracowywania pomiarów.
tabs:
  - label: Równanie siatki dyfrakcyjnej
    text: 'Prążki jasne $n$-tego rzędu powstają pod kątami spełniającymi warunek $d \sin\theta_n = n \lambda$, gdzie stała siatki $d = \frac{1}{N}$ (np. dla $600\ \text{rys/mm}$ mamy $d = \frac{1\ \text{mm}}{600} \approx 1{,}67\ \mu\text{m}$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/siatka-dyfrakcyjna-i-polaryzacja-swiatla
    linkLabel: Otwórz lekcję o siatce dyfrakcyjnej
  - label: Niepewności i cyfry znaczące
    text: 'Niepewność pojedynczego odczytu z liniału o działce $1\ \text{mm}$ szacujemy jako $\Delta y = 1\ \text{mm}$, a pomiar symetryczny po obu stronach prążka zerowego ($2 y_1$) zmniejsza niepewność względną o połowę.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o niepewnościach pomiarowych
```

```callout
kind: doswiadczenie
title: Doświadczenie – obserwacja widm liniowych gazów i pomiar długości fal serii Balmera
text: |
  **Cel doświadczenia:** jakościowa obserwacja i porównanie widm emisyjnych różnych gazów (wodór, hel, neon, pary rtęci) oraz ilościowe wyznaczenie długości fal widzialnych linii serii Balmera wodoru.

  **Układ pomiarowy i przyrządy:**
  - lampy spektralne (rurki wyładowcze Geisslera z $\text{H}_2$, $\text{He}$, $\text{Ne}$, $\text{Hg}$) w oprawie z zasilaczem wysokiego napięcia,
  - siatka dyfrakcyjna o znanej stałej $d$ (np. $N = 600\ \text{rys/mm}$, $d = 1{,}667 \cdot 10^{-6}\ \text{m}$) umieszczona na statywie,
  - liniał z podziałką milimetrową ustawiony za lampą prostopadle do osi obserwacji (rozdzielczość $1\ \text{mm}$) oraz taśma miernicza do pomiaru odległości $L$ między siatką a liniałem (np. $L = 1{,}00\ \text{m}$, rozdzielczość $1\ \text{mm}$), ewentualnie spektroskop goniometryczny.

  **Zmienne:**
  - *zmienna niezależna:* rodzaj gazu w lampie spektralnej oraz numer linii w widmie,
  - *zmienna zależna:* położenie pozornego obrazu prążka pierwszego rzędu $y_1$ na skali liniału (lub kąt ugięcia $\theta_1$),
  - *zmienne kontrolowane:* stała siatki $d$, odległość $L$ oraz przyciemnienie pomieszczenia.

  **Zasady BHP:**
  - zasilacz lamp spektralnych pracuje pod wysokim napięciem (rzędu kilku kilowoltów) – wymianę rurki wykonujemy wyłącznie przy odłączonym zasilaniu,
  - rurki wyładowcze nagrzewają się podczas pracy – nie dotykamy szkła gołymi dłońmi,
  - lampa rtęciowa emituje silny nadfiolet – nie patrzymy w nią z bliska przez dłuższy czas i nie pracujemy bez osłony obudowy.

  **Przebieg i opracowanie wyników:**
  1. W zaciemnionym pomieszczeniu obserwujemy rurkę wodorową przez siatkę dyfrakcyjną ustawioną równolegle do liniału. Po obu stronach świecącej rurki widać symetryczne obrazy pierwszego rzędu ($n = 1$): wyraźną linię czerwoną ($H_\alpha$), niebieskozieloną ($H_\beta$) oraz fioletowoniebieską ($H_\gamma$).
  2. Odczytujemy położenia $y_{\text{lewe}}$ i $y_{\text{prawe}}$ dla tej samej linii po obu stronach rurki i wyznaczamy średnią $y_1 = \frac{y_{\text{lewe}} + y_{\text{prawe}}}{2}$ (eliminuje to drobny błąd przekoszenia siatki!).
  3. Ponieważ kąty ugięcia dla $600\ \text{rys/mm}$ są spore ($15^\circ\text{–}25^\circ$), **nie stosujemy przybliżenia małych kątów** – najpierw obliczamy $\tan\theta_1 = \frac{y_1}{L}$, stąd $\sin\theta_1 = \frac{y_1}{\sqrt{y_1^2 + L^2}}$, a następnie długość fali:

     $$
     \lambda = d \sin\theta_1 = \frac{d \, y_1}{\sqrt{y_1^2 + L^2}}
     $$

  4. Porównujemy otrzymane wartości z tablicowymi ($656\ \text{nm}$, $486\ \text{nm}$, $434\ \text{nm}$) w granicach oszacowanej niepewności pomiarowej oraz powtarzamy obserwację jakościową dla helu (charakterystyczna jasna linia żółta $588\ \text{nm}$), neonu (gęsty pęk linii czerwonych i pomarańczowych) i rtęci (silna linia zielona $546\ \text{nm}$ i żółty dublet).
```

## Pęd fotonu i odrzut swobodnego atomu

Czy światło potrafi popchnąć ciało? Tak – i dowód widać na nocnym niebie! Gdy kometa zbliża się do Słońca, jej **ogon pyłowy** jest stale odchylany od Słońca pod wpływem ciśnienia promieniowania słonecznego. Na tym samym zjawisku opiera się koncepcja **żagla słonecznego**, który bez kropli paliwa rozpędza lekkie sondy kosmiczne.

Skoro światło wywiera siłę (zmienia pęd obiektu, na który pada), to według zasady zachowania pędu **każdy pojedynczy foton musi nieść niezerowy pęd $\vec{p}$**, mimo że nie ma masy spoczynkowej ($m_0 = 0$)!

```callout
kind: definicja
title: Pęd fotonu
text: |
  Wartość pędu fotonu o energii $E$, częstotliwości $f$ i długości fali $\lambda$ w próżni wyraża się wzorem:

  $$
  p_{\text{fot}} = \frac{E}{c} = \frac{h f}{c} = \frac{h}{\lambda} \qquad \left[\text{kg}\cdot\frac{\text{m}}{\text{s}} = \text{N}\cdot\text{s}\right]
  $$

  Kierunek i zwrot wektora pędu fotonu $\vec{p}_{\text{fot}}$ są zgodne z kierunkiem i zwrotem jego rozchodzenia się.

  Sprawdzenie jednostek SI:

  $$
  \left[\frac{E}{c}\right] = \frac{\text{J}}{\text{m/s}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{m/s}} = \text{kg}\cdot\frac{\text{m}}{\text{s}}, \qquad \left[\frac{h}{\lambda}\right] = \frac{\text{J}\cdot\text{s}}{\text{m}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}}{\text{m}} = \text{kg}\cdot\frac{\text{m}}{\text{s}}
  $$
```

Co dzieje się z **swobodnym, początkowo spoczywającym atomem** o masie $M$, gdy emituje on foton? Zjawisko przypomina strzał z karabinu: atom i foton tworzą układ izolowany, którego całkowity pęd przed emisją wynosi zero!

```recap
title: Energia kinetyczna wyrażona przez pęd i odrzut układu
prompt: Rozwiń kartę, jeśli chcesz odświeżyć wygodną postać wzoru na energię kinetyczną z użyciem pędu.
tabs:
  - label: Związek energii kinetycznej z pędem
    text: 'Dla nierelatywistycznego ciała o masie $M$ i pędzie $p = M v$ energię kinetyczną można zapisać jako $E_k = \frac{1}{2} M v^2 = \frac{(M v)^2}{2 M} = \frac{p^2}{2 M}$. Ten zapis pozwala od razu obliczyć energię odrzutu ze znanego pędu!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o energii mechanicznej
  - label: Odrzut w układzie izolowanym
    text: 'Jeśli całkowity pęd przed zdarzeniem wynosi $\vec{0}$, to po rozdzieleniu na dwa obiekty ich pędy są równe co do wartości i przeciwnie skierowane: $\vec{p}_1 + \vec{p}_2 = \vec{0} \implies p_1 = p_2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Otwórz lekcję o zasadzie zachowania pędu
```

Zapiszmy jednocześnie obie zasady zachowania dla swobodnego spoczywającego atomu o masie $M$ emitującego foton przy przejściu o różnicy poziomów $\Delta E$:

1. **Zasada zachowania pędu:**

   $$
   \vec{0} = \vec{p}_{\text{atomu}} + \vec{p}_{\text{fot}} \implies p_{\text{atomu}} = p_{\text{fot}} = \frac{E_{\text{fot}}}{c}
   $$

   Atom cofa się w stronę dokładnie przeciwną do kierunku lotu fotonu z **prędkością odrzutu**:

   $$
   v_{\text{odrz}} = \frac{p_{\text{atomu}}}{M} = \frac{E_{\text{fot}}}{M c} = \frac{h}{M \lambda}
   $$

2. **Zasada zachowania energii:**
   Cała energia zwolniona wewnątrz atomu ($\Delta E = E_m - E_k$) dzieli się między energię fotonu $E_{\text{fot}}$ oraz energię kinetyczną odrzutu atomu $E_{k,\text{odrz}}$:

   $$
   \Delta E = E_{\text{fot}} + E_{k,\text{odrz}} = E_{\text{fot}} + \frac{p_{\text{atomu}}^2}{2 M} = E_{\text{fot}} + \frac{E_{\text{fot}}^2}{2 M c^2}
   $$

Zwróć uwagę na iloraz $\frac{E_{k,\text{odrz}}}{E_{\text{fot}}} = \frac{E_{\text{fot}}}{2 M c^2}$: ponieważ energia przejścia atomowego ($E_{\text{fot}} \sim \text{eV}$) jest około miliard razy mniejsza od energii spoczynkowej atomu ($M c^2 \sim 10^9\ \text{eV}$), zachodzi $E_{k,\text{odrz}} \ll E_{\text{fot}}$. Sprawdźmy to w Przykładzie 3 na konkretnych liczbach, obliczając prędkość i energię odrzutu atomu wodoru.

```derivation
title: 'Przykład 3 – pęd fotonu linii Lα oraz prędkość i energia odrzutu atomu wodoru'
intro: 'Swobodny, początkowo spoczywający wzbudzony atom wodoru o masie $M_{\text{H}} = 1{,}67 \cdot 10^{-27}\ \text{kg}$ przechodzi ze stanu $n = 2$ do stanu podstawowego $n = 1$, uwalniając energię $\Delta E = 10{,}20\ \text{eV}$ (linia $L_\alpha$). Przyjmij $c = 3{,}00 \cdot 10^8\ \text{m/s}$ oraz $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$. Oblicz: a) pęd emitowanego fotonu (przyjmując w pierwszym przybliżeniu $E_{\text{fot}} \approx \Delta E$), b) prędkość odrzutu $v_{\text{odrz}}$ atomu wodoru, c) energię kinetyczną odrzutu $E_{k,\text{odrz}}$ w elektronowoltach oraz stosunek $\frac{E_{k,\text{odrz}}}{\Delta E}$, sprawdzając zasadność przybliżenia $E_{\text{fot}} \approx \Delta E$.'
idea: 'Najpierw zamieniamy $\Delta E$ na dżule i obliczamy pęd fotonu $p_{\text{fot}} = \frac{E_{\text{fot}}}{c}$. Z zasady zachowania pędu atom otrzymuje ten sam pęd $p_{\text{H}} = p_{\text{fot}}$, z którego natychmiast wyznaczamy $v_{\text{odrz}} = \frac{p_{\text{H}}}{M_{\text{H}}}$ oraz $E_{k,\text{odrz}} = \frac{p_{\text{H}}^2}{2 M_{\text{H}}}$.'
parts:
  - label: 'a) Pęd emitowanego fotonu'
    task: 'p_{\text{fot}} = \,?'
    steps:
      - text: 'Przeliczamy energię przejścia $\Delta E = 10{,}20\ \text{eV}$ na dżule:'
        eq: '\begin{gathered} E_{\text{fot}} \approx \Delta E = 10{,}20 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 1{,}634 \cdot 10^{-18}\ \text{J} \end{gathered}'
        op: 'Stosujemy wzór na pęd fotonu $p_{\text{fot}} = \frac{E_{\text{fot}}}{c}$ i kontrolujemy jednostkę'
        why: 'Jednostka: $\frac{\text{J}}{\text{m/s}} = \text{kg}\cdot\text{m/s}$.'
      - eq: 'p_{\text{fot}} = \frac{E_{\text{fot}}}{c} = \frac{1{,}634 \cdot 10^{-18}\ \text{J}}{3{,}00 \cdot 10^8\ \text{m/s}}'
        op: 'Wykonujemy dzielenie ($\approx 5{,}447 \cdot 10^{-27}$ – zachowujemy zapas cyfr do podpunktów b i c) i zaokrąglamy do trzech cyfr znaczących'
    final: 'p_{\text{fot}} \approx 5{,}45 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}'
  - label: 'b) Prędkość odrzutu swobodnego atomu wodoru'
    task: 'v_{\text{odrz}} = \,?'
    steps:
      - text: 'Z zasady zachowania pędu dla początkowo spoczywającego atomu mamy $p_{\text{H}} = p_{\text{fot}}$, skąd:'
        eq: 'M_{\text{H}} \, v_{\text{odrz}} = p_{\text{fot}} \implies v_{\text{odrz}} = \frac{p_{\text{fot}}}{M_{\text{H}}}'
        op: 'Podstawiamy $p_{\text{fot}} = 5{,}447 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}$ oraz $M_{\text{H}} = 1{,}67 \cdot 10^{-27}\ \text{kg}$'
        why: 'Czynnik $10^{-27}$ skraca się dokładnie w liczniku i mianowniku, a jednostka to $\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$.'
      - eq: 'v_{\text{odrz}} = \frac{5{,}447 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}}{1{,}67 \cdot 10^{-27}\ \text{kg}}'
        op: 'Skracamy $10^{-27}$, wykonujemy dzielenie ($\approx 3{,}262\ \text{m/s}$) i zaokrąglamy do trzech cyfr znaczących'
    final: 'v_{\text{odrz}} \approx 3{,}26\ \text{m/s}'
  - label: 'c) Energia odrzutu atomu i sprawdzenie przybliżenia'
    task: 'E_{k,\text{odrz}} = \,?,\qquad \frac{E_{k,\text{odrz}}}{\Delta E} = \,?'
    steps:
      - text: 'Obliczamy energię kinetyczną odrzutu atomu wodoru ze wzoru $E_{k,\text{odrz}} = \frac{p_{\text{H}}^2}{2 M_{\text{H}}}$:'
        eq: '\begin{gathered} E_{k,\text{odrz}} = \frac{(5{,}447 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s})^2}{2 \cdot 1{,}67 \cdot 10^{-27}\ \text{kg}} \\ = \frac{29{,}67 \cdot 10^{-54}}{3{,}34 \cdot 10^{-27}}\ \text{J} \approx 8{,}883 \cdot 10^{-27}\ \text{J} \end{gathered}'
        op: 'Przeliczamy energię odrzutu z dżuli na elektronowolty ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'W elektronowoltach bezpośrednio porównamy $E_{k,\text{odrz}}$ z energią przejścia $\Delta E = 10{,}20\ \text{eV}$.'
      - eq: '\begin{gathered} E_{k,\text{odrz}} = \frac{8{,}883 \cdot 10^{-27}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \\ \approx 5{,}545 \cdot 10^{-8}\ \text{eV} \end{gathered}'
        op: 'Zapisujemy ułamek energii przejścia zabierany przez odrzut atomu $\frac{E_{k,\text{odrz}}}{\Delta E}$'
        why: 'Ten iloraz wyznacza błąd względny pominięcia energii odrzutu w przybliżeniu $E_{\text{fot}} \approx \Delta E$.'
      - eq: '\frac{E_{k,\text{odrz}}}{\Delta E} = \frac{5{,}545 \cdot 10^{-8}\ \text{eV}}{10{,}20\ \text{eV}}'
        op: 'Wykonujemy dzielenie i zaokrąglamy oba wyniki do trzech cyfr znaczących'
        why: 'Ponieważ $E_{k,\text{odrz}} \ll E_{\text{fot}}$ (o ponad osiem rzędów wielkości!), przybliżenie $E_{\text{fot}} \approx \Delta E$ jest w pełni uzasadnione.'
    final: '\begin{gathered} E_{k,\text{odrz}} \approx 5{,}54 \cdot 10^{-8}\ \text{eV}, \\ \frac{E_{k,\text{odrz}}}{\Delta E} \approx 5{,}44 \cdot 10^{-9} \end{gathered}'
result: 'Atom wodoru po wysłaniu fotonu nadfioletowego cofa się z prędkością zaledwie $3{,}26\ \text{m/s}$ (tempo lekkiego truchtu), a energia jego odrzutu to jedynie $5{,}44$ miliardowych części energii fotonu! Dlatego w zadaniach z widm atomowych przyjęcie $E_{\text{fot}} \approx \Delta E$ jest dokładne aż do ósmej cyfry znaczącej.'
```

Warto pamiętać o symetrii tego zjawiska przy **absorpcji**: gdy swobodny spoczywający atom pochłania foton, przejmuje jego pęd w kierunku lotu fotonu (doznaje pchnięcia z prędkością $v = \frac{p_{\text{fot}}}{M}$). Ten właśnie mikroskopijny „kopniak pędu” leży u podstaw **chłodzenia laserowego atomów** (Nagroda Nobla z fizyki w 1997 roku), w którym wiązki laserowe potrafią wyhamować atomy gazu do temperatury milionowych części kelwina!

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zanim odsłonisz pełne rozwiązania krok po kroku. W obliczeniach przyjmuj $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$ oraz $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$.

```reveal
title: 'Zadanie 1 – niebieskozielona linia Hβ serii Balmera'
prompt: 'Oblicz energię (w $\text{eV}$ oraz w $\text{J}$) i długość fali $\lambda$ (w $\text{nm}$) fotonu emitowanego przez atom wodoru podczas przejścia elektronu ze stanu $n = 4$ do stanu $n = 2$ (linia $H_\beta$). Określ, do jakiego zakresu widma elektromagnetycznego należy ten foton.'
hint: 'Oblicz $E_4 = -\frac{13{,}6}{16}\ \text{eV} = -0{,}85\ \text{eV}$ oraz $E_2 = -3{,}40\ \text{eV}$, znajdź różnicę $\Delta E = E_4 - E_2$, przelicz ją na dżule i oblicz $\lambda = \frac{h c}{\Delta E}$.'
idea: 'Przejście kończy się na poziomie $n = 2$, więc należy do serii Balmera; różnica poziomów wyznacza jednoznacznie energię i długość fali fotonu.'
steps:
  - text: 'Wyznaczamy energie poziomów $n = 4$ i $n = 2$ oraz energię emitowanego fotonu:'
    eq: '\begin{gathered} E_4 = -\frac{13{,}6\ \text{eV}}{4^2} = -0{,}85\ \text{eV} \\ E_2 = -\frac{13{,}6\ \text{eV}}{2^2} = -3{,}40\ \text{eV} \\ \Delta E = E_4 - E_2 = 2{,}55\ \text{eV} \end{gathered}'
    op: 'Przeliczamy energię fotonu z elektronowoltów na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
    why: 'Jednostki SI są niezbędne do wyznaczenia długości fali w metrach.'
  - eq: '\begin{gathered} \Delta E = 2{,}55 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 4{,}085 \cdot 10^{-19}\ \text{J} \end{gathered}'
    op: 'Wyznaczamy długość fali z warunku Bohra $\lambda = \frac{h c}{\Delta E}$ (gdzie $h c = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$)'
    why: 'Kontrola jednostki: $\frac{\text{J}\cdot\text{m}}{\text{J}} = \text{m}$.'
  - eq: '\lambda = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{4{,}085 \cdot 10^{-19}\ \text{J}}'
    op: 'Wykonujemy dzielenie ($\approx 4{,}869 \cdot 10^{-7}\ \text{m} = 486{,}9\ \text{nm}$), zaokrąglamy do trzech cyfr znaczących i przypisujemy pasmo widma ($380\text{–}750\ \text{nm}$)'
final: '\begin{gathered} \Delta E = 2{,}55\ \text{eV} \approx 4{,}09 \cdot 10^{-19}\ \text{J}, \\ \lambda \approx 487\ \text{nm}\ (\text{światło widzialne, niebieskozielone}) \end{gathered}'
```

```reveal
title: 'Zadanie 2 – fotojonizacja wzbudzonego atomu wodoru'
prompt: 'Na atom wodoru znajdujący się w pierwszym stanie wzbudzonym ($n = 2$) pada foton nadfioletowy o długości fali $\lambda = 250\ \text{nm}$. Oblicz: a) energię tego fotonu w elektronowoltach, b) czy foton zdoła zjonizować ten atom, a jeśli tak – jaką energię kinetyczną $E_k$ (w $\text{eV}$ oraz w $\text{J}$) uzyska uwolniony elektron?'
hint: 'Porównaj energię fotonu $E_{\text{fot}} = \frac{h c}{\lambda}$ z energią jonizacji ze stanu $n = 2$, czyli $E_{\text{jon},2} = 0 - E_2 = 3{,}40\ \text{eV}$. Jeśli $E_{\text{fot}} > E_{\text{jon},2}$, nadmiar energii staje się energią kinetyczną elektronu!'
idea: 'W przeciwieństwie do wzbudzenia między poziomami związanymi, przy jonizacji elektron przechodzi do widma ciągłego stanów swobodnych, więc atom może pochłonąć DOWOLNY foton o energii większej lub równej energii jonizacji.'
parts:
  - label: 'a) Energia padającego fotonu'
    task: 'E_{\text{fot}} = \,?'
    steps:
      - text: 'Zamieniamy $\lambda = 250\ \text{nm} = 2{,}50 \cdot 10^{-7}\ \text{m}$ i obliczamy energię fotonu w dżulach:'
        eq: '\begin{gathered} E_{\text{fot}} = \frac{h c}{\lambda} = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{2{,}50 \cdot 10^{-7}\ \text{m}} \\ \approx 7{,}956 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Dzielimy energię w dżulach przez $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$'
        why: 'W elektronowoltach bezpośrednio porównamy $E_{\text{fot}}$ z poziomem $E_2 = -3{,}40\ \text{eV}$.'
      - eq: 'E_{\text{fot}} = \frac{7{,}956 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}}'
        op: 'Wykonujemy dzielenie ($\approx 4{,}966\ \text{eV}$ – zachowujemy zapas cyfr do podpunktu b) i zaokrąglamy do trzech cyfr znaczących'
    final: 'E_{\text{fot}} \approx 4{,}97\ \text{eV}'
  - label: 'b) Warunek jonizacji i energia kinetyczna uwolnionego elektronu'
    task: 'E_k = \,?'
    steps:
      - text: 'Energia potrzebna do jonizacji atomu ze stanu $n = 2$ wynosi $E_{\text{jon},2} = 0 - (-3{,}40\ \text{eV}) = 3{,}40\ \text{eV}$. Ponieważ $E_{\text{fot}} \approx 4{,}97\ \text{eV} > 3{,}40\ \text{eV}$, jonizacja zachodzi, a z zasady zachowania energii:'
        eq: '\begin{gathered} E_k = E_{\text{fot}} - E_{\text{jon},2} \\ = 4{,}966\ \text{eV} - 3{,}40\ \text{eV} = 1{,}566\ \text{eV} \end{gathered}'
        op: 'Przeliczamy $E_k$ także na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'Zachowujemy cztery cyfry $1{,}566\ \text{eV}$, aby uniknąć błędu podwójnego zaokrąglenia.'
      - eq: 'E_k = 1{,}566 \cdot 1{,}602 \cdot 10^{-19}\ \text{J}'
        op: 'Wykonujemy mnożenie ($\approx 2{,}509 \cdot 10^{-19}\ \text{J}$) i zaokrąglamy oba wyniki do trzech cyfr znaczących'
    final: 'E_k \approx 1{,}57\ \text{eV} \approx 2{,}51 \cdot 10^{-19}\ \text{J}'
```

```reveal
title: 'Zadanie 3 – pęd fotonu żółtej linii sodu i odrzut atomu przy absorpcji'
prompt: 'Swobodny, początkowo spoczywający atom sodu o masie $M_{\text{Na}} = 3{,}82 \cdot 10^{-26}\ \text{kg}$ pochłania foton żółtego światła o długości fali $\lambda = 589\ \text{nm}$. Oblicz: a) wartość pędu tego fotonu, b) prędkość $v_{\text{Na}}$, jaką uzyska atom sodu bezpośrednio po pochłonięciu fotonu.'
hint: 'Oblicz pęd fotonu bezpośrednio ze wzoru $p_{\text{fot}} = \frac{h}{\lambda}$ (pamiętając o zamianie $589\ \text{nm} = 5{,}89 \cdot 10^{-7}\ \text{m}$), a następnie zastosuj zasadę zachowania pędu dla zderzenia całkowicie niesprężystego fotonu z atomem: $p_{\text{fot}} = M_{\text{Na}} v_{\text{Na}}$.'
idea: 'Pochłonięty foton przekazuje cały swój pęd atomowi sodu, dzięki czemu atom zaczyna poruszać się w kierunku biegu fotonu.'
parts:
  - label: 'a) Pęd fotonu'
    task: 'p_{\text{fot}} = \,?'
    steps:
      - text: 'Stosujemy wzór $p_{\text{fot}} = \frac{h}{\lambda}$ dla $\lambda = 589\ \text{nm} = 5{,}89 \cdot 10^{-7}\ \text{m}$:'
        eq: 'p_{\text{fot}} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{5{,}89 \cdot 10^{-7}\ \text{m}}'
        op: 'Wykonujemy dzielenie ($\approx 1{,}126 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}$ – zachowujemy zapas cyfr do podpunktu b) i zaokrąglamy do trzech cyfr znaczących'
        why: 'Kontrola jednostki: $\frac{\text{J}\cdot\text{s}}{\text{m}} = \text{kg}\cdot\text{m/s}$.'
    final: 'p_{\text{fot}} \approx 1{,}13 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}'
  - label: 'b) Prędkość odrzutu atomu sodu po absorpcji'
    task: 'v_{\text{Na}} = \,?'
    steps:
      - text: 'Z zasady zachowania pędu ($p_{\text{fot}} + 0 = M_{\text{Na}} v_{\text{Na}}$) wyznaczamy prędkość atomu:'
        eq: 'v_{\text{Na}} = \frac{p_{\text{fot}}}{M_{\text{Na}}}'
        op: 'Podstawiamy $p_{\text{fot}} = 1{,}126 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}$ oraz $M_{\text{Na}} = 3{,}82 \cdot 10^{-26}\ \text{kg}$'
        why: 'Kontrola jednostki: $\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$.'
      - eq: 'v_{\text{Na}} = \frac{1{,}126 \cdot 10^{-27}\ \text{kg}\cdot\text{m/s}}{3{,}82 \cdot 10^{-26}\ \text{kg}}'
        op: 'Wykonujemy dzielenie ($\approx 2{,}947 \cdot 10^{-2}\ \text{m/s}$), zaokrąglamy do trzech cyfr znaczących i wyrażamy wynik również w $\text{cm/s}$'
    final: 'v_{\text{Na}} \approx 0{,}0295\ \text{m/s} = 2{,}95\ \text{cm/s}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – widma atomowe, model Bohra i pęd fotonu'
questions:
  - question: 'Światło białe z rozgrzanego żarnika przechodzi przez chłodny, rozrzedzony gaz wodorowy, a następnie trafia na siatkę dyfrakcyjną. Jakie widmo zaobserwujemy na ekranie?'
    options:
      - text: 'Jasne, barwne linie na zupełnie czarnym tle.'
        feedback: 'Jasne linie na czarnym tle to widmo EMISYJNE gorącego lub pobudzonego gazu, a tutaj chłodny gaz stoi na drodze światła ciągłego!'
      - text: 'Widmo ciągłe (tęczę) poprzecinane ciemnymi liniami w dokładnie tych samych długościach fal, w których świeci gorący wodór.'
        correct: true
      - text: 'Widmo ciągłe bez żadnych zmian, bo chłodny wodór nie pochłania światła.'
        feedback: 'Atomy chłodnego gazu pochłaniają fotony o energiach dokładnie dopasowanych do swoich przejść energetycznych.'
      - text: 'Ciemne linie przesunięte ku czerwieni względem linii emisyjnych wodoru.'
        feedback: 'Różnice poziomów energetycznych atomu wodoru są identyczne przy emisji i przy absorpcji, więc położenia linii się pokrywają.'
    explanation: 'Chłodny rozrzedzony gaz przed źródłem widma ciągłego daje widmo absorpcyjne: ciemne linie na tle ciągłej tęczy, położone w tych samych długościach fal co linie emisyjne tego pierwiastka.'
  - question: 'Zbiór bardzo wielu atomów wodoru został wzbudzony do poziomu energetycznego $n = 4$. Ile maksymalnie różnych linii widmowych (różnych długości fal fotonów) można zaobserwować podczas powrotu tych atomów do stanu podstawowego $n = 1$?'
    options:
      - text: '$3$ linie.'
        feedback: 'To maksymalna liczba fotonów wyemitowanych przez JEDEN atom w kaskadzie $4 \to 3 \to 2 \to 1$, a pytanie dotyczy zbioru wielu atomów!'
      - text: '$4$ linie.'
        feedback: 'Pomylono liczbę poziomów energetycznych ($n = 4$) z liczbą wszystkich możliwych przejść między parami poziomów.'
      - text: '$12$ linii.'
        feedback: 'W iloczynie $n(n-1) = 4 \cdot 3 = 12$ policzono każdą parę poziomów dwukrotnie (np. $4 \to 2$ i $2 \to 4$), a przy emisji elektron spada tylko z wyższego na niższy poziom – trzeba podzielić przez $2$!'
      - text: '$6$ linii.'
        correct: true
    explanation: 'Liczba różnych przejść w dół między $n$ poziomami wynosi $N_{\max} = \frac{n(n-1)}{2}$. Dla $n = 4$ daje to $\frac{4 \cdot 3}{2} = 6$ linii ($4\to 3$, $4\to 2$, $4\to 1$, $3\to 2$, $3\to 1$, $2\to 1$).'
  - question: 'Które z poniższych przejść w atomie wodoru wiąże się z emisją fotonu o NAJKRÓTSZEJ długości fali?'
    options:
      - text: '$n = 2 \to n = 1$'
        correct: true
      - text: '$n = 4 \to n = 2$'
        feedback: 'Dla przejścia $4 \to 2$ mamy $\Delta E = 2{,}55\ \text{eV}$ (światło widzialne, $\lambda \approx 486\ \text{nm}$), co jest czterokrotnie mniejszą energią niż $2 \to 1$ ($10{,}20\ \text{eV}$)!'
      - text: '$n = 5 \to n = 3$'
        feedback: 'Przejście $5 \to 3$ należy do serii Paschena (podczerwień): $\Delta E = -0{,}54 - (-1{,}51) = 0{,}97\ \text{eV}$, co oznacza długą falę.'
      - text: '$n = 10 \to n = 2$'
        feedback: 'Nawet przejście z $n = \infty$ na $n = 2$ daje najwyżej $3{,}40\ \text{eV}$, czyli trzy razy mniej niż sam skok $2 \to 1$ ($10{,}20\ \text{eV}$).'
    explanation: 'Ponieważ $\lambda = \frac{h c}{\Delta E}$, najkrótszą długość fali ma foton o NAJWIĘKSZEJ energii $\Delta E$. Przejście $2 \to 1$ ma $\Delta E = 10{,}20\ \text{eV}$ (więcej niż dowolne przejście kończące się na $n \ge 2$).'
  - question: 'Na atom wodoru w stanie podstawowym ($E_1 = -13{,}60\ \text{eV}$, $E_2 = -3{,}40\ \text{eV}$, $E_3 = -1{,}51\ \text{eV}$) pada pojedynczy foton o energii $E_{\text{fot}} = 11{,}0\ \text{eV}$. Co się wydarzy?'
    options:
      - text: 'Atom przejdzie do stanu $n = 2$, a nadmiar $0{,}80\ \text{eV}$ odleci w postaci drugiego, słabszego fotonu.'
        feedback: 'Atom pochłania foton w całości (zasada wszystko albo nic) – nie potrafi „odkroić” $10{,}20\ \text{eV}$ i wypuścić reszty jako mniejszego fotonu!'
      - text: 'Atom ulegnie jonizacji, a elektron odleci z energią kinetyczną $2{,}6\ \text{eV}$.'
        feedback: 'Do jonizacji ze stanu podstawowego potrzeba co najmniej $13{,}60\ \text{eV}$, a $11{,}0\ \text{eV}$ to za mało.'
      - text: 'Foton nie zostanie pochłonięty – przejdzie dalej, ponieważ $11{,}0\ \text{eV}$ nie pasuje do żadnej różnicy poziomów z $n = 1$ i nie wystarcza do jonizacji.'
        correct: true
      - text: 'Atom przejdzie do stanu $n = 3$, dobierając brakujące $1{,}09\ \text{eV}$ z energii cieplnej otoczenia.'
        feedback: 'Izolowany atom nie może pochłonąć fotonu o energii mniejszej od wymaganej różnicy poziomów $E_3 - E_1 = 12{,}09\ \text{eV}$.'
    explanation: 'Przejście $1 \to 2$ wymaga dokładnie $10{,}20\ \text{eV}$, a $1 \to 3$ wymaga $12{,}09\ \text{eV}$. Ponieważ $11{,}0\ \text{eV}$ nie odpowiada żadnemu z dozwolonych skoków i jest mniejsze od energii jonizacji ($13{,}60\ \text{eV}$), foton nie zostanie zaabsorbowany.'
  - question: 'Foton promieniowania niebieskiego ma długość fali $\lambda_1 = 450\ \text{nm}$, a foton czerwony $\lambda_2 = 675\ \text{nm}$. Ile wynosi stosunek wartości pędu fotonu niebieskiego do pędu fotonu czerwonego ($\frac{p_1}{p_2}$)?'
    options:
      - text: '$\frac{p_1}{p_2} = \frac{2}{3}$, ponieważ krótsza fala oznacza mniejszy pęd.'
        feedback: 'We wzorze $p = \frac{h}{\lambda}$ długość fali stoi w MIANOWNIKU – krótsza fala to większa energia i WIĘKSZY pęd!'
      - text: '$\frac{p_1}{p_2} = \frac{3}{2} = 1{,}5$, ponieważ pęd fotonu jest odwrotnie proporcjonalny do długości fali.'
        correct: true
      - text: '$\frac{p_1}{p_2} = 1$, ponieważ wszystkie fotony poruszają się w próżni z tą samą prędkością $c$.'
        feedback: 'Wszystkie fotony mają prędkość $c$, ale ich pęd zależy od energii ($p = \frac{E}{c} = \frac{h}{\lambda}$), a nie od klasycznego iloczynu $mv$!'
      - text: '$\frac{p_1}{p_2} = \frac{9}{4} = 2{,}25$, ponieważ pęd zależy od kwadratu częstotliwości.'
        feedback: 'Pęd fotonu jest wprost proporcjonalny do pierwszej potęgi częstotliwości ($p = \frac{h f}{c}$), a nie do jej kwadratu.'
    explanation: 'Z zależności $p = \frac{h}{\lambda}$ wynika $\frac{p_1}{p_2} = \frac{\lambda_2}{\lambda_1} = \frac{675\ \text{nm}}{450\ \text{nm}} = \frac{3}{2} = 1{,}5$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Trzy rodzaje widm:** gęste gorące ciała dają widmo ciągłe, rozrzedzone gorące gazy – liniowe widmo emisyjne, a chłodne gazy przed źródłem ciągłym – liniowe widmo absorpcyjne, w którym ciemne linie leżą dokładnie w miejscach linii emisyjnych danego pierwiastka.
  - **Model Bohra i wodór:** energia elektronu w atomie wodoru jest skwantowana według wzoru $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$. Emisja lub absorpcja pojedynczego fotonu spełnia warunek $h f = \frac{h c}{\lambda} = |E_m - E_k|$, przy czym zbiór atomów w stanie $n$ może wyemitować maksymalnie $\frac{n(n-1)}{2}$ różnych linii.
  - **Serie widmowe wodoru:** seria Lymana ($n \to 1$) leży w nadfiolecie, seria Balmera ($n \to 2$) obejmuje cztery widzialne linie wodoru i sięga bliskiego UV ($365\ \text{nm}$), a seria Paschena ($n \to 3$) leży w podczerwieni.
  - **Pęd fotonu i odrzut atomu:** każdy foton niesie pęd $p_{\text{fot}} = \frac{E}{c} = \frac{h}{\lambda}$. Z zasady zachowania pędu swobodny atom podczas emisji lub absorpcji fotonu doznaje odrzutu o prędkości $v_{\text{odrz}} = \frac{p_{\text{fot}}}{M}$, ale energia odrzutu $\frac{p_{\text{fot}}^2}{2 M}$ stanowi zaledwie miliardową część energii fotonu.
```
