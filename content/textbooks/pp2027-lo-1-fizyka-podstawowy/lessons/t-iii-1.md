---
title: "Energia wewnętrzna, ciepło i skale temperatur"
requirements: ["III.1", "III.2"]
minutes: 45
status: szkic
goals:
  - 'precyzyjnie odróżnisz temperaturę, energię wewnętrzną oraz ciepło,'
  - 'przeliczysz temperaturę między skalą Celsjusza a skalą Kelvina i wyjaśnisz pojęcie zera bezwzględnego,'
  - 'porównasz trzy mechanizmy przekazywania ciepła: przewodnictwo, konwekcję i promieniowanie,'
  - 'wyjaśnisz codzienne zjawiska cieplne, w tym odczucie zimnych płytek w łazience, bryzę morską i działanie termosu.'
keywords: [energia wewnętrzna, temperatura, ciepło, skala Kelvina, zero bezwzględne, przewodnictwo cieplne, konwekcja, promieniowanie cieplne, termos]
---

## Dwie codzienne zagadki, które rozwiązuje fizyka cieplna

Zanim sięgniemy po wzory, przyjrzyj się dwóm prostym pytaniom:

1. Wychodzisz rano boso do łazienki. Jedną stopą stajesz na ceramicznych płytkach, a drugą na miękkim dywaniku. Płytki wydają się lodowate, a dywanik przyjemnie ciepły – mimo że oba leżą w tym samym pokoju przez całą noc i termometr pokazuje dla obu dokładnie $21\ ^\circ\text{C}$. Jak to możliwe?
2. Co zawiera więcej energii cieplnej: kubek parującego wrzątku o temperaturze $100\ ^\circ\text{C}$ czy całe jezioro jesienią o temperaturze zaledwie $10\ ^\circ\text{C}$?

Aby bez wahania odpowiedzieć na oba pytania, wystarczy raz na zawsze oddzielić od siebie trzy pojęcia, które w języku codziennym niemal wszyscy wrzucają do jednego worka: **temperaturę**, **energię wewnętrzną** oraz **ciepło**.

## Temperatura, energia wewnętrzna i ciepło – koniec z myleniem!

Wszystko wokół nas zbudowane jest z niewyobrażalnie dużej liczby atomów i cząsteczek, które bez przerwy drgają, zderzają się i poruszają chaotycznie. To ten mikroskopowy świat tłumaczy wszystkie zjawiska cieplne.

```scene
model: fizyka/temperatura-i-energia-wewnetrzna
title: Kubek wrzątku i jezioro
caption: 'Kropki to cząsteczki wody, ogonek pokazuje drogę z ostatniej chwili (im dłuższy, tym szybciej). Narysowano ich tylko kilkadziesiąt, a ruch jest bardzo spowolniony. Jezioro w modelu – ok. 1 mld kg wody (1 mln m³). Energię wewnętrzną liczymy w uproszczeniu jako energię ruchu wszystkich cząsteczek.'
height: 470
start: steps
params: { tryb: kubek-jezioro, tKubek: 100, tJezioro: 10, pokaz: 2, odtwarzaj: false }
controls:
  - { id: tKubek, label: Temperatura w kubku, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "°C" }
  - { id: tJezioro, label: Temperatura jeziora, type: slider, min: 0, max: 100, step: 1, value: 10, unit: "°C" }
  - { id: odtwarzaj, label: Ruch cząsteczek bez przerwy, type: toggle, value: false }
steps:
  - title: Dwa naczynia z wodą
    text: 'Po lewej kubek wrzątku ($100\ ^\circ\text{C}$), po prawej jezioro jesienią ($10\ ^\circ\text{C}$). Kropki to cząsteczki wody – bez przerwy pędzą i zderzają się. Ogonek pokazuje, jak szybko lecą.'
    state: { tKubek: 100, tJezioro: 10, pokaz: 1 }
  - title: Temperatura – średnia jednej cząsteczki
    text: 'W kubku cząsteczki poruszają się średnio szybciej, więc ich średnia **energia kinetyczna** jest większa. To właśnie mierzy **temperatura**. Nie ma znaczenia, ile jest wody.'
    state: { tKubek: 100, tJezioro: 10, pokaz: 1 }
  - title: Tylko trochę szybciej
    text: 'Paski średniej $E_k$ mają się jak $373 : 283$, czyli $1{,}32 : 1$ (to temperatury w kelwinach – poznasz je niżej). Szybkość cząsteczek różni się jeszcze mniej, o ok. $15\%$, bo $E_k$ rośnie z kwadratem szybkości.'
    state: { tKubek: 100, tJezioro: 10, pokaz: 1 }
  - title: Energia wewnętrzna – suma wszystkich
    text: 'Teraz dodajemy energie **wszystkich** cząsteczek. W kubku jest ich ok. $8 \cdot 10^{24}$, w jeziorze ok. $4$ miliardy razy więcej. Choć każda jest wolniejsza, jezioro ma ok. $3$ miliardy razy większą **energię wewnętrzną**.'
    state: { tKubek: 100, tJezioro: 10, pokaz: 2 }
  - title: Ta sama temperatura
    text: 'Ostudźmy kubek do $10\ ^\circ\text{C}$. Średnie energie cząsteczek są równe – temperatury też. Energia wewnętrzna jeziora wciąż jest miliardy razy większa, bo zależy od liczby cząsteczek.'
    state: { tKubek: 10, tJezioro: 10, pokaz: 2 }
  - title: Twoja kolej
    text: 'Ustaw suwakami dowolne temperatury. Czy da się tak dobrać temperatury, żeby to kubek miał większą energię wewnętrzną niż jezioro? A wyższą temperaturę?'
    state: { tKubek: 60, tJezioro: 20, pokaz: 2 }
parts:
  - id: kubek
    name: Kubek wrzątku
    text: '$250\ \text{g}$ wody, czyli ok. $8 \cdot 10^{24}$ cząsteczek. Wysoka temperatura, mało cząsteczek.'
  - id: jezioro
    name: Jezioro
    text: 'Ok. miliard kilogramów wody – cząsteczek jest ok. $4$ miliardy razy więcej niż w kubku. Niska temperatura, ogromnie dużo cząsteczek.'
  - id: srednia-ek
    name: Średnia energia jednej cząsteczki
    text: 'Proporcjonalna do temperatury w kelwinach. To ją mierzy termometr – niezależnie od tego, czy wody jest łyżka, czy ocean.'
  - id: energia-wewnetrzna
    name: Energia wewnętrzna
    text: 'Suma energii wszystkich cząsteczek. Zależy od temperatury, ale też od liczby cząsteczek (masy) – dlatego jezioro wygrywa z kubkiem.'
```

- **Temperatura ($T$ lub $t$)** jest miarą **średniej energii kinetycznej** chaotycznego ruchu pojedynczej cząsteczki. Nie zależy od wielkości ani masy ciała! W kubku wrzątku każda cząsteczka wody pędzi średnio szybciej niż w chłodnym jeziorze, więc kubek ma wyższą temperaturę.
- **Energia wewnętrzna ($U$ lub $E_w$)** to **łączna** energia kinetyczna (ruchu chaotycznego) oraz potencjalna (wzajemnych oddziaływań) **wszystkich** cząsteczek w całym ciele. Zależy więc od temperatury, ale również od **masy (liczby cząsteczek)** i stanu skupienia. Choć w chłodnym jeziorze pojedyncza cząsteczka ma mniejszą średnią energię niż w kubku wrzątku, cząsteczek w jeziorze są miliardy razy więcej – dlatego **jezioro o $10\ ^\circ\text{C}$ ma nieporównywalnie większą energię wewnętrzną niż kubek wrzątku!**
- **Ciepło ($Q$)** **nie jest rzeczą „siedzącą w ciele”**. W fizyce nie mówimy poprawnie, że „w tym ciele jest dużo ciepła”. **Ciepło to wyłącznie ilość energii przekazywanej** z ciała o wyższej temperaturze do ciała o niższej temperaturze w wyniku różnicy temperatur. Gdy temperatury się wyrównają (osiągniemy **równowagę termiczną**), przepływ ciepła ustaje!

| Pojęcie | Co dokładnie oznacza? | Analogia finansowa | Jednostka SI |
| --- | --- | --- | --- |
| **Temperatura** | Średnia energia ruchu pojedynczej cząsteczki | Średni majątek jednej osoby w mieście | kelwin ($\text{K}$), potocznie stopień Celsjusza ($^\circ\text{C}$) |
| **Energia wewnętrzna** | Łączna energia kinetyczna i potencjalna wszystkich cząsteczek ciała | Łączny majątek wszystkich mieszkańców miasta | dżul ($\text{J}$) |
| **Ciepło** | Energia **przekazywana** między ciałami z powodu różnicy temperatur | Przelew pieniędzy z bogatszego konta na uboższe | dżul ($\text{J}$) |

```callout
kind: uwaga
title: Energię wewnętrzną można zwiększyć też bez grzania!
text: 'Dwa sposoby na wzrost energii wewnętrznej ciała to **dostarczenie ciepła** (np. postawienie garnka na palniku) oraz **wykonanie pracy mechanicznej**. Gdy na mrozie mocno pocierasz dłoń o dłoń albo pompujesz oponę roweru pompką ręczną, nie używasz grzejnika, a jednak dłonie i pompka stają się wyraźnie ciepłe – praca mechaniczna zwiększyła chaotyczny ruch cząsteczek!'
```

## Skala Celsjusza i skala Kelvina – gdzie jest dno zimna?

W życiu codziennym korzystamy ze **skali Celsjusza** ($^\circ\text{C}$), opartej na dwóch wygodnych punktach odniesienia dla wody pod normalnym ciśnieniem atmosferycznym: $0\ ^\circ\text{C}$ to temperatura topnienia lodu, a $100\ ^\circ\text{C}$ to temperatura wrzenia wody. Jej wadą w fizyce jest to, że zero wybrano umownie – istnieją przecież temperatury ujemne (jak $-20\ ^\circ\text{C}$ zimą).

A jak zimno może być maksymalnie? Skoro temperatura mierzy intensywność chaotycznego ruchu cząsteczek, to istnieje absolutna dolna granica: stan, w którym nie da się już bardziej spowolnić ruchu cieplnego i odebrać cząsteczkom ani odrobiny energii cieplnej. Tę granicę nazywamy **zerem bezwzględnym** i wynosi ono dokładnie **$-273{,}15\ ^\circ\text{C}$**. Na niej opiera się **skala bezwzględna (skala Kelvina)**, która jest podstawową jednostką temperatury w układzie SI.

```scene
model: fizyka/temperatura-i-energia-wewnetrzna
title: Dwie skale obok siebie
caption: 'Lewa oś – stopnie Celsjusza, prawa – kelwiny. Znacznik wskazuje na obu osiach tę samą temperaturę.'
height: 470
start: steps
params: { tryb: skale, t: 20, roznica: false }
controls:
  - { id: t, label: Temperatura, type: slider, min: -280, max: 120, step: 1, value: 20, unit: "°C" }
  - { id: roznica, label: Herbata stygnie z 80 °C do 30 °C, type: toggle, value: false }
steps:
  - title: Skala Celsjusza
    text: 'Lewa oś: $0\ ^\circ\text{C}$ – lód topnieje, $100\ ^\circ\text{C}$ – woda wrze. Te dwa punkty wybrano umownie, więc zdarzają się temperatury ujemne.'
    state: { t: 0, roznica: false }
  - title: W dół, do samego dna
    text: 'Przesuwamy znacznik w dół. Zatrzymuje się na $-273{,}15\ ^\circ\text{C}$: tu chaotycznego ruchu cząsteczek nie da się już bardziej spowolnić. To **zero bezwzględne** – niżej się nie da.'
    state: { t: -280, roznica: false }
  - title: Skala Kelvina zaczyna się od dna
    text: 'Prawa oś zaczyna się właśnie od zera bezwzględnego: $0\ \text{K}$. Topnienie lodu wypada na $273{,}15\ \text{K}$, wrzenie wody na $373{,}15\ \text{K}$.'
    state: { t: 0, roznica: false }
  - title: Przeliczanie
    text: 'Osie są spięte: przesunięte o $273{,}15$, ale z działkami tej samej szerokości. $20\ ^\circ\text{C} = 20 + 273{,}15 = 293{,}15\ \text{K}$.'
    state: { t: 20, roznica: false }
  - title: Różnica temperatur
    text: 'Herbata stygnie z $80\ ^\circ\text{C}$ do $30\ ^\circ\text{C}$. Na obu osiach to ten sam odcinek: $\Delta t = 50\ ^\circ\text{C}$ i $\Delta T = 50\ \text{K}$.'
    state: { t: 30, roznica: true }
  - title: Twoja kolej
    text: Przesuń znacznik aż na sam dół suwaka. Czy w skali Kelvina zdarzają się liczby ujemne?
    state: { t: 20, roznica: false }
parts:
  - id: os-celsjusza
    name: Skala Celsjusza
    text: 'Punkty odniesienia: topnienie lodu ($0\ ^\circ\text{C}$) i wrzenie wody ($100\ ^\circ\text{C}$) pod normalnym ciśnieniem.'
  - id: os-kelvina
    name: Skala Kelvina
    text: 'Zaczyna się od zera bezwzględnego. Jednostka SI temperatury, piszemy $\text{K}$ bez kółka stopnia.'
  - id: zero-bezwzgledne
    name: Zero bezwzględne
    text: '$0\ \text{K} = -273{,}15\ ^\circ\text{C}$ – najniższa możliwa temperatura.'
  - id: znacznik
    name: Znacznik temperatury
    text: 'Pokazuje tę samą temperaturę na obu osiach: $T = t + 273{,}15$.'
```

```callout
kind: definicja
title: Przeliczanie skali Celsjusza i Kelvina
text: |
  Temperaturę w kelwinach ($T$) obliczamy ze wzoru:

  $$
  T[\text{K}] = t[^\circ\text{C}] + 273{,}15
  $$

  Przeliczenie w drugą stronę (z kelwinów na stopnie Celsjusza):

  $$
  t[^\circ\text{C}] = T[\text{K}] - 273{,}15
  $$

  W szybkich rachunkach szkolnych często używamy zaokrąglenia $273$, np. $20\ ^\circ\text{C} \approx 293\ \text{K}$, a $100\ ^\circ\text{C} \approx 373\ \text{K}$. Uwaga na zapis: przy kelwinach **nie stawiamy kółka stopnia** – piszemy po prostu $300\ \text{K}$, a nie $300\ ^\circ\text{K}$!
```

Zwróć uwagę na bardzo praktyczną własność obu skal: jeden kelwin ma dokładnie taką samą „szerokość” jak jeden stopień Celsjusza. Dlatego **przyrost (różnica) temperatury ma tę samą wartość liczbową w obu skalach**:

$$
\Delta T = \Delta t
$$

Jeśli herbata ostygła z $80\ ^\circ\text{C}$ ($353{,}15\ \text{K}$) do $30\ ^\circ\text{C}$ ($303{,}15\ \text{K}$), to jej temperatura spadła zarówno o $50\ ^\circ\text{C}$, jak i o $50\ \text{K}$! Wzór $Q = m \cdot c \cdot \Delta T$ daje więc identyczny wynik, niezależnie od tego, w której z tych dwóch skal policzysz różnicę temperatur.

## Trzy drogi przekazywania ciepła (i tajemnica płytek w łazience)

Gdy dwa ciała mają różne temperatury, energia przepływa zawsze z cieplejszego do chłodniejszego na jeden z trzech sposobów (albo na wszystkie trzy jednocześnie!).

```steps
title: Trzy mechanizmy przepływu ciepła
steps:
  - icon: 🥄
    title: Przewodnictwo cieplne
    text: 'Energia wędruje od cząsteczki do sąsiedniej cząsteczki przez drgania i zderzenia (a w metalach dodatkowo przenoszą ją swobodne elektrony!), bez przemieszczania samej substancji. Dlatego metalowa łyżeczka zostawiona w gorącej herbacie błyskawicznie parzy palce, a drewniana pozostaje chłodna. Metale to świetni **przewodnicy cieplni**, zaś powietrze, drewno, wełna i styropian to **izolatory**.'
  - icon: 🌬️
    title: Konwekcja
    text: 'Zachodzi wyłącznie w **cieczach i gazach** (nie występuje w ciałach stałych ani w próżni). Ogrzana porcja płynu rozszerza się, staje się mniej gęsta i unosi się w górę, a na jej miejsce opada chłodniejszy, gęstszy płyn. Powstają **prądy konwekcyjne**: dlatego grzałka w czajniku leży na samym dnie, kaloryfer montuje się nisko pod oknem, a nad morzem w dzień wieje chłodna **bryza morska** znad wody w stronę nagrzanej plaży.'
  - icon: ☀️
    title: Promieniowanie cieplne
    text: 'Każde ciało o temperaturze powyżej zera bezwzględnego emituje fale elektromagnetyczne (w temperaturach pokojowych głównie niewidoczną dla oka **podczerwień**). Promieniowanie jako **jedyny mechanizm działa w próżni** – właśnie w ten sposób dociera do nas energia ze Słońca i tak czujemy ciepło ogniska na twarzy nawet wtedy, gdy wiatr wieje w bok.'
done: Rozumiem wszystkie trzy drogi przekazywania ciepła
```

Teraz możemy od razu rozwiązać zagadkę z początku lekcji! **Dlaczego płytki w łazience wydają się zimniejsze niż dywanik, choć mają tę samą temperaturę $21\ ^\circ\text{C}$?**

```scene
model: fizyka/temperatura-i-energia-wewnetrzna
title: Stopa na płytce i na dywaniku
caption: 'Obie podłogi mają $21\ ^\circ\text{C}$. Pomarańczowe kropki to porcje ciepła uciekające ze stopy. Liczby policzono z typowych własności skóry, płytki ceramicznej i dywanu wełnianego; w pierwszej chwili po dotknięciu.'
height: 470
start: steps
params: { tryb: plytka-dywanik, tPodloga: 21, stopa: true, odtwarzaj: false }
controls:
  - { id: tPodloga, label: Temperatura podłogi, type: slider, min: 0, max: 34, step: 1, value: 21, unit: "°C" }
  - { id: stopa, label: Stopa na podłodze, type: toggle, value: true }
  - { id: odtwarzaj, label: Ruch bez przerwy, type: toggle, value: false }
steps:
  - title: Ta sama temperatura
    text: Płytka i dywanik leżały w łazience całą noc. Termometr pokazuje dla obu dokładnie tyle samo – $21\ ^\circ\text{C}$.
    state: { tPodloga: 21, stopa: false }
  - title: Stawiamy stopę
    text: 'Skóra stopy ma ok. $34\ ^\circ\text{C}$, jest cieplejsza od obu podłóg. Ciepło płynie więc ze stopy do podłogi – w obu przypadkach.'
    state: { tPodloga: 21, stopa: true }
  - title: Płytka – dobry przewodnik
    text: 'Płytka szybko odprowadza ciepło w głąb (kropki wnikają głęboko). Skóra tuż przy płytce ochładza się do ok. $26\ ^\circ\text{C}$.'
    state: { tPodloga: 21, stopa: true }
  - title: Dywanik – powietrze izoluje
    text: 'Między włóknami dywanika jest nieruchome powietrze, słaby przewodnik ciepła. Ciepło ucieka ok. $6$ razy wolniej, a skóra ma przy nim ok. $33\ ^\circ\text{C}$ – prawie tyle co zwykle.'
    state: { tPodloga: 21, stopa: true }
  - title: Skóra to nie termometr
    text: 'Receptory w skórze czują, **jak szybko ucieka ciepło** i jak bardzo stygnie skóra, a nie temperaturę podłogi. Dlatego płytka wydaje się zimna, a dywanik ciepły.'
    state: { tPodloga: 21, stopa: true }
  - title: Twoja kolej
    text: Jaką temperaturę musiałaby mieć podłoga, żeby ciepło w ogóle nie uciekało ze stopy – ani do płytki, ani do dywanika? Sprawdź suwakiem.
    state: { tPodloga: 15, stopa: true }
parts:
  - id: stopa
    name: Stopa
    text: 'Skóra ma ok. $34\ ^\circ\text{C}$. Jest cieplejsza od podłogi, więc to ona oddaje ciepło.'
  - id: plytka
    name: Płytka ceramiczna
    text: 'Dobry przewodnik ciepła: energia szybko przechodzi od cząsteczki do cząsteczki i ucieka w głąb płytki.'
  - id: dywanik
    name: Dywanik
    text: 'Włókna i uwięzione między nimi nieruchome powietrze – izolator. Ciepło wnika w niego powoli i płytko.'
  - id: strumien
    name: Strumień ciepła
    text: 'Grubość strzałki i liczba kropek pokazują, ile ciepła ucieka ze stopy w każdej sekundzie.'
  - id: styk
    name: Skóra przy podłodze
    text: 'Temperatura skóry tuż przy styku i tempo ucieczki ciepła. To te dwie rzeczy czujemy, stając boso na podłodze.'
```

Ludzka skóra ma temperaturę około $34\ ^\circ\text{C}$ – jest więc cieplejsza zarówno od płytek, jak i od dywanika. Płytki ceramiczne są dobrym przewodnikiem ciepła, więc natychmiast i w szybkim tempie **odbierają energię ze stopy**. Dywanik natomiast zawiera między włóknami mnóstwo nieruchomego powietrza, czyli świetnego izolatora, więc odbiera ciepło bardzo powoli. Nasze receptory termiczne w skórze nie działają jak dokładny termometr – one wyczuwają przede wszystkim **szybkość ucieczki ciepła ze skóry**!

```callout
kind: ciekawostka
title: Termos – inżynierskie arcydzieło blokujące wszystkie trzy drogi!
text: |
  Dobry termos utrzymuje gorącą kawę (albo lodowatą lemoniadę!) przez wiele godzin, bo sprytnie blokuje każdy z trzech sposobów przepływu ciepła:

  - **próżnia między podwójnymi ściankami** – zatrzymuje przewodnictwo oraz konwekcję (brak cząsteczek, brak nośnika!),
  - **lustrzana, posrebrzana powierzchnia wewnętrzna** – odbija promieniowanie cieplne z powrotem do środka (lub na zewnątrz),
  - **szczelny korek z izolującego tworzywa** – minimalizuje przewodnictwo przez szyjkę oraz ucieczkę energii z parą wodną.
```

## Ćwiczenia i zadania

```match
title: Połącz zjawisko z dominującym sposobem przekazywania energii
pairs:
  - { left: 'Ciepło docierające ze Słońca na Ziemię przez kosmiczną próżnię', right: 'Promieniowanie cieplne' }
  - { left: 'Nagrzewanie się rączki metalowej łyżki zanurzonej w gorącej zupie', right: 'Przewodnictwo cieplne' }
  - { left: 'Unoszenie się ciepłego powietrza znad grzejnika pod sufit pokoju', right: 'Konwekcja' }
  - { left: 'Rozgrzanie się pompki rowerowej podczas szybkiego pompowania koła', right: 'Wzrost energii wewnętrznej przez wykonanie pracy' }
  - { left: 'Bryza morska wiejąca w słoneczne popołudnie znad morza na gorącą plażę', right: 'Konwekcja (różnica nagrzania lądu i wody)' }
```

```reveal
title: 'Zadanie 1: Skala Kelvina i różnica temperatur'
prompt: 'Powietrze w klasie ogrzało się rano od $18\ ^\circ\text{C}$ do $23\ ^\circ\text{C}$. a) Zapisz obie temperatury w skali Kelvina (z dokładnością do $0{,}01\ \text{K}$). b) Oblicz przyrost temperatury w stopniach Celsjusza i w kelwinach. c) Ile stopni Celsjusza odpowiada temperaturze ciekłego azotu wynoszącej $77\ \text{K}$?'
hint: 'Dodaj $273{,}15$, aby przejść z $^\circ\text{C}$ na $\text{K}$, i odejmij $273{,}15$, aby wrócić na $^\circ\text{C}$.'
intro: 'Dane: $t_1 = 18\ ^\circ\text{C}$, $t_2 = 23\ ^\circ\text{C}$, temperatura ciekłego azotu $T = 77\ \text{K}$. Szukane: a) $T_1$ i $T_2$ w kelwinach, b) przyrost temperatury w obu skalach, c) temperatura azotu w stopniach Celsjusza.'
idea: 'Skala Kelvina zaczyna się od zera bezwzględnego, które leży $273{,}15$ stopnia poniżej $0\ ^\circ\text{C}$, a jej działka jest tak samo szeroka jak stopień Celsjusza. Obie skale są więc tylko przesunięte o $273{,}15$: przy przejściu na kelwiny tę liczbę dodajemy, przy powrocie – odejmujemy.'
parts:
  - label: 'a) temperatury w kelwinach'
    task: 'T = t + 273{,}15'
    steps:
      - eq: 'T_1 = 18 + 273{,}15 = 291{,}15\ \text{K}'
        op: 'Tak samo temperatura końcowa'
        why: 'Od zera bezwzględnego do $0\ ^\circ\text{C}$ jest $273{,}15$ działek, a dalej do $18\ ^\circ\text{C}$ – jeszcze $18$. Przy kelwinach nie piszemy symbolu stopnia.'
      - eq: 'T_2 = 23 + 273{,}15 = 296{,}15\ \text{K}'
    final: 'T_1 = 291{,}15\ \text{K}, \qquad T_2 = 296{,}15\ \text{K}'
  - label: 'b) przyrost temperatury'
    task: '\Delta t = t_2 - t_1'
    steps:
      - eq: '\Delta t = 23\ ^\circ\text{C} - 18\ ^\circ\text{C} = 5\ ^\circ\text{C}'
        op: 'Ten sam przyrost liczymy w kelwinach'
        why: 'Kelwin to działka tej samej szerokości co stopień Celsjusza – skale różnią się tylko położeniem zera. Przy odejmowaniu przesunięcie $273{,}15$ się znosi, więc różnica musi wyjść taka sama.'
      - eq: '\Delta T = 296{,}15\ \text{K} - 291{,}15\ \text{K} = 5\ \text{K}'
    final: '\Delta t = 5\ ^\circ\text{C}, \qquad \Delta T = 5\ \text{K}'
  - label: 'c) ciekły azot w stopniach Celsjusza'
    task: 't = T - 273{,}15'
    steps:
      - eq: 't = 77 - 273{,}15'
        op: 'Odejmujemy'
        why: 'Od mniejszej liczby odejmujemy większą, więc wynik jest ujemny: $273{,}15 - 77 = 196{,}15$ i znak minus. Sens: $77\ \text{K}$ to zaledwie $77$ działek nad zerem bezwzględnym – daleko poniżej $0\ ^\circ\text{C}$.'
    final: 't = -196{,}15\ ^\circ\text{C}'
result: 'a) $T_1 = 291{,}15\ \text{K}$ oraz $T_2 = 296{,}15\ \text{K}$. b) Przyrost wynosi $5\ ^\circ\text{C}$, czyli $5\ \text{K}$. c) Ciekły azot ma temperaturę $-196{,}15\ ^\circ\text{C}$ – prawie dwieście stopni poniżej zera!'
```

```reveal
title: 'Zadanie 2: Zimna puchowa kurtka na wieszaku'
prompt: 'Często mówimy potocznie, że „gruba kurtka puchowa grzeje”. Z punktu widzenia fizyki sama kurtka wisząca w szafie ma temperaturę pokojową i w ogóle nie wytwarza ciepła. Jak więc utrzymuje nasze ciało w cieple podczas mrozu $-15\ ^\circ\text{C}$?'
hint: 'Pomyśl o tym, co jest głównym źródłem ciepła i jaką rolę pełni powietrze uwięzione między piórkami puchu.'
answer: 'Źródłem ciepła jest **nasz organizm**, który w komórkach uwalnia energię chemiczną z pożywienia. Kurtka puchowa niczego nie „grzeje” – działa jako znakomity **izolator cieplny**. Puch więzi tysiące drobnych kieszonek **nieruchomego powietrza**, które bardzo słabo przewodzi ciepło i nie może swobodnie krążyć (brak konwekcji). Dzięki temu kurtka drastycznie spowalnia ucieczkę energii z naszego ciała na mróz.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Porównaj kubek gorącej wody ($200\ \text{g}$, temperatura $90\ ^\circ\text{C}$) z pełną wanną letniej wody ($150\ \text{kg}$, temperatura $30\ ^\circ\text{C}$). Które zdanie jest prawdziwe?'
    options:
      - text: 'Kubek ma wyższą temperaturę, ale wanna ma znacznie większą energię wewnętrzną.'
        correct: true
      - text: 'Kubek ma zarówno wyższą temperaturę, jak i większą energię wewnętrzną.'
        feedback: 'Temperatura zależy od średniej energii jednej cząsteczki, a energia wewnętrzna to suma energii wszystkich cząsteczek – w wannie jest ich 750 razy więcej!'
      - text: 'Wanna ma wyższą temperaturę, bo jest w niej więcej wody.'
        feedback: 'Temperatura nie zależy od objętości ani masy ($90\ ^\circ\text{C} > 30\ ^\circ\text{C}$).'
      - text: 'Oba naczynia mają taką samą energię wewnętrzną, bo w obu znajduje się woda.'
        feedback: 'Masa wody w wannie jest ogromna w porównaniu z kubkiem, więc jej całkowita energia wewnętrzna jest wielokrotnie większa.'
  - question: 'Które stwierdzenie poprawnie definiuje ciepło $Q$ w fizyce?'
    options:
      - text: 'To ilość energii przekazywanej między ciałami na skutek różnicy ich temperatur.'
        correct: true
      - text: 'To inna nazwa temperatury ciała wyrażona w dżulach.'
        feedback: 'Temperatura (w kelwinach) i ciepło (w dżulach) to zupełnie różne wielkości fizyczne.'
      - text: 'To niewidzialny płyn zawarty wewnątrz każdego gorącego przedmiotu.'
        feedback: 'To dawna, obalona w XIX wieku hipoteza „cieplika”; ciepło to wyłącznie przekaz energii.'
      - text: 'To energia kinetyczna całego poruszającego się samochodu.'
        feedback: 'Energia ruchu całego obiektu to energia kinetyczna mechaniczna, a nie ciepło.'
  - question: 'Temperatura ludzkiego ciała to około $37\ ^\circ\text{C}$. Ile to w skali Kelvina (w zaokrągleniu do całkowitych kelwinów)?'
    options:
      - text: '$310\ \text{K}$'
        correct: true
      - text: '$236\ \text{K}$'
        feedback: 'Aby przejść ze skali Celsjusza na Kelvina, dodajemy $273{,}15$, a nie odejmujemy: $37 + 273 = 310\ \text{K}$.'
      - text: '$37\ \text{K}$'
        feedback: '$37\ \text{K}$ to aż $-236\ ^\circ\text{C}$ – ekstremalny kosmiczny mróz!'
      - text: '$137\ \text{K}$'
        feedback: 'Pamiętaj o stałej przesunięcia: $0\ ^\circ\text{C} = 273{,}15\ \text{K}$, więc $37\ ^\circ\text{C} \approx 310\ \text{K}$.'
  - question: 'Dlaczego klamka metalowa w chłodnym pokoju ($18\ ^\circ\text{C}$) wydaje się w dotyku wyraźnie zimniejsza niż drewniane drzwi o dokładnie tej samej temperaturze $18\ ^\circ\text{C}$?'
    options:
      - text: 'Metal znacznie lepiej przewodzi ciepło niż drewno, więc szybciej odbiera energię z cieplejszej dłoni.'
        correct: true
      - text: 'Metal w temperaturze pokojowej zawsze samorzutnie schładza się poniżej temperatury powietrza.'
        feedback: 'Klamka i drzwi będące w pokoju od dłuższego czasu mają dokładnie tę samą temperaturę co powietrze.'
      - text: 'W klamce zachodzi silniejsza konwekcja niż w drewnie.'
        feedback: 'W ciałach stałych (metalu i drewnie) konwekcja w ogóle nie zachodzi.'
      - text: 'Drewno wytwarza własne ciepło chemiczne.'
        feedback: 'Drewno nie wytwarza ciepła – jest po prostu słabym przewodnikiem (izolatorem).'
  - question: 'Który mechanizm przekazywania ciepła może zachodzić w próżni?'
    options:
      - text: 'Wyłącznie promieniowanie cieplne.'
        correct: true
      - text: 'Konwekcja i promieniowanie.'
        feedback: 'Konwekcja wymaga ruchu cząsteczek cieczy lub gazu, więc w próżni jest niemożliwa.'
      - text: 'Przewodnictwo cieplne i promieniowanie.'
        feedback: 'Przewodnictwo wymaga sąsiadujących cząsteczek w ośrodku materialnym.'
      - text: 'Wszystkie trzy sposoby w równym stopniu.'
        feedback: 'W próżni nie ma materii, dlatego ani przewodnictwo, ani konwekcja nie działają – działa wyłącznie promieniowanie elektromagnetyczne.'
```

## Podsumowanie

- **Temperatura** mierzy średnią energię kinetyczną pojedynczej cząsteczki; **energia wewnętrzna** to łączna energia wszystkich cząsteczek ciała; **ciepło** to energia przekazywana samorzutnie od ciała cieplejszego do chłodniejszego.
- Energię wewnętrzną można zmienić zarówno przez przekaz ciepła, jak i przez wykonanie pracy mechanicznej (np. tarcie lub sprężanie gazu).
- Skale Celsjusza i Kelvina łączy zależność $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$, gdzie $0\ \text{K} = -273{,}15\ ^\circ\text{C}$ to **zero bezwzględne**, a różnice temperatur są równe ($\Delta T = \Delta t$).
- Ciepło przenosi się przez **przewodnictwo** (w ciałach stałych, zwłaszcza metalach), **konwekcję** (unoszenie cieplejszego płynu w cieczach i gazach) oraz **promieniowanie** (fale elektromagnetyczne – jedyny sposób działający w próżni).
- Nasza skóra ocenia szybkość ucieczki ciepła, dlatego dobry przewodnik (płytka, metal) wydaje się zimniejszy niż izolator (dywanik, drewno) w tej samej temperaturze.
