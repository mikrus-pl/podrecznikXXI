---
title: "Laboratorium: otrzymujemy i porównujemy H₂, O₂ i CO₂"
requirements: ["IV.2", "VII.9", "VII.11"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz i bezpiecznie przeprowadzisz doświadczenia otrzymywania wodoru (H₂), tlenu (O₂) oraz dwutlenku węgla (CO₂) i zapiszesz ich równania reakcji,'
  - 'dobierzesz właściwy sposób zbierania każdego gazu na podstawie porównania jego gęstości z gęstością powietrza,'
  - 'porównasz palność oraz zachowanie wobec płonącego i żarzącego się łuczywka (a dla CO₂ także wody wapiennej), aby bezbłędnie zidentyfikować nieznaną próbkę gazu.'
keywords: [wodór, tlen, dwutlenek węgla, katalizator, gęstość względem powietrza, palność, woda wapienna, doświadczenie laboratoryjne, BHP]
---

## Wyzwanie detektywistyczne: trzy identyczne probówki

Wyobraź sobie, że na stole laboratoryjnym stoją trzy zakorkowane, przezroczyste probówki. W jednej znajduje się **wodór ($\text{H}_2$)**, w drugiej **tlen ($\text{O}_2$)**, a w trzeciej **dwutlenek węgla ($\text{CO}_2$)**. Wszystkie trzy gazy są bezbarwne i bezwonne – gołym okiem wyglądają jak zwykłe powietrze.

Rozróżnianie bezbarwnych gazów ma ogromne znaczenie w przemyśle, ratownictwie, medycynie i pracowni chemicznej – decyduje o bezpieczeństwie przy pracy z gazami palnymi, o działaniu gaśnic oraz tlenoterapii. Na tej lekcji otrzymasz te trzy gazy, zbierzesz je we właściwy sposób i rozpoznasz każdy z nich za pomocą drewnianego łuczywka oraz **wody wapiennej** (klarownego wodnego roztworu wodorotlenku wapnia $\text{Ca(OH)}_2$).

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Ta lekcja łączy budowę gazowych cząsteczek z bezpieczną pracą laboratoryjną. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Skład powietrza'
    text: 'Powietrze to mieszanina ok. $78\%$ azotu ($\text{N}_2$), ok. $21\%$ tlenu ($\text{O}_2$) oraz małych ilości argonu i dwutlenku węgla ($\text{CO}_2$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o składzie powietrza'
  - label: 'Wiązania w H₂, O₂ i CO₂'
    text: 'Wodór, tlen i dwutlenek węgla tworzą cząsteczki kowalencyjne – ich atomy łączą się wspólnymi parami elektronów.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniach kowalencyjnych'
  - label: 'Bezpieczeństwo w pracowni (SP)'
    text: 'Praca z kwasami, utleniaczami i gazami palnymi wymaga okularów ochronnych, rękawic oraz przestrzegania piktogramów zagrożeń.'
    link: /lekcja/pp2026-sp-7-chemia/bezpieczenstwo-i-piktogramy
    linkLabel: 'Wróć do zasad BHP i piktogramów'
```

## Zanim sięgniesz po szkło: zasady BHP i fizyka zbierania gazów

```callout
kind: uwaga
title: Obowiązkowe zasady BHP w pracowni
text: |
  Podczas otrzymywania gazów **zawsze** noś okulary ochronne i rękawice laboratoryjne (kwas solny $\text{HCl}$ jest żrący, a stężony roztwór $\text{H}_2\text{O}_2$ podrażnia skórę i oczy).
  - **Ostrożnie z wodorem!** Mieszanina wodoru z powietrzem (tzw. **mieszanina piorunująca**) jest wybuchowa. Płonące łuczywko zbliżaj wyłącznie do **niewielkiej probówki** z zebranym gazem, z dala od naczynia, w którym zachodzi reakcja cynku z kwasem.
  - Pracuj na czystym stanowisku pod nadzorem osoby prowadzącej zajęcia, a użyte łuczywko gaś w zlewce z wodą.
```

Jak ustawić probówkę, kiedy chcesz napełnić ją gazem? Jeśli gaz jest lżejszy od powietrza, po otwarciu probówki wylotem do góry ucieknie pod sufit. Jeśli jest cięższy, „wyleje się” w dół z probówki trzymanej dnem do góry.

Aby przewidzieć, w którą stronę popłynie gaz, porównujemy jego **masę cząsteczkową** ze średnią masą cząsteczek powietrza. **Masa cząsteczkowa** to suma mas atomów tworzących jedną cząsteczkę, wyrażona w mikroskopowej jednostce masy zwanej **unitem ($\text{u}$)**. W tej samej temperaturze i pod tym samym ciśnieniem im większa masa cząsteczkowa gazu, tym większa jego gęstość.

Średnia umowna „masa cząsteczkowa” powietrza (mieszaniny ok. $78\%$ $\text{N}_2$ o masie $28\ \text{u}$ i ok. $21\%$ $\text{O}_2$ o masie $32\ \text{u}$) wynosi:

$$
M_{\text{pow}} \approx 29\ \text{u}
$$

Sprawdź teraz w obliczeniach i w interaktywnym modelu, jak masa cząsteczkowa rozstrzyga o ustawieniu probówki dla $\text{H}_2$, $\text{O}_2$ i $\text{CO}_2$.

```derivation
title: 'Masy cząsteczkowe H₂, O₂ i CO₂ a powietrze'
intro: 'Dane: $m_{\text{H}} = 1\ \text{u}$, $m_{\text{C}} = 12\ \text{u}$, $m_{\text{O}} = 16\ \text{u}$, średnia masa cząsteczkowa powietrza $M_{\text{pow}} \approx 29\ \text{u}$. Szukane: masy cząsteczkowe $\text{H}_2$, $\text{O}_2$ i $\text{CO}_2$ oraz sposób zbierania każdego gazu.'
idea: 'Masa cząsteczki to suma mas jej atomów – indeks mówi, ile atomów danego pierwiastka jest w cząsteczce. W tej samej temperaturze i pod tym samym ciśnieniem gęstość gazu rośnie razem z jego masą cząsteczkową, więc porównanie z $29\ \text{u}$ mówi, czy gaz w probówce uniesie się nad powietrze, czy opadnie pod nie.'
parts:
  - label: 'a) wodór $\text{H}_2$'
    task: 'M_{\text{H}_2} = 2 \cdot m_{\text{H}}'
    steps:
      - eq: 'M_{\text{H}_2} = 2 \cdot 1\ \text{u} = 2\ \text{u}'
        op: 'Sprawdzamy, ile razy wodór jest lżejszy od powietrza'
        why: 'Gęstość gazu rośnie razem z masą cząsteczek, więc iloraz mas mówi wprost, ile razy gaz jest lżejszy albo cięższy od powietrza.'
      - eq: '\frac{29\ \text{u}}{2\ \text{u}} = 14{,}5'
        op: 'Wodór jest ok. $14{,}5$ razy lżejszy – probówka dnem do góry'
        why: 'Bardzo lekki gaz unosi się nad powietrzem: zbiera się pod dnem odwróconej probówki i wypycha powietrze w dół. Można go też zbierać nad wodą, bo praktycznie się w niej nie rozpuszcza.'
    final: '\text{H}_2\text{: probówka dnem do góry (lub nad wodą)}'
  - label: 'b) tlen $\text{O}_2$'
    task: 'M_{\text{O}_2} = 2 \cdot m_{\text{O}}'
    steps:
      - eq: 'M_{\text{O}_2} = 2 \cdot 16\ \text{u} = 32\ \text{u}'
        op: 'Sprawdzamy, ile razy tlen jest cięższy od powietrza'
      - eq: '\frac{32\ \text{u}}{29\ \text{u}} \approx 1{,}1'
        op: 'Tlen jest tylko trochę cięższy – najlepiej wypieranie wody'
        why: 'Tlen opada w probówce ustawionej dnem do dołu, ale różnica gęstości jest mała i łatwo miesza się z powietrzem. Pewniej jest zbierać go metodą wypierania wody, bo słabo się w niej rozpuszcza.'
    final: '\text{O}_2\text{: probówka dnem do dołu lub wypieranie wody}'
  - label: 'c) dwutlenek węgla $\text{CO}_2$'
    task: 'M_{\text{CO}_2} = m_{\text{C}} + 2 \cdot m_{\text{O}}'
    steps:
      - eq: 'M_{\text{CO}_2} = 12\ \text{u} + 2 \cdot 16\ \text{u} = 44\ \text{u}'
        op: 'Sprawdzamy, ile razy $\text{CO}_2$ jest cięższy od powietrza'
      - eq: '\frac{44\ \text{u}}{29\ \text{u}} \approx 1{,}5'
        op: '$\text{CO}_2$ jest wyraźnie cięższy – probówka dnem do dołu'
        why: 'Ciężki gaz opada na dno naczynia jak niewidzialna ciecz i wypycha powietrze ku górze. Nad wodą go nie zbieramy, bo $\text{CO}_2$ dość dobrze się w niej rozpuszcza.'
    final: '\text{CO}_2\text{: probówka dnem do dołu}'
result: 'Im mniejsza masa cząsteczkowa w porównaniu z $29\ \text{u}$, tym wyżej gaz się układa: wodór ($2\ \text{u}$) zbieramy **dnem do góry** (lub nad wodą), tlen ($32\ \text{u}$) **dnem do dołu** albo metodą **wypierania wody**, a dwutlenek węgla ($44\ \text{u}$) **dnem do dołu**.'
```

```scene
model: chemia/gazy-powietrza-lab
title: 'Gdzie zostaje gaz? Zbieranie H₂, O₂ i CO₂'
caption: 'Model doświadczenia wykonywanego w pracowni pod nadzorem osoby prowadzącej (okulary, rękawice). W probówce każda kulka-para to jedna cząsteczka: niebieskie N₂ i czerwone O₂ to powietrze. Liczba drobin, ich wielkość i tempo są umowne.'
height: 470
params: { etap: zbieranie }
controls:
  - id: gaz
    label: Gaz
    type: choice
    value: H2
    options: [{ value: H2, label: 'wodór H₂' }, { value: O2, label: 'tlen O₂' }, { value: CO2, label: 'dwutlenek węgla CO₂' }]
  - id: zbieranie
    label: Sposób zbierania
    type: choice
    value: dnem-do-gory
    options: [{ value: dnem-do-gory, label: dnem do góry }, { value: dnem-do-dolu, label: dnem do dołu }, { value: nad-woda, label: nad wodą }]
steps:
  - title: Wodór z cynku i kwasu
    text: 'W probówce reakcyjnej leżą granulki cynku. Kliknij w scenie **Zbieraj gaz**: lejkiem wpływa kwas solny, pojawiają się pęcherzyki, a rurką płyną cząsteczki $\text{H}_2$ do drugiej probówki, odwróconej **dnem do góry**. Na początku jest w niej zwykłe powietrze.'
    state: { gaz: H2, zbieranie: dnem-do-gory, gotowe: false }
  - title: Lekki gaz zbiera się pod dnem
    text: 'Wodór ($2\ \text{u}$) jest dużo lżejszy od powietrza ($29\ \text{u}$). Zbiera się pod dnem odwróconej probówki i wypycha powietrze w dół, aż wypełni ją całą.'
    state: { gaz: H2, zbieranie: dnem-do-gory, gotowe: true }
    focus: probowka
  - title: Dwutlenek węgla – odwrotnie
    text: 'Teraz marmur i kwas solny. Kliknij **Zbieraj gaz**: $\text{CO}_2$ ($44\ \text{u}$) jest cięższy od powietrza, więc opada na dno probówki ustawionej **dnem do dołu** i wypycha powietrze górą.'
    state: { gaz: CO2, zbieranie: dnem-do-dolu, gotowe: false }
  - title: A gdyby odwrócić probówkę?
    text: 'Ta sama reakcja, ale probówka dnem do góry. Kliknij **Zbieraj gaz** i patrz na wylot: ciężki $\text{CO}_2$ „wylewa się” w dół, a w probówce zostaje powietrze.'
    state: { gaz: CO2, zbieranie: dnem-do-gory, gotowe: false }
  - title: Tlen – najlepiej nad wodą
    text: 'Tlen ($32\ \text{u}$) jest tylko ok. $1{,}1$ raza cięższy od powietrza – zbierany dnem do dołu zostawia w probówce trochę powietrza. Kliknij **Zbieraj gaz**: nad wodą tlen wypiera wodę z odwróconej probówki i dostajesz czysty gaz.'
    state: { gaz: O2, zbieranie: nad-woda, gotowe: false }
  - title: Twoja kolej
    text: 'Wybierz pod sceną gaz i sposób zbierania. Sprawdź wszystkie trzy gazy nad wodą: który z nich częściowo się w niej rozpuszcza?'
    state: { gaz: H2, zbieranie: nad-woda, gotowe: false }
parts:
  - id: naczynie
    name: Probówka reakcyjna
    text: 'Tu powstaje gaz. Na dnie ciało stałe (cynk, czarny $\text{MnO}_2$ albo marmur), a lejkiem wpływa ciecz (kwas solny albo woda utleniona). Korek z rurką kieruje gaz do drugiej probówki.'
  - id: rurka
    name: Rurka odprowadzająca
    text: 'Szklana rurka prowadzi gaz z naczynia reakcyjnego do probówki, w której go zbieramy. Kulki w rurce to cząsteczki płynącego gazu.'
  - id: probowka
    name: Probówka do zbierania
    text: 'Gaz zbiera się od zamkniętego dna. Lżejszy od powietrza – w probówce dnem do góry, cięższy – dnem do dołu. Źle ustawiona probówka „gubi” gaz, a zostaje w niej powietrze.'
  - id: masa
    name: Masa cząsteczkowa a powietrze
    text: 'W tych samych warunkach gęstość gazu rośnie z masą cząsteczkową. Porównujemy ją ze średnią masą powietrza: $M_{\text{pow}} \approx 29\ \text{u}$.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Równanie otrzymywania wybranego gazu. Strzałka w górę ($\uparrow$) oznacza, że produkt uchodzi jako gaz.'
  - id: bhp
    name: Bezpieczeństwo
    text: 'Okulary i rękawice obowiązkowo. Kwas solny jest żrący, roztwór $\text{H}_2\text{O}_2$ podrażnia skórę i oczy, a wodór z powietrzem tworzy mieszaninę wybuchową – płomień tylko przy małej probówce, z dala od naczynia reakcyjnego.'
```

```text
   Zbieranie H2                Zbieranie O2 / CO2
  (lzejszy od pow.)           (ciezsze od powietrza)

     +-------+                      |     |
     |  H2   |  <- dno u gory       |     |  <- wylot u gory
     |  ^ ^  |                      | v v |
     |  | |  |                      | CO2 |
     +  | |  +                      +-----+
        | |
     rurka z gazem
```

## Stanowisko 1: Otrzymywanie i identyfikacja wodoru (H₂)

**Sprzęt i odczynniki:** statyw z probówką reakcyjną, korek z rurką odprowadzającą (lub druga probówka nałożona wylotem do dołu), 2–3 granulki cynku ($\text{Zn}$), rozcieńczony kwas solny ($\text{HCl}$, np. $10\%$), zapałki i drewniane łuczywko.

```steps
title: Przebieg doświadczenia 1 – wodór (H₂)
steps:
  - icon: 🧪
    title: Uruchomienie reakcji
    text: 'Do probówki wrzuć kilka granulek cynku ($\text{Zn}$) i wlej ok. 3–4 cm³ rozcieńczonego kwasu solnego ($\text{HCl}$). Natychmiast rozpocznie się burzliwe wydzielanie pęcherzyków bezbarwnego gazu.'
  - icon: ⬆️
    title: Zbieranie gazu dnem do góry
    text: 'Nałóż drugą, suchą probówkę **dnem do góry** na wylot rurki odprowadzającej (lub bezpośrednio na wylot probówki reakcyjnej) na ok. 20–30 s. Lżejszy wodór wypchnie powietrze w dół.'
  - icon: 🔥
    title: Próba palności z płonącym łuczywkiem
    text: 'Zdejmij górną probówkę, **nadal trzymając ją dnem do góry**, odsuń się od probówki reakcyjnej i zbliż do jej wylotu **płonące łuczywko**.'
  - icon: 👂
    title: Obserwacja i wniosek
    text: 'Słychać charakterystyczne, głośne **„szczeknięcie”** (krótki świst/trzask małego wybuchu mieszaniny $\text{H}_2$ z powietrzem przy wylocie probówki). Wniosek: wodór jest **palny** i **lżejszy od powietrza**.'
done: Wodór zidentyfikowany!
```

**Równanie reakcji otrzymywania wodoru:**

$$
\text{Zn} + 2\text{ HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow
$$

*(Uwaga na ważne rozróżnienie: gaz **palny** sam reaguje z tlenem i płonie, jak wodór w reakcji $2\text{ H}_2 + \text{O}_2 \to 2\text{ H}_2\text{O}$. Gaz **podtrzymujący spalanie** sam nie płonie, lecz pozwala płonąć innym substancjom – wodór nie podtrzymuje spalania, więc płomień wsunięty głęboko do czystego $\text{H}_2$ zgasłby.)*

## Stanowisko 2: Otrzymywanie i identyfikacja tlenu (O₂)

**Sprzęt i odczynniki:** probówka lub kolba stożkowa, roztwór nadtlenku wodoru ($\text{H}_2\text{O}_2$, np. $3\%$ woda utleniona lub $10\%$ roztwór), szczypta czarnego proszku tlenku manganu(IV) ($\text{MnO}_2$), łuczywko.

W temperaturze pokojowej nadtlenek wodoru rozkłada się na wodę i tlen bardzo powoli. Dodatek niewielkiej szczypty $\text{MnO}_2$ zmienia wszystko – reakcja natychmiast gwałtownie przyspiesza! Tlenek manganu(IV) pełni tu rolę **katalizatora**: przyspiesza reakcję chemiczną, ale sam nie zużywa się w niej (po zakończeniu doświadczenia na dnie naczynia nadal leży ten sam czarny proszek $\text{MnO}_2$).

```steps
title: Przebieg doświadczenia 2 – tlen (O₂)
steps:
  - icon: 🧪
    title: Rozkład katalityczny nadtlenku wodoru
    text: 'Wlej do probówki ok. 4–5 cm³ roztworu $\text{H}_2\text{O}_2$ i wsyp odrobinę (na czubek szpatułki) tlenku manganu(IV) ($\text{MnO}_2$). Ciecz natychmiast zaczyna się intensywnie pienić, a probówka lekko się ogrzewa.'
  - icon: ⬇️
    title: Zbieranie tlenu
    text: 'Tlen jest nieznacznie cięższy od powietrza, więc probówkę do zbierania trzymaj **dnem do dołu** albo użyj zestawu z **wanną pneumatyczną** (naczyniem z wodą, w którym gaz wypycha wodę z odwróconej probówki). Możesz też wykonać próbę bezpośrednio w górnej części probówki reakcyjnej.'
  - icon: ✨
    title: Próba z żarzącym się łuczywkiem
    text: 'Zapal łuczywko, a po chwili zdmuchnij płomień tak, aby końcówka drewna jedynie się **żarzyła** (tliła na czerwono). Wsuń żarzące się łuczywko do probówki z tlenem.'
  - icon: 🔥
    title: Obserwacja i wniosek
    text: 'Żarzące się łuczywko natychmiast **rozpala się jasnym, żywym płomieniem**! Sam gaz się nie zapala (nie wybucha). Wniosek: tlen jest **niepalny**, ale silnie **podtrzymuje spalanie**.'
done: Tlen zidentyfikowany!
```

**Równanie reakcji otrzymywania tlenu:**

$$
2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow
$$

## Stanowisko 3: Otrzymywanie i identyfikacja dwutlenku węgla (CO₂)

**Sprzęt i odczynniki:** probówka z rurką odprowadzającą, kilka kawałków marmuru lub kredy (węglan wapnia $\text{CaCO}_3$), rozcieńczony kwas solny ($\text{HCl}$), zlewka lub probówka z bezbarwną, klarowną **wodą wapienną** (roztwór $\text{Ca(OH)}_2$), łuczywko.

```steps
title: Przebieg doświadczenia 3 – dwutlenek węgla (CO₂)
steps:
  - icon: 🧪
    title: Działanie kwasu na węglan wapnia
    text: 'Wrzuć do probówki kawałki marmuru ($\text{CaCO}_3$) i zalej ok. $4\ \text{cm}^3$ rozcieńczonego $\text{HCl}$. Następuje gwałtowne musowanie – wydziela się bezbarwny gaz, a marmur stopniowo się roztwarza.'
  - icon: ⬇️
    title: Zbieranie gazu dnem do dołu
    text: 'Skieruj rurkę odprowadzającą na dno suchej probówki ustawionej **dnem do dołu**. Ciężki dwutlenek węgla wypełni naczynie od spodu, wypychając lżejsze powietrze górą.'
  - icon: 💨
    title: Próba 1 – płonące łuczywko
    text: 'Wsuń do probówki z $\text{CO}_2$ **płonące łuczywko**. Płomień natychmiast **gaśnie**, jakby został odcięty nożem! Wniosek: $\text{CO}_2$ jest **niepalny i nie podtrzymuje spalania**.'
  - icon: 🥛
    title: Próba 2 – woda wapienna (pewna identyfikacja!)
    text: 'Przepuść wylatujący z rurki gaz przez klarowną **wodę wapienną** ($\text{Ca(OH)}_2$). Przezroczysty roztwór w ciągu kilku sekund **mętnieje na biało**, ponieważ wytrąca się nierozpuszczalny osad węglanu wapnia ($\text{CaCO}_3$).'
done: Dwutlenek węgla zidentyfikowany!
```

**Równanie reakcji otrzymywania dwutlenku węgla:**

$$
\text{CaCO}_3 + 2\text{ HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow
$$

```callout
kind: ciekawostka
title: 'Dlaczego gaśnica śniegowa z CO₂ działa tak skutecznie?'
text: 'Dwutlenek węgla ma dwie właściwości idealne do gaszenia ognia: po pierwsze **nie pali się i nie podtrzymuje spalania**, a po drugie jest **1,5 razy cięższy od powietrza**. Gdy wypuszczasz go z gaśnicy na płonący sprzęt elektryczny, opada na źródło ognia jak ciężki, niewidzialny koc, odcinając dopływ tlenu z atmosfery.'
```

## Wielkie porównanie trzech gazów – ściągawka laboratoryjna

```scene
model: chemia/gazy-powietrza-lab
title: 'Trzy gazy, trzy próby'
caption: 'Model prób wykonywanych w pracowni pod nadzorem osoby prowadzącej. Zawartość probówki zależy od sposobu zbierania (przełącznik pod sceną). Płomień, „szczeknięcie” i tempo są umowne.'
height: 470
params: { etap: proba }
controls:
  - id: gaz
    label: Gaz
    type: choice
    value: H2
    options: [{ value: H2, label: 'wodór H₂' }, { value: O2, label: 'tlen O₂' }, { value: CO2, label: 'dwutlenek węgla CO₂' }]
  - id: proba
    label: Próba
    type: choice
    value: plonace
    options: [{ value: plonace, label: płonące łuczywko }, { value: zarzace, label: żarzące się łuczywko }, { value: wapienna, label: woda wapienna }]
  - id: zbieranie
    label: Jak zebrano gaz
    type: choice
    value: dnem-do-gory
    options: [{ value: dnem-do-gory, label: dnem do góry }, { value: dnem-do-dolu, label: dnem do dołu }, { value: nad-woda, label: nad wodą }]
steps:
  - title: 'Wodór: płonące łuczywko'
    text: 'Probówkę z wodorem trzymasz nadal **dnem do góry**, odsuwasz się od naczynia z cynkiem i zbliżasz płonące łuczywko do wylotu. Kliknij w scenie **Wykonaj próbę**.'
    state: { gaz: H2, zbieranie: dnem-do-gory, proba: plonace, gotowe: false }
  - title: '„Szczeknięcie”'
    text: 'Mieszanina wodoru z powietrzem przy wylocie spala się z krótkim trzaskiem: $2\text{ H}_2 + \text{O}_2 \to 2\text{ H}_2\text{O}$. Wodór jest **palny**.'
    state: { gaz: H2, zbieranie: dnem-do-gory, proba: plonace, gotowe: true }
  - title: 'Tlen: żarzące się łuczywko'
    text: 'Łuczywko tylko się tli – płomień zdmuchnięty. Kliknij **Wykonaj próbę** i patrz na jego końcówkę po wsunięciu do probówki z tlenem.'
    state: { gaz: O2, zbieranie: dnem-do-dolu, proba: zarzace, gotowe: false }
  - title: 'Dwutlenek węgla: płonące łuczywko'
    text: 'Kliknij **Wykonaj próbę**. Płomień gaśnie od razu – $\text{CO}_2$ nie pali się i nie podtrzymuje spalania. Uwaga: tak samo zgasłby w azocie albo argonie.'
    state: { gaz: CO2, zbieranie: dnem-do-dolu, proba: plonace, gotowe: false }
  - title: 'Pewna próba: woda wapienna'
    text: 'Gaz z rurki przepuszczasz przez klarowną wodę wapienną $\text{Ca(OH)}_2$. Kliknij **Wykonaj próbę**: biały osad $\text{CaCO}_3$ pojawia się tylko z dwutlenkiem węgla.'
    state: { gaz: CO2, proba: wapienna, gotowe: false }
  - title: Twoja kolej
    text: 'Sprawdź wodą wapienną także tlen i wodór. Potem ustaw **Jak zebrano gaz** na złe ustawienie probówki i powtórz próbę z łuczywkiem – co się zmieni i dlaczego?'
    state: { gaz: O2, proba: wapienna, gotowe: false }
parts:
  - id: probowka
    name: Probówka z zebranym gazem
    text: 'Trzymana tak, jak przy zbieraniu: wodór dnem do góry, tlen i dwutlenek węgla dnem do dołu. Jeśli gaz był źle zbierany, zostało w niej głównie powietrze i próba nic nie pokaże.'
  - id: lucywko
    name: Łuczywko
    text: 'Płonące – do wodoru („szczeknięcie”) i dwutlenku węgla (gaśnie). Żarzące się – do tlenu (rozpala się jasnym płomieniem). Zużyte łuczywko gasi się w zlewce z wodą.'
  - id: woda-wapienna
    name: Woda wapienna
    text: 'Klarowny roztwór $\text{Ca(OH)}_2$. Mętnieje na biało tylko od $\text{CO}_2$ – wytrąca się nierozpuszczalny węglan wapnia $\text{CaCO}_3$.'
  - id: rownanie
    name: Równanie
    text: 'Przy wodorze – spalanie: $2\text{ H}_2 + \text{O}_2 \to 2\text{ H}_2\text{O}$. Przy pozostałych gazach – równanie ich otrzymywania.'
  - id: bhp
    name: Bezpieczeństwo
    text: 'Okulary i rękawice. Płomień zbliżaj tylko do małej probówki z zebranym wodorem, z dala od naczynia, w którym zachodzi reakcja.'
```

| Właściwość / kryterium | Wodór ($\text{H}_2$) | Tlen ($\text{O}_2$) | Dwutlenek węgla ($\text{CO}_2$) |
| :--- | :--- | :--- | :--- |
| Barwa i zapach | bezbarwny, bezwonny | bezbarwny, bezwonny | bezbarwny, bezwonny |
| Masa cząsteczkowa ($M_{\text{pow}} \approx 29\ \text{u}$) | $2\ \text{u}$ (ok. $14{,}5\times$ lżejszy) | $32\ \text{u}$ (ok. $1{,}1\times$ cięższy) | $44\ \text{u}$ (ok. $1{,}5\times$ cięższy) |
| Zbieranie w powietrzu | **dnem do góry** (lub nad wodą) | **dnem do dołu** lub **nad wodą** | **dnem do dołu** (rozpuszcza się w wodzie) |
| Palność | **palny** | **niepalny** | **niepalny** |
| Podtrzymywanie spalania | nie podtrzymuje | **silnie podtrzymuje** | nie podtrzymuje |
| Próba z łuczywkiem | płonące: charakterystyczne „szczeknięcie” | żarzące się: **zapala się jasnym płomieniem** | płonące: **natychmiast gaśnie** |
| Dodatkowa próba charakterystyczna | lekki gaz unosi balony | brak mętnienia wody wapiennej | **powoduje mętnienie wody wapiennej** |
| Laboratoryjne równanie otrzymywania | $\text{Zn} + 2\text{ HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$ | $2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow$ | $\text{CaCO}_3 + 2\text{ HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$ |

```callout
kind: wskazowka
title: Dlaczego samo zgaszenie łuczywka nie zawsze wystarcza do potwierdzenia CO₂?
text: 'Gdyby w probówce znajdował się azot ($\text{N}_2$) albo argon ($\text{Ar}$), płonące łuczywko również by zgasło! Dlatego w rzetelnej analizie chemicznej, aby mieć **100% pewności**, że nieznany gaz to właśnie dwutlenek węgla, wykonuje się próbę z **wodą wapienną** – spośród tych gazów tylko $\text{CO}_2$ powoduje jej białe zmętnienie.'
```

## Zadania laboratoryjne

```order
task: Ułóż w logicznej kolejności czynności potrzebne do bezpiecznego otrzymania i zidentyfikowania wodoru.
items:
  - Założenie okularów ochronnych i rękawic laboratoryjnych.
  - Umieszczenie granulek cynku w probówce i dolanie rozcieńczonego kwasu solnego.
  - Zebranie wydzielającego się gazu do drugiej probówki odwróconej dnem do góry.
  - Odsunięcie napełnionej probówki od naczynia reakcyjnego (nadal dnem do góry).
  - Zbliżenie płonącego łuczywka do wylotu probówki i zanotowanie charakterystycznego dźwięku „szczeknięcia”.
```

```reveal
title: 'Zadanie detektywistyczne: Przelewanie niewidzialnego gazu'
prompt: 'Na dnie wysokiej zlewki pali się mała świeczka (podgrzewacz). Osoba prowadząca zajęcia bierze drugą, pozornie pustą zlewkę napełnioną jednym z trzech omawianych dziś gazów i wykonuje nad pierwszą zlewką ruch taki, jakby wlewała z niej wodę. Po dwóch sekundach świeczka gaśnie. Jaki gaz był w drugiej zlewce? Wyjaśnij wynik, używając dwóch właściwości tego gazu.'
hint: 'Zastanów się, jaki gaz potrafi spłynąć w dół po przechyleniu naczynia i jednocześnie przerwać spalanie świeczki.'
answer: 'W drugiej zlewce znajdował się **dwutlenek węgla ($\text{CO}_2$)**. Wyjaśnienie opiera się na dwóch jego właściwościach: po pierwsze ma **gęstość ok. 1,5 razy większą od gęstości powietrza** ($44\ \text{u} > 29\ \text{u}$), więc opada w dół i wypełnia zlewkę ze świeczką od dna; po drugie jest **niepalny i nie podtrzymuje spalania**, przez co wypiera tlen znad knota i gasi płomień.'
```

```reveal
title: 'Zadanie ze stanowiska: Co poszło nie tak?'
prompt: 'Zespół laboratoryjny otrzymał wodór z cynku i kwasu solnego, ale rurkę odprowadzającą włożył do probówki ustawionej **dnem do dołu**. Po minucie zespół zbliżył płonące łuczywko do probówki – nie rozległo się żadne „szczeknięcie”, łuczywko paliło się jak w zwykłym powietrzu. Wyjaśnij przyczynę niepowodzenia.'
hint: 'Porównaj masę cząsteczkową wodoru ($2\ \text{u}$) z powietrzem ($29\ \text{u}$).'
answer: 'Wodór jest około $14{,}5$ razy lżejszy od powietrza. W probówce ustawionej dnem do dołu natychmiast unosił się w górę i ulatniał w powietrze, więc w probówce pozostało niemal samo powietrze. Aby zebrać $\text{H}_2$, probówkę trzeba odwrócić **dnem do góry** (lub zbierać gaz nad wodą).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Które z poniższych równań poprawnie przedstawia laboratoryjne otrzymywanie tlenu z roztworu nadtlenku wodoru?'
    options:
      - text: '$2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow$'
        correct: true
      - text: '$\text{H}_2\text{O}_2 + \text{MnO}_2 \to \text{H}_2\text{O} + \text{MnO}_3$'
        feedback: 'Tlenek manganu(IV) ($\text{MnO}_2$) jest tu katalizatorem – nie zużywa się jako substrat i zapisujemy go nad strzałką.'
      - text: '$\text{H}_2\text{O}_2 \to \text{H}_2\uparrow + \text{O}_2\uparrow$'
        feedback: 'Podczas rozkładu nadtlenku wodoru powstają woda i tlen, a nie wodór i tlen.'
  - question: 'W jakiej kolejności rosną gęstości gazów w tych samych warunkach ciśnienia i temperatury?'
    options:
      - text: '$\text{H}_2 < \text{powietrze} < \text{O}_2 < \text{CO}_2$'
        correct: true
      - text: '$\text{H}_2 < \text{O}_2 < \text{powietrze} < \text{CO}_2$'
        feedback: 'Masa cząsteczkowa tlenu ($32\ \text{u}$) jest nieco większa od średniej masy cząsteczkowej powietrza ($29\ \text{u}$), więc tlen jest od niego minimalnie cięższy.'
      - text: '$\text{CO}_2 < \text{O}_2 < \text{powietrze} < \text{H}_2$'
        feedback: 'To kolejność dokładnie odwrotna – najlżejszy jest wodór ($2\ \text{u}$), a najcięższy dwutlenek węgla ($44\ \text{u}$).'
  - question: 'Do nieopisanej probówki trzymanej dnem do dołu włożono żarzące się łuczywko i natychmiast zapaliło się ono jasnym płomieniem. Który gaz znajdował się w probówce?'
    options:
      - text: 'tlen ($\text{O}_2$)'
        correct: true
      - text: 'wodór ($\text{H}_2$)'
        feedback: 'Wodór zbiera się dnem do góry, a z płonącym łuczywkiem daje charakterystyczne „szczeknięcie” – nie rozpala żarzącego się drewna.'
      - text: 'dwutlenek węgla ($\text{CO}_2$)'
        feedback: 'Dwutlenek węgla nie podtrzymuje spalania – nawet żar natychmiast w nim gaśnie.'
  - question: 'Jaką rolę pełni tlenek manganu(IV) ($\text{MnO}_2$) podczas otrzymywania tlenu z wody utlenionej?'
    options:
      - text: 'Jest katalizatorem – przyspiesza rozkład $\text{H}_2\text{O}_2$, ale sam się nie zużywa.'
        correct: true
      - text: 'Jest głównym źródłem atomów tlenu, z których powstaje gazowy $\text{O}_2$.'
        feedback: 'Cały tlen pochodzi z rozkładu nadtlenku wodoru $\text{H}_2\text{O}_2$; masa $\text{MnO}_2$ przed reakcją i po niej jest taka sama.'
      - text: 'Oziębia roztwór, aby tlen nie uciekł z probówki.'
        feedback: 'Wręcz przeciwnie – szybki rozkład nadtlenku wodoru wydziela ciepło i probówka staje się ciepła.'
  - question: 'Wskaż wszystkie poprawne stwierdzenia dotyczące dwutlenku węgla ($\text{CO}_2$).'
    multiple: true
    options:
      - { text: 'Można go otrzymać w reakcji węglanu wapnia ($\text{CaCO}_3$) z kwasem solnym ($\text{HCl}$).', correct: true }
      - { text: 'Jest około $1{,}5$ razy cięższy od powietrza, dlatego zbiera się go w probówce dnem do dołu.', correct: true }
      - { text: 'Powoduje białe mętnienie klarownej wody wapiennej.', correct: true }
      - { text: 'Podczas zbliżenia płonącego łuczywka zapala się głośnym trzaskiem.' }
    explanation: 'Dwutlenek węgla jest niepalny i gasi płomień. Jego znakami rozpoznawczymi są duża gęstość względem powietrza oraz powodowanie mętnienia wody wapiennej.'
```

## Podsumowanie

- **Wodór ($\text{H}_2$)** otrzymujemy w reakcji $\text{Zn} + 2\text{ HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$. Jest ok. $14{,}5\times$ lżejszy od powietrza (zbieramy dnem do góry), **palny** (charakterystyczne „szczeknięcie” z płonącym łuczywkiem).
- **Tlen ($\text{O}_2$)** otrzymujemy przez katalityczny rozkład nadtlenku wodoru: $2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow$. Jest ok. $1{,}1\times$ cięższy od powietrza (zbieramy dnem do dołu lub nad wodą), **niepalny**, ale silnie **podtrzymuje spalanie** (zapala żarzące się łuczywko).
- **Dwutlenek węgla ($\text{CO}_2$)** otrzymujemy w reakcji $\text{CaCO}_3 + 2\text{ HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$. Jest ok. $1{,}5\times$ cięższy od powietrza (zbieramy dnem do dołu), **niepalny i nie podtrzymuje spalania** (gasi płonące łuczywko) oraz **powoduje mętnienie wody wapiennej**.
- Sposób zbierania gazu zawsze dobieramy na podstawie porównania jego masy cząsteczkowej ze średnią masą powietrza ($M_{\text{pow}} \approx 29\ \text{u}$).
