---
title: "Widma emisyjne i absorpcyjne: skąd znamy skład odległych gwiazd?"
requirements: ["X.3", "X.4"]
minutes: 45
status: szkic
goals:
  - odróżnisz widmo ciągłe, widmo liniowe emisyjne oraz widmo liniowe absorpcyjne i wskażesz, kiedy każde z nich powstaje,
  - wyjaśnisz powstawanie linii widmowych za pomocą skwantowanych poziomów energetycznych atomu w modelu Bohra,
  - obliczysz energię oraz długość fali fotonu emitowanego lub pochłanianego podczas przeskoku elektronu między poziomami energetycznymi,
  - wyjaśnisz, w jaki sposób analiza widmowa (spektroskopia) pozwala poznawać skład chemiczny Słońca, gwiazd i egzoplanet.
keywords: [widmo ciągłe, widmo liniowe emisyjne, widmo absorpcyjne, linie Fraunhofera, kwantyzacja energii, poziomy energetyczne, model Bohra, spektroskopia]
---

## Jak zbadać skład gwiazdy oddalonej o tysiące lat świetlnych, nie lecąc tam?

W 1835 roku francuski filozof Auguste Comte podał przykład wiedzy, której ludzkość według niego nigdy nie zdobędzie: twierdził, że nigdy nie dowiemy się, z jakich pierwiastków chemicznych zbudowane są gwiazdy. Jego argument brzmiał rozsądnie – gwiazdy są tak daleko i są tak gorące, że nie da się pobrać próbki Słońca ani Syriusza do probówki.

Comte pomylił się zaledwie o ćwierć wieku. Już w latach 60. XIX wieku fizycy potrafili odczytać skład Słońca ze zwykłego promienia światła. Co więcej, w 1868 roku astronomowie Pierre Janssen i Norman Lockyer odkryli nieznany wcześniej pierwiastek **na Słońcu**, 27 lat zanim ktokolwiek odnalazł go na Ziemi! Nazwano go **helem** (*helium*) na cześć greckiego boga Słońca, Heliosa.

Jak to możliwe, że światło niesie ze sobą dokładną listę pierwiastków, z których składa się odległa gwiazda? Sekretem jest to, jak atomy emitują i pochłaniają fotony – każdy pierwiastek zostawia w świetle niepowtarzalny **kod kreskowy**.

## Trzy oblicza światła: widmo ciągłe, emisyjne i absorpcyjne

Gdy przepuścisz wiązkę światła przez pryzmat lub siatkę dyfrakcyjną – czyli przez **spektroskop** (*spectroscope*) – rozłożysz ją według długości fali na poszczególne barwy. Otrzymany obraz nazywamy **widmem** (*spectrum*). Okazuje się, że w zależności od rodzaju źródła otrzymujesz jeden z trzech zupełnie różnych obrazów:

```text
1. WIDMO CIAGLE (rozgrzane cialo stale, np. zarnik zarowki):
   [====== FIOLET === NIEBIESKI === ZIELONY === ZOLTY === CZERWONY ======]

2. WIDMO LINIOWE EMISYJNE (goracy, rozrzedzony gaz, np. wodor w rurce):
   [       |   |       |                                  |              ]
          410 434     486                                656 nm

3. WIDMO LINIOWE ABSORPCYJNE (biale swiatlo po przejsciu przez chlodny gaz):
   [====== | = | ===== | ================================ | =============]
          czarne kreski DOKLADNIE w tych samych miejscach!
```

| Rodzaj widma | Nazwa angielska | Jak wygląda w spektroskopie? | Co je wytwarza? |
|---|---|---|---|
| **widmo ciągłe** | *continuous spectrum* | płynna tęcza wszystkich barw bez żadnych przerw | rozgrzane ciała stałe, ciecze i bardzo gęste gazy (np. żarnik żarówki, roztopiony metal, gęste warstwy Słońca) |
| **widmo liniowe emisyjne** | *emission line spectrum* | kilka lub kilkanaście ostrych, jasnych barwnych prążków na czarnym tle | rozgrzany lub pobudzony prądem **rozrzedzony gaz** (np. wodór w rurce, neon w reklamie, pary sodu w żółtych lampach ulicznych) |
| **widmo liniowe absorpcyjne** | *absorption line spectrum* | tęcza widma ciągłego pocięta wąskimi **czarnymi kreskami** | światło o widmie ciągłym przechodzące przez **chłodniejszy, rozrzedzony gaz** (np. światło Słońca – **linie Fraunhofera**) |

Przyjrzyj się uważnie dwóm ostatnim obrazom na schemacie powyżej. W 1859 roku Gustav Kirchhoff i Robert Bunsen zauważyli niezwykłą prawidłowość: **jeśli zbadasz widmo emisyjne gorącego gazu (np. par sodu lub wodoru), a potem przepuścisz białe światło przez chłodny gaz tego samego pierwiastka, to ciemne kreski absorpcyjne pojawią się w DOKŁADNIE tych samych miejscach (dla identycznych długości fal), w których gorący gaz świecił jasnymi prążkami!**

Innymi słowy: każdy gaz w stanie atomowym pochłania wyłącznie te same, ściśle określone barwy światła, jakie potrafi emitować po rozgrzaniu. Dlaczego atomy są tak niesamowicie wybredne?

## Co dzieje się w atomie? Drabina energetyczna Nielsa Bohra

Zacznij od obrazu: ten sam atom sodu w modelu sprzed Bohra i w modelu Bohra.

```scene
model: chemia/ewolucja-modeli-atomu
title: 'Od pochylni do drabiny: atom przed Bohrem i po nim'
caption: 'Portret atomu z 11 elektronami (sód) w kolejnych modelach. Rysunek jest umowny: prawdziwe jądro jest ok. 100 000 razy mniejsze od atomu, a okręgi powłok pokazują kolejność poziomów energii, nie ich wartości.'
height: 460
params: { widok: atom }
controls:
  - id: etap
    label: Model
    type: choice
    value: rutherford
    options: [{ value: dalton, label: Dalton }, { value: thomson, label: Thomson }, { value: rutherford, label: Rutherford }, { value: bohr, label: Bohr }, { value: kwantowy, label: kwantowy }]
steps:
  - title: '1911: elektron może krążyć gdziekolwiek'
    text: 'W modelu Rutherforda elektrony krążą wokół maleńkiego jądra jak planety – w **dowolnej** odległości, a więc z dowolną energią. To jest właśnie gładka pochylnia: elektron mógłby oddać każdą porcję energii i wysłać foton dowolnej barwy.'
    state: { etap: rutherford, widok: atom }
  - title: Dwa kłopoty tego modelu
    text: 'Krążący ładunek stale przyspiesza, więc według elektrodynamiki powinien bez przerwy promieniować, tracić energię i po spirali spaść na jądro. Atom nie byłby trwały, a gaz świeciłby **ciągłą tęczą**. Tymczasem atomy są trwałe, a rozrzedzony gaz daje kilka ostrych linii.'
    focus: elektrony
    state: { etap: rutherford, widok: atom }
  - title: '1913: tylko wybrane powłoki'
    text: 'Bohr przyjął, że elektron może przebywać wyłącznie na wybranych **powłokach** o ściśle określonej energii – to szczeble drabiny. Między szczeblami nie ma dozwolonych stanów, więc elektron nie może oddawać energii po trochu.'
    focus: powloki
    state: { etap: bohr, widok: atom }
  - title: Powłoki to poziomy energetyczne
    text: 'Najbliżej jądra leży poziom o najniższej energii. W sodzie 10 elektronów zapełnia dwie wewnętrzne powłoki, a jedenasty siedzi samotnie na trzeciej. Gdy zderzenie w gorącym gazie wrzuci go na wyższy poziom, elektron po chwili spada z powrotem i wysyła **jeden foton** o energii równej różnicy poziomów.'
    state: { etap: bohr, widok: atom }
  - title: Żółte światło sodu
    text: 'Dla tego jedenastego elektronu najczęstszy przeskok ma $\Delta E \approx 2{,}1\text{ eV}$, co daje $\lambda = \frac{h \cdot c}{\Delta E} \approx 589\text{ nm}$ – żółtą linię lamp sodowych. Zawsze tę samą, bo odstęp szczebli jest sztywny. Napis na dole sceny podaje, jakie fakty wymusiły ten model.'
    focus: anomalia
    state: { etap: bohr, widok: atom }
  - title: 'Co zostało z modelu Bohra?'
    text: 'W dzisiejszym modelu kwantowo-mechanicznym elektron nie ma toru – jest chmurą prawdopodobieństwa. **Skwantowane poziomy energii zostały**, i to one tłumaczą widma liniowe. Dlatego w tej lekcji wystarczy nam drabina energii, bez rysowania orbit.'
    state: { etap: kwantowy, widok: atom }
parts:
  - id: os-czasu
    name: Oś czasu
    text: 'Kliknij punkt osi, żeby zmienić model. Od modelu jądrowego (1911) do drabiny Bohra (1913) minęły zaledwie dwa lata.'
  - id: jadro
    name: Jądro
    text: 'Dodatnie jądro przyciąga elektrony. To przyciąganie tworzy „studnię”, w której leżą poziomy energetyczne – stąd ujemne wartości energii na drabinie wodoru.'
  - id: elektrony
    name: Elektrony
    text: 'W modelu Bohra każdy elektron ma jedną z dozwolonych energii. Zmiana poziomu oznacza pochłonięcie albo emisję dokładnie jednego fotonu.'
  - id: powloki
    name: Powłoki
    text: 'Dozwolone stany elektronów. Najniższy to stan podstawowy, wyższe – stany wzbudzone. Każdy pierwiastek ma własny układ poziomów.'
  - id: anomalia
    name: Fakt, który wymusił model
    text: 'Dla modelu Bohra: trwałość atomu i ostre linie widmowe. Istnienie widm liniowych jest doświadczalnym dowodem kwantyzacji energii atomu.'
```

Klasyczna fizyka nie miała żadnej odpowiedzi na pytanie o widma liniowe. Jeśli wyobrażasz sobie atom jako małą kulkę toczącą się po gładkiej **pochylni**, mogłaby ona zatrzymywać się na dowolnej wysokości i oddawać dowolną ilość energii – gaz musiałby wtedy świecić płynną tęczą, a nie kilkoma ostrymi kreskami.

Przełom przyniósł w 1913 roku duński fizyk Niels Bohr. W jego modelu atom nie przypomina pochylni, lecz **drabinę ze szczeblami rozmieszczonymi na ściśle ustalonych wysokościach**:

- Elektron w atomie może posiadać wyłącznie ściśle określone, dozwolone wartości energii – **poziomy energetyczne** (*energy levels*): $E_1, E_2, E_3, \dots$ Nie może przebywać „pomiędzy szczeblami”. Nazywamy to **kwantyzacją energii** (*quantization of energy*).
- Najniższy możliwy poziom ($E_1$) to **stan podstawowy** (*ground state*) – najtrwalszy stan atomu o najmniejszej energii.
- Wyższe poziomy ($E_2, E_3, \dots$) to **stany wzbudzone** (*excited states*), na których elektron przebywa zazwyczaj bardzo krótko (ułamki mikrosekundy).

Zobacz krok po kroku, jak ta kwantowa drabina tłumaczy zarówno widmo emisyjne, jak i absorpcyjne!

```steps
title: 'Jak elektron na drabinie tworzy jasne i ciemne prążki?'
steps:
  - title: '1. Absorpcja – przeskok w górę (powstaje czarna linia)'
    text: 'Przez chłodny gaz przelatuje białe światło, czyli rój fotonów o wszelkich możliwych energiach. Atom działa jak automat przyjmujący wyłącznie ściśle odliczone monety: foton o energii niedopasowanej do odstępu między szczeblami przelatuje dalej bez śladu. Natomiast foton, którego energia jest **dokładnie równa** różnicy poziomów $\Delta E = E_m - E_n$, zostaje pochłonięty, a elektron wskakuje z niższego poziomu $E_n$ na wyższy $E_m$. W przechodzącej wiązce brakuje teraz tej barwy!'
  - title: '2. Emisja – przeskok w dół (powstaje jasna linia)'
    text: 'W gorącym gazie lub rurce z wyładowaniem elektrycznym zderzenia wrzucają elektrony na wyższe szczeble (stany wzbudzone). Spadając z powrotem z wyższego poziomu $E_m$ na niższy $E_n$, elektron wypromieniowuje nadwyżkę energii w postaci **jednego fotonu** o ściśle określonej energii $\Delta E = E_m - E_n = h \cdot f$. Ponieważ odległość szczebli jest sztywna, powstaje ostra, kolorowa linia emisyjna.'
  - title: '3. Głębokie „dlaczego?”: dlaczego linia absorpcyjna pozostaje czarna?'
    text: 'Zaraz – skoro atom w chłodnym gazie pochłonął foton i wskoczył na wyższy szczebel, to po ułamku mikrosekundy przecież spadnie z powrotem i wyemituje dokładnie taki sam foton! Czemu więc ciemna linia nie znika? Ponieważ wiązka światła z gwiazdy leci w **jednym kierunku** (wprost do naszego teleskopu), a ponowna emisja przez wzbudzone atomy zachodzi **we wszystkie losowe kierunki** w przestrzeni (w boki, w górę, z powrotem w stronę gwiazdy). Do naszego oka wraca tylko znikomy ułamek tych fotonów – na tle jasnej tęczy linia pozostaje ciemna.'
  - title: '4. A dlaczego rozgrzane ciało stałe daje widmo ciągłe?'
    text: 'W rozrzedzonym gazie atomy są daleko od siebie, więc każdy zachowuje swoje ostre, niezakłócone szczeble drabiny. W ciele stałym (np. w wolframowym żarniku żarówki) atomy są ciasno upakowane i bez przerwy na siebie oddziałują – ich poziomy energetyczne rozmywają się w szerokie, ciągłe pasma. Dzięki temu gorący metal potrafi wysyłać fotony o wszystkich długościach fal bez przerw.'
done: 'Mechanizm powstawania widm atomowych opanowany!'
```

Związek między przeskokiem elektronu a barwą fotonu zapisujemy za pomocą **warunku częstotliwości Bohra**. Różnica energii między wyższym poziomem $E_m$ a niższym poziomem $E_n$ wynosi:

$$
\Delta E = E_m - E_n
$$

Energia wyemitowanego lub pochłoniętego fotonu jest dokładnie równa tej różnicy i wiąże się z częstotliwością $f$ oraz długością fali $\lambda$:

$$
\Delta E = h \cdot f = \frac{h \cdot c}{\lambda}
$$

```callout
kind: definicja
title: Kwantyzacja energii atomu (quantization of atomic energy)
text: 'Elektrony w izolowanym atomie mogą przyjmować wyłącznie wybrane, dyskretne wartości energii zwane **poziomami energetycznymi** ($E_1, E_2, E_3, \dots$). Atom emituje lub pochłania promieniowanie wyłącznie porcjami (fotonami) o energii dokładnie równej różnicy energii między dwoma poziomami: $\Delta E = E_m - E_n = h \cdot f$. Istnienie ostrych **widm liniowych** jest bezpośrednim dowodem doświadczalnym kwantyzacji energii atomu.'
```

Zestawmy polskie i angielskie pojęcia oraz symbole z tej lekcji:

| Pojęcie po polsku | Odpowiednik angielski | Symbol i znaczenie |
|---|---|---|
| widmo ciągłe | *continuous spectrum* | pełna tęcza bez przerw (gęste rozgrzane ciała) |
| widmo liniowe emisyjne | *emission line spectrum* | jasne prążki na ciemnym tle (gorący rozrzedzony gaz) |
| widmo liniowe absorpcyjne | *absorption line spectrum* | ciemne prążki na tle tęczy (chłodny gaz przed źródłem ciągłym) |
| kwantyzacja energii | *quantization of energy* | istnienie tylko dozwolonych, dyskretnych wartości energii |
| poziom energetyczny | *energy level* | $E_n$ ($n = 1, 2, 3, \dots$ – numer poziomu; w $\text{eV}$ lub $\text{J}$) |
| stan podstawowy | *ground state* | $E_1$ (najniższy, najstabilniejszy poziom atomu) |
| stan wzbudzony | *excited state* | $E_2, E_3, \dots$ (wyższe, nietrwałe poziomy) |
| różnica energii (kwant przejścia) | *transition energy* | $\Delta E = E_m - E_n$ ($\Delta$ oznacza różnicę; w $\text{eV}$ lub $\text{J}$) |
| częstotliwość / długość fali fotonu | *frequency / wavelength* | $f$ ($\text{Hz}$, od *frequency*), $\lambda$ ($\text{m}$ / $\text{nm}$); $h$ – stała Plancka, $c$ – prędkość światła (*celeritas*) |
| spektroskopia | *spectroscopy* | badanie składu i własności ciał na podstawie ich widm |

## Drabina wodoru: jak policzyć barwę prążka?

Przyjrzyjmy się najprostszemu atomowi we Wszechświecie – atomowi wodoru (jeden proton w jądrze i jeden elektron). Jego cztery najniższe poziomy energetyczne wyglądają następująco:

```text
  n = inf  ----------------------------   0,00 eV  (jonizacja: elektron wolny!)
  n = 4    ----------------------------  -0,85 eV  (stan wzbudzony)
  n = 3    ----------------------------  -1,51 eV  (stan wzbudzony)
                     |
                     |  przeskok 3 -> 2: delta E = 1,89 eV (czerwona linia!)
                     v
  n = 2    ----------------------------  -3,40 eV  (stan wzbudzony)


  n = 1    ============================ -13,60 eV  (stan podstawowy)
```

Dlaczego przy energiach poziomów stoją **znaki minus**? To ta sama intuicja studni energetycznej, którą znasz z poprzedniej lekcji! Umownie przyjmujemy, że poziom $0\text{ eV}$ oznacza krawędź studni – elektron całkowicie oderwany od jądra (atom zjonizowany). Ponieważ elektron w atomie jest uwięziony w studni przyciągania jądra, znajduje się „poniżej zera”: im niższa (bardziej ujemna) liczba, tym głębiej siedzi i tym więcej energii trzeba dostarczyć, by go uwolnić. Dla wodoru w stanie podstawowym ($E_1 = -13{,}60\text{ eV}$) oderwanie elektronu wymaga dostarczenia dokładnie $13{,}60\text{ eV}$ – to tzw. **energia jonizacji** wodoru.

Zwróć uwagę na jeszcze jeden szczegół drabiny: szczeble **nie są równo oddalone**! Największy skok dzieli $n = 1$ od $n = 2$ (aż $10{,}20\text{ eV}$ – takie fotony leżą w dalekim nadfiolecie), natomiast wyżej szczeble leżą coraz gęściej. Przeskoki kończące się na poziomie $n = 2$ (tzw. **seria Balmera**) dają właśnie słynne widzialne linie wodoru!

```scene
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

### Przykład rozwiązany: skąd bierze się czerwony blask mgławic wodorowych?

W wielkich obłokach gazu w kosmosie (takich jak Mgławica Oriona) elektrony w atomach wodoru przeskakują z poziomu $E_3 = -1{,}51\text{ eV}$ na poziom $E_2 = -3{,}40\text{ eV}$. Oblicz energię wyemitowanego fotonu w $\text{eV}$ i w $\text{J}$ oraz wyznacz jego długość fali $\lambda$. Przyjmij $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$.

```derivation
title: 'Przykład: Barwa czerwonej linii wodoru (przeskok z n = 3 na n = 2)'
intro: 'Dane: $E_3 = -1{,}51\text{ eV}$, $E_2 = -3{,}40\text{ eV}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. Szukane: energia $\Delta E$ i długość fali $\lambda$ fotonu wysłanego przy przeskoku elektronu z poziomu $E_3$ na $E_2$.'
idea: 'Elektron w atomie może mieć tylko określone energie – jak szczeble drabiny, na których można stać, ale nie między nimi. Spadając na niższy szczebel, oddaje różnicę energii jako jeden foton. Z energii fotonu dostajemy długość fali, bo $\Delta E = \frac{h \cdot c}{\lambda}$.'
parts:
  - label: 'a) Energia fotonu'
    task: '\Delta E = E_3 - E_2'
    steps:
      - eq: '\Delta E = (-1{,}51\text{ eV}) - (-3{,}40\text{ eV})'
        op: 'Odjęcie liczby ujemnej to dodanie: $-1{,}51 + 3{,}40$'
        why: 'Energie poziomów są ujemne, bo elektron jest związany z jądrem – żeby go uwolnić, trzeba mu energii dostarczyć. Niższy szczebel ma energię „bardziej ujemną”, więc różnica wychodzi dodatnia: tyle energii unosi foton.'
      - eq: '\Delta E = 1{,}89\text{ eV}'
        op: 'Zamieniamy na dżule: mnożymy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Do wzoru na długość fali wstawimy stałe $h$ i $c$ w jednostkach SI, więc energia też musi być w dżulach.'
      - eq: '\Delta E = 1{,}89 \cdot 1{,}6 \cdot 10^{-19}\text{ J}'
        op: 'Mnożymy: $1{,}89 \cdot 1{,}6 = 3{,}024$'
    final: '\Delta E = 1{,}89\text{ eV} = 3{,}024 \cdot 10^{-19}\text{ J}'
  - label: 'b) Długość fali'
    task: '\Delta E = \frac{h \cdot c}{\lambda}'
    steps:
      - eq: '\Delta E = \frac{h \cdot c}{\lambda}'
        op: 'Mnożymy obie strony przez $\lambda$'
        why: 'Mnożenie przez $\lambda$ znosi dzielenie przez $\lambda$ po prawej stronie – szukana długość fali wychodzi z mianownika.'
      - eq: '\Delta E \cdot \lambda = h \cdot c'
        op: 'Dzielimy obie strony przez $\Delta E$'
        why: 'Energia fotonu trafia do mianownika: im większa porcja energii, tym krótsza fala.'
      - eq: '\lambda = \frac{h \cdot c}{\Delta E}'
        op: 'Podstawiamy dane w jednostkach SI'
      - eq: '\lambda = \frac{6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 3 \cdot 10^8\text{ m/s}}{3{,}024 \cdot 10^{-19}\text{ J}}'
        op: 'Mnożymy w liczniku: $6{,}63 \cdot 3 = 19{,}89$, a $10^{-34} \cdot 10^{8} = 10^{-26}$'
        why: 'Dżule się skracają, sekunda skraca się z „na sekundę” w prędkości – zostaje metr, jak dla długości. Licznik zapisujemy standardowo: $19{,}89 \cdot 10^{-26} = 1{,}989 \cdot 10^{-25}$.'
      - eq: '\lambda = \frac{1{,}989 \cdot 10^{-25}\text{ J}\cdot\text{m}}{3{,}024 \cdot 10^{-19}\text{ J}}'
        op: 'Dzielimy $1{,}989 : 3{,}024 \approx 0{,}658$ i odejmujemy wykładniki: $-25 - (-19) = -6$'
      - eq: '\lambda \approx 0{,}658 \cdot 10^{-6}\text{ m} = 6{,}58 \cdot 10^{-7}\text{ m}'
        op: 'Zamieniamy na nanometry: $1\text{ nm} = 10^{-9}\text{ m}$'
        why: 'Długości fal światła podajemy w nanometrach. Ponieważ $10^{-7} = 100 \cdot 10^{-9}$, to $6{,}58 \cdot 10^{-7}\text{ m} = 658 \cdot 10^{-9}\text{ m}$.'
    final: '\lambda \approx 658\text{ nm}'
result: 'Foton ma energię **$1{,}89\text{ eV}$** (ok. $3{,}02 \cdot 10^{-19}\text{ J}$) i długość fali około **$656\text{–}658\text{ nm}$** – to intensywna czerwień, linia $H_\alpha$. Z dokładniejszymi wartościami stałych $h$, $c$ i $e$ wychodzi klasyczne $656\text{ nm}$; różnica $2\text{ nm}$ bierze się z zaokrągleń danych.'
```

To właśnie ten jeden przeskok elektronu w wodorze sprawia, że mgławice gwiazdotwórcze na zdjęciach z teleskopów jarzą się pięknym czerwono-różowym blaskiem!

## Kod kreskowy pierwiastków: od Słońca po atmosfery egzoplanet

Dlaczego na podstawie widma da się bezbłędnie odróżnić wodór od helu, sodu, żelaza czy wapnia? Ponieważ atomy różnych pierwiastków mają **różną liczbę protonów w jądrze** (inną siłę przyciągania elektrycznego) oraz inną liczbę wzajemnie odpychających się elektronów. Skutek jest jeden: **każdy pierwiastek ma własny, niepowtarzalny rozkład szczebli na drabinie energetycznej**, a więc i niepowtarzalny zestaw linii widmowych – jak odcisk palca albo kod kreskowy w sklepie!

Oto jak astronomowie czytają kosmiczne kody kreskowe:
- **Skład Słońca i gwiazd**: Gorąca, gęsta warstwa powierzchniowa gwiazdy (fotosfera) emituje jasne widmo ciągłe. Światło to musi jednak przebić się przez nieco chłodniejsze, rozrzedzone zewnętrzne warstwy atmosfery gwiazdy. Atomy wodoru, helu, wapnia, żelaza czy magnezu wycinają z tęczy swoje charakterystyczne ciemne linie absorpcyjne (**linie Fraunhofera**). Porównując ich położenie z widmami zmierzonymi w laboratorium na Ziemi, astronomowie wyznaczają skład chemiczny gwiazdy odległej o tysiące lat świetlnych, a nawet całej galaktyki odległej o miliony!
- **Odkrycie helu (1868)**: Podczas zaćmienia Słońca w 1868 roku spektroskopy pokazały jasną żółtą linię emisyjną o długości fali $587{,}6\text{ nm}$, która leżała tuż obok znanej żółtej pary linii sodu ($589\text{ nm}$), ale do niej nie pasowała. Norman Lockyer odważnie ogłosił istnienie nowego, „słonecznego” pierwiastka – helu. Dopiero w 1895 roku chemik William Ramsay wyodrębnił gaz z ziemskiego minerału uranowego i zobaczył w spektroskopie tę samą żółtą linię $587{,}6\text{ nm}$!
- **Atmosfery egzoplanet**: Dziś Kosmiczny Teleskop Jamesa Webba wykorzystuje tę samą metodę na planetach krążących wokół odległych gwiazd. Gdy egzoplaneta przechodzi przed tarczą swojej gwiazdy, cienki pierścień jej atmosfery filtruje światło gwiazdy i pozostawia w nim ślady absorpcyjne cząsteczek wody, dwutlenku węgla czy metanu!

```callout
kind: ciekawostka
title: 'Spektroskopia w fajerwerkach i na ulicy'
text: 'Nie trzeba teleskopu, żeby oglądać widma emisyjne. Klasyczne pomarańczowo-żółte lampy sodowe na ulicach świecą tak intensywnie jedną barwą, ponieważ wzbudzone pary sodu emitują niezwykle silną parę linii żółtych ($589\text{ nm}$). Z kolei piękne barwy fajerwerków pochodzą z dokładania soli różnych pierwiastków: stront daje głęboką czerwień, bar – żywą zieleń, miedź – błękit, a sód – intensywny żółty blask.'
```

## Zadania i utrwalenie

```reveal
title: 'Zadanie 1: Niebieskozielona linia wodoru'
prompt: 'Elektron w atomie wodoru przeskakuje z poziomu $E_4 = -0{,}85\text{ eV}$ na poziom $E_2 = -3{,}40\text{ eV}$. Oblicz energię wyemitowanego fotonu w $\text{eV}$ oraz w $\text{J}$, a następnie wyznacz jego długość fali $\lambda$ w nanometrach (przyjmij $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$).'
hint: 'Najpierw policz $\Delta E = E_4 - E_2$ w $\text{eV}$, zamień wynik na dżule, a potem skorzystaj z $\lambda = \frac{h \cdot c}{\Delta E}$.'
intro: 'Dane: $E_4 = -0{,}85\text{ eV}$, $E_2 = -3{,}40\text{ eV}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. Szukane: energia fotonu w $\text{eV}$ i w $\text{J}$ oraz długość fali $\lambda$ w nanometrach.'
idea: 'Elektron spada z wyższego szczebla drabiny energetycznej na niższy i oddaje różnicę energii jako jeden foton. Z energii fotonu dostajemy długość fali: $\lambda = \frac{h \cdot c}{\Delta E}$ – im większa porcja energii, tym krótsza fala.'
parts:
  - label: 'a) Energia fotonu'
    task: '\Delta E = E_4 - E_2'
    steps:
      - eq: '\Delta E = (-0{,}85\text{ eV}) - (-3{,}40\text{ eV}) = 2{,}55\text{ eV}'
        op: 'Zamieniamy na dżule: mnożymy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Odjęcie liczby ujemnej to dodanie: $-0{,}85 + 3{,}40 = 2{,}55$. W dżulach energia będzie zgodna z jednostkami stałej Plancka.'
      - eq: '\Delta E = 2{,}55 \cdot 1{,}6 \cdot 10^{-19}\text{ J}'
        op: 'Mnożymy: $2{,}55 \cdot 1{,}6 = 4{,}08$'
    final: '\Delta E = 2{,}55\text{ eV} = 4{,}08 \cdot 10^{-19}\text{ J}'
  - label: 'b) Długość fali'
    task: '\lambda = \frac{h \cdot c}{\Delta E}'
    steps:
      - eq: '\lambda = \frac{6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 3 \cdot 10^8\text{ m/s}}{4{,}08 \cdot 10^{-19}\text{ J}}'
        op: 'Mnożymy w liczniku: $6{,}63 \cdot 3 \cdot 10^{-26} = 1{,}989 \cdot 10^{-25}$'
        why: 'Wzór to przekształcone $\Delta E = \frac{h \cdot c}{\lambda}$ – po pomnożeniu obu stron przez $\lambda$ i podzieleniu przez $\Delta E$. Jednostki: $\frac{\text{J}\cdot\text{s}\cdot\text{m/s}}{\text{J}} = \text{m}$.'
      - eq: '\lambda = \frac{1{,}989 \cdot 10^{-25}\text{ J}\cdot\text{m}}{4{,}08 \cdot 10^{-19}\text{ J}}'
        op: 'Dzielimy $1{,}989 : 4{,}08 = 0{,}4875$ i odejmujemy wykładniki: $-25 - (-19) = -6$'
      - eq: '\lambda = 0{,}4875 \cdot 10^{-6}\text{ m} = 4{,}875 \cdot 10^{-7}\text{ m}'
        op: 'Zamieniamy na nanometry'
        why: '$1\text{ nm} = 10^{-9}\text{ m}$, a $10^{-7} = 100 \cdot 10^{-9}$, więc liczbę mnożymy przez $100$: $4{,}875 \cdot 100 = 487{,}5$.'
    final: '\lambda = 487{,}5\text{ nm} \approx 488\text{ nm}'
result: 'Foton ma energię **$2{,}55\text{ eV}$** (**$4{,}08 \cdot 10^{-19}\text{ J}$**) i długość fali **$\lambda \approx 488\text{ nm}$** – barwa niebieskozielona. Z dokładniejszymi stałymi wychodzi $486\text{ nm}$: to słynna linia wodoru $H_\beta$.'
```

```reveal
title: 'Zadanie 2: Foton, który nie pasuje do drabiny'
prompt: 'Na atom wodoru w stanie podstawowym ($E_1 = -13{,}60\text{ eV}$) pada foton o energii $E_{\text{foton}} = 11{,}00\text{ eV}$. Wiedząc, że kolejne poziomy energetyczne wodoru wynoszą $E_2 = -3{,}40\text{ eV}$ oraz $E_3 = -1{,}51\text{ eV}$, rozstrzygnij, czy ten foton zostanie pochłonięty przez atom wodoru. Uzasadnij odpowiedź liczbowo.'
hint: 'Oblicz, ile dokładnie energii trzeba dostarczyć elektronowi ze stanu $E_1$, aby wskoczył na poziom $E_2$ albo na poziom $E_3$, i porównaj z energią padającego fotonu.'
intro: 'Dane: $E_1 = -13{,}60\text{ eV}$, $E_2 = -3{,}40\text{ eV}$, $E_3 = -1{,}51\text{ eV}$, energia fotonu $E_{\text{foton}} = 11{,}00\text{ eV}$. Szukane: czy atom pochłonie ten foton.'
idea: 'Atom pochłania foton tylko w całości i tylko wtedy, gdy jego energia dokładnie równa się odstępowi między szczeblami drabiny energetycznej – albo wystarcza do jonizacji, czyli $13{,}60\text{ eV}$ ze stanu podstawowego. Liczymy więc, ile energii potrzeba na przeskok z $E_1$ na $E_2$ i na $E_3$, i porównujemy z $11{,}00\text{ eV}$.'
parts:
  - label: 'a) Przeskok z $E_1$ na $E_2$'
    task: '\Delta E_{1\to 2} = E_2 - E_1'
    steps:
      - eq: '\Delta E_{1\to 2} = (-3{,}40\text{ eV}) - (-13{,}60\text{ eV})'
        op: 'Odjęcie liczby ujemnej to dodanie: $-3{,}40 + 13{,}60$'
        why: 'Wyższy szczebel ma energię mniej ujemną, więc różnica „wyższy minus niższy” jest dodatnia – dokładnie tyle energii musi dostarczyć foton.'
    final: '\Delta E_{1\to 2} = 10{,}20\text{ eV}'
  - label: 'b) Przeskok z $E_1$ na $E_3$'
    task: '\Delta E_{1\to 3} = E_3 - E_1'
    steps:
      - eq: '\Delta E_{1\to 3} = (-1{,}51\text{ eV}) - (-13{,}60\text{ eV})'
        op: 'Odjęcie liczby ujemnej to dodanie: $-1{,}51 + 13{,}60$'
    final: '\Delta E_{1\to 3} = 12{,}09\text{ eV}'
result: 'Energia fotonu nie trafia w żaden szczebel: $10{,}20\text{ eV} < 11{,}00\text{ eV} < 12{,}09\text{ eV} < 13{,}60\text{ eV}$. **Foton o energii $11{,}00\text{ eV}$ nie zostanie pochłonięty** i przeleci dalej. Ma za dużo energii na poziom $E_2$, za mało na poziom $E_3$ (i za mało do jonizacji), a atom nie potrafi pochłonąć „kawałka” fotonu ani zatrzymać elektronu między szczeblami.'
```

```order
title: 'Ułóż przeskoki elektronu w atomie wodoru od najmniejszej do największej energii emitowanego fotonu'
task: 'Skorzystaj ze schematu poziomów energetycznych wodoru ($E_1 = -13{,}60\text{ eV}$, $E_2 = -3{,}40\text{ eV}$, $E_3 = -1{,}51\text{ eV}$, $E_4 = -0{,}85\text{ eV}$) i ułóż poniższe przejścia od najmniejszej do największej energii $\Delta E$.'
items:
  - 'przeskok $E_4 \to E_3$ (podczerwień)'
  - 'przeskok $E_3 \to E_2$ (światło czerwone)'
  - 'przeskok $E_4 \to E_2$ (światło niebieskozielone)'
  - 'przeskok $E_2 \to E_1$ (nadfiolet UV)'
```

```match
title: 'Dopasuj rodzaj widma lub pojęcie do właściwego opisu'
pairs:
  - { left: 'widmo ciągłe (continuous spectrum)', right: 'płynna tęcza bez przerw, wysyłana np. przez rozgrzany żarnik żarówki' }
  - { left: 'widmo liniowe emisyjne (emission line spectrum)', right: 'ostre, kolorowe prążki na czarnym tle, wysyłane przez rozgrzany rozrzedzony gaz' }
  - { left: 'widmo absorpcyjne (absorption spectrum)', right: 'ciemne kreski na tle tęczy powstające przy przejściu białego światła przez chłodny gaz' }
  - { left: 'stan podstawowy (ground state)', right: 'najniższy, najbardziej stabilny poziom energetyczny elektronu w atomie ($E_1$)' }
  - { left: 'linie Fraunhofera', right: 'ciemne linie absorpcyjne w widmie Słońca ujawniające skład atmosfery słonecznej' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego istnienie ostrych, wąskich prążków w widmie rozrzedzonego gazu dowodzi kwantyzacji energii w atomie?'
    options:
      - text: 'Ponieważ emitowane są wyłącznie fotony o ściśle wybranych energiach $\Delta E = E_m - E_n$, co oznacza, że elektron w atomie może przebywać tylko na określonych poziomach energetycznych.'
        correct: true
      - text: 'Ponieważ w gazie atomy w ogóle się nie poruszają i mają zerową energię.'
        feedback: 'Atomy w gorącym gazie poruszają się bardzo szybko; ostre linie wynikają ze skwantowania wewnętrznych poziomów energetycznych elektronów w atomie.'
      - text: 'Ponieważ szkło spektroskopu przepuszcza wyłącznie cztery wybrane kolory światła.'
        feedback: 'Ten sam spektroskop dla żarówki pokazuje pełną, ciągłą tęczę – to sam gaz wysyła wyłącznie wybrane długości fal.'
      - text: 'Ponieważ światło o widmie liniowym nie składa się z fotonów.'
        feedback: 'Każda linia w widmie odpowiada fotonom o ściśle określonej energii $E = h f$.'
    explanation: 'Gdyby elektron mógł mieć dowolną energię (jak kulka na pochylni), atom emitowałby światło wszystkich barw naraz (widmo ciągłe). Ostre prążki dowodzą istnienia dyskretnych szczebli energii.'
  - question: 'Porównujesz widmo emisyjne gorących par sodu z widmem absorpcyjnym białego światła przepuszczonego przez chłodne pary sodu. Jak wyglądają oba widma względem siebie?'
    options:
      - text: 'Ciemne linie w widmie absorpcyjnym leżą przy dokładnie tych samych długościach fal co jasne linie w widmie emisyjnym.'
        correct: true
      - text: 'Ciemne linie absorpcyjne leżą dokładnie pośrodku między jasnymi liniami emisyjnymi.'
        feedback: 'Oba zjawiska zachodzą między tą samą parą poziomów energetycznych ($E_m - E_n$), więc dotyczą identycznych energii i długości fal fotonów.'
      - text: 'Widmo absorpcyjne ma wyłącznie jedną ciemną linię, niezależnie od pierwiastka.'
        feedback: 'Każdy pierwiastek ma własny, bogaty zestaw dozwolonych przejść między poziomami, więc tworzy unikalny układ wielu linii.'
      - text: 'Chłodny gaz w ogóle nie zmienia białego światła, więc widmo absorpcyjne jest całkowicie ciągłe.'
        feedback: 'Chłodny gaz pochłania fotony dopasowane do różnic jego poziomów energetycznych, wycinając z tęczy ostre ciemne prążki.'
    explanation: 'Skok elektronu w górę (absorpcja) i powrót w dół (emisja) między tą samą parą poziomów wymaga i uwalnia dokładnie tę samą porcję energii $\Delta E = h f$.'
  - question: 'Elektron w pewnym atomie przeskoczył z poziomu o energii $E_3 = -2{,}0\text{ eV}$ na poziom o energii $E_1 = -6{,}5\text{ eV}$. Co wydarzyło się podczas tego przejścia?'
    options:
      - text: 'Atom wyemitował foton o energii $4{,}5\text{ eV}$.'
        correct: true
      - text: 'Atom pochłonął foton o energii $4{,}5\text{ eV}$.'
        feedback: 'Elektron przeszedł z poziomu wyższego ($-2{,}0\text{ eV}$) na niższy ($-6{,}5\text{ eV}$), więc oddał nadwyżkę energii – nastąpiła emisja, a nie absorpcja.'
      - text: 'Atom wyemitował foton o energii $8{,}5\text{ eV}$.'
        feedback: 'Liczymy różnicę energii poziomów, a nie sumę wartości bezwzględnych: od $-2{,}0\text{ eV}$ odejmujemy $-6{,}5\text{ eV}$, co daje $4{,}5\text{ eV}$.'
      - text: 'Atom pochłonął foton o energii $8{,}5\text{ eV}$.'
        feedback: 'Przejście z $-2{,}0\text{ eV}$ do $-6{,}5\text{ eV}$ to spadek o $4{,}5\text{ eV}$ w dół, czyli emisja fotonu o energii $4{,}5\text{ eV}$.'
    explanation: |
      Przeskok w dół (z poziomu wyższego $-2{,}0\text{ eV}$ na niższy $-6{,}5\text{ eV}$) oznacza **emisję** fotonu o energii równej różnicy poziomów:

      $$
      \Delta E = E_3 - E_1
      $$

      $$
      \Delta E = (-2{,}0\text{ eV}) - (-6{,}5\text{ eV}) = 4{,}5\text{ eV}
      $$
  - question: 'Astronomowie analizują światło odległej gwiazdy i widzą ciągłe tło tęczy pocięte ciemnymi kreskami, których położenie idealnie pokrywa się z laboratoryjnymi liniami wodoru, helu i wapnia. Jaki wniosek mogą wyciągnąć?'
    options:
      - text: 'W zewnętrznej, chłodniejszej atmosferze tej gwiazdy występują atomy wodoru, helu i wapnia.'
        correct: true
      - text: 'Gwiazda jest zupełnie zimna i nie emituje światła ciągłego.'
        feedback: 'Obecność jasnego tła tęczy oznacza, że gęste warstwy gwiazdy są bardzo gorące i emitują silne widmo ciągłe.'
      - text: 'Gwiazda składa się wyłącznie z czystego żelaza.'
        feedback: 'Żelazo pozostawiłoby własny, zupełnie inny zestaw linii widmowych.'
      - text: 'Wokół gwiazdy znajduje się gęsta warstwa stałego lodu, który daje widmo liniowe.'
        feedback: 'Ciała stałe nie wytwarzają ostrych linii absorpcyjnych – za wąskie ciemne prążki odpowiadają atomy rozrzedzonego gazu w atmosferze gwiazdy.'
    explanation: 'Ciemne prążki na tle widma ciągłego to widmo absorpcyjne; dopasowanie ich długości fal do kodów kreskowych znanych pierwiastków ujawnia skład chemiczny atmosfery gwiazdy.'
```

## Podsumowanie

- **Widmo ciągłe** (pełna tęcza) pochodzi od gorących ciał stałych, cieczy i gęstych gazów; **widmo liniowe emisyjne** (jasne prążki) od gorących rozrzedzonych gazów, a **widmo liniowe absorpcyjne** (ciemne prążki na tęczy) powstaje po przejściu białego światła przez chłodny rozrzedzony gaz.
- Ciemne linie absorpcyjne danego pierwiastka występują dla **dokładnie tych samych długości fal** co jego jasne linie emisyjne.
- Ostre widma liniowe są dowodem **kwantyzacji energii atomu**: elektron zajmuje wyłącznie ściśle określone poziomy energetyczne $E_1, E_2, E_3, \dots$ (model Bohra).
- Przeskok elektronu między dwoma poziomami wiąże się z emisją (skok w dół) lub absorpcją (skok w górę) dokładnie jednego fotonu o energii $\Delta E = E_m - E_n$, powiązanej z częstotliwością i długością fali zależnością $\Delta E = h \cdot f = \frac{h \cdot c}{\lambda}$.
- Każdy pierwiastek ma unikalny zestaw poziomów energetycznych – swój **kosmiczny kod kreskowy**, dzięki któremu spektroskopia pozwala badać skład Słońca (odkrycie helu), dalekich gwiazd, mgławic i atmosfer egzoplanet.
