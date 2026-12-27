---
title: "Transport tlenu i dwutlenku węgla oraz krzywa dysocjacji hemoglobiny"
requirements: ["XI.2.3.f", "XI.2.3.g", "XI.2.3.h", "XI.2.3.i"]
minutes: 50
status: recenzja
goals:
  - powiążesz wymianę gazową zewnętrzną i wewnętrzną z oddychaniem komórkowym oraz dyfuzją zgodną z gradientem ciśnień parcjalnych,
  - porównasz barwniki oddechowe zwierząt oraz zinterpretujesz krzywą dysocjacji oksyhemoglobiny i efekt Bohra,
  - opiszesz trzy sposoby transportu dwutlenku węgla we krwi wraz z rolą anhydrazy węglanowej,
  - wyjaśnisz szkodliwy wpływ tlenku węgla, smogu i dymu tytoniowego na układ oddechowy oraz znaczenie RTG, spirometrii i bronchoskopii.
keywords: [wymiana gazowa, ciśnienie parcjalne, hemoglobina, oksyhemoglobina, mioglobina, krzywa dysocjacji hemoglobiny, efekt Bohra, anhydraza węglanowa, karboksyhemoglobina, spirometria, bronchoskopia]
---

## Dlaczego hemoglobina wiąże tlen w płucach, a uwalnia go w pracującym mięśniu?

Podczas szybkiego biegu mięśnie nóg zużywają kilkanaście razy więcej tlenu niż w spoczynku, a na dużych wysokościach lub w pomieszczeniu z tlenkiem węgla (czadem) transport gazów we krwi gwałtownie się zmienia. Sama woda w osoczu rozpuszcza jedynie ułamek potrzebnej ilości tlenu, więc bez przenośnika zwanego **hemoglobiną** człowiek nie mógłby przeżyć.

W naczyniach płucnych hemoglobina wysyca się tlenem niemal do $100\%$, a kilkanaście sekund później w rozgrzanym, zakwaszonym mięśniu chętnie go uwalnia. Zrozumienie tego mechanizmu wyjaśnia zagrożenie czadem i smogiem, interpretację spirometrii oraz przygotowuje do kolejnych lekcji o pracy serca, składzie krwi i wymianie gazowej w łożysku płodu.

```recap
title: 'Zanim zaczniesz – przypomnienie wentylacji płuc, oddychania tlenowego i budowy białek'
prompt: 'Zrozumienie krzywej dysocjacji hemoglobiny łączy mechanikę wentylacji z rolą tlenu w mitochondriach oraz z czwartorzędową strukturą białek.'
tabs:
  - label: Wentylacja płuc i pęcherzyki
    text: 'Wentylacja stale wymienia powietrze w pęcherzykach płucnych, utrzymując wysoki gradient ciśnień parcjalnych tlenu i dwutlenku węgla.'
    link: /lekcja/pp2026-lo-3-biologia-rozszerzony/narzady-oddechowe-zwierzat-i-mechanika-wentylacji
    linkLabel: Narządy wymiany gazowej zwierząt i mechanika wentylacji płuc
  - label: Oddychanie tlenowe
    text: 'Tlen jest końcowym akceptorem elektronów w łańcuchu oddechowym, a dwutlenek węgla powstaje w reakcji pomostowej i cyklu Krebsa.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/oddychanie-tlenowe-glikoliza-cykl-krebsa-i-chemiosmoza
    linkLabel: Oddychanie tlenowe – glikoliza, cykl Krebsa i chemiosmoza
  - label: Białka złożone
    text: 'Hemoglobina ma strukturę czwartorzędową (cztery łańcuchy polipeptydowe) i niebiałkową grupę prostetyczną – hem z jonem żelaza.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: Węglowodany, lipidy, białka i kwasy nukleinowe
  - label: Droga tlenu w pigułce
    text: 'W pęcherzykach płucnych tlen przenika do krwi, a w tkankach opuszcza erytrocyty i trafia do komórek.'
    link: /lekcja/pp2025-sp-7-biologia/droga-tlenu
    linkLabel: Droga tlenu
```

## Wymiana gazowa zewnętrzna i wewnętrzna – prawo ciśnień parcjalnych

**Wymiana gazowa** (zewnętrzna w płucach i wewnętrzna w tkankach) dostarcza tlen i usuwa dwutlenek węgla na potrzeby **oddychania komórkowego**, lecz sama nie wytwarza energii ATP. W obu miejscach gazy przemieszczają się wyłącznie na drodze **dyfuzji prostej** zgodnie z różnicą ciśnień parcjalnych. **Ciśnienie parcjalne** to część całkowitego ciśnienia mieszaniny gazów wywierana przez jeden konkretny gaz, będąca miarą jego stężenia; nie należy go mylić z ciśnieniem tętniczym krwi mierzonym na ramieniu.

- **Wymiana gazowa zewnętrzna (pęcherzyk płucny $\leftrightarrow$ krew):** powietrze w pęcherzyku ma wysokie $p\text{O}_2$ (ok. $100\text{ mmHg}$) i niskie $p\text{CO}_2$ (ok. $40\text{ mmHg}$). Krew odtlenowana przypływająca z prawej komory serca ma niskie $p\text{O}_2$ (ok. $40\text{ mmHg}$) i wyższe $p\text{CO}_2$ (ok. $45\text{ mmHg}$). Dlatego **$\text{O}_2$ dyfunduje do krwi**, a **$\text{CO}_2$ dyfunduje do pęcherzyka**.
- **Wymiana gazowa wewnętrzna (krew $\leftrightarrow$ komórki tkanek):** w aktywnych komórkach mitochondria ciągle zużywają tlen ($p\text{O}_2 < 40\text{ mmHg}$) i wytwarzają $\text{CO}_2$ ($p\text{CO}_2 > 45\text{ mmHg}$). Z naczyń włosowatych **$\text{O}_2$ dyfunduje do komórek**, a **$\text{CO}_2$ wnika do krwi**.

```scene
model: biologia/transport-we-krwi
title: Transport tlenu i dwutlenku węgla w obu obiegach krwi
caption: 'Zwiększ suwak wysiłku i przełączaj ładunki (tlen, CO₂), aby zobaczyć, jak przyspiesza przepływ krwi oraz jak zmienia się oddawanie tlenu w mięśniach.'
height: 480
start: steps
params: { wysilek: 0, ladunek: wszystko, odtwarzaj: false }
controls:
  - { id: wysilek, label: Wysiłek fizyczny (%), type: slider, min: 0, max: 100, step: 10, value: 0 }
  - id: ladunek
    label: Pokaż ładunek
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystko }
      - { value: tlen, label: tlen (erytrocyty) }
      - { value: co2, label: CO₂ (jony HCO₃⁻) }
      - { value: glukoza, label: glukoza }
      - { value: limfa, label: tłuszcze w limfie }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Ładowanie tlenu w naczyniach włosowatych płuc
    text: 'Krew trafia do płuc z prawej połowy serca. Erytrocyty wiążą tlen z pęcherzyków płucnych, zmieniając barwę na jasnoczerwoną, a jony wodorowęglanowe przekształcają się z powrotem w wydychany $\text{CO}_2$.'
    focus: pluca
    state: { wysilek: 0, ladunek: tlen, odtwarzaj: true }
  - title: Oddawanie tlenu w pracujących mięśniach
    text: 'Podczas intensywnego wysiłku mięśnie pobierają z każdego litra krwi znacznie większą część tlenu niż w spoczynku. Jednocześnie rośnie tętno, częstość oddechów i pojemność minutowa serca.'
    focus: miesnie
    state: { wysilek: 90, ladunek: tlen, odtwarzaj: true }
  - title: Transport CO₂ w postaci jonów wodorowęglanowych
    text: 'Zdecydowana większość $\text{CO}_2$ powstałego w tkankach wraca do płuc rozpuszczona w osoczu jako jony $\text{HCO}_3^-$ (fioletowe kropki).'
    focus: obieg-ustrojowy
    state: { wysilek: 60, ladunek: co2, odtwarzaj: true }
parts:
  - id: pluca
    name: Płuca (wymiana zewnętrzna)
    text: 'Miejsce dyfuzji $\text{O}_2$ do krwi i usuwania $\text{CO}_2$ z krwi do pęcherzyków płucnych.'
  - id: prawa-polowa
    name: Prawa połowa serca
    text: 'Tłoczy krew odtlenowaną do obiegu płucnego.'
  - id: lewa-polowa
    name: Lewa połowa serca
    text: 'Tłoczy krew utlenowaną do całego ciała w obiegu ustrojowym.'
  - id: obieg-plucny
    name: Obieg płucny
    text: 'Krótka pętla łącząca serce z siecią naczyń włosowatych płuc.'
  - id: obieg-ustrojowy
    name: Obieg ustrojowy
    text: 'Dostarcza tlen i składniki odżywcze tkankom oraz odbiera $\text{CO}_2$.'
  - id: miesnie
    name: Mięśnie szkieletowe
    text: 'Tkanka o największym wahaniu zużycia tlenu między spoczynkiem a wysiłkiem.'
  - id: jelito
    name: Jelito cienkie
    text: 'Źródło wchłanianej glukozy (do krwi) i lipidów (do limfy).'
  - id: limfa
    name: Naczynia limfatyczne
    text: 'Odprowadzają płyn tkankowy i tłuszcze z jelit do dużych żył przy sercu.'
  - id: wezel
    name: Węzeł chłonny
    text: 'Biologiczny filtr limfy kontrolujący obecność obcych antygenów.'
  - id: odczyty
    name: Odczyty fizjologiczne
    text: 'Pokazują, jak wysiłek zwiększa tętno, częstość oddechów i przepływ krwi.'
```

## Barwniki oddechowe, krzywa dysocjacji hemoglobiny i efekt Bohra

Prawie cały tlen we krwi człowieka (ok. $98{,}5\%$) transportuje **hemoglobina (Hb)** zamknięta w erytrocytach (jedynie ok. $1{,}5\%$ rozpuszcza się fizycznie w osoczu). Jedna cząsteczka hemoglobiny zawiera cztery łańcuchy białkowe (globiny) i cztery grupy hemowe z **jonami żelaza $\text{Fe}^{2+}$**. Każdy jon żelaza odwracalnie przyłącza jedną cząsteczkę $\text{O}_2$, tworząc **oksyhemoglobinę ($\text{HbO}_2$)**; żelazo pozostaje przy tym w formie $\text{Fe}^{2+}$, więc proces ten nie jest trwałym utlenieniem (rdzewieniem) żelaza do $\text{Fe}^{3+}$:

$$
\text{Hb} + 4\text{O}_2 \rightleftharpoons \text{Hb}(\text{O}_2)_4
$$

Zdolność barwnika do wiązania i utrzymywania tlenu określa **powinowactwo do tlenu**. Im wyższe powinowactwo, tym łatwiej barwnik pobiera tlen przy niskim ciśnieniu parcjalnym, ale tym trudniej go potem oddaje. U zwierząt występują także inne barwniki oddechowe:

- **Mioglobina:** pojedynczy łańcuch z jednym hemem w komórkach mięśni szkieletowych i serca. Ma znacznie **wyższe powinowactwo do tlenu** niż hemoglobina, więc odbiera od niej $\text{O}_2$ i tworzy lokalny magazyn tlenu na chwile nagłego wysiłku.
- **Hemocyjanina:** barwnik rozpuszczony w hemolimfie wielu mięczaków (np. ośmiornic) i skorupiaków. Zamiast żelaza zawiera **miedź ($\text{Cu}$)**, dlatego po utlenowaniu przybiera kolor niebieski.

```scene
model: biologia/oddawanie-tlenu
title: 'Ile tlenu zostaje dla tkanek?'
caption: 'Jedna kropka to jedno miejsce wiązania tlenu. Kolor różowy oznacza oddany tlen, pusty obrys to miejsce wolne już w płucach. Liczby są przybliżone.'
experiment: 'Ustaw 40 mmHg. Włącz niższe pH i sprawdź, ile przybyło różowych kropek. W widoku z wykresem porównaj wysokość obu krzywych przy tym ciśnieniu.'
height: 494
start: steps
controls:
  - { id: cisnienie, type: slider, label: Ciśnienie tlenu, min: 0, max: 100, step: 1, unit: mmHg, value: 100 }
  - { id: wykres, type: toggle, label: Pokaż wykres, value: false }
  - { id: zakwaszenie, type: toggle, label: Niższe pH, value: false }
steps:
  - title: 'Punkt wyjścia w płucach'
    text: 'Przy ciśnieniu tlenu 100 mmHg zajętych jest około 97 miejsc na 100. To nasz punkt odniesienia. Każde zajęte miejsce wiąże jedną cząsteczkę tlenu.'
    state: { cisnienie: 100, zakwaszenie: false, wykres: false }
  - title: 'Tlen przechodzi do tkanek'
    text: 'Przy 40 mmHg zostaje około 75 zajętych miejsc. Ile tlenu oddała hemoglobina? Odejmij 75 od początkowych 97. Różowe kropki pokazują tę różnicę.'
    state: { cisnienie: 40, zakwaszenie: false, wykres: false }
  - title: 'Gdzie krzywa jest najbardziej stroma?'
    text: 'Przy 40 mmHg i zwykłym pH punkt na wykresie odpowiada 75 zajętym miejscom na 100. Przesuń suwak ze 100 do 80, a potem z 40 do 20 mmHg. W obu próbach ciśnienie spada o tyle samo. Na stromym odcinku hemoglobina oddaje znacznie więcej tlenu.'
    state: { cisnienie: 40, zakwaszenie: false, wykres: true }
  - title: 'To samo ciśnienie, inny wynik'
    text: 'Przy niższym pH żółta krzywa leży na prawo od przerywanej. Przy tych samych 40 mmHg zostaje zajętych 65 miejsc zamiast 75. Hemoglobina oddała więc o 10 cząsteczek tlenu więcej. To przykład efektu Bohra.'
    state: { cisnienie: 40, zakwaszenie: true, wykres: true }
```

**Krzywa dysocjacji oksyhemoglobiny** to wykres pokazujący, jaki procent hemoglobiny jest wysycony tlenem przy różnych wartościach ciśnienia parcjalnego $p\text{O}_2$; nie przedstawia ona zmian stężenia tlenu w czasie. Ma charakterystyczny kształt litery **S (krzywa sigmoidalna)** dzięki **wiązaniu kooperatywnemu** – przyłączenie pierwszej cząsteczki $\text{O}_2$ zmienia kształt białka i ułatwia związanie trzech kolejnych cząsteczek.

- W górnej, płaskiej części krzywej ($p\text{O}_2 \approx 80\text{–}100\text{ mmHg}$, czyli w płucach) wysycenie hemoglobiny wynosi aż $95\text{–}98\%$. Nawet niewielki spadek ciśnienia tlenu w górach nie powoduje więc gwałtownego spadku wysycenia krwi tętniczej.
- W stromej części środkowej ($p\text{O}_2 \approx 20\text{–}40\text{ mmHg}$, czyli w tkankach) nawet niewielki spadek $p\text{O}_2$ powoduje bardzo szybkie uwalnianie dużych ilości tlenu do komórek.

W pracującym mięśniu rośnie ciśnienie parcjalne $\text{CO}_2$, a pH krwi spada. Pod wpływem tych zmian hemoglobina słabiej wiąże tlen. To **efekt Bohra**. Na wykresie widzisz **przesunięcie krzywej dysocjacji w prawo**. Podobnie działa wzrost temperatury mięśnia. Dzięki temu do aktywnych tkanek trafia więcej tlenu.

```callout
kind: definicja
title: 'Efekt Bohra i hemoglobina płodowa – kierunek przesunięcia krzywej'
text: '**Przesunięcie krzywej w prawo** powodują spadek pH i wzrost $p\text{CO}_2$ (efekt Bohra), a także podwyższenie temperatury. Przy tym samym ciśnieniu tlenu hemoglobina **łatwiej oddaje $\text{O}_2$** tkankom. **Na lewo** od krzywej hemoglobiny dorosłych leżą krzywe **hemoglobiny płodowej (HbF)** i mioglobiny. Wyższe powinowactwo HbF do tlenu umożliwia płodowi odbieranie $\text{O}_2$ od hemoglobiny matki przez łożysko.'
```

## Jak krew transportuje dwutlenek węgla?

Dwutlenek węgla przemieszcza się z tkanek do płuc na trzy sposoby:

1. **Jako jony wodorowęglanowe ($\text{HCO}_3^-$) w osoczu – ok. $70\%$:** to zdecydowanie najważniejsza forma transportu. Wewnątrz erytrocytów działa **anhydraza węglanowa** – bardzo szybki enzym łączący $\text{CO}_2$ z wodą w kwas węglowy. Kwas dysocjuje na $\text{H}^+$ i $\text{HCO}_3^-$, po czym jony $\text{HCO}_3^-$ przechodzą do osocza (w zamian za napływające jony $\text{Cl}^-$), a jony $\text{H}^+$ wiąże hemoglobina.
2. **W połączeniu z grupami aminowymi hemoglobiny jako karbaminohemoglobina ($\text{HbCO}_2$) – ok. $20\text{–}23\%$:** w tej fizjologicznej, odwracalnej formie $\text{CO}_2$ wiąże się z częścią białkową (globiną), a nie z żelazem w hemie, więc nie konkuruje z tlenem.
3. **Rozpuszczony fizycznie w osoczu – ok. $7\text{–}10\%$.**

```derivation
title: 'Równowaga węglanowa we krwi w tkankach i w płucach'
intro: 'Zapisz reakcje powstawania i rozpadu jonów wodorowęglanowych katalizowane przez anhydrazę węglanową i wskaż kierunek przesunięcia równowagi w tkankach oraz w pęcherzykach płucnych.'
idea: 'Reakcja jest w pełni odwracalna, więc jej wypadkowy kierunek zależy od lokalnego stężenia dwutlenku węgla (nadmiar $\text{CO}_2$ w tkankach napędza tworzenie $\text{HCO}_3^-$, a usuwanie $\text{CO}_2$ w płucach odwraca przemianę).'
steps:
  - eq: '\text{CO}_2 + \text{H}_2\text{O} \xrightleftharpoons{\text{anhydraza węglanowa}} \text{H}_2\text{CO}_3'
    op: 'Wiązanie $\text{CO}_2$ z wodą w erytrocytach tkanek'
    why: 'W tkankach wysokie $p\text{CO}_2$ przesuwa reakcję w prawo, a anhydraza węglanowa przyspiesza ją miliony razy.'
  - eq: '\text{H}_2\text{CO}_3 \rightleftharpoons \text{H}^+ + \text{HCO}_3^-'
    op: 'Dysocjacja kwasu węglowego i wywołanie efektu Bohra'
    why: 'Powstałe jony $\text{H}^+$ lekko obniżają pH (wzmacniając oddawanie $\text{O}_2$ przez hemoglobinę), a jony $\text{HCO}_3^-$ płyną z osoczem do płuc.'
  - eq: '\text{H}^+ + \text{HCO}_3^- \longrightarrow \text{H}_2\text{CO}_3 \longrightarrow \text{H}_2\text{O} + \text{CO}_2\uparrow'
    op: 'Odwrócenie reakcji w naczyniach włosowatych płuc'
    why: 'W płucach $p\text{CO}_2$ w pęcherzykach jest niskie, więc gaz ucieka na zewnątrz z wydechem, a cała równowaga przesuwa się w lewo.'
final: '\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 \rightleftharpoons \text{H}^+ + \text{HCO}_3^-'
result: 'Ta sama odwracalna równowaga chemiczna pełni jednocześnie trzy funkcje: transportuje większość $\text{CO}_2$, uruchamia efekt Bohra w tkankach i stanowi główny układ buforowy stabilizujący pH krwi ($7{,}35\text{–}7{,}45$).'
```

## Czynniki zewnętrzne uszkadzające układ oddechowy i badania diagnostyczne

Delikatna, ogromna powierzchnia płuc ma stały kontakt z powietrzem zewnętrznym, dlatego jest wyjątkowo wrażliwa na zanieczyszczenia i toksyny:

- **Tlenek węgla ($\text{CO}$, czad):** bezbarwny, bezwonny gaz powstający przy niepełnym spalaniu paliw (np. w niesprawnych piecach). Wiąże się z żelazem w hemie **około $200\text{–}250$ razy silniej niż tlen**, tworząc niezwykle trwałą **karboksyhemoglobinę ($\text{HbCO}$)**. Blokuje ona transport tlenu i utrudnia jego oddawanie tkankom, prowadząc do szybkiego niedotlenienia mózgu i śmierci.
- **Dym tytoniowy:** zawiera tysiące związków chemicznych, w tym tlenek węgla, substancje smoliste (silnie rakotwórcze – główna przyczyna raka płuca) oraz nikotynę. Paraliżuje rzęski nabłonka migawkowego, niszczy ściany pęcherzyków płucnych (rozedma) i prowadzi do przewlekłej obturacyjnej choroby płuc (POChP).
- **Pyłowe zanieczyszczenia powietrza i smog:** drobne cząstki **$\text{PM}_{10}$** docierają do oskrzeli, a jeszcze mniejsze **$\text{PM}_{2{,}5}$** przenikają aż do pęcherzyków płucnych i krwiobiegu. Wywołują przewlekły stan zapalny, nasilają ataki astmy oraz zwiększają ryzyko chorób krążenia i nowotworów.

```callout
kind: uwaga
title: 'Nie myl karbaminohemoglobiny z karboksyhemoglobiną!'
text: '**Karbaminohemoglobina ($\text{HbCO}_2$)** to fizjologiczne, w pełni odwracalne połączenie hemoglobiny z **dwutlenkiem węgla ($\text{CO}_2$)** wiązanym przez łańcuch białkowy. **Karboksyhemoglobina ($\text{HbCO}$)** to toksyczne, bardzo trwałe połączenie żelaza w hemie z **tlenkiem węgla ($\text{CO}$, czadem)** blokujące transport tlenu.'
```

We wczesnym wykrywaniu chorób płuc i dróg oddechowych kluczowe znaczenie mają trzy badania diagnostyczne:

1. **Spirometria:** bezbolesny pomiar objętości i przepływu powietrza podczas maksymalnego wdechu i szybkiego wydechu. Pozwala określić m.in. **pojemność życiową płuc (VC)** i wykryć zwężenie oskrzeli w astmie oraz POChP.
2. **RTG klatki piersiowej:** prześwietlenie promieniami rentgenowskimi uwidaczniające stany zapalne płuc, gruźlicę, płyn w jamie opłucnej oraz zmiany nowotworowe.
3. **Bronchoskopia:** badanie endoskopowe polegające na wprowadzeniu giętkiego przewodu z kamerą do tchawicy i oskrzeli. Umożliwia bezpośrednie obejrzenie błony śluzowej, usunięcie ciała obcego oraz pobranie wycinka tkanki do badania histopatologicznego.

```reveal
title: 'Zadanie maturalne: Jak tlenek węgla zmienia obraz badania krwi i nasycenie tkanek tlenem?'
prompt: 'Podczas pożaru osoba nawdychała się dymu zawierającego tlenek węgla ($\text{CO}$). Wyjaśnij, dlaczego nawet przy prawidłowym stężeniu tlenu w powietrzu pęcherzykowym jej tkanki ulegają ciężkiemu niedotlenieniu.'
hint: 'Porównaj powinowactwo $\text{CO}$ i $\text{O}_2$ do jonu żelaza $\text{Fe}^{2+}$ w hemie oraz trwałość powstającego kompleksu.'
answer: 'Tlenek węgla konkuruje z tlenem o to samo miejsce wiązania – jon $\text{Fe}^{2+}$ w grupach hemowych hemoglobiny – ale wiąże się z nim około $200\text{–}250$ razy silniej. Powstająca **karboksyhemoglobina ($\text{HbCO}$)** jest niezwykle trwała, przez co wyłącza znaczną część hemoglobiny z transportu $\text{O}_2$ i dodatkowo utrudnia oddawanie tlenu przez pozostałe podjednostki białka w tkankach.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jak zmienia się położenie krzywej dysocjacji oksyhemoglobiny w intensywnie pracującym mięśniu, w którym rośnie $p\text{CO}_2$, spada pH i wzrasta temperatura?'
    options:
      - text: 'Krzywa przesuwa się w prawo (efekt Bohra), co obniża powinowactwo hemoglobiny do tlenu i ułatwia jego oddawanie komórkom mięśnia.'
        correct: true
      - text: 'Krzywa przesuwa się w lewo, dzięki czemu hemoglobina silniej zatrzymuje tlen i nie oddaje go mięśniom.'
        feedback: 'Przesunięcie w lewo (wyższe powinowactwo do tlenu) zachodzi przy wzroście pH i niższej temperaturze lub w hemoglobinie płodowej.'
      - text: 'Krzywa nie zmienia położenia, ponieważ temperatura i pH nie wpływają na strukturę przestrzenną białek.'
        feedback: 'Zmiany pH i temperatury modyfikują konformację hemoglobiny, bezpośrednio zmieniając jej powinowactwo do tlenu.'
    explanation: 'Efekt Bohra polega na obniżeniu powinowactwa hemoglobiny do tlenu (przesunięcie krzywej w prawo) pod wpływem spadku pH i wzrostu $p\text{CO}_2$, co kieruje najwięcej tlenu dokładnie do najbardziej aktywnych tkanek.'
  - question: 'W jakiej postaci transportowana jest największa część (ok. $70\%$) dwutlenku węgla z tkanek do płuc człowieka?'
    options:
      - text: 'Jako gaz fizycznie rozpuszczony w osoczu krwi.'
        feedback: 'Rozpuszczony fizycznie w osoczu $\text{CO}_2$ stanowi jedynie około $7\text{–}10\%$ całej puli.'
      - text: 'Jako jony wodorowęglanowe ($\text{HCO}_3^-$) rozpuszczone w osoczu po wcześniejszej reakcji w erytrocytach z udziałem anhydrazy węglanowej.'
        correct: true
      - text: 'Jako karboksyhemoglobina połączona z jonami żelaza w grupach hemowych.'
        feedback: 'Karboksyhemoglobina to toksyczne połączenie z czadem ($\text{CO}$); $\text{CO}_2$ łączy się z częścią białkową jako karbaminohemoglobina i stanowi to ok. $20\text{–}23\%$ transportu.'
    explanation: 'Anhydraza węglanowa w erytrocytach przekształca $\text{CO}_2$ i wodę w $\text{H}_2\text{CO}_3$, który dysocjuje na $\text{H}^+$ i $\text{HCO}_3^-$ – jony wodorowęglanowe przechodzą do osocza i przenoszą ok. 70% dwutlenku węgla.'
  - question: 'Dlaczego hemoglobina płodowa (HbF) ma krzywą dysocjacji przesuniętą w lewo względem hemoglobiny dorosłego (HbA)?'
    options:
      - text: 'Ponieważ wyższe powinowactwo HbF do tlenu pozwala krwi płodu skutecznie odbierać tlen od krwi matki przez barierę łożyskową.'
        correct: true
      - text: 'Ponieważ płód w macicy oddycha powietrzem atmosferycznym za pomocą własnych płuc.'
        feedback: 'Płuca płodu nie są jeszcze wentylowane powietrzem – cała wymiana gazowa zachodzi przez łożysko.'
      - text: 'Ponieważ HbF nie zawiera atomów żelaza, lecz miedź jak hemocyjanina.'
        feedback: 'Hemoglobina płodowa również zawiera grupy hemowe z jonami $\text{Fe}^{2+}$; różni się jedynie budową dwóch z czterech łańcuchów białkowych (łańcuchy $\gamma$ zamiast $\beta$).'
    explanation: 'Przy tym samym ciśnieniu parcjalnym tlenu w naczyniach łożyska hemoglobina płodowa wiąże tlen silniej niż hemoglobina matki, co wymusza jego przechodzenie do krwiobiegu płodu.'
  - question: 'Które badanie diagnostyczne pozwala najdokładniej ocenić pojemność życiową płuc oraz tempo przepływu powietrza przez oskrzela w diagnostyce astmy i POChP?'
    options:
      - text: 'Spirometria.'
        correct: true
      - text: 'Kolonoskopia.'
        feedback: 'Kolonoskopia jest badaniem endoskopowym jelita grubego, a nie układu oddechowego.'
      - text: 'USG jamy brzusznej.'
        feedback: 'USG jamy brzusznej służy do obrazowania m.in. wątroby, trzustki i nerek, nie mierzy przepływu powietrza w płucach.'
    explanation: 'Spirometria mierzy objętości i pojemności płuc (w tym pojemność życiową VC) oraz natężony wydech, ujawniając zwężenie dróg oddechowych.'
```

## Podsumowanie

- Wymiana gazowa w płucach (zewnętrzna) i w tkankach (wewnętrzna) zachodzi wyłącznie na drodze **dyfuzji prostej** zgodnie z różnicą **ciśnień parcjalnych** $\text{O}_2$ i $\text{CO}_2$.
- **Hemoglobina** w erytrocytach wiąże odwracalnie tlen za pomocą jonów $\text{Fe}^{2+}$ w hemie; jej sigmoidalna **krzywa dysocjacji** zapewnia niemal pełne wysycenie w płucach i szybkie oddawanie tlenu w tkankach.
- **Efekt Bohra** (spadek pH i wzrost $p\text{CO}_2$) ułatwia oddawanie tlenu w aktywnych tkankach. Krzywa dysocjacji przesuwa się w prawo. Wzrost temperatury przesuwa ją w tę samą stronę. **Mioglobina** i **hemoglobina płodowa (HbF)** mają większe powinowactwo do tlenu niż hemoglobina dorosłych.
- **Dwutlenek węgla** jest transportowany głównie jako **jony $\text{HCO}_3^-$** w osoczu (ok. $70\%$, dzięki anhydrazie węglanowej), ponadto jako **karbaminohemoglobina** (ok. $20\text{–}23\%$) i rozpuszczony fizycznie w osoczu (ok. $7\text{–}10\%$).
- Układ oddechowy uszkadzają **tlenek węgla** (tworzący toksyczną **karboksyhemoglobinę**), **dym tytoniowy** oraz pyły **$\text{PM}_{2{,}5}$ i $\text{PM}_{10}$** ze smogu; kluczową rolę w diagnostyce chorób płuc pełnią **spirometria, RTG klatki piersiowej i bronchoskopia**.
