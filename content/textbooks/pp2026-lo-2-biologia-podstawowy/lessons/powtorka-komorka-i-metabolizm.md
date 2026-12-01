---
title: "Powtórka i sprawdzian: ewolucja, budowa komórki, mikrobiota i metabolizm człowieka"
requirements: ["IX.4", "IX.8", "II.2", "II.3", "II.4", "III.1.2", "III.3.1", "III.3.2", "III.3.3", "III.3.4", "V.2.5", "V.2.7", "V.3.1"]
minutes: 45
status: szkic
goals:
  - połączysz w spójny obraz zagadnienia ewolucji, budowy i transportu w komórce, odporności lokalnej oraz metabolizmu człowieka,
  - porównasz skutki doboru kierunkowego, stabilizującego i rozrywającego oraz odróżnisz struktury homologiczne od analogicznych,
  - wyjaśnisz rolę płynnej mozaiki błony, zjawisk osmotycznych (plazmolizy i deplazmolizy) oraz szlaku retikulum endoplazmatycznego i aparatu Golgiego,
  - rozwiążesz przekrojowe zadania łączące paliwa organizmu, cykl ATP, oddychanie tlenowe i fermentację, funkcje wątroby oraz parametry wysiłkowe.
keywords: [dobór naturalny, konwergencja, błona biologiczna, osmoza, plazmoliza, retikulum endoplazmatyczne, aparat Golgiego, ATP, metabolizm, wątroba]
---

## Wielka mapa połączeń: od jednej błony do całego organizmu

Biologia nie jest zbiorem osobnych szufladek z definicjami do zakucia przed sprawdzianem. Wszystko, o czym mowa w tej klasie, łączy się w jeden logiczny system – spójrz na poniższą mapę, zanim zabierzesz się za fiszki i zadania!

```text
  [1. EWOLUCJA]   Dobor (kierunkowy / stabilizujacy / rozrywajacy)
                  oraz dywergencja (homologia) i konwergencja (analogia)
                  ksztaltuja przystosowania na kazdym poziomie zycia!
                                     |
                                     v
  [2. KOMORKA]    Blona (plynna mozaika) ---> kontroluje transport i OSMOZE
                  (u roslin sciana chroni przed peknieciem; w hipertoniku:
                  PLAZMOLIZA). Linia RER ---> aparat Golgiego buduje,
                  modyfikuje i eksportuje bialka (np. enzymy, bialka osocza).
                  MITOCHONDRIA laduja walute energetyczna ATP!
                                     |
                                     v
  [3. ODPORNOSC]  Mikrobiota jelitowa (mutualizm, maslan, trening GALT)
                  oraz ostry stan zapalny (histamina -> 5 objawow, fagocytoza)
                  bronia barier organizmu przed patogenami.
                                     |
                                     v
  [4. METABOLIZM] Paliwa: glukoza/glikogen (szybkie) vs tluszcz (bezwodny
                  magazyn 38 kJ/g) vs bialka (awaryjne).
                  Cykl ATP <-> ADP napedzany oddychaniem tlenowym (30-32 ATP
                  w mitochondriach) lub szybka fermentacja mleczanowa
                  (2 ATP w cytozolu).
                  WATROBA (zyla wrotna) buforuje glikemie, robi mocznik, zolc
                  i detoksykacje; TETNO, ODDECH i CISNIENIE odzwierciedlaja
                  zapotrzebowanie komorek na O2 i usuwanie CO2!
```

## Pigułka powtórkowa w czterech blokach

### Blok 1: Ewolucja w działaniu

| zagadnienie | kluczowa zasada i przykład |
|---|---|
| **dobór stabilizujący** | faworyzuje cechy **przeciętne**, eliminuje skrajności – rozkład cechy staje się węższy i wyższy (np. masa urodzeniowa noworodków, liczba jaj w lęgu ptaków) |
| **dobór kierunkowy** | faworyzuje **jedną ze skrajności** – szczyt wykresu przesuwa się w jedną stronę (np. ciemna forma krępaka brzozowego na zadymionej korze, oporność bakterii na antybiotyk) |
| **dobór rozrywający** | faworyzuje **obie skrajności**, eliminując formy pośrednie – wykres staje się dwuszczytowy (np. małe i duże dzioby ptaków przy dwóch różnych rodzajach nasion) |
| **dywergencja → struktury homologiczne** | wspólny przodek, różne środowiska → **wspólne pochodzenie i plan budowy**, różne funkcje (np. skrzydło nietoperza, płetwa delfina, ręka człowieka) |
| **konwergencja → struktury analogiczne** | niespokrewnieni przodkowie, podobne środowisko → **różne pochodzenie**, podobna funkcja i kształt (np. skrzydło ptaka i skrzydło motyla; płetwa delfina i płetwa rekina) |
| **ewolucja równoległa** | spokrewnione linie rozwijają niezależnie podobne cechy w podobnych środowiskach (np. podobne formy torbaczy w Australii i łożyskowców na innych kontynentach) |

### Blok 2: Komórka – błona, osmoza i linia produkcyjna białek

| zagadnienie | kluczowa zasada i przykład |
|---|---|
| **płynna mozaika błony** | dwuwarstwa fosfolipidów (głowy hydrofilowe na zewnątrz, ogony hydrofobowe w środku) + cholesterol (regulacja płynności) + białka kanałowe, nośnikowe i receptorowe; bariera **selektywnie przepuszczalna** |
| **osmoza, plazmoliza i deplazmoliza** | woda przenika biernie przez błonę półprzepuszczalną z roztworu o niższym stężeniu substancji (wyższy potencjał wody) do wyższego. W roztworze **hipertonicznym** komórka roślinna traci wodę, a protoplast odstaje od ściany (**plazmoliza**); po przeniesieniu do wody (**hipotonicznego**) woda wraca (**deplazmoliza**), a sztywna ściana celulozowa chroni przed pęknięciem (w przeciwieństwie do komórki zwierzęcej!) |
| **RER, SER i aparat Golgiego** | **RER** (z rybosomami): synteza i zwijanie białek błonowych/wydzielniczych → pęcherzyk transportowy → **aparat Golgiego**: modyfikacja (np. dołączanie cukrów), sortowanie i pakowanie do pęcherzyków (egzocytoza lub lizosomy). **SER** (gładkie): synteza lipidów, magazynowanie $\text{Ca}^{2+}$ i detoksykacja (szczególnie rozwinięte w wątrobie!) |

```scene
model: biologia/blona-plynna-mozaika-i-plazmoliza
title: 'Przypomnij i sprawdź: drogi przez błonę'
caption: 'Scena z lekcji o błonie biologicznej, bez skali. Najpierw odpowiedz na pytanie z kroku, potem przejdź dalej i sprawdź.'
height: 460
start: steps
params: { widok: blona, transport: brak, temperatura: 30, cholesterol: true }
controls:
  - id: transport
    label: Rodzaj transportu
    type: choice
    value: brak
    options: [{ value: brak, label: budowa }, { value: prosta, label: dyfuzja prosta }, { value: kanal, label: kanał }, { value: nosnik, label: nośnik }, { value: pompa, label: pompa }]
steps:
  - title: Pytanie 1
    text: 'Przed Tobą przekrój błony. Którą drogą przejdzie przez nią cząsteczka tlenu: przez białko czy między fosfolipidami? Czy komórka zużyje na to ATP?'
    state: { transport: brak }
  - title: Sprawdź
    text: 'Tlen jest mały i niepolarny, więc prześlizguje się **między fosfolipidami** – to dyfuzja prosta, bez ATP. Naciśnij „Pokaż przejście”.'
    state: { transport: prosta }
  - title: Pytanie 2
    text: 'W scenie widać trzy białka błonowe. Które z nich potrzebuje ATP? W którą stronę – względem różnicy stężeń – przenosi jony?'
    state: { transport: brak }
  - title: Sprawdź
    text: '**Pompa sodowo-potasowa.** Przenosi 3 jony $\text{Na}^+$ na zewnątrz i 2 jony $\text{K}^+$ do środka – każdy tam, gdzie już jest go więcej. Ruch wbrew różnicy stężeń wymaga energii z ATP.'
    focus: pompa
    state: { transport: pompa }
  - title: Pytanie 3
    text: 'Glukoza wchodzi do komórki przez białko nośnikowe, zgodnie z różnicą stężeń. Jak nazywa się taki transport?'
    state: { transport: brak }
  - title: Sprawdź
    text: '**Dyfuzja ułatwiona** – transport bierny z udziałem białka. Nośnik zmienia kształt, ale ATP nie zużywa.'
    focus: bialko-nosnikowe
    state: { transport: nosnik }
parts:
  - id: fosfolipidy
    name: Dwuwarstwa fosfolipidów
    text: 'Hydrofilowe główki na zewnątrz, hydrofobowe ogony w środku.'
  - id: cholesterol
    name: Cholesterol
    text: 'Bufor płynności błony w komórkach zwierzęcych.'
  - id: bialko-kanalowe
    name: Białko kanałowe
    text: 'Tunel dla jonów albo wody (akwaporyna). Transport bierny.'
  - id: bialko-nosnikowe
    name: Białko nośnikowe
    text: 'Przenosi np. glukozę, zmieniając kształt. Transport bierny.'
  - id: pompa
    name: Pompa sodowo-potasowa
    text: 'Transport aktywny: 3 jony sodu na zewnątrz, 2 jony potasu do środka, 1 ATP.'
  - id: glikokaliks
    name: Glikokaliks
    text: 'Łańcuchy cukrowe po zewnętrznej stronie błony.'
```

### Blok 3 i 4: Odporność lokalna, paliwa, ATP i wątroba

- **Mikrobiota i stan zapalny:** mutualizm z ~38 bilionami bakterii (opór kolonizacyjny, fermentacja błonnika do **maślanu**, witaminy K i z grupy B, trening **GALT**); **probiotyk** (żywy, przebadany szczep w dawce CFU, odstęp $2\text{–}3\text{ h}$ od antybiotyku) vs **prebiotyk** (błonnik – pożywka). **Ostry stan zapalny**: histamina + cytokiny → rozszerzenie i rozszczelnienie naczyń → *rubor, calor, tumor, dolor, functio laesa* + diapedeza neutrofili/makrofagów i fagocytoza.
- **Paliwa i ATP:** węglowodany ($17\text{ kJ/g}$, szybkie, działają też beztlenowo, ale glikogen wiąże ok. $3\text{ g}$ wody/g), tłuszcze ($38\text{ kJ/g}$, bezwodny magazyn, wymagają $\text{O}_2$), białka ($17\text{ kJ/g}$, awaryjne). $\text{ATP} + \text{H}_2\text{O} \to \text{ADP} + \text{P}_i$ uwalnia energię odpychania fosforanów; oddychanie tlenowe daje ok. **$30\text{–}32\text{ ATP}$** ($\text{CO}_2 + \text{H}_2\text{O}$), fermentacja mleczanowa **$2\text{ ATP}$** ($2\text{C}_3\text{H}_6\text{O}_3$, cytozol, bez $\text{O}_2$).
- **Wątroba i parametry życiowe:** żyła wrotna → regulacja glikemii, cykl mocznikowy ($\text{NH}_3 \to \text{mocznik}$), żółć (**emulgacja**, bez enzymów!), magazyn A, D, E, K, $\text{B}_{12}$, Fe, detoksykacja. Normy spoczynkowe dorosłego: tętno $60\text{–}80/\text{min}$, oddechy $12\text{–}16/\text{min}$, ciśnienie optymalne $< 120/80\text{ mmHg}$ (nadciśnienie $\ge 140/90\text{ mmHg}$).

```scene
model: biologia/stan-zapalny-i-mikrobiota
title: 'Przypomnij i sprawdź: skąd biorą się objawy zapalenia?'
caption: 'Scena z lekcji o stanie zapalnym, bez skali. Podpisy objawów są wyłączone w krokach z pytaniem. Najpierw odpowiedz, potem przejdź dalej i sprawdź.'
height: 470
start: steps
markers: false
params: { widok: zapalenie, etap: 0, odtwarzaj: false, podpisy: false }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Pytanie 1
    text: 'Drzazga wniosła bakterie pod skórę. Która komórka tkanki pierwsza uruchomi alarm chemiczny i jaką substancję uwolni?'
    state: { etap: 0, podpisy: false }
  - title: Sprawdź
    text: '**Komórka tuczna (mastocyt)** uwalnia **histaminę** – żółte kropki rozchodzą się w stronę naczynia.'
    focus: histamina
    state: { etap: 1, podpisy: false }
  - title: Pytanie 2
    text: 'Naczynie właśnie się rozszerzyło, a komórki jego ściany odsunęły się od siebie. Które trzy objawy zapalenia z tego wynikają?'
    state: { etap: 2, podpisy: false }
  - title: Sprawdź
    text: 'Więcej ciepłej krwi pod skórą to **zaczerwienienie** i **ocieplenie**. Osocze, które przeszło przez szczeliny do tkanki, to **obrzęk**.'
    state: { etap: 2, podpisy: true }
  - title: Pytanie 3
    text: 'Neutrofile wyszły z naczynia i dotarły do bakterii. Co zrobią z nimi za chwilę i jak nazywa się ten proces?'
    state: { etap: 3, podpisy: false }
  - title: Sprawdź
    text: 'Pochłoną je i strawią – to **fagocytoza**, odmiana endocytozy. Pomaga im makrofag.'
    state: { etap: 5, podpisy: true }
parts:
  - id: komorka-tuczna
    name: Komórka tuczna
    text: 'Przechowuje histaminę w ziarnach.'
  - id: histamina
    name: Histamina
    text: 'Rozszerza naczynia i zwiększa przepuszczalność ich ścian.'
  - id: naczynie
    name: Naczynie krwionośne
    text: 'W stanie zapalnym szersze i bardziej przepuszczalne.'
  - id: neutrofile
    name: Neutrofile
    text: 'Pierwsze białe krwinki na miejscu; pochłaniają bakterie.'
  - id: makrofag
    name: Makrofag
    text: 'Komórka żerna tkanki.'
  - id: nerw
    name: Zakończenie nerwowe
    text: 'Receptor bólu pobudzany uciskiem obrzęku i mediatorami zapalnymi.'
```

## Fiszki powtórkowe – 10 kluczowych pojęć

```flashcards
title: Powtórka klasy II – 10 fiszek przed sprawdzianem
cards:
  - { front: 'Dobór stabilizujący, kierunkowy i rozrywający – jak zmieniają wykres rozkładu cechy?', back: 'Stabilizujący zwęża wykres wokół średniej; kierunkowy przesuwa szczyt w jedną stronę; rozrywający dzieli wykres na dwa szczyty (faworyzuje obie skrajności).' }
  - { front: 'Struktury homologiczne a analogiczne', back: 'Homologiczne mają wspólne pochodzenie (dywergencja), np. skrzydło nietoperza i płetwa delfina. Analogiczne mają różne pochodzenie, ale podobną funkcję (konwergencja), np. skrzydło ptaka i motyla.' }
  - { front: 'Dlaczego błona biologiczna jest „płynną mozaiką”?', back: 'Lipidy i białka mogą przemieszczać się w płaszczyźnie dwuwarstwy fosfolipidowej (płynność reguluje cholesterol), a mozaikę tworzą zróżnicowane białka błonowe działające jak kanały, nośniki i receptory.' }
  - { front: 'Plazmoliza a deplazmoliza', back: 'Plazmoliza to utrata wody przez komórkę roślinną w roztworze hipertonicznym i odstawanie protoplastu od ściany. Deplazmoliza to odwrócenie tego procesu po przeniesieniu do roztworu hipotonicznego (np. czystej wody).' }
  - { front: 'Współpraca szorstkiego ER (RER) i aparatu Golgiego', back: 'Na rybosomach RER powstają białka, które w świetle RER zwijają się i trafiają pęcherzykami do aparatu Golgiego. Tam ulegają modyfikacji, sortowaniu i pakowaniu do pęcherzyków wysyłanych m.in. poza komórkę.' }
  - { front: 'Probiotyk a prebiotyk', back: 'Probiotyk to żywe, przebadane szczepy mikroorganizmów w odpowiedniej dawce (CFU). Prebiotyk to niestrawny dla człowieka błonnik (np. inulina), który jest pożywką dla dobrych bakterii jelitowych.' }
  - { front: 'Pięć klasycznych objawów stanu zapalnego', back: 'Zaczerwienienie (rubor), ocieplenie (calor), obrzęk (tumor), ból (dolor) i ograniczenie funkcji (functio laesa) – wszystkie wynikają z rozszerzenia i rozszczelnienia naczyń pod wpływem histaminy i prostaglandyn.' }
  - { front: 'Cykl ATP ↔ ADP', back: 'Hydroliza ATP + H₂O → ADP + Pi rozładowuje odpychanie trzech ujemnych fosforanów i zasila pracę białek. Fosforylacja ADP + Pi → ATP + H₂O wiąże energię z utleniania paliw.' }
  - { front: 'Oddychanie tlenowe kontra fermentacja mleczanowa', back: 'Tlenowe: glukoza + 6 O₂ → 6 CO₂ + 6 H₂O, mitochondria, ok. 30–32 ATP. Fermentacja mleczanowa: glukoza → 2 cząsteczki kwasu mlekowego, cytozol bez tlenu, 2 ATP, ale błyskawiczny start.' }
  - { front: 'Żółć, stłuszczenie wątroby i szczepienia przeciw WZW', back: 'Żółć emulguje tłuszcze (nie ma enzymów!). Nadmiar fruktozy i alkohol powodują stłuszczenie hepatocytów. Przeciw WZW A i B istnieją szczepionki; przeciw WZW C nie ma szczepionki (chroni sterylność narzędzi).' }
```

## Cztery przekrojowe zadania problemowe

Spróbuj najpierw samodzielnie zapisać krótkie odpowiedzi na brudno, a dopiero potem kliknij i sprawdź pełne uzasadnienie!

```reveal
title: 'Zadanie 1 (Ewolucja): Masa noworodków i zagadka płetw oraz skrzydeł'
prompt: |
  (a) Dane historyczne sprzed rozwoju nowoczesnej neonatologii pokazują, że najwyższą przeżywalność miały noworodki o przeciętnej masie urodzeniowej (ok. $3{,}2\text{–}3{,}6\text{ kg}$), podczas gdy zarówno dzieci skrajnie małe, jak i skrajnie duże miały znacznie mniejsze szanse przeżycia. Jaki typ doboru naturalnego tu działał i jak wpływał na kształt krzywej rozkładu cechy?
  (b) Porównaj trzy pary narządów: (1) płetwa piersiowa delfina i skrzydło nietoperza, (2) płetwa piersiowa delfina i płetwa piersiowa rekina oraz (3) skrzydło ptaka i skrzydło motyla. Dla każdej pary wskaż, czy to struktury homologiczne czy analogiczne, oraz nazwij odpowiedni kierunek ewolucji.
hint: 'W (a) sprawdź, czy faworyzowana jest średnia, jedna skrajność czy obie skrajności. W (b) pamiętaj, że delfin i nietoperz to ssaki (wspólny przodek z pięciopalczastą kończyną), rekin to ryba chrzęstnoszkieletowa, a motyl to owad bez szkieletu kostnego.'
answer: |
  - **(a)** Działał **dobór stabilizujący**, ponieważ faworyzował osobniki o wartości przeciętnej i eliminował obie skrajności. Na wykresie rozkładu cechy krzywa staje się węższa i wyższa wokół tej samej wartości średniej (zmniejsza się zmienność cechy).
  - **(b)**
    1. **Płetwa delfina i skrzydło nietoperza** to **struktury homologiczne** – efekt **ewolucji rozbieżnej (dywergencji)**. Oba gatunki są ssakami, więc ich kończyny przednie pochodzą od wspólnego przodka (mają ten sam podstawowy plan kości), ale przystosowały się do różnych funkcji (pływanie vs lot).
    2. **Płetwa delfina i płetwa rekina** to **struktury analogiczne** – efekt **ewolucji zbieżnej (konwergencji)**. Ssaki i ryby chrzęstnoszkieletowe wykształciły niezależnie podobny, opływowy kształt i płetwy jako odpowiedź na fizyczne wyzwania poruszania się w wodzie.
    3. **Skrzydło ptaka i skrzydło motyla** to **struktury analogiczne** – efekt **ewolucji zbieżnej (konwergencji)**. Oba służą do lotu, ale skrzydło ptaka to przekształcona kończyna przednia z wewnętrznym szkieletem kostnym, a skrzydło motyla to cienkie uwypuklenie chitynowego oskórka owada bez kości.
```

```reveal
title: 'Zadanie 2 (Komórka i osmoza): Czerwona cebula, erytrocyt i słoik dżemu'
prompt: |
  Podczas doświadczenia mikroskopowego skrawek skórki czerwonej cebuli umieszczono najpierw w $15\%$ roztworze sacharozy, a po 5 minutach dokładnie przepłukano wodą destylowaną.
  (a) Opisz kolejno, co widać pod mikroskopem w obu etapach i nazwij oba zjawiska.
  (b) Dlaczego po przeniesieniu do wody destylowanej komórka cebuli odzyskuje jędrność i **nie pęka**, podczas gdy ludzki erytrocyt w czystej wodzie uległby pęknięciu (hemolizie)?
  (c) Wyjaśnij w jednym zdaniu, dlaczego ten sam mechanizm fizyczny chroni domowy dżem z dużą ilością cukru przed szybkim zepsuciem przez bakterie.
hint: 'Zwróć uwagę na kierunek przepływu wody przez błonę półprzepuszczalną oraz różnicę między komórką roślinną a zwierzęcą (obecność ściany komórkowej).'
answer: |
  - **(a)** W $15\%$ roztworze sacharozy (środowisko **hipertoniczne**) woda ucieka osmotycznie z wakuoli na zewnątrz komórki – zabarwiony antocyjanami protoplast kurczy się i odstaje od ściany komórkowej (**plazmoliza**). Po przepłukaniu wodą destylowaną (środowisko **hipotoniczne**) woda napływa osmotycznie z powrotem do wakuoli, a protoplast przylega ponownie do ściany (**deplazmoliza**).
  - **(b)** Komórkę roślinną otacza wytrzymała **celulozowa ściana komórkowa**, która przeciwstawia się ciśnieniu turgorowemu i nie pozwala jej pęknąć. Erytrocyt (komórka zwierzęca) nie ma ściany komórkowej, więc ciągły napływ wody rozrywa jego delikatną błonę (hemoliza).
  - **(c)** Bardzo wysokie stężenie cukru tworzy skrajnie **hipertoniczne** środowisko, które osmotycznie odwadnia (plazmolizuje) komórki bakterii i grzybów, hamując ich metabolizm i podziały.
```

```reveal
title: 'Zadanie 3 (Komórka + wątroba): Podróż albuminy w hepatocycie'
prompt: 'Komórki wątroby (hepatocyty) pełnią jednocześnie dwa ważne zadania: (1) produkują i wydzielają do krwi białko osocza – **albuminę** oraz (2) unieszkodliwiają leki i alkohol. Prześledź kolejno etapy powstawania i eksportu albuminy, wymieniając współpracujące organella od syntezy po wyjście z komórki. Wskaż też, które organellum rozbudowuje się w hepatocytach osób przyjmujących regularnie określone leki lub alkohol i dlaczego.'
hint: 'Rozróżnij funkcje siateczki śródplazmatycznej szorstkiej (RER) od gładkiej (SER) oraz pamiętaj o roli aparatu Golgiego.'
answer: |
  1. **Szlak eksportu albuminy:**
     - Na **rybosomach** osadzonych na **szorstkim retikulum endoplazmatycznym (RER)** syntetyzowany jest łańcuch białkowy albuminy.
     - W świetle **RER** białko zwija się do właściwego kształtu przestrzennego, po czym zostaje zapakowane w pęcherzyk transportowy.
     - Pęcherzyk łączy się z **aparatem Golgiego**, gdzie białko przechodzi końcowe modyfikacje, sortowanie i pakowanie do pęcherzyka wydzielniczego.
     - Pęcherzyk wydzielniczy wędruje do **błony komórkowej**, zlewa się z nią i uwalnia albuminę na zewnątrz komórki do krwi w procesie **egzocytozy**.
  2. **Detoksykacja:** Za unieszkodliwianie leków, alkoholu i toksyn (oraz syntezę lipidów) odpowiada **gładkie retikulum endoplazmatyczne (SER)**, bogate w enzymy detoksykacyjne – dlatego w hepatocytach jest ono silnie rozbudowane.
```

```reveal
title: 'Zadanie 4 (Metabolizm, ATP i fizjologia wysiłku): Finisz na 400 metrów'
prompt: |
  Zawodnik przebiegł z maksymalnym wysiłkiem dystans $400\text{ m}$ w czasie $55\text{ sekund}$.
  (a) Jakie paliwo i jaki proces produkcji ATP odgrywa w końcowej fazie tego biegu coraz większą rolę, gdy dostawa tlenu nie nadąża za zapotrzebowaniem mięśni?
  (b) Oblicz, ile cząsteczek glukozy musiałaby rozłożyć komórka do wytworzenia $180\text{ ATP}$ w **fermentacji mleczanowej** ($2\text{ ATP}$ z 1 glukozy), a ile w **oddychaniu tlenowym** (przyjmij $30\text{ ATP}$ z 1 glukozy).
  (c) Wyjaśnij, dlaczego jeszcze 3 minuty po zatrzymaniu się na mecie tętno i częstość oddechów zawodnika są nadal wysokie oraz w jaki sposób pomaga mu wtedy wątroba.
hint: 'Podziel $180$ przez wydajność każdego z procesów; w (c) przypomnij sobie o długu tlenowym i losie mleczanu.'
answer: |
  - **(a)** Dominującym paliwem jest **glukoza uwalniana z glikogenu mięśniowego**, a w obliczu deficytu tlenu mięśnie intensywnie wykorzystują błyskawiczną **fermentację mleczanową** w cytozolu (obok pracującego na pełnych obrotach oddychania tlenowego).
  - **(b)** W **fermentacji mleczanowej**: $\frac{180}{2} = 90\text{ cząsteczek glukozy}$. W **oddychaniu tlenowym**: $\frac{180}{30} = 6\text{ cząsteczek glukozy}$. Fermentacja zużywa aż **$15$ razy więcej glukozy** dla tej samej liczby cząsteczek ATP!
  - **(c)** Wysokie stężenie $\text{CO}_2$ i jonów $\text{H}^+$ we krwi nadal pobudza chemoreceptory, a organizm spłaca **dług tlenowy** (odbudowuje zapasy ATP, usuwa nadmiar $\text{CO}_2$ i dostarcza tlen do przetworzenia mleczanu). **Wątroba** wychwytuje z krwi napływający mleczan i w warunkach tlenowych przekształca go z powrotem w glukozę (glukoneogeneza), która może ponownie zasilić mięśnie.
```

## Sprawdź się – minisprawdzian przekrojowy

```quiz
title: Minisprawdzian klasy II
questions:
  - question: 'W populacji ptaków zjadających nasiona przez długą suszę zniknęły rośliny o nasionach średniej wielkości – pozostały wyłącznie bardzo drobne nasiona traw i bardzo twarde, duże orzechy. Po kilkunastu pokoleniach w populacji dominują ptaki o bardzo małych oraz bardzo masywnych dziobach, a ptaków o dziobach średnich prawie nie ma. Jaki to rodzaj doboru naturalnego?'
    options:
      - text: 'dobór stabilizujący'
        feedback: 'Dobór stabilizujący faworyzowałby właśnie dzioby średnie, a tu zostały one wyeliminowane.'
      - text: 'dobór kierunkowy'
        feedback: 'Dobór kierunkowy faworyzowałby tylko jedną skrajność (np. wyłącznie duże dzioby), a tu przetrwały obie skrajności.'
      - text: 'dobór rozrywający'
        correct: true
    explanation: 'Dobór rozrywający faworyzuje obie skrajne wartości cechy kosztem form pośrednich, prowadząc do powstania dwuszczytowego rozkładu cechy w populacji.'
  - question: 'Która para opisuje właściwość błony biologicznej oraz skutek umieszczenia komórki roślinnej w roztworze hipertonicznym?'
    options:
      - text: 'Błona jest sztywną, całkowicie nieprzepuszczalną przegrodą; komórka roślinna w roztworze hipertonicznym pęka.'
        feedback: 'Błona jest płynna i selektywnie przepuszczalna, a w roztworze hipertonicznym komórka traci wodę (nie pęka).'
      - text: 'Błona jest płynną, selektywnie przepuszczalną dwuwarstwą fosfolipidową z białkami; w roztworze hipertonicznym komórka roślinna traci wodę i ulega plazmolizie.'
        correct: true
      - text: 'Błona jest zbudowana wyłącznie z celulozy; w roztworze hipertonicznym woda napływa do wnętrza wakuoli.'
        feedback: 'Z celulozy zbudowana jest ściana komórkowa roślin, a w roztworze hipertonicznym woda wypływa z komórki.'
    explanation: 'Błona biologiczna (płynna mozaika) przepuszcza wodę zgodnie z gradientem stężeń, dlatego w roztworze hipertonicznym komórka roślinna traci wodę i ulega plazmolizie.'
  - question: 'Komórka trzustki intensywnie produkuje i wydziela na zewnątrz białkowe enzymy trawienne. Które dwa organella współpracują bezpośrednio przy syntezie, modyfikacji i zapakowaniu tych enzymów do pęcherzyków wydzielniczych?'
    options:
      - text: 'szorstkie retikulum endoplazmatyczne (RER) i aparat Golgiego'
        correct: true
      - text: 'wakuola i chloroplasty'
        feedback: 'Komórka zwierzęca (trzustki) nie posiada chloroplastów ani dużej wakuoli roślinnej.'
      - text: 'ściana komórkowa i gładkie retikulum endoplazmatyczne (SER)'
        feedback: 'Komórki zwierzęce nie mają ściany komórkowej, a za syntezę białek wydzielniczych odpowiada RER (z rybosomami), nie SER.'
    explanation: 'Białka wydzielnicze powstają na rybosomach RER, trafiają pęcherzykami do aparatu Golgiego, gdzie są modyfikowane i pakowane do pęcherzyków uwalnianych przez egzocytozę.'
  - question: 'Które zdanie poprawnie łączy wiedzę o paliwach, oddychaniu, wątrobie i parametrach życiowych człowieka?'
    options:
      - text: 'W spoczynku optymalne ciśnienie krwi to powyżej 150/95 mmHg, a wątroba wydziela żółć z enzymami trawiącymi białka.'
        feedback: 'Ciśnienie ≥ 140/90 mmHg w spoczynku oznacza nadciśnienie, a żółć nie zawiera żadnych enzymów trawiennych.'
      - text: 'Tłuszcze magazynują ponad dwukrotnie więcej energii na gram niż glikogen (ok. 38 vs 17 kJ/g) i nie wiążą wody, oddychanie tlenowe daje ok. 30–32 ATP (vs 2 ATP w fermentacji), a nadmiar fruktozy w diecie wątroba przerabia w tłuszcz sprzyjający stłuszczeniu.'
        correct: true
      - text: 'Białka są pierwszym i najszybszym paliwem podczas sprintu, ponieważ jako jedyne ulegają fermentacji mleczanowej w mitochondriach.'
        feedback: 'Pierwszym i najszybszym paliwem w sprincie są węglowodany (glikogen), a fermentacja mleczanowa zachodzi w cytozolu, nie w mitochondriach.'
    explanation: 'Tłuszcze to bezwodny, najgęstszy magazyn energetyczny, oddychanie tlenowe jest ok. 15 razy wydajniejsze od fermentacji, a nadmiar fruktozy (np. ze słodkich napojów) wątroba przekształca w triglicerydy, co sprzyja MASLD.'
```

## Podsumowanie

- **Ewolucja** kształtuje populacje przez dobór stabilizujący, kierunkowy i rozrywający, a wspólne lub niezależne pochodzenie cech pozwala odróżniać **homologię** (dywergencja) od **analogii** (konwergencja).
- **Komórka** jest dynamiczną fabryką: płynna mozaika błony reguluje transport i **osmozę** (plazmoliza/deplazmoliza), a **szorstkie ER i aparat Golgiego** tworzą linię produkcji, modyfikacji i eksportu białek.
- **Mikrobiota jelitowa** wspiera odporność w mutualizmie (maślan, opór kolonizacyjny, GALT), a **ostry stan zapalny** uruchamia przez histaminę precyzyjną akcję obronną o pięciu fizjologicznych objawach.
- Gospodarka energetyczna człowieka opiera się na inteligentnym doborze paliw (**glikogen** – szybkość, **tłuszcze** – gęstość i brak wody, **białka** – ostateczność) oraz ładowaniu uniwersalnej waluty **ATP** przez oddychanie tlenowe ($30\text{–}32\text{ ATP}$) lub błyskawiczną fermentację mleczanową ($2\text{ ATP}$).
- **Wątroba** jest centralnym laboratorium metabolizmu i detoksykacji (chronią ją mądra dieta bez nadmiaru fruktozy i alkoholu, szczepienia przeciw WZW A i B oraz sterylność narzędzi), a **tętno, oddech i ciśnienie krwi** pozwalają na żywo odczytywać zapotrzebowanie energetyczne organizmu.
