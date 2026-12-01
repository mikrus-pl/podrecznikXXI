---
title: "Jak powstaje obraz w lustrze?"
requirements: ["IX.5", "IX.12.a"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz za pomocą konstrukcji biegu promieni, dlaczego widzimy obraz przedmiotu „za lustrem”,'
  - 'wymienisz cechy obrazu powstającego w zwierciadle płaskim (pozorny, prosty, tej samej wielkości, symetryczny),'
  - 'wytłumaczysz, dlaczego lustro zamienia oś przód–tył, a nie górę z dołem,'
  - 'rozwiążesz zagadkę minimalnej wysokości lustra potrzebnego do zobaczenia całej sylwetki.'
keywords: [zwierciadło płaskie, obraz pozorny, bieg promieni, przedłużenie promieni, symetria lustrzana]
---

## Kto siedzi za szybą?

Gdy małe kocię albo szczeniak pierwszy raz zobaczy lustro, często próbuje zajrzeć za jego krawędź, żeby powąchać „drugiego zwierzaka”. Z punktu widzenia oczu sprawa wygląda przecież absolutnie przekonująco: po drugiej stronie tafli znajduje się dokładna kopia całego pokoju, i to w idealnej głębi!

A przecież dobrze wiesz, że za lustrem w łazience jest tylko twarda ściana z cegieł. Żaden promień światła przez lustro nie przechodzi. Dlaczego więc nasz mózg uparcie widzi przedmioty „za lustrem”?

## Mózg prostuje promienie: konstrukcja obrazu krok po kroku

Tajemnica obrazu w **zwierciadle płaskim** (czyli zwykłym płaskim lustrze) opiera się na dwóch faktach:
1. Światło odbija się od lustra zgodnie z prawem odbicia ($\beta = \alpha$).
2. Nasz mózg od narodzin przyzwyczaił się, że światło biegnie **po linii prostej**. Gdy do oka wpadają promienie odbite od lustra, mózg nie wie, że po drodze odbiły się od lustra – **przedłuża je po liniach prostych w głąb lustra** i „widzi” przedmiot tam, gdzie te przedłużenia się spotykają!

Prześledźmy konstrukcję obrazu jednego świecącego punktu $A$ (na przykład czubka płomienia świeczki) postawionego przed pionowym lustrem.

```scene
model: fizyka/obraz-w-lustrze
title: Skąd się bierze obraz za lustrem?
caption: Przejdź kroki konstrukcji, a potem przesuń świeczkę (przeciągnij ją albo użyj suwaka). Oko narysowaliśmy w powiększeniu.
height: 460
params: { tryb: swieczka }
controls:
  - { id: d, label: Odległość świeczki od lustra d, type: slider, min: 10, max: 40, step: 1, value: 30, unit: cm }
  - { id: wiecej, label: Więcej promieni z A, type: toggle, value: false }
steps:
  - title: Dwa promienie z płomienia
    text: Czubek płomienia $A$ świeci we wszystkie strony. Wybieramy dwa promienie, które trafiają w lustro w dwóch różnych punktach.
    state: { pokaz: 1, d: 30, wiecej: false }
  - title: Prawo odbicia
    text: 'W obu punktach normalna jest pozioma, bo lustro stoi pionowo. Każdy promień odbija się tak, że $\beta = \alpha$ (zielone łuki), i oba wpadają do oka – lekko się rozchodząc.'
    state: { pokaz: 2, d: 30 }
  - title: Przedłużenia za lustro
    text: Oko nie wie, że światło się odbiło. Przedłużamy odbite promienie prosto, w głąb lustra – **linią przerywaną**, bo tam światło naprawdę nie biegnie.
    state: { pokaz: 3, d: 30 }
  - title: Obraz A′
    text: 'Przedłużenia przecinają się w punkcie $A''$. Leży on dokładnie naprzeciwko $A$, tak samo daleko za lustrem: $30\ \text{cm}$ przed i $30\ \text{cm}$ za.'
    state: { pokaz: 4, d: 30 }
  - title: Więcej promieni, ten sam punkt
    text: Weźmy pięć promieni z $A$. Każdy odbija się w inną stronę, ale przedłużenia wszystkich spotykają się w tym samym punkcie $A'$.
    state: { pokaz: 4, d: 30, wiecej: true }
  - title: Cała świeczka
    text: Tak samo konstruujemy obraz podstawy $B$. Obraz całej świeczki stoi prosto, ma tę samą wysokość i jest tak samo daleko za lustrem.
    state: { pokaz: 5, d: 30, wiecej: false }
  - title: Twoja kolej
    text: Przesuń świeczkę bliżej lustra i dalej. Obserwuj obraz – zawsze jest w odległości $d$ za lustrem, więc od świeczki dzieli go $2d$.
    state: { pokaz: 5 }
parts:
  - id: swieczka
    name: Świeczka
    text: Przedmiot. Punkt $A$ to czubek płomienia, $B$ – podstawa. Możesz ją przeciągać.
  - id: lustro
    name: Lustro płaskie
    text: Stoi pionowo. Kreski z prawej strony oznaczają jego tył – tam nie dociera światło od świeczki.
  - id: oko
    name: Oko
    text: Patrzy w lustro. Widzi świeczkę w kierunku, z którego wpadają do niego odbite promienie.
  - id: promienie
    name: Promienie
    text: Prawdziwa droga światła – od płomienia do lustra i od lustra do oka.
  - id: normalne
    name: Normalne
    text: 'Linie prostopadłe do lustra w punktach padania. Kąt odbicia jest równy kątowi padania.'
  - id: przedluzenia
    name: Przedłużenia promieni
    text: Linie przerywane za lustrem. Pokazują, skąd – według oka – przychodzi światło.
  - id: obraz
    name: Obraz pozorny
    text: Powstaje na przecięciu przedłużeń, nie samych promieni. Nie da się go złapać na kartce za lustrem.
  - id: odleglosci
    name: Odległości
    text: Przedmiot jest $d$ przed lustrem, obraz – $d$ za lustrem.
```

```steps
title: Konstrukcja obrazu w zwierciadle płaskim
steps:
  - icon: 🕯️
    title: Wybieramy dwa promienie z punktu A
    text: Z płomienia świeczki $A$ światło rozchodzi się we wszystkie strony. Wybieramy na rysunku dwa różne promienie, które biegną z punktu $A$ i padają na powierzchnię lustra w dwóch punktach.
  - icon: 📐
    title: Stosujemy prawo odbicia
    text: W obu punktach padania rysujemy normalne i odbijamy oba promienie tak, aby kąt odbicia był równy kątowi padania ($\beta = \alpha$). Oba odbite promienie biegną rozbieżnie w stronę oka.
  - icon: ➖
    title: Przedłużamy odbite promienie za lustro
    text: Rysujemy **linią przerywaną** przedłużenia obu odbitych promieni na drugą stronę lustra. Linia przerywana przypomina, że prawdziwe światło wcale tam nie biegnie – to tylko kierunek, z którego według oka promienie nadlatują!
  - icon: ✨
    title: Punkt przecięcia to obraz
    text: Przedłużenia przecinają się w jednym punkcie dokładnie naprzeciwko $A$ – w **takiej samej odległości** za lustrem, w jakiej świeczka stoi przed lustrem!
  - icon: ⬆️
    title: Cały przedmiot – punkt po punkcie
    text: Jeśli powtórzymy tę konstrukcję dla każdego punktu przedmiotu (np. czubka i podstawy świeczki), dostaniemy cały obraz – stojący dokładnie pionowo, tej samej wysokości i w tej samej odległości za taflą lustra.
done: Rozumiem, jak powstaje obraz w lustrze!
```

```callout
kind: definicja
title: Obraz pozorny
text: '**Obraz pozorny** to obraz, który powstaje w miejscu przecięcia **przedłużeń** promieni świetlnych (a nie samych promieni). Światło naprawdę nie dociera do tego miejsca, dlatego obrazu pozornego **nie da się wyświetlić na ekranie ani na kartce** umieszczonej za lustrem – widać go tylko wtedy, gdy patrzymy w lustro.'
```

## Pięć cech obrazu w zwierciadle płaskim

Z naszej konstrukcji geometrycznej wynikają od razu wszystkie cechy obrazu w płaskim lustrze:

| Cecha obrazu | Co to oznacza w praktyce? |
| --- | --- |
| **Pozorny** | Powstaje z przedłużeń promieni za lustrem – nie złapiesz go na ekranie ani na kliszy postawionej za lustrem. |
| **Prosty** | Nie jest odwrócony do góry nogami – głowa pozostaje u góry, stopy na dole. |
| **Tej samej wielkości** | Wysokość i szerokość obrazu są dokładnie takie same jak prawdziwego przedmiotu. |
| **W tej samej odległości** | Jeśli przedmiot stoi w odległości $d$ przed lustrem, jego obraz powstaje w odległości $d$ za lustrem. Odległość **między przedmiotem a jego obrazem** wynosi więc $2d$! |
| **Symetryczny przód–tył** | Obraz jest lustrzanym odbiciem względem płaszczyzny lustra. |

```callout
kind: wskazowka
title: Szybki sposób rysowania obrazu w zeszycie
text: 'Jeśli musisz szybko narysować obraz przedmiotu w płaskim lustrze, skorzystaj z symetrii! Od każdego charakterystycznego punktu przedmiotu poprowadź odcinek prostopadły do linii lustra i odłóż po drugiej stronie dokładnie tę samą odległość. Dopiero potem dorysuj bieg promieni od lustra do oka (linią ciągłą) i ich przedłużenia do obrazu (linią przerywaną) – rysunek wyjdzie wtedy z idealną precyzją!'
```

## Czy lustro naprawdę zamienia lewo z prawem?

To jedna z najsłynniejszych zagadek fizycznych! Jeśli lustro jest idealnie symetryczne i nie wyróżnia żadnego kierunku – dlaczego wydaje nam się, że zamienia prawą rękę z lewą, a nie zamienia głowy ze stopami?

Zrób prosty eksperyment przed lustrem: stań twarzą do tafli (na przykład tak, żeby okno było po Twojej prawej stronie) i podnieś **prawą rękę** – tę od strony okna. Którą rękę podnosi postać w lustrze? **Dokładnie tę po stronie okna!** A gdy kiwasz głową u góry, obraz kiwa głową u góry.

Lustro **NIE zamienia** góry z dołem ani lewej strony pokoju z prawą! Jedyna oś, którą lustro odwraca, to oś **przód–tył** (prostopadła do tafli):
- Twój nos jest bliżej lustra niż tył głowy – w obrazie nos również jest bliżej lustra niż tył głowy, więc postać w lustrze jest zwrócona w przeciwną stronę niż Ty.
- Skąd więc wrażenie zamiany rąk? Wyłącznie w naszej wyobraźni! Ponieważ jesteśmy przyzwyczajeni, że druga osoba staje naprzeciwko nas, obracając się wokół osi pionowej (jak na piętach), automatycznie nazywamy rękę postaci po stronie okna jej „lewą” ręką!

Z tej samej symetrii przód–tył bierze się lustrzany napis na masce niektórych karetek pogotowia. Gdy napis `AMBULANS` odwrócimy lustrzanie, kierowca jadący przed karetką spogląda w lusterko wsteczne i w ułamku sekundy czyta go poprawnie!

## Zaskakująca zagadka: jak duże musi być lustro, żeby zobaczyć całą sylwetkę?

Załóżmy, że chcesz powiesić w przedpokoju płaskie lustro, w którym zobaczysz całą swoją sylwetkę – od czubka głowy aż po same czubki butów. Czy lustro musi być wysokie jak Ty? A może wystarczy odejść daleko do tyłu, żeby zmieścić się w malutkim lusterku?

Sprawdźmy to za pomocą prawa odbicia – wynik potrafi zadziwić nawet dorosłych!

```scene
model: fizyka/obraz-w-lustrze
title: Ile lustra potrzeba na całą sylwetkę?
caption: Zmieniaj wzrost i odległość od lustra. Zielony odcinek to część lustra, której naprawdę używasz. Proporcje sylwetki są umowne.
height: 460
params: { tryb: sylwetka }
controls:
  - { id: wzrost, label: Wzrost, type: slider, min: 120, max: 190, step: 1, value: 180, unit: cm }
  - { id: d, label: Odległość od lustra, type: slider, min: 50, max: 200, step: 5, value: 120, unit: cm }
steps:
  - title: Promień od czubka głowy
    text: 'Osoba o wzroście $180\ \text{cm}$ ma oczy na wysokości $170\ \text{cm}$. Promień z czubka głowy odbija się od lustra i trafia do oczu – w połowie wysokości między głową a oczami.'
    state: { pokaz: 1, wzrost: 180, d: 120 }
  - title: Promień od stóp
    text: Promień ze stóp odbija się w połowie wysokości między podłogą a oczami i też wpada do oczu.
    state: { pokaz: 2, wzrost: 180, d: 120 }
  - title: Potrzebny kawałek lustra
    text: 'Lustro jest potrzebne tylko między tymi dwoma punktami. Wychodzi $175 - 85 = 90\ \text{cm}$, czyli **połowa wzrostu**.'
    state: { pokaz: 3, wzrost: 180, d: 120 }
  - title: Obraz za lustrem
    text: Przedłużenia promieni prowadzą do głowy i stóp obrazu, który stoi tak samo daleko za lustrem.
    state: { pokaz: 4, wzrost: 180, d: 120 }
  - title: Odsuń się
    text: 'Stajemy dwa razy dalej. Promienie są bardziej płaskie, ale trafiają w lustro w tych samych miejscach: nadal $90\ \text{cm}$.'
    state: { pokaz: 4, wzrost: 180, d: 200 }
  - title: Twoja kolej
    text: Ustaw swój wzrost i różne odległości. Czy potrzebny kawałek lustra kiedykolwiek się zmienia?
    state: { pokaz: 4 }
parts:
  - id: postac
    name: Osoba przed lustrem
    text: Oczy ma 10 cm poniżej czubka głowy.
  - id: oko
    name: Oczy
    text: Tu kończą się oba promienie – od głowy i od stóp.
  - id: promien-glowa
    name: Promień od czubka głowy
    text: Odbija się w połowie wysokości między czubkiem głowy a oczami.
  - id: promien-stopy
    name: Promień od stóp
    text: Odbija się w połowie wysokości między podłogą a oczami.
  - id: potrzebne-lustro
    name: Potrzebny kawałek lustra
    text: Ma wysokość równą połowie wzrostu – niezależnie od odległości od lustra.
  - id: obraz
    name: Obraz osoby
    text: Pozorny, prosty, tej samej wysokości, tak samo daleko za lustrem.
  - id: lustro
    name: Lustro na ścianie
    text: Część powyżej i poniżej zielonego odcinka nie jest potrzebna, żeby zobaczyć całą sylwetkę.
```
- Żeby zobaczyć **czubek głowy**, promień z czubka głowy musi odbić się od lustra i trafić do oczu. Z prawa odbicia punkt odbicia leży dokładnie w **połowie wysokości** między czubkiem głowy a oczami. Wszystko powyżej tej linii jest zupełnie niepotrzebne!
- Żeby zobaczyć **stopy**, promień ze stóp musi odbić się od lustra i wpaść do oczu. Punkt odbicia leży dokładnie w **połowie wysokości** między oczami a podłogą. Wszystko poniżej tej linii również nie służy do oglądania własnej sylwetki!

Dodajmy oba kawałki: połowa odcinka nad oczami plus połowa odcinka pod oczami to dokładnie **połowa całego wzrostu**!

```callout
kind: ciekawostka
title: Czy odejście od lustra pomaga zobaczyć więcej siebie?
text: 'Jeśli lustro ma wysokość **połowy Twojego wzrostu** i wisi na odpowiedniej wysokości, widzisz w nim całą sylwetkę z bliska i z daleka. A jeśli lustro jest mniejsze (np. widzisz w nim siebie tylko do pasa), **odsuwanie się do tyłu nic nie da**! Z daleka obraz oddala się dokładnie tyle samo razy, co Ty – i w tym samym lustrze nadal widzisz siebie dokładnie do pasa! Wypróbuj to wieczorem w łazience i przekonaj się na własne oczy.'
```

## Ćwiczenia i fiszki

```reveal
title: Zadanie 1 – odległość wazonu od jego obrazu
prompt: 'Przed płaskim lustrem w odległości $1{,}2\ \text{m}$ stoi wazon z kwiatami. a) W jakiej odległości od wazonu znajduje się jego obraz? b) O ile zmieni się odległość między wazonem a jego obrazem, gdy odsuniesz wazon o $0{,}5\ \text{m}$ dalej od lustra?'
hint: Obraz powstaje w takiej samej odległości za lustrem, w jakiej wazon stoi przed lustrem!
answer: 'a) Skoro wazon jest $1{,}2\ \text{m}$ przed lustrem, jego obraz powstaje $1{,}2\ \text{m}$ za lustrem. Odległość między wazonem a jego obrazem wynosi $1{,}2\ \text{m} + 1{,}2\ \text{m} = 2{,}4\ \text{m}$. b) Po odsunięciu wazon stoi $1{,}7\ \text{m}$ od lustra, więc obraz jest $1{,}7\ \text{m}$ za lustrem (razem $3{,}4\ \text{m}$ między nimi). Odległość między wazonem a obrazem wzrosła o $1{,}0\ \text{m}$ – dwa razy więcej niż przesunięcie samego wazonu!'
```

```reveal
title: Zadanie 2 – najkrótsze lustro w przedpokoju
prompt: 'Osoba o wzroście $170\ \text{cm}$ chce kupić najkrótsze płaskie lustro pionowe, w którym zobaczy całą swoją sylwetkę od stóp do czubka głowy. Jaką wysokość musi mieć to lustro? Czy cofnięcie się o dwa kroki pozwoli kupić krótsze lustro?'
hint: Przypomnij sobie, w której części wysokości między stopami a oczami oraz między oczami a czubkiem głowy odbijają się skrajne promienie.
answer: 'Minimalna wysokość lustra to dokładnie połowa wzrostu, czyli $170\ \text{cm} : 2 = 85\ \text{cm}$ (pod warunkiem że zostanie zawieszone na właściwej wysokości – jego dolna krawędź musi wypadać w połowie wysokości oczu nad podłogą). Cofnięcie się do tyłu **nie pozwoli** na użycie krótszego lustra – ten wynik nie zależy od odległości od lustra!'
```

```reveal
title: Zadanie 3 – domowy test z zegarem
prompt: 'W pokoju na przeciwległej ścianie wisi zwykły zegar wskazówkowy bez cyfr (tylko z dwunastoma kreskami). Patrząc na niego w lustrze, widzisz, że pokazuje dokładnie godzinę 9:00. Która godzina jest w rzeczywistości?'
hint: Wskazówka minutowa na 12 pozostaje pionowo u góry. Dokąd wskazuje wskazówka godzinowa po odbiciu wzdłuż osi pionowej tarczy?
answer: 'W rzeczywistości jest godzina **3:00**! Wskazówka minutowa wskazuje pionowo w górę (na 12), natomiast wskazówka godzinowa skierowana w rzeczywistości w prawo (na 3) w odbiciu tarczy zwróconej ku lustru wskazuje stronę odpowiadającą godzinie 9.'
```

```flashcards
title: Obraz w zwierciadle płaskim – szybkie fiszki
cards:
  - { front: 'Obraz pozorny', back: 'Obraz powstający na przecięciu przedłużeń promieni – nie można go wyświetlić na ekranie.' }
  - { front: 'Pięć cech obrazu w lustrze płaskim', back: 'Pozorny, prosty, tej samej wielkości, w tej samej odległości za lustrem, symetryczny przód–tył.' }
  - { front: 'Odległość między przedmiotem a obrazem', back: 'Dwa razy większa niż odległość przedmiotu od lustra ($2d$).' }
  - { front: 'Którą oś zamienia lustro?', back: 'Wyłącznie oś przód–tył (prostopadłą do tafli lustra) – nie zamienia góry z dołem!' }
  - { front: 'Minimalna wysokość lustra do całej sylwetki', back: 'Dokładnie połowa wzrostu osoby – niezależnie od odległości od lustra.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – obraz w lustrze
questions:
  - question: Dlaczego obraz w płaskim lustrze nazywamy pozornym?
    options:
      - text: Ponieważ powstaje w miejscu przecięcia przedłużeń odbitych promieni i nie da się go wyświetlić na ekranie za lustrem.
        correct: true
      - text: Ponieważ obraz w lustrze jest zawsze rozmazany i niewyraźny.
        feedback: Obraz w lustrze jest bardzo wyraźny! „Pozorny” oznacza, że światło nie dociera naprawdę w miejsce, gdzie widzimy obraz.
      - text: Ponieważ obraz jest zawsze mniejszy niż przedmiot.
        feedback: W zwierciadle płaskim obraz ma dokładnie taką samą wielkość jak przedmiot.
  - question: Kot siedzi w odległości 0,8 m od płaskiego lustra. W jakiej odległości od kota znajduje się jego obraz?
    options:
      - text: 1,6 m
        correct: true
      - text: 0,8 m
        feedback: 0,8 m to odległość obrazu od lustra – a pytanie dotyczy odległości od samego kota (0,8 m + 0,8 m)!
      - text: 0,4 m
        feedback: Obraz leży tak samo daleko za lustrem, jak kot przed lustrem, więc odległość między nimi się podwaja.
  - question: Wybierz wszystkie prawdziwe cechy obrazu w zwierciadle płaskim.
    multiple: true
    options:
      - text: jest pozorny
        correct: true
      - text: ma taką samą wielkość jak przedmiot
        correct: true
      - text: jest prosty (nieodwrócony do góry nogami)
        correct: true
      - text: można go złapać na białej kartce ustawionej za lustrem
        feedback: Za lustrem nie biegnie żadne światło od przedmiotu – nie da się tam wyświetlić obrazu!
      - text: jest dwa razy mniejszy od przedmiotu
        feedback: W zwierciadle płaskim obraz ma zawsze dokładnie taką samą wielkość jak przedmiot.
  - question: Jaką najmniejszą wysokość musi mieć pionowe lustro, aby osoba o wzroście 160 cm zobaczyła w nim całą swoją sylwetkę?
    options:
      - text: 80 cm
        correct: true
      - text: 160 cm
        feedback: Dzięki prawu odbicia wystarczy dokładnie połowa wzrostu!
      - text: 40 cm
        feedback: Przy 40 cm widać tylko połowę sylwetki – minimalna wysokość to połowa wzrostu (80 cm).
  - question: Jeśli zbliżysz się do płaskiego lustra o 30 cm, to odległość między Tobą a Twoim obrazem…
    options:
      - text: zmniejszy się o 60 cm.
        correct: true
      - text: zmniejszy się o 30 cm.
        feedback: Pamiętaj, że Twój obraz również przysuwa się do lustra o 30 cm z drugiej strony!
      - text: pozostanie bez zmian.
        feedback: Obraz jest zawsze w tej samej odległości za lustrem co Ty przed lustrem.
```

## Podsumowanie

- Mózg zakłada, że światło biegnie prosto, więc **przedłuża odbite promienie za lustro** – tam, gdzie się przecinają, widzimy obraz.
- Obraz w zwierciadle płaskim jest **pozorny**, **prosty**, **tej samej wielkości**, **w tej samej odległości za lustrem** i **symetryczny przód–tył**.
- Odległość między przedmiotem a jego obrazem wynosi zawsze **$2d$** (dwukrotność odległości od lustra).
- Lustro nie zamienia góry z dołem ani stron pokoju – odwraca wyłącznie oś **przód–tył**.
- Aby zobaczyć całą swoją sylwetkę, wystarczy płaskie lustro o wysokości równej **połowie wzrostu** (niezależnie od tego, jak daleko stoisz).
