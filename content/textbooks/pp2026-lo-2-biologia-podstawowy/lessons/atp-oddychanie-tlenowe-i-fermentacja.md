---
title: "ATP – uniwersalna waluta energetyczna komórki: oddychanie tlenowe kontra fermentacja mleczanowa"
requirements: ["III.1.2", "III.3.1", "III.3.2", "III.3.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego komórki wykorzystują ATP jako uniwersalny przenośnik energii zamiast spalać glukozę bezpośrednio w każdym procesie,
  - opiszesz budowę ATP oraz mechanizm przemian ATP → ADP i ADP → ATP na poziomie ładunków elektrycznych,
  - porównasz oddychanie tlenowe i fermentację mleczanową pod względem substratów, produktów, lokalizacji w komórce i wydajności energetycznej,
  - wyjaśnisz znaczenie fermentacji mleczanowej w mięśniach i odróżnisz gromadzenie mleczanu od opóźnionej bolesności mięśni (DOMS).
keywords: [ATP, ADP, hydroliza ATP, fosforylacja, oddychanie tlenowe, fermentacja mleczanowa, mitochondria, DOMS]
---

## Banknot 500 zł w automacie na monety

Stoisz przed automatem z biletami, który przyjmuje wyłącznie monety 2-złotowe. W portfelu masz banknot $500\text{ zł}$. Teoretycznie stać Cię na dwieście pięćdziesiąt biletów – a jednak nie kupisz ani jednego, dopóki nie rozmienisz dużego banknotu na drobne, pasujące do szczeliny monety.

Dokładnie tak funkcjonuje ekonomia energetyczna w każdej żywej komórce Twojego ciała. Cząsteczka glukozy albo kwasu tłuszczowego jest jak banknot $500\text{ zł}$ – magazynuje ogromną porcję energii, ale żadne białko w komórce (ani kurcząca się miozyna w mięśniu, ani pompa jonowa w błonie, ani rybosom składający białko) nie ma „gniazda” pasującego do glukozy. Co więcej, uwolnienie całej energii glukozy naraz przypominałoby wybuch – ugotowałoby komórkę zamiast wykonać precyzyjną pracę.

Dlatego w toku ewolucji organizmy wykształciły wspólną, drobną i poręczną monetę energetyczną: **ATP** (**adenozynotrifosforan**, od ang. *adenosine triphosphate*). Zasilane są nią niemal wszystkie procesy wymagające energii – od skurczu serca po wysyłanie impulsów w neuronach.

## Co tu się naprawdę dzieje? Ściśnięta sprężyna z ładunków ujemnych

Czym właściwie jest ATP i skąd bierze się słynna „energia z ATP”? Zamiast wykuwać definicję o „wiązaniu wysokoenergetycznym”, spójrz na fizykę tej cząsteczki.

ATP składa się z trzech elementów:
1. zasady azotowej (**adeniny**),
2. pięciowęglowego cukru (**rybozy**) – razem z adeniną tworzą **adenozynę**,
3. łańcucha **trzech reszt fosforanowych** ($\text{P}-\text{P}-\text{P}$).

Tu kryje się cała tajemnica: **każda z trzech reszt fosforanowych ma w pH komórki ładunek ujemny**. Z fizyki wiesz, że ładunki jednoimienne (minus i minus) **potężnie się odpychają**. Ustawienie trzech ujemnie naładowanych reszt fosforanowych ciasno obok siebie wymaga pokonania tego odpychania – działa to dokładnie tak, jak **ściśnięcie stalowej sprężyny i zatrzaśnięcie jej klamrą**.

- **Rozładowanie sprężyny ($\text{ATP} \to \text{ADP}$, hydroliza ATP):** Gdy białko robocze potrzebuje energii, enzym przecina wiązanie przy trzeciej (skrajnej) reszcie fosforanowej z udziałem cząsteczki wody. Trzeci fosforan (oznaczany jako $\text{P}_i$ – nieorganiczny fosforan) odskakuje! Odpychanie elektryczne gwałtownie spada, odłączone cząsteczki dodatkowo stabilizują się w otoczeniu wody i powstaje znacznie trwalszy **ADP** (**adenozynodifosforan**, tylko dwie reszty fosforanowe), a uwolniona porcja energii napędza konkretną pracę – na przykład zmianę kształtu białka mięśniowego.

$$
\text{ATP} + \text{H}_2\text{O} \longrightarrow \text{ADP} + \text{P}_i + \text{energia do pracy komórki}
$$

- **Ponowne ściśnięcie sprężyny ($\text{ADP} \to \text{ATP}$, fosforylacja ADP):** ADP nie trafia do kosza! Wraca do „elektrowni” komórki (głównie mitochondriów). Tam energia uwolniona z rozkładu glukozy lub tłuszczów ponownie dociska trzecią resztę fosforanową do ADP, odtwarzając naładowaną cząsteczkę ATP.

$$
\text{ADP} + \text{P}_i + \text{energia z rozkładu pokarmu} \longrightarrow \text{ATP} + \text{H}_2\text{O}
$$

```text
         energia z rozkladu glukozy / tluszczow
             (oddychanie komorkowe)
                       |
                       v
     [ADP] + [Pi] ==========> [ A - P ~ P ~ P ]   (ATP: scisnieta sprezyna!)
       ^   ("rozladowana         (---)(---)(---)
       |     bateria")          odpychanie minusow
       |                               |
       +========= [Pi] <===============+
                       |
                       v
         energia przekazana bialkom komorki:
         skurcz miesnia, transport aktywny, synteza bialek
```

```callout
kind: definicja
title: Cykl ATP ↔ ADP
text: '**ATP (adenozynotrifosforan)** to uniwersalny, nietrwały przenośnik energii w komórce (nie magazyn długoterminowy!). Reakcja **$\text{ATP} + \text{H}_2\text{O} \to \text{ADP} + \text{P}_i$** uwalnia energię wykorzystywaną bezpośrednio do pracy komórki, natomiast reakcja **$\text{ADP} + \text{P}_i \to \text{ATP} + \text{H}_2\text{O}$** wiąże energię pozyskaną z katabolizmu (np. rozkładu glukozy).'
```

```callout
kind: ciekawostka
title: Codziennie produkujesz własną masę ciała w ATP!
text: 'ATP jest tak reaktywne i „napięte”, że komórka nie gromadzi go na zapas. W całym Twoim ciele znajduje się w jednej chwili zaledwie około **$50\text{–}100\text{ g}$ ATP** – starczyłoby na kilka sekund życia! Każda cząsteczka krąży jednak w cyklu $\text{ATP} \leftrightarrow \text{ADP}$ kilkaset razy dziennie. W efekcie w ciągu jednej spokojnej doby Twój organizm rozkłada i odtwarza około **$50\text{–}70\text{ kg}$ ATP** – mniej więcej tyle, ile wynosi cała masa Twojego ciała!'
```

## Dwie drogi ładowania ATP: oddychanie tlenowe kontra fermentacja mleczanowa

Skoro wiemy już, że $\text{ADP} \to \text{ATP}$ wymaga dostawy energii z rozkładu paliwa, zobaczmy dwa główne szlaki, jakimi ludzkie komórki ładują ATP z **glukozy** ($\text{C}_6\text{H}_{12}\text{O}_6$).

### 1. Oddychanie tlenowe – wysoka wydajność w mitochondriach

```scene
model: biologia/oddychanie-komorkowe
title: Oddychanie tlenowe w komórce mięśniowej
caption: 'Schemat bez skali: komórka mięśniowa przy naczyniu włosowatym. Żółty romb to glukoza, czerwone kropki – tlen, fioletowe – dwutlenek węgla, błękitne – woda. Liczba porcji energii (4) jest umowna: pokazuje tylko, że energia uwalnia się stopniowo. Naprawdę z jednej glukozy powstaje ok. 30–32 ATP.'
height: 470
start: steps
params: { czas: 0, wysilek: spoczynek }
controls:
  - { id: czas, label: Chwila, type: slider, min: 0, max: 6, step: 0.1, value: 0, unit: s }
  - id: wysilek
    label: Wysiłek
    type: choice
    value: spoczynek
    options:
      - { value: spoczynek, label: spoczynek }
      - { value: bieg, label: bieg }
steps:
  - title: Dwa substraty z krwi
    text: 'Naczynie włosowate dowozi **glukozę** (w osoczu) i **tlen** (w krwinkach czerwonych). Policz cząsteczki tlenu przypadające na jedną glukozę.'
    focus: naczynie-wlosowate
    state: { czas: 0, wysilek: spoczynek }
  - title: Do mitochondrium
    text: 'Glukoza i tlen przechodzą przez błonę komórkową. Główna część rozkładu zachodzi w **mitochondrium**.'
    focus: mitochondrium
    state: { czas: 1.4, wysilek: spoczynek }
  - title: Energia porcjami
    text: 'Glukoza jest rozkładana etapami, a przy każdym uwalnia się porcja energii. Komórka od razu wykorzystuje ją do przyłączenia reszty fosforanowej do ADP – tak „ładuje się” ATP. Reszta energii rozprasza się jako ciepło.'
    focus: energia
    state: { czas: 3.4, wysilek: spoczynek }
  - title: Rozkład całkowity
    text: 'Na końcu zostają tylko proste cząsteczki ubogie w energię: 6 $\text{CO}_2$ i 6 $\text{H}_2\text{O}$. Dlatego oddychanie tlenowe daje aż ok. $30\text{–}32$ cząsteczek ATP z jednej glukozy.'
    focus: rownanie
    state: { czas: 5.4, wysilek: spoczynek }
  - title: Bieg – i granica tej drogi
    text: 'Przełącz na **bieg** i naciśnij przycisk w scenie. Rundy przyspieszają, ale tylko tak szybko, jak krew nadąża dowozić tlen. Gdy to za mało, mięsień dokłada drugą drogę – fermentację mleczanową, o której przeczytasz niżej.'
    state: { czas: 0, wysilek: bieg }
parts:
  - id: naczynie-wlosowate
    name: Naczynie włosowate
    text: 'Dowozi glukozę i tlen, zabiera dwutlenek węgla.'
  - id: blona
    name: Błona komórkowa
    text: 'Przez nią glukoza i tlen wchodzą do komórki, a dwutlenek węgla wychodzi.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Miejsce głównej części oddychania tlenowego. Pierwszy etap rozkładu glukozy (glikoliza) zachodzi w cytozolu.'
  - id: energia
    name: Porcje energii
    text: 'Energia uwalniana etapami z rozkładu glukozy. Część zostaje związana w ATP, reszta rozprasza się jako ciepło.'
  - id: ruch
    name: Włókienka kurczliwe
    text: 'Zużywają ATP do skurczu: ATP rozpada się na ADP i resztę fosforanową.'
  - id: cieplo
    name: Ciepło
    text: 'Część energii, która nie trafiła do ATP.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Nie bierze udziału w wytwarzaniu ATP.'
  - id: rownanie
    name: Zapis reakcji
    text: 'glukoza + tlen → dwutlenek węgla + woda + energia. Świeci ta część zapisu, która właśnie się dzieje.'
```

Gdy komórka ma pod dostatkiem tlenu ($\text{O}_2$), rozkłada glukozę **całkowicie** – aż do ubogich w energię prostych cząsteczek dwutlenku węgla i wody. Pierwszy krótki etap (glikoliza) zachodzi w **cytozolu**, ale cała główna produkcja energii odbywa się w **mitochondriach**.

$$
\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \longrightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} \quad (\text{zysk: ok. } 30\text{–}32\text{ ATP})
$$

To jak spalenie suchego polana drewna do samego końca – do popiołu i dymu. Z jednej cząsteczki glukozy komórka ładuje aż **około $30\text{–}32$ cząsteczki ATP**. Oddychanie tlenowe jest niezwykle ekonomiczne, ale wieloetapowe i ściśle uzależnione od tempa dostarczania tlenu przez płuca i krew.

### 2. Fermentacja mleczanowa – błyskawiczny zryw bez tlenu

Co robi mięsień szkieletowy, kiedy biegniesz sprintem do uciekającego tramwaju i zapotrzebowanie na ATP rośnie sto razy szybciej, niż krew zdąży dowieźć tlen? Przełącza się na **fermentację mleczanową**, która zachodzi w całości w **cytozolu** i w ogóle **nie wymaga tlenu ani mitochondriów**:

$$
\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\text{C}_3\text{H}_6\text{O}_3 \quad (\text{zysk: } 2\text{ ATP})
$$

Produktem jest **kwas mlekowy** ($\text{C}_3\text{H}_6\text{O}_3$), który w środowisku wodnym komórki występuje głównie w postaci zdysocjowanego jonu **mleczanu** (oraz jonu $\text{H}^+$).

**Głębokie „dlaczego?”: po co proces, który daje tylko $2\text{ ATP}$ zamiast $30\text{–}32\text{ ATP}$?**
Różnica w wydajności jest około piętnastokrotna ($15\text{–}16$ razy mniej ATP z jednej glukozy), ponieważ w cząsteczkach mleczanu (3 atomy węgla w każdej) nadal zostaje uwięziona większość energii chemicznej z glukozy (rozkład jest **niecałkowity**). Mimo to fermentacja mleczanowa ratuje życie i wygrywa zawody z dwóch powodów:
1. **Działa bez tlenu** – pozwala pracować mięśniom w chwilowym deficycie tlenu oraz utrzymuje przy życiu **dojrzałe erytrocyty**, które nie mają mitochondriów (dzięki temu same nie zużywają tlenu, który transportują do innych narządów!).
2. **Jest błyskawiczna** – prosty szlak w cytozolu potrafi w jednostce czasu wytwarzać ATP kilkadziesiąt razy szybciej niż pełne oddychanie tlenowe, o ile w mięśniu nie brakuje glukozy z glikogenu.

A energia z mleczanu wcale się nie marnuje! Po zakończeniu sprintu krew zabiera mleczan do wątroby, która (korzystając już z tlenu) odbudowuje z niego glukozę, a część mleczanu na bieżąco spalają tlenowo serce oraz sąsiednie włókna mięśniowe.

| cecha porównawcza | oddychanie tlenowe | fermentacja mleczanowa |
|---|---|---|
| **substraty** | glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) i tlen ($\text{O}_2$) | glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) – **bez tlenu** |
| **produkty** | dwutlenek węgla ($6\text{CO}_2$) i woda ($6\text{H}_2\text{O}$) | kwas mlekowy / mleczan ($2\text{C}_3\text{H}_6\text{O}_3$) |
| **stopień rozkładu glukozy** | całkowity (produkty ubogie w energię) | niecałkowity (mleczan wciąż zawiera dużo energii) |
| **miejsce w komórce** | cytozol (początek) i **mitochondria** (główna część) | wyłącznie **cytozol** |
| **wydajność energetyczna z 1 glukozy** | ok. **$30\text{–}32\text{ ATP}$** | **$2\text{ ATP}$** |
| **szybkość wytwarzania ATP w krótkim zrywie** | umiarkowana (ograniczona dostawą $\text{O}_2$) | bardzo duża (błyskawiczny start) |
| **gdzie występuje u człowieka?** | niemal wszystkie komórki w warunkach tlenowych (szczególnie bogate w mitochondria serce, mózg, mięśnie wytrzymałościowe) | mięśnie szkieletowe przy gwałtownym wysiłku, dojrzałe erytrocyty (brak mitochondriów) |

## Obalmy wielki mit: „zakwasy po dwóch dniach to nie kwas mlekowy!”

```callout
kind: uwaga
title: Skąd bierze się ból mięśni 24–48 godzin po ciężkim treningu?
text: 'Po pierwszym od miesięcy ciężkim treningu nóg następnego dnia trudno wejść po schodach. Prawie każdy mówi wtedy: „Mam straszne zakwasy, pełno kwasu mlekowego w mięśniach!”. **To mit.** Nagromadzenie mleczanu i zakwaszenie środowiska odpowiadają wyłącznie za piekące zmęczenie **podczas samego wysiłku** i tuż po nim. Organizm usuwa nadmiar mleczanu z mięśni i krwi bardzo szybko – już w ciągu **$1\text{–}2\text{ godzin}$** po treningu jego poziom wraca do normy! Ból i sztywność pojawiające się po **$24\text{–}48\text{ godzinach}$** (szczególnie po nowym wysiłku lub pracy hamującej mięśnia, np. zbieganiu z górki i schodzeniu po schodach) to **DOMS** (ang. *delayed onset muscle soreness* – zespół opóźnionej bolesności mięśniowej). Wywołują go **mikrouszkodzenia włókien mięśniowych** oraz towarzyszący im lokalny, naprawczy **ostry stan zapalny**, podczas którego mięsień odbudowuje się jeszcze silniejszy.'
```

## Przykład rachunkowy krok po kroku

**Problem:** Komórka mięśniowa potrzebuje $64\text{ cząsteczek ATP}$. Ile cząsteczek glukozy musi zużyć, jeśli przeprowadza: (a) oddychanie tlenowe (przyjmując $32\text{ ATP}$ z $1$ glukozy), a ile w przypadku (b) fermentacji mleczanowej ($2\text{ ATP}$ z $1$ glukozy)?

```steps
title: Porównanie zużycia glukozy krok po kroku
steps:
  - icon: 🫁
    title: 1. Oddychanie tlenowe
    text: 'Skoro $1$ cząsteczka glukozy daje $32\text{ ATP}$, to do uzyskania $64\text{ ATP}$ dzielimy potrzebną liczbę ATP przez wydajność jednej glukozy: $\frac{64}{32} = 2\text{ cząsteczki glukozy}$.'
  - icon: ⚡
    title: 2. Fermentacja mleczanowa
    text: 'W fermentacji $1$ cząsteczka glukozy daje tylko $2\text{ ATP}$. Aby uzyskać te same $64\text{ ATP}$, mięsień musi rozłożyć aż $\frac{64}{2} = 32\text{ cząsteczki glukozy}$.'
  - icon: 📊
    title: 3. Wniosek biologiczny
    text: 'Dla tej samej porcji pracy komórka w trybie beztlenowym spala aż **16 razy więcej glukozy**! Właśnie dlatego wysiłku maksymalnego (sprintu) nie da się utrzymać długo – zapas glikogenu błyskawicznie topnieje, a środowisko w mięśniu ulega przejściowemu zakwaszeniu.'
done: Rachunek jasny!
```

## Poćwicz w praktyce

```match
title: Przyporządkuj pojęcie lub cechę do odpowiedniego opisu
pairs:
  - { left: 'hydroliza ATP (ATP → ADP + Pi)', right: 'rozprężenie sprężyny i uwolnienie energii do pracy białek' }
  - { left: 'fosforylacja ADP (ADP + Pi → ATP)', right: 'wiązanie energii z rozkładu pokarmu poprzez przyłączenie trzeciego fosforanu' }
  - { left: 'oddychanie tlenowe', right: 'całkowity rozkład glukozy w mitochondriach z zyskiem ok. 30–32 ATP' }
  - { left: 'fermentacja mleczanowa', right: 'beztlenowy rozkład glukozy w cytozolu do mleczanu z zyskiem 2 ATP' }
  - { left: 'DOMS (ból mięśni po 24–48 h)', right: 'efekt mikrouszkodzeń włókien mięśniowych i miejscowego stanu zapalnego' }
```

```reveal
title: 'Zadanie 1: Rachunek dla 300 cząsteczek ATP'
prompt: 'Przyjmij, że w pewnych warunkach oddychanie tlenowe dostarcza $30\text{ ATP}$ z jednej cząsteczki glukozy, a fermentacja mleczanowa $2\text{ ATP}$. Oblicz, ile cząsteczek glukozy potrzeba do wytworzenia $300\text{ ATP}$ w każdym z tych dwóch procesów oraz ile cząsteczek kwasu mlekowego powstanie w wariancie beztlenowym.'
hint: 'Pamiętaj, że z $1$ cząsteczki glukozy w fermentacji mleczanowej powstają $2$ cząsteczki kwasu mlekowego.'
answer: |
  - **Oddychanie tlenowe:** $\frac{300}{30} = 10\text{ cząsteczek glukozy}$.
  - **Fermentacja mleczanowa:** $\frac{300}{2} = 150\text{ cząsteczek glukozy}$ ($15$ razy więcej!).
  - **Liczba cząsteczek kwasu mlekowego:** ponieważ $1$ cząsteczka glukozy daje $2$ cząsteczki kwasu mlekowego, z $150$ cząsteczek glukozy powstanie $150 \cdot 2 = 300\text{ cząsteczek kwasu mlekowego}$.
```

```reveal
title: 'Zadanie 2: Paradoks czerwonych krwinek'
prompt: 'Dojrzałe ludzkie krwinki czerwone (erytrocyty) pływają we krwi wypełnione hemoglobiną po brzegi załadowaną tlenem, a mimo to pozyskują energię **wyłącznie w drodze fermentacji mleczanowej**. Wyjaśnij: (1) dlaczego nie mogą prowadzić oddychania tlenowego oraz (2) jaką genialną korzyść ewolucyjną daje to całemu organizmowi?'
hint: 'Przypomnij sobie, jakich organelli komórkowych brakuje w dojrzałym erytrocycie ssaków.'
answer: |
  1. Dojrzałe erytrocyty ssaków w trakcie dojrzewania **tracą jądro komórkowe oraz mitochondria** (aby zmieścić jak najwięcej hemoglobiny). Ponieważ główne etapy oddychania tlenowego wymagają mitochondriów, erytrocyty mogą wytwarzać ATP wyłącznie w cytozolu poprzez fermentację mleczanową.
  2. Korzyść dla organizmu jest ogromna: dzięki temu **„kurier nie zjada paczki po drodze”** – krwinki czerwone same nie zużywają tlenu, który mają w całości dowieźć z płuc do mózgu, serca i mięśni!
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego odłączenie trzeciej reszty fosforanowej od cząsteczki ATP (ATP + H₂O → ADP + Pi) uwalnia użyteczną porcję energii?'
    options:
      - text: 'Ponieważ reszty fosforanowe są obdarzone ładunkiem ujemnym i silnie się odpychają – odłączenie trzeciej rozładowuje elektrostatyczne „napięcie sprężyny”.'
        correct: true
      - text: 'Ponieważ podczas tej reakcji znikają atomy fosforu i zamieniają się w światło.'
        feedback: 'Atomy nie znikają – reszta fosforanowa (Pi) pozostaje w roztworze i może zostać ponownie przyłączona do ADP.'
      - text: 'Ponieważ ATP spala się z tlenem, dając dwutlenek węgla.'
        feedback: 'W hydrolizie ATP uczestniczy woda (a nie tlen) i nie powstaje żaden dwutlenek węgla.'
    explanation: 'Trzy ujemnie naładowane grupy fosforanowe w ATP odpychają się elektrostatycznie. Hydroliza skrajnego wiązania zmniejsza to odpychanie i przekazuje energię do pracy białek.'
  - question: 'Które zestawienie poprawnie porównuje oddychanie tlenowe i fermentację mleczanową z 1 cząsteczki glukozy?'
    options:
      - text: 'Oddychanie tlenowe: produkty 6 CO₂ i 6 H₂O, ok. 30–32 ATP; fermentacja mleczanowa: produkt 2 cząsteczki kwasu mlekowego, 2 ATP.'
        correct: true
      - text: 'Oddychanie tlenowe: produkt kwas mlekowy, 2 ATP; fermentacja mleczanowa: produkty CO₂ i H₂O, 32 ATP.'
        feedback: 'Procesy zostały zamienione miejscami – to oddychanie tlenowe rozkłada glukozę całkowicie do CO₂ i H₂O z dużym zyskiem ATP.'
      - text: 'Oba procesy wymagają mitochondriów oraz tlenu, różnią się tylko temperaturą.'
        feedback: 'Fermentacja mleczanowa zachodzi w cytozolu bez udziału tlenu i bez mitochondriów.'
    explanation: 'Pełne utlenienie glukozy w obecności tlenu w mitochondriach daje ok. 30–32 ATP, natomiast beztlenowa fermentacja mleczanowa w cytozolu daje 2 ATP i 2 cząsteczki kwasu mlekowego.'
  - question: 'Mięsień wykonał pracę wymagającą 120 cząsteczek ATP. Jeśli w oddychaniu tlenowym z jednej cząsteczki glukozy powstaje 30 ATP, a w fermentacji mleczanowej 2 ATP, to o ile WIĘCEJ cząsteczek glukozy musiałby zużyć mięsień w samej fermentacji w porównaniu z oddychaniem tlenowym?'
    options:
      - text: 'o 4 cząsteczki glukozy więcej'
        feedback: '4 cząsteczki to koszt w oddychaniu tlenowym (120 / 30 = 4), a pytanie dotyczy różnicy między oboma procesami.'
      - text: 'o 56 cząsteczek glukozy więcej'
        correct: true
      - text: 'o 60 cząsteczek glukozy więcej'
        feedback: '60 cząsteczek to całkowite zużycie w fermentacji (120 / 2 = 60). Od 60 trzeba odjąć 4 cząsteczki z oddychania tlenowego.'
    explanation: 'W oddychaniu tlenowym potrzeba 120 / 30 = 4 cząsteczek glukozy, a w fermentacji 120 / 2 = 60 cząsteczek. Różnica wynosi 60 − 4 = 56 cząsteczek glukozy.'
  - question: 'Dwa dni po intensywnym treningu biegacz odczuwa silny ból i sztywność mięśni ud. Co jest prawdziwą przyczyną tego bólu?'
    options:
      - text: 'Kwas mlekowy, który nadal zalega w mięśniach od dnia treningu.'
        feedback: 'Nadmiar kwasu mlekowego (mleczanu) zostaje usunięty z mięśni i krwi w ciągu 1–2 godzin po zakończeniu wysiłku.'
      - text: 'Zespół opóźnionej bolesności mięśniowej (DOMS), wynikający z mikrouszkodzeń włókien mięśniowych i miejscowego stanu zapalnego związanego z ich naprawą.'
        correct: true
      - text: 'Całkowity brak cząsteczek ATP w mięśniach przez 48 godzin.'
        feedback: 'Gdyby w mięśniu zabrakło ATP na dłużej, komórki by obumarły (wskutek braku ATP po śmierci powstaje sztywność pośmiertna).'
    explanation: 'Mleczan znika w ciągu 1–2 godzin po wysiłku. Ból po 24–48 godzinach (DOMS) to efekt mikrouszkodzeń włókien i naprawczego stanu zapalnego.'
```

## Podsumowanie

- **ATP (adenozynotrifosforan)** to uniwersalna „drobna moneta” energetyczna komórki: odpychanie trzech ujemnie naładowanych reszt fosforanowych działa jak ściśnięta sprężyna.
- Hydroliza ($\text{ATP} + \text{H}_2\text{O} \to \text{ADP} + \text{P}_i$) uwalnia energię do pracy białek komórkowych, a fosforylacja ($\text{ADP} + \text{P}_i \to \text{ATP} + \text{H}_2\text{O}$) ponownie ładuje ATP energią z rozkładu pokarmu.
- **Oddychanie tlenowe** ($\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \to 6\text{CO}_2 + 6\text{H}_2\text{O}$) zachodzi z udziałem mitochondriów i tlenu, całkowicie rozkłada glukozę i daje ok. **$30\text{–}32\text{ ATP}$**.
- **Fermentacja mleczanowa** ($\text{C}_6\text{H}_{12}\text{O}_6 \to 2\text{C}_3\text{H}_6\text{O}_3$) zachodzi w cytozolu bez tlenu, daje tylko **$2\text{ ATP}$**, ale uruchamia się błyskawicznie podczas gwałtownego wysiłku (i jest jedynym źródłem ATP w dojrzałych erytrocytach).
- Ból mięśni pojawiający się $24\text{–}48\text{ h}$ po treningu to **nie** zalegający kwas mlekowy (ten znika w $1\text{–}2\text{ h}$), lecz **DOMS** wywołany mikrouszkodzeniami włókien i naprawczym stanem zapalnym.
