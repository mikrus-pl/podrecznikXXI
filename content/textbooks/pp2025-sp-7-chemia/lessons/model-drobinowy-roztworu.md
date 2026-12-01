---
title: "Co dzieje się w szklance? Model drobinowy roztworu"
requirements: ["I.4", "V.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego cukier i etanol po wymieszaniu z wodą nie znikają, lecz tworzą jednorodny roztwór,'
  - 'narysujesz i omówisz model drobinowy powstawania wodnego roztworu cukru lub etanolu,'
  - 'pokażesz na modelu drobinowym, co zmienia się, a co pozostaje stałe podczas rozcieńczania roztworu,'
  - 'odróżnisz rozpuszczalnik od substancji rozpuszczonej i uzasadnisz, że rozpuszczanie to zjawisko fizyczne.'
keywords: [roztwór, rozpuszczalnik, substancja rozpuszczona, model drobinowy, rozcieńczanie, dyfuzja, mieszanina jednorodna]
---

## Gdzie podział się cukier?

Wsypujesz łyżeczkę białego cukru do szklanki z ciepłą wodą i mieszasz. Po kilkunastu sekundach woda znowu jest idealnie przezroczysta. Żadnego białego kryształka na dnie, żadnej smugi w środku.

Czy cukier zniknął? Wystarczy powąchać albo pomyśleć o smaku herbaty – jest słodka w każdym łyku, na górze szklanki dokładnie tak samo jak na samym dnie! A gdyby postawić szklankę z wodą i łyżeczkę cukru na dokładnej wadze przed wymieszaniem i po wymieszaniu, wskazanie wagi **nie zmieni się ani o ułamek grama**.

Podobna zagadka czeka, gdy do bezbarwnej wody wlejesz bezbarwny **etanol** (alkohol etylowy, $\text{C}_2\text{H}_5\text{OH}$). Obie ciecze zlewają się w jedną gładką, przezroczystą ciecz bez żadnej granicy między warstwami. Aby zrozumieć, co tam zaszło, musimy zajrzeć do szklanki w ogromnym powiększeniu – aż na poziom pojedynczych drobin.

## Roztwór, rozpuszczalnik i substancja rozpuszczona

Zanim obejrzymy drobiny, nazwijmy po imieniu trzy podstawowe pojęcia, które będą wracać przez cały rozdział.

```callout
kind: definicja
title: Roztwór, rozpuszczalnik i substancja rozpuszczona
text: '**Roztwór** to mieszanina jednorodna co najmniej dwóch substancji – w każdym jej miejscu skład i właściwości są identyczne. **Rozpuszczalnik** to składnik, w którym rozpraszają się drobiny drugiej substancji (zazwyczaj jest go najwięcej i ma ten sam stan skupienia co powstały roztwór; w wodnych roztworach rozpuszczalnikiem jest woda). **Substancja rozpuszczona** to składnik rozproszony w rozpuszczalniku, na przykład cukier albo etanol.'
```

Warto od razu zapamiętać coś bardzo ważnego: **rozpuszczanie cukru lub etanolu w wodzie jest zjawiskiem fizycznym**, a nie reakcją chemiczną. Cząsteczki cukru nie zamieniają się w żadną nową substancję. Gdyby odparować całą wodę, na dnie szklanki znów pojawiłby się zwykły, słodki biały cukier.

## Co robią drobiny cukru w szklance wody?

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Zajrzyj do szklanki: drobiny wody, cukru i etanolu'
caption: 'Model drobinowy jest umowny: prawdziwych cząsteczek są biliony bilionów, poruszają się bez przerwy i mają inne kształty. Tu liczy się to, ile ich jest i jak są rozmieszczone.'
height: 440
params: { widok: drobiny }
controls:
  - id: substancja
    label: Substancja
    type: choice
    options: [{ value: cukier, label: cukier }, { value: etanol, label: etanol }]
  - { id: mieszanie, label: Rozpuszczanie i mieszanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: dolej, label: Dolana woda, type: slider, min: 0, max: 100, step: 25, value: 0, unit: '%' }
steps:
  - title: Kryształ na dnie
    text: 'Kremowe kwadraty to cząsteczki cukru. W krysztale leżą ciasno, jedna przy drugiej – jest ich tu **6**. Dookoła krążą małe niebieskie cząsteczki wody.'
    state: { substancja: cukier, mieszanie: 0, dolej: 0 }
  - title: Woda odrywa cząsteczki cukru
    text: 'Cząsteczki wody uderzają w kryształ i odrywają jego cząsteczki jedną po drugiej – najpierw te z wierzchu. Policz kwadraty: nadal jest ich 6, tylko część już odpłynęła.'
    state: { substancja: cukier, mieszanie: 45, dolej: 0 }
  - title: Roztwór jednorodny
    text: 'Kryształu już nie widać, ale cukier nie zniknął: te same 6 cząsteczek jest rozłożonych **równomiernie** między cząsteczkami wody. Dlatego herbata jest słodka w każdym łyku.'
    state: { substancja: cukier, mieszanie: 100, dolej: 0 }
  - title: 'Etanol: dwie ciecze'
    text: 'Etanol też jest cieczą, więc nie tworzy kryształu. Tuż po dolaniu jego cząsteczki (fioletowe kółka) są u góry, a cząsteczki wody niżej.'
    state: { substancja: etanol, mieszanie: 0, dolej: 0 }
  - title: Dyfuzja
    text: 'Cząsteczki obu cieczy same wnikają między siebie – to **dyfuzja**. Po chwili (albo od razu po zamieszaniu) są przemieszane w całej szklance. Liczba cząsteczek etanolu się nie zmieniła.'
    state: { substancja: etanol, mieszanie: 100, dolej: 0 }
  - title: Dolewamy wody
    text: 'Wracamy do cukru i dolewamy drugie tyle wody. Poziom cieczy rośnie, cząsteczek wody jest dwa razy więcej (48 zamiast 24), a cząsteczek cukru nadal **6**. Na 10 cząsteczek wody przypada ich teraz o połowę mniej – roztwór jest mniej słodki.'
    state: { substancja: cukier, mieszanie: 100, dolej: 100 }
  - title: Twoja kolej
    text: 'Przesuwaj suwaki. Sprawdź, który licznik zmienia się przy mieszaniu, a który przy dolewaniu wody – i który nie zmienia się nigdy.'
    state: { substancja: cukier, mieszanie: 100, dolej: 0 }
parts:
  - id: zlewka
    name: Naczynie z cieczą
    text: 'Niebieskie tło to ciecz widziana gołym okiem. Gdy dolewasz wody, jej poziom się podnosi.'
  - id: woda
    name: Cząsteczki wody
    text: 'Rozpuszczalnik. W tym modelu każde niebieskie kółko to jedna cząsteczka $\text{H}_2\text{O}$.'
  - id: substancja
    name: Cząsteczki substancji rozpuszczonej
    text: 'Cukier (kremowe kwadraty) albo etanol (fioletowe kółka). Ich liczba w naczyniu nie zmienia się ani przy rozpuszczaniu, ani przy dolewaniu wody.'
  - id: licznik
    name: Liczniki drobin
    text: 'Liczba cząsteczek wody i substancji w całym naczyniu oraz to, ile cząsteczek substancji przypada na 10 cząsteczek wody – im mniej, tym bardziej rozcieńczony roztwór.'
```

Pojedyncze ziarenko cukru to tak naprawdę **kryształ molekularny** – gigantyczny, równo ułożony stos bilionów cząsteczek sacharozy ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$). Dopóki trzymają się razem w wielkiej bryłce, widzimy je gołym okiem jako biały kryształek.

Gdy kryształek wpada do wody, otaczają go ruchliwe cząsteczki wody ($\text{H}_2\text{O}$). Cząsteczki cieczy nigdy nie stoją w miejscu – pędzą i zderzają się ze sobą we wszystkie strony. Uderzają w powierzchnię kryształu, przyciągają zewnętrzne cząsteczki cukru, odrywają je jedna po drugiej i otaczają ze wszystkich stron.

Pojedyncza cząsteczka cukru jest miliardy razy mniejsza od ziarenka, dlatego nie odbija światła tak jak cały kryształ – staje się niewidoczna dla naszych oczu. Mieszanie łyżeczką przyspiesza rozprowadzanie oderwanych cząsteczek po całej objętości naczynia, aż w końcu rozkładają się **równomiernie** między cząsteczkami wody.

## A co z etanolem? Dwie ciecze bez granicy

W przypadku etanolu ($\text{C}_2\text{H}_5\text{OH}$) i wody ($\text{H}_2\text{O}$) obie substancje są już cieczami – ich cząsteczki nie siedzą w sztywnym krysztale, tylko od początku swobodnie przesuwają się obok siebie.

Kiedy wlewasz etanol do wody, cząsteczki obu cieczy zderzają się na granicy zetknięcia i samorzutnie wnikają między siebie. To zjawisko nazywamy **dyfuzją**. Po krótkim czasie (lub od razu po zamieszaniu) cząsteczki etanolu i cząsteczki wody są równomiernie przemieszane w całej szklance.

```callout
kind: ciekawostka
title: 'Dlaczego 50 cm³ wody + 50 cm³ etanolu to nie 100 cm³?'
text: 'Jeśli w laboratorium zmieszasz dokładnie $50\ \text{cm}^3$ wody i $50\ \text{cm}^3$ etanolu, w cylindrze miarowym nie otrzymasz $100\ \text{cm}^3$ roztworu, lecz około **$96{,}5\ \text{cm}^3$**! To zjawisko nazywa się **kontrakcją objętości**. Mniejsze cząsteczki wody potrafią wsunąć się w wolne przestrzenie między większymi cząsteczkami etanolu i silnie się z nimi przyciągają. Uwaga: choć objętość lekko maleje, **masa roztworu jest zawsze dokładnie równa sumie mas wody i etanolu**!'
```

## Model drobinowy na schemacie

Chemicy rysują proste modele drobinowe, aby jednym rzutem oka pokazać, co dzieje się w mikroświecie. Użyjmy czytelnej legendy:

- `o` – cząsteczka wody ($\text{H}_2\text{O}$),
- `#` – cząsteczka cukru (sacharozy),
- `*` – cząsteczka etanolu ($\text{C}_2\text{H}_5\text{OH}$).

```text
1. POWSTAWANIE ROZTWORU CUKRU (6 drobin cukru w wodzie)

   Zanim sie rozpusci:               Po wymieszaniu (roztwor):
   +---------------------+           +---------------------+
   | o   o   o   o   o   |           | o  #  o   o  #  o   |
   |   o   o   o   o   o |   --->    |  o   o  #   o   o   |
   | o   o  ###  o   o   |           | o  #  o   o  #  o   |
   |   o    ###    o   o |           |  o   o   #   o   o  |
   +---------------------+           +---------------------+
   Krysztal na dnie:                 Te same 6 drobin cukru (#)
   6 drobin (#) skupionych           rozproszonych rownomiernie
   razem w jednej brylce.            miedzy drobinami wody (o).


2. POWSTAWANIE ROZTWORU ETANOLU (ciecz + ciecz)

   Chwile po dolaniu:                Po wymieszaniu (roztwor):
   +---------------------+           +---------------------+
   |  *   *   *   *   *  |           | o  *  o   *  o  *   |
   |   *   *   *   *   * |   --->    |  *   o  *   o  *  o |
   | o   o   o   o   o   |           | o  *  o   *  o  *   |
   |   o   o   o   o   o |           |  *   o  *   o  *  o |
   +---------------------+           +---------------------+
   Dwie warstwy drobin               Dyfuzja i mieszanie: drobiny
   w ciaglym ruchu.                  wody (o) i etanolu (*) tworza
                                     mieszanine jednorodna.
```

## Co dzieje się podczas rozcieńczania?

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Rozcieńczanie: co rośnie, a co zostaje?'
caption: 'Ten sam umowny model: 8 cząsteczek etanolu w wodzie. Dolewana woda jest od razu wymieszana z roztworem.'
height: 440
params: { widok: drobiny, substancja: etanol, mieszanie: 100 }
controls:
  - { id: dolej, label: Dolana woda, type: slider, min: 0, max: 100, step: 25, value: 0, unit: '%' }
steps:
  - title: Roztwór przed dolaniem wody
    text: 'W naczyniu jest **8** cząsteczek etanolu i 24 cząsteczki wody. Zapamiętaj, jak blisko siebie są fioletowe kółka.'
    state: { dolej: 0 }
  - title: Dolewamy połowę
    text: 'Przybyło 12 cząsteczek wody. Policz fioletowe kółka: wciąż 8. Zmieniły się tylko odstępy między nimi.'
    state: { dolej: 50 }
  - title: Dwa razy więcej wody
    text: 'Wody jest dwa razy więcej niż na początku. Cząsteczek etanolu nadal **8**, ale rozłożonych w dwa razy większej ilości cieczy – w każdej nabranej łyżeczce jest ich o połowę mniej.'
    state: { dolej: 100 }
  - title: Sprawdź się
    text: 'Przesuń suwak z powrotem i jeszcze raz do przodu. Który licznik stoi w miejscu? To właśnie złota zasada rozcieńczania.'
    state: { dolej: 0 }
parts:
  - id: substancja
    name: Cząsteczki etanolu
    text: 'Jest ich zawsze tyle samo. Po dolaniu wody rozchodzą się dalej od siebie, ale nadal są rozłożone równomiernie – nie zbierają się przy dnie ani przy powierzchni.'
  - id: woda
    name: Cząsteczki wody
    text: 'Tylko ich przybywa podczas rozcieńczania.'
  - id: licznik
    name: Liczniki drobin
    text: 'Górny licznik (woda) rośnie, środkowy (etanol) się nie zmienia, dolny pokazuje, ile cząsteczek etanolu przypada na 10 cząsteczek wody.'
```

Wyobraź sobie, że herbata wyszła za słodka. Co robisz? Dolewasz czystej wody! Herbata od razu staje się mniej słodka. Czy to znaczy, że ubyło w niej cukru?

Oczywiście, że **nie**! Spójrz na schemat rozcieńczania tego samego roztworu, w którym pływa dokładnie 6 drobin cukru (`#`):

```text
3. ROZCIENCZANIE ROZTWORU CUKRU (dolewamy czystej wody)

   Roztwor przed dolaniem:           Po dolaniu wody (roztwor rozcienczony):
   +---------------------+           +---------------------+
   |                     |           | o   o   #   o   o   |
   |                     |           |   o   o   o   o   o |
   +---------------------+           | o  #  o   o   o  #  |
   | o  #  o   o  #  o   |  + woda   |   o   o  #  o   o   |
   |  o   o  #   o   o   |  ======>  | o   o   o   o   o   |
   | o  #  o   o  #  o   |           |   #   o   o   #   o |
   |  o   o   #   o   o  |           | o   o   o   o   o   |
   +---------------------+           +---------------------+
   6 drobin (#) w malej              NADAL 6 drobin (#), ale teraz
   ilosci wody -> gesto!             w dwa razy wiekszej ilosci wody!
```

Porównaj oba naczynia w tabeli:

| Wielkość w naczyniu | Przed dolaniem wody | Po dolaniu czystej wody (rozcieńczenie) |
| :--- | :--- | :--- |
| Całkowita liczba drobin cukru (lub etanolu) | $6$ (przykładowo) | **taka sama** ($6$) |
| Liczba drobin wody | mniejsza | **większa** (doszły nowe drobiny wody) |
| Odległość między sąsiednimi drobinami cukru | mniejsza (drobiny są bliżej siebie) | **większa** (drobiny mają więcej miejsca) |
| Liczba drobin cukru w jednej łyżeczce roztworu | większa (smak bardziej słodki) | **mniejsza** (smak mniej słodki) |

```callout
kind: zapamietaj
title: Złota zasada rozcieńczania na poziomie drobin
text: 'Podczas **rozcieńczania** (dolewania wody) całkowita liczba drobin substancji rozpuszczonej w naczyniu **nie zmienia się**. Rośnie wyłącznie liczba drobin wody, więc drobiny cukru lub etanolu rozchodzą się dalej od siebie i w każdej nabranej łyżeczce jest ich mniej.'
```

## Jak samodzielnie narysować bezbłędny model drobinowy?

Na sprawdzianie lub podczas pracy na lekcji często pojawia się polecenie: *„Narysuj model drobinowy powstawania i rozcieńczania roztworu”*. Oto prosta czterokrokowa checklista, która gwarantuje pełną liczbę punktów.

```steps
title: Cztery kroki do idealnego modelu drobinowego
steps:
  - icon: '1'
    title: 'Zrób czytelną legendę'
    text: 'Wybierz dwa wyraźnie różne symbole, na przykład małe niebieskie kółko dla cząsteczki wody oraz większy zielony kwadrat lub trójkąt dla cząsteczki cukru albo etanolu. Zawsze podpisz legendę obok rysunku!'
  - icon: '2'
    title: 'Policz drobiny substancji rozpuszczonej'
    text: 'Zdecyduj z góry, ile drobin cukru lub etanolu rysujesz (najwygodniej 6 lub 8). Tę samą liczbę narysuj w stanie początkowym, w roztworze i w roztworze po rozcieńczeniu.'
  - icon: '3'
    title: 'Pokaż różnicę przed i po wymieszaniu'
    text: 'Przed rozpuszczeniem cukru narysuj jego drobiny ciasno ułożone obok siebie w regularnym krysztale na dnie. Po rozpuszczeniu rozmieść dokładnie tę samą liczbę drobin **równomiernie** w całej cieczy.'
  - icon: '4'
    title: 'Przy rozcieńczaniu podnieś poziom cieczy'
    text: 'Dorysuj wyższy poziom wody i wyraźnie więcej drobin rozpuszczalnika, ale zachowaj **dokładnie tyle samo** drobin cukru lub etanolu – rozłożonych w całej nowej objętości, więc w większych odstępach od siebie.'
done: 'Model jest przejrzysty, policzalny i w stu procentach zgodny z fizyką drobin!'
```

```callout
kind: uwaga
title: Najczęstszy błąd na rysunkach
text: 'Nie rysuj w rozcieńczonym roztworze wszystkich drobin cukru wyłącznie przy dnie, a samej wody na górze! Po wymieszaniu roztwór rozcieńczony nadal jest **jednorodny** – drobiny cukru rozkładają się równo w całym naczyniu, tylko rzadziej niż wcześniej.'
```

## Ćwiczenia do przemyślenia

```order
title: Ułóż etapy rozpuszczania kryształu cukru w wodzie
task: 'Uporządkuj zdarzenia od chwili wrzucenia kostki cukru do szklanki wody do powstania jednorodnego roztworu.'
items:
  - 'Kryształ cukru opada na dno szklanki – jego cząsteczki są ściśle ułożone obok siebie.'
  - 'Ruchliwe cząsteczki wody uderzają w zewnętrzną warstwę kryształu.'
  - 'Cząsteczki wody odrywają pojedyncze cząsteczki cukru i otaczają je ze wszystkich stron.'
  - 'Oderwane cząsteczki cukru rozpraszają się w cieczy dzięki ruchom cieplnym i mieszaniu.'
  - 'W całej szklance cząsteczki cukru są rozmieszczone równomiernie – powstaje jednorodny roztwór.'
```

```match
title: Połącz sytuację ze szklanki z jej opisem na poziomie drobin
pairs:
  - { left: 'Kryształ cukru leży na dnie przed mieszaniem', right: 'Cząsteczki cukru tworzą uporządkowaną bryłkę, a cząsteczki wody otaczają ją z zewnątrz' }
  - { left: 'Cukier całkowicie się rozpuścił', right: 'Cząsteczki cukru są równomiernie rozproszone między cząsteczkami wody' }
  - { left: 'Do słodkiej herbaty dolano czystej wody', right: 'Liczba cząsteczek cukru nie zmieniła się, ale zwiększyły się odstępy między nimi' }
  - { left: 'Woda i etanol wymieszały się same bez łyżeczki', right: 'Cząsteczki obu cieczy przeniknęły się samorzutnie dzięki ciągłemu, chaotycznemu ruchowi (dyfuzji)' }
```

```reveal
title: 'Zagadka dwukrotnego rozcieńczenia'
prompt: 'W zlewce znajduje się $100\ \text{cm}^3$ wodnego roztworu cukru. W tym roztworze pływa pewna ogromna liczba cząsteczek cukru, oznaczmy ją jako $N$. Do zlewki dolewamy $100\ \text{cm}^3$ czystej wody i dokładnie mieszamy. a) Ile cząsteczek cukru znajduje się teraz w całej zlewce? b) Ile cząsteczek cukru znajduje się w $100\ \text{cm}^3$ tego nowego roztworu? c) Czy po wypiciu połowy zawartości zlewki pozostały roztwór będzie mniej słodki?'
hint: 'Zastanów się, czy w czystej wodzie są jakieś drobiny cukru, oraz czy odlewanie części jednorodnego roztworu zmienia odstępy między drobinami w reszcie cieczy.'
answer: 'a) W całej zlewce nadal znajduje się dokładnie **$N$ cząsteczek cukru** – czysta woda nie dodała ani jednej cząsteczki cukru. b) Ponieważ ta sama liczba $N$ cząsteczek rozłożyła się równomiernie w dwa razy większej objętości ($200\ \text{cm}^3$), w połowie tej objętości ($100\ \text{cm}^3$) znajduje się teraz **połowa tej liczby**, czyli $\frac{1}{2} N$ cząsteczek cukru. c) **Nie!** Roztwór jest jednorodny, więc po wypiciu połowy zlewki zmniejsza się zarówno liczba cząsteczek cukru, jak i liczba cząsteczek wody – oba w takim samym stosunku. Reszta roztworu ma identyczny smak i stężenie.'
```

## Sprawdź się

```quiz
title: Sprawdź się – model drobinowy roztworu
questions:
  - question: 'Dlaczego po rozpuszczeniu łyżeczki cukru w szklance wody nie widać już białych kryształków, choć woda stała się słodka?'
    options:
      - text: 'Cząsteczki cukru oderwały się od kryształu i rozproszyły pojedynczo między cząsteczkami wody, a pojedynczych cząsteczek nie widać gołym okiem.'
        correct: true
      - text: 'Cukier uległ reakcji chemicznej i zamienił się w wodę.'
        feedback: 'Rozpuszczanie cukru to zjawisko fizyczne. Cząsteczki cukru nie znikają ani nie zamieniają się w wodę – wciąż są w szklance, dlatego woda jest słodka.'
      - text: 'Cząsteczki cukru wyparowały z powierzchni wody.'
        feedback: 'Gdyby cukier wyparował, woda przestałaby być słodka, a masa szklanki by zmalała.'
      - text: 'Kryształki cukru stopiły się pod wpływem zimnej wody.'
        feedback: 'Cukier topi się dopiero w wysokiej temperaturze (około 186 °C). W wodzie zachodzi rozpuszczanie, czyli rozpraszanie cząsteczek przez rozpuszczalnik.'
  - question: 'Co jest rozpuszczalnikiem, a co substancją rozpuszczoną w mieszaninie 10 g etanolu i 90 g wody?'
    options:
      - text: 'Rozpuszczalnikiem jest woda, a substancją rozpuszczoną etanol.'
        correct: true
      - text: 'Rozpuszczalnikiem jest etanol, a substancją rozpuszczoną woda.'
        feedback: 'Gdy obie substancje są cieczami, za rozpuszczalnik uznajemy składnik, którego jest więcej – tutaj jest to woda.'
      - text: 'Obie substancje są wyłącznie substancjami rozpuszczonymi.'
        feedback: 'W każdym roztworze wyróżniamy rozpuszczalnik (tu woda) oraz co najmniej jedną substancję rozpuszczoną (tu etanol).'
  - question: 'Do szklanki ze słodką wodą dolano czystej wody i dokładnie wymieszano. Które zdanie poprawnie opisuje zmianę na poziomie drobin?'
    options:
      - text: 'Całkowita liczba cząsteczek cukru w szklance pozostaje taka sama, ale średnie odległości między nimi rosną.'
        correct: true
      - text: 'Całkowita liczba cząsteczek cukru w szklance maleje o połowę.'
        feedback: 'Dolewanie wody nie usuwa cząsteczek cukru ze szklanki – maleje tylko ich liczba w jednej łyżeczce, nie w całym naczyniu.'
      - text: 'Cząsteczki cukru zbierają się na dnie, a dolana woda tworzy warstwę na górze.'
        feedback: 'Po wymieszaniu roztwór pozostaje jednorodny – cząsteczki cukru rozkładają się równomiernie w całej objętości.'
      - text: 'Cząsteczki cukru rozpadają się na pojedyncze atomy węgla, wodoru i tlenu.'
        feedback: 'Rozcieńczanie to proces fizyczny; cząsteczki sacharozy pozostają w całości.'
  - question: 'Jaką parę rysunków należy przygotować, aby poprawnie przedstawić rozcieńczenie roztworu etanolu na modelu drobinowym?'
    options:
      - text: 'Oba rysunki mają taką samą liczbę symboli etanolu rozmieszczonych równomiernie, ale drugi rysunek ma większą objętość cieczy i więcej symboli wody.'
        correct: true
      - text: 'Drugi rysunek ma tę samą objętość cieczy, lecz mniej symboli etanolu.'
        feedback: 'Gdy dolewamy wody do naczynia, rośnie objętość roztworu i liczba cząsteczek wody, a łączna liczba cząsteczek etanolu w naczyniu się nie zmienia.'
      - text: 'Na pierwszym rysunku symbole etanolu są ułożone w sztywny sześcian na dnie, a na drugim pływają po powierzchni.'
        feedback: 'Etanol w temperaturze pokojowej jest cieczą, nie tworzy kryształu na dnie, a po wymieszaniu z wodą nie pływa wyłącznie przy powierzchni.'
  - question: 'Na dokładnej wadze postawiono zlewkę z 100 g wody i obok niej 15 g cukru. Następnie cukier wsypano do zlewki i całkowicie rozpuszczono. Ile wynosi masa powstałego roztworu?'
    options:
      - text: 'Dokładnie 115 g, ponieważ żadne drobiny wody ani cukru nie zniknęły.'
        correct: true
      - text: '100 g, ponieważ cukier zniknął i przestał ważyć.'
        feedback: 'Cząsteczki cukru nadal są w zlewce i każda z nich zachowuje swoją masę.'
      - text: 'Mniej niż 115 g, ponieważ cząsteczki cukru schowały się między cząsteczkami wody.'
        feedback: 'Mniejsze przestrzenie między drobinami mogą lekko zmienić objętość, ale nigdy nie zmieniają łącznej masy drobin!'
```

## Podsumowanie

- **Roztwór** to mieszanina jednorodna składająca się z **rozpuszczalnika** (w roztworach wodnych jest nim woda) oraz **substancji rozpuszczonej** (np. cukru lub etanolu).
- Rozpuszczanie cukru i etanolu w wodzie to **zjawisko fizyczne** – cząsteczki nie ulegają zniszczeniu ani przemianie chemicznej, lecz mieszają się równomiernie z cząsteczkami wody.
- Podczas rozpuszczania kryształu cukru ruchliwe cząsteczki wody odrywają pojedyncze cząsteczki sacharozy z jego powierzchni i rozprowadzają je po całej objętości naczynia; w przypadku etanolu cząsteczki obu cieczy przenikają się dzięki dyfuzji i mieszaniu.
- W czasie **rozcieńczania** (dolewania wody) całkowita liczba drobin substancji rozpuszczonej w naczyniu **nie zmienia się**, rośnie natomiast liczba drobin wody i odległości między drobinami substancji rozpuszczonej.
- Zawsze zachowana jest **masa** składników: masa roztworu jest równa sumie masy substancji rozpuszczonej i masy rozpuszczalnika.
