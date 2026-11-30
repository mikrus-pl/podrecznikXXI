---
title: "Siła dośrodkowa: dlaczego zakręt nie wymaga „siły odśrodkowej”?"
requirements: ["VIII.8"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, że siła dośrodkowa nie jest nowym rodzajem oddziaływania, lecz funkcją pełnioną przez realną siłę (np. tarcie, naciąg linki lub grawitację),
  - wyjaśnisz, po jakim torze porusza się ciało w chwili nagłego zniknięcia siły dośrodkowej (np. po pęknięciu linki lub wjeździe na lód),
  - obliczysz siłę dośrodkową ze wzoru i przeanalizujesz wpływ masy, promienia zakrętu oraz kwadratu prędkości na bezpieczeństwo jazdy,
  - precyzyjnie odróżnisz realną siłę dośrodkową (w układzie inercjalnym) od pozornej siły odśrodkowej (w obracającym się układzie nieinercjalnym).
keywords: [siła dośrodkowa, ruch po okręgu, przyspieszenie dośrodkowe, tarcie statyczne, styczna do okręgu, siła odśrodkowa, zakręt]
---

## Co naprawdę dzieje się z samochodem na oblodzonym zakręcie?

Wyobraź sobie, że kręcisz nad głową ciężarkiem przywiązanym do sznurka – ciężarek zatacza piękny poziomy okrąg. Nagle sznurek pęka! Którędy poleci ciężarek w następnym ułamku sekundy?

Wielu ludzi bez wahania rysuje strzałkę prosto na zewnątrz wzdłuż promienia: „wyrzuciła go siła odśrodkowa!”. **Nic podobnego się nie dzieje!** Gdy sznurek pęka, znika jedyna pozioma siła działająca na ciężarek. Zgodnie z I zasadą Newtona ciężarek leci dalej **po linii prostej stycznej do okręgu** – dokładnie w tę stronę, w którą właśnie był zwrócony jego wektor prędkości w chwili zerwania linki!

Dokładnie tak samo zachowuje się samochód, który zbyt szybko wjeżdża na oblodzony zakręt. Żadna tajemnicza siła nie „wypycha” go bokiem w krzaki. Samochód po prostu **przestaje skręcać** i jedzie prosto po stycznej, wypadając z łuku drogi!

Zanim rozszyfrujesz wzór na siłę dośrodkową, zwróć uwagę na genialną podpowiedź ukrytą w angielskich (i łacińskich) nazwach dwóch pojęć, które tak często się myli!

| Pojęcie po polsku | Po angielsku | Łacińskie pochodzenie i symbol | Znaczenie |
|---|---|---|---|
| Siła dośrodkowa | *Centripetal force* | *centrum* + *petere* (dążyć do), $\vec{F}_{\text{d}}$ ($\text{d}$ od *dośrodkowa*) | Realna siła (lub wypadkowa) skierowana **do środka** okręgu |
| Przyspieszenie dośrodkowe | *Centripetal acceleration* | $\vec{a}_{\text{d}}$ | Przyspieszenie zmieniające kierunek prędkości ($a_{\text{d}} = \frac{v^2}{r}$) |
| Siła odśrodkowa | *Centrifugal force* | *centrum* + *fugere* (uciekać od), $\vec{F}_{\text{od}}$ ($\text{od}$ od *odśrodkowa*) | **Pozorna** siła bezwładności w obracającym się układzie nieinercjalnym |
| Prędkość liniowa / masa | *Linear speed* ($v$) / *Mass* ($m$) | $v$ (*velocity*), $m$ (*mass*) | Szybkość po okręgu ($\text{m/s}$) i masa ciała ($\text{kg}$) |
| Promień okręgu | *Radius* | $r$ (od ang./łac. *radius*) | Odległość od środka zakrętu do toru ciała |
| Styczna do okręgu | *Tangent* | – | Prosta dotykająca okręgu w jednym punkcie, prostopadła do promienia |

## Największe nieporozumienie w mechanice: siła dośrodkowa to etat, a nie nowy rodzaj siły

Z poprzedniego rozdziału wiesz już, że ciało jadące po okręgu ze stałą szybkością $v$ mimo wszystko **nieustannie przyspiesza**, ponieważ cały czas zmienia **kierunek** swojego wektora prędkości $\vec{v}$. To przyspieszenie jest zawsze skierowane prostopadle do prędkości – dokładnie **ku środkowi okręgu** – i nazywamy je **przyspieszeniem dośrodkowym** (*centripetal acceleration*).

Skąd bierze się wzór na jego wartość? Zobacz to na chłopski rozum:
- Jeśli jedziesz po zakręcie **$2$ razy szybciej** ($2v$), to po pierwsze wektor prędkości, który trzeba zakręcić, jest $2$ razy dłuższy, a po drugie ten sam łuk pokonujesz w czasie **$2$ razy krótszym**! Ponieważ zmiana prędkości jest $2\times$ większa i dzieje się $2\times$ szybciej, przyspieszenie rośnie aż $2 \cdot 2 = 4$ razy – stąd **kwadrat prędkości** ($v^2$) w liczniku.
- Jeśli łuk ma **$2$ razy większy promień** ($2r$), zakręt jest łagodniejszy i pokonanie tego samego kąta trwa $2$ razy dłużej – więc przyspieszenie jest $2$ razy mniejsze, stąd promień ($r$) w mianowniku:

$$
a_{\text{d}} = \frac{v^2}{r}
$$

A skoro ciało ma przyspieszenie $\vec{a}_{\text{d}}$, to zgodnie z II zasadą dynamiki Newtona ($\vec{F}_{\text{w}} = m \cdot \vec{a}$) musi działać na nie niezrównoważona siła skierowana dokładnie tak samo jak to przyspieszenie – **do środka okręgu**! Wstawiamy $a_{\text{d}}$ do II zasady Newtona i dostajemy wzór na **siłę dośrodkową**:

$$
F_{\text{d}} = m \cdot a_{\text{d}} = \frac{m \cdot v^2}{r}
$$

Teraz najważniejsze odczarowanie w całej mechanice – zrozum to **na chłopski rozum**!

Wyobraź sobie sztukę teatralną, w której istnieje rola „Kapitana”. W poniedziałek Kapitana gra Jan, we wtorek Anna, a w środę Marek. Przecież w obsadzie nie ma osobnego aktora o nazwisku „Kapitan” – to tylko **etat (funkcja)**, którą codziennie pełni ktoś inny!

Dokładnie tak samo jest w przyrodzie z **siłą dośrodkową**! To **NIE** jest żaden nowy, piąty rodzaj siły obok grawitacji, tarcia czy sprężystości. **Siła dośrodkowa to „stanowisko pracy”**, które w konkretnej sytuacji obejmuje jedna ze znanych, realnych sił fizycznych (albo ich wypadkowa)!

```callout
kind: definicja
title: Siła dośrodkowa
text: '**Siła dośrodkowa** ($\vec{F}_{\text{d}}$, ang. *centripetal force*) to siła (lub wypadkowa sił) skierowana zawsze ku środkowi okręgu, która zakrzywia tor ruchu ciała. Jej wartość wynosi $F_{\text{d}} = \frac{m v^2}{r}$, gdzie $m$ to masa ciała, $v$ – jego prędkość liniowa, a $r$ – promień okręgu. Nie jest nowym rodzajem oddziaływania – jej rolę pełnią zawsze konkretne siły (np. tarcie, napięcie linki, grawitacja).'
```

Zobacz w tabeli, kto w różnych sytuacjach obejmuje etat siły dośrodkowej:

| Obiekt poruszający się po łuku / okręgu | Jaka realna siła pełni funkcję siły dośrodkowej? |
|---|---|
| Ciężarek kręcący się na sznurku | **Siła napięcia (sprężystości) sznurka** (*tension*) |
| Samochód na płaskim zakręcie drogi | **Siła tarcia statycznego** (*static friction*) opon o asfalt |
| Księżyc wokół Ziemi / Ziemia wokół Słońca | **Siła grawitacji** (*gravity*) |
| Samolot przechylony na skrzydło w zakręcie | **Pozioma składowa siły nośnej** skrzydeł (*lift*) |
| Pranie w wirującym bębnie pralki | **Siła reakcji (nacisku) ścianki bębna** do środka |
| Kolarz na pochylonym łuku toru (welodromu) | **Składowa siły reakcji toru** wspomagana tarciem |

Zobacz ten „etat” w działaniu – najpierw u ciężarka na lince:

```scene
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Siła dośrodkowa ciężarka na lince'
caption: 'Widok z góry na gładki stół; ciężarek ma masę 0,5 kg. Różowa strzałka to naciąg linki – jedyna pozioma siła. Jej długość jest proporcjonalna do wartości siły. Film jest zwolniony 3 razy.'
height: 460
markers: false
params: { obiekt: ciezarek, m: 0.5, pokaz: sily }
controls:
  - { id: v, label: Szybkość ciężarka, type: slider, min: 1, max: 6, step: 0.5, value: 4, unit: 'm/s' }
  - { id: r, label: Długość linki, type: slider, min: 0.4, max: 1.2, step: 0.1, value: 0.8, unit: m }
  - { id: przecieta, label: Przetnij linkę po 1¼ okrążenia, type: toggle, value: false }
steps:
  - title: Kto pełni rolę siły dośrodkowej?
    text: 'Linka ciągnie ciężarek do kołka. To jej naciąg jest tu siłą dośrodkową: $F_{\text{d}} = \frac{m v^2}{r} = \frac{0{,}5 \cdot 4^2}{0{,}8} = 10\ \text{N}$.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Zawsze do środka, zawsze w poprzek
    text: 'Zatrzymaj film w dowolnej chwili: różowa strzałka siły celuje w środek, niebieska strzałka prędkości jest styczna – między nimi jest kąt prosty. Siła prostopadła do prędkości nie zmienia szybkości, tylko zagina tor.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Dwa razy wolniej
    text: 'Przy $2\ \text{m/s}$ wystarcza $F_{\text{d}} = \frac{0{,}5 \cdot 2^2}{0{,}8} = 2{,}5\ \text{N}$ – **cztery** razy mniej, nie dwa. Strzałka siły skróciła się czterokrotnie.'
    state: { v: 2, r: 0.8, przecieta: false }
  - title: Dwa razy krótsza linka
    text: 'Wracamy do $4\ \text{m/s}$, ale linka ma $0{,}4\ \text{m}$. Ciaśniejszy okrąg wymaga ostrzejszego zaginania toru: $F_{\text{d}} = \frac{0{,}5 \cdot 16}{0{,}4} = 20\ \text{N}$ – dwa razy więcej.'
    state: { v: 4, r: 0.4, przecieta: false }
  - title: Linka pęka
    text: 'Po przecięciu naciąg znika – siła dośrodkowa wynosi zero. Żadna siła nie wypycha ciężarka „na zewnątrz”: po prostu nic już nie zagina toru i ciężarek leci **po stycznej**, ze stałą prędkością (I zasada dynamiki).'
    state: { v: 4, r: 0.8, przecieta: true }
  - title: Twoja kolej
    text: 'Ustaw taką szybkość i długość linki, żeby naciąg wynosił dokładnie $5\ \text{N}$. Czy jest tylko jeden sposób?'
    state: { v: 4, r: 0.8, przecieta: false }
parts:
  - id: cialo
    name: Ciężarek
    text: 'Masa $0{,}5\ \text{kg}$. Ślizga się bez tarcia po stole.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do okręgu, prostopadły do siły dośrodkowej.'
  - id: sila-dosrodkowa
    name: Siła dośrodkowa
    text: 'Tutaj: naciąg linki. Celuje w środek okręgu i ma wartość $\frac{m v^2}{r}$.'
  - id: promien
    name: Linka
    text: 'Jej długość to promień okręgu $r$.'
  - id: srodek
    name: Kołek
    text: 'Środek okręgu. Linka ciągnie ciężarek właśnie tutaj.'
  - id: styczna
    name: Styczna
    text: 'Tor ciężarka po zniknięciu siły dośrodkowej.'
  - id: bilans
    name: Rachunek
    text: 'Siła dośrodkowa policzona ze wzoru $F_{\text{d}} = \frac{m v^2}{r}$ dla ustawionych liczb.'
```

Popatrz na schemat kamienia na sznurku – zobaczysz dokładnie, jak ustawione są wektory i co dzieje się w sekundzie zerwania linki:

```text
          STYCZNIE! (tor po peknieciu sznurka - I zasada Newtona!)
    <=========[ KAMIEN ]
                 |  .
                 |     .
            F_d  |        .   (tor po okregu,
         (do     v           . dopoki sznurek trzyma)
        srodka!) O (srodek)   .
                              .
   Wektor predkosci v jest ZAWSZE styczny do okregu,
   a sila dosrodkowa F_d jest ZAWSZE prostopadla do v (do srodka).
```

## Pułapka kwadratu prędkości: od czego zależy siła dośrodkowa?

Przyjrzyj się uważnie wzorowi $F_{\text{d}} = \frac{m \cdot v^2}{r}$. Każda z trzech wielkości wpływa na bezpieczeństwo zakrętu w inny sposób – a jedna z nich jest szczególnie zdradliwa!

```steps
title: Rozkładamy wzór na siłę dośrodkową na czynniki pierwsze
steps:
  - icon: ⚖️
    title: 'Masa ciała ($m$) w liczniku'
    text: 'Dwukrotnie cięższe auto na tym samym zakręcie i przy tej samej prędkości wymaga dokładnie **dwukrotnie większej** siły dośrodkowej ($F_{\text{d}} \propto m$). Na płaskim zakręcie większy ciężar zwiększa jednak proporcjonalnie nacisk opon na asfalt i maksymalne tarcie statyczne, dlatego maksymalna bezpieczna prędkość na zakręcie jest podobna dla małego auta i ciężarówki (o ile opony mają taką samą przyczepność!).'
  - icon: 🔄
    title: 'Promień zakrętu ($r$) w mianowniku'
    text: 'Im ciaśniejszy łuk (mniejszy promień $r$), tym ostrzej trzeba zawracać wektor prędkości, więc potrzebna siła rośnie odwrotnie proporcjonalnie ($F_{\text{d}} \propto \frac{1}{r}$). Zakręt o dwa razy mniejszym promieniu wymaga **dwa razy większej** siły tarcia.'
  - icon: 🚨
    title: 'KWADRAT prędkości ($v^2$) w liczniku – największe zagrożenie!'
    text: 'Prędkość stoi w **drugiej potędze**! Jeśli pokonujesz ten sam zakręt tylko **$2$ razy szybciej** (np. $72\text{ km/h}$ zamiast $36\text{ km/h}$), opony muszą utrzymać aż **$2^2 = 4$ razy większą** siłę tarcia! Przy prędkości **$3$ razy większej** potrzebna siła rośnie aż **$9$-krotnie**!'
done: Rozumiem rolę masy, promienia i kwadratu prędkości
```

A teraz zakręt, na którym etat siły dośrodkowej obejmuje tarcie. Sprawdź, kiedy mu podoła:

```scene
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Zakręt: ile tarcia potrzeba, a ile daje nawierzchnia?'
caption: 'Widok z góry, samochód 1200 kg. Górny słupek – siła dośrodkowa potrzebna do jazdy po łuku; dolny – największe tarcie, jakie daje nawierzchnia ($\mu m g$ dla $\mu$ = 0,82; 0,40; 0,10). Gdy tarcia brakuje, samochód jedzie po najciaśniejszym łuku, na jaki tarcie pozwala. Uproszczenie: poślizg nie hamuje auta. Film przyspieszony 6 razy.'
height: 470
markers: false
params: { obiekt: auto, m: 1200, pokaz: sily }
controls:
  - { id: v, label: Szybkość, type: slider, min: 5, max: 25, step: 1, value: 10, unit: 'm/s' }
  - { id: r, label: Promień zakrętu, type: slider, min: 25, max: 75, step: 5, value: 50, unit: m }
  - id: nawierzchnia
    label: Nawierzchnia
    type: choice
    value: sucha
    options: [{ value: sucha, label: suchy asfalt }, { value: mokra, label: mokry asfalt }, { value: lod, label: lód }]
steps:
  - title: '36 km/h, suchy asfalt'
    text: 'Przy $10\ \text{m/s}$ na łuku o promieniu 50 m potrzeba $F_{\text{d}} = \frac{1200 \cdot 10^2}{50} = 2400\ \text{N}$. Suchy asfalt może dać ponad $9600\ \text{N}$ tarcia – jest duży zapas.'
    state: { v: 10, r: 50, nawierzchnia: sucha }
  - title: '72 km/h – cztery razy więcej'
    text: 'Szybkość wzrosła 2 razy, potrzebna siła – 4 razy: $9600\ \text{N}$. Górny słupek prawie dogonił dolny. Samochód jeszcze trzyma łuk, ale jedzie na granicy przyczepności.'
    focus: bilans
    state: { v: 20, r: 50, nawierzchnia: sucha }
  - title: Ta sama szybkość po deszczu
    text: 'Mokry asfalt daje najwyżej ok. $4700\ \text{N}$, a potrzeba $9600\ \text{N}$. Tarcie robi, co może, ale zagina tor za słabo: samochód jedzie po szerszym łuku i opuszcza swój pas. Nic go nie „wypycha” – po prostu **za mało skręca**.'
    state: { v: 20, r: 50, nawierzchnia: mokra }
  - title: 'Lód przy 36 km/h'
    text: 'Na lodzie tarcie nie przekracza ok. $1200\ \text{N}$ – mniej niż $2400\ \text{N}$ potrzebne nawet przy $10\ \text{m/s}$. Tor auta jest dwa razy mniej zakrzywiony niż zakręt i odchodzi od niego w stronę stycznej.'
    state: { v: 10, r: 50, nawierzchnia: lod }
  - title: 'Lód przy 72 km/h – prawie po stycznej'
    text: 'Im mniej tarcia w stosunku do potrzeb, tym bardziej tor się prostuje. Tutaj tarcie daje ledwie ósmą część potrzebnej siły i samochód jedzie niemal dokładnie po prostej **stycznej** do łuku (linia przerywana). Gdyby tarcia nie było wcale, jechałby dokładnie po niej.'
    state: { v: 20, r: 50, nawierzchnia: lod }
  - title: Bezpiecznie po lodzie
    text: 'Przy $5\ \text{m/s}$ ($18\ \text{km/h}$) potrzeba tylko $600\ \text{N}$ – połowę tego, co daje lód. Dwa razy wolniej niż w kroku z lodem przy 36 km/h, a potrzebna siła spadła czterokrotnie.'
    state: { v: 5, r: 50, nawierzchnia: lod }
  - title: Twoja kolej
    text: 'Wybierz mokry asfalt i promień 50 m. Znajdź suwakiem największą szybkość, przy której samochód jeszcze trzyma łuk. Potem zwiększ promień zakrętu do 75 m – o ile można przyspieszyć?'
    state: { v: 10, r: 50, nawierzchnia: mokra }
parts:
  - id: cialo
    name: Samochód
    text: 'Masa $1200\ \text{kg}$. Żeby jechał po łuku, coś musi go ciągnąć do środka zakrętu.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do toru. Gdyby siła zniknęła, samochód jechałby prosto w tę stronę.'
  - id: sila-dosrodkowa
    name: Tarcie – siła dośrodkowa
    text: 'Tarcie opon o nawierzchnię, skierowane do środka łuku. Długość strzałki jest proporcjonalna do wartości siły.'
  - id: tor
    name: Jezdnia
    text: 'Prosty dojazd i łuk o promieniu $r$.'
  - id: srodek
    name: Środek zakrętu
    text: 'Punkt, wokół którego zakręca droga.'
  - id: promien
    name: Promień zakrętu
    text: 'Im mniejszy, tym większa siła jest potrzebna przy tej samej szybkości.'
  - id: styczna
    name: Styczna
    text: 'Prosta, po której samochód pojechałby zupełnie bez tarcia.'
  - id: bilans
    name: Bilans sił
    text: 'Porównanie: siła potrzebna $\frac{m v^2}{r}$ i największe tarcie $\mu m g$. Gdy górny słupek jest dłuższy od dolnego, zaczyna się poślizg.'
```

### Przykład 1: Samochód wjeżdża w zakręt dwa razy szybciej

Samochód o masie $m = 1\,200\text{ kg}$ pokonuje poziomy zakręt o promieniu $r = 50\text{ m}$. Oblicz wartość siły tarcia (pełniącej rolę siły dośrodkowej) potrzebnej do utrzymania toru jazdy przy prędkości:
1. $v_1 = 10\text{ m/s}$ ($36\text{ km/h}$),
2. $v_2 = 20\text{ m/s}$ ($72\text{ km/h}$).

**Rozwiązanie:**
1. Dla $v_1 = 10\text{ m/s}$:
   $$
   F_{\text{d}1} = \frac{m \cdot v_1^2}{r} = \frac{1\,200\text{ kg} \cdot (10\text{ m/s})^2}{50\text{ m}} = \frac{1\,200 \cdot 100}{50}\text{ N} = 2\,400\text{ N}
   $$
2. Dla $v_2 = 20\text{ m/s}$:
   $$
   F_{\text{d}2} = \frac{m \cdot v_2^2}{r} = \frac{1\,200\text{ kg} \cdot (20\text{ m/s})^2}{50\text{ m}} = \frac{1\,200 \cdot 400}{50}\text{ N} = 9\,600\text{ N}
   $$

**Wnioski z życia:** Prędkość wzrosła $2\times$, a wymagana przyczepność podskoczyła aż $4\times$ (z $2\,400\text{ N}$ do $9\,600\text{ N}$)! Na idealnie suchym asfalcie opony takiego auta mogą wygenerować maksymalnie około $9\,500\text{–}10\,000\text{ N}$ tarcia – więc przy $72\text{ km/h}$ jedziesz na absolutnej granicy poślizgu. Po deszczu maksymalne tarcie spada do ok. $4\,700\text{ N}$ – za mało już przy $72\text{ km/h}$. A na lodzie wynosi tylko ok. $1\,200\text{ N}$: wówczas nawet przy $36\text{ km/h}$ (potrzeba $2\,400\text{ N}$) tarcie nie udźwignie etatu siły dośrodkowej i samochód wyjedzie z zakrętu w stronę stycznej!

### Przykład 2: Ciężarek wirujący na sznurku

Ciężarek o masie $m = 0{,}5\text{ kg}$ ślizga się bez tarcia po gładkim poziomym stole, przywiązany do sznurka o długości $r = 0{,}8\text{ m}$, i porusza się po okręgu ze stałą szybkością $v = 4\text{ m/s}$. Jaką siłą napięty jest sznurek?

**Rozwiązanie:**
Rolę siły dośrodkowej pełni tutaj siła napięcia sznurka:

$$
F_{\text{d}} = \frac{0{,}5\text{ kg} \cdot (4\text{ m/s})^2}{0{,}8\text{ m}} = \frac{0{,}5 \cdot 16}{0{,}8}\text{ N} = \frac{8}{0{,}8}\text{ N} = 10\text{ N}
$$

## A co z „siłą odśrodkową”? Powrót do układów nieinercjalnych

Możesz teraz zapytać zupełnie uczciwie: „Chwileczkę! Skoro siła działa tylko DO ŚRODKA, to dlaczego na szybkiej karuzeli albo na ostrym zakręcie wyraźnie czuję, że coś wciska mnie NA ZEWNĄTRZ?!”.

Odpowiedź znasz już z poprzedniej lekcji o układach nieinercjalnych! Zależy od tego, **skąd patrzysz**:

- **Z chodnika lub z drona nad zakrętem (układ inercjalny):** NIE istnieje żadna siła odśrodkowa! Twoje ciało z powodu bezwładności chce jechać prosto po stycznej. Skręcające drzwi samochodu (albo ścianka wirującego bębna) wjeżdżają na Twoją drogę i **pchają Cię do środka zakrętu** – to jest realna **siła dośrodkowa**!
- **Z wnętrza skręcającego auta lub z fotelika karuzeli (układ nieinercjalny!):** Sam układ obraca się i ma przyspieszenie dośrodkowe $\vec{a}_{\text{d}}$ skierowane **do środka**. W takim nieinercjalnym układzie pojawia się **pozorna siła bezwładności** $\vec{F}_{\text{b}} = -m\vec{a}_{\text{d}}$, skierowana przeciwnie – czyli **od środka na zewnątrz** – o wartości $F_{\text{od}} = \frac{mv^2}{r}$. Właśnie tę pozorną siłę bezwładności nazywamy **siłą odśrodkową** (*centrifugal force*)!

```callout
kind: zapamietaj
title: 'Złota zasada dwóch opisów: nigdy nie mieszaj układów!'
text: |
  Wybierz JEDEN układ odniesienia i trzymaj się go konsekwentnie:
  - W **układzie inercjalnym** (z zewnątrz) działa **tylko realna siła dośrodkowa** skierowana do środka okręgu – dlatego ciało zakrzywia tor.
  - W **obracającym się układzie nieinercjalnym** (ze środka pojazdu/karuzeli) obok realnej siły dośrodkowej wprowadzamy **pozorną siłę odśrodkową** na zewnątrz – obie mają równe wartości i przeciwne zwroty, dlatego pasażer spoczywa względem swojego fotela!
```

```callout
kind: ciekawostka
title: 'Jak wirówka w pralce suszy ubrania?'
text: 'Bęben pralki kręci się z prędkością ponad $1\,000$ obrotów na minutę. Ścianka bębna naciska na mokre ubrania do środka, pełniąc rolę **siły dośrodkowej** – zmusza tkaniny do krążenia po okręgu. Kiedy jednak kropla wody trafi na jeden z setek otworków w ściance, nagle **traci podparcie** – znika siła dośrodkowa! Zgodnie z I zasadą Newtona kropla nie ucieka „promieniowo”, lecz wylatuje przez otworek **po stycznej** prosto na zewnątrz bębna.'
```

## Sprawdź swoją wiedzę w praktyce

```reveal
title: 'Zadanie 1: Rzut młotem lekkoatletycznym'
prompt: 'Podczas treningu rzutu młotem zawodnik rozpędza młot o masie $m = 6\text{ kg}$ po poziomym okręgu o promieniu $r = 1{,}5\text{ m}$ do prędkości $v = 20\text{ m/s}$. Jaką siłą (w przybliżeniu) musi ciągnąć stalową linkę tuż przed wypuszczeniem młota? Do ciężaru jakiej masy na Ziemi można porównać tę siłę?'
hint: 'Rolę siły dośrodkowej pełni tu naciąg stalowej linki. Wstaw dane do $F_{\text{d}} = \frac{mv^2}{r}$, a potem podziel wynik przez $g \approx 9{,}8\text{ m/s}^2$.'
answer: 'Siła dośrodkowa (naciąg linki) wynosi $F_{\text{d}} = \frac{6\text{ kg} \cdot (20\text{ m/s})^2}{1{,}5\text{ m}} = \frac{6 \cdot 400}{1{,}5}\text{ N} = \frac{2\,400}{1{,}5}\text{ N} = 1\,600\text{ N}$. Odpowiada to ciężarowi przedmiotu o masie ponad $160\text{ kg}$ ($1\,600 / 9{,}8 \approx 163\text{ kg}$)! Dlatego zawodnik musi się mocno odchylać do tyłu, aby utrzymać równowagę.'
```

```reveal
title: 'Zadanie 2: Dwa różne zakręty motocykla'
prompt: 'Motocykl pokonuje płaski zakręt A o promieniu $r$ z prędkością $v$, a następnie wjeżdża w łagodniejszy zakręt B o dwa razy większym promieniu ($2r$), ale jedzie na nim dwa razy szybciej ($2v$). Jak zmieni się potrzebna siła dośrodkowa na zakręcie B w porównaniu z zakrętem A?'
hint: 'Zapisz wzór na $F_{\text{B}}$, podstawiając $2v$ w miejsce $v$ (pamiętaj o nawiasie przed podniesieniem do kwadratu!) oraz $2r$ w miejsce $r$.'
answer: 'Na zakręcie A potrzebna siła wynosi $F_{\text{A}} = \frac{mv^2}{r}$. Na zakręcie B podstawiamy $2v$ oraz $2r$: $F_{\text{B}} = \frac{m(2v)^2}{2r} = \frac{4mv^2}{2r} = 2 \cdot \frac{mv^2}{r} = 2 F_{\text{A}}$. Mimo dwukrotnie łagodniejszego zakrętu potrzebna siła dośrodkowa **wzrośnie dwukrotnie**, bo kwadrat prędkości „wygrywa” z większym promieniem!'
```

```match
title: 'Kto pełni rolę siły dośrodkowej?'
task: 'Dopasuj każde ciało poruszające się po okręgu do realnej siły pełniącej w tej sytuacji funkcję siły dośrodkowej.'
pairs:
  - { left: 'Samochód na płaskim, poziomym zakręcie', right: 'Siła tarcia statycznego opon o nawierzchnię' }
  - { left: 'Księżyc krążący po orbicie wokół Ziemi', right: 'Siła powszechnego ciążenia (grawitacja)' }
  - { left: 'Ciężarek na kręcącym się sznurku', right: 'Siła napięcia (sprężystości) sznurka' }
  - { left: 'Mokre ubrania w wirującym bębnie pralki', right: 'Siła nacisku (reakcji) ścianki bębna do środka' }
  - { left: 'Samolot wykonujący zakręt w powietrzu', right: 'Pozioma składowa siły nośnej przechylonych skrzydeł' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Kamień przywiązany do sznurka porusza się ruchem jednostajnym po okręgu na gładkim, poziomym lodzie. W pewnej chwili sznurek gwałtownie pęka. Jaki będzie dalszy tor ruchu kamienia (widziany z góry)?'
    options:
      - text: 'Kamień poleci po linii prostej stycznej do okręgu w punkcie, w którym pękł sznurek.'
        correct: true
      - text: 'Kamień poleci prosto na zewnątrz wzdłuż promienia okręgu (od środka).'
        feedback: 'To najczęstszy mit! Gdy znika sznurek, nie ma żadnej siły ciągnącej promieniowo na zewnątrz – kamień zachowuje aktualny wektor prędkości, który jest styczny do okręgu.'
      - text: 'Kamień nadal będzie krążył po coraz większej spirali.'
        feedback: 'Bez żadnej siły poziomej tor nie może być zakrzywiony – I zasada Newtona gwarantuje ruch po linii prostej.'
    explanation: 'W chwili pęknięcia linki siła dośrodkowa spada do zera, więc zgodnie z I zasadą Newtona kamień leci prosto ze stałą prędkością wzdłuż stycznej do okręgu.'
  - question: 'Samochód pokonuje płaski zakręt, ale kierowca zwiększa prędkość $3$-krotnie względem bezpiecznej prędkości początkowej (promień zakrętu i masa auta pozostają bez zmian). Jak zmieni się siła tarcia potrzebna do utrzymania się na pasie?'
    options:
      - text: 'Wzrośnie $9$-krotnie.'
        correct: true
      - text: 'Wzrośnie $3$-krotnie.'
        feedback: 'Pamiętaj, że we wzorze $F_{\text{d}} = \frac{mv^2}{r}$ prędkość występuje w **kwadracie** ($3^2 = 9$).'
      - text: 'Wzrośnie $6$-krotnie.'
        feedback: 'Podnosimy liczbę $3$ do drugiej potęgi ($3^2 = 9$), a nie mnożymy przez $2$.'
      - text: 'Zmaleje $3$-krotnie.'
        feedback: 'Prędkość stoi w liczniku, więc większa prędkość wymaga znacznie większej siły dośrodkowej.'
    explanation: 'Ponieważ $F_{\text{d}} \propto v^2$, trzykrotny wzrost prędkości wymaga $3^2 = 9$ razy większej siły dośrodkowej.'
  - question: 'Które zdanie najprecyzyjniej opisuje naturę siły dośrodkowej i siły odśrodkowej?'
    options:
      - text: 'Siła dośrodkowa to rola pełniona przez realną siłę skierowaną do środka toru, a siła odśrodkowa to pozorna siła bezwładności występująca wyłącznie w obracającym się układzie nieinercjalnym.'
        correct: true
      - text: 'Siła dośrodkowa i siła odśrodkowa zawsze tworzą parę akcji i reakcji z III zasady Newtona.'
        feedback: 'Siła odśrodkowa jest siłą pozorną (nie pochodzi od żadnego drugiego ciała), więc nie może tworzyć pary akcji i reakcji!'
      - text: 'Siła dośrodkowa to osobny, piąty rodzaj fundamentalnego oddziaływania w przyrodzie.'
        feedback: 'Siła dośrodkowa to tylko nazwa funkcji pełnionej przez znane siły, takie jak tarcie, naciąg czy grawitacja.'
    explanation: 'W układzie inercjalnym zakręt powoduje wyłącznie realna siła dośrodkowa; dopiero przesiadka do wirującego układu nieinercjalnego wymaga dodania pozornej siły odśrodkowej.'
  - question: 'Kula o masie $m = 2\text{ kg}$ porusza się po okręgu o promieniu $r = 3\text{ m}$ ze stałą szybkością $v = 6\text{ m/s}$. Ile wynosi wartość siły dośrodkowej działającej na kulę?'
    options:
      - text: '$24\text{ N}$'
        correct: true
      - text: '$4\text{ N}$'
        feedback: 'Prawdopodobnie nie podniesiono prędkości do kwadratu: $6^2 = 36$, a nie $6$!'
      - text: '$12\text{ N}$'
        feedback: 'Sprawdź podstawienie do wzoru $F_{\text{d}} = \frac{2 \cdot 6^2}{3} = \frac{2 \cdot 36}{3} = 24\text{ N}$.'
      - text: '$72\text{ N}$'
        feedback: '$72$ to sam licznik ($2 \cdot 36$) – trzeba go jeszcze podzielić przez promień $r = 3\text{ m}$.'
    explanation: 'Podstawiamy do wzoru: $F_{\text{d}} = \frac{m v^2}{r} = \frac{2\text{ kg} \cdot (6\text{ m/s})^2}{3\text{ m}} = \frac{2 \cdot 36}{3}\text{ N} = 24\text{ N}$.'
```

## Podsumowanie

- **Siła dośrodkowa** ($\vec{F}_{\text{d}}$, ang. *centripetal force*) to **funkcja (rola)** pełniona przez realną siłę (tarcie, napięcie sznurka, grawitację, siłę nośną lub nacisk ścianki), a nie osobny rodzaj oddziaływania w przyrodzie.
- Wartość siły dośrodkowej opisuje wzór $F_{\text{d}} = \frac{m v^2}{r}$ – jest skierowana zawsze ku środkowi okręgu, prostopadle do wektora prędkości $\vec{v}$.
- Gdy siła dośrodkowa nagle znika (pęknięcie linki, lód na zakręcie), ciało nie wylatuje promieniowo na zewnątrz, lecz leci **po linii prostej stycznej do okręgu** zgodnie z I zasadą Newtona.
- Ze względu na **kwadrat prędkości** ($v^2$) dwukrotnie szybsza jazda na zakręcie wymaga aż **$4$ razy większej** przyczepności opon.
- **Siła odśrodkowa** (*centrifugal force*) nie istnieje w układzie inercjalnym (z zewnątrz) – jest **pozorną siłą bezwładności** wprowadzaną wyłącznie w obracającym się układzie nieinercjalnym.
