---
title: "Wnętrze atomu: jądro i chmura elektronowa"
requirements: ["3.1", "3.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego atom jest elektrycznie obojętny, choć w środku ma cząstki naładowane dodatnio i ujemnie,'
  - 'wymienisz trzy główne cząstki subatomowe (proton, neutron, elektron), wskażesz ich miejsce w atomie i przypiszesz im ładunek,'
  - 'opowiesz własnymi słowami, dlaczego wokół jądra mówimy o chmurze elektronowej, a nie o sztywnych torach jak u planet.'
keywords: [atom, jądro atomowe, proton, neutron, elektron, chmura elektronowa, cząstki subatomowe, ładunek elektryczny]
---

## Z czego jest zrobione „prawie nic”?

Wyobraź sobie kawałek zwykłej folii aluminiowej. Przecinasz go na pół, potem połówkę na ćwiartkę, potem na malutki kwadracik wielkości milimetra. Gdyby istniały mikroskopijne nożyczki, jak długo można by dzielić ten kawałek, żeby to wciąż było aluminium?

W końcu trafisz na jedną, niewyobrażalnie małą cegiełkę – **pojedynczy atom glinu**. Na szerokości ludzkiego włosa mieści się około pół miliona takich atomów ustawionych jeden obok drugiego!

A teraz największe zaskoczenie: gdyby powiększyć pojedynczy atom do rozmiarów wielkiego stadionu piłkarskiego, to jego środkowa część – **jądro atomowe** – miałaby wielkość **ziarnka piasku albo główki szpilki** leżącej na samym środku murawy. Cała reszta stadionu (boisko, trybuny, dach) to obszar zajmowany przez **chmurę elektronową**. I mimo że to ziarnko jest sto tysięcy razy mniejsze od całego atomu, to **ponad 99,9% całej masy atomu** siedzi właśnie w nim!

Skoro więc krzesło, biurko i nasza dłoń składają się z atomów, które w niemal stu procentach są „puste” między jądrem a obrzeżem, to dlaczego nie wpadamy przez podłogę? Odpowiedź kryje się w budowie atomu i w ładunkach cząstek, które w nim mieszkają.

Zanim rozbierzemy atom na części, popatrz na niego w trzech ujęciach.

```scene
model: chemia/atom-z-czastek
title: 'Atom: znany rysunek i to, co w nim nie gra'
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. To tylko model: jądro jest tu ogromnie powiększone, a cząstki policzysz dopiero w następnym modelu.'
height: 440
steps:
  - title: Tak atom rysuje się najczęściej
    text: 'W środku **jądro**, a wokół niego elektrony biegnące po torach, jak planety wokół Słońca. Ten rysunek jest wszędzie – na okładkach, w filmach, w logo. Jest wygodny, ale **nie pokazuje prawdy**.'
    state: { ksztalt: atom-orbity }
  - title: Bliżej prawdy – chmura
    text: 'Elektron nie ma toru. Zamiast linii jest mgiełka: tam, gdzie jest gęsta, elektron bywa często, a tam, gdzie rzadka – rzadko. To właśnie **chmura elektronowa**.'
    state: { ksztalt: atom-chmura }
  - title: W samym środku – jądro
    text: 'Jądro z bliska: żółtozielone kulki to **protony**, jasne – **neutrony**. Są ściśnięte razem i to w nich skupia się prawie cała masa atomu.'
    state: { ksztalt: atom-jadro }
```

## Dwie części atomu i trzy cząstki subatomowe

```scene
model: chemia/budowa-atomu-i-izotopy
title: Zajrzyj do wnętrza atomu
caption: 'Model umowny: nie zachowuje skali (włącz „Prawdziwa skala”), a niebieskie kropki pokazują tylko liczbę elektronów, nie ich tory. Protony i neutrony ułożyliśmy płasko, żeby dało się je policzyć.'
height: 440
params: { protony: 6, neutrony: 6, elektrony: 6, zapis: false }
controls:
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: nic
    options:
      - { value: nic, label: wszystko }
      - { value: protony, label: protony }
      - { value: neutrony, label: neutrony }
      - { value: elektrony, label: elektrony }
  - { id: skala, label: Prawdziwa skala, type: toggle, value: false }
steps:
  - title: Atom węgla z bliska
    text: 'Atom ma dwie części: w środku małe **jądro atomowe**, a wokół niego rozmytą **chmurę elektronową**. Na razie tylko popatrz – zaraz rozbierzemy go na cząstki.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: nic, skala: false }
  - title: Protony
    text: 'Różowe kulki z plusem to **protony**. Każdy ma ładunek $+1$. W jądrze węgla jest ich $6$ – policz.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: protony, skala: false }
  - title: Neutrony
    text: 'Szare kulki to **neutrony**. Siedzą w jądrze razem z protonami, ale ich ładunek wynosi $0$. Tu też jest ich $6$.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: neutrony, skala: false }
  - title: Elektrony w chmurze
    text: 'Niebieskie kropki to **elektrony**, każdy o ładunku $-1$. Nie krążą po torach jak planety: kropki mówią tylko, ile ich jest, a mgiełka pokazuje, gdzie bywają najczęściej.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: elektrony, skala: false }
  - title: Plusy i minusy się znoszą
    text: 'Spójrz na bilans obok: protony dają $+6$, elektrony $-6$, razem $0$. Dlatego cały atom jest **elektrycznie obojętny**.'
    focus: ladunek
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: nic, skala: false }
  - title: Po co neutrony?
    text: 'To jądro helu, z którego zabraliśmy neutrony. Zostały dwa protony, a plus odpycha plus – przeczytaj komunikat pod rysunkiem. Dodaj przyciskiem **+** dwa neutrony i zobacz, co się zmieni.'
    state: { protony: 2, neutrony: 0, elektrony: 2, wyroznij: nic, skala: false }
  - title: Prawdziwa skala
    text: 'Na rysunku jądro jest ogromne, żeby było je widać. Naprawdę atom jest około $100\,000$ razy większy od jądra – nawet ta kropka w środku jest o wiele za duża.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: nic, skala: true }
  - title: Twoja kolej
    text: 'To jądro sodu: $11$ protonów i $12$ neutronów, ale elektronów jest za mało. Dodawaj elektrony, aż ładunek wyniesie $0$. Potem dodaj jeden neutron – czy ładunek się zmienił?'
    state: { protony: 11, neutrony: 12, elektrony: 8, wyroznij: nic, skala: false }
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Maleńkie centrum atomu zbudowane z protonów i neutronów. Skupia prawie całą masę atomu i zawsze ma ładunek dodatni.'
  - id: chmura
    name: Chmura elektronowa
    text: 'Obszar wokół jądra, w którym przebywają elektrony. Niebieskie kropki pokazują tylko, **ile** ich jest – elektron nie ma wyznaczonego toru. Chmura jest gęstsza bliżej jądra.'
  - id: proton
    name: Protony
    text: 'Różowe kulki w jądrze, każda o ładunku $+1$. Przyciski zmieniają ich liczbę – a razem z nią pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki w jądrze, ładunek $0$. Dodają masy i pomagają utrzymać protony razem, ale nie zmieniają ani ładunku, ani pierwiastka.'
  - id: elektron
    name: Elektrony
    text: 'Niebieskie kropki w chmurze, każda o ładunku $-1$. Tylko ich liczbę atom zmienia w zjawiskach chemicznych.'
  - id: ladunek
    name: Bilans ładunku
    text: 'Ładunek protonów i ładunek elektronów dodane do siebie. Wynik $0$ to atom obojętny, wynik dodatni – kation, ujemny – anion.'
```

Każdy atom składa się z dwóch zupełnie różnych części:

1. **Jądro atomowe** – maleńkie, niesamowicie gęste centrum atomu. Siedzą w nim dwa rodzaje ciężkich cząstek: **protony** i **neutrony**.
2. **Chmura elektronowa** – rozległy obszar wokół jądra, w którym poruszają się leciutkie **elektrony**.

Cząstki budujące atom – proton, neutron i elektron – nazywamy **cząstkami subatomowymi** (przedrostek *sub-* znaczy „poniżej”, czyli mniejsze od całego atomu).

```callout
kind: definicja
title: Atom
text: '**Atom** to elektrycznie obojętny układ złożony z dodatnio naładowanego **jądra atomowego** (zbudowanego z protonów i neutronów) oraz otaczającej je ujemnie naładowanej **chmury elektronowej**.'
```

Najważniejszą cechą, po której odróżniamy te trzy cząstki, jest ich **ładunek elektryczny**. Co to właściwie znaczy? Ładunek to podstawowa właściwość cząstki, która decyduje o tym, czy cząstki się przyciągają, odpychają, czy w ogóle na siebie nie działają siłą elektryczną:
- **Ładunki przeciwne** (`+` i `-`) **przyciągają się**.
- **Ładunki tego samego znaku** (`+` i `+` albo `-` i `-`) **odpychają się**.
- Cząstka o ładunku **zero** nie reaguje na siłę elektryczną – ani nie przyciąga, ani nie odpycha się elektrycznie.

Zestawmy wszystkie trzy cząstki subatomowe w jednej przejrzystej tabeli. W chemii ładunek podajemy najczęściej jako **ładunek względny** (czyli wielokrotność ładunku jednego protonu), a masę w maleńkich jednostkach zwanych **unitami** ($\text{u}$).

| Cząstka subatomowa | Zapis symboliczny | Gdzie się znajduje? | Ładunek względny | Przybliżona masa |
|---|---|---|---|---|
| **Proton** | $\text{p}^+$ | w jądrze atomowym | $+1$ (dodatni) | ok. $1\ \text{u}$ (ciężki) |
| **Neutron** | $\text{n}^0$ | w jądrze atomowym | $0$ (obojętny) | ok. $1\ \text{u}$ (ciężki) |
| **Elektron** | $\text{e}^-$ | w chmurze elektronowej | $-1$ (ujemny) | ok. $\frac{1}{1840}\ \text{u}$ (prawie nic nie waży) |

```callout
kind: ciekawostka
title: Jak lekki jest elektron?
text: 'Proton i neutron mają niemal identyczną masę, natomiast elektron jest od nich około **1840 razy lżejszy**. To tak, jakby na jednej szalce wagi położyć średniej wielkości samochód osobowy (proton), a na drugiej jeden kubek z herbatą (elektron)! Dlatego w większości obliczeń masę elektronów można po prostu pominąć – o masie atomu decyduje niemal wyłącznie jądro.'
```

## Dlaczego cały atom jest elektrycznie obojętny?

W każdym atomie protony z jądra przyciągają ujemne elektrony – dzięki temu chmura elektronowa trzyma się blisko jądra i atom się nie rozpada. Dlaczego jednak zwykły kawałek kredy, miedziany drut albo kropla wody nie „kopią” prądem i nie przyciągają wszystkiego jak naelektryzowany balon?

Prześledźmy to krok po kroku na przykładzie atomu węgla, który ma w jądrze 6 protonów i 6 neutronów.

```derivation
title: Bilans ładunku w atomie węgla
intro: 'Dane: atom węgla ma $6$ protonów, $6$ neutronów i $6$ elektronów. Szukane: łączny ładunek atomu.'
task: '\text{ładunek atomu} = \text{ładunek jądra} + \text{ładunek elektronów}'
idea: 'Ładunek atomu to suma ładunków wszystkich jego cząstek: każdy proton daje $+1$, każdy elektron $-1$, a neutron $0$. Liczymy osobno plusy w jądrze i minusy w chmurze elektronowej, a potem je dodajemy.'
steps:
  - eq: '6 \cdot (+1) + 6 \cdot 0 = +6'
    op: 'Teraz ładunek chmury elektronowej'
    why: 'Neutrony nic nie dodają, bo nie mają ładunku. Cały ładunek jądra pochodzi od protonów – dlatego jądro jest zawsze dodatnie.'
  - eq: '6 \cdot (-1) = -6'
    op: 'Dodajemy ładunek jądra i ładunek elektronów'
    why: 'Elektron ma ładunek tej samej wielkości co proton, tylko ujemny. Każdy elektron znosi więc jeden proton – sześć minusów znosi sześć plusów.'
  - eq: '(+6) + (-6) = 0'
final: '\text{ładunek atomu węgla} = 0'
result: 'W każdym obojętnym atomie **liczba protonów jest dokładnie równa liczbie elektronów**. Neutrony nie wpływają na ładunek, ponieważ same mają ładunek równy zero.'
```

```callout
kind: zapamietaj
title: Złota zasada atomu
text: 'W każdym atomie: **liczba protonów = liczba elektronów**. Proton ma ładunek $+1$, elektron ma ładunek $-1$, a neutron ma ładunek $0$. Dzięki temu łączny ładunek całego atomu zawsze wynosi **$0$** – atom jest **elektrycznie obojętny**.'
```

Po co więc w jądrze w ogóle siedzą **neutrony**, skoro nie mają żadnego ładunku? Pomyśl przez chwilę: w jądrze węgla aż 6 dodatnich protonów jest ściśniętych w jednym punkcie! Ładunki dodatnie okropnie się odpychają. Neutrony działają jak dodatkowy „klej jądrowy” (przyciągają protony potężnym oddziaływaniem jądrowym, a same się elektrycznie nie odpychają) – pomagają utrzymać jądro w całości i dodają mu masy. (Jedynym powszechnym wyjątkiem jest najprostszy atom wodoru, który ma tylko 1 proton, więc nie ma się od czego odpychać i nie potrzebuje neutronu.)

## Chmura elektronowa, a nie małe planety

Na starych rysunkach i logotypach atom często przypomina miniaturowy Układ Słoneczny: w środku jądro jak Słońce, a wokół niego po cienkich, wydeptanych pętelkach krążą kuleczki-elektrony jak planety. Ten obraz pomaga zapamiętać, że jądro jest w środku, ale **w rzeczywistości elektrony wcale tak się nie zachowują**.

Dlaczego współcześni chemicy i fizycy mówią o **chmurze elektronowej**, a nie o planetarnych torach?

- Elektron nie porusza się po sztywnej nitce z wyraźną ścieżką. W skali atomu przyroda rządzi się prawami mechaniki kwantowej: nie potrafimy wskazać dokładnego toru lotu elektronu, potrafimy za to określić **obszar przestrzeni, w którym elektron pojawia się najczęściej**.
- Elektron nie jest twardą kuleczką pędzącą po kółku. W skali atomu zachowuje się raczej jak rozmyta fala, która „wypełnia” przestrzeń wokół jądra. Dlatego rysujemy go jako mgiełkę – gęstszą tam, gdzie elektron najłatwiej wykryć, i coraz rzadszą dalej od jądra.
- I tu wracamy do zagadki z początku lekcji! Kiedy kładziesz dłoń na drewnianym biurku, jądra atomów z dłoni wcale nie dotykają jąder atomów z blatu. Zbliżają się do siebie zewnętrzne, **ujemnie naładowane chmury elektronowe** Twojej dłoni i biurka. Ponieważ minus odpycha minus, chmury stawiają potężny opór – dlatego biurko wydaje się twarde, a my nie zapadamy się pod podłogę!

```callout
kind: uwaga
title: Jądro to nie chmura, a chmura to nie powietrze!
text: 'Łatwo pomylić, gdzie siedzą poszczególne cząstki. Zapamiętaj prosty podział: w **jądrze** mieszkają tylko ciężkie cząstki na „p” i „n” (**p**rotony i **n**eutrony). **Elektrony** nigdy nie siedzą w jądrze – tworzą **chmurę elektronową** wokół niego.'
```

## Jak ludzie zajrzeli do środka atomu?

Jeszcze na początku XIX wieku naukowcy sądzili, że atom to po prostu lita, niepodzielna kulka – trochę jak bilardowa bila. Odkrywanie jego prawdziwego wnętrza zajęło ponad sto lat genialnych eksperymentów.

```timeline
title: Jak odkryto wnętrze atomu
events:
  - year: 1803
    label: 'John Dalton – niepodzielna kulka'
    text: 'Angielski chemik ogłasza pierwszą naukową teorię atomistyczną: materia składa się z maleńkich atomów, a każdy pierwiastek ma własny rodzaj atomów. Dalton uważa je jeszcze za jednolite, niepodzielne kule.'
  - year: 1897
    label: 'Joseph J. Thomson – odkrycie elektronu'
    text: 'Thomson bada promienie w szklanej rurze próżniowej i odkrywa, że atomy kryją w sobie znacznie lżejsze cząstki o ładunku ujemnym – elektrony. Okazuje się, że atom da się podzielić!'
  - year: 1911
    label: 'Ernest Rutherford – odkrycie jądra'
    text: 'Zespół Rutherforda ostrzeliwuje cieniutką złotą folię dodatnimi cząstkami. Prawie wszystkie przelatują prosto na wylot, ale nieliczne odbijają się jak od ściany! Wniosek: atom jest w większości pusty, a cała jego dodatnia masa skupia się w maleńkim jądrze.'
  - year: 1932
    label: 'James Chadwick – odkrycie neutronu'
    text: 'Chadwick wykazuje istnienie w jądrze elektrycznie obojętnych neutronów. Od tego momentu znamy komplet trzech podstawowych cząstek budujących każdy atom.'
```

## Ćwiczenia praktyczne

Sprawdź w praktyce, jak dobrze poruszasz się po wnętrzu atomu.

```match
title: Połącz pojęcie z właściwym opisem
pairs:
  - { left: 'proton', right: 'ciężka cząstka w jądrze atomowym o ładunku dodatnim (+1)' }
  - { left: 'neutron', right: 'ciężka cząstka w jądrze atomowym o ładunku równym zero' }
  - { left: 'elektron', right: 'bardzo lekka cząstka o ładunku ujemnym (−1) tworząca chmurę wokół jądra' }
  - { left: 'jądro atomowe', right: 'maleńkie, dodatnio naładowane centrum skupiające niemal całą masę atomu' }
  - { left: 'chmura elektronowa', right: 'obszar wokół jądra, w którym z dużym prawdopodobieństwem przebywają elektrony' }
```

```reveal
title: Zadanie 1 – Tajemniczy atom z balonu
prompt: 'Pewien elektrycznie obojętny atom (gazu używanego do napełniania balonów unoszących się pod sufitem) ma w jądrze $2$ protony i $2$ neutrony. a) Jaki jest łączny ładunek samego jądra tego atomu? b) Ile elektronów znajduje się w chmurze elektronowej tego atomu? c) Jaki jest łączny ładunek całego atomu?'
hint: 'Neutrony mają ładunek $0$, więc o ładunku jądra decydują wyłącznie protony. W obojętnym atomie liczba elektronów równa się liczbie protonów.'
intro: 'Dane: $2$ protony, $2$ neutrony, atom obojętny. Szukane: ładunek jądra, liczba elektronów, ładunek atomu.'
idea: 'Liczymy jak w atomie węgla: proton to $+1$, neutron $0$, elektron $-1$. Atom jest obojętny, gdy plusów w jądrze i minusów w chmurze jest tyle samo.'
parts:
  - label: 'a) Ładunek jądra'
    steps:
      - eq: '2 \cdot (+1) + 2 \cdot 0 = +2'
        op: 'Odczytujemy ładunek jądra'
        why: 'Neutrony nie mają ładunku, więc cały ładunek jądra dają dwa protony.'
    final: '\text{ładunek jądra} = +2'
  - label: 'b) Liczba elektronów'
    task: '\text{ładunek jądra} + \text{ładunek elektronów} = 0'
    steps:
      - eq: '(+2) + \text{ładunek elektronów} = 0'
        op: 'Elektrony muszą dać razem $-2$'
        why: 'Atom jest obojętny, więc minusy w chmurze muszą dokładnie zrównoważyć dwa plusy w jądrze. Każdy elektron to $-1$, więc potrzeba dwóch elektronów.'
      - eq: '2 \cdot (-1) = -2'
    final: '\text{liczba elektronów} = 2'
  - label: 'c) Ładunek całego atomu'
    steps:
      - eq: '(+2) + (-2) = 0'
        op: 'Plusy i minusy się znoszą'
        why: 'Dwa protony w jądrze i dwa elektrony w chmurze mają ładunki tej samej wielkości, ale przeciwnych znaków – razem dają zero.'
    final: '\text{ładunek atomu} = 0'
result: 'Atom o $2$ protonach w jądrze to atom **helu**.'
```

```reveal
title: Zadanie 2 – Skala atomu w klasie
prompt: 'Średnica atomu jest około $100\,000$ razy większa niż średnica jego jądra. Wyobraź sobie, że budujesz w szkole model atomu, w którym rolę jądra gra szklana kulka o średnicy $1\ \text{cm}$. Jaką średnicę musiałaby mieć chmura elektronowa w tym modelu? Czy zmieściłaby się w klasie lekcyjnej?'
hint: 'Pomnóż $1\ \text{cm}$ przez $100\,000$, a potem zamień centymetry na metry ($100\ \text{cm} = 1\ \text{m}$).'
intro: 'Dane: jądro w modelu ma średnicę $1\ \text{cm}$, atom jest $100\,000$ razy większy od jądra. Szukane: średnica chmury elektronowej w modelu.'
idea: 'Model powiększa wszystko tyle samo razy, więc chmura elektronowa musi być $100\,000$ razy większa od kulki. Wynik w centymetrach to ogromna liczba – zamieniamy go na metry i kilometry, żeby porównać go z klasą.'
steps:
  - eq: '1\ \text{cm} \cdot 100\,000 = 100\,000\ \text{cm}'
    op: 'Zamieniamy na metry – dzielimy przez $100$'
    why: '$1\ \text{m} = 100\ \text{cm}$, więc metrów jest $100$ razy mniej niż centymetrów. Większa jednostka – mniejsza liczba, ale ta sama długość.'
  - eq: '100\,000\ \text{cm} = 1000\ \text{m}'
    op: 'Zamieniamy na kilometry – dzielimy przez $1000$'
    why: 'W jednym kilometrze mieści się $1000$ metrów – nasz wynik to dokładnie jeden taki kilometr.'
  - eq: '1000\ \text{m} = 1\ \text{km}'
final: '\text{średnica chmury elektronowej} = 1\ \text{km}'
result: 'Taki model nie zmieściłby się nie tylko w klasie, ale nawet w całej szkole ani na boisku – objąłby sporą część dzielnicy lub wsi.'
```

```reveal
title: Zadanie 3 – Wyłap błąd w notatce
prompt: 'W zeszycie pojawiło się zdanie: „Atom sodu ma w jądrze 11 protonów, 12 neutronów i 11 elektronów, więc jest obojętny, a elektrony odpowiadają za połowę jego masy”. Znajdź w tym zdaniu **dwa błędy merytoryczne** i zapisz poprawną wersję.'
answer: 'Błąd 1: **elektrony nie znajdują się w jądrze atomowym**, lecz tworzą **chmurę elektronową wokół jądra** (w jądrze są tylko protony i neutrony). Błąd 2: **elektrony nie odpowiadają za połowę masy atomu** – są prawie $2000$ razy lżejsze od protonów i neutronów, więc niemal cała masa atomu skupia się w jądrze. Poprawna wersja: „Atom sodu ma w jądrze 11 protonów i 12 neutronów, a w otaczającej jądro chmurze elektronowej 11 elektronów; atom jest elektrycznie obojętny, a niemal cała jego masa skupia się w jądrze”.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: wnętrze atomu'
questions:
  - question: 'Z jakich cząstek składa się jądro atomowe?'
    options:
      - text: 'z protonów i neutronów'
        correct: true
      - text: 'z protonów i elektronów'
        feedback: 'Elektrony nie siedzą w jądrze – tworzą chmurę elektronową wokół jądra!'
      - text: 'wyłącznie z protonów'
        feedback: 'W jądrach (poza najprostszym wodorem) obok protonów znajdują się także elektrycznie obojętne neutrony.'
      - text: 'z neutronów i elektronów'
        feedback: 'Jądro musi mieć ładunek dodatni, więc nie może być zbudowane bez protonów, a elektrony tworzą chmurę wokół jądra.'
  - question: 'Które zestawienie prawidłowo przypisuje ładunki elektryczne cząstkom subatomowym?'
    options:
      - text: 'proton: +1, neutron: 0, elektron: −1'
        correct: true
      - text: 'proton: +1, neutron: −1, elektron: 0'
        feedback: 'Nazwa „neutron” pochodzi od słowa „neutralny” (obojętny) – to neutron ma ładunek 0, a elektron ma ładunek ujemny!'
      - text: 'proton: −1, neutron: 0, elektron: +1'
        feedback: 'Znaki protonu i elektronu zostały tu zamienione – proton jest dodatni (+1), a elektron ujemny (−1).'
      - text: 'proton: 0, neutron: +1, elektron: −1'
        feedback: 'Proton ma ładunek dodatni (+1), natomiast neutron jest elektrycznie obojętny (0).'
  - question: 'Obojętny atom tlenu ma w jądrze 8 protonów i 8 neutronów. Ile elektronów znajduje się w jego chmurze elektronowej?'
    options:
      - text: '8 elektronów'
        correct: true
      - text: '16 elektronów'
        feedback: 'Neutrony nie mają ładunku, więc nie trzeba ich równoważyć elektronami! Liczba elektronów w atomie równa się wyłącznie liczbie protonów.'
      - text: '0 elektronów'
        feedback: 'Bez elektronów atom nie byłby elektrycznie obojętny – miałby ładunek +8.'
      - text: '4 elektrony'
        feedback: '4 elektrony dałyby ładunek −4, który nie zrównoważyłby ładunku +8 pochodzącego od 8 protonów.'
  - question: 'Gdzie skupiona jest niemal cała masa atomu?'
    options:
      - text: 'w jądrze atomowym'
        correct: true
      - text: 'w chmurze elektronowej'
        feedback: 'Chmura elektronowa zajmuje prawie całą objętość atomu, ale elektrony są blisko 1840 razy lżejsze od protonów i neutronów!'
      - text: 'równo po połowie w jądrze i w chmurze elektronowej'
        feedback: 'Ponad 99,9% masy atomu stanowią protony i neutrony znajdujące się w jądrze.'
      - text: 'tylko w neutronach'
        feedback: 'Protony i neutrony mają niemal taką samą masę, więc wspólnie tworzą masę jądra.'
  - question: 'Dlaczego współczesny model atomu opisuje otoczenie jądra jako chmurę elektronową, a nie sztywne orbity planetarne?'
    options:
      - text: 'ponieważ elektrony nie biegną po ściśle wyznaczonych torach, lecz możemy określić obszar przestrzeni, w którym najczęściej przebywają'
        correct: true
      - text: 'ponieważ elektrony są gazem podobnym do chmur burzowych na niebie'
        feedback: 'Słowo „chmura” jest obrazowym porównaniem rozkładu prawdopodobieństwa, a nie dosłowną mgłą z kropelek wody.'
      - text: 'ponieważ elektrony stoją nieruchomo przyklejone do jądra'
        feedback: 'Elektrony są w ciągłym ruchu wokół jądra, daleko od samego jądra w porównaniu z jego rozmiarami.'
      - text: 'ponieważ chmura elektronowa zawiera także protony'
        feedback: 'Protony zawsze pozostają wyłącznie w jądrze atomowym.'
```

## Podsumowanie

- **Atom** składa się z maleńkiego, bardzo gęstego **jądra atomowego** w środku oraz rozległej **chmury elektronowej** wokół niego.
- W jądrze atomowym znajdują się ciężkie **protony** (ładunek $+1$) oraz **neutrony** (ładunek $0$); tam skupia się niemal cała masa atomu.
- W **chmurze elektronowej** poruszają się prawie 1840 razy lżejsze **elektrony** (ładunek $-1$), które nadają atomowi jego rozmiar.
- Każdy atom jest **elektrycznie obojętny** (ładunek łączny $0$), ponieważ ma dokładnie tyle samo protonów co elektronów.
- Chmura elektronowa oznacza obszar przestrzeni, w którym z dużym prawdopodobieństwem przebywają elektrony – nie krążą one po sztywnych torach jak planety.
