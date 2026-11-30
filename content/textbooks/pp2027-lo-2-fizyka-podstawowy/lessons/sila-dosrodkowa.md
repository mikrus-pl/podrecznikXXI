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

A skoro ciało ma przyspieszenie $\vec{a}_{\text{d}}$, to zgodnie z II zasadą dynamiki Newtona ($\vec{F}_{\text{w}} = m \cdot \vec{a}$) musi działać na nie niezrównoważona siła skierowana dokładnie tak samo jak to przyspieszenie – **do środka okręgu**:

$$
F_{\text{d}} = m \cdot a_{\text{d}}
$$

Podstawiając $a_{\text{d}} = \frac{v^2}{r}$, dostajemy wzór na **siłę dośrodkową**:

$$
F_{\text{d}} = \frac{m \cdot v^2}{r}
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

```derivation
title: 'Przykład 1: Samochód wjeżdża w zakręt dwa razy szybciej'
intro: 'Samochód o masie $m = 1\,200\text{ kg}$ pokonuje poziomy zakręt o promieniu $r = 50\text{ m}$. Obliczmy wartość siły tarcia (pełniącej rolę siły dośrodkowej) przy prędkości $v_1 = 10\text{ m/s}$ ($36\text{ km/h}$) oraz po podwojeniu prędkości do $v_2 = 20\text{ m/s}$ ($72\text{ km/h}$).'
steps:
  - label: 'Krok 1 – Siła dośrodkowa dla $v_1 = 10\text{ m/s}$'
    eq: 'F_{\text{d}1} = \frac{m \cdot v_1^2}{r}'
    op: 'Podstawiamy $m = 1\,200\text{ kg}$, $v_1 = 10\text{ m/s}$ oraz $r = 50\text{ m}$'
    why: 'We wzorze na siłę dośrodkową $F_{\text{d}}$ (*centripetal force*, $\text{N}$) występują masa $m$ (*mass*), prędkość $v$ (*velocity*) podniesiona do kwadratu oraz promień zakrętu $r$ (*radius*).'
  - eq: 'F_{\text{d}1} = \frac{1\,200\text{ kg} \cdot (10\text{ m/s})^2}{50\text{ m}}'
    op: 'Obliczamy $10^2 = 100$ i upraszczamy jednostki do niutonów ($\text{N}$)'
    why: 'Kwadrat prędkości ma jednostkę $\text{m}^2/\text{s}^2$; po skróceniu jednego metra z mianownikiem zostaje $\text{kg}\cdot\text{m/s}^2 = \text{N}$.'
  - eq: 'F_{\text{d}1} = \frac{1\,200 \cdot 100}{50}\text{ N}'
    op: 'Skracamy $100 / 50 = 2$ i mnożymy przez $1\,200$'
    why: 'Otrzymujemy siłę tarcia potrzebną przy prędkości $36\text{ km/h}$.'
  - eq: 'F_{\text{d}1} = 2\,400\text{ N}'
    op: 'Powtarzamy rachunek dla podwojonej prędkości $v_2 = 20\text{ m/s}$'
    why: 'Ponieważ prędkość stoi w kwadracie ($v^2$), jej podwojenie zwiększy wymaganą siłę aż czterokrotnie.'
  - label: 'Krok 2 – Siła dośrodkowa dla $v_2 = 20\text{ m/s}$'
    eq: 'F_{\text{d}2} = \frac{1\,200\text{ kg} \cdot (20\text{ m/s})^2}{50\text{ m}}'
    op: 'Obliczamy $20^2 = 400$ i porządkujemy ułamek'
    why: 'Zamiast $100$ w liczniku pojawia się aż $400$.'
  - eq: 'F_{\text{d}2} = \frac{1\,200 \cdot 400}{50}\text{ N}'
    op: 'Dzielimy $400$ przez $50$ ($8$) i mnożymy przez $1\,200$'
    why: 'Wyznaczamy nową wymaganą siłę tarcia opon o asfalt.'
  - eq: 'F_{\text{d}2} = 9\,600\text{ N}'
result: 'Prędkość wzrosła $2\times$, a wymagana przyczepność podskoczyła aż **$4\times$** – z **$2\,400\text{ N}$** do **$9\,600\text{ N}$**!'
```

**Wnioski z życia:** Na idealnie suchym asfalcie opony takiego auta mogą wygenerować maksymalnie około $9\,500\text{–}10\,000\text{ N}$ tarcia – więc przy $72\text{ km/h}$ jedziesz na absolutnej granicy poślizgu. A gdy spadnie deszcz lub pojawi się lód, maksymalne tarcie spada nawet poniżej $1\,500\text{ N}$: wówczas nawet przy $36\text{ km/h}$ tarcie nie udźwignie etatu siły dośrodkowej i samochód wyleci z zakrętu po stycznej!

```derivation
title: 'Przykład 2: Ciężarek wirujący na sznurku'
intro: 'Ciężarek o masie $m = 0{,}5\text{ kg}$ ślizga się bez tarcia po gładkim poziomym stole, przywiązany do sznurka o długości $r = 0{,}8\text{ m}$, z szybkością $v = 4\text{ m/s}$. Obliczmy siłę napięcia sznurka.'
steps:
  - label: 'Krok 1 – Identyfikacja siły i wzór'
    text: 'Rolę siły dośrodkowej pełni tutaj siła napięcia sznurka:'
    eq: 'F_{\text{d}} = \frac{m \cdot v^2}{r}'
    op: 'Podstawiamy $m = 0{,}5\text{ kg}$, $v = 4\text{ m/s}$ oraz promień okręgu $r = 0{,}8\text{ m}$'
    why: 'Długość napiętego sznurka wyznacza dokładnie promień toru $r$ (*radius*), a wszystkie dane są już w jednostkach SI.'
  - label: 'Krok 2 – Podstawienie danych liczbowych'
    eq: 'F_{\text{d}} = \frac{0{,}5\text{ kg} \cdot (4\text{ m/s})^2}{0{,}8\text{ m}}'
    op: 'Podnosimy prędkość do kwadratu ($4^2 = 16$) i mnożymy w liczniku'
    why: 'Iloczyn $0{,}5 \cdot 16$ daje $8$, a jednostki upraszczają się do niutonów ($\text{N}$).'
  - eq: 'F_{\text{d}} = \frac{8}{0{,}8}\text{ N}'
    op: 'Dzielimy $8$ przez $0{,}8$'
    why: 'Dzielenie przez $0{,}8$ to to samo co dzielenie $80$ przez $8$.'
  - label: 'Krok 3 – Wartość siły napięcia'
    eq: 'F_{\text{d}} = 10\text{ N}'
result: 'Sznurek musi wytrzymać napięcie równe **$10\text{ N}$**.'
```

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
steps:
  - label: 'Krok 1 – Siła naciągu stalowej linki'
    text: 'Rolę siły dośrodkowej pełni tutaj naciąg linki:'
    eq: 'F_{\text{d}} = \frac{m \cdot v^2}{r}'
    op: 'Podstawiamy $m = 6\text{ kg}$, $v = 20\text{ m/s}$ oraz $r = 1{,}5\text{ m}$'
    why: 'Masa $m$ (*mass*), prędkość liniowa $v$ (*velocity*) i promień toru $r$ (*radius*) są podane w podstawowych jednostkach SI, więc wynik otrzymamy w niutonach ($\text{N}$).'
  - eq: 'F_{\text{d}} = \frac{6\text{ kg} \cdot (20\text{ m/s})^2}{1{,}5\text{ m}}'
    op: 'Podnosimy prędkość do kwadratu ($20^2 = 400$) i mnożymy w liczniku'
    why: 'Otrzymujemy $6 \cdot 400 = 2\,400$, a jednostki upraszczają się do $\text{kg}\cdot\text{m/s}^2 = \text{N}$.'
  - eq: 'F_{\text{d}} = \frac{2\,400}{1{,}5}\text{ N}'
    op: 'Dzielimy $2\,400$ przez $1{,}5$'
    why: 'Dzielenie przez $1{,}5 = \frac{3}{2}$ odpowiada pomnożeniu przez $\frac{2}{3}$, co daje $1\,600\text{ N}$.'
  - eq: 'F_{\text{d}} = 1\,600\text{ N}'
    op: 'Przeliczamy tę siłę na odpowiadającą jej masę na Ziemi ($m_{\text{odp}} = \frac{F_{\text{d}}}{g}$)'
    why: 'Ze wzoru na ciężar $F_g = m g$ wyznaczamy, jaka masa wywierałaby taki sam nacisk pod wpływem ziemskiej grawitacji ($g \approx 9{,}8\text{ m/s}^2$).'
  - label: 'Krok 2 – Porównanie z ciężarem na Ziemi'
    eq: 'm_{\text{odp}} = \frac{1\,600\text{ N}}{9{,}8\text{ m/s}^2}'
    op: 'Wykonujemy dzielenie'
    why: 'Jednostka $\frac{\text{N}}{\text{m/s}^2}$ daje kilogramy ($\text{kg}$).'
  - eq: 'm_{\text{odp}} \approx 163\text{ kg}'
result: 'Zawodnik musi ciągnąć linkę siłą aż **$1\,600\text{ N}$** – odpowiada to ciężarowi przedmiotu o masie ponad **$160\text{ kg}$** (ok. $163\text{ kg}$)! Dlatego miotacz musi mocno odchylać się do tyłu, aby utrzymać równowagę.'
```

```reveal
title: 'Zadanie 2: Dwa różne zakręty motocykla'
prompt: 'Motocykl pokonuje płaski zakręt A o promieniu $r$ z prędkością $v$, a następnie wjeżdża w łagodniejszy zakręt B o dwa razy większym promieniu ($2r$), ale jedzie na nim dwa razy szybciej ($2v$). Jak zmieni się potrzebna siła dośrodkowa na zakręcie B w porównaniu z zakrętem A?'
hint: 'Zapisz wzór na $F_{\text{B}}$, podstawiając $2v$ w miejsce $v$ (pamiętaj o nawiasie przed podniesieniem do kwadratu!) oraz $2r$ w miejsce $r$.'
steps:
  - label: 'Krok 1 – Siła dośrodkowa na zakręcie A'
    eq: 'F_{\text{A}} = \frac{m v^2}{r}'
    op: 'Zapisujemy siłę $F_{\text{B}}$ na zakręcie B, podstawiając $2v$ oraz $2r$'
    why: 'Masa motocykla $m$ (*mass*) pozostaje taka sama, natomiast prędkość $v$ (*velocity*) i promień zakrętu $r$ (*radius*) podwajają się.'
  - label: 'Krok 2 – Podstawienie parametrów zakrętu B'
    eq: 'F_{\text{B}} = \frac{m (2v)^2}{2r}'
    op: 'Podnosimy całe wyrażenie $2v$ w nawiasie do kwadratu'
    why: 'Kluczowy moment: podnosimy do kwadratu zarówno liczbę $2$, jak i symbol $v$, więc $(2v)^2 = 4 v^2$.'
  - eq: 'F_{\text{B}} = \frac{4 m v^2}{2r}'
    op: 'Skracamy ułamek $\frac{4}{2} = 2$ i wyodrębniamy czynnik $\frac{m v^2}{r}$'
    why: 'Pozwala to bezpośrednio porównać nową siłę $F_{\text{B}}$ ze starą siłą $F_{\text{A}}$.'
  - eq: 'F_{\text{B}} = 2 \cdot \frac{m v^2}{r}'
    op: 'Zastępujemy $\frac{m v^2}{r}$ przez $F_{\text{A}}$'
    why: 'Uzyskujemy dokładną krotność zmiany siły dośrodkowej.'
  - label: 'Krok 3 – Porównanie obu sił'
    eq: 'F_{\text{B}} = 2 F_{\text{A}}'
result: 'Mimo dwukrotnie łagodniejszego zakrętu potrzebna siła dośrodkowa **wzrośnie dwukrotnie** ($F_{\text{B}} = 2 F_{\text{A}}$), ponieważ kwadrat prędkości „wygrywa” z większym promieniem!'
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
        feedback: 'Sprawdź kwadrat prędkości i dzielenie: $6^2$ wynosi $36$, więc po pomnożeniu przez $2\text{ kg}$ i podzieleniu przez $3\text{ m}$ otrzymamy $24\text{ N}$.'
      - text: '$72\text{ N}$'
        feedback: '$72$ to sam licznik ($2 \cdot 36$) – trzeba go jeszcze podzielić przez promień $r = 3\text{ m}$.'
    explanation: |
      Podstawiamy dane do wzoru na siłę dośrodkową:

      $$
      F_{\text{d}} = \frac{m v^2}{r}
      $$

      $$
      F_{\text{d}} = \frac{2\text{ kg} \cdot (6\text{ m/s})^2}{3\text{ m}}
      $$

      Po podniesieniu prędkości do kwadratu ($6^2 = 36$) otrzymujemy:

      $$
      F_{\text{d}} = \frac{2 \cdot 36}{3}\text{ N} = 24\text{ N}
      $$
```

## Podsumowanie

- **Siła dośrodkowa** ($\vec{F}_{\text{d}}$, ang. *centripetal force*) to **funkcja (rola)** pełniona przez realną siłę (tarcie, napięcie sznurka, grawitację, siłę nośną lub nacisk ścianki), a nie osobny rodzaj oddziaływania w przyrodzie.
- Wartość siły dośrodkowej opisuje wzór $F_{\text{d}} = \frac{m v^2}{r}$ – jest skierowana zawsze ku środkowi okręgu, prostopadle do wektora prędkości $\vec{v}$.
- Gdy siła dośrodkowa nagle znika (pęknięcie linki, lód na zakręcie), ciało nie wylatuje promieniowo na zewnątrz, lecz leci **po linii prostej stycznej do okręgu** zgodnie z I zasadą Newtona.
- Ze względu na **kwadrat prędkości** ($v^2$) dwukrotnie szybsza jazda na zakręcie wymaga aż **$4$ razy większej** przyczepności opon.
- **Siła odśrodkowa** (*centrifugal force*) nie istnieje w układzie inercjalnym (z zewnątrz) – jest **pozorną siłą bezwładności** wprowadzaną wyłącznie w obracającym się układzie nieinercjalnym.
