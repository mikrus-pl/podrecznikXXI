---
title: "CO₂, SO₂ i tlenki azotu: kwaśne opady i zakwaszanie oceanów"
requirements: ["VI.1", "VII.3", "VII.4", "XXII.2"]
minutes: 45
status: szkic
goals:
  - 'wskażesz naturalne i antropogeniczne źródła emisji CO₂, SO₂, NO i NO₂ do atmosfery,'
  - 'wyjaśnisz mechanizm powstawania kwaśnych opadów oraz zjawisko zakwaszania oceanów i ich skutki dla środowiska,'
  - 'zapiszesz równania otrzymywania CO₂ i SO₂ z pierwiastków, równania ich reakcji z wodą oraz równania pierwszego etapu dysocjacji powstających kwasów.'
keywords: [kwaśne opady, zakwaszanie oceanów, dwutlenek węgla, dwutlenek siarki, tlenki azotu, dysocjacja kwasu, skala pH, tlenki kwasowe]
---

## Znikające twarze z marmuru i słabnące rafy koralowe

W historycznych centrach Krakowa, Aten i Rzymu rzeźby z wapienia i marmuru przetrwały w dobrym stanie setki lat. W drugiej połowie XX wieku nagle zaczęły szybko tracić rysy twarzy i drobne detale. Tysiące kilometrów dalej biolodzy morscy zauważyli inny niepokojący sygnał: koralowce i ślimaki morskie mają coraz większy kłopot z budowaniem twardych szkieletów i muszli.

Na pierwszy rzut oka zniszczony zabytek w europejskim mieście i rafa koralowa nie mają ze sobą nic wspólnego. Łączy je jednak ten sam związek budulcowy – węglan wapnia ($\text{CaCO}_3$), obecny w wapieniu, marmurze, muszlach i rafach. Wspólna jest też przyczyna ich niszczenia: gazowe tlenki niemetali w powietrzu (**$\text{CO}_2$, $\text{SO}_2$, $\text{NO}$ i $\text{NO}_2$**).

W tej lekcji prześledzisz drogę tych gazów od źródeł emisji aż do kropel deszczu i wód oceanów. Zapiszesz równania ich przemian w kwasy i zobaczysz, jak wiedza chemiczna pomaga ograniczać kryzysy środowiskowe.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Ta lekcja łączy skład atmosfery z reakcjami kwasów i skalą pH. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Skład powietrza i zanieczyszczenia'
    text: 'Główne składniki powietrza to azot ($\text{N}_2$) i tlen ($\text{O}_2$). Dwutlenek węgla jest składnikiem zmiennym, a $\text{SO}_2$ i tlenki azotu należą do zanieczyszczeń gazowych.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o składzie powietrza'
  - label: 'Wiązania w N₂, O₂ i CO₂'
    text: 'Potrójne wiązanie w cząsteczce azotu ($\text{N}\equiv\text{N}$) jest wyjątkowo trwałe, dlatego azot z powietrza reaguje z tlenem dopiero w bardzo wysokiej temperaturze.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
  - label: 'Kwasy i dysocjacja (szkoła podstawowa)'
    text: 'Kwasy w wodzie rozpadają się na kationy wodorowe ($\text{H}^+$) oraz aniony reszty kwasowej. To obecność jonów $\text{H}^+$ nadaje roztworowi odczyn kwasowy.'
    link: /lekcja/pp2026-sp-8-chemia/dysocjacja-kwasow-i-zasad
    linkLabel: 'Wróć do lekcji o dysocjacji kwasów (SP)'
```

## Skąd w atmosferze biorą się CO₂, SO₂, NO i NO₂?

Wszystkie cztery tlenki powstają zarówno w procesach przyrodniczych, jak i w wyniku działalności człowieka – te drugie nazywamy **źródłami antropogenicznymi** (od greckiego *anthropos* – człowiek). Problem środowiskowy wynika z tego, że od początku ery przemysłowej emisje antropogeniczne wielokrotnie przekroczyły naturalne możliwości pochłaniania tych gazów.

| Tlenek | Najważniejsze źródła naturalne | Najważniejsze źródła antropogeniczne (człowiek) |
| :--- | :--- | :--- |
| Dwutlenek węgla ($\text{CO}_2$) | oddychanie organizmów, rozkład materii organicznej, erupcje wulkaniczne, naturalne pożary lasów | spalanie paliw kopalnych (węgla, ropy, gazu ziemnego) w energetyce i transporcie, produkcja cementu, wylesianie |
| Dwutlenek siarki ($\text{SO}_2$) | erupcje wulkaniczne, utlenianie siarkowodoru z mokradeł i źródeł geotermalnych | spalanie zasiarczonego węgla i olejów opałowych w elektrowniach oraz domowych kotłach, hutnictwo metali ze skał zawierających siarkę (rud siarczkowych) |
| Tlenek azotu(II) ($\text{NO}$) i tlenek azotu(IV) ($\text{NO}_2$) | wyładowania atmosferyczne podczas burz (wysoka temperatura łączy $\text{N}_2$ z $\text{O}_2$), aktywność bakterii glebowych | silniki spalinowe (zwłaszcza wysokoprężne Diesla), elektrownie, elektrociepłownie, przemysł chemiczny (produkcja nawozów) |

### Jak powstają CO₂ i SO₂ z pierwiastków?

Spalanie paliw kopalnych sprowadza się w uproszczeniu do reakcji zawartego w nich węgla i domieszek siarki z tlenem z powietrza. Są to **reakcje syntezy**, czyli łączenia prostych substancji w jeden bardziej złożony związek:

- spalanie całkowite węgla w tlenie daje bezbarwny, bezwonny dwutlenek węgla:

$$
\text{C} + \text{O}_2 \to \text{CO}_2
$$

- spalanie siarki w tlenie (charakterystyczny jasnoniebieski płomyk) daje bezbarwny dwutlenek siarki o ostrym, duszącym zapachu:

$$
\text{S} + \text{O}_2 \to \text{SO}_2
$$

```callout
kind: ciekawostka
title: Skąd biorą się tlenki azotu w silniku, skoro benzyna prawie nie ma azotu?
text: 'Pamiętasz z lekcji o wiązaniach, że azot ($\text{N}_2$) ma potrójne wiązanie i w temperaturze pokojowej nie reaguje z tlenem? W cylindrze silnika spalinowego panuje jednak temperatura przekraczająca $1500^\circ\text{C}$! W takich warunkach nawet azot i tlen pobrane wprost ze zwykłego powietrza zaczynają ze sobą reagować, tworząc $\text{NO}$, który w atmosferze szybko utlenia się do brunatnego, trującego $\text{NO}_2$.'
```

## Od gazu do kwasu: reakcje z wodą i pierwszy etap dysocjacji

Zarówno $\text{CO}_2$, jak i $\text{SO}_2$ to **tlenki kwasowe** – tlenki niemetali, które po rozpuszczeniu w wodzie reagują z nią i tworzą **kwasy tlenowe** (kwasy zawierające w cząsteczce tlen). Reakcje te są **odwracalne** ($\rightleftharpoons$), co oznacza, że przebiegają jednocześnie w obie strony: tlenek łączy się z wodą w kwas, a część kwasu rozpada się z powrotem na tlenek i wodę.

Powstałe kwasy ulegają następnie w wodzie **dysocjacji elektrolitycznej**, czyli rozpadowi na jony – w tym na kationy wodorowe ($\text{H}^+$). O tym, jak kwaśny jest roztwór, informuje **skala pH** (od $0$ do $14$): czysta woda ma odczyn obojętny ($\text{pH} = 7$), roztwory zasadowe mają $\text{pH} > 7$, a roztwory **kwaśne** mają $\text{pH} < 7$. Im więcej jonów $\text{H}^+$ w wodzie, tym niższa jest wartość pH.

Zobacz teraz krok po kroku w powiększeniu, jak gazowy tlenek w kropli deszczu zamienia się w kwas i uwalnia kationy $\text{H}^+$.

```scene
model: chemia/kwasne-opady-i-ocean
title: 'Kropla deszczu pod lupą: od tlenku do kwasu'
caption: 'Model drobinowy: kółka to atomy (C – grafitowy, S – żółty, O – czerwony, H – jasny), kreski to wiązania, znak w kółeczku to ładunek jonu. Wielkości drobin i tempo są umowne; w prawdziwej kropli cząsteczek wody są miliardy.'
height: 470
params: { widok: kropla }
controls:
  - id: tlenek
    label: Tlenek
    type: choice
    value: CO2
    options: [{ value: CO2, label: 'CO₂' }, { value: SO2, label: 'SO₂' }]
steps:
  - title: Kropla i dwutlenek węgla
    text: 'Kropla deszczu pod lupą – wokół same cząsteczki wody. Kliknij w scenie **Rozpuść w kropli**: cząsteczka $\text{CO}_2$ z powietrza wpada do kropli.'
    state: { tlenek: CO2, faza: start }
  - title: Powstaje kwas węglowy
    text: 'Cząsteczka $\text{CO}_2$ łączy się z cząsteczką wody: $\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$. Podwójna strzałka oznacza, że reakcja jest odwracalna.'
    state: { tlenek: CO2, faza: kwas }
  - title: Odchodzi jeden kation H⁺
    text: 'W wodzie kwas węglowy odłącza **jeden** kation $\text{H}^+$ (wyróżniony) i zostaje anion wodorowęglanowy $\text{HCO}_3^-$. To kationy $\text{H}^+$ obniżają pH. Kwas węglowy jest słaby – czysty deszcz ma $\text{pH} \approx 5{,}6$.'
    state: { tlenek: CO2, faza: jony }
  - title: Teraz dwutlenek siarki
    text: 'Zmieniamy tlenek na $\text{SO}_2$ (z siarki w węglu: $\text{S} + \text{O}_2 \to \text{SO}_2$). Kliknij **Rozpuść w kropli** – przebieg jest ten sam.'
    state: { tlenek: SO2, faza: start }
  - title: Kwas siarkowy(IV)
    text: '$\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$, a potem $\text{H}_2\text{SO}_3 \to \text{H}^+ + \text{HSO}_3^-$. Ten kwas jest znacznie mocniejszy od węglowego, dlatego deszcz z $\text{SO}_2$ ma $\text{pH} < 5{,}6$.'
    state: { tlenek: SO2, faza: jony }
  - title: Twoja kolej
    text: 'Przełączaj tlenek i zatrzymaj film w chwili, gdy kation $\text{H}^+$ odchodzi. Który atom tlenu zostaje z ładunkiem ujemnym?'
    state: { tlenek: CO2, faza: start }
parts:
  - id: kropla
    name: Kropla deszczu
    text: 'Woda w kropli rozpuszcza gazy z powietrza. Przygaszone cząsteczki $\text{H}_2\text{O}$ to tło – w prawdziwej kropli jest ich ogromnie dużo.'
  - id: tlenek
    name: Tlenek kwasowy
    text: '$\text{CO}_2$ albo $\text{SO}_2$ – tlenki niemetali, które z wodą tworzą kwasy tlenowe.'
  - id: kwas
    name: Cząsteczka kwasu
    text: '$\text{H}_2\text{CO}_3$ albo $\text{H}_2\text{SO}_3$: atom centralny, trzy atomy tlenu, dwa atomy wodoru przy tlenach. Kwas ma dwa atomy wodoru, więc dysocjuje w dwóch etapach.'
  - id: jon-wodorowy
    name: Kation wodorowy H⁺
    text: 'Pierwszy etap dysocjacji odłącza jeden kation $\text{H}^+$. Im więcej tych kationów w wodzie, tym niższe pH.'
  - id: rownania
    name: Równania
    text: 'Reakcja tlenku z wodą (odwracalna) i pierwszy etap dysocjacji kwasu ($\text{H}_2\text{O}$ nad strzałką). U góry – powstawanie tlenku z pierwiastków.'
```

### 1. Reakcje dwutlenku węgla i dwutlenku siarki z wodą

Kiedy krople deszczu spadają przez atmosferę, rozpuszczają w sobie obecne w powietrzu gazy. Zachodzą odwracalne reakcje chemiczne (zwróć uwagę na podwójną strzałkę $\rightleftharpoons$):

- dwutlenek węgla z wodą tworzy nietrwały, słaby **kwas węglowy**:

$$
\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3
$$

- dwutlenek siarki z wodą tworzy znacznie mocniejszy **kwas siarkowy(IV)**:

$$
\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3
$$

*(Dodatkowo w atmosferze $\text{SO}_2$ może utleniać się dalej do $\text{SO}_3$, dając bardzo mocny kwas siarkowy(VI) $\text{H}_2\text{SO}_4$, a tlenek azotu(IV) $\text{NO}_2$ w reakcji z wodą i tlenem tworzy mocny kwas azotowy(V) $\text{HNO}_3$.)*

### 2. Pierwszy etap dysocjacji powstających kwasów

Dlaczego powstanie $\text{H}_2\text{CO}_3$ lub $\text{H}_2\text{SO}_3$ obniża pH wody? Ponieważ w środowisku wodnym cząsteczki tych kwasów ulegają **dysocjacji elektrolitycznej**, czyli rozpadowi na jony – w tym kationy wodorowe **$\text{H}^+$**, które odpowiadają za kwaśny odczyn roztworu.

Oba kwasy mają po dwa atomy wodoru w cząsteczce, dlatego dysocjują stopniowo (odłączając po jednym jonie $\text{H}^+$). Najważniejszy dla środowiska jest **pierwszy etap dysocjacji**:

- dla kwasu węglowego powstaje kation wodorowy oraz **anion wodorowęglanowy** ($\text{HCO}_3^-$):

$$
\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-
$$

- dla kwasu siarkowego(IV) powstaje kation wodorowy oraz **anion wodorosiarczanowy(IV)** ($\text{HSO}_3^-$):

$$
\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-
$$

```callout
kind: definicja
title: Naturalny deszcz a kwaśny opad
text: 'Nawet w całkowicie czystym środowisku naturalny deszcz ma lekko kwaśny odczyn o **$\text{pH} \approx 5{,}6$**, ponieważ krople wody rozpuszczają naturalny $\text{CO}_2$ z powietrza (powstaje słaby $\text{H}_2\text{CO}_3$). Dopiero opady (deszcz, śnieg, mgła) o **$\text{pH} < 5{,}6$** nazywamy **kwaśnymi opadami** – ich przyczyną jest przede wszystkim obecność $\text{SO}_2$ oraz tlenków azotu ($\text{NO}_x$) tworzących znacznie mocniejsze kwasy.'
```

## Kwaśne opady na lądzie: lasy, jeziora i zabytki

```scene
model: chemia/kwasne-opady-i-ocean
title: 'Emisja SO₂ i NOₓ a pH deszczu'
caption: 'Model: suwaki to umowna skala emisji (0–100%). pH liczone z sumy kationów H⁺: z naturalnego CO₂ (pH 5,6) oraz z kwasów z SO₂ i NOₓ. Rysunek skutków jest uproszczony.'
height: 470
params: { widok: deszcz }
controls:
  - { id: so2, label: 'Emisja SO₂ (elektrownia)', type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: nox, label: 'Emisja NOₓ (transport)', type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: odsiarczanie, label: Odsiarczanie spalin, type: toggle, value: false }
steps:
  - title: Czysty deszcz
    text: 'Bez dodatkowych tlenków w kroplach jest tylko rozpuszczony $\text{CO}_2$. pH-metr pokazuje $5{,}6$ – to **naturalny deszcz**, lekko kwaśny.'
    state: { so2: 0, nox: 0, odsiarczanie: false }
  - title: Elektrownia na zasiarczony węgiel
    text: 'Z komina uchodzi $\text{SO}_2$. Przy umiarkowanej emisji (suwak $20\%$) pH deszczu spada do ok. $4{,}3$ – to już **kwaśny opad** ($\text{pH} < 5{,}6$).'
    state: { so2: 20, nox: 0, odsiarczanie: false }
  - title: Dochodzą spaliny samochodów
    text: 'Tlenki azotu z silników tworzą w chmurach kwas azotowy(V). Przy $\text{NO}_x$ na $30\%$ pH spada do ok. $4{,}0$.'
    state: { so2: 20, nox: 30, odsiarczanie: false }
  - title: Skutki na lądzie
    text: 'Przy dużej emisji pH spada poniżej $4$. Las traci igły, a gleba – jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$; jezioro się zakwasza i ryby słabiej się rozmnażają; wapienna rzeźba traci rysy, bo kwas reaguje z $\text{CaCO}_3$.'
    state: { so2: 60, nox: 20, odsiarczanie: false }
  - title: Odsiarczanie spalin
    text: 'Filtr na kominie zmniejsza emisję $\text{SO}_2$ o $80\%$ – tyle spadła ona w Europie od 1990 roku. W modelu pH rośnie z ok. $3{,}7$ do ok. $4{,}2$; resztę zakwaszenia dają tu tlenki azotu, które ograniczają katalizatory samochodowe.'
    state: { so2: 60, nox: 20, odsiarczanie: true }
  - title: Twoja kolej
    text: 'Ustaw suwaki tak, żeby deszcz był kwaśny, ale pH nie spadło poniżej $4{,}5$. Który suwak trzeba przesuwać ostrożniej – $\text{SO}_2$ czy $\text{NO}_x$?'
    state: { so2: 0, nox: 0, odsiarczanie: false }
parts:
  - id: chmura
    name: Chmura i deszcz
    text: 'Krople w chmurze rozpuszczają gazy z powietrza. $\text{CO}_2$ jest w powietrzu zawsze – dlatego nawet czysty deszcz ma pH ok. $5{,}6$.'
  - id: elektrownia
    name: Elektrownia
    text: 'Spalanie węgla z domieszką siarki: $\text{S} + \text{O}_2 \to \text{SO}_2$. Z wodą: $\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$. Odsiarczanie spalin zatrzymuje większość $\text{SO}_2$.'
  - id: samochod
    name: Transport
    text: 'W cylindrze silnika (ponad $1500^\circ\text{C}$) azot i tlen z powietrza tworzą $\text{NO}$, który w powietrzu utlenia się do $\text{NO}_2$. Z wodą i tlenem powstaje kwas azotowy(V) $\text{HNO}_3$.'
  - id: ph-deszczu
    name: pH deszczówki
    text: 'Przerywana linia to $5{,}6$ – granica między naturalnym deszczem a kwaśnym opadem. Im niżej znacznik, tym więcej kationów $\text{H}^+$.'
  - id: las
    name: Las i gleba
    text: 'Kwaśne krople uszkadzają woskową warstwę igieł. Z gleby wymywane są jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$, a uwalniają się toksyczne jony $\text{Al}^{3+}$, które niszczą korzenie.'
  - id: jezioro
    name: Jezioro
    text: 'Zakwaszona woda zaburza rozwój ikry, narybku i płazów. Poniżej pH ok. $5$ wiele gatunków ryb przestaje się rozmnażać.'
  - id: zabytek
    name: Rzeźba z wapienia
    text: 'Wapień i marmur to $\text{CaCO}_3$. Kwasy zamieniają go w sole, które woda wymywa – rysy rzeźby się rozmywają.'
```

Kiedy w powietrzu gromadzą się duże ilości $\text{SO}_2$ i $\text{NO}_x$, pH deszczu spada często do wartości 4,0–4,5 (a lokalnie nawet poniżej $3{,}5$, czyli do kwasowości zbliżonej do soku pomidorowego lub octu!). Skutki dla przyrody i infrastruktury są rozległe:

- **Lasy i gleby:** kwaśne krople uszkadzają woskową warstwę ochronną igieł i liści. W zakwaszonej glebie wymywane są cenne dla roślin jony wapnia ($\text{Ca}^{2+}$) i magnezu ($\text{Mg}^{2+}$), a jednocześnie uwalniają się toksyczne jony glinu ($\text{Al}^{3+}$), które uszkadzają delikatne korzenie drzew.
- **Wody śródlądowe:** zakwaszenie jezior i strumieni zaburza rozwój ikry, narybku oraz płazów – poniżej $\text{pH} \approx 5$ wiele gatunków ryb przestaje się rozmnażać.
- **Zabytki i konstrukcje:** kwasy przyspieszają korozję metalowych mostów i dachów oraz reagują z wapieniem i marmurem ($\text{CaCO}_3$), zamieniając twardą, nierozpuszczalną skałę w kruche lub wymywane przez wodę sole – stąd „rozmyte” rysy zabytkowych rzeźb.

```callout
kind: wskazowka
title: Dobra wiadomość z historii chemii środowiska
text: 'Kwaśne deszcze w Europie w latach 70. i 80. XX wieku zniszczyły ogromne połacie lasów (m.in. w Sudetach i Górach Izerskich). Wprowadzenie obowiązkowych instalacji **odsiarczania spalin** (wychwytywania $\text{SO}_2$ w kominach elektrowni), katalizatorów samochodowych i paliw niskosiarkowych zmniejszyło emisję $\text{SO}_2$ w Europie od 1990 roku o ponad $80\%$. Lasy stopniowo się odradzają – wiedza chemiczna realnie rozwiązuje kryzysy środowiskowe.'
```

## Zakwaszanie oceanów: „drugi problem” dwutlenku węgla

Kwaśne deszcze na lądzie udało się znacząco ograniczyć, ale emisje $\text{CO}_2$ wciąż są wysokie. Większość osób kojarzy ten gaz głównie z ociepleniem klimatu, jednak wywołuje on równolegle drugie, czysto chemiczne zjawisko – **zakwaszanie oceanów**.

Oceany pochłaniają około **25–30%** całego dwutlenku węgla emitowanego przez człowieka. Dla klimatu działa to jak **bufor**, czyli układ łagodzący gwałtowny wzrost temperatury powietrza. Odbywa się to jednak kosztem składu chemicznego wody morskiej.

Zanim uruchomisz poniższy model, zwróć uwagę na ważną cechę **skali pH**: jest to **skala logarytmiczna**. Nie rośnie ona równomiernie jak zwykła linijka – zmiana pH o zaledwie $1$ jednostkę oznacza aż **dziesięciokrotną** zmianę stężenia jonów $\text{H}^+$. Dlatego pozornie mały spadek pH oceanów z $8{,}2$ do $8{,}1$ oznacza wzrost stężenia jonów $\text{H}^+$ aż o około 26–30%!

```scene
model: chemia/kwasne-opady-i-ocean
title: 'Więcej CO₂ – mniej „cegiełek” na muszle'
caption: 'Model: pH powierzchni oceanu liczone tak, by 280 ppm CO₂ (przed epoką przemysłową) dawało 8,2, a 420 ppm (dziś) – 8,1; ppm to liczba cząsteczek CO₂ na milion cząsteczek powietrza. Liczba jonów w lupie i grubość muszli są umowne.'
height: 470
params: { widok: ocean }
controls:
  - { id: co2, label: 'CO₂ w powietrzu', type: slider, min: 280, max: 420, step: 10, value: 280, unit: ' ppm' }
steps:
  - title: Ocean przed epoką przemysłową
    text: 'Ok. $280\ \text{ppm}$ $\text{CO}_2$ w powietrzu i $\text{pH} \approx 8{,}2$. W lupie: jony węglanowe $\text{CO}_3^{2-}$ – „cegiełki” muszli i szkieletów – oraz nieliczne kationy $\text{H}^+$ (różowe obwódki).'
    state: { co2: 280 }
  - title: Ocean pochłania CO₂
    text: 'Ocean pochłania ok. 25–30% emitowanego $\text{CO}_2$. Rozpuszczony gaz tworzy z wodą kwas węglowy, a ten odłącza kationy $\text{H}^+$. Przesuń suwak albo przejdź dalej.'
    state: { co2: 350 }
  - title: 'Dziś: pH ok. 8,1'
    text: 'Przy ok. $420\ \text{ppm}$ pH spadło do ok. $8{,}1$. To tylko $0{,}1$ jednostki, ale skala pH jest logarytmiczna – kationów $\text{H}^+$ jest o ok. $26\%$ więcej.'
    state: { co2: 420 }
  - title: Ubywa cegiełek
    text: 'Nadmiar $\text{H}^+$ łączy się z jonami $\text{CO}_3^{2-}$ w $\text{HCO}_3^-$ (przygaszone, z atomem H). Koralowcom, małżom i ślimakom trudniej zbudować szkielet i muszlę z $\text{CaCO}_3$ – ścianki muszli w modelu są cieńsze.'
    state: { co2: 420 }
    focus: lupa-ocean
  - title: Nadal zasadowa!
    text: 'Pasek pH pokazuje, że woda morska wciąż ma odczyn **lekko zasadowy** ($8{,}1 > 7$). „Zakwaszanie” to kierunek zmiany – w dół skali – a nie kwaśna woda.'
    state: { co2: 420 }
    focus: skala-ph
  - title: Twoja kolej
    text: 'Przesuwaj suwak od 280 do 420 ppm. Obserwuj pH, liczbę cegiełek w lupie i ścianki muszli. Co trzeba zmienić, żeby ocean przestał się zakwaszać?'
    state: { co2: 280 }
parts:
  - id: powietrze-co2
    name: CO₂ w powietrzu
    text: 'Spalanie paliw kopalnych i produkcja cementu zwiększają ilość $\text{CO}_2$ w powietrzu. Liczba cząsteczek na rysunku rośnie razem z suwakiem.'
  - id: ph-oceanu
    name: pH wody morskiej
    text: 'Średnie pH powierzchni oceanów: ok. $8{,}2$ przed epoką przemysłową, ok. $8{,}1$ dziś. Spadek o $0{,}1$ to ok. $26\%$ więcej kationów $\text{H}^+$.'
  - id: lupa-ocean
    name: Lupa – jony w wodzie morskiej
    text: 'Jony $\text{CO}_3^{2-}$ (węgiel z trzema tlenami) i kationy $\text{H}^+$. Przygaszone drobiny z atomem wodoru to $\text{HCO}_3^-$ – powstały z „cegiełek”, które związały $\text{H}^+$.'
  - id: muszla
    name: Muszla i koralowiec
    text: 'Szkielety i muszle z węglanu wapnia $\text{CaCO}_3$. Im mniej jonów $\text{CO}_3^{2-}$ w wodzie, tym trudniej je budować.'
  - id: skala-ph
    name: Skala pH
    text: 'Od $0$ do $14$: poniżej $7$ odczyn kwasowy, powyżej – zasadowy. Znacznik wody morskiej jest wciąż daleko po stronie zasadowej.'
  - id: rownania
    name: Równania
    text: '$\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$, dysocjacja $\text{H}_2\text{CO}_3 \to \text{H}^+ + \text{HCO}_3^-$ oraz wiązanie „cegiełek”: $\text{H}^+ + \text{CO}_3^{2-} \to \text{HCO}_3^-$.'
```

```steps
title: Mechanizm zakwaszania oceanów krok po kroku
steps:
  - icon: 🏭
    title: Wzrost stężenia CO₂ w atmosferze
    text: 'Spalanie paliw kopalnych i produkcja cementu zwiększają ilość $\text{CO}_2$ w powietrzu, a jego nadmiar rozpuszcza się w powierzchniowych warstwach oceanów.'
  - icon: 💧
    title: Powstawanie kwasu węglowego i dysocjacja
    text: 'Rozpuszczony $\text{CO}_2$ reaguje z wodą morską ($\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$), a powstający kwas dysocjuje w pierwszym etapie na $\text{H}^+$ oraz $\text{HCO}_3^-$.'
  - icon: 📉
    title: Spadek pH wody morskiej (8,2 → 8,1)
    text: 'Od początku rewolucji przemysłowej średnie pH powierzchni oceanów spadło z ok. $8{,}2$ do ok. $8{,}1$. Ponieważ skala pH jest **logarytmiczna**, spadek o zaledwie $0{,}1$ jednostki oznacza wzrost stężenia jonów $\text{H}^+$ aż o **ok. 26–30%**!'
  - icon: 🐚
    title: Kłopoty koralowców i mięczaków
    text: 'Nadmiar jonów $\text{H}^+$ wiąże naturalnie obecne w oceanie jony węglanowe ($\text{CO}_3^{2-}$), tworząc kolejne jony $\text{HCO}_3^-$. W wodzie ubywa więc cegiełek węglanowych potrzebnych koralowcom, małżom, ślimakom i części planktonu do budowy szkieletów oraz muszli z węglanu wapnia ($\text{CaCO}_3$).'
done: Mechanizm zakwaszania oceanów jest jasny!
```

```callout
kind: uwaga
title: Czy oceany stały się już kwaśne?
text: 'Częste nieporozumienie! Woda morska ma nadal odczyn **lekko zasadowy** ($\text{pH} \approx 8{,}1 > 7$). Słowo **„zakwaszanie”** oznacza kierunek zmiany – przesuwanie się pH **w dół skali**, ku odczynowi kwaśnemu (tak samo jak mówimy o „ociepleniu”, gdy temperatura zimą rośnie z $-10^\circ\text{C}$ do $-2^\circ\text{C}$, mimo że nadal jest mróz).'
```

## Przećwicz równania i zależności

```order
task: Ułóż etapy powstawania kwaśnego deszczu siarkowego w logicznej kolejności – od kopalni po uszkodzenie lasu.
items:
  - Spalanie węgla z domieszką siarki w elektrowni prowadzi do powstania gazowego SO₂ (S + O₂ → SO₂).
  - Gazowy SO₂ unosi się z wiatrem i rozpuszcza w kropelkach wody w chmurach (SO₂ + H₂O ⇌ H₂SO₃).
  - Powstały kwas dysocjuje w pierwszym etapie na kationy wodorowe H⁺ i aniony HSO₃⁻.
  - Deszcz o pH wyraźnie poniżej 5,6 spada na las i glebę.
  - Nadmiar jonów H⁺ wymywa z gleby jony wapnia i magnezu oraz uwalnia toksyczne jony glinu uszkadzające korzenie.
```

```reveal
title: 'Zadanie 1: Zapisz kompletny ciąg równań dla węgla i siarki'
prompt: 'Zapisz sześć kluczowych równań reakcji: (a) otrzymywanie $\text{CO}_2$ i $\text{SO}_2$ z pierwiastków, (b) reakcję każdego tlenku z wodą, (c) pierwszy etap dysocjacji każdego z powstałych kwasów.'
hint: 'Pamiętaj o strzałkach odwracalnych ($\rightleftharpoons$) przy reakcjach tlenków z wodą oraz o tym, że w pierwszym etapie dysocjacji odrywa się dokładnie JEDEN kation $\text{H}^+$.'
answer: |
  **Dla węgla ($\text{CO}_2$):**
  - z pierwiastków: $\text{C} + \text{O}_2 \to \text{CO}_2$
  - z wodą: $\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$
  - 1. etap dysocjacji: $\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-$

  **Dla siarki ($\text{SO}_2$):**
  - z pierwiastków: $\text{S} + \text{O}_2 \to \text{SO}_2$
  - z wodą: $\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$
  - 1. etap dysocjacji: $\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-$
```

```reveal
title: 'Zadanie 2: Zbadaj nieznaną próbkę deszczówki'
prompt: 'Podczas projektu uczniowskiego zmierzono pH dwóch próbek deszczówki: próbka A (zebrana nad czystym morzem z dala od miast) miała $\text{pH} = 5{,}6$, a próbka B (zebrana w strefie przemysłowej) miała $\text{pH} = 4{,}3$. Którą z nich zaklasyfikujesz jako kwaśny opad i jak wyjaśnisz odczyn próbki A?'
hint: 'Przypomnij sobie graniczną wartość pH naturalnego deszczu w równowadze z atmosferycznym $\text{CO}_2$.'
answer: 'Jako **kwaśny opad** klasyfikujemy wyłącznie **próbkę B** ($\text{pH} = 4{,}3 < 5{,}6$), prawdopodobnie zakwaszoną przez obecność $\text{SO}_2$ lub $\text{NO}_x$ z przemysłu i transportu. **Próbka A** ($\text{pH} = 5{,}6$) to normalny, czysty deszcz – jego lekko kwaśny odczyn wynika naturalnie z rozpuszczenia atmosferycznego $\text{CO}_2$ i powstania słabego kwasu węglowego ($\text{H}_2\text{CO}_3$).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego naturalny deszcz spadający z dala od fabryk i miast ma pH około 5,6 zamiast 7,0?'
    options:
      - text: 'Ponieważ krople deszczu rozpuszczają naturalnie obecny w powietrzu $\text{CO}_2$, tworząc słaby kwas węglowy ($\text{H}_2\text{CO}_3$).'
        correct: true
      - text: 'Ponieważ czysty azot z powietrza reaguje w chmurach z wodą, tworząc kwas azotowy.'
        feedback: 'Azot ($\text{N}_2$) w temperaturze chmur nie reaguje z wodą. Za pH ok. $5{,}6$ odpowiada rozpuszczony dwutlenek węgla.'
      - text: 'Ponieważ każda woda na Ziemi ma pH równe 5,6.'
        feedback: 'Czysta, destylowana woda bez rozpuszczonych gazów ma $\text{pH} = 7{,}0$, a woda morska jest lekko zasadowa ($\text{pH} \approx 8{,}1$).'
  - question: 'Które równanie poprawnie przedstawia pierwszy etap dysocjacji kwasu siarkowego(IV)?'
    options:
      - text: '$\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-$'
        correct: true
      - text: '$\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} 2\text{ H}^+ + \text{SO}_3^{2-}$'
        feedback: 'To jest zapis sumaryczny obu etapów dysocjacji. W pierwszym etapie odrywa się tylko jeden kation $\text{H}^+$ i powstaje anion $\text{HSO}_3^-$.'
      - text: '$\text{H}_2\text{SO}_4 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_4^-$'
        feedback: 'To wzór kwasu siarkowego(VI), który powstaje z $\text{SO}_3$, natomiast z reakcji $\text{SO}_2 + \text{H}_2\text{O}$ powstaje kwas siarkowy(IV) $\text{H}_2\text{SO}_3$.'
  - question: 'Które z poniższych procesów są naturalnymi źródłami tlenków azotu ($\text{NO}$ i $\text{NO}_2$) w atmosferze?'
    options:
      - text: 'wyładowania atmosferyczne podczas burz oraz procesy bakteryjne w glebie'
        correct: true
      - text: 'parowanie wody z oceanów i fotosynteza roślin'
        feedback: 'Parowanie daje parę wodną, a fotosynteza uwalnia tlen ($\text{O}_2$).'
      - text: 'silniki wysokoprężne (Diesla) w transporcie drogowym'
        feedback: 'Silniki spalinowe to główne źródło antropogeniczne (człowieka), a pytanie dotyczyło źródeł naturalnych.'
  - question: 'Dlaczego spadek pH powierzchni oceanów z 8,2 do 8,1 jest poważnym zagrożeniem dla raf koralowych?'
    options:
      - text: 'Ponieważ skala pH jest logarytmiczna (stężenie jonów $\text{H}^+$ wzrosło o ok. 26–30%), a nadmiar $\text{H}^+$ zmniejsza dostępność jonów węglanowych potrzebnych do budowy szkieletów z $\text{CaCO}_3$.'
        correct: true
      - text: 'Ponieważ woda o pH 8,1 jest silnym kwasem, który natychmiast gotuje rafę.'
        feedback: 'Woda o pH 8,1 nadal ma odczyn lekko zasadowy (nie jest kwasem), ale zmiana równowagi chemicznej wyraźnie utrudnia koralowcom odkładanie $\text{CaCO}_3$.'
      - text: 'Ponieważ przy pH 8,1 z oceanów ucieka cały rozpuszczony tlen.'
        feedback: 'Głównym problemem zakwaszania jest niedobór jonów węglanowych do budowy muszli i szkieletów, a nie zniknięcie tlenu.'
  - question: 'Które z poniższych skutków wywołują kwaśne opady na lądzie?'
    multiple: true
    options:
      - { text: 'niszczenie zabytków z wapienia i marmuru ($\text{CaCO}_3$)', correct: true }
      - { text: 'wymywanie z gleby cennych składników mineralnych i uwalnianie toksycznych jonów glinu', correct: true }
      - { text: 'zakwaszanie jezior i wymieranie wrażliwych gatunków ryb', correct: true }
      - { text: 'powstawanie dziury ozonowej w stratosferze' }
    explanation: 'Kwaśne opady działają przy powierzchni Ziemi (gleby, lasy, jeziora, zabytki). Za niszczenie warstwy ozonowej odpowiadały inne związki – przede wszystkim freony.'
```

## Podsumowanie

- Główne antropogeniczne źródła **$\text{CO}_2$, $\text{SO}_2$, $\text{NO}$ i $\text{NO}_2$** to spalanie paliw kopalnych, transport spalinowy, hutnictwo i produkcja cementu. Naturalnie gazy te pochodzą m.in. z wulkanów, oddychania, rozkładu materii i burz.
- Otrzymywanie tlenków z pierwiastków: $\text{C} + \text{O}_2 \to \text{CO}_2$ oraz $\text{S} + \text{O}_2 \to \text{SO}_2$.
- Reakcje z wodą: $\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$ oraz $\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$.
- Pierwszy etap dysocjacji powstających kwasów: $\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-$ oraz $\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-$.
- Naturalny deszcz ma $\text{pH} \approx 5{,}6$ (rozpuszczony $\text{CO}_2$); **kwaśne opady** mają $\text{pH} < 5{,}6$ (głównie przez $\text{SO}_2$ i $\text{NO}_x$) i niszczą lasy, gleby, jeziora oraz zabytki z $\text{CaCO}_3$.
- **Zakwaszanie oceanów** wynika z pochłaniania ok. 25–30% antropogenicznego $\text{CO}_2$; spadek pH z $8{,}2$ do $8{,}1$ oznacza wzrost stężenia $\text{H}^+$ o ok. 26–30% i utrudnia koralowcom oraz mięczakom budowanie szkieletów z $\text{CaCO}_3$.
