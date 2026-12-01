---
title: "Dotyk przenosi ładunek: elektroskop i ładunek elementarny"
requirements: ["VI.1", "VI.5", "VI.6", "VI.15.a"]
minutes: 45
status: szkic
goals:
  - naelektryzujesz ciało przez potarcie i przez dotyk oraz wyjaśnisz, co wtedy robią elektrony,
  - poznasz budowę elektroskopu i wyjaśnisz, dlaczego jego listki się rozchylają,
  - dowiesz się, że każdy ładunek jest wielokrotnością ładunku elementarnego,
  - przeliczysz liczbę elektronów na kulomby i kulomby na liczbę elektronów.
keywords: [elektryzowanie przez potarcie, elektryzowanie przez dotyk, elektroskop, ładunek elementarny, kulomb, zasada zachowania ładunku]
---

## Iskra przy klamce

Zimą zdejmujesz sweter, idziesz w kapciach po dywanie i chwytasz metalową klamkę. Trzask – i lekkie ukłucie w palcach.

To nie klamka Cię „kopnęła”. Twoje ciało miało nadmiar ładunku, który zebrało przy pocieraniu ubrania i kapci o dywan. W chwili, gdy palec prawie dotknął klamki, część elektronów przeskoczyła na metal. Ta mała iskra pokazuje, że ładunek może przejść z jednego ciała na drugie. Tak działa drugi – obok potarcia – sposób elektryzowania: **przez dotyk**.

W tej lekcji zobaczysz, jak ładunek przechodzi z jednego ciała na drugie, i zbudujesz przyrząd, który ten ładunek pokazuje.

## Dwa sposoby elektryzowania

Z lekcji [Siła bez dotyku: ładunek i jego pole](/lekcja/pp2025-sp-8-fizyka/ladunek-i-pole) wiesz, że każde ciało zawiera ładunki dodatnie (protony w jądrach atomów) i ujemne (elektrony). Zwykle jest ich tyle samo i ciało jest **obojętne**.

```steps
title: Co się dzieje z elektronami?
steps:
  - icon: 🧶
    title: Potarcie
    text: 'Pocierasz plastikową linijkę wełnianą ściereczką. Na styku obu ciał część elektronów przechodzi z wełny na plastik. Linijka ma teraz **nadmiar** elektronów (ładunek ujemny), a wełnie ich **brakuje** (ładunek dodatni).'
  - icon: 🥢
    title: Inna para – inny znak
    text: 'Szklaną pałeczkę pocierasz jedwabiem. Tym razem elektrony przechodzą ze szkła na jedwab, więc szkło ma ładunek **dodatni**. To, które ciało zabierze elektrony, zależy od pary materiałów.'
  - icon: 👉
    title: Dotyk
    text: 'Naelektryzowana linijka dotyka obojętnej metalowej kulki. Nadmiarowe elektrony odpychają się nawzajem, więc część z nich przechodzi na kulkę. Teraz **oba** ciała mają ładunek ujemny.'
  - icon: ⚖️
    title: Nic nie znika, nic nie powstaje
    text: 'Ile elektronów ubyło z linijki, tyle przybyło na kulce. Ładunek się tylko **przemieszcza**. Fizycy nazywają to **zasadą zachowania ładunku**.'
done: Rozumiem
```

```callout
kind: definicja
title: Elektryzowanie przez potarcie i przez dotyk
text: 'Przy **potarciu** dwóch różnych ciał elektrony przechodzą z jednego na drugie – ciała dostają ładunki **przeciwnych** znaków. Przy **dotyku** ciała naelektryzowanego z obojętnym część ładunku przechodzi na drugie ciało – oba mają potem ładunek **tego samego** znaku. W obu przypadkach przemieszczają się **elektrony**. Protony pozostają w jądrach atomów i nie przechodzą z ciała na ciało.'
```

## Elektroskop: przyrząd, który pokazuje ładunek

Ładunku nie widać gołym okiem. Do jego wykrywania służy prosty przyrząd – **elektroskop**. Najpierw obejrzyj, z czego się składa, a potem naelektryzuj go laską.

```scene
model: fizyka/elektroskop
title: Elektroskop i laska
caption: 'Przeciągaj laskę albo używaj suwaka. Jeden znak na rysunku to wiele miliardów prawdziwych ładunków. Różowe plusy to jony metalu – stoją w miejscu. Niebieskie minusy to elektrony, które mogą się przesuwać.'
height: 470
controls:
  - id: laska
    label: Laska
    type: choice
    value: brak
    options:
      - { value: brak, label: bez laski }
      - { value: ujemna, label: "plastikowa (−)" }
      - { value: dodatnia, label: "szklana (+)" }
  - { id: odleglosc, label: Odległość laski, type: slider, min: 0, max: 100, step: 1, value: 100 }
  - { id: uziemienie, label: Dotknij kulki palcem, type: toggle, value: false }
  - id: widok
    label: Pokaż
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie ładunki }
      - { value: nadmiar, label: tylko nadmiar i niedobór }
steps:
  - title: Z czego jest elektroskop?
    text: 'Metalowa **kulka**, metalowy **pręt** i dwa cienkie metalowe **listki** tworzą jedną całość. Pręt przechodzi przez **izolator**, a listki wiszą w szklanej **obudowie**. Jonów i elektronów jest tyle samo, więc elektroskop jest obojętny i listki wiszą razem.'
    state: { laska: brak, odleglosc: 100, ladunek: 0, uziemienie: false, widok: wszystkie }
  - title: Laska z nadmiarem elektronów
    text: 'Plastikową laskę potarto wełną. Ma teraz nadmiar elektronów – cztery niebieskie minusy na rysunku. Laska jest jeszcze daleko.'
    state: { laska: ujemna, odleglosc: 100, ladunek: 0, uziemienie: false, widok: wszystkie }
  - title: Dotykamy kulki
    text: 'Laska dotyka kulki. Elektrony z laski odpychają się nawzajem, więc dwa z nich przechodzą na metal i rozpływają się po nim. Na lasce zostały dwa. Policz: ile było, tyle jest.'
    state: { laska: ujemna, odleglosc: 0, ladunek: -2, laskaLadunek: 2, uziemienie: false, widok: wszystkie }
  - title: Odsuwamy laskę
    text: 'Laskę odsuwamy, a listki **zostają rozchylone**. Elektroskop zatrzymał nadmiar elektronów, bo izolator nie wypuszcza ich do obudowy. Oba listki mają ładunek ujemny – odpychają się.'
    state: { laska: ujemna, odleglosc: 100, ladunek: -2, laskaLadunek: 2, uziemienie: false, widok: wszystkie }
  - title: Więcej ładunku – większy kąt
    text: 'Gdy na elektroskop trafi więcej elektronów, listki odpychają się mocniej i rozchylają się szerzej. Kąt nie mówi, ile dokładnie jest ładunku, ale pozwala **porównać**, gdzie jest go więcej.'
    state: { laska: brak, odleglosc: 100, ladunek: -4, uziemienie: false, widok: nadmiar }
  - title: Palec rozładowuje elektroskop
    text: 'Dotykamy kulki palcem. Nadmiarowe elektrony odpływają przez ciało człowieka do Ziemi, a listki opadają. Ziemia jest tak wielka, że te elektrony nic w niej nie zmieniają.'
    state: { laska: brak, odleglosc: 100, ladunek: -4, uziemienie: true, widok: wszystkie }
  - title: Twoja kolej
    text: 'Wybierz laskę szklaną. Przesuń ją aż do kulki, a potem odsuń. Jaki znak ma teraz elektroskop? Sprawdź, czy suma ładunków laski i elektroskopu się zgadza.'
    state: { laska: dodatnia, odleglosc: 100, ladunek: 0, uziemienie: false, widok: wszystkie }
parts:
  - id: kulka
    name: Kulka
    text: 'Metalowa kulka (czasem talerzyk) na górze. Tu dotykamy ciałem naelektryzowanym.'
  - id: pret
    name: Pręt
    text: 'Metalowy pręt łączy kulkę z listkami. Elektrony mogą się po nim swobodnie przesuwać.'
  - id: izolator
    name: Izolator
    text: 'Korek z gumy, plastiku albo bursztynu. Trzyma pręt i nie przepuszcza ładunku do obudowy.'
  - id: listki
    name: Listki
    text: 'Dwa bardzo cienkie i lekkie paski metalu (dawniej ze złota, dziś zwykle z aluminium). Gdy mają ładunek tego samego znaku, odpychają się i rozchylają.'
  - id: obudowa
    name: Obudowa
    text: 'Szklana osłona chroni listki przed podmuchami powietrza, które mogłyby je poruszyć.'
  - id: laska
    name: Laska
    text: 'Plastik potarty wełną ma nadmiar elektronów (−), szkło potarte jedwabiem – ich niedobór (+). Laska to izolator: ładunek zostaje w miejscu, które potarto.'
  - id: elektrony
    name: Elektrony
    text: 'Ładunki ujemne. W metalu część elektronów może przesuwać się z miejsca na miejsce.'
  - id: jony
    name: Jony metalu
    text: 'Atomy metalu, które oddały elektrony. Mają ładunek dodatni i tkwią w miejscu.'
  - id: palec
    name: Palec
    text: 'Ciało człowieka przewodzi, więc palec łączy elektroskop z Ziemią. Elektrony mogą wtedy odpłynąć do Ziemi albo z niej przypłynąć.'
```

```callout
kind: zapamietaj
title: Dlaczego listki się rozchylają?
text: 'Gdy elektroskop ma ładunek, rozkłada się on po całym metalu – także na oba listki. Oba listki mają ładunek **tego samego znaku**, więc się **odpychają**. Im większy ładunek, tym mocniej się odpychają i tym większy jest kąt między nimi.'
```

Elektroskop powie Ci, **czy** ciało jest naelektryzowane, i pozwoli porównać, które ma większy ładunek. Sam dotyk nie zdradzi jednak znaku: plus i minus tak samo rozchylają listki. Jak rozpoznać znak, dowiesz się w lekcji [Ładunek bez dotykania: indukcja elektrostatyczna](/lekcja/pp2025-sp-8-fizyka/indukcja-elektrostatyczna).

## Doświadczenie: elektroskop ze słoika

Zbuduj własny elektroskop i sprawdź, które ciała dają się naelektryzować przez potarcie.

**Problem badawczy:** Czy plastikowa linijka potarta o włosy albo wełnę przekazuje ładunek przez dotyk?

**Hipoteza:** Jeśli linijka ma ładunek, to po dotknięciu kulki elektroskopu listki się rozchylą i zostaną rozchylone po odsunięciu linijki.

**Potrzebujesz:** suchego szklanego słoika z plastikową albo kartonową pokrywką, kawałka sztywnego drutu miedzianego (ok. 15 cm), folii aluminiowej, plasteliny, plastikowej linijki (albo grzebienia) i wełnianej ściereczki.

1. Przebij pokrywkę drutem. Uszczelnij otwór plasteliną – to izolator.
2. Dolny koniec drutu zegnij w haczyk. Z cienkiej folii wytnij pasek 1 cm × 5 cm i przewieś go przez haczyk – to dwa listki.
3. Na górny koniec drutu nałóż kulkę zgniecioną z folii. Zakręć słoik.
4. Potrzyj linijkę ściereczką i dotknij nią kulki. Potem odsuń linijkę i obserwuj listki.
5. Dotknij kulki palcem. Co się stało z listkami?
6. Powtórz doświadczenie, ale pocieraj linijkę dłużej. Porównaj kąt rozchylenia listków.

Uważaj na ostre końce drutu.

```reveal
title: Wyniki i wniosek
prompt: 'Co powinno się stać w krokach 4–6? Jaki wniosek wynika z doświadczenia? Co zrobić, jeśli listki w ogóle się nie poruszyły?'
hint: 'Pomyśl, dokąd przechodzą elektrony przy dotyku linijką i przy dotyku palcem.'
answer: 'W kroku 4 listki się rozchylają i **zostają rozchylone** po odsunięciu linijki – elektrony przeszły z linijki na drut i rozpłynęły się aż do listków. W kroku 5 listki opadają, bo ładunek odpływa przez ciało do Ziemi. W kroku 6 listki rozchylają się szerzej – dłuższe pocieranie dało więcej ładunku. **Wniosek:** linijka przekazuje ładunek przez dotyk, a hipoteza się potwierdziła. Jeśli listki się nie poruszyły, sprawdź trzy rzeczy: czy powietrze nie jest wilgotne (para wodna odprowadza ładunek – spróbuj w suchym pomieszczeniu), czy folia jest naprawdę cienka i lekka oraz czy linijka i ściereczka są suche.'
```

## Ile ładunku przeszło?

Elektroskop porównuje ładunki, ale ich nie liczy. W liczeniu pomaga ważne odkrycie: **ładunku nie da się dzielić w nieskończoność**.

Najmniejszy ładunek, jaki ma pojedyncza swobodna cząstka, to ładunek jednego protonu albo jednego elektronu. Nazywamy go **ładunkiem elementarnym** i oznaczamy literą $e$. Proton ma ładunek $+e$, elektron $-e$.

Każde naelektryzowane ciało ma więc nadmiar albo niedobór **całkowitej liczby** elektronów. Ładunek nie może wynosić na przykład półtora $e$ – tak jak nie można mieć półtora elektronu.

```callout
kind: definicja
title: Ładunek elementarny i kulomb
text: 'Jednostką ładunku jest **kulomb** (C) – na cześć francuskiego fizyka Charles’a Coulomba. Ładunek elementarny wynosi $e \approx 1{,}6 \cdot 10^{-19}\ \text{C}$. Każdy ładunek $q$ jest wielokrotnością ładunku elementarnego: $q = n \cdot e$, gdzie $n$ to liczba elektronów, których jest za dużo albo za mało.'
```

Ładunek elementarny jest bardzo mały, więc jeden kulomb to ogromna liczba elektronów:

$$
1\ \text{C} : 1{,}6 \cdot 10^{-19}\ \text{C} = 6{,}25 \cdot 10^{18}
$$

To ponad sześć trylionów elektronów. Balon potarty o włosy ma zwykle ładunek rzędu dziesięciomilionowej części kulomba – a to wciąż setki miliardów elektronów. Cały kulomb i więcej przenosi dopiero błyskawica: przeciętny piorun – około 15 C.

```derivation
title: 'Przykład – liczba elektronów i ładunek'
intro: 'Ładunek elementarny: $e = 1{,}6 \cdot 10^{-19}\ \text{C}$.'
parts:
  - label: 'a) Grzebień zabrał z włosów $5 \cdot 10^{12}$ elektronów. Jaki ma ładunek?'
    task: 'q = n \cdot e'
    idea: 'Każdy elektron niesie ładunek $e$, więc mnożymy liczbę elektronów przez $e$. Grzebień ma nadmiar elektronów, więc jego ładunek jest ujemny.'
    steps:
      - eq: 'q = 5 \cdot 10^{12} \cdot 1{,}6 \cdot 10^{-19}\ \text{C}'
        op: 'Mnożymy liczby i osobno potęgi dziesięciu'
        why: 'Przy mnożeniu potęg o tej samej podstawie wykładniki dodajemy: $12 + (-19) = -7$.'
      - eq: 'q = 8 \cdot 10^{-7}\ \text{C}'
    final: 'q = -8 \cdot 10^{-7}\ \text{C}'
  - label: 'b) Kulka elektroskopu ma ładunek $3{,}2 \cdot 10^{-9}\ \text{C}$. Ilu elektronów jej brakuje?'
    task: 'n = q : e'
    idea: 'Sprawdzamy, ile razy ładunek elementarny mieści się w ładunku kulki. Ładunek jest dodatni, więc chodzi o elektrony, których brakuje.'
    steps:
      - eq: 'n = \frac{3{,}2 \cdot 10^{-9}\ \text{C}}{1{,}6 \cdot 10^{-19}\ \text{C}}'
        op: 'Dzielimy liczby i osobno potęgi dziesięciu'
        why: 'Przy dzieleniu potęg wykładniki odejmujemy: $-9 - (-19) = 10$. Kulomby się skracają – zostaje sama liczba elektronów.'
      - eq: 'n = 2 \cdot 10^{10}'
    final: 'n = 2 \cdot 10^{10} = 20\,000\,000\,000'
```

```reveal
title: Zadanie – czy taki ładunek jest możliwy?
prompt: 'Uczeń zapisał w zeszycie, że kropelka oleju ma ładunek $2{,}4 \cdot 10^{-19}\ \text{C}$. Czy to możliwe?'
hint: 'Sprawdź, ile ładunków elementarnych daje taki ładunek.'
idea: 'Dzielimy ładunek kropelki przez ładunek elementarny. Wynik musi być liczbą całkowitą.'
steps:
  - eq: 'n = \frac{2{,}4 \cdot 10^{-19}\ \text{C}}{1{,}6 \cdot 10^{-19}\ \text{C}} = 1{,}5'
    op: 'To nie jest liczba całkowita'
    why: 'Kropelka może mieć nadmiar albo niedobór 1, 2, 3… elektronów, ale nie półtora elektronu.'
final: 'n = 1{,}5'
result: 'Taki ładunek jest **niemożliwy** – to nie jest wielokrotność ładunku elementarnego. Uczeń musiał się pomylić w pomiarze albo w rachunkach.'
```

```callout
kind: ciekawostka
title: Kropelki Millikana
text: 'W 1909 roku amerykański fizyk Robert Millikan zawiesił w polu elektrycznym naelektryzowane kropelki oleju. Z ich ruchu obliczył ładunek każdej kropelki. Wszystkie wyniki okazały się wielokrotnościami tej samej małej liczby – tak zmierzono ładunek elementarny.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Plastikowy grzebień potarto o włosy i ma ładunek ujemny. Co się stało?
    options:
      - text: Część elektronów przeszła z włosów na grzebień.
        correct: true
      - text: Część protonów przeszła z grzebienia na włosy.
        feedback: Protony pozostają w jądrach atomów i nie przechodzą z ciała na ciało. Przemieszczają się elektrony.
      - text: Grzebień wytworzył nowe elektrony.
        feedback: Ładunek nie powstaje z niczego. Elektrony tylko przeszły z jednego ciała na drugie.
  - question: Naelektryzowana dodatnio szklana pałeczka dotyka obojętnej metalowej kulki. Jaki ładunek ma potem kulka?
    options:
      - text: dodatni
        correct: true
      - text: ujemny
        feedback: Przy dotyku oba ciała mają ładunek tego samego znaku. Pałeczka przyciągnęła do siebie część elektronów kulki, więc kulce teraz ich brakuje.
      - text: kulka zostaje obojętna
        feedback: Przy dotyku część ładunku zawsze przechodzi na drugie ciało, więc kulka przestaje być obojętna.
    explanation: 'Elektrony z kulki przeszły na pałeczkę. Kulce brakuje elektronów, więc ma ładunek dodatni.'
  - question: Dlaczego listki naelektryzowanego elektroskopu są rozchylone?
    options:
      - text: Mają ładunki tego samego znaku i się odpychają.
        correct: true
      - text: Mają ładunki przeciwnych znaków i się przyciągają.
        feedback: Ładunki przeciwnych znaków przyciągałyby listki do siebie, a nie rozchylały.
      - text: Odpycha je szklana obudowa.
        feedback: Obudowa tylko chroni listki przed ruchem powietrza.
  - question: Do naelektryzowanego elektroskopu przykładamy palec. Co się dzieje?
    options:
      - text: Ładunek odpływa przez ciało do Ziemi i listki opadają.
        correct: true
      - text: Listki rozchylają się bardziej.
        feedback: Ciało człowieka przewodzi. Łączy elektroskop z Ziemią, która przejmuje nadmiar ładunku albo go uzupełnia.
      - text: Nic się nie dzieje, bo człowiek jest izolatorem.
        feedback: Ciało człowieka zawiera wodę z solami, więc przewodzi.
  - question: 'Który ładunek **nie** może być ładunkiem żadnego ciała? ($e = 1{,}6 \cdot 10^{-19}\ \text{C}$)'
    options:
      - text: '$4{,}0 \cdot 10^{-19}\ \text{C}$'
        correct: true
      - text: '$3{,}2 \cdot 10^{-19}\ \text{C}$'
        feedback: 'To dokładnie $2e$ – dwa elektrony.'
      - text: '$1{,}6 \cdot 10^{-18}\ \text{C}$'
        feedback: 'To $10e$ – dziesięć elektronów.'
    explanation: '$4{,}0 \cdot 10^{-19}\ \text{C} : 1{,}6 \cdot 10^{-19}\ \text{C} = 2{,}5$ – a ładunek musi być całkowitą wielokrotnością $e$.'
  - question: Ile elektronów ma ładunek 1 C?
    options:
      - text: 'ok. $6{,}25 \cdot 10^{18}$'
        correct: true
      - text: 'ok. $1{,}6 \cdot 10^{19}$'
        feedback: 'Liczbę elektronów dostaniesz, dzieląc $1\ \text{C}$ przez $1{,}6 \cdot 10^{-19}\ \text{C}$, a nie mnożąc.'
      - text: '1'
        feedback: Jeden elektron ma ładunek dużo mniejszy niż kulomb.
```

## Podsumowanie

- Przy **potarciu** elektrony przechodzą z jednego ciała na drugie: ciała dostają ładunki przeciwnych znaków. Przy **dotyku** część ładunku przechodzi na drugie ciało: oba mają ładunek tego samego znaku.
- Ładunek nie znika i nie powstaje z niczego – tylko się przemieszcza (**zasada zachowania ładunku**).
- **Elektroskop** to metalowa kulka, pręt i listki odizolowane od obudowy. Naelektryzowane listki mają ładunek tego samego znaku, więc się odpychają. Im większy ładunek, tym większy kąt.
- Każdy ładunek to całkowita wielokrotność **ładunku elementarnego** $e \approx 1{,}6 \cdot 10^{-19}\ \text{C}$: $q = n \cdot e$.
- Jednostką ładunku jest **kulomb** (C). Jeden kulomb to ładunek około $6{,}25 \cdot 10^{18}$ elektronów.
