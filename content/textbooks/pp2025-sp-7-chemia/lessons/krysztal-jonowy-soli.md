---
title: "Kryształ jonowy: dlaczego sól kuchenna nie ma cząsteczek"
requirements: ["II.10", "II.11"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego w krysztale soli kuchennej (NaCl) nie ma osobnych cząsteczek, lecz trójwymiarowa sieć kationów i anionów,'
  - 'zinterpretujesz wzór NaCl jako najprostszy stosunek liczbowy jonów w krysztale (1 : 1),'
  - 'powiążesz budowę sieci jonowej z właściwościami soli: sześciennym kształtem kryształów, wysoką temperaturą topnienia i kruchością,'
  - 'odróżnisz kryształ jonowy od kryształu molekularnego.'
keywords: [kryształ jonowy, sieć krystaliczna, kation, anion, chlorek sodu, kruchość]
---

## Zagadka gorącej patelni: sól kontra cukier

Nasyp na czarną kartkę szczyptę białego cukru, a obok szczyptę soli kuchennej. Pod lupą wyglądają niemal jak bliźniacy: oba proszki składają się z drobnych, błyszczących, przezroczystych kryształków. Łatwo byłoby pomyśleć, że w środku są zbudowane tak samo.

Wystarczy jednak prosty sprawdzian w myślach (albo pod okiem nauczyciela w pracowni): podgrzejmy oba proszki. Cukier w temperaturze ok. $186\ ^\circ\text{C}$ błyskawicznie topi się w płynny, złocisty karmel. Tymczasem sól kuchenna na rozgrzanej patelni, a nawet w najgorętszym domowym piekarniku ($250\ ^\circ\text{C}$), **ani drgnie**! Aby stopić sól, trzeba rozgrzać ją aż do **$801\ ^\circ\text{C}$** – to temperatura rozżarzonego węgla w piecu hutniczym!

Skąd bierze się ta gigantyczna różnica? Odpowiedź przynosi jedna z największych niespodzianek chemii: **w soli kuchennej w ogóle nie ma cząsteczek!**

## Wielka trójwymiarowa szachownica jonów

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: Szachownica jonów w krysztale soli
caption: 'Jony w dużym powiększeniu. W widoku przestrzennym kulki są pomniejszone, a pręciki pokazują tylko kierunki przyciągania – w prawdziwym krysztale jony się stykają.'
height: 440
params: { panel: jonowy, widok: warstwa, temperatura: 20, uderzenie: 0, rozmiar: '3' }
controls:
  - id: widok
    label: Widok
    type: choice
    value: warstwa
    options: [{ value: warstwa, label: jedna warstwa }, { value: siec, label: sieć w przestrzeni }]
  - { id: sasiedzi, label: Pokaż sąsiadów jednego jonu, type: toggle, value: false }
steps:
  - title: Plusy i minusy na przemian
    text: 'Jedna warstwa kryształu soli. Fioletowe kulki to kationy $\text{Na}^+$, zielone – aniony $\text{Cl}^-$. Stoją na przemian jak pola szachownicy: obok każdego plusa są same minusy.'
    state: { widok: warstwa, sasiedzi: false }
  - title: Dwa rozmiary jonów
    text: 'Kation sodu jest wyraźnie mniejszy od anionu chlorkowego. Małe jony wypełniają luki między dużymi – dzięki temu przeciwne ładunki są tak blisko siebie, jak tylko się da.'
    state: { widok: warstwa, sasiedzi: false }
  - title: Trzeci wymiar
    text: 'Takie warstwy leżą jedna na drugiej, przesunięte o jedno pole. Znaki zmieniają się na przemian także w górę i w głąb – to **sieć krystaliczna**. Widzisz jej mały wycinek.'
    state: { widok: siec, sasiedzi: false, rozmiar: '3' }
  - title: Sześciu sąsiadów
    text: 'Wybierz jeden kation w środku. Dotyka **6 anionów**: z lewej, z prawej, z góry, z dołu, z przodu i z tyłu. Każdego przyciąga tak samo mocno.'
    state: { widok: siec, sasiedzi: true, rozmiar: '3' }
  - title: Gdzie tu cząsteczka?
    text: 'Skoro kation ma sześciu jednakowych sąsiadów, nie da się wskazać jednej pary „$\text{NaCl}$”. W krysztale soli **nie ma cząsteczek** – jest jedna wielka sieć jonów.'
    state: { widok: siec, sasiedzi: true, rozmiar: '3' }
  - title: 'Co znaczy wzór NaCl?'
    text: 'Policz jony w warstwie: 10 kationów i 10 anionów. Wzór $\text{NaCl}$ podaje tylko ich **stosunek 1 : 1** – dlatego kryształ jako całość jest elektrycznie obojętny.'
    state: { widok: warstwa, sasiedzi: false }
parts:
  - id: kation
    name: 'Kation sodu Na⁺'
    text: 'Jon dodatni. Jest mniejszy od anionu chlorkowego (promień ok. 0,10 nm). W głębi kryształu otacza go 6 anionów.'
  - id: anion
    name: 'Anion chlorkowy Cl⁻'
    text: 'Jon ujemny, wyraźnie większy od kationu sodu (promień ok. 0,18 nm). W głębi kryształu otacza go 6 kationów.'
```

Z poprzedniej lekcji wiadomo, że kryształ cukru to kryształ molekularny – składa się z całych, osobnych cząsteczek sacharozy. W soli kuchennej (chlorku sodu, $\text{NaCl}$) budulec jest zupełnie inny. Zamiast obojętnych cząsteczek cały kryształek składa się z dwóch rodzajów elektrycznie naładowanych jonów:
- dodatnich **kationów sodu ($\text{Na}^+$)**,
- ujemnych **anionów chlorkowych ($\text{Cl}^-$)**.

Ładunki przeciwnego znaku silnie się przyciągają, i to **ze wszystkich stron naraz** – nie tylko z lewej i prawej, lecz także z przodu, z tyłu, z góry i z dołu. Z kolei jony tego samego znaku się odpychają, więc nie chcą stać tuż obok siebie.

Jak najlepiej ułożyć miliardy plusów i minusów, żeby każdy plus był jak najbliżej minusów i jak najdalej od innych plusów? Dokładnie jak na **trójwymiarowej szachownicy**! Kationy $\text{Na}^+$ i aniony $\text{Cl}^-$ stoją na przemian we wszystkich trzech kierunkach przestrzeni. Taki regularny, powtarzający się układ jonów nazywamy **siecią krystaliczną kryształu jonowego**.

Wewnątrz kryształu soli kuchennej panuje niezwykła symetria:
- każdy kation $\text{Na}^+$ dotyka bezpośrednio dokładnie **$6$ anionów $\text{Cl}^-$** (z lewej, z prawej, z przodu, z tyłu, z góry i z dołu),
- każdy anion $\text{Cl}^-$ dotyka bezpośrednio dokładnie **$6$ kationów $\text{Na}^+$**.

Zastanów się chwilę, co to oznacza! Jeśli jeden kation $\text{Na}^+$ przyciąga z identyczną siłą aż sześć sąsiednich anionów $\text{Cl}^-$, to **nie da się wskazać jednej pary**, która tworzyłaby osobną „cząsteczkę $\text{NaCl}$”. Całe ziarenko soli z solniczki jest jednym gigantycznym, spójnym układem naprzemiennych jonów.

```callout
kind: definicja
title: Kryształ jonowy
text: '**Kryształ jonowy** to ciało stałe zbudowane z kationów i anionów ułożonych naprzemiennie w regularnej, trójwymiarowej **sieci krystalicznej**. W krysztale jonowym nie występują osobne cząsteczki.'
```

Co w takim razie oznacza powszechnie znany wzór **$\text{NaCl}$**? Skoro w ziarenku soli siedzą biliony kationów $\text{Na}^+$ i biliony anionów $\text{Cl}^-$, nie piszemy przecież $\text{Na}_{1000000000}\text{Cl}_{1000000000}$! Wzór $\text{NaCl}$ podaje po prostu **najprostszy stosunek liczbowy jonów** w całej sieci: na każdy **$1$ kation $\text{Na}^+$** przypada dokładnie **$1$ anion $\text{Cl}^-$** (stosunek $1 : 1$). Dzięki temu łączny ładunek całego kryształu wynosi zero – sól jako całość jest elektrycznie obojętna.

```callout
kind: uwaga
title: Nie mów „cząsteczka soli kuchennej”!
text: 'Ponieważ w chlorku sodu nie istnieją wyodrębnione cząsteczki, w poprawnym języku chemicznym nie mówimy „cząsteczka $\text{NaCl}$”. Mówimy poprawnie: **kryształ soli kuchennej**, **związek jonowy $\text{NaCl}$** albo **sieć krystaliczna chlorku sodu**.'
```

## Jak budowa sieci tłumaczy trzy właściwości soli?

Najpiękniejsze w chemii jest to, że niewidzialna budowa mikroskopowa dokładnie wyjaśnia cechy, które widzimy gołym okiem. Trójwymiarowa szachownica jonów tłumaczy od razu aż trzy zjawiska:

1. **Sześcienny kształt kryształków:** Jony w sieci $\text{NaCl}$ ustawiają się w równych rzędach pod kątami prostymi ($90^\circ$). Gdy ten prostopadły wzór powtarza się miliony razy wzdłuż, wszerz i wzwyż, cały widoczny kryształ naturalnie rośnie w kształcie idealnego **sześcianu** (lub prostopadłościanu). Wystarczy przyjrzeć się pod lupą grubej soli kamiennej!
2. **Bardzo wysoka temperatura topnienia ($801\ ^\circ\text{C}$):** W lodzie czy cukrze przy topnieniu trzeba pokonać tylko słabe oddziaływania między osobnymi cząsteczkami. W soli każdy jon jest silnie przyciągany elektrostatycznie przez sześciu sąsiadów ze wszystkich stron. Dopiero w bardzo wysokiej temperaturze drgania jonów stają się tak gwałtowne, że sieć puszcza i sól zamienia się w ciecz.
3. **Kruchość:** Kawałek miedzianego drutu możesz wygiąć w kółko, ale duży kryształ soli przy uderzeniu młotkiem natychmiast pęka wzdłuż gładkich ścianek. Dlaczego tak się dzieje? Prześledź to krok po kroku!

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: Uderzenie młotkiem w kryształ soli
caption: 'Przesuwaj suwak powoli i patrz, które jony stają nad którymi. Strzałki na granicy warstw pokazują odpychanie.'
height: 440
params: { panel: jonowy, widok: warstwa, temperatura: 20, uderzenie: 0 }
controls:
  - { id: uderzenie, label: Uderzenie młotkiem, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
steps:
  - title: Stan spokoju
    text: 'Nieuszkodzony kryształ: nad każdym plusem stoi minus, nad każdym minusem plus. Sąsiednie warstwy mocno się przyciągają.'
    state: { uderzenie: 0 }
  - title: Młotek uderza w bok
    text: 'Uderzenie popycha dwie górne warstwy w prawo. Jony zaczynają się przesuwać względem dolnej części kryształu.'
    state: { uderzenie: 25 }
  - title: Jedno pole dalej
    text: 'Warstwy przesunęły się o jedno miejsce na szachownicy. Spójrz na granicę: plus stoi teraz nad plusem, minus nad minusem.'
    state: { uderzenie: 50 }
  - title: Odpychanie
    text: 'Jednakowe ładunki się **odpychają** – i to wzdłuż całej granicy naraz. Nic już nie trzyma górnej części przy dolnej.'
    state: { uderzenie: 50 }
    focus: plaszczyzna
  - title: Kryształ pęka
    text: 'Części kryształu odskakują od siebie wzdłuż równej płaszczyzny. Dlatego sól jest twarda, ale **krucha** – pęka, zamiast się wyginać.'
    state: { uderzenie: 100 }
  - title: Twoja kolej
    text: 'Cofnij suwak do zera i przesuwaj go po trochu. Przy jakim ustawieniu przyciąganie zamienia się w odpychanie?'
    state: { uderzenie: 0 }
parts:
  - id: kation
    name: 'Kation sodu Na⁺'
    text: 'Jon dodatni. Jest mniejszy od anionu chlorkowego (promień ok. 0,10 nm). W głębi kryształu otacza go 6 anionów.'
  - id: anion
    name: 'Anion chlorkowy Cl⁻'
    text: 'Jon ujemny, wyraźnie większy od kationu sodu (promień ok. 0,18 nm). W głębi kryształu otacza go 6 kationów.'
  - id: mlotek
    name: Młotek
    text: 'Uderza w bok kryształu i przesuwa część warstw względem pozostałych.'
  - id: plaszczyzna
    name: Granica przesuniętych warstw
    text: 'Tu po przesunięciu o jedno miejsce spotykają się jony tego samego znaku. Odpychanie rozrywa kryształ właśnie wzdłuż tej płaszczyzny.'
```

```steps
title: Dlaczego kryształ jonowy pęka przy uderzeniu?
steps:
  - icon: '🧱'
    title: 1. Stan spokoju – idealna szachownica
    text: 'W nieuszkodzonym krysztale każdy kation ($+$) stoi naprzeciwko anionu ($-$). Przyciąganie elektrostatyczne mocno spaja sąsiednie warstwy sieci.'
  - icon: '🔨'
    title: 2. Uderzenie – przesunięcie o jeden krok
    text: 'Silne uderzenie w krawędź kryształu przesuwa górną warstwę jonów w bok zaledwie o odległość jednego jonu.'
  - icon: '⚡'
    title: 3. Zderzenie jednakowych znaków
    text: 'Po przesunięciu o jedno oczko szachownicy wszystko się odwraca: kationy ($+$) stają dokładnie naprzeciwko kationów ($+$), a aniony ($-$) naprzeciwko anionów ($-$)!'
  - icon: '💥'
    title: 4. Gwałtowne odpychanie i pęknięcie
    text: 'Jednoimienne ładunki natychmiast odpychają się z ogromną siłą wzdłuż całej płaszczyzny. Kryształ rozpada się równo jak cięty nożem – dlatego kryształy jonowe są twarde, ale kruche.'
done: Teraz wiem, dlaczego sól jest jednocześnie twarda i krucha!
```

## Kryształ jonowy a kryształ molekularny – porównanie

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: 'Sól i lód na jednym termometrze'
caption: 'Ten sam suwak ogrzewa oba kryształy. Kryształ przełączasz przyciskami nad rysunkiem; na pełnym ekranie widać oba naraz. Rysunki są uproszczone: jedna warstwa, drobiny w dużym powiększeniu.'
height: 440
params: { panel: oba, widok: warstwa, uderzenie: 0, temperatura: -10 }
controls:
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 900, step: 10, value: -10, unit: '°C' }
steps:
  - title: Dwa kryształy, dwa budulce
    text: 'Sól: sieć **jonów** $\text{Na}^+$ i $\text{Cl}^-$. Lód: całe, obojętne **cząsteczki** $\text{H}_2\text{O}$. W mrozie oba kryształy są uporządkowane.'
    state: { temperatura: -10, zakladka: jonowy }
  - title: Temperatura pokojowa
    text: 'W $20\ ^\circ\text{C}$ lód dawno się stopił – wystarczyło pokonać słabe oddziaływania między cząsteczkami. Kryształ soli nawet nie drgnął.'
    state: { temperatura: 20, zakladka: molekularny }
  - title: Gorący piekarnik
    text: 'W $250\ ^\circ\text{C}$ woda jest już parą. A sól? Każdy jon wciąż trzyma sześciu sąsiadów – sieć stoi.'
    state: { temperatura: 250, zakladka: jonowy }
  - title: 'Dopiero 801 °C'
    text: 'Dopiero powyżej $801\ ^\circ\text{C}$ jony drgają tak mocno, że sieć puszcza i sól staje się cieczą. Nadal są to jony $\text{Na}^+$ i $\text{Cl}^-$ w stosunku $1 : 1$.'
    state: { temperatura: 810, zakladka: jonowy }
  - title: Twoja kolej
    text: 'Przesuwaj suwak od mrozu do żaru. Który kryształ poddaje się pierwszy i co dokładnie w nim puszcza?'
    state: { temperatura: -10, zakladka: molekularny }
parts:
  - id: kation
    name: 'Kation sodu Na⁺'
    text: 'Jon dodatni. Jest mniejszy od anionu chlorkowego (promień ok. 0,10 nm). W głębi kryształu otacza go 6 anionów.'
  - id: anion
    name: 'Anion chlorkowy Cl⁻'
    text: 'Jon ujemny, wyraźnie większy od kationu sodu (promień ok. 0,18 nm). W głębi kryształu otacza go 6 kationów.'
  - id: czasteczka-wody
    name: Cząsteczka wody
    text: 'Czerwony atom tlenu i dwa białe atomy wodoru połączone **mocnymi wiązaniami** (grube kreski). Cząsteczka zostaje cała w lodzie, w ciekłej wodzie i w parze. W prawdziwym lodzie sieć jest przestrzenna: wodór, który na rysunku nie ma sąsiada, trzyma cząsteczkę z warstwy obok.'
  - id: oddzialywania
    name: Oddziaływania między cząsteczkami
    text: 'Kropkowane linie: **słabe** przyciąganie między sąsiednimi cząsteczkami. To ono układa cząsteczki w ażurowe sześciokąty i to ono puszcza podczas topnienia.'
  - id: termometr
    name: Temperatura i stan skupienia
    text: 'Pod normalnym ciśnieniem lód topi się w $0\ ^\circ\text{C}$, a woda wrze w $100\ ^\circ\text{C}$.'
```

Zestawmy ze sobą oba rodzaje kryształów, które pojawiły się w tym rozdziale:

| Cecha | Kryształ molekularny | Kryształ jonowy |
|---|---|---|
| Drobiny budujące kryształ | całe, obojętne cząsteczki | kationy ($+$) i aniony ($-$) |
| Czy występują osobne cząsteczki? | **tak** | **nie** |
| Co utrzymuje kryształ w całości? | stosunkowo słabe oddziaływania między cząsteczkami | bardzo silne przyciąganie elektrostatyczne między jonami w całej sieci |
| Temperatura topnienia | zazwyczaj niska (np. lód $0\ ^\circ\text{C}$, cukier $186\ ^\circ\text{C}$) | zazwyczaj bardzo wysoka (np. $\text{NaCl}$ $801\ ^\circ\text{C}$) |
| Co oznacza wzór sumaryczny? | dokładny skład jednej cząsteczki (np. $\text{H}_2\text{O}$) | najprostszy stosunek liczbowy jonów w sieci (np. $\text{NaCl} \to 1 : 1$) |
| Przykłady substancji | lód ($\text{H}_2\text{O}$), cukier, suchy lód ($\text{CO}_2$), jod ($\text{I}_2$) | sól kuchenna ($\text{NaCl}$), bromek potasu ($\text{KBr}$), tlenek magnezu ($\text{MgO}$) |

```callout
kind: wskazowka
title: Domowe doświadczenie – wyhoduj własny sześcian soli!
text: 'Rozpuszczaj sól kuchenną w pół szklanki bardzo ciepłej wody, mieszając aż przestanie się rozpuszczać (powstanie roztwór nasycony). Przelej klarowny płyn do czystego słoiczka, przywiąż kawałek bawełnianej nitki do ołówka i połóż ołówek na brzegu słoika tak, by nitka wisiała w roztworze. Zostaw na spokojnym parapecie na kilka dni. W miarę parowania wody jony $\text{Na}^+$ i $\text{Cl}^-$ same ułożą się na nitce w regularne, sześcienne kryształki!'
```

```callout
kind: ciekawostka
title: Kopalnia soli w Wieliczce – miliardy ton sieci jonowych
text: 'Minerał budujący słynne polskie złoża w Wieliczce i Bochni to **halit** – naturalna sól kamienna, czyli kryształy chlorku sodu ($\text{NaCl}$). Kiedy miliony lat temu odparowało tam ciepłe morze, jony sodu i chloru ułożyły się w gigantyczne pokłady sieci jonowych. W muzeach geologicznych można oglądać naturalne przezroczyste sześciany halitu o krawędzi kilkunastu centymetrów!'
```

## Ćwiczenia i zadania

```match
title: Połącz fakt o krysztale soli kuchennej z jego wyjaśnieniem
pairs:
  - { left: 'sól topi się dopiero w 801 °C', right: 'jony w całej sieci są spięte silnym przyciąganiem elektrostatycznym' }
  - { left: 'ziarenka soli mają kształt małych sześcianów', right: 'kationy i aniony układają się naprzemiennie pod kątami prostymi' }
  - { left: 'kryształ soli pęka przy uderzeniu młotkiem', right: 'przesunięcie warstwy ustawia obok siebie jony tego samego znaku' }
  - { left: 'wzór NaCl nie oznacza jednej cząsteczki', right: 'informuje wyłącznie o stosunku liczbowym jonów 1 : 1 w sieci' }
  - { left: 'kryształ soli nie kopie prądem, choć ma jony', right: 'liczba ładunków dodatnich dokładnie równoważy liczbę ładunków ujemnych' }
```

```order
task: Ułóż we właściwej kolejności etapy wyjaśniające, dlaczego kryształ soli pęka po uderzeniu
items:
  - 'W nieuszkodzonej sieci kationy Na+ i aniony Cl- stoją naprzemiennie i silnie się przyciągają.'
  - 'Uderzenie przesuwa jedną warstwę sieci krystalicznej o długość jednego jonu w bok.'
  - 'Po przesunięciu naprzeciw siebie trafiają jony o jednakowych ładunkach (+ przy + oraz - przy -).'
  - 'Silne odpychanie elektrostatyczne rozrywa kryształ wzdłuż równej płaszczyzny.'
```

```reveal
title: Zadanie 1 – sąsiedzi w środku kryształu
prompt: 'Wyobraź sobie jeden wybrany anion chlorkowy ($\text{Cl}^-$) głęboko w środku kryształu soli kuchennej. Z iloma najbliższymi jonami sąsiaduje bezpośrednio i jakiego są one rodzaju? A czy anion na samej krawędzi lub narożniku kryształu ma tyle samo sąsiadów?'
hint: 'Pomyśl o sześciu kierunkach w przestrzeni: góra, dół, lewo, prawo, przód, tył.'
answer: 'Anion $\text{Cl}^-$ wewnątrz sieci sąsiaduje bezpośrednio z **$6$ kationami sodu ($\text{Na}^+$)** (po jednym w każdym z sześciu głównych kierunków). Jon leżący na ścianie, krawędzi lub w narożniku kryształu ma **mniej sąsiadów**, ponieważ z części stron sąsiaduje już z powietrzem (otoczeniem), a nie z kolejnymi jonami sieci.'
```

```reveal
title: Zadanie 2 – detektyw krystalografii
prompt: 'W laboratorium zbadano dwie nieznane, białe, krystaliczne substancje X i Y. Substancja X stopiła się w temperaturze $80\ ^\circ\text{C}$, a badania rentgenowskie wykazały, że składa się z osobnych, obojętnych zespołów atomów. Substancja Y nie stopiła się nawet w $600\ ^\circ\text{C}$, a jej wnętrze tworzy naprzemienna sieć ładunków dodatnich i ujemnych. Zaklasyfikuj X i Y jako kryształ molekularny albo jonowy.'
hint: 'Porównaj temperaturę topnienia oraz rodzaj drobin budujących obie sieci.'
answer: '**Substancja X** tworzy **kryształ molekularny** – świadczy o tym niska temperatura topnienia ($80\ ^\circ\text{C}$) oraz obecność osobnych, elektrycznie obojętnych cząsteczek. **Substancja Y** tworzy **kryształ jonowy** – jej sieć krystaliczną budują naprzemienne kationy i aniony spięte silnym przyciąganiem, co daje bardzo wysoką temperaturę topnienia.'
```

```reveal
title: Zadanie 3 – mikrofragment kryształu soli
prompt: 'Wyobraź sobie mikroskopijny sześcian wycięty z sieci soli kuchennej, który ma po $2$ jony wzdłuż każdej krawędzi ($2 \times 2 \times 2$ jony – łącznie $8$ jonów w narożnikach sześcianu). Ile w takim sześcianie jest kationów $\text{Na}^+$, a ile anionów $\text{Cl}^-$? Czy taki fragment jako całość jest elektrycznie obojętny?'
hint: 'Na każdej krawędzi znaki muszą się zmieniać na przemian: plus, minus, plus, minus.'
answer: 'W sześcianie $2 \times 2 \times 2$ jony układają się dokładnie na przemian: $4$ narożniki zajmują kationy $\text{Na}^+$, a pozostałe $4$ narożniki – aniony $\text{Cl}^-$. Łączny ładunek wynosi $4 \cdot (+1) + 4 \cdot (-1) = 0$, więc ten mikrofragment jest całkowicie **elektrycznie obojętny**, a stosunek jonów wynosi $4 : 4 = 1 : 1$.'
```

## Sprawdź się

```quiz
title: Sprawdź się – kryształ jonowy
questions:
  - question: 'Z jakich drobin zbudowany jest kryształ soli kuchennej (NaCl)?'
    options:
      - text: 'Z regularnej, trójwymiarowej sieci naprzemiennych kationów Na+ i anionów Cl-.'
        correct: true
      - text: 'Z osobnych, elektrycznie obojętnych cząsteczek NaCl.'
        feedback: 'To najczęstszy mit! W soli kuchennej nie ma wyodrębnionych cząsteczek NaCl – każdy jon należy do całej sieci.'
      - text: 'Z luźnej mieszaniny obojętnych atomów sodu i dwuatomowych cząsteczek chloru.'
        feedback: 'Obojętny sód to reaktywny metal, a chlor to trujący gaz. W soli znajdują się jony Na+ i Cl-.'
    explanation: 'Sól kuchenna jest związkiem jonowym: tworzy przestrzenną sieć krystaliczną kationów Na+ i anionów Cl-.'
  - question: 'Przez ile najbliższych jonów przeciwnego znaku otoczony jest jeden kation Na+ w głębi kryształu NaCl?'
    options:
      - text: 'przez 6 anionów Cl-'
        correct: true
      - text: 'przez dokładnie 1 anion Cl-'
        feedback: 'Gdyby otaczał go tylko 1 anion, mielibyśmy osobną parę. W przestrzeni 3D sąsiedzi stoją z 6 stron!'
      - text: 'przez 2 aniony Cl-'
        feedback: 'Policz wszystkie kierunki w przestrzeni trójwymiarowej: lewo, prawo, przód, tył, góra i dół.'
    explanation: 'W sieci chlorku sodu każdy jon w głębi kryształu ma dokładnie 6 najbliższych sąsiadów przeciwnego znaku.'
  - question: 'Co dokładnie oznacza wzór NaCl w odniesieniu do kryształu soli?'
    options:
      - text: 'Że w całym krysztale stosunek liczbowy kationów Na+ do anionów Cl- wynosi 1 : 1.'
        correct: true
      - text: 'Że cały kryształ składa się tylko z dwóch atomów.'
        feedback: 'Jedno ziarenko soli zawiera biliony jonów – wzór podaje jedynie ich najprostszy stosunek.'
      - text: 'Że jony sodu nie mają ładunku elektrycznego.'
        feedback: 'Jony w krysztale mają ładunki (+1 i -1), ale cała sieć jest elektrycznie obojętna dzięki stosunkowi 1 : 1.'
    explanation: 'Dla związków jonowych wzór sumaryczny określa najprostszy stosunek liczbowy kationów do anionów w sieci.'
  - question: 'Dlaczego sól kuchenna topi się dopiero w 801 °C, podczas gdy lód topi się już w 0 °C?'
    options:
      - text: 'Bo w soli trzeba przełamać bardzo silne przyciąganie między jonami w całej sieci, a w lodzie tylko słabsze oddziaływania między cząsteczkami.'
        correct: true
      - text: 'Bo atomy sodu są większe niż cząsteczki wody.'
        feedback: 'O wysokiej temperaturze topnienia decyduje przede wszystkim siła wiązań utrzymujących sieć, nie sam rozmiar drobin.'
      - text: 'Bo lód nie jest kryształem.'
        feedback: 'Lód jak najbardziej jest kryształem – ale kryształem molekularnym, a nie jonowym.'
    explanation: 'Przyciąganie elektrostatyczne między jonami w sieci krystalicznej jest znacznie silniejsze niż oddziaływania międzycząsteczkowe w lodzie.'
  - question: 'Co dzieje się w sieci jonowej soli w momencie silnego uderzenia młotkiem?'
    options:
      - text: 'Warstwy jonów przesuwają się, stawiając jednakowe ładunki naprzeciw siebie, co powoduje odpychanie i pęknięcie kryształu.'
        correct: true
      - text: 'Kryształ zgina się płynnie jak drut, bo jony przyciągają się jeszcze mocniej.'
        feedback: 'Zginają się metale, a kryształy jonowe są kruche i natychmiast pękają.'
      - text: 'Jony zamieniają się w obojętne atomy i sól odparowuje.'
        feedback: 'Uderzenie mechaniczne nie zamienia jonów w atomy – jedynie przesuwa warstwy sieci krystalicznej.'
    explanation: 'Przesunięcie warstwy o jedno położenie ustawia + przy + i - przy -, a odpychanie jednoimiennych ładunków rozszczepia kryształ.'
```

## Podsumowanie

- W soli kuchennej ($\text{NaCl}$) **nie ma osobnych cząsteczek** – cały kryształ jest jedną trójwymiarową **siecią krystaliczną** naprzemiennych kationów $\text{Na}^+$ i anionów $\text{Cl}^-$.
- W głębi kryształu $\text{NaCl}$ każdy kation otacza dokładnie **$6$ anionów**, a każdy anion otacza **$6$ kationów**.
- Wzór $\text{NaCl}$ podaje **najprostszy stosunek liczbowy jonów** ($1 : 1$), dzięki któremu cały kryształ jest elektrycznie obojętny.
- Regularna sieć jonowa wyjaśnia trzy cechy soli: **sześcienny kształt** kryształków, **bardzo wysoką temperaturę topnienia** ($801\ ^\circ\text{C}$) oraz **kruchość** (przesunięcie warstwy ustawia jednakowe ładunki naprzeciw siebie).
- **Kryształ molekularny** składa się z całych cząsteczek (niska temperatura topnienia), a **kryształ jonowy** z naprzemiennych kationów i anionów (wysoka temperatura topnienia).
