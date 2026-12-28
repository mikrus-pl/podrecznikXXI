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

W apteczce, kuchni, łazience i na stacji paliw codziennie spotykasz substancje z jednej rodziny chemicznej – **alkohole**. Płyn do dezynfekcji, krem nawilżający do rąk, biokomponent benzyny i zimowy płyn do chłodnicy mają wspólny element budowy, a mimo to działają skrajnie różnie.

Wyobraź sobie dwie przezroczyste butelki stojące obok siebie w laboratorium. Pierwsza zawiera **etanol** ($\text{C}_2\text{H}_5\text{OH}$), druga **metanol** ($\text{CH}_3\text{OH}$). Obie ciecze są bezbarwne, ruchliwe i mają niemal identyczny zapach, a ich cząsteczki różnią się zaledwie jednym atomem węgla i dwoma atomami wodoru.

A jednak wypicie już $10\text{–}30\text{ ml}$ ($1\text{ ml} = 1\text{ cm}^3$) metanolu może doprowadzić do nieodwracalnej ślepoty albo śmierci. Obok stoi trzecia butelka z **glicerolem** – cieczą gęstą jak miód, wrzącą dopiero w $290^\circ\text{C}$, słodką w smaku i całkowicie nietoksyczną. Jak tak drobne zmiany w budowie cząsteczki zamieniają śmiertelną truciznę w łagodny składnik kremu do rąk?

### Co łączy wszystkie alkohole? Grupa funkcyjna –OH

Zanim obejrzysz modele cząsteczek, poznaj ich wspólny znak rozpoznawczy. W chemii organicznej **grupa funkcyjna** to mały, charakterystyczny fragment atomów przyłączony do łańcucha węglowego, który decyduje o właściwościach całej cząsteczki.

Wszystkie **alkohole** składają się z łańcucha węglowodorowego i przyłączonej do niego **grupy hydroksylowej ($-\text{OH}$)**. Uwaga na częstą pomyłkę: w alkoholach fragment $-\text{OH}$ nie jest wolnym jonem wodorotlenkowym ($\text{OH}^-$) znanym z zasad, lecz grupą atomów tlenu i wodoru połączoną z węglem trwałym wiązaniem kowalencyjnym.

Zajrzyj teraz na model i porównaj dwa najprostsze alkohole z tej lekcji: metanol i etanol.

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

```recap
title: Przypomnienie – grupy funkcyjne, wiązania wodorowe i izomeria
tabs:
  - label: Grupa funkcyjna
    text: |
      Grupa funkcyjna to stały fragment atomów przyłączony do łańcucha węglowego (np. $-\text{OH}$ w alkoholach). To ona w największym stopniu decyduje o reakcjach i właściwościach związku.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Wiązania wodorowe
    text: |
      Wiązania wodorowe to silne oddziaływania międzycząsteczkowe między atomem wodoru z polarnego wiązania $\text{O}-\text{H}$ jednej cząsteczki a atomem tlenu sąsiedniej cząsteczki. Wyraźnie podnoszą temperaturę wrzenia cieczy.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
  - label: Izomeria konstytucyjna
    text: |
      Izomery konstytucyjne to różne związki o takim samym wzorze sumarycznym, ale innej kolejności lub innym miejscu przyłączenia atomów w cząsteczce (np. propan-1-ol i propan-2-ol).
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
```

Wszystkie alkohole zawierają polarną **grupę hydroksylową ($-\text{OH}$)** połączoną z nasyconym atomem węgla. **Elektroujemność** (zdolność atomu do przyciągania wspólnej pary elektronów) jest dla tlenu znacznie wyższa ($3{,}44$) niż dla wodoru ($2{,}20$).

Tlen mocno przesuwa więc wspólną parę elektronową w swoją stronę. Powstaje wyraźny **dipol lokalny**, czyli niewielka różnica ładunków na końcach wiązania: lekki ładunek ujemny przy tlenie i lekki dodatni przy wodorze ($\text{O}^{\delta-}-\text{H}^{\delta+}$).

Dzięki temu atom wodoru jednej cząsteczki alkoholu silnie przyciąga atom tlenu sąsiedniej cząsteczki (albo cząsteczki wody). To przyciąganie między osobnymi cząsteczkami to **wiązanie wodorowe** – jedno z najsilniejszych **oddziaływań międzycząsteczkowych** (nie jest ono jednak wiązaniem kowalencyjnym wewnątrz cząsteczki).

Dla porównania: niepolarne cząsteczki alkanów (sam węgiel i wodór) trzymają się siebie jedynie przez znacznie słabsze **siły van der Waalsa**, czyli chwilowe przyciągania elektryczne między stykającymi się powierzchniami cząsteczek.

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

To właśnie wiązania wodorowe wyjaśniają trzy wyraźne fakty z codzienności:

1. **Skok temperatury wrzenia względem alkanów:** etan ($\text{C}_2\text{H}_6$, $M = 30\text{ u}$) nie ma grupy $-\text{OH}$ i wrze w $-89^\circ\text{C}$ (jest gazem). Metanol ($\text{CH}_3\text{OH}$, niemal ta sama masa $M = 32\text{ u}$) ma jedną grupę $-\text{OH}$ i wrze aż w $+65^\circ\text{C}$ – różnica przekracza **$150^\circ\text{C}$**.
2. **Skok temperatury wrzenia i lepkości wraz z liczbą grup –OH:** **propan-1-ol** ($M = 60\text{ u}$, jedna grupa $-\text{OH}$) wrze w $97^\circ\text{C}$. **Etano-1,2-diol** ($M = 62\text{ u}$, dwie grupy $-\text{OH}$) wrze aż w **$197^\circ\text{C}$** – o sto stopni wyżej. W **glicerolu** trzy grupy $-\text{OH}$ tworzą gęstą sieć wiązań wodorowych: ciecz wrze w **$290^\circ\text{C}$**, jest lepka i **higroskopijna** (chłonie wodę z otoczenia).
3. **Wpływ położenia grupy –OH (izomeria konstytucyjna):** **izomery konstytucyjne** mają identyczny wzór sumaryczny, ale inne ułożenie atomów – tak jak **propan-1-ol** ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$, $T_w = 97^\circ\text{C}$) i **propan-2-ol** ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$, $T_w = 82^\circ\text{C}$), oba o wzorze $\text{C}_3\text{H}_8\text{O}$. W propan-2-olu grupa $-\text{OH}$ jest częściowo osłonięta w środku bardziej zwartej cząsteczki, dlatego tworzy słabszą sieć oddziaływań i szybciej paruje.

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

Cząsteczka alkoholu ma **dwoistą naturę**. Łączy polarną, przyciągającą wodę (**hydrofilową**) grupę $-\text{OH}$ z niepolarnym, odpychającym wodę (**hydrofobowym**) łańcuchem węglowodorowym.

W krótkich alkoholach (1–3 atomy węgla) wygrywa grupa $-\text{OH}$, więc świetnie mieszają się one z wodą. Jednocześnie ich krótki fragment węglowodorowy rozpuszcza substancje lekko niepolarne, takie jak olejki eteryczne, tłuste ślady czy żywice – dlatego etanol i izopropanol są świetnymi rozpuszczalnikami.

Gdy łańcuch wydłuża się powyżej $4\text{–}5$ atomów węgla (np. w heksan-1-olu czy oktan-1-olu), niepolarny ogon zaczyna dominować nad jedną grupą $-\text{OH}$. Taki alkohol przestaje się mieszać z wodą.

## Głębokie „dlaczego?” #2: śmiertelna pułapka w wątrobie – czemu metanol oślepia?

Sama cząsteczka metanolu nie jest jeszcze najbardziej niszczycielskim związkiem. Prawdziwe zagrożenie pojawia się dopiero w **wątrobie**, gdy komórki zaczynają ją przekształcać za pomocą **enzymów** – wyspecjalizowanych białek przyspieszających reakcje chemiczne w organizmie.

Wątroba poddaje alkohole **utlenianiu** (reakcji zmieniającej grupę alkoholową w bardziej utlenione związki, które organizm może wydalić). Produkty tych przemian nazywamy **metabolitami** – i to właśnie toksyczne metabolity metanolu oraz glikolu etylenowego odpowiadają za śmiertelne zatrucia.

```steps
title: 'Wyścig w wątrobie: co enzym ADH robi z etanolem, metanolem i glikolem?'
steps:
  - icon: 🧬
    title: Jeden enzym obsługuje różne alkohole
    text: 'W komórkach wątroby pracuje enzym **dehydrogenaza alkoholowa (ADH)**, który utlenia alkohole, aby przygotować je do usunięcia z organizmu. Niestety ADH przetwarza nie tylko etanol, lecz także metanol i glikol etylenowy.'
  - icon: 🍷
    title: 'Szlak etanolu (toksyczny, ale usuwalny)'
    text: 'Etanol utlenia się najpierw do toksycznego aldehydu octowego (wywołuje uszkodzenia komórek i objawy zatrucia). Drugi enzym zamienia go w kwas octowy, spalany dalej do $\text{CO}_2$ i $\text{H}_2\text{O}$ – mimo to etanol nadal niszczy wątrobę i układ nerwowy.'
  - icon: ☠️
    title: 'Szlak metanolu (śmiertelna pułapka)'
    text: 'ADH utlenia metanol do **formaldehydu** ($\text{HCHO}$), a ten szybko przechodzi w **kwas mrówkowy** ($\text{HCOOH}$). Organizm nie umie go sprawnie rozłożyć: kwas obniża pH krwi (**kwasica metaboliczna**) i blokuje oddychanie komórkowe, niszcząc zwłaszcza **nerw wzrokowy** (trwała ślepota i śmierć).'
  - icon: 🧪
    title: 'Szlak glikolu etylenowego (kryształy w nerkach)'
    text: 'Etano-1,2-diol ma słodki smak, dlatego rozlany płyn chłodniczy jest śmiertelnym zagrożeniem dla dzieci i zwierząt. W wątrobie utlenia się do **kwasu szczawiowego**, który wiąże jony wapnia ($\text{Ca}^{2+}$) i wytrąca w nerkach ostre kryształy szczawianu wapnia, powodując ich ostrą niewydolność.'
done: Teraz rozumiesz, dlaczego toksyczność metanolu i glikolu wynika z produktów ich przemian w organizmie!
```

```callout
kind: ciekawostka
title: Dlaczego w szpitalu zatrucie metanolem leczyło się… czystym etanolem?
text: 'Enzym dehydrogenaza alkoholowa (ADH) wiąże cząsteczki **etanolu** kilkanaście razy chętniej niż cząsteczki metanolu. Lekarze podają pacjentowi lek blokujący ADH (fomepizol) albo kontrolowaną dożylną dawkę etanolu, aby „zająć” enzym bezpieczniejszym związkiem. Zablokowany metanol nie zamienia się wtedy w kwas mrówkowy i zostaje wydalony przez nerki oraz płuca lub usunięty podczas dializy.'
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
text: 'Czysty ($99\text{–}100\%$) alkohol natychmiast ścina (**denaturuje**, czyli nieodwracalnie niszczy kształt) białka tylko na zewnętrznej osłonie bakterii. Tworzy w ten sposób twardą warstwę ochronną i zbyt szybko odparowuje. Dodatek ok. $30\%$ wody spowalnia parowanie i pozwala alkoholowi wniknąć do wnętrza komórki, niszcząc wszystkie białka drobnoustroju.'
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
