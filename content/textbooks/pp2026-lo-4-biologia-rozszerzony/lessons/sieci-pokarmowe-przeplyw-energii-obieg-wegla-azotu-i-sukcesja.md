---
title: "Sieci pokarmowe, przepływ energii, obieg węgla i azotu oraz sukcesja"
requirements: ["XVII.3.6", "XVII.3.7", "XVII.3.8", "XVII.3.9"]
minutes: 50
status: recenzja
goals:
  - przeanalizujesz sieci i łańcuchy pokarmowe oraz wyjaśnisz znaczenie gatunku kluczowego i złożoności sieci dla stabilności ekosystemu,
  - wykażesz jednokierunkowy przepływ energii (reguła ok. 10%, produkcja pierwotna brutto i netto) oraz cykliczny obieg materii w ekosystemie,
  - opiszesz obieg węgla i azotu w przyrodzie ze szczególnym uwzględnieniem roli bakterii wiążących azot, nitryfikacyjnych i denitryfikacyjnych,
  - porównasz przebieg sukcesji pierwotnej i wtórnej aż do stadium klimaksu.
keywords: [sieć pokarmowa, łańcuch pokarmowy, poziomy troficzne, producenci, konsumenci, destruenci, piramida energii, reguła 10%, produkcja pierwotna netto, obieg węgla, obieg azotu, amonifikacja, nitryfikacja, denitryfikacja, sukcesja pierwotna, sukcesja wtórna, klimaks]
---

## Dlaczego w lesie nigdy nie ma łańcuchów pokarmowych złożonych z dziesięciu drapieżników?

Na łące rosną miliony źdźbeł traw, żyją tysiące pasikoników, setki myszy i zaledwie kilka lisów albo jeden myszołów. Ten sam mechanizm tłumaczy, dlaczego wyprodukowanie kilograma wołowiny wymaga kilkukrotnie więcej pola i paszy niż uprawa zbóż oraz dlaczego bakterie glebowe utrzymują żyzność pól uprawnych.

Ograniczenie długości łańcuchów wynika z praw termodynamiki. Energia płynie przez ekosystem jednokierunkowo i na każdym ogniwie w większości ucieka jako ciepło, natomiast pierwiastki takie jak węgiel i azot krążą w obiegu zamkniętym. Zrozumienie tych procesów przygotowuje do analizy zmian klimatu, ochrony bioróżnorodności oraz obliczeń maturalnych z ekologii.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie metabolizmu i trofii'
prompt: 'Zrozumienie obiegu pierwiastków i przepływu energii łączy wiedzę o fotosyntezie, oddychaniu komórkowym, bakteriach i podstawach sieci pokarmowych.'
tabs:
  - label: Podstawy sieci i obiegu materii
    text: 'Strzałka w łańcuchu pokarmowym zawsze biegnie od zjadanego do zjadającego – pokazuje kierunek przepływu materii i energii.'
    link: /lekcja/pp2025-sp-8-biologia/obieg-materii-i-sieci-troficzne
    linkLabel: Obieg materii i sieci troficzne
  - label: Fotosynteza jako wejście węgla i energii
    text: 'Producenci przekształcają energię świetlną w energię wiązań chemicznych związków organicznych, wiążąc atmosferyczny $\text{CO}_2$.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/fotosynteza-chloroplast-faza-jasna-i-cykl-calvina
    linkLabel: Fotosynteza – chloroplast, faza jasna i cykl Calvina
  - label: Oddychanie tlenowe i straty ciepła
    text: 'Podczas oddychania komórkowego organizmy utleniają związki organiczne do $\text{CO}_2$ i wody, a część uwolnionej energii rozprasza się jako ciepło.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/oddychanie-tlenowe-glikoliza-cykl-krebsa-i-chemiosmoza
    linkLabel: Oddychanie tlenowe – glikoliza, cykl Krebsa i chemiosmoza
  - label: Metabolizm bakterii w obiegu azotu
    text: 'Bakterie chemoautotroficzne przeprowadzają nitryfikację, a bakterie beztlenowe redukują azotany w procesie denitryfikacji.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/bakterie-i-archeowce-budowa-metabolizm-i-procesy-plciowe
    linkLabel: Bakterie i archeowce – budowa, metabolizm i procesy płciowe
```

## Łańcuchy i sieci pokarmowe oraz stabilność ekosystemu

Organizmy w biocenozie dzielą się na trzy główne grupy funkcjonalne. **Producenci** to autotrofy wiążące energię i wytwarzające materię organiczną, a **konsumenci** kolejnych rzędów to heterotrofy zjadające inne organizmy. **Destruenci** (bakterie i grzyby) rozkładają martwą materię organiczną do prostych związków mineralnych, które wracają do obiegu.

Grupę organizmów znajdujących się w tej samej liczbie kroków energetycznych od producentów nazywamy **poziomem troficznym**. Nie utożsamiaj poziomu troficznego z jednym gatunkiem – organizm wszystkożerny (np. niedźwiedź albo człowiek) zajmuje jednocześnie poziom konsumenta I rzędu oraz wyższych rzędów. Z kolei **biomasa** to łączna masa materii organicznej (najczęściej suchej masy) organizmów na danym poziomie i obszarze, a nie sama liczba osobników.

Pojedynczą ścieżkę przekazywania pokarmu zapisujemy jako **łańcuch pokarmowy**. Wyróżniamy **łańcuchy spasania** (zaczynają się od żywych producentów, np. $\text{trawa} \to \text{nornik} \to \text{pustułka}$) oraz **łańcuchy detrytusowe** (zaczynają się od martwej materii organicznej, np. $\text{opadłe liście} \to \text{dżdżownica} \to \text{kos} \to \text{krogulec}$).

W naturze łańcuchy krzyżują się ze sobą, tworząc rozbudowaną **sieć pokarmową**, ponieważ większość konsumentów korzysta z więcej niż jednego źródła pokarmu (np. lis zjada myszy, norniki, zające i owoce). Im bardziej rozbudowana sieć pokarmowa, tym **większa stabilność ekosystemu** – wyginięcie jednego gatunku ofiary nie skazuje drapieżników na natychmiastowy głód, gdyż mogą przejść na pokarm zastępczy.

Szczególną pozycję w sieci zajmuje **gatunek kluczowy** (np. wilk w Yellowstone albo wydra morska w lesie wodorostów), który mimo małej liczebności decyduje o równowadze całej biocenozy – nie musi więc być gatunkiem dominującym liczebnie. Jego usunięcie wywołuje **kaskadę troficzną**, czyli lawinę zmian liczebności na wszystkich niższych poziomach ekosystemu.

Porównaj w symulacji odporność prostego łańcucha i rozbudowanej sieci pokarmowej na epidemię wśród gryzoni.

```scene
model: biologia/siec-pokarmowa
title: Stabilność prostego łańcucha kontra rozbudowanej sieci pokarmowej
caption: 'Przełącz widok między ubogim łańcuchem tundry a bogatą siecią lasu liściastego i sprawdź skutek epidemii dziesiątkującej główny gatunek gryzoni.'
height: 460
start: steps
params: { widok: siec, siec: lancuch, choroba: false }
controls:
  - id: siec
    label: Złożoność biocenozy
    type: choice
    value: lancuch
    options:
      - { value: lancuch, label: ubogi łańcuch (tundra) }
      - { value: siec, label: rozbudowana sieć (las) }
  - { id: choroba, label: Choroba gryzoni, type: toggle, value: false }
steps:
  - title: Ubogi łańcuch w tundrze – silne uzależnienie od lemingów
    text: 'W prostym układzie drapieżniki (lis polarny, sowa śnieżna) opierają swoją dietę niemal wyłącznie na lemingach.'
    focus: roslinozercy
    state: { widok: siec, siec: lancuch, choroba: false }
  - title: Epidemia w prostym łańcuchu – załamanie populacji drapieżników
    text: 'Gdy choroba zdziesiątkuje lemingi, drapieżniki nie mają alternatywnego pokarmu. Ich liczebność gwałtownie spada.'
    focus: drapiezniki
    state: { widok: siec, siec: lancuch, choroba: true }
  - title: Epidemia w bogatej sieci lasu – efekt buforowania
    text: 'W lesie liściastym po spadku liczby myszy drapieżniki przestawiają się na norniki, zające i owady, a norniki przejmują rolę myszy. Ekosystem zachowuje równowagę.'
    focus: zaleznosci
    state: { widok: siec, siec: siec, choroba: true }
parts:
  - id: producenci
    name: Producenci
    text: 'Rośliny stanowiące podstawę energetyczną sieci pokarmowej.'
  - id: roslinozercy
    name: Konsumenci I rzędu (roślinożercy)
    text: 'Przenoszą energię z materii roślinnej na wyższe poziomy troficzne.'
  - id: drapiezniki
    name: Konsumenci wyższych rzędów
    text: 'Ich przetrwanie zależy od różnorodności dostępnych ofiar.'
  - id: zaleznosci
    name: Powiązania pokarmowe (strzałki)
    text: 'Każda strzałka wskazuje kierunek przepływu materii i energii (od pokarmu do konsumenta).'
```

## Przepływ energii a obieg materii – piramidy ekologiczne

Podstawowa zasada funkcjonowania każdego ekosystemu ostro odróżnia energię od materii. **Przepływ energii jest jednokierunkowy** – energia nie krąży w kółko, lecz rozprasza się jako ciepło i wymaga stałego dopływu ze Słońca. **Obieg materii jest natomiast cykliczny**, ponieważ te same atomy pierwiastków krążą wielokrotnie między organizmami a środowiskiem.

Rośliny wiążą w fotosyntezie jedynie ok. $1$–$2\%$ docierającej energii słonecznej. Całość energii zgromadzonej w materii organicznej przez producentów w określonym czasie to **produkcja pierwotna brutto ($PPB$)**. Część tej energii rośliny zużywają na własne oddychanie komórkowe ($R$). Pozostała część – dostępna jako biomasa dla roślinożerców – to **produkcja pierwotna netto ($PPN$)**:

$$
PPN = PPB - R
$$

Na każdy kolejny poziom troficzny przechodzi średnio zaledwie **około $10\%$ energii** zgromadzonej w poprzednim poziomie (tzw. **reguła $10\%$**). Pozostałe około $90\%$ ulega rozproszeniu jako **ciepło** w procesach oddychania komórkowego, nie zostaje zjedzone lub trafia w niestrawionych resztkach i wydalinach do destruentów.

Dlatego **piramida energii zawsze zwęża się ku górze** i nigdy nie może być odwrócona. Inaczej zachowuje się piramida liczebności (jedno drzewo żywi tysiące gąsienic) oraz piramida biomasy w oceanie, gdzie szybko mnożący się fitoplankton ma chwilowo mniejszą biomasę niż zjadający go zooplankton.

```derivation
title: 'Obliczanie przepływu energii między poziomami troficznymi (reguła 10%)'
intro: 'Producenci na łące wytworzyli w ciągu sezonu biomasę o wartości energetycznej $E_1 = 250\,000\text{ kJ}$ (produkcja pierwotna netto). Oblicz przybliżoną ilość energii docierającej do konsumentów I, II i III rzędu oraz łączną ilość energii rozproszonej między producentami a konsumentami III rzędu.'
idea: 'Przechodząc na każdy kolejny poziom troficzny, mnożymy dostępną energię przez współczynnik przenoszenia $0{,}10$ (czyli dzielimy przez $10$).'
steps:
  - eq: 'E_2 = 0{,}10 \cdot E_1 = 0{,}10 \cdot 250\,000\text{ kJ} = 25\,000\text{ kJ}'
    op: 'Energia przechodząca do konsumentów I rzędu (roślinożerców)'
    why: 'Około $90\%$ energii producentów nie trafia do biomasy roślinożerców (pozostaje niezjedzona, trafia do destruentów lub ulega rozproszeniu jako ciepło).'
  - eq: 'E_3 = 0{,}10 \cdot E_2 = 0{,}10 \cdot 25\,000\text{ kJ} = 2\,500\text{ kJ}'
    op: 'Energia przechodząca do konsumentów II rzędu (drapieżników I rzędu)'
    why: 'Z energii roślinożerców ponownie tylko około jedna dziesiąta zasila kolejną warstwę piramidy.'
  - eq: 'E_4 = 0{,}10 \cdot E_3 = 0{,}10 \cdot 2\,500\text{ kJ} = 250\text{ kJ}'
    op: 'Energia przechodząca do konsumentów III rzędu (drapieżników szczytowych)'
    why: 'To zaledwie $0{,}1\%$ początkowej energii producentów – z tego powodu na najwyższym poziomie potrafią utrzymać się tylko nieliczne osobniki.'
  - eq: 'E_{\text{rozproszona}} = E_1 - E_4 = 250\,000\text{ kJ} - 250\text{ kJ} = 249\,750\text{ kJ}'
    op: 'Bilans energii utraconej z łańcucha spasania'
    why: 'Aż $99{,}9\%$ energii zmagazynowanej przez rośliny rozproszyło się po drodze jako ciepło lub zasiliło destruentów.'
final: 'E_2 = 25\,000\text{ kJ}, \quad E_3 = 2\,500\text{ kJ}, \quad E_4 = 250\text{ kJ}'
result: 'Szybka utrata ok. $90\%$ energii na każdym stopniu piramidy tłumaczy, dlaczego łańcuchy pokarmowe rzadko przekraczają $4$–$5$ poziomów troficznych.'
```

Sprawdź w interaktywnej piramidzie energii, jak zmiana wydajności przekazywania energii ($5\%$–$20\%$) wpływa na ilość energii docierającej do najwyższych poziomów troficznych.

```scene
model: biologia/siec-pokarmowa
title: Piramida energii w ekosystemie łąki
caption: 'Zmieniaj procent energii przechodzącej na wyższy poziom i obserwuj gwałtowny spadek zasobów energetycznych między producentami a szczytem łańcucha.'
height: 440
start: steps
params: { widok: piramida, procent: 10, energia: 10000 }
controls:
  - { id: procent, label: Energia przechodząca na kolejny poziom, type: slider, min: 5, max: 20, step: 1, value: 10, unit: "%" }
steps:
  - title: Podstawa piramidy – producenci (10 000 kJ)
    text: 'Rośliny stanowią najszerszą podstawę energetyczną ekosystemu, wprowadzając do biocenozy energię związaną ze światła słonecznego.'
    focus: poziom-0
    state: { widok: piramida, procent: 10, energia: 10000 }
  - title: Straty ciepła na każdym przejściu (~90%)
    text: 'Większość energii z każdego poziomu rozprasza się jako ciepło podczas oddychania komórkowego i nie może zostać ponownie zamieniona w pokarm.'
    focus: cieplo
    state: { widok: piramida, procent: 10, energia: 10000 }
  - title: Szczyt piramidy – dlaczego łańcuchy są krótkie?
    text: 'Przy regule $10\%$ na czwartym poziomie pozostaje zaledwie $10\text{ kJ}$ z początkowych $10\,000\text{ kJ}$. Kolejne ogniwa nie dysponują już wystarczającą energią do podtrzymania populacji.'
    focus: poziom-3
    state: { widok: piramida, procent: 10, energia: 10000 }
parts:
  - id: poziom-0
    name: Producenci (I poziom troficzny)
    text: 'Wiążą energię słoneczną w biomasie roślinnej.'
  - id: poziom-1
    name: Konsumenci I rzędu
    text: 'Otrzymują ok. 10% energii netto zgromadzonej przez producentów.'
  - id: poziom-2
    name: Konsumenci II rzędu
    text: 'Otrzymują ok. 1% energii wyjściowej producentów.'
  - id: poziom-3
    name: Konsumenci III rzędu
    text: 'Drapieżniki wyższego rzędu dysponujące ułamkiem procenta energii początkowej.'
  - id: cieplo
    name: Rozpraszanie ciepła i dopływ do destruentów
    text: 'Nieodwracalna utrata energii na każdym szczeblu łańcucha.'
```

```scene
model: biologia/pietra-energii
title: Ile energii zostaje po dwóch przejściach?
experiment: Ustaw 10%, potem 20%. Ile razy wzrosła energia ostatniej grupy? Przełącz skalę i sprawdź, ile razy stosujemy ten sam procent.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Przekazanie
    min: 5
    max: 25
    step: 1
    unit: "%"
    value: 10
  - id: powiekszenie
    label: Porównaj z poprzednim poziomem
    type: toggle
    value: false
steps:
  - title: Jedna wspólna skala
    text: U producentów zaczynamy od 10 000 kJ w nowej biomasie. Jeśli za każdym razem dalej trafia jedna dziesiąta, zostaje najpierw 1000 kJ, a potem 100 kJ. Spójrz na długości pasków.
    state:
      wartosc: 10
  - title: Dlaczego aż cztery razy?
    text: Włącz porównanie z poprzednim poziomem. Teraz cały szary pasek oznacza energię poziomu powyżej. Dwa razy większy udział na każdym przejściu daje 2 × 2, czyli czterokrotnie większy wynik na końcu.
    state:
      wartosc: 20
  - title: Mały udział, duży skutek
    text: Sprawdź, ile energii dociera na koniec przy 5%. W naturze udziały mogą być różne. Część energii rozprasza się jako ciepło, część trafia do organizmów rozkładających szczątki.
    state:
      wartosc: 5
```

## Obieg węgla i azotu w przyrodzie

W przeciwieństwie do energii, atomy węgla i azotu krążą w ekosystemach w nieskończoność. Kluczową rolę w ich przemianach odgrywają producenci, konsumenci oraz wyspecjalizowane drobnoustroje.

### Obieg węgla

Głównym rezerwuarami dostępnego węgla są dwutlenek węgla ($\text{CO}_2$) w atmosferze i rozpuszczony w oceanach oraz złoża skał węglanowych i paliw kopalnych (węgiel kamienny, ropa, gaz):

1. **Wiązanie $\text{CO}_2$:** producenci (rośliny, glony, sinice) w procesie **fotosyntezy** wbudowują węgiel w glukozę i inne związki organiczne, które wędrują wzdłuż łańcuchów pokarmowych.
2. **Powrót $\text{CO}_2$ do atmosfery:** wszystkie żywe organizmy (producenci, konsumenci i destruenci) uwalniają $\text{CO}_2$ podczas **oddychania komórkowego** oraz rozkładu martwej materii organicznej.
3. **Wpływ człowieka:** masowe spalanie paliw kopalnych i wylesianie uwalniają w krótkim czasie miliardy ton węgla uwięzionego w ziemi przez miliony lat, zaburzając bilans obiegu i wzmacniając efekt cieplarniany.

### Obieg azotu – cztery kluczowe etapy z udziałem bakterii

Azot cząsteczkowy ($\text{N}_2$) stanowi aż $78\%$ powietrza, ale dla roślin i zwierząt jest całkowicie niedostępny – potrójne wiązanie w cząsteczce $\text{N}_2$ potrafią rozerwać wyłącznie wybrane **prokarionty**. Cały obieg azotu napędzają cztery procesy mikrobiologiczne:

```steps
title: Cztery etapy obiegu azotu w przyrodzie
steps:
  - icon: 🌱
    title: 1. Wiązanie azotu atmosferycznego (N₂ → NH₃ / NH₄⁺)
    text: 'Bakterie brodawkowe (*Rhizobium*) żyjące w symbiozie z korzeniami roślin bobowatych (np. grochu, koniczyny, łubinu) oraz wolno żyjące bakterie glebowe (*Azotobacter*) i sinice redukują gazowy $\text{N}_2$ do amoniaku i jonów amonowych.'
  - icon: 🍄
    title: 2. Amonifikacja (związki organiczne → NH₄⁺)
    text: 'Bakterie i grzyby (destruenci) rozkładają białka, kwasy nukleinowe i mocznik zawarte w martwych szczątkach oraz odchodach, uwalniając jony amonowe ($\text{NH}_4^+$) do gleby.'
  - icon: ⚡
    title: 3. Nitryfikacja (NH₄⁺ → NO₂⁻ → NO₃⁻)
    text: 'Tlenowe bakterie chemoautotroficzne utleniają jony amonowe dwuetapowo: *Nitrosomonas* przekształca $\text{NH}_4^+$ w azotany(III) ($\text{NO}_2^-$), a *Nitrobacter* utlenia je do azotanów(V) ($\text{NO}_3^-$). Proces ten wzbogaca dobrze napowietrzoną glebę w azot przyswajalny dla korzeni roślin – w przeciwieństwie do denitryfikacji, która usuwa go do powietrza.'
  - icon: 🌫️
    title: 4. Denitryfikacja (NO₃⁻ → N₂)
    text: 'W podmokłych, słabo natlenionych glebach bakterie denitryfikacyjne (np. *Pseudomonas*) przeprowadzają oddychanie beztlenowe, redukując azotany(V) z powrotem do gazowego $\text{N}_2$. Zamyka to globalny cykl azotu, ale lokalnie zuboża glebę w związki dostępne dla roślin.'
done: 'Bez bakterii wiążących azot i nitryfikacyjnych rośliny nie miałyby azotu do budowy aminokwasów oraz nukleotydów.'
```

## Sukcesja ekologiczna – przemiana ekosystemu w czasie

Ekosystemy nie są niezmienne. Gdy spojrzysz na opuszczone pole uprawne albo odsłonięte zbocze po ustąpieniu lodowca, w ciągu dekad skład gatunkowy i warunki siedliskowe zmienią się w przewidywalny sposób. Ten kierunkowy proces stopniowego zastępowania jednych biocenoz przez inne nazywamy **sukcesją ekologiczną**.

Każde kolejne stadium sukcesji modyfikuje środowisko: pogrubia warstwę gleby oraz zwiększa zacienienie i wilgotność. Przygotowuje tym samym warunki dla kolejnych gatunków aż do względnie stabilnego stadium końcowego zwanego **klimaksem**. Nie jest to układ całkowicie zamrożony bez zmian, lecz dojrzała biocenoza w równowadze z klimatem (w Polsce najczęściej las liściasty lub mieszany). Wyróżniamy dwa główne typy sukcesji:

- **Sukcesja pierwotna:** rozpoczyna się na podłożu całkowicie pozbawionym życia i warstwy gleby (np. naga skała polodowcowa, zastygła lawa wulkaniczna, ruchoma wydma). Jako pierwsze pojawiają się **gatunki pionierskie** (sinice, bakterie, porosty, mchy), które kruszą skałę i odkładają pierwszą próchnicę; proces trwa setki lub tysiące lat.
- **Sukcesja wtórna:** zachodzi na obszarze po zniszczeniu wcześniejszej biocenozy (pożar, wyrąb, powódź, zaprzestanie koszenia łąki) i **nie zaczyna od zera**, ponieważ w podłożu pozostała już ukształtowana gleba, próchnica, mikroorganizmy oraz bank nasion. Dzięki temu przebiega wielokrotnie szybciej niż sukcesja pierwotna.

Zobacz w symulacji, jak przebiega sukcesja wtórna na niekoszonej łące i dlaczego regularne koszenie zatrzymuje ją na stadium otwartym.

```scene
model: biologia/gatunki-inwazyjne
title: Sukcesja wtórna na podmokłej łące – zarastanie krzewami i lasem
caption: 'Obserwuj przez 20 lat los światłolubnych storczyków i ptaków łąkowych bez koszenia, a następnie włącz koszenie raz w roku i sprawdź, jak powstrzymuje ono sukcesję.'
height: 450
start: steps
params: { widok: sukcesja, lata: 0, koszenie: false, odtwarzaj: false }
controls:
  - { id: lata, label: Lata od zaprzestania koszenia, type: slider, min: 0, max: 20, step: 1, value: 0 }
  - { id: koszenie, label: Koszenie raz w roku, type: toggle, value: false }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Rok 0 – otwarta, nasłoneczniona łąka
    text: 'Na regularnie użytkowanej łące panuje dużo światła. Rosną światłolubne storczyki i gniazdują ptaki terenów otwartych.'
    focus: laka
    state: { widok: sukcesja, lata: 0, koszenie: false, odtwarzaj: false }
  - title: Rok 10 – wkraczanie krzewów i drzew ze skraju lasu
    text: 'Ponieważ gleba jest żyzna i zawiera nasiona, sukcesja wtórna rusza natychmiast. Siewki wierzb, brzóz i krzewów zacieniają runo, wypierając gatunki światłolubne.'
    focus: krzewy
    state: { widok: sukcesja, lata: 10, koszenie: false, odtwarzaj: false }
  - title: Rok 20 – przekształcenie w zarośla i młody las
    text: 'Bez ingerencji ekosystem zmierza w stronę leśnego stadium klimaksu. Znikają storczyki i ptaki łąkowe, a wzrasta udział gatunków leśnych.'
    focus: wykres
    state: { widok: sukcesja, lata: 20, koszenie: false, odtwarzaj: false }
  - title: Zatrzymanie sukcesji przez coroczne koszenie
    text: 'Koszenie raz w roku po okresie lęgowym usuwa siewki drzew i utrzymuje cenne przyrodniczo siedlisko łąkowe (ochrona czynna).'
    focus: storczyki
    state: { widok: sukcesja, lata: 20, koszenie: true, odtwarzaj: false }
parts:
  - id: laka
    name: Otwarta łąka
    text: 'Siedlisko nietrwałe w klimacie leśnym, wymagające wypasu lub koszenia.'
  - id: krzewy
    name: Wkraczające krzewy i siewki drzew
    text: 'Kolejne stadium sukcesji wtórnej zwiększające zacienienie dna.'
  - id: storczyki
    name: Światłolubne rośliny łąkowe
    text: 'Ustępują pod wpływem zacienienia przez wyższe rośliny.'
  - id: ptaki-lakowe
    name: Ptaki terenów otwartych
    text: 'Tracą miejsca lęgowe wraz z zarastaniem łąki.'
  - id: las
    name: Skraj lasu (źródło nasion)
    text: 'Dostarcza diaspor gatunków drzewiastych kolonizujących łąkę.'
  - id: wykres
    name: Zmiany udziału grup gatunków w czasie
    text: 'Obrazuje zastępowanie gatunków łąkowych przez zaroślowe i leśne.'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Bilans energetyczny i przekształcenia azotu w stawie rybnym'
prompt: 'W pewnym ekosystemie jeziornym produkcja pierwotna brutto fitoplanktonu wynosi $PPB = 400\,000\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}$, a na oddychanie komórkowe fitoplankton zużywa $30\%$ tej energii. Przyjmując średnią efektywność przenoszenia energii między kolejnymi poziomami troficznymi równą $10\%$, oblicz ilość energii docierającej do ryb drapieżnych będących konsumentami II rzędu. Następnie nazwij proces mikrobiologiczny, który w natlenionej wodzie przekształca jony $\text{NH}_4^+$ w $\text{NO}_3^-$.'
hint: 'Najpierw odejmij $30\%$ strat oddechowych, aby uzyskać produkcję pierwotną netto ($PPN$). Dopiero od $PPN$ licz przejście do konsumentów I rzędu (zooplankton), a potem II rzędu (ryby drapieżne).'
steps:
  - label: 'Obliczenie produkcji pierwotnej netto fitoplanktonu'
    eq: 'PPN = PPB - 0{,}30 \cdot PPB = 0{,}70 \cdot 400\,000 = 280\,000\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}'
    op: 'Odjęcie energii zużytej na oddychanie producentów ($R$)'
    why: 'Konsumenci mogą wykorzystać wyłącznie energię zmagazynowaną w nowej biomasie producentów ($PPN$), a nie energię już zużytą na oddychanie.'
  - label: 'Przejście energii do konsumentów I rzędu (zooplankton)'
    eq: 'E_{\text{K I}} = 0{,}10 \cdot 280\,000 = 28\,000\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}'
    op: 'Zastosowanie reguły $10\%$ na pierwszym przejściu troficznym'
    why: 'Tylko $10\%$ produkcji pierwotnej netto przechodzi do biomasy roślinożerców.'
  - label: 'Przejście energii do konsumentów II rzędu (ryby drapieżne)'
    eq: 'E_{\text{K II}} = 0{,}10 \cdot 28\,000 = 2\,800\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}'
    op: 'Zastosowanie reguły $10\%$ na drugim przejściu troficznym'
    why: 'Kolejne $90\%$ ulega rozproszeniu jako ciepło i resztki pokarmowe.'
  - label: 'Identyfikacja procesu w obiegu azotu'
    eq: '\text{NH}_4^+ \xrightarrow{\text{Nitrosomonas}} \text{NO}_2^- \xrightarrow{\text{Nitrobacter}} \text{NO}_3^-'
    op: 'Utlenianie amoniaku do azotanów(V) w warunkach tlenowych'
    why: 'Ten dwuetapowy proces przeprowadzany przez chemoautotroficzne bakterie tlenowe nazywamy **nitryfikacją**.'
final: 'E_{\text{K II}} = 2\,800\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}, \quad \text{proces: nitryfikacja}'
result: 'Do konsumentów II rzędu dociera **$2\,800\text{ kJ}\cdot\text{m}^{-2}\cdot\text{rok}^{-1}$**, a utlenianie $\text{NH}_4^+$ do $\text{NO}_3^-$ to **nitryfikacja**.'
```

## Sprawdź się

```quiz
title: Sprawdź się – sieci pokarmowe, przepływ energii, obiegi i sukcesja
questions:
  - question: 'Dlaczego piramida energii w każdym ekosystemie zawsze zwęża się ku górze i nigdy nie może być odwrócona?'
    options:
      - text: 'Ponieważ energia przepływa jednokierunkowo, a na każdym poziomie troficznym ok. 90% energii ulega rozproszeniu (głównie jako ciepło w oddychaniu).'
        correct: true
      - text: 'Ponieważ destruenci wytwarzają nową energię świetlną wyłącznie dla najwyższego poziomu drapieżników.'
        feedback: 'Destruenci są heterotrofami – mineralizują materię, ale nie wytwarzają energii świetlnej.'
      - text: 'Ponieważ konsumenci wyższych rzędów mają zawsze mniejszą masę ciała od producentów.'
        feedback: 'Pojedyncze drapieżniki (np. wilk czy rekin) bywają znacznie większe od pojedynczych producentów (np. traw czy glonów), lecz łączna energia całego poziomu jest mniejsza.'
    explanation: 'Prawa termodynamiki powodują nieodwracalne straty energii jako ciepła na każdym ogniwie troficznym.'
  - question: 'Która grupa bakterii przeprowadza w słabo natlenionych, podmokłych glebach redukcję azotanów(V) do gazowego azotu N₂?'
    options:
      - text: 'Bakterie denitryfikacyjne.'
        correct: true
      - text: 'Bakterie nitryfikacyjne.'
        feedback: 'Bakterie nitryfikacyjne działają w warunkach tlenowych i utleniają NH₄⁺ do NO₃⁻.'
      - text: 'Bakterie brodawkowe (Rhizobium).'
        feedback: 'Bakterie brodawkowe wiążą gazowy N₂ do amoniaku w symbiozie z korzeniami roślin bobowatych.'
    explanation: 'Denitryfikacja zachodzi w warunkach beztlenowych i zamyka obieg azotu, uwalniając N₂ do atmosfery.'
  - question: 'Na wysepce powstałej z zastygłej lawy wulkanicznej po kilku latach pojawiły się sinice i porosty, po dekadach mchy i trawy, a po stuleciach krzewy. Jaki proces zachodzi na tej wyspie?'
    options:
      - text: 'Sukcesja pierwotna.'
        correct: true
      - text: 'Sukcesja wtórna.'
        feedback: 'Sukcesja wtórna wymaga istniejącej gleby i banku nasion, których na świeżej lawie nie ma.'
      - text: 'Kaskada troficzna.'
        feedback: 'Kaskada troficzna to lawina zmian liczebności po usunięciu lub wprowadzeniu gatunku kluczowego.'
    explanation: 'Zasiedlanie nagiego, sterylnego podłoża bez gleby przez gatunki pionierskie to sukcesja pierwotna.'
  - question: 'Który łańcuch pokarmowy jest zapisany z prawidłowym kierunkiem strzałek?'
    options:
      - text: 'Konwalia → ślimak → drozd → krogulec.'
        correct: true
      - text: 'Krogulec → drozd → ślimak → konwalia.'
        feedback: 'Strzałki nie oznaczają „kto kogo zjada” od lewej do prawej, lecz kierunek przepływu materii i energii: od pokarmu do konsumenta.'
      - text: 'Ślimak → konwalia → krogulec → drozd.'
        feedback: 'Łańcuch spasania musi zaczynać się od producenta (rośliny) i przechodzić kolejno do coraz wyższych konsumentów.'
    explanation: 'Strzałka A → B w łańcuchu pokarmowym zawsze oznacza, że energia i materia przechodzą z organizmu A do zjadającego go organizmu B.'
```

## Podsumowanie

- **Sieci pokarmowe** złożone z wielu krzyżujących się łańcuchów zwiększają stabilność ekosystemu; usunięcie **gatunku kluczowego** uruchamia kaskadę troficzną.
- **Energia przepływa jednokierunkowo** (zgodnie z regułą ok. $10\%$ oraz $PPN = PPB - R$, stąd piramida energii zawsze zwęża się ku górze), natomiast **materia krąży cyklicznie** dzięki pracy destruentów.
- **Obieg węgla** wiąże fotosyntezę z oddychaniem i spalaniem paliw, a **obieg azotu** zależy od czterech procesów drobnoustrojów: wiązania $\text{N}_2$, amonifikacji, nitryfikacji ($\text{NH}_4^+ \to \text{NO}_2^- \to \text{NO}_3^-$) i denitryfikacji ($\text{NO}_3^- \to \text{N}_2$).
- **Sukcesja pierwotna** zachodzi od nagiego podłoża bez gleby, a **sukcesja wtórna** znacznie szybciej na zachowanej glebie z bankiem nasion, prowadząc do stadium **klimaksu**.
