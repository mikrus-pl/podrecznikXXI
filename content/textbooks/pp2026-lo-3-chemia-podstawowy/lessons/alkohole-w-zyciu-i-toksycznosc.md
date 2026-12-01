---
title: "Od metanolu po glicerol: jak jedna grupa –OH lub jeden atom węgla zmienia truciznę w krem do rąk?"
requirements: ["XIV.3", "XIV.5", "XXI.1"]
minutes: 45
status: szkic
goals:
  - 'porównasz budowę cząsteczek metanolu, etanolu, propan-1-olu, propan-2-olu, etano-1,2-diolu i glicerolu,'
  - 'wyjaśnisz, w jaki sposób liczba i położenie grup –OH oraz wiązania wodorowe wpływają na temperaturę wrzenia, lepkość i rozpuszczalność alkoholi,'
  - 'wytłumaczysz biochemiczny mechanizm silnej toksyczności metanolu oraz etano-1,2-diolu,'
  - 'dobierzesz odpowiedni alkohol do konkretnych zastosowań w medycynie, technice, kosmetyce i przemyśle.'
keywords: [alkohole, grupa hydroksylowa, wiązania wodorowe, metanol, etanol, izopropanol, glikol etylenowy, glicerol]
---

## Dwie identyczne fiolki i zagadka jednej grupki –CH₂–

Na stole laboratoryjnym stoją dwie przezroczyste butelki z bezbarwnymi, ruchliwymi cieczami o niemal identycznym, lekkim, alkoholowym zapachu. Pierwsza zawiera **etanol** ($\text{C}_2\text{H}_5\text{OH}$), druga **metanol** ($\text{CH}_3\text{OH}$). Ich cząsteczki różnią się zaledwie jednym atomem węgla i dwoma atomami wodoru! A jednak wypicie zaledwie $10\text{–}30\text{ ml}$ ($1\text{ ml} = 1\text{ cm}^3$) metanolu może doprowadzić do nieodwracalnej ślepoty albo śmierci.

Obok stoi trzecia butelka z **glicerolem** – alkoholem o trzech atomach węgla i aż trzech grupach $-\text{OH}$. Ta ciecz jest tak gęsta jak miód, wrze dopiero w $290^\circ\text{C}$, ma słodki smak i jest całkowicie nietoksyczna – codziennie nawilża skórę w kremach do rąk. Jak tak drobna zmiana liczby atomów węgla albo grup $-\text{OH}$ potrafi całkowicie odmienić właściwości fizyczne i biologiczne substancji?

Zanim poszukasz odpowiedzi, przypomnij sobie budowę dwóch pierwszych cząsteczek.

```scene
model: chemia/alkany-i-alkohole
title: 'Przypomnij sobie w obrazie: metanol i etanol'
caption: 'Model: kąty i długości wiązań jak w prawdziwych cząsteczkach, wielkość kulek umowna. Scena pokazuje tylko dwa najprostsze alkohole z tej lekcji.'
height: 460
controls:
  - { id: n, label: Liczba atomów węgla, type: slider, min: 1, max: 2, step: 1, value: 1 }
  - { id: oh, label: Grupa –OH zamiast jednego H, type: toggle, value: true }
  - id: widok
    label: Zapis
    type: choice
    value: wzor
    options: [{ value: wzor, label: wzór strukturalny }, { value: model, label: model kulkowo-pręcikowy }]
steps:
  - title: Metanol
    text: 'Jeden atom węgla, trzy atomy wodoru i grupa $-\text{OH}$. To zawartość drugiej butelki.'
    state: { n: 1, oh: true, widok: wzor }
  - title: Etanol – o jedno ogniwo dłuższy
    text: 'Różnica to jedna grupa $-\text{CH}_2-$: jeden atom węgla i dwa atomy wodoru więcej. Grupa $-\text{OH}$ jest ta sama.'
    state: { n: 2, oh: true, widok: wzor }
  - title: Grupa hydroksylowa
    text: 'Tlen ściąga ku sobie wspólną parę elektronową wiązania $\text{O}-\text{H}$. To przez ten biegunowy fragment cząsteczki alkoholi „czepiają się” siebie nawzajem i wody.'
    state: { n: 2, oh: true, widok: model }
    focus: grupa-oh
  - title: Bez grupy –OH
    text: 'Wyłącz grupę $-\text{OH}$: zostaje etan, w $20^\circ\text{C}$ gaz. Sama zamiana jednego atomu wodoru na $-\text{OH}$ robi z gazu ciecz – za chwilę zobaczysz dlaczego.'
    state: { n: 2, oh: false, widok: model }
    focus: wlasciwosci
  - title: Podobne z wyglądu
    text: 'Przełączaj suwak między 1 a 2 atomami węgla. Cząsteczki metanolu i etanolu są do siebie bardzo podobne – a organizm przerabia je na zupełnie różne produkty.'
    state: { n: 1, oh: true, widok: model }
parts:
  - id: grupa-oh
    name: Grupa hydroksylowa –OH
    text: 'Grupa funkcyjna alkoholi: atom tlenu połączony z atomem wodoru.'
  - id: atom-c
    name: Atomy węgla
    text: 'Zawsze cztery wiązania. Metanol ma jeden atom węgla, etanol dwa.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Zawsze jedno wiązanie.'
  - id: wlasciwosci
    name: Właściwości
    text: 'Stan skupienia w $20^\circ\text{C}$ i temperatura wrzenia.'
```

## Głębokie „dlaczego?” #1: wiązania wodorowe – molekularne rzepy alkoholi

Wszystkie alkohole zawierają polarną **grupę hydroksylową ($-\text{OH}$)** połączoną z nasyconym atomem węgla. Ponieważ tlen ma znacznie wyższą elektroujemność ($3{,}44$) niż wodór ($2{,}20$), silnie przeciąga ku sobie wspólną parę elektronową. Powstaje wyraźny dipol lokalny: $\text{O}^{\delta-}-\text{H}^{\delta+}$.

Dzięki temu dodatnio naładowany atom wodoru jednej cząsteczki alkoholu silnie przyciąga wolną parę elektronową atomu tlenu sąsiedniej cząsteczki (albo cząsteczki wody!). Takie oddziaływanie nazywamy **wiązaniem wodorowym**.

```text
   H               H               H
   |               |               |
  R-O(d-) ... (d+)H-O(d-) ... (d+)H-O(d-)
                   |               |
                   R               R
          ^               ^
          |               |
     wiazania wodorowe (znacznie silniejsze niz sily van der Waalsa)
```

To właśnie wiązania wodorowe wyjaśniają trzy spektakularne fakty z codzienności:

1. **Skok temperatury wrzenia względem alkanów:** etan ($\text{C}_2\text{H}_6$, $M = 30\text{ u}$) nie ma grupy $-\text{OH}$ i wrze w $-89^\circ\text{C}$ (jest gazem). Metanol ($\text{CH}_3\text{OH}$, niemal ta sama masa $M = 32\text{ u}$) ma jedną grupę $-\text{OH}$ i wrze aż w $+65^\circ\text{C}$ – różnica ponad **$150^\circ\text{C}$**!
2. **Skok temperatury wrzenia i lepkości wraz z liczbą grup –OH:** porównaj **propan-1-ol** ($M = 60\text{ u}$, jedna grupa $-\text{OH}$) z **etano-1,2-diolem** ($M = 62\text{ u}$, dwie grupy $-\text{OH}$). Mają prawie identyczną masę cząsteczkową, ale propan-1-ol wrze w $97^\circ\text{C}$, a glikol etylenowy aż w **$197^\circ\text{C}$** – o równe sto stopni wyżej! A gdy grup $-\text{OH}$ są aż **trzy** (**glicerol**), każda cząsteczka chwyta sąsiadów w trójwymiarową sieć wiązań wodorowych: temperatura wrzenia rośnie do **$290^\circ\text{C}$**, a ciecz staje się gęsta, lepka i **higroskopijna** (chłonie i wiąże parę wodną z otoczenia).
3. **Wpływ położenia grupy –OH (izomeria konstytucyjna):** **propan-1-ol** ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$) i **propan-2-ol** ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$) mają identyczny wzór sumaryczny $\text{C}_3\text{H}_8\text{O}$ i taką samą masę ($60\text{ u}$). Dlaczego propan-1-ol wrze w $97^\circ\text{C}$, a propan-2-ol już w $82^\circ\text{C}$? W propan-2-olu grupa $-\text{OH}$ jest „schowana” między dwiema grupami metylowymi, a cała cząsteczka ma bardziej zwarty, kulisty kształt – słabiej się upakowuje i nieco trudniej tworzy gęstą sieć oddziaływań, więc szybciej odparowuje!

```callout
kind: definicja
title: Alkohole monohydroksylowe i polihydroksylowe
text: |
  - **Alkohole monohydroksylowe** (jednowodorotlenowe) mają w cząsteczce **jedną** grupę $-\text{OH}$ (np. metanol, etanol, propan-1-ol, propan-2-ol).
  - **Alkohole polihydroksylowe** (wielowodorotlenowe) mają w cząsteczce **dwie lub więcej** grup $-\text{OH}$ przy różnych atomach węgla – np. diole (etano-1,2-diol) oraz triole (glicerol, czyli propano-1,2,3-triol).
  - Wszystkie sześć omawianych dziś alkoholi **bardzo dobrze miesza się z wodą**, ponieważ ich krótkie fragmenty węglowodorowe nie przeszkadzają grupom $-\text{OH}$ w tworzeniu wiązań wodorowych z cząsteczkami $\text{H}_2\text{O}$.
```

### Mapa budowy sześciu bohaterów lekcji

Porównaj jednym rzutem oka układ atomów węgla i grup hydroksylowych w sześciu najważniejszych alkoholach – zauważ, jak zmienia się ich symetria i liczba miejsc zdolnych do tworzenia wiązań wodorowych:

```text
  Alkohole monohydroksylowe (1 grupa -OH):

    metanol          etanol              propan-1-ol              propan-2-ol (izopropanol)
    CH3-OH           CH3-CH2-OH          CH3-CH2-CH2-OH           CH3-CH-CH3
                                                                      |
                                                                      OH

  Alkohole polihydroksylowe (2 lub 3 grupy -OH):

    etano-1,2-diol (glikol etylenowy)          propano-1,2,3-triol (glicerol)
       CH2 - CH2                                  CH2 - CH - CH2
       |     |                                    |     |    |
       OH    OH                                   OH    OH   OH
```

Warto też zauważyć **dwoistą naturę cząsteczki alkoholu**: składa się z polarnej, lubiącej wodę (**hydrofilowej**) grupy $-\text{OH}$ oraz niepolarnego, odpychającego wodę (**hydrofobowego**) łańcucha węglowodorowego. W krótkich alkoholach (1–3 atomy C) wygrywa grupa $-\text{OH}$, więc świetnie mieszają się z wodą, ale jednocześnie ich krótki fragment węglowodorowy pomaga rozpuszczać substancje lekko niepolarne (olejki eteryczne, tłuste ślady, żywice) – dlatego etanol i izopropanol są tak znakomitymi, uniwersalnymi rozpuszczalnikami! Po wydłużeniu łańcucha powyżej $4\text{–}5$ atomów węgla (np. w heksan-1-olu czy oktan-1-olu) niepolarny ogon dominuje nad pojedynczą grupą $-\text{OH}$ i alkohol przestaje się mieszać z wodą.

## Głębokie „dlaczego?” #2: śmiertelna pułapka w wątrobie – czemu metanol oślepia?

Zastanawiające jest to, że sama cząsteczka metanolu nie jest jeszcze najbardziej niszczycielskim związkiem. Prawdziwy dramat rozgrywa się dopiero wtedy, gdy metanol trafi do naszej **wątroby** – narządu, który z definicji ma nas chronić przed truciznami!

```steps
title: 'Wyścig w wątrobie: co enzym ADH robi z etanolem, metanolem i glikolem?'
steps:
  - icon: 🧬
    title: Jeden enzym obsługuje różne alkohole
    text: 'W komórkach wątroby pracuje enzym **dehydrogenaza alkoholowa (ADH)**, który utlenia alkohole, próbując przygotować je do usunięcia z organizmu. Niestety ADH nie potrafi „odmówić” przerobienia metanolu ani glikolu etylenowego.'
  - icon: 🍷
    title: 'Szlak etanolu (toksyczny, ale usuwalny)'
    text: 'Etanol utlenia się do toksycznego aldehydu octowego (wywołuje m.in. uszkodzenia komórek i objawy zatrucia), a następnie drugi enzym zamienia go w nieszkodliwy kwas octowy, spalany dalej do $\text{CO}_2$ i $\text{H}_2\text{O}$. Uwaga: etanol nadal pozostaje trucizną niszczącą wątrobę i układ nerwowy!'
  - icon: ☠️
    title: 'Szlak metanolu (śmiertelna pułapka!)'
    text: 'ADH utlenia metanol do niezwykle reaktywnego **formaldehydu** ($\text{HCHO}$), a ten błyskawicznie przechodzi w **kwas mrówkowy** ($\text{HCOOH}$). Organizm człowieka nie umie go szybko rozłożyć! Kwas mrówkowy gwałtownie zakwasza krew (kwasica metaboliczna) i blokuje oddychanie komórkowe w mitochondriach – najbardziej wrażliwe są komórki siatkówki i **nerwu wzrokowego**, co prowadzi do trwałej ślepoty i śmierci.'
  - icon: 🧪
    title: 'Szlak glikolu etylenowego (kryształy w nerkach)'
    text: 'Etano-1,2-diol ma zwodniczo słodki smak (co czyni rozlany płyn chłodniczy śmiertelnym zagrożeniem dla dzieci i zwierząt!). W wątrobie utlenia się aż do **kwasu szczawiowego**, który łączy się z jonami wapnia ($\text{Ca}^{2+}$) i wytrąca w kanalikach nerkowych ostre kryształy szczawianu wapnia, powodując ostrą niewydolność nerek.'
done: Teraz rozumiesz, dlaczego toksyczność metanolu i glikolu wynika z produktów ich przemian w organizmie!
```

```callout
kind: ciekawostka
title: Dlaczego w szpitalu zatrucie metanolem leczyło się… czystym etanolem?
text: 'Enzym dehydrogenaza alkoholowa (ADH) wiąże cząsteczki **etanolu** kilkanaście razy chętniej niż cząsteczki metanolu. Gdy lekarze podają pacjentowi zatrutemu metanolem (lub glikolem) specjalistyczny lek blokujący ADH (fomepizol) albo kontrolowaną dożylną dawkę etanolu, „zajmują” enzym bezpieczniejszym substratem. Zablokowany metanol nie zamienia się w zabójczy kwas mrówkowy i zostaje stopniowo, w niezmienionej postaci, wydalony przez nerki i płuca (lub usunięty podczas dializy)!'
```

```callout
kind: uwaga
title: Złota zasada bezpieczeństwa
text: 'Zapach i wygląd **nie pozwalają** odróżnić metanolu od etanolu – oba są bezbarwne, przezroczyste i mają zbliżoną woń. Spożywanie alkoholu nieznanego pochodzenia albo przypadkowe połknięcie płynu chłodniczego (glikolu) stanowi bezpośrednie zagrożenie życia i wymaga natychmiastowego wezwania pomocy medycznej.'
```

## Wielkie porównanie sześciu alkoholi: od przemysłu po apteczkę

Przyjrzyj się uważnie budowie, temperaturom wrzenia, toksyczności i zastosowaniom wszystkich sześciu kluczowych alkoholi:

| Nazwa zwyczajowa / systematyczna | Wzór półstrukturalny | Liczba C i grup –OH | Temp. wrzenia ($T_w$) | Toksyczność | Najważniejsze zastosowania |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Metanol** (alkohol metylowy) | $\text{CH}_3-\text{OH}$ | $1\text{ C}$, $1\times -\text{OH}$ | $65^\circ\text{C}$ | **skrajnie toksyczny** (ślepota, śmierć już po $10\text{–}30\text{ ml}$) | surowiec chemiczny (formaldehyd, tworzywa, biodiesel), rozpuszczalnik przemysłowy, paliwo wyścigowe i do ogniw paliwowych |
| **Etanol** (alkohol etylowy) | $\text{CH}_3-\text{CH}_2-\text{OH}$ | $2\text{ C}$, $1\times -\text{OH}$ | $78^\circ\text{C}$ | **toksyczny, psychoaktywny**, uzależniający, rakotwórczy | rozpuszczalnik (perfumy, leki, lakiery), dezynfekcja ($70\%$), bioetanol (paliwa E5/E10), przemysł spożywczy |
| **Propan-1-ol** | $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ | $3\text{ C}$, $1\times -\text{OH}$ (skrajny C) | $97^\circ\text{C}$ | **toksyczny** po spożyciu, drażniący dla oczu | rozpuszczalnik w farbach, lakierach i tuszach drukarskich, składnik części preparatów do dezynfekcji rąk i powierzchni |
| **Propan-2-ol** (izopropanol, IPA) | $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ | $3\text{ C}$, $1\times -\text{OH}$ (środkowy C) | $82^\circ\text{C}$ | **toksyczny** po spożyciu (utlenia się do acetonu) | dezynfekcja skóry i sprzętu, **czyszczenie elektroniki i optyki** (szybko paruje bez smug i usuwa tłuszcz), odmrażacze szyb |
| **Etano-1,2-diol** (glikol etylenowy) | $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$ | $2\text{ C}$, $2\times -\text{OH}$ | $197^\circ\text{C}$ | **silnie toksyczny** (uszkadza nerki; uwaga – słodki smak!) | **płyny chłodnicze do silników** (obniża temp. zamarzania wody do ok. $-35^\circ\text{C}$ i podnosi temp. wrzenia), produkcja tworzywa PET |
| **Glicerol** (propano-1,2,3-triol) | $\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$ | $3\text{ C}$, $3\times -\text{OH}$ | $290^\circ\text{C}$ | **nietoksyczny** (bezpieczny w kosmetykach i żywności) | **kosmetyki nawilżające** (kremy, mydła, pasty do zębów – higroskopijny!), dodatek E422 w żywności, leki (nitrogliceryna) |

```callout
kind: wskazowka
title: Dlaczego do dezynfekcji używa się ok. 70% etanolu lub izopropanolu, a nie 100%?
text: 'Czysty ($99\text{–}100\%$) alkohol działa tak gwałtownie, że natychmiast ścina (denaturuje) białka wyłącznie na samej zewnętrznej ścianie komórki bakterii, tworząc wokół niej twardą „skorupę”, która paradoksalnie chroni wnętrze bakterii – poza tym bardzo szybko odparowuje. Dodatek ok. $30\%$ wody spowalnia parowanie i pozwala alkoholowi wniknąć do wnętrza komórki drobnoustroju, skutecznie niszcząc wszystkie jego białka!'
```

## Przećwicz budowę i zastosowania alkoholi

```flashcards
title: Fiszki – wielka szóstka alkoholi
cards:
  - { front: 'Metanol ($\text{CH}_3\text{OH}$)', back: 'Najprostszy alkohol ($T_w = 65^\circ\text{C}$). Skrajnie toksyczny – w wątrobie utlenia się do formaldehydu i kwasu mrówkowego, niszcząc nerw wzrokowy. Ważny surowiec przemysłowy.' }
  - { front: 'Etanol ($\text{C}_2\text{H}_5\text{OH}$)', back: 'Alkohol dwuwęglowy ($T_w = 78^\circ\text{C}$). Stosowany jako rozpuszczalnik, środek dezynfekujący ($70\%$) i bioetanol w paliwach E10. Substancja toksyczna i psychoaktywna.' }
  - { front: 'Propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$)', back: 'Izomer propan-2-olu o wyższej temperaturze wrzenia ($97^\circ\text{C}$, grupa $-\text{OH}$ na końcu łańcucha). Rozpuszczalnik w farbach, tuszach i wybranych środkach dezynfekujących.' }
  - { front: 'Propan-2-ol / izopropanol ($\text{CH}_3\text{CH}(\text{OH})\text{CH}_3$)', back: 'Grupa $-\text{OH}$ przy środkowym atomie C ($T_w = 82^\circ\text{C}$). Szybko odparowuje bez smug – idealny do czyszczenia elektroniki, optyki i do dezynfekcji.' }
  - { front: 'Etano-1,2-diol / glikol etylenowy ($\text{HOCH}_2\text{CH}_2\text{OH}$)', back: 'Diol o wysokiej temperaturze wrzenia ($197^\circ\text{C}$). Słodki, ale silnie toksyczny (tworzy kryształy szczawianu wapnia w nerkach). Główny składnik płynów chłodniczych i surowiec do PET.' }
  - { front: 'Glicerol / propano-1,2,3-triol ($\text{HOCH}_2\text{CH}(\text{OH})\text{CH}_2\text{OH}$)', back: 'Triol o bardzo silnej sieci wiązań wodorowych ($T_w = 290^\circ\text{C}$). Gęsty, lepki, higroskopijny i nietoksyczny – podstawa kremów nawilżających, mydeł i dodatku E422.' }
```

```reveal
title: 'Zadanie 1: Zgadnij kolejność temperatur wrzenia na podstawie budowy'
prompt: 'Ułóż następujące cztery związki w kolejności **rosnącej temperatury wrzenia** i krótko uzasadnij każdy skok za pomocą budowy cząsteczek: **propan** ($\text{C}_3\text{H}_8$), **propan-2-ol**, **propan-1-ol**, **glicerol**.'
hint: 'Zwróć uwagę, ile grup $-\text{OH}$ ma każda cząsteczka oraz czy grupa $-\text{OH}$ leży na końcu, czy w środku łańcucha.'
answer: |
  Poprawna kolejność rosnąca: **propan ($-42^\circ\text{C}$) < propan-2-ol ($82^\circ\text{C}$) < propan-1-ol ($97^\circ\text{C}$) < glicerol ($290^\circ\text{C}$)**.

  **Uzasadnienie:**
  - **Propan** nie ma grupy $-\text{OH}$ – jego niepolarne cząsteczki przyciągają się wyłącznie słabymi siłami van der Waalsa, więc jest gazem.
  - **Propan-2-ol** i **propan-1-ol** mają po jednej grupie $-\text{OH}$ i tworzą wiązania wodorowe (stąd gigantyczny skok powyżej $80^\circ\text{C}$), ale w propan-2-olu grupa $-\text{OH}$ jest osłonięta w środku bardziej zwartej cząsteczki, więc wrze niżej niż liniowy propan-1-ol.
  - **Glicerol** ma aż **trzy grupy $-\text{OH}$**, tworząc rozbudowaną przestrzenną sieć wiązań wodorowych, co podnosi temperaturę wrzenia aż do $290^\circ\text{C}$.
```

```reveal
title: 'Zadanie 2: Inżynier serwisu i mechanik wybierają alkohol'
prompt: 'Wskaż najlepszy alkohol z poznanej szóstki do każdego z trzech zadań i uzasadnij wybór właściwością wynikającą z jego budowy: (a) wyczyszczenie zalanej płyty głównej laptopa z osadu i tłuszczu bez zostawiania śladów, (b) przygotowanie niezamarzającego płynu do chłodnicy samochodowej, (c) zabezpieczenie kremu do rąk przed wysychaniem i nawilżenie skóry.'
hint: 'Pomyśl o szybkości odparowania, wysokiej temperaturze wrzenia i obniżaniu temperatury krzepnięcia wody oraz o higroskopijności i nietoksyczności.'
answer: |
  - **(a) Propan-2-ol (izopropanol, IPA):** dobrze rozpuszcza zarówno polarne, jak i lekko niepolarne zabrudzenia, ma niską temperaturę wrzenia ($82^\circ\text{C}$), więc błyskawicznie odparowuje bez pozostawiania osadu ani jonów sprzyjających zwarciom i korozji (w czystej postaci nie przewodzi prądu).
  - **(b) Etano-1,2-diol (glikol etylenowy):** dzięki dwóm grupom $-\text{OH}$ świetnie miesza się z wodą, zakłóca tworzenie sieci krystalicznej lodu (chroni chłodnicę przed zamarznięciem) i ma wysoką temperaturę wrzenia ($197^\circ\text{C}$), więc nie wyparowuje z gorącego silnika.
  - **(c) Glicerol (propano-1,2,3-triol):** jest całkowicie nietoksyczny, a dzięki trzem grupom $-\text{OH}$ jest silnie **higroskopijny** – wiąże cząsteczki wody w naskórku i utrzymuje wilgoć w kosmetyku.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego metanol (M = 32 u) jest w temperaturze pokojowej cieczą (Tw = 65 °C), podczas gdy etan o niemal identycznej masie (M = 30 u) jest gazem (Tw = –89 °C)?'
    options:
      - text: 'Ponieważ cząsteczki metanolu mają polarną grupę –OH i tworzą między sobą silne wiązania wodorowe.'
        correct: true
      - text: 'Ponieważ metanol ma znacznie dłuższy łańcuch węglowy niż etan.'
        feedback: 'Jest odwrotnie: metanol ma tylko 1 atom węgla, a etan ma 2 atomy węgla.'
      - text: 'Ponieważ metanol jest związkiem jonowym złożonym z kationów i anionów.'
        feedback: 'Alkohole mają budowę kowalencyjną (cząsteczkową), nie jonową – ich wiązania międzycząsteczkowe to wiązania wodorowe.'
  - question: 'Co jest bezpośrednią biochemiczną przyczyną ślepoty i śmiertelnego zatrucia po wypiciu niewielkiej ilości metanolu?'
    options:
      - text: 'Utlenianie metanolu w wątrobie do formaldehydu i kwasu mrówkowego, który zakwasza krew i uszkadza nerw wzrokowy.'
        correct: true
      - text: 'Zamarzanie metanolu w naczyniach krwionośnych człowieka.'
        feedback: 'Metanol zamarza dopiero w temperaturze $-98^\circ\text{C}$, więc w ciele człowieka jest oczywiście ciekły i rozpuszczony w wodzie.'
      - text: 'Rozkład metanolu w żołądku do czystego węgla i gazu wodorowego.'
        feedback: 'Metanol nie rozkłada się na pierwiastki w żołądku – wchłania się do krwi i jest utleniany enzymatycznie w wątrobie.'
  - question: 'Która para związków to izomery konstytucyjne o wzorze sumarycznym C₃H₈O?'
    options:
      - text: 'propan-1-ol i propan-2-ol'
        correct: true
      - text: 'etano-1,2-diol i glicerol'
        feedback: 'Etano-1,2-diol ma wzór $\text{C}_2\text{H}_6\text{O}_2$, a glicerol $\text{C}_3\text{H}_8\text{O}_3$ – to różne wzory sumaryczne.'
      - text: 'metanol i etanol'
        feedback: 'Metanol ($\text{CH}_4\text{O}$) i etanol ($\text{C}_2\text{H}_6\text{O}$) to sąsiednie związki w szeregu homologicznym, a nie izomery.'
  - question: 'Wskaż wszystkie prawdziwe stwierdzenia dotyczące alkoholi polihydroksylowych.'
    multiple: true
    options:
      - { text: 'Glicerol (propano-1,2,3-triol) ma trzy grupy $-\text{OH}$, dzięki czemu jest bardzo lepki, higroskopijny i ma wysoką temperaturę wrzenia ($290^\circ\text{C}$).', correct: true }
      - { text: 'Etano-1,2-diol (glikol etylenowy) ma słodki smak, ale jest silnie toksyczny i uszkadza nerki.', correct: true }
      - { text: 'Glicerol jest nietoksyczny i szeroko stosowany w kosmetykach nawilżających oraz w przemyśle spożywczym.', correct: true }
      - { text: 'Zwiększenie liczby grup $-\text{OH}$ w cząsteczce obniża temperaturę wrzenia alkoholu.' }
    explanation: 'Większa liczba grup $-\text{OH}$ oznacza znacznie gęstszą sieć wiązań wodorowych, a więc wyraźny WZROST temperatury wrzenia i lepkości.'
```

## Podsumowanie

- Polaryzacja grupy hydroksylowej ($-\text{OH}$) umożliwia tworzenie **wiązań wodorowych** – dlatego alkohole mają znacznie wyższe temperatury wrzenia niż alkany o podobnej masie i (przy krótkich łańcuchach) doskonale mieszają się z wodą.
- Wraz ze wzrostem **liczby grup –OH** (od $1$ w propan-1-olu przez $2$ w etano-1,2-diolu po $3$ w glicerolu) rośnie gęstość sieci wiązań wodorowych, a więc także **temperatura wrzenia, lepkość i higroskopijność**.
- **Izomeria położenia** zmienia właściwości: liniowy **propan-1-ol** wrze w $97^\circ\text{C}$, a bardziej zwarty **propan-2-ol (izopropanol)** w $82^\circ\text{C}$ (szybko paruje – ideał do czyszczenia elektroniki i dezynfekcji).
- **Metanol** i **etano-1,2-diol** są skrajnie niebezpieczne ze względu na toksyczne produkty ich utleniania przez enzymy wątrobowe (odpowiednio: formaldehyd i kwas mrówkowy niszczące nerw wzrokowy oraz kwas szczawiowy niszczący nerki).
- **Glicerol** (propano-1,2,3-triol) jest całkowicie nietoksyczny i dzięki zdolności wiązania wody stanowi podstawę kosmetyków nawilżających i wielu preparatów farmaceutycznych.
