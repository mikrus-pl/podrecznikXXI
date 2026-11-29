---
title: "Zakres tolerancji i gatunki wskaźnikowe"
requirements: ["11.p1.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są czynniki abiotyczne oraz zakres tolerancji organizmu (minimum, optimum, maksimum),'
  - 'porównasz populacje gatunków o wąskim i szerokim zakresie tolerancji w obliczu zmian środowiska,'
  - 'wytłumaczysz, dlaczego gatunki wskaźnikowe (bioindykatory) muszą mieć wąski zakres tolerancji,'
  - 'ocenisz czystość powietrza, wody lub żyzność gleby za pomocą poznanych gatunków wskaźnikowych i skali porostowej.'
keywords: [czynniki abiotyczne, zakres tolerancji, minimum ekologiczne, optimum ekologiczne, maksimum ekologiczne, gatunek wskaźnikowy, bioindykator, skala porostowa, dwutlenek siarki]
---

## Dlaczego w środku miasta drzewa nie noszą zielonych „bród”?

Porównaj korę starego klonu rosnącego przy ruchliwym skrzyżowaniu w centrum dużego miasta z korą takiego samego klonu w czystym lesie górskim. Na miejskim pniu widać niemal gołą korę albo jedynie słaby, pylisty nalot. W górach gałęzie drzew potrafią być obwieszone długimi, koronkowymi kępkami porostów – na przykład brodaczki, która naprawdę przypomina siwozieloną brodę.

Skąd ta różnica? Drzewa są tego samego gatunku, ale różni się **powietrze**, w którym żyją. Nie trzeba nawet włączać elektronicznego miernika zanieczyszczeń – sama przyroda wystawia bardzo czułe, żywe czujniki. Aby zrozumieć, jak działają, zacznijmy od tego, ile potrafi wytrzymać pojedynczy organizm.

## Czynniki abiotyczne i krzywa tolerancji

Na każdy organizm działają nie tylko inni sąsiedzi z biocenozy, lecz także **czynniki abiotyczne** – czyli nieożywione elementy środowiska:
- **temperatura** powietrza lub wody,
- **natlenienie** wody (ilość rozpuszczonego tlenu),
- **zasolenie** wody,
- **nasłonecznienie** i **dostępność wody**,
- **odczyn (pH)** oraz zasobność gleby w sole mineralne (np. związki azotu),
- **stężenie zanieczyszczeń**, na przykład dwutlenku siarki ($\text{SO}_2$) w powietrzu.

Pomyśl o wodzie pod prysznicem. Gdy jest lodowata – nie da się pod nią stać. Gdy jest wrząca – parzy. Najlepiej czujemy się w wąskim przedziale przyjemnego ciepła pośrodku. Dokładnie tak samo działa **zakres tolerancji** każdego gatunku wobec wybranego czynnika abiotycznego.

Sprawdź to na rybach z górskiego potoku.

```scene
model: biologia/zakres-tolerancji
title: Krzywa tolerancji – temperatura wody
caption: 'Wartości są przybliżone i uproszczone (model, nie pomiar): pstrąg potokowy ok. 0–22 °C, karaś pospolity ok. 0–37 °C, koralowce rafowe ok. 18–30 °C. Kondycja populacji jest w skali umownej. Temperaturę zmienisz suwakiem albo klikając i przeciągając po wykresie.'
height: 480
start: steps
params: { gatunek: pstrag, temperatura: 12, ukryj: false }
steps:
  - title: Pstrąg w chłodnym potoku
    text: 'Woda ma 12 °C. Pływa dużo pstrągów, jest też narybek. To **optimum** – najlepsze warunki: ryby są w dobrej kondycji i się rozmnażają, a krzywa jest na szczycie.'
    state: { gatunek: pstrag, temperatura: 12, ukryj: false }
  - title: Za zimno
    text: 'Przy 3 °C pstrągi żyją, ale słabną i nie mają narybku. To **strefa stresu** (pesimum) – czynnika jest trochę za mało.'
    state: { gatunek: pstrag, temperatura: 3 }
  - title: Minimum
    text: 'Najniższa temperatura, przy której pstrąg jeszcze przeżywa, to jego **minimum**. U pstrąga to ok. 0 °C – woda tuż przed zamarznięciem.'
    focus: minimum
    state: { gatunek: pstrag, temperatura: 0 }
  - title: Za ciepło
    text: 'Przy 19 °C znów robi się źle – tym razem czynnika jest za dużo. Ryb ubywa, narybku brak: to druga **strefa stresu**.'
    state: { gatunek: pstrag, temperatura: 19 }
  - title: Powyżej maksimum
    text: 'Rzeka poniżej zrzutu ciepłej wody ma 23 °C. Przekroczone jest **maksimum** pstrąga (ok. 22 °C) – pstrągów tu nie ma. Wszystko od minimum do maksimum to jego **zakres tolerancji**.'
    state: { gatunek: pstrag, temperatura: 23 }
  - title: Karaś – twardziel
    text: 'Ta sama woda, 23 °C. Karaś ma **szeroki** zakres tolerancji (ok. 0–37 °C) i przy tej temperaturze czuje się świetnie. Wąski pasek pstrąga i szeroki pasek karasia pokazują różnicę.'
    focus: zakres
    state: { gatunek: porownanie, temperatura: 23 }
  - title: Koralowce – mało miejsca na zmiany
    text: 'Rafy koralowe żyją tylko w ok. 18–30 °C. Przy 28 °C mają optimum, ale ogrzanie oceanu o 2 °C to już **maksimum**: koralowce blakną (bielenie) i zamierają.'
    state: { gatunek: koralowiec, temperatura: 30 }
  - title: Twoja kolej
    text: 'Przesuwaj temperaturę. W jakim przedziale żyją obie ryby? Obecność której z nich mówi więcej o tym, że woda jest chłodna – i dlaczego?'
    state: { gatunek: porownanie, temperatura: 12 }
parts:
  - id: krzywa
    name: Krzywa tolerancji
    text: Jak kondycja populacji zależy od temperatury wody. Najwyżej w optimum, na granicach zakresu spada do zera.
  - id: optimum
    name: Optimum
    text: Najkorzystniejszy przedział – organizmy są w najlepszej kondycji i się rozmnażają.
  - id: stres
    name: Strefa stresu (pesimum)
    text: Organizm żyje, ale słabnie, wolniej rośnie i zwykle się nie rozmnaża.
  - id: minimum
    name: Minimum ekologiczne
    text: Najniższa wartość czynnika, przy której organizm jeszcze przeżywa.
  - id: maksimum
    name: Maksimum ekologiczne
    text: Najwyższa wartość czynnika, przy której organizm jeszcze przeżywa.
  - id: zakres
    name: Zakres tolerancji
    text: Cały przedział od minimum do maksimum. U pstrąga wąski, u karasia szeroki.
  - id: srodowisko
    name: Woda z organizmami
    text: 'Reakcja organizmów: w optimum dużo dorosłych i narybek, w strefie stresu mniej ryb i bez narybku, poza zakresem – pusto. Koralowce w strefie stresu blakną.'
  - id: temperatura
    name: Temperatura wody
    text: Wartość czynnika, którą ustawiasz. Możesz ją przeciągnąć po wykresie.
controls:
  - id: gatunek
    label: Organizm
    type: choice
    value: pstrag
    options:
      - { value: pstrag, label: pstrąg potokowy }
      - { value: karas, label: karaś pospolity }
      - { value: koralowiec, label: koralowce rafowe }
      - { value: porownanie, label: pstrąg i karaś }
  - { id: temperatura, label: Temperatura wody, type: slider, min: 0, max: 40, step: 1, value: 12, unit: " °C" }
```

```steps
title: 'Pięć punktów na krzywej tolerancji'
steps:
  - icon: ❄️
    title: 'Minimum ekologiczne'
    text: 'Najniższa wartość czynnika, przy której organizm jeszcze potrafi przeżyć. Poniżej tej granicy populacja ginie – to już strefa śmierci.'
  - icon: 😣
    title: 'Dolna strefa stresu (pesimum)'
    text: 'Czynnika jest nieco za mało (np. woda jest za chłodna albo zawiera za mało tlenu). Osobniki jeszcze żyją, ale są osłabione, wolniej rosną i zwykle się nie rozmnażają.'
  - icon: 🌟
    title: 'Optimum ekologiczne'
    text: 'Najbardziej sprzyjający przedział wartości! Tutaj organizmy są w najlepszej kondycji, skutecznie się rozmnażają, a liczebność populacji osiąga **szczyt krzywej**.'
  - icon: 🥵
    title: 'Górna strefa stresu (pesimum)'
    text: 'Czynnika robi się za dużo (np. zbyt wysoka temperatura albo zbyt duże zasolenie). Populacja znów słabnie i kurczy się.'
  - icon: 🔥
    title: 'Maksimum ekologiczne'
    text: 'Najwyższa wartość czynnika, jaką gatunek jeszcze znosi. Powyżej maksimum organizm nie jest w stanie przetrwać.'
done: 'Krzywa tolerancji nie ma już tajemnic!'
```

```callout
kind: definicja
title: 'Zakres tolerancji i optimum'
text: '**Zakres tolerancji** to przedział wartości danego czynnika abiotycznego (od **minimum** do **maksimum**), w którym organizm danego gatunku może przeżyć. Najkorzystniejsza część tego zakresu to **optimum ekologiczne**.'
```

## „Twardziele” i „wybredni”: szeroki czy wąski zakres tolerancji?

Nie wszystkie gatunki mają taką samą wytrzymałość. Pod względem jednego konkretnego czynnika można je podzielić na dwie wyraźne grupy:

- **Gatunki o szerokim zakresie tolerancji** („twardziele”, zwane też eurybiontami) – dobrze radzą sobie przy dużych wahaniach czynnika. Przykłady:
  - **karaś pospolity** i **karp** – znoszą zarówno chłodną, jak i ciepłą wodę, nawet wtedy, gdy jest mulista i uboga w tlen,
  - **mniszek lekarski** – rośnie na wilgotnej łące, suchym trawniku i w szczelinie chodnika,
  - **sosna zwyczajna** – radzi sobie na suchych piaszczystych wydmach oraz na podmokłych torfowiskach,
  - **szczur wędrowny** i **gołąb miejski** – występują w bardzo zróżnicowanych siedliskach na całym świecie.
- **Gatunki o wąskim zakresie tolerancji** („wybredni specjaliści”, zwani też stenobiontami) – wymagają ściśle określonych warunków i giną już przy niewielkiej zmianie środowiska. Przykłady:
  - **pstrąg potokowy** – potrzebuje czystej, chłodnej (zwykle ok. $4\text{–}16\ ^\circ\text{C}$) i bardzo dobrze natlenionej wody,
  - **rak szlachetny** – nie znosi zanieczyszczeń chemicznych ani spadku tlenu w wodzie,
  - **koralowce rafowe** – żyją w wąskim zakresie temperatury i zasolenia; już ogrzanie oceanu o $1\text{–}2\ ^\circ\text{C}$ powoduje ich zamieranie (tzw. bielenie raf),
  - **porosty krzaczkowate** (np. brodaczka) – giną już przy niewielkim stężeniu dwutlenku siarki ($\text{SO}_2$) w powietrzu.

### Co się dzieje, gdy zmienia się czynnik abiotyczny?

Wyobraź sobie chłodną, czystą rzekę, w której żyją pstrągi potokowe. Jeśli na skutek upałów albo zrzutu ciepłej wody z zakładu przemysłowego temperatura rzeki wzrośnie z $12\ ^\circ\text{C}$ do $23\ ^\circ\text{C}$, następują dwa powiązane zjawiska: woda staje się zbyt ciepła, a w dodatku **w cieplejszej wodzie rozpuszcza się znacznie mniej tlenu**.

Dla pstrąga potokowego przekroczone zostaje maksimum temperatury i spada poniżej minimum zawartość tlenu – jego populacja wycofuje się w chłodniejsze odcinki albo wymiera. Tymczasem dla karasia pospolitego $23\ ^\circ\text{C}$ i niższe natlenienie nadal mieszczą się w szerokim zakresie tolerancji – karaś bez problemu zasiedla ten odcinek rzeki. Tak właśnie zmiana jednego czynnika abiotycznego potrafi całkowicie przebudować skład biocenozy!

```callout
kind: uwaga
title: 'Jeden gatunek – różne zakresy dla różnych czynników'
text: 'Ten sam organizm może być „twardzielem” wobec jednego czynnika, a „wybredny” wobec drugiego! Na przykład **łosoś** ma szeroki zakres tolerancji wobec **zasolenia** (żyje w słonym morzu, a na tarło wpływa do słodkich rzek), ale bardzo wąski zakres tolerancji wobec **natlenienia i czystości wody**.'
```

## Gatunki wskaźnikowe (bioindykatory) – żywe czujniki przyrody

Skoro jedne gatunki giną przy najmniejszym zanieczyszczeniu, a inne pojawiają się wyłącznie na specyficznych glebach, przyrodnicy wykorzystują je jako **gatunki wskaźnikowe (bioindykatory)**.

Zastanów się przez chwilę: czy mniszek lekarski nadaje się na wskaźnik czystości powietrza? **Nie!** Skoro mniszek rośnie świetnie zarówno przy zatłoczonej autostradzie, jak i w środku górskiego parku narodowego, jego obecność nic nam nie mówi o powietrzu.

Dobry **gatunek wskaźnikowy** musi spełniać trzy warunki:
1. mieć **wąski zakres tolerancji** wobec badanego czynnika,
2. być łatwy do rozpoznania w terenie,
3. reagować wyraźną zmianą występowania lub wyglądu, gdy zmienia się stan środowiska.

| Środowisko | Badany czynnik | Gatunek wskaźnikowy | O czym świadczy jego obecność |
|---|---|---|---|
| Powietrze | stężenie $\text{SO}_2$ | **porosty krzaczkowate** (np. brodaczka, mąkla tarniowa) | powietrze bardzo czyste, niemal bez $\text{SO}_2$ |
| Wody płynące | czystość, niska temp. i wysokie natlenienie | **pstrąg potokowy**, **rak szlachetny**, larwy jętek i widelnic | woda bardzo czysta, chłodna i bogata w tlen |
| Wody stojące i wolne rzeki | silne zanieczyszczenie i niedobór tlenu | masowo występujące **rureczniki** i larwy ochotek (przy braku gatunków wrażliwych) | woda silnie zanieczyszczona, uboga w tlen |
| Gleba | duża zawartość związków azotu | **pokrzywa zwyczajna** (często w gęstych łanach) | gleba bardzo żyzna, bogata w azot |
| Gleba | kwaśny odczyn (niskie pH) | **wrzos zwyczajny**, **borówka czarna**, szczaw polny | gleba kwaśna i uboga w wapń |

## Skala porostowa: czytamy czystość powietrza z kory drzew

Najbardziej znaną metodą bioindykacji w Polsce jest **skala porostowa**, która pozwala ocenić zanieczyszczenie powietrza **dwutlenkiem siarki ($\text{SO}_2$)** – gazem powstającym m.in. podczas spalania węgla.

Przesuwaj stężenie $\text{SO}_2$ i patrz, w jakiej kolejności znikają porosty.

```scene
model: biologia/porosty-i-miasto
title: Porosty na korze a SO₂
caption: 'Stężenie SO₂ na suwaku jest w umownej skali, bez jednostek. Skala porostowa uproszczona jak w tabeli poniżej; liczba plech na korze jest przykładowa.'
height: 460
start: steps
params: { widok: porosty, so2: 5 }
steps:
  - title: Kora w czystym lesie
    text: 'Kora drzewa liściastego z dala od dróg i kominów. Z gałązki zwisają **porosty krzaczkowate** (jak brodaczka), na pniu rosną też **listkowate** i płaskie **skorupiaste**. To strefa VII – powietrze bardzo czyste.'
    state: { widok: porosty, so2: 5 }
  - title: Krzaczkowate giną pierwsze
    text: 'Trochę więcej SO₂ i krzaczkowate znikają. Mają najbardziej rozgałęzioną plechę – największą powierzchnię, którą chłoną wodę deszczową razem z rozpuszczonym gazem. Ich zakres tolerancji na SO₂ jest najwęższy.'
    state: { widok: porosty, so2: 30 }
  - title: Ubywa listkowatych
    text: 'W strefie IV zostają już tylko nieliczne **listkowate** o odstających, płatowatych brzegach (pomarańczowy to złotorost ścienny). Przy wyższym SO₂ i one znikną.'
    state: { widok: porosty, so2: 50 }
  - title: Zostają skorupiaste
    text: 'Strefy II–III: na korze trzymają się tylko **skorupiaste** – płaskie, ściśle przylegające do kory. Powietrze jest silnie lub średnio zanieczyszczone.'
    state: { widok: porosty, so2: 65 }
  - title: Pustynia porostowa
    text: 'Przy bardzo wysokim SO₂ nie ma żadnych porostów, co najwyżej zielony nalot glonów. To strefa I – pustynia porostowa.'
    state: { widok: porosty, so2: 95 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak powoli od lewej do prawej i obserwuj kolejność znikania plech. Dlaczego o czystości powietrza mówi najbardziej wrażliwa forma, która jeszcze rośnie?'
    state: { widok: porosty, so2: 40 }
parts:
  - id: kora
    name: Kora drzewa liściastego
    text: 'Podłoże, na którym rosną porosty nadrzewne. Wodę i rozpuszczone gazy porost bierze z deszczu i powietrza, nie z drzewa.'
  - id: krzaczkowate
    name: Porosty krzaczkowate
    text: 'Delikatne, rozgałęzione, często zwisające (brodaczka, mąkla tarniowa). Giną pierwsze – ich obecność oznacza bardzo czyste powietrze (strefy VI–VII).'
  - id: listkowate
    name: Porosty listkowate
    text: 'Plecha z płatów o odstających brzegach (złotorost ścienny, pustułka pęcherzykowata, tarczownica). Wskazują strefy IV–V: powietrze umiarkowanie czyste.'
  - id: skorupiaste
    name: Porosty skorupiaste
    text: 'Płaskie skorupki ściśle przylegające do kory (np. liszajec). Wytrzymują najdłużej (strefy II–III).'
  - id: glony
    name: Nalot glonów
    text: 'Zielonkawy nalot na korze. Gdy nie ma przy nim żadnych porostów, to strefa I – pustynia porostowa.'
  - id: skala
    name: Skala porostowa
    text: 'Strefy od VII (bardzo czyste powietrze) do I (pustynia porostowa). O strefie decyduje najbardziej wrażliwa forma, która jeszcze rośnie.'
controls:
  - { id: so2, label: Stężenie SO₂ w powietrzu, type: slider, min: 0, max: 100, step: 1, value: 5 }
```

Dlaczego akurat porosty są tak czułe? Nie mają korzeni ani ochronnej warstwy wosku jak liście drzew. Chłoną wodę z deszczu, rosy i wilgoci powietrza całą swoją powierzchnią (zwaną **plechą**), wciągając przy tym wszystkie rozpuszczone w powietrzu zanieczyszczenia. Różne formy porostów znoszą inne stężenia $\text{SO}_2$:

| Etap skali porostowej | Co widać na korze drzew liściastych | Stan powietrza (stężenie $\text{SO}_2$) |
|---|---|---|
| **1. Pustynia porostowa** (strefa I) | na pniach brak jakichkolwiek porostów | powietrze bardzo silnie skażone (strefy przemysłowe, dawniej centra wielkich miast) |
| **2. Porosty skorupiaste** (strefy II–III) | cienkie, pyliste lub płaskie plamy ściśle przylegające do kory (np. liszajec) | powietrze silnie lub średnio zanieczyszczone |
| **3. Porosty listkowate** (strefy IV–V) | płaskie, faliste „listki” lekko odstające od kory (np. pustułka pęcherzykowata, tarczownica, złotorost ścienny) | powietrze umiarkowanie czyste |
| **4. Porosty krzaczkowate** (strefy VI–VII) | rozgałęzione, puszyste lub zwisające plechy przypominające krzaczki lub „brody” (np. mąkla tarniowa, brodaczka) | powietrze bardzo czyste lub niemal nieskażone (puszcze, tereny górskie) |

```callout
kind: ciekawostka
title: 'Porost to dawny znajomy z lekcji o mutualizmie!'
text: 'Każdy porost składa się z dwóch współpracujących organizmów: **grzyba** (który chłonie wodę i osłania partnera) oraz **glonu lub sinicy** (który prowadzi fotosyntezę i dostarcza pokarm). Dwutlenek siarki uszkadza chlorofil glonu, przez co cały porost szybko ginie.'
```

```callout
kind: wskazowka
title: 'Jak samodzielnie ocenić powietrze w okolicy szkoły?'
text: 'Jeśli chcesz sprawdzić porosty w drodze do szkoły, obejrzyj korę kilku dorosłych **drzew liściastych** (np. klonu, lipy, dębu lub jesionu) na wysokości około $1{,}5\ \text{m}$ nad ziemią. Unikaj sosen i brzóz – ich kora łatwo się łuszczy albo jest zbyt kwaśna, więc nawet w czystym lesie porostów może być na nich mniej.'
```

## Ćwiczenia i detektyw środowiskowy

```order
title: 'Ułóż stopnie skali porostowej'
task: 'Uporządkuj obserwacje na korze drzew od powietrza najbardziej zanieczyszczonego SO₂ do najczystszego.'
items:
  - 'pustynia porostowa – całkowicie goła kora bez porostów'
  - 'porosty skorupiaste – płaski, pylisty nalot przylegający ściśle do kory'
  - 'porosty listkowate – rozetki i faliste „listki” na pniu (np. pustułka pęcherzykowata)'
  - 'porosty krzaczkowate – zwisające, rozgałęzione „brody” (np. brodaczka)'
```

```match
title: 'Połącz gatunek wskaźnikowy z informacją o środowisku'
pairs:
  - { left: 'pstrąg potokowy', right: 'woda czysta, chłodna i silnie natleniona' }
  - { left: 'brodaczka (porost krzaczkowaty)', right: 'bardzo czyste powietrze, niemal brak SO₂' }
  - { left: 'pokrzywa zwyczajna w gęstych łanach', right: 'gleba bardzo zasobna w związki azotu' }
  - { left: 'rak szlachetny', right: 'czyste, dobrze natlenione rzeki i jeziora' }
  - { left: 'wrzos zwyczajny i borówka czarna', right: 'gleba kwaśna i uboga w wapń' }
  - { left: 'rureczniki (przy braku ryb łososiowatych)', right: 'woda zanieczyszczona o niskiej zawartości tlenu' }
```

```reveal
title: 'Tajemnica dwóch odcinków jednej rzeki'
prompt: 'Uczniowie zbadali tę samą rzekę w dwóch punktach oddalonych o 3 km. **Punkt A (powyżej zakładu):** temperatura wody $11\ ^\circ\text{C}$, zawartość tlenu $10\ \text{mg/dm}^3$; zaobserwowano pstrągi potokowe i raki szlachetne. **Punkt B (poniżej zrzutu ciepłej wody):** temperatura $23\ ^\circ\text{C}$, zawartość tlenu $3\ \text{mg/dm}^3$; nie ma ani pstrągów, ani raków, natomiast występują karasie i liczne rureczniki. Wyjaśnij: 1) które czynniki abiotyczne się zmieniły, 2) dlaczego w punkcie B zabrakło pstrągów i raków, a przetrwały karasie?'
hint: 'Porównaj zakres tolerancji pstrąga i raka z zakresem tolerancji karasia wobec temperatury i ilości tlenu.'
answer: '1) Zmieniły się dwa powiązane czynniki abiotyczne: **wzrosła temperatura wody** (z $11\ ^\circ\text{C}$ do $23\ ^\circ\text{C}$) oraz **spadło natlenienie** (z $10$ do $3\ \text{mg/dm}^3$). 2) Pstrąg potokowy i rak szlachetny mają **wąski zakres tolerancji** na temperaturę i niedobór tlenu – warunki w punkcie B przekroczyły ich granice wytrzymałości (powyżej maksimum temperatury i poniżej minimum tlenu). **Karaś** ma **szeroki zakres tolerancji**, więc dobrze znosi ciepłą, słabo natlenioną wodę i nadal może tam żyć.'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę o tolerancji i bioindykatorach'
questions:
  - question: 'Jak nazywa się przedział wartości czynnika abiotycznego, w którym organizmy rozwijają się najlepiej, najsprawniej rozmnażają i osiągają największą liczebność?'
    options:
      - { text: 'optimum ekologiczne', correct: true }
      - { text: 'minimum ekologiczne', feedback: 'Minimum to dolna granica przeżycia – poniżej niej organizm ginie.' }
      - { text: 'strefa stresu (pesimum)', feedback: 'W strefie stresu organizm ledwo przeżywa i słabo się rozmnaża.' }
      - { text: 'maksimum ekologiczne', feedback: 'Maksimum to górna granica wytrzymałości organizmu.' }
    explanation: 'Optimum to „złoty środek” krzywej tolerancji – najlepsze warunki do życia i rozrodu.'
  - question: 'Dlaczego szczur wędrowny i mniszek lekarski **nie nadają się** na gatunki wskaźnikowe czystości środowiska?'
    options:
      - { text: 'Ponieważ mają bardzo szeroki zakres tolerancji i występują zarówno w czystych, jak i w silnie zanieczyszczonych miejscach.', correct: true }
      - { text: 'Ponieważ są zbyt rzadkie w Polsce.', feedback: 'Oba te gatunki są niezwykle pospolite.' }
      - { text: 'Ponieważ nie podlegają wpływowi żadnych czynników abiotycznych.', feedback: 'Każdy organizm zależy od czynników abiotycznych, ale te gatunki znoszą ich bardzo duże wahania.' }
    explanation: 'Skuteczny bioindykator musi mieć **wąski** zakres tolerancji wobec badanego czynnika – tylko wtedy jego obecność lub brak daje jasną informację.'
  - question: 'Na korze starych klonów w górskiej miejscowości rosną bujne, zwisające porosty krzaczkowate (brodaczka). O czym to świadczy?'
    options:
      - { text: 'O bardzo czystym powietrzu o minimalnym stężeniu dwutlenku siarki (SO₂).', correct: true }
      - { text: 'O silnym skażeniu powietrza spalinami i dymem z pieców.', feedback: 'W silnie skażonym powietrzu powstaje pustynia porostowa – porosty krzaczkowate giną jako pierwsze.' }
      - { text: 'O tym, że klony są zaatakowane przez pasożyta i usychają.', feedback: 'Porosty wykorzystują korę tylko jako podłoże (komensalizm) i nie wysysają soków z drzewa.' }
    explanation: 'Porosty krzaczkowate są najbardziej wrażliwe na SO₂ i oznaczają najwyższą czystość powietrza w skali porostowej.'
  - question: 'Na skraju łąki w jednym miejscu rośnie wyjątkowo gęsta, wysoka kępa pokrzywy zwyczajnej. Jaki wniosek o glebie można z tego wyciągnąć?'
    options:
      - { text: 'Gleba w tym miejscu jest bardzo bogata w związki azotu.', correct: true }
      - { text: 'Gleba jest skrajnie uboga w składniki mineralne.', feedback: 'Pokrzywa jest gatunkiem azotolubnym – na ubogiej glebie rośnie słabo albo wcale.' }
      - { text: 'Gleba jest silnie zasolona jak plaża morska.', feedback: 'Pokrzywa nie jest wskaźnikiem zasolenia, lecz wysokiej zawartości azotu.' }
    explanation: 'Pokrzywa zwyczajna to znany gatunek wskaźnikowy gleb żyznych, zasobnych w azot.'
  - question: 'Co stanie się z populacją gatunku o wąskim zakresie tolerancji wobec temperatury, jeśli średnia temperatura jego siedliska trwale wzrośnie powyżej jego maksimum ekologicznego?'
    options:
      - { text: 'Populacja wyginie w tym miejscu lub będzie musiała przenieść się do chłodniejszego siedliska.', correct: true }
      - { text: 'Populacja natychmiast zwiększy liczebność, ponieważ zawsze im cieplej, tym lepiej.', feedback: 'Powyżej maksimum ekologicznego wysoka temperatura uszkadza funkcjonowanie organizmu.' }
      - { text: 'Nic się nie zmieni, bo zakres tolerancji nie dotyczy temperatury.', feedback: 'Temperatura jest jednym z najważniejszych czynników abiotycznych.' }
    explanation: 'Przekroczenie maksimum ekologicznego uniemożliwia przeżycie osobników w danym siedlisku.'
```

## Podsumowanie

- **Czynniki abiotyczne** (temperatura, natlenienie, zasolenie, światło, pH gleby, stężenie $\text{SO}_2$) wyznaczają granice życia każdego organizmu.
- **Zakres tolerancji** rozciąga się od **minimum** do **maksimum ekologicznego**, a najkorzystniejsze warunki panują w **optimum**.
- Gatunki o **szerokim zakresie tolerancji** (np. karaś, mniszek, sosna) znoszą duże zmiany środowiska, natomiast gatunki o **wąskim zakresie tolerancji** (np. pstrąg potokowy, rak szlachetny, brodaczka) szybko znikają przy pogorszeniu warunków.
- **Gatunki wskaźnikowe (bioindykatory)** to organizmy o wąskim zakresie tolerancji wobec wybranego czynnika, które pozwalają ocenić stan powietrza, wody lub gleby.
- **Skala porostowa** bada czystość powietrza pod kątem $\text{SO}_2$: od pustyni porostowej (powietrze silnie skażone), przez porosty skorupiaste i listkowate, aż po porosty krzaczkowate (powietrze bardzo czyste).
