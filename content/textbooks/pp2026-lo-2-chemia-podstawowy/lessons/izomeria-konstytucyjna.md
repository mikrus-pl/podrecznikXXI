---
title: "Te same atomy, zupełnie inne substancje: izomery konstytucyjne"
requirements: ["XII.2", "XII.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na przykładzie etanolu i eteru dimetylowego, dlaczego związki o tym samym wzorze sumarycznym mogą mieć drastycznie różne temperatury wrzenia i właściwości,'
  - 'rozróżnisz trzy rodzaje izomerii konstytucyjnej: szkieletową, położenia (wiązania wielokrotnego, podstawnika lub grupy funkcyjnej) oraz grup funkcyjnych,'
  - 'zastosujesz systematyczną strategię rysowania wszystkich izomerów konstytucyjnych (do 8 atomów węgla) bez pomijania i dublowania struktur,'
  - 'unikniesz pułapki „zgiętego lub obróconego łańcucha”, wykorzystując test nazwy IUPAC do wykrywania identycznych cząsteczek.'
keywords: [izomeria konstytucyjna, izomery, izomeria szkieletowa, izomeria położenia, izomeria grup funkcyjnych, swobodny obrót, wzór sumaryczny, budowa cząsteczki]
---

## Pudełko z 9 klockami i różnica stu stopni

Wyobraź sobie pudełko z dokładnie dziewięcioma klockami atomowymi: dwoma atomami węgla, sześcioma atomami wodoru i jednym atomem tlenu – czyli wzór sumaryczny **$\text{C}_2\text{H}_6\text{O}$**. W chemii nieorganicznej wzór $\text{H}_2\text{O}$ albo $\text{CO}_2$ opisuje zawsze jedną, konkretną substancję. Czy tak samo działa to w chemii organicznej?

Złóż te dziewięć klocków na dwa różne sposoby – oba w 100% zgodne z teorią strukturalną (każdy $\text{C}$ ma $4$ wiązania, $\text{O}$ ma $2$, a każdy $\text{H}$ ma $1$):

```text
  Substancja A: ETANOL                      Substancja B: ETER DIMETYLOWY
  CH3 - CH2 - OH                            CH3 - O - CH3

      H   H                                     H       H
      |   |                                     |       |
  H - C - C - O - H                         H - C - O - C - H
      |   |                                     |       |
      H   H                                     H       H

  Stan skupienia (20 °C): CIECZ             Stan skupienia (20 °C): GAZ
  Temperatura wrzenia: +78 °C               Temperatura wrzenia: -24 °C
  Rozpuszczalnosc w wodzie: bez ograniczen  Rozpuszczalnosc w wodzie: ograniczona
                                            (ok. 7 g w 100 g wody, 20 °C)
```

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Dziewięć klocków, dwa związki'
caption: 'Oba związki mają wzór $\text{C}_2\text{H}_6\text{O}$. Kliknij miniaturę pod rysunkiem, żeby przełączyć się między nimi. Czerwona kulka to tlen.'
height: 480
params: { widok: izomery, wzor: C2H6O }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: strukturalny
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: obrot, label: Obróć model, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: Pierwszy sposób
    text: 'Tlen na końcu łańcucha: $\text{C}-\text{C}-\text{O}-\text{H}$. Policz kreski: przy każdym węglu 4, przy tlenie 2, przy każdym wodorze 1. To **etanol**.'
    state: { nr: 1, zapis: strukturalny, obrot: 0 }
  - title: Drugi sposób
    text: 'Te same 9 atomów, ale tlen stoi **między** atomami węgla: $\text{C}-\text{O}-\text{C}$. Reguły wiązań też są spełnione. To **eter dimetylowy**.'
    state: { nr: 2, zapis: strukturalny, obrot: 0 }
  - title: Co się zmieniło?
    text: 'W etanolu jeden atom wodoru jest związany z tlenem. W eterze wszystkie sześć atomów wodoru siedzi przy węglach. Sprawdź to na modelu.'
    state: { nr: 2, zapis: model, obrot: 0 }
  - title: Dwie różne substancje
    text: 'Etanol wrze w $+78^\circ\text{C}$, eter dimetylowy w $-24^\circ\text{C}$. Ten sam spis atomów, inna kolejność połączeń – inne właściwości.'
    state: { nr: 1, zapis: model, obrot: 0 }
    focus: nazwa
  - title: Twoja kolej
    text: 'Przełączaj izomery i zapisy. W którym zapisie różnicę widać najszybciej?'
    state: { nr: 1, zapis: polstrukturalny, obrot: 0 }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel tworzy zawsze **4 wiązania**. W modelu to grafitowe kulki, we wzorze szkieletowym – każdy koniec kreski i każde załamanie.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór tworzy **1 wiązanie**. We wzorze półstrukturalnym jest zwinięty w grupy $\text{CH}_3$, $\text{CH}_2$, $\text{CH}$, a we wzorze szkieletowym przy węglu nie rysuje się go wcale.'
  - id: atom-o
    name: Atom tlenu
    text: 'Tlen tworzy **2 wiązania**. Jest heteroatomem, więc w każdym zapisie – także szkieletowym – wpisujemy go jawnie, razem z atomem H, jeśli jest z nim związany ($-\text{OH}$).'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
  - id: izomery
    name: Pasek izomerów
    text: 'Każda miniatura to inny izomer konstytucyjny – ten sam wzór sumaryczny, inna kolejność połączeń. Kliknij miniaturę, żeby obejrzeć izomer w dużym polu.'
```

Oba związki mają **dokładnie taką samą masę cząsteczkową** ($46\text{ u}$) i **identyczny wzór sumaryczny $\text{C}_2\text{H}_6\text{O}$**. A jednak etanol jest w temperaturze pokojowej cieczą wrzącą dopiero w $+78^\circ\text{C}$, podczas gdy eter dimetylowy to lotny gaz wrzący w $-24^\circ\text{C}$ (stosowany m.in. jako gaz pędny w aerozolach). Różnica temperatur wrzenia wynosi ponad **$100^\circ\text{C}$**!

## Głębokie „dlaczego?”: jak kolejność połączeń decyduje o świecie?

Zobacz najpierw, co dzieje się między cząsteczkami obu izomerów w tej samej temperaturze.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: 'Etanol i eter dimetylowy w 20 °C'
caption: 'Rysunek jest płaski i umowny: atomów wodoru przy węglu nie rysujemy, cząsteczek jest tylko kilka, a w gazie byłyby od siebie dużo dalej.'
height: 460
params: { substancja: etanol, temperatura: 20 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    value: etanol
    options: [{ value: etanol, label: etanol }, { value: eter, label: eter dimetylowy }]
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 300, step: 2, value: 20, unit: '°C' }
  - { id: ladunki, label: 'Pokaż δ⁺ i δ⁻', type: toggle, value: false }
steps:
  - title: Etanol w temperaturze pokojowej
    text: 'Sześć cząsteczek etanolu leży ciasno – to ciecz. Między nimi biegną kropkowane linie: od wodoru grupy $-\text{OH}$ jednej cząsteczki do tlenu sąsiedniej.'
    state: { substancja: etanol, temperatura: 20, ladunki: false }
  - title: Skąd to przyciąganie?
    text: 'W wiązaniu $\text{O}-\text{H}$ tlen ściąga elektrony: sam ma ładunek $\delta^-$, a wodór $\delta^+$. Plus jednej cząsteczki przyciąga minus drugiej.'
    state: { substancja: etanol, temperatura: 20, ladunki: true }
    focus: grupa-oh
  - title: Eter w tej samej temperaturze
    text: 'Eter dimetylowy też ma atom tlenu, ale żaden wodór nie jest z nim związany. Nie ma mostków – w $20^\circ\text{C}$ cząsteczki dawno się rozleciały: to gaz.'
    state: { substancja: eter, temperatura: 20, ladunki: false }
  - title: Eter trzeba mocno schłodzić
    text: 'Dopiero poniżej $-24^\circ\text{C}$ słabe oddziaływania wystarczają, żeby utrzymać cząsteczki eteru razem. Mostków nadal nie ma.'
    state: { substancja: eter, temperatura: -40, ladunki: false }
  - title: Etanol trzeba mocno ogrzać
    text: 'Żeby rozerwać mostki między cząsteczkami etanolu, potrzeba aż $+78^\circ\text{C}$. Zauważ: po odparowaniu każda cząsteczka jest nadal cała.'
    state: { substancja: etanol, temperatura: 80, ladunki: false }
parts:
  - id: czasteczka
    name: Cząsteczka
    text: 'Szara kulka to atom węgla razem ze swoimi atomami wodoru (nie są narysowane), czerwona – tlen, mała jasna – atom wodoru związany z tlenem. Pełne kreski to wiązania kowalencyjne: nie zrywają się ani podczas parowania, ani wrzenia.'
  - id: grupa-oh
    name: Grupa O–H
    text: 'Tlen mocno ściąga wspólną parę elektronów ($\Delta E = 1{,}24$): przy tlenie jest $\delta^-$, przy wodorze $\delta^+$. Tylko taki „odsłonięty” wodór może utworzyć mostek.'
  - id: wiazanie-wodorowe
    name: Wiązanie wodorowe
    text: 'Kropkowana linia: przyciąganie między wodorem $\delta^+$ z grupy $\text{O}-\text{H}$ a wolną parą elektronową tlenu $\delta^-$ **sąsiedniej** cząsteczki. Dużo słabsze od wiązania kowalencyjnego, ale ok. 10 razy silniejsze od zwykłych oddziaływań między cząsteczkami niepolarnymi.'
  - id: termometr
    name: Temperatura i punkt wrzenia
    text: 'Limonkowa kreska to temperatura wrzenia wybranej substancji. Im mocniej cząsteczki trzymają się nawzajem, tym dalej w prawo leży.'
  - id: odczyty
    name: Odczyty
    text: 'Masa cząsteczkowa policzona z atomów, liczba wiązań $\text{O}-\text{H}$ w jednej cząsteczce i liczba mostków wodorowych widocznych na rysunku.'
```

Dlaczego przełożenie jednego atomu tlenu o jedno miejsce w lewo zmienia spokojną ciecz w gaz? Zajrzyj na poziom oddziaływań między sąsiednimi cząsteczkami:
- W **etanolu** ($\text{CH}_3-\text{CH}_2-\text{OH}$) atom wodoru jest przyłączony bezpośrednio do silnie elektroujemnego atomu tlenu ($\text{O}^{\delta-}-\text{H}^{\delta+}$). Powstaje silny biegun dodatni na wodorze i ujemny na tlenie. Sąsiednie cząsteczki etanolu mocno „sczepiają się” ze sobą silnymi przyciąganiami elektrostatycznymi (wiązaniami wodorowymi) oraz chętnie przyciągają dipole wody. Aby oderwać cząsteczki etanolu od siebie i zamienić ciecz w parę, trzeba dostarczyć sporo energii cieplnej – stąd wysoka temperatura wrzenia ($+78^\circ\text{C}$).
- W **eterze dimetylowym** ($\text{CH}_3-\text{O}-\text{CH}_3$) tlen siedzi schowany pomiędzy dwoma atomami węgla, a wszystkie sześć atomów wodoru przyczepionych jest wyłącznie do węgla ($\text{C}-\text{H}$). Nie ma tam grupy $-\text{OH}$, więc sąsiednie cząsteczki eteru nie potrafią tworzyć ze sobą wiązań wodorowych! Przyciągają się znacznie słabiej, dlatego już w $-24^\circ\text{C}$ swobodnie ulatują jako gaz.

Płynie stąd jedna z najważniejszych prawd chemii organicznej: **o właściwościach substancji nie decyduje sam spis atomów, lecz kolejność i sposób ich połączenia** – czyli **konstytucja** cząsteczki!

```callout
kind: definicja
title: Izomeria konstytucyjna i izomery konstytucyjne
text: '**Izomery konstytucyjne** (z gr. *isos* – równy, *meros* – część; łac. *constitutio* – budowa) to różne związki chemiczne o **tym samym wzorze sumarycznym**, ale **odmiennej kolejności połączenia atomów** (różnych wzorach strukturalnych), wykazujące odmienne właściwości fizyczne lub chemiczne.'
```

## Trzy rodzaje izomerii konstytucyjnej

Kiedy porównujesz dwa izomery konstytucyjne, różnica w ich budowie wpada zwykle w jedną z trzech przejrzystych kategorii.

### 1. Izomeria szkieletowa (łańcuchowa) – prosty wąż czy rozgałęzione drzewo?
Izomery szkieletowe należą do tej samej klasy związków, ale różnią się **kształtem szkieletu węglowego** – jeden ma łańcuch prosty, a drugi rozgałęziony (albo różnie rozgałęziony).

Zastanów się przez chwilę: dlaczego **metan ($\text{CH}_4$), etan ($\text{C}_2\text{H}_6$) i propan ($\text{C}_3\text{H}_8$) NIE mają izomerów**? Wyobraź sobie $1$, $2$ lub $3$ koraliki połączone sznurkiem. Jeden koralik leży sam, dwa zawsze tworzą odcinek, a trzy koraliki zawsze mają jeden koralik w środku i dwa na końcach – jakkolwiek je zegniesz, kolejność połączeń jest zawsze taka sama! Dopiero od **czterech atomów węgla** (**butan, $\text{C}_4\text{H}_{10}$**) czwarty atom można przyczepić albo na końcu (łańcuch prosty), albo do węgla środkowego (rozgałęzienie):

```text
  Izomery butanu (C4H10) - dokladnie 2 izomery:

  1) butan (temp. wrz. -0,5 °C)         2) 2-metylopropan (temp. wrz. -11,7 °C)
     CH3 - CH2 - CH2 - CH3                 CH3 - CH - CH3
                                                 |
                                                CH3
```

Zauważ ciekawostkę fizyczną: `butan` wrze o ponad $11^\circ\text{C}$ wyżej niż `2-metylopropan`! Dlaczego? Podłużne, proste cząsteczki butanu potrafią układać się ciasno jedna przy drugiej (jak zapałki w pudełku) i stykać dużą powierzchnią. Rozgałęziony, bardziej „kulisty” `2-metylopropan` styka się z sąsiadami mniejszą powierzchnią, więc słabsze przyciągania łatwiej rozerwać podczas wrzenia!

Dla **pentanu ($\text{C}_5\text{H}_{12}$)** istnieją już dokładnie **$3$ izomery szkieletowe**:
- **pentan:** $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{CH}_3$ (temp. wrz. $+36^\circ\text{C}$),
- **2-metylobutan:** $\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3$ (temp. wrz. $+28^\circ\text{C}$),
- **2,2-dimetylopropan:** $\text{C}(\text{CH}_3)_4$ – jeden środkowy węgiel otoczony czterema grupami $-\text{CH}_3$ (temp. wrz. zaledwie $+9{,}5^\circ\text{C}$, bo jest niemal idealną kulką!).

### 2. Izomeria położenia – ten sam szkielet, inne miejsce „akcji”
Tutaj szkielet węglowy i rodzaj wiązania lub grupy funkcyjnej są takie same, ale **zmienia się pozycja (lokant)** wiązania wielokrotnego, podstawnika halogenowego albo grupy funkcyjnej wzdłuż tego łańcucha!
- **Położenie wiązania podwójnego ($\text{C}_4\text{H}_8$):**
  - `but-1-en`: $\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$
  - `but-2-en`: $\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$
- **Położenie grupy hydroksylowej ($\text{C}_3\text{H}_8\text{O}$):**
  - `propan-1-ol`: $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ (wrze w $+97^\circ\text{C}$)
  - `propan-2-ol`: $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ (wrze w $+82^\circ\text{C}$ – popularny alkohol izopropylowy do czyszczenia elektroniki!)
- **Położenie podstawnika halogenowego ($\text{C}_4\text{H}_9\text{Cl}$):**
  - `1-chlorobutan`: $\text{CH}_2(\text{Cl})-\text{CH}_2-\text{CH}_2-\text{CH}_3$
  - `2-chlorobutan`: $\text{CH}_3-\text{CH}(\text{Cl})-\text{CH}_2-\text{CH}_3$

### 3. Izomeria grup funkcyjnych – zupełnie inna klasa z tych samych atomów
To najbardziej efektowny rodzaj izomerii: te same atomy układają się w **zupełnie inną grupę funkcyjną** (albo zamykają w pierścień zamiast tworzyć wiązanie podwójne), przez co izomery należą do **odmiennych klas związków**!
- **Alkohole i etery ($\text{C}_2\text{H}_6\text{O}$):** `etanol` ($\text{CH}_3-\text{CH}_2-\text{OH}$) oraz `eter dimetylowy` ($\text{CH}_3-\text{O}-\text{CH}_3$).
- **Kwasy karboksylowe i estry ($\text{C}_3\text{H}_6\text{O}_2$):**
  - `kwas propanowy`: $\text{CH}_3-\text{CH}_2-\text{COOH}$ (ostra, kwaśna ciecz wrząca w $+141^\circ\text{C}$),
  - `etanian metylu` (octan metylu): $\text{CH}_3-\text{COO}-\text{CH}_3$ (pachnący ester wrzący już w $+57^\circ\text{C}$!),
  - `metanian etylu` (mrówczan etylu): $\text{H}-\text{COO}-\text{CH}_2-\text{CH}_3$ (ester o zapachu rumu i malin, wrze w $+54^\circ\text{C}$).
- **Alkeny i cykloalkany ($\text{C}_4\text{H}_8$):** `but-1-en` ($\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$, otwarty łańcuch z wiązaniem podwójnym) oraz `cyklobutan` (czteroczłonowy pierścień z samymi wiązaniami pojedynczymi – zamknięcie pierścienia „kosztuje” dokładnie $2$ atomy wodoru, tak samo jak utworzenie wiązania podwójnego!).

| Rodzaj izomerii | Co pozostaje wspólne? | Co się zmienia? | Klasyczna para przykładów |
| :--- | :--- | :--- | :--- |
| **Szkieletowa** | wzór sumaryczny, klasa związków | kształt łańcucha (prosty vs rozgałęziony) | `butan` i `2-metylopropan` ($\text{C}_4\text{H}_{10}$) |
| **Położenia** | wzór sumaryczny, szkielet, klasa | lokant wiązania wielokrotnego, grupy $-\text{OH}$ lub halogenu | `propan-1-ol` i `propan-2-ol` ($\text{C}_3\text{H}_8\text{O}$) |
| **Grup funkcyjnych** | wyłącznie wzór sumaryczny | rodzaj grupy funkcyjnej i klasa związków | `kwas propanowy` i `etanian metylu` ($\text{C}_3\text{H}_6\text{O}_2$) |

## Największa pułapka: zgięty łańcuch to NIE jest nowy izomer!

Spójrz na cztery poniższe rysunki cząsteczki $\text{C}_5\text{H}_{12}$. Ile różnych związków widzisz na ekranie?

```text
       (1)                     (2)                      (3)                   (4)
  CH3-CH-CH2-CH3          CH3-CH2-CH-CH3              CH3                     CH2-CH3
      |                           |                    |                      |
     CH3                         CH3              CH3-CH-CH2-CH3          CH3-CH-CH3
```

Zaskoczenie? **Wszystkie cztery rysunki przedstawiają dokładnie TEN SAM związek: 2-metylobutan!**
Sprawdź to na modelu: kliknij rysunek, a model ustawi się tak, jak go narysowano.

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Cztery rysunki, jeden model'
caption: 'Model jest zawsze ten sam – zmienia się tylko to, z której strony na niego patrzysz, i ustawienie końca łańcucha. Suwakami możesz obracać go samodzielnie.'
height: 480
params: { widok: pulapka, rysunek: 1, obrot: 180 }
controls:
  - { id: obrot, label: Obrót wokół osi pionowej, type: slider, min: 0, max: 360, step: 15, value: 180, unit: '°' }
  - { id: przewrot, label: Obrót wokół osi poziomej, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
  - { id: skret, label: Obrót końca wokół wiązania C2–C3, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
  - { id: lancuch, label: Ponumeruj najdłuższy łańcuch, type: toggle, value: false }
steps:
  - title: Rysunek (1)
    text: 'Łańcuch czterech atomów węgla i grupa $-\text{CH}_3$ przy drugim od lewej. Model stoi tak samo jak rysunek.'
    state: { rysunek: 1, obrot: 180, przewrot: 0, skret: 0, lancuch: false }
  - title: 'Rysunek (2): druga strona'
    text: 'Obchodzimy model dookoła – o $180^\circ$ wokół osi pionowej. Lewa strona staje się prawą, a gałązka jest teraz trzecia od lewej. Nic nie zostało rozerwane.'
    state: { rysunek: 2, obrot: 0, przewrot: 0, skret: 0, lancuch: false }
  - title: 'Rysunek (3): do góry nogami'
    text: 'Wracamy do ustawienia (1) i przewracamy model wokół osi poziomej. Gałązka, która była na dole, jest u góry.'
    state: { rysunek: 3, obrot: 180, przewrot: 180, skret: 0, lancuch: false }
  - title: 'Rysunek (4): zgięty łańcuch'
    text: 'Koniec łańcucha obraca się wokół pojedynczego wiązania C2–C3, jak koło na osi. Łańcuch wygląda na zgięty, ale kolejność połączeń jest ta sama.'
    state: { rysunek: 4, obrot: 180, przewrot: 0, skret: 120, lancuch: false }
  - title: Test nazwy
    text: 'Ponumeruj najdłuższy łańcuch w każdym rysunku – może zakręcać! Wszędzie ma 4 atomy węgla, a grupa $-\text{CH}_3$ stoi przy C2. Cztery razy ta sama nazwa: **2-metylobutan**.'
    state: { rysunek: 4, obrot: 180, przewrot: 0, skret: 120, lancuch: true }
  - title: Twoja kolej
    text: 'Obracaj model suwakami. Czy uda Ci się ustawić go tak, żeby zmieniła się kolejność połączeń atomów?'
    state: { rysunek: 1, obrot: 180, przewrot: 0, skret: 0, lancuch: true }
parts:
  - id: rysunki
    name: Cztery rysunki
    text: 'Rysunki z lekcji. Różnią się ustawieniem na kartce, ale w każdym te same atomy są połączone z tymi samymi sąsiadami.'
  - id: model-3d
    name: Model przestrzenny
    text: 'Jedna cząsteczka 2-metylobutanu. Możesz ją obracać w całości albo obrócić jej koniec wokół wiązania C2–C3 – wokół wiązań pojedynczych fragmenty obracają się swobodnie.'
  - id: lancuch-glowny
    name: Najdłuższy łańcuch
    text: 'Limonkowe wiązania i numery 1–4. Numerujemy od końca bliższego gałęzi, więc grupa $-\text{CH}_3$ zawsze dostaje lokant 2.'
  - id: opis-zapisu
    name: Co zrobiono z modelem
    text: 'Opis bieżącego ustawienia. Żeby powstał **inny** izomer, trzeba by rozerwać wiązanie i przyczepić atom w innym miejscu.'
```

Dlaczego tak łatwo dać się tu nabrać? Ponieważ na płaskiej kartce cząsteczki wyglądają na sztywno przyklejone do papieru. W rzeczywistości jednak **wokół pojedynczych wiązań $\text{C}-\text{C}$ fragmenty cząsteczki obracają się swobodnie** (jak koła na osi), a sama cząsteczka koziołkuje w przestrzeni 3D w każdą stronę – nie istnieje dla niej „lewa”, „prawa”, „góra” ani „dół”!
- Rysunek (2) to po prostu rysunek (1) obrócony o $180^\circ$ (jakby zajrzeć z drugiej strony kartki).
- Rysunek (3) ma tylko grupę $-\text{CH}_3$ obróconą w górę zamiast w dół.
- Rysunek (4) to ten sam łańcuch lekko zgięty na pojedynczym wiązaniu!

```callout
kind: zapamietaj
title: Złoty test na duplikaty – test nazwy IUPAC!
text: 'Aby stworzyć nowy izomer konstytucyjny, musisz w myślach **rozerwać wiązanie chemiczne i przyczepić atom w innym miejscu** – samo zginanie lub obracanie nie tworzy nowej substancji! Jeśli masz wątpliwości, czy dwa narysowane wzory to różne izomery, czy duplikaty, **nazwij oba zgodnie z zasadami IUPAC**. Jeśli oba dają dokładnie tę samą nazwę (np. oba wychodzą `2-metylobutan`), to jest to **ta sama cząsteczka**!'
```

## Jak systematycznie narysować WSZYSTKIE izomery bez pominięć i dubli?

Liczba możliwych izomerów rośnie błyskawicznie wraz z liczbą atomów węgla: dla $\text{C}_4\text{H}_{10}$ są $2$, dla $\text{C}_5\text{H}_{12}$ są $3$, dla $\text{C}_6\text{H}_{14}$ jest $5$, dla $\text{C}_7\text{H}_{16}$ jest już $9$, a dla $\text{C}_8\text{H}_{18}$ aż **$18$**! Gdyby rysować je „na wyczucie”, łatwo coś przeoczyć albo narysować dwa razy to samo. Użyj sprawdzonej metody **skracania łańcucha o jeden atom węgla naraz**!

Prześledź tę metodę najpierw na rysunku: kolejne izomery heksanu pojawiają się w pasku pod spodem.

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Polowanie na izomery heksanu'
caption: 'Wzór sumaryczny każdego izomeru jest liczony z rysunku – zawsze wychodzi $\text{C}_6\text{H}_{14}$. Limonkowe wiązania i numery pokazują łańcuch główny.'
height: 480
params: { widok: izomery, wzor: C6H14, lancuch: true }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: polstrukturalny
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: lancuch, label: Łańcuch główny i numery, type: toggle, value: true }
steps:
  - title: Najdłuższy łańcuch
    text: 'Wszystkie 6 atomów węgla w jednym łańcuchu – **heksan**. To zawsze pierwszy izomer.'
    state: { nr: 1, pokaz: 1, zapis: polstrukturalny, lancuch: true }
  - title: Łańcuch o jeden krótszy
    text: 'Zostaje 5 atomów w łańcuchu i jedna gałązka $-\text{CH}_3$. Na końcu łańcucha tylko by go wydłużyła, więc przyczepiamy ją do C2: **2-metylopentan**.'
    state: { nr: 2, pokaz: 2, zapis: polstrukturalny, lancuch: true }
  - title: Gałązka o jedno miejsce dalej
    text: 'Przy C3 powstaje nowy związek: **3-metylopentan**. A przy C4? Licząc od drugiego końca, to znów C2 – ten izomer już mamy.'
    state: { nr: 3, pokaz: 3, zapis: polstrukturalny, lancuch: true }
  - title: Łańcuch o dwa krótszy
    text: 'W łańcuchu 4 atomy węgla, na gałązki zostają 2. Obie przy C2: **2,2-dimetylobutan**.'
    state: { nr: 4, pokaz: 4, zapis: polstrukturalny, lancuch: true }
  - title: Po jednej na C2 i C3
    text: '**2,3-dimetylobutan**. Pasek jest pełny: 5 izomerów, 5 różnych nazw.'
    state: { nr: 5, pokaz: 5, zapis: polstrukturalny, lancuch: true }
  - title: Te same izomery w zygzaku
    text: 'We wzorach szkieletowych różnice widać od razu: liczy się to, ile odcinków ma łańcuch i gdzie odchodzi gałązka.'
    state: { nr: 4, pokaz: 5, zapis: szkieletowy, lancuch: true }
  - title: Twoja kolej
    text: 'Klikaj miniatury i obejrzyj modele. Który izomer jest najbardziej „kulisty”? Zgodnie z tym, co wiesz o butanie i 2-metylopropanie, powinien wrzeć najniżej.'
    state: { nr: 1, pokaz: 5, zapis: model, lancuch: false }
parts:
  - id: lancuch-glowny
    name: Łańcuch główny i lokanty
    text: 'Najdłuższy ciągły łańcuch atomów węgla (limonkowe wiązania) i numery jego atomów – **lokanty**. Numerujemy od tego końca, który daje niższe numery.'
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel tworzy zawsze **4 wiązania**. W modelu to grafitowe kulki, we wzorze szkieletowym – każdy koniec kreski i każde załamanie.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór tworzy **1 wiązanie**. We wzorze półstrukturalnym jest zwinięty w grupy $\text{CH}_3$, $\text{CH}_2$, $\text{CH}$, a we wzorze szkieletowym przy węglu nie rysuje się go wcale.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
  - id: izomery
    name: Pasek izomerów
    text: 'Każda miniatura to inny izomer konstytucyjny – ten sam wzór sumaryczny, inna kolejność połączeń. Kliknij miniaturę, żeby obejrzeć izomer w dużym polu.'
```

```steps
title: Strategia szukania wszystkich izomerów (na przykładzie heksanu, C₆H₁₄)
steps:
  - icon: 1️⃣
    title: Zacznij od najdłuższego prostego łańcucha (6 C)
    text: 'Narysuj prosty łańcuch wszystkich $6$ atomów węgla: `C-C-C-C-C-C`. Masz pierwszy izomer: **heksan**.'
  - icon: 2️⃣
    title: Skróć łańcuch główny o 1 węgiel (do 5 C) i przesuwaj 1-węglową gałązkę
    text: 'Zostaje $1$ węgiel na gałązkę $-\text{CH}_3$. **Nigdy nie doczepiaj jej na końcach (C1 lub C5)**, bo odtworzysz prosty łańcuch $6$-węglowy! Przyczep ją po kolei do wewnętrznych węgli: C2 daje **2-metylopentan**, C3 daje **3-metylopentan**. A C4? Od prawej strony C4 to znowu C2 – duplikat! Odrzucamy.'
  - icon: 3️⃣
    title: Skróć łańcuch główny jeszcze o 1 węgiel (do 4 C) i rozmieść pozostałe 2 węgle
    text: 'Masz łańcuch `C-C-C-C` i $2$ wolne węgle. Możesz je wstawić jako dwie osobne grupy $-\text{CH}_3$: (a) obie na tym samym C2 $\to$ **2,2-dimetylobutan**, (b) po jednej na C2 i C3 $\to$ **2,3-dimetylobutan**. A co z jedną $2$-węglową gałązką $-\text{CH}_2\text{CH}_3$ na C2? Sprawdź najdłuższy łańcuch: miałby znowu $5\text{ C}$ i dałby znany już `3-metylopentan`!'
  - icon: 4️⃣
    title: Sprawdź, czy da się skrócić dalej (do 3 C), i wykonaj test nazw IUPAC
    text: 'Do łańcucha `C-C-C` nie zmieścisz trzech węgli bez wydłużenia łańcucha do minimum $4\text{ C}$ (środkowy C2 ma już $2$ wiązania w łańcuchu, więc pomieści co najwyżej $2$ grupy $-\text{CH}_3$). Masz komplet: dokładnie **$5$ izomerów o różnych nazwach IUPAC**!'
done: Wszystkie 5 izomerów heksanu znalezione bez jednego duplikatu!
```

Zobacz wszystkie **pięć izomerów heksanu ($\text{C}_6\text{H}_{14}$)** zestawionych razem we wzorach półstrukturalnych:

```text
  1) heksan                     CH3 - CH2 - CH2 - CH2 - CH2 - CH3

  2) 2-metylopentan             CH3 - CH(CH3) - CH2 - CH2 - CH3

  3) 3-metylopentan             CH3 - CH2 - CH(CH3) - CH2 - CH3

  4) 2,2-dimetylobutan          CH3 - C(CH3)2 - CH2 - CH3

  5) 2,3-dimetylobutan          CH3 - CH(CH3) - CH(CH3) - CH3
```

Sprawdź dla pewności liczbę atomów w każdym z pięciu wzorów: każdy zawiera dokładnie **$6$ atomów węgla i $14$ atomów wodoru** ($\text{C}_6\text{H}_{14}$), a każdy ma inną nazwę systematyczną!

## Poćwicz rozpoznawanie i rysowanie izomerów

```match
title: Dopasuj parę związków do odpowiedniej relacji
pairs:
  - { left: '$\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$ oraz $\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_3$', right: 'Izomeria szkieletowa (łańcuchowa)' }
  - { left: '$\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$ oraz $\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$', right: 'Izomeria położenia wiązania podwójnego' }
  - { left: '$\text{CH}_3-\text{CH}_2-\text{COOH}$ oraz $\text{CH}_3-\text{COO}-\text{CH}_3$', right: 'Izomeria grup funkcyjnych (kwas i ester)' }
  - { left: '$\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ oraz $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$', right: 'Izomeria położenia grupy funkcyjnej' }
  - { left: '$\text{CH}_3-\text{CH}(\text{Cl})-\text{CH}_2-\text{CH}_3$ oraz $\text{CH}_3-\text{CH}_2-\text{CH}(\text{Cl})-\text{CH}_3$', right: 'To NIE są izomery – to ta sama cząsteczka (2-chlorobutan)!' }
```

```reveal
title: 'Zadanie 1: Znajdź wszystkie 4 izomery chlorobutanu (C₄H₉Cl)'
prompt: 'Korzystając z metody skracania łańcucha, zapisz wzory półstrukturalne i nazwy systematyczne wszystkich **czterech** izomerów konstytucyjnych o wzorze sumarycznym $\text{C}_4\text{H}_9\text{Cl}$.'
hint: 'Najpierw przypomnij sobie oba możliwe szkielety węglowe dla 4 atomów węgla (`butan` i `2-metylopropan`), a następnie na każdym z tych dwóch szkieletów poszukaj wszystkich nierównocennych pozycji dla atomu chloru.'
answer: |
  Szkielet 4-węglowy prosty (`butan`) daje $2$ nierównocenne miejsca dla chloru (C1 i C2; C3 i C4 są ich odbiciami):
  1. **1-chlorobutan:** $\text{CH}_2(\text{Cl})-\text{CH}_2-\text{CH}_2-\text{CH}_3$
  2. **2-chlorobutan:** $\text{CH}_3-\text{CH}(\text{Cl})-\text{CH}_2-\text{CH}_3$

  Szkielet rozgałęziony (`2-metylopropan`) również daje $2$ nierównocenne miejsca (jeden z trzech zewnętrznych węgli lub węgiel środkowy):
  3. **1-chloro-2-metylopropan:** $\text{CH}_2(\text{Cl})-\text{CH}(\text{CH}_3)-\text{CH}_3$
  4. **2-chloro-2-metylopropan:** $\text{CH}_3-\text{C}(\text{Cl})(\text{CH}_3)-\text{CH}_3$

  Wszystkie $4$ wzory mają skład $\text{C}_4\text{H}_9\text{Cl}$ i cztery różne nazwy IUPAC!
```

```reveal
title: 'Zadanie 2: Zbuduj kwasy i estry z wzoru C₄H₈O₂'
prompt: 'Dla wzoru sumarycznego $\text{C}_4\text{H}_8\text{O}_2$ podaj po dwa przykłady izomerów będących **kwasami karboksylowymi** oraz po dwa przykłady izomerów będących **estrami** (wraz z ich nazwami systematycznymi). Jakiego rodzaju izomeria zachodzi między kwasem a estrem z tej grupy?'
hint: 'W kwasie 1 atom węgla jest już w grupie $-\text{COOH}$, więc zostają $3$ atomy węgla na łańcuch – możesz je ułożyć prosto albo z rozgałęzieniem! W estrze podziel $4$ atomy węgla na część kwasową (minimum $1\text{ C}$) i część alkoholową (minimum $1\text{ C}$): $1+3$, $2+2$ albo $3+1$.'
answer: |
  **Kwasy karboksylowe** ($\text{C}_4\text{H}_8\text{O}_2$):
  - **kwas butanowy:** $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{COOH}$
  - **kwas 2-metylopropanowy:** $\text{CH}_3-\text{CH}(\text{CH}_3)-\text{COOH}$

  **Przykładowe estry** ($\text{C}_4\text{H}_8\text{O}_2$):
  - **etanian etylu (octan etylu):** $\text{CH}_3-\text{COO}-\text{CH}_2-\text{CH}_3$
  - **propanian metylu:** $\text{CH}_3-\text{CH}_2-\text{COO}-\text{CH}_3$
  *(Istnieją też jeszcze dwa estry z kwasem mrówkowym: metanian propylu i metanian izopropylu!)*

  Między dowolnym kwasem karboksylowym a dowolnym estrem z tej listy zachodzi **izomeria grup funkcyjnych** (mają ten sam wzór sumaryczny $\text{C}_4\text{H}_8\text{O}_2$, ale inne grupy funkcyjne i należą do różnych klas związków).
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego etanol ($\text{CH}_3-\text{CH}_2-\text{OH}$) wrze w $+78^\circ\text{C}$, a jego izomer konstytucyjny – eter dimetylowy ($\text{CH}_3-\text{O}-\text{CH}_3$) – wrze już w $-24^\circ\text{C}$?'
    options:
      - text: 'W etanolu występuje polarna grupa $-\text{OH}$, dzięki której cząsteczki tworzą między sobą silne oddziaływania (wiązania wodorowe), podczas gdy w eterze dimetylowym tlen jest między węglami i brak wiązań $\text{O}-\text{H}$.'
        correct: true
      - text: 'Cząsteczka etanolu ma znacznie większą masę cząsteczkową niż cząsteczka eteru dimetylowego.'
        feedback: 'Oba związki są izomerami o tym samym wzorze $\text{C}_2\text{H}_6\text{O}$, więc ich masy cząsteczkowe są identyczne (wynoszą dokładnie $46\text{ u}$).'
      - text: 'Eter dimetylowy zawiera wiązanie podwójne $\text{C}=\text{O}$, które ułatwia parowanie.'
        feedback: 'W eterze dimetylowym wszystkie wiązania są pojedyncze ($\text{CH}_3-\text{O}-\text{CH}_3$) – nie ma tam wiązania podwójnego $\text{C}=\text{O}$.'
  - question: 'Która z poniższych par związków NIE stanowi pary izomerów konstytucyjnych?'
    options:
      - text: '`but-1-en` ($\text{C}_4\text{H}_8$) i `but-1-yn` ($\text{C}_4\text{H}_6$)'
        correct: true
      - text: '`kwas propanowy` i `etanian metylu`'
        feedback: 'Oba mają dokładnie ten sam wzór sumaryczny $\text{C}_3\text{H}_6\text{O}_2$ i różne grupy funkcyjne – są klasyczną parą izomerów grup funkcyjnych.'
      - text: '`pentan` i `2,2-dimetylopropan`'
        feedback: 'Oba mają wzór sumaryczny $\text{C}_5\text{H}_{12}$ i różne szkielety – są parą izomerów szkieletowych.'
      - text: '`but-1-en` i `cyklobutan`'
        feedback: 'Oba mają wzór sumaryczny $\text{C}_4\text{H}_8$ (wiązanie podwójne i zamknięcie pierścienia w obu przypadkach zmniejszają liczbę wodorów o $2$ względem butanu) – są izomerami konstytucyjnymi.'
    explanation: 'Izomery MUSZĄ mieć identyczny wzór sumaryczny! `but-1-en` ma wzór $\text{C}_4\text{H}_8$, a `but-1-yn` ma wzór $\text{C}_4\text{H}_6$ – różnią się liczbą atomów wodoru, więc nie są izomerami.'
  - question: 'Ktoś narysował dla wzoru $\text{C}_6\text{H}_{14}$ sześć struktur: `heksan`, `2-metylopentan`, `3-metylopentan`, `4-metylopentan`, `2,2-dimetylobutan` i `2,3-dimetylobutan`. Który z tych rysunków jest duplikatem innego izomeru?'
    options:
      - text: '`4-metylopentan` – to w rzeczywistości obrócony `2-metylopentan`.'
        correct: true
      - text: '`3-metylopentan` – to zgięty `heksan`.'
        feedback: '`3-metylopentan` ma łańcuch główny $5\text{ C}$ i odgałęzienie na środkowym C3 – jest prawdziwym, odrębnym izomerem.'
      - text: '`2,3-dimetylobutan` – to ten sam związek co `2,2-dimetylobutan`.'
        feedback: 'W `2,2-dimetylobutanie` obie grupy metylowe siedzą przy jednym węglu (C2), a w `2,3-dimetylobutanie` przy dwóch sąsiednich (C2 i C3) – aby je zamienić, trzeba rozerwać wiązania, więc to różne izomery!'
      - text: 'Żaden – heksan ma dokładnie $6$ izomerów konstytucyjnych.'
        feedback: 'Heksan ($\text{C}_6\text{H}_{14}$) ma dokładnie **$5$** izomerów! Numerując `4-metylopentan` z właściwej (prawej) strony, od razu widzisz, że to `2-metylopentan`.'
  - question: 'Jakiego rodzaju izomeria występuje w parze: `propan-1-ol` i `propan-2-ol`?'
    options:
      - text: 'Izomeria położenia (grupy funkcyjnej $-\text{OH}$).'
        correct: true
      - text: 'Izomeria szkieletowa.'
        feedback: 'Oba związki mają dokładnie ten sam prosty, $3$-węglowy szkielet propanu – zmieniło się wyłącznie położenie grupy $-\text{OH}$ (z C1 na C2).'
      - text: 'Izomeria grup funkcyjnych.'
        feedback: 'Oba związki mają tę samą grupę funkcyjną ($-\text{OH}$) i oba należą do klasy alkoholi.'
```

## Podsumowanie

- **Izomery konstytucyjne** mają **ten sam wzór sumaryczny**, ale **inną kolejność połączenia atomów** – i dlatego są zupełnie odrębnymi substancjami o innych temperaturach wrzenia, zapachach czy rozpuszczalności (np. ciekły etanol i gazowy eter dimetylowy o wspólnym wzorze $\text{C}_2\text{H}_6\text{O}$).
- Wyróżniamy trzy rodzaje izomerii konstytucyjnej: **szkieletową** (np. `butan` i `2-metylopropan`), **położenia** wiązania wielokrotnego, podstawnika lub grupy funkcyjnej (np. `but-1-en` i `but-2-en`, `propan-1-ol` i `propan-2-ol`) oraz **grup funkcyjnych** (np. `kwas propanowy` i `etanian metylu`).
- Aby narysować wszystkie izomery bez pominięć (np. $2$ izomery butanu, $3$ pentanu, $5$ heksanu), stosuj systematyczną **metodę skracania łańcucha głównego o jeden węgiel naraz** i przesuwania gałązek po wewnętrznych pozycjach.
- Pamiętaj o **swobodnym obrocie wokół pojedynczych wiązań $\text{C}-\text{C}$**: zgięcie lub obrócenie wzoru na kartce nie tworzy nowego izomeru! Zawsze stosuj **test nazwy IUPAC** – dwie struktury o tej samej nazwie systematycznej to ta sama cząsteczka.
