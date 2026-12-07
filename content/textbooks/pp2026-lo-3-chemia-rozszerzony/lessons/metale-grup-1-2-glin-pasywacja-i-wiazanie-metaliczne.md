---
title: "Wiązanie metaliczne, reaktywność metali grup 1 i 2, glin oraz zjawisko pasywacji"
requirements: ["X.1", "X.2", "X.3", "X.4"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz związek między położeniem pierwiastka w układzie okresowym a jego charakterem metalicznym i aktywnością chemiczną,
  - wytłumaczysz przewodnictwo elektryczne, cieplne, połysk oraz kowalność metali na podstawie modelu wiązania metalicznego,
  - porównasz właściwości fizyczne i chemiczne litowców (grupa 1.) i berylowców (grupa 2.) oraz zapiszesz równania ich reakcji z wodą, tlenem i niemetalami,
  - wykażesz amfoteryczny charakter glinu w równaniach reakcji z kwasami i zasadami oraz wyjaśnisz mechanizm i znaczenie techniczne pasywacji glinu, żelaza i chromu.
keywords: [wiązanie metaliczne, morze elektronów, kowalność, litowce, berylowce, nadtlenki, ponadtlenki, glin, amfoteryczność, hydroksokompleks, pasywacja]
---

## Dlaczego aluminiowa rama roweru nie rozpuszcza się w deszczu?

Glin leży wysoko w szeregu aktywności metali – jego potencjał standardowy wynosi zaledwie $E^\circ(\text{Al}^{3+}/\text{Al}) = -1{,}66\ \text{V}$. Z termodynamicznego punktu widzenia powinien reagować z wodą niemal tak chętnie jak magnez. Tymczasem z glinu buduje się poszycia samolotów, ramy rowerowe, przewody wysokiego napięcia i naczynia kuchenne, które przez lata opierają się wilgoci i tlenowi. Kluczem do tej zagadki jest **pasywacja** – tarcza tlenkowa grubości zaledwie kilku nanometrów (kilkanaście tysięcy razy cieńsza od włosa), ale niezwykle szczelna. W tej lekcji uporządkujesz wiedzę o budowie sieci metalicznej, trendach reaktywności w grupach 1. i 2., podwójnej (amfoterycznej) naturze glinu oraz mechanizmie pasywacji metali.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć model wiązania metalicznego, trendy w układzie okresowym lub pojęcie stopnia utlenienia, otwórz odpowiednią kartę.'
tabs:
  - label: Wiązanie metaliczne
    text: 'W krysztale metalu dodatnie zręby atomowe (kationy) są zanurzone w chmurze zdelokalizowanych elektronów walencyjnych – tzw. gazie elektronowym.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-metaliczne-i-przewodnictwo
    linkLabel: 'Wróć do wiązania metalicznego (klasa I, zakres podstawowy)'
  - label: Trendy w układzie okresowym
    text: 'W dół grupy rośnie promień atomowy i maleje energia jonizacji, więc rośnie charakter metaliczny. W okresie (od lewej do prawej) promień maleje i charakter metaliczny słabnie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: 'Wróć do trendów w układzie okresowym'
  - label: Stopień utlenienia
    text: 'Litowce w związkach mają zawsze stopień utlenienia $+\text{I}$, berylowce $+\text{II}$, a glin $+\text{III}$. Tlen w tlenkach ma $-\text{II}$, ale w nadtlenkach $-\text{I}$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do jonów prostych i stopni utlenienia'
```

## 1. Trendy w układzie okresowym a charakter metaliczny

Ponad trzy czwarte znanych pierwiastków to metale. O tym, jak łatwo dany pierwiastek oddaje elektrony walencyjne (czyli jak silnym jest **reduktorem**), decyduje jego położenie w układzie okresowym:

- **W grupie (z góry na dół):** rośnie liczba powłok elektronowych $\Rightarrow$ zwiększa się promień atomowy $r$, a elektrony walencyjne są coraz słabiej przyciągane przez jądro (rosnący efekt ekranowania przez powłoki wewnętrzne). Maleje pierwsza energia jonizacji $E_j$ i elektroujemność $\chi$, dlatego **aktywność chemiczna metali rośnie w dół grupy** (np. $\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}$ oraz $\text{Be} < \text{Mg} < \text{Ca} < \text{Sr} < \text{Ba}$).
- **W okresie (z lewej na prawą):** liczba powłok pozostaje stała, ale rośnie ładunek jądra $Z$ $\Rightarrow$ chmura elektronowa jest silniej ściągana ku jądru, promień atomowy maleje, a energia jonizacji i elektroujemność rosną. W efekcie **charakter metaliczny maleje w prawo** (np. w 3. okresie: silny metal $\text{Na}$ $\to$ metal $\text{Mg}$ $\to$ metal amfoteryczny $\text{Al}$ $\to$ półmetal $\text{Si}$ $\to$ niemetale $\text{P}, \text{S}, \text{Cl}$).

```callout
kind: zapamietaj
title: 'Dlaczego lit bywa „wyjątkiem” w tabeli potencjałów?'
text: |
  Choć w gazie najniższą energię jonizacji w grupie 1. ma cez ($\text{Cs}$), w roztworze wodnym najniższy potencjał standardowy ma **lit** ($E^\circ(\text{Li}^+/\text{Li}) = -3{,}04\ \text{V}$, podczas gdy $E^\circ(\text{Na}^+/\text{Na}) = -2{,}71\ \text{V}$). Przyczyną jest bardzo mały promień kationu $\text{Li}^+$ i ogromna energia jego hydratacji w wodzie. Mimo to kinetycznie (szybkość reakcji z wodą) lit reaguje spokojniej od sodu i potasu, ponieważ ma wyższą temperaturę topnienia ($180{,}5\,^\circ\text{C}$) i podczas reakcji nie topi się w kulkę.
```

## 2. Wiązanie metaliczne a właściwości fizyczne metali

Atomy metali mają niewiele elektronów walencyjnych (zwykle $1$–$3$) i niską energię jonizacji. W stanie stałym i ciekłym oddają te elektrony do wspólnej puli całego kryształu. Powstaje **sieć metaliczna** złożona z regularnie ułożonych kationów (zrębów atomowych) oraz swobodnie przemieszczającego się między nimi **gazu (morza) zdelokalizowanych elektronów**.

```callout
kind: definicja
title: 'Wiązanie metaliczne'
text: |
  **Wiązanie metaliczne** to bezkierunkowe oddziaływanie elektrostatyczne między dodatnio naładowanymi zrębami atomowymi (kationami metalu) w węzłach sieci krystalicznej a wspólną, zdelokalizowaną chmurą elektronów walencyjnych (gazem elektronowym).
```

Z tej jednej cechy – obecności swobodnych, zdelokalizowanych elektronów – wynikają wszystkie klasyczne właściwości fizyczne metali:

| Właściwość fizyczna | Wyjaśnienie na podstawie modelu wiązania metalicznego |
| :--- | :--- |
| **Dobre przewodnictwo elektryczne** | Pod wpływem napięcia swobodne elektrony zaczynają uporządkowany ruch w stronę bieguna dodatniego. Wzrost temperatury zwiększa drgania sieci kationów, co utrudnia ruch elektronów – dlatego opór metali **rośnie** ze wzrostem temperatury (odwrotnie niż w półprzewodnikach i elektrolitach). |
| **Dobre przewodnictwo cieplne** | Ruchliwe elektrony bardzo szybko przenoszą energię kinetyczną z gorętszej części kryształu do chłodniejszej (oprócz drgań samej sieci). |
| **Kowalność i ciągliwość** | Wiązanie jest **bezkierunkowe**. Po uderzeniu młotkiem warstwy kationów przesuwają się względem siebie, a gaz elektronowy natychmiast dostosowuje się do nowego położenia, nie dopuszczając do odpychania jednoimiennych jonów (w przeciwieństwie do kruchych kryształów jonowych). |
| **Metaliczny połysk i nieprzezroczystość** | Zdelokalizowane elektrony pochłaniają fotony światła widzialnego o dowolnej energii i natychmiast je reemitują (odbijają). |
| **Zróżnicowana temperatura topnienia i twardość** | Siła wiązania metalicznego rośnie wraz ze **wzrostem liczby elektronów walencyjnych** oddawanych do morza elektronów oraz ze **zmniejszaniem promienia kationu**. Dlatego w 3. okresie: $T_{\text{topn}}(\text{Na}) = 98\,^\circ\text{C} < T_{\text{topn}}(\text{Mg}) = 650\,^\circ\text{C} < T_{\text{topn}}(\text{Al}) = 660\,^\circ\text{C}$, a jeszcze wyżej topią się metale bloku $d$ (np. $\text{W}$: $3422\,^\circ\text{C}$), w których uczestniczą też niesparowane elektrony podpowłoki $d$. |

Sprawdź na modelu interaktywnym, dlaczego uderzenie młotkiem odkształca metal, a kruszy kryształ soli kuchennej.

```scene
model: chemia/wiazanie-metaliczne
title: 'Uderzenie młotkiem – sieć metaliczna a kryształ jonowy'
caption: 'Wycinki dwóch kryształów w przekroju. Przesuń górną warstwę suwakiem i porównaj: w metalu morze elektronów spaja kationy w każdym położeniu, a w krysztale jonowym po przesunięciu naprzeciw siebie stają jony tego samego znaku.'
height: 480
controls:
  - { id: przesuniecie, label: Przesuń górną warstwę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - id: widok
    label: Pokaż
    type: choice
    value: oba
    options: [{ value: oba, label: oba kryształy }, { value: metal, label: metal }, { value: jonowy, label: kryształ jonowy }]
steps:
  - title: Kryształ metalu
    text: 'Kationy metalu są ułożone w warstwach, a między nimi krążą zdelokalizowane elektrony. Morze elektronów nie jest przypisane do jednej pary sąsiadów – spaja całą sieć **bezkierunkowo**.'
    state: { widok: metal, przesuniecie: 0 }
  - title: Uderzenie przesuwa warstwę
    text: 'Górna warstwa kationów przesuwa się o jedną pozycję. Elektrony natychmiast dopasowują się do nowego ułożenia i dalej ekranują odpychanie kationów. Zmienił się kształt, ale wiązanie przetrwało: metal jest **kowalny**.'
    state: { widok: metal, przesuniecie: 100 }
  - title: Kryształ jonowy
    text: 'W krysztale $\text{NaCl}$ kationy i aniony leżą naprzemiennie. Każdy jon sąsiaduje z jonami przeciwnego znaku – to przyciąganie utrzymuje sieć.'
    state: { widok: jonowy, przesuniecie: 0 }
  - title: To samo uderzenie w sól
    text: 'Po poślizgu warstwy o jedną pozycję naprzeciw kationu staje kation, a naprzeciw anionu – anion. Przyciąganie zamienia się w **odpychanie** i kryształ pęka wzdłuż płaszczyzny łupliwości.'
    state: { widok: jonowy, przesuniecie: 100 }
  - title: 'Twoja kolej: porównaj oba kryształy'
    text: 'Przesuwaj suwak powoli w trybie obu kryształów. Zauważ, jak różna natura wiązania decyduje o kowalności metali i kruchości soli.'
    state: { widok: oba, przesuniecie: 0 }
parts:
  - id: kationy-metalu
    name: Kationy metalu
    text: 'Dodatnie zręby atomowe w węzłach sieci. Same odpychałyby się – w całości utrzymuje je ujemny gaz elektronowy.'
  - id: morze-elektronow
    name: Morze elektronów
    text: 'Zdelokalizowane elektrony walencyjne, wspólne dla całego kryształu. Odpowiadają za przewodnictwo elektryczne, cieplne, połysk i plastyczność.'
  - id: warstwa
    name: Przesuwana warstwa
    text: 'Górna płaszczyzna sieci krystalicznej. Walcowanie, kucie lub ciągnienie powoduje poślizg całych warstw kationów.'
  - id: krysztal-jonowy
    name: Kryształ jonowy
    text: 'Sieć naprzemiennych kationów $\text{Na}^+$ i anionów $\text{Cl}^-$. Wymaga ścisłego sąsiedztwa ładunków przeciwnych.'
  - id: odpychanie
    name: Odpychanie jonów jednoimiennych
    text: 'Po przesunięciu o pół stałej sieciowej jony tego samego znaku zbliżają się do siebie i rozsadzają kryształ.'
```

## 3. Porównanie metali grupy 1. (litowców) i grupy 2. (berylowców)

Pierwiastki grup 1. i 2. tworzą **blok konfiguracyjny $s$**. Ich zewnętrzna powłoka ma konfigurację odpowiednio $ns^1$ (litowce: $\text{Li}, \text{Na}, \text{K}, \text{Rb}, \text{Cs}, \text{Fr}$) oraz $ns^2$ (berylowce: $\text{Be}, \text{Mg}, \text{Ca}, \text{Sr}, \text{Ba}, \text{Ra}$).

| Cecha | Litowce (grupa 1., $ns^1$) | Berylowce (grupa 2., $ns^2$) |
| :--- | :--- | :--- |
| **Stopień utlenienia w związkach** | Zawsze $+\text{I}$ (kationy $\text{M}^+$) | Zawsze $+\text{II}$ (kationy $\text{M}^{2+}$) |
| **Właściwości fizyczne** | Bardzo miękkie (można kroić nożem), mała gęstość ($\text{Li}, \text{Na}, \text{K}$ lżejsze od wody), niskie $T_{\text{topn}}$ (maleją w dół grupy: $\text{Li}\ 180{,}5\,^\circ\text{C} \to \text{Cs}\ 28{,}5\,^\circ\text{C}$). | Twardsze i gęstsze od litowców, znacznie wyższe $T_{\text{topn}}$ (dwa elektrony walencyjne i mniejsze promienie kationów wzmacniają wiązanie metaliczne). |
| **Przechowywanie** | Pod warstwą nafty lub oleju parafinowego (chroni przed $\text{O}_2$ i parą wodną); lit pływa w nafcie, więc przechowuje się go w szczelnych pojemnikach z olejem parafinowym. | $\text{Mg}$ i $\text{Be}$ można przechowywać na powietrzu (pokrywają się warstewką tlenku); $\text{Ca}, \text{Sr}, \text{Ba}$ wymagają szczelnych słoików lub nafty. |
| **Reakcja z zimną wodą** | Wszystkie reagują burzliwie z wydzieleniem $\text{H}_2$ i utworzeniem mocnej zasady $\text{MOH}$. Potas i cięższe litowce zapalają wydzielający się wodór. | $\text{Be}$ nie reaguje nawet z parą wodną; $\text{Mg}$ reaguje bardzo wolno z zimną wodą, wyraźnie z gorącą wodą i gwałtownie z parą wodną; $\text{Ca}, \text{Sr}, \text{Ba}$ reagują energicznie już z zimną wodą. |
| **Główny produkt spalania w nadmiarze $\text{O}_2$** | $\text{Li} \to \text{Li}_2\text{O}$ (tlenek); $\text{Na} \to \text{Na}_2\text{O}_2$ (nadtlenek); $\text{K}, \text{Rb}, \text{Cs} \to \text{MO}_2$ (ponadtlenek). | $\text{Be}, \text{Mg}, \text{Ca}, \text{Sr} \to \text{MO}$ (tlenki); $\text{Ba}$ w wyższym ciśnieniu/temp. tworzy także nadtlenek $\text{BaO}_2$. |
| **Charakter tlenków i wodorotlenków** | Wyłącznie silnie zasadowy; wodorotlenki bardzo dobrze rozpuszczalne w wodzie (mocne zasady). | $\text{BeO}$ i $\text{Be(OH)}_2$ są **amfoteryczne**! Od $\text{Mg}$ w dół charakter zasadowy rośnie, rośnie też rozpuszczalność wodorotlenków ($\text{Mg(OH)}_2$ bardzo słabo rozpuszczalny $\to \text{Ba(OH)}_2$ dobrze rozpuszczalny, mocna zasada). |

### Najważniejsze równania reakcji metali bloku s

1. **Reakcje z wodą (doświadczenie obowiązkowe – porównanie aktywności pierwiastków w grupie i okresie):**
   - Sód i potas z zimną wodą (fenoloftaleina barwi się na malinowo – odczyn zasadowy):

$$
2\text{Na} + 2\text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2\uparrow
$$

$$
2\text{K} + 2\text{H}_2\text{O} \longrightarrow 2\text{KOH} + \text{H}_2\uparrow
$$

   - Wapń z zimną wodą (roztwór mętnieje wskutek umiarkowanej rozpuszczalności $\text{Ca(OH)}_2$, fenoloftaleina malinowa):

$$
\text{Ca} + 2\text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2 + \text{H}_2\uparrow
$$

   - Magnez z gorącą wodą (powstaje słabo rozpuszczalny $\text{Mg(OH)}_2$, fenoloftaleina delikatnie różowieje) oraz z przegrzaną parą wodną (powstaje tlenek $\text{MgO}$):

$$
\text{Mg} + 2\text{H}_2\text{O}_{\text{(gor.)}} \longrightarrow \text{Mg(OH)}_2\downarrow + \text{H}_2\uparrow
$$

$$
\text{Mg} + \text{H}_2\text{O}_{\text{(para)}} \xrightarrow{T} \text{MgO} + \text{H}_2\uparrow
$$

2. **Reakcje z tlenem – tlenki, nadtlenki i ponadtlenki:**
   W miarę powiększania promienia kationu litowca w sieci krystalicznej lepiej stabilizowane są większe aniony tlenowe: tlenkowy $\text{O}^{2-}$ ($\text{O}$ na $-\text{II}$), nadtlenkowy $\text{O}_2^{2-}$ ($\text{O}$ na $-\text{I}$) oraz ponadtlenkowy $\text{O}_2^-$ ($\text{O}$ na $-\frac{1}{2}$).

$$
4\text{Li} + \text{O}_2 \xrightarrow{T} 2\text{Li}_2\text{O} \qquad (\text{tlenek litu})
$$

$$
2\text{Na} + \text{O}_2 \xrightarrow{T} \text{Na}_2\text{O}_2 \qquad (\text{nadtlenek sodu})
$$

$$
\text{K} + \text{O}_2 \xrightarrow{T} \text{KO}_2 \qquad (\text{ponadtlenek potasu})
$$

$$
2\text{Mg} + \text{O}_2 \xrightarrow{T} 2\text{MgO} \qquad (\text{oślepiający biały płomień})
$$

   Warto znać również reakcje nadtlenku sodu z wodą i z $\text{CO}_2$ (wykorzystywane w aparatach tlenowych i na łodziach podwodnych do regeneracji powietrza!):

$$
2\text{Na}_2\text{O}_2 + 2\text{H}_2\text{O} \longrightarrow 4\text{NaOH} + \text{O}_2\uparrow
$$

$$
2\text{Na}_2\text{O}_2 + 2\text{CO}_2 \longrightarrow 2\text{Na}_2\text{CO}_3 + \text{O}_2\uparrow
$$

3. **Reakcje z niemetalami (chlorem, siarką, wodorem i azotem):**
   Metale bloku $s$ tworzą z wodorem **jonowe wodorki typu soli** (wodór na stopniu utlenienia $-\text{I}$!), które gwałtownie hydrolizują w wodzie z wydzieleniem $\text{H}_2$:

$$
2\text{Na} + \text{Cl}_2 \longrightarrow 2\text{NaCl}, \qquad \text{Ca} + \text{H}_2 \xrightarrow{T} \text{CaH}_2, \qquad \text{CaH}_2 + 2\text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2 + 2\text{H}_2\uparrow
$$

   Magnez i lit reagują podczas ogrzewania nawet z azotem z powietrza, tworząc azotki ($\text{N}$ na $-\text{III}$):

$$
3\text{Mg} + \text{N}_2 \xrightarrow{T} \text{Mg}_3\text{N}_2, \qquad 6\text{Li} + \text{N}_2 \xrightarrow{T} 2\text{Li}_3\text{N}
$$

```callout
kind: wskazowka
title: 'Doświadczenie obowiązkowe: porównanie aktywności metali w grupie i okresie'
text: |
  W zadaniach maturalnych CKE porównuje się szybkość reakcji z wodą w trzech probówkach (z dodatkiem fenoloftaleiny):
  - **Ta sama grupa (np. $\text{Mg}$ i $\text{Ca}$ albo $\text{Li}$, $\text{Na}$ i $\text{K}$):** im niżej w grupie, tym szybsze wydzielanie pęcherzyków $\text{H}_2$ i intensywniejsze zabarwienie wskaźnika.
  - **Ten sam okres (np. $\text{Na}$, $\text{Mg}$, $\text{Al}$):** $\text{Na}$ reaguje gwałtownie z zimną wodą, $\text{Mg}$ dopiero na gorąco, a $\text{Al}$ (pokryty warstwą $\text{Al}_2\text{O}_3$) nie reaguje widocznie z wodą. Wniosek: aktywność metali maleje od lewej do prawej w okresie.
```

## 4. Glin – lekki metal amfoteryczny i zjawisko pasywacji

Glin ($\text{Al}$, grupa 13., okres 3., konfiguracja $[\text{Ne}]\,3s^2 3p^1$) jest najpowszechniejszym metalem w skorupie ziemskiej (główna ruda to **boksyt**, zawierający uwodniony tlenek glinu).

### Właściwości fizyczne i zastosowania glinu

- **Niska gęstość** ($2{,}70\ \text{g/cm}^3$ – niemal trzykrotnie mniejsza niż gęstość żelaza $7{,}87\ \text{g/cm}^3$) przy dobrej wytrzymałości stopów (np. **duraluminium** z dodatkiem $\text{Cu}, \text{Mg}, \text{Mn}$) $\Rightarrow$ lotnictwo, kosmonautyka, motoryzacja, ramy rowerowe.
- **Znakomite przewodnictwo elektryczne i cieplne** $\Rightarrow$ napowietrzne linie wysokiego napięcia, radiatory, folia aluminiowa.
- **Kowalność i ciągliwość** $\Rightarrow$ łatwe walcowanie na cienką folię i tłoczenie puszek.

### Właściwości chemiczne glinu – amfoteryczność i aluminotermia

Glin wykazuje w reakcjach chemicznych **charakter amfoteryczny** (reaguje zarówno z kwasami nieutleniającymi, jak i z mocnymi zasadami, w obu przypadkach wydzielając gazowy wodór!):

1. **Reakcja z kwasami nieutleniającymi** (np. $\text{HCl}$, rozcieńczonym $\text{H}_2\text{SO}_4$):

$$
2\text{Al} + 6\text{HCl} \longrightarrow 2\text{AlCl}_3 + 3\text{H}_2\uparrow
$$

$$
2\text{Al} + 6\text{H}^+ \longrightarrow 2\text{Al}^{3+} + 3\text{H}_2\uparrow
$$

2. **Reakcja z wodnymi roztworami mocnych zasad** (np. $\text{NaOH}$, $\text{KOH}$) – powstaje rozpuszczalny **hydroksokompleks** (tetrahydroksoglinian sodu, dawniej glinian sodu):

$$
2\text{Al} + 2\text{NaOH} + 6\text{H}_2\text{O} \longrightarrow 2\text{Na}[\text{Al(OH)}_4] + 3\text{H}_2\uparrow
$$

$$
2\text{Al} + 2\text{OH}^- + 6\text{H}_2\text{O} \longrightarrow 2[\text{Al(OH)}_4]^- + 3\text{H}_2\uparrow
$$

   *(Uwaga praktyczna: właśnie dlatego roztwory wodorotlenku sodu – np. preparaty do udrażniania rur – gwałtownie roztwarzają folię aluminiową i nie wolno myć aluminiowych naczyń w silnie alkalicznych środkach zmywarkowych!)*

3. **Aluminotermia** – glin ma niezwykle duże powinowactwo do tlenu, więc w wysokiej temperaturze redukuje tlenki mniej aktywnych metali (np. $\text{Fe}_2\text{O}_3$, $\text{Cr}_2\text{O}_3$, $\text{MnO}_2$). Mieszanina proszku glinu i tlenku żelaza(III) nazywa się **termitem** i służy m.in. do spawania szyn kolejowych:

$$
2\text{Al} + \text{Fe}_2\text{O}_3 \xrightarrow{T} \text{Al}_2\text{O}_3 + 2\text{Fe} \qquad (\Delta H^\circ < 0)
$$

### Zjawisko pasywacji (Al, Fe, Cr)

Zobacz najpierw, jak glin i żelazo zachowują się w różnych kwasach – i czym ich „bierność” różni się od bierności miedzi.

```scene
model: chemia/metale-kwasy-utleniajace
title: Pasywacja glinu i żelaza
caption: 'Model doświadczenia (pod wyciągiem – tlenki azotu i siarki są trujące). Z prawej zbliżenie powierzchni metalu albo stopnie utlenienia: kto oddaje elektrony, a kto je przyjmuje. Prawdziwa warstewka tlenku ma kilka nanometrów; liczba pęcherzyków i tempo są umowne.'
height: 480
controls:
  - id: metal
    label: Metal
    type: choice
    value: Al
    options: [{ value: Al, label: glin }, { value: Fe, label: żelazo }, { value: Cu, label: miedź }]
  - id: kwas
    label: Kwas
    type: choice
    value: hcl
    options: [{ value: hcl, label: 'HCl' }, { value: hno3-rozc, label: 'HNO₃ rozcieńczony' }, { value: hno3-stez, label: 'HNO₃ stężony' }, { value: h2so4-stez, label: 'H₂SO₄ stężony' }]
  - { id: grzanie, label: Ogrzewanie, type: toggle, value: false }
steps:
  - title: Glin w kwasie solnym
    text: 'Glin leży w szeregu przed wodorem, więc w kwasie solnym się roztwarza: jony $\text{H}^+$ odbierają każdemu atomowi glinu 3 elektrony i wydziela się wodór. Na drabinie z prawej glin wchodzi z $0$ na $+\text{III}$, a wodór schodzi z $+\text{I}$ na $0$.'
    state: { metal: Al, kwas: hcl, grzanie: false }
  - title: Ten sam glin w zimnym stężonym kwasie azotowym(V)
    text: 'Stężony $\text{HNO}_3$ jest silniejszym utleniaczem niż $\text{HCl}$, a jednak nic się nie dzieje: brak pęcherzyków, metal bez zmian. Zbliżenie pokazuje dlaczego – kwas w ułamku sekundy utlenił samą powierzchnię i powstała szczelna warstewka $\text{Al}_2\text{O}_3$. Drobiny kwasu odbijają się od niej i nie docierają do metalu.'
    state: { metal: Al, kwas: hno3-stez, grzanie: false }
  - title: Żelazo zachowuje się tak samo
    text: 'Żelazo w zimnym stężonym $\text{H}_2\text{SO}_4$ także pokrywa się warstewką tlenków. Dlatego stężony kwas siarkowy(VI) przewozi się w stalowych cysternach, a stężony kwas azotowy(V) – w aluminiowych.'
    state: { metal: Fe, kwas: h2so4-stez, grzanie: false }
  - title: Ogrzanie niszczy warstewkę
    text: 'Po ogrzaniu warstewka przestaje chronić metal i żelazo się roztwarza. Elektrony przyjmuje teraz siarka: schodzi z $+\text{VI}$ na $+\text{IV}$ i wydziela się $\text{SO}_2$. Żelazo trafia do roztworu jako $\text{Fe}^{3+}$.'
    state: { metal: Fe, kwas: h2so4-stez, grzanie: true }
  - title: Bierność miedzi to nie pasywacja
    text: 'Miedź w kwasie solnym też nie reaguje, ale nie ma na niej żadnej warstewki. Jony $\text{H}^+$ po prostu nie odbierają jej elektronów, bo miedź leży w szeregu za wodorem – strzałki na drabinie są przerywane.'
    state: { metal: Cu, kwas: hcl, grzanie: false }
  - title: 'Twoja kolej: rozcieńczony kwas'
    text: 'Wrzuć glin do zimnego stężonego $\text{HNO}_3$, a potem do rozcieńczonego. W którym kwasie glin się roztwarza i jaki gaz wtedy powstaje?'
    state: { metal: Al, kwas: hno3-stez, grzanie: false }
parts:
  - id: probowka
    name: Probówka
    text: 'Metal w kwasie. Barwa roztworu zdradza jony metalu: $\text{Fe}^{2+}$ bladozielone, $\text{Fe}^{3+}$ żółtobrunatne, $\text{Cu}^{2+}$ niebieskie, $\text{Al}^{3+}$ bezbarwne.'
  - id: gaz
    name: Wydzielany gaz
    text: 'Z kwasu nieutleniającego – wodór. Z kwasów utleniających – produkt redukcji reszty kwasowej: $\text{NO}_2$, $\text{NO}$ albo $\text{SO}_2$.'
  - id: warstewka
    name: Warstewka tlenku
    text: 'Kilka nanometrów szczelnego tlenku ($\text{Al}_2\text{O}_3$ albo tlenków żelaza). Oddziela metal od kwasu i zatrzymuje reakcję – to jest pasywacja.'
  - id: drabina
    name: Stopnie utlenienia
    text: 'Z lewej metal, który oddaje elektrony (stopień utlenienia rośnie), z prawej pierwiastek, który je przyjmuje (stopień maleje). Przerywane strzałki – reakcja nie zachodzi.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Zapis cząsteczkowy jak w lekcji. Przy pasywacji metal nie przechodzi do roztworu, więc równania reakcji z kwasem nie ma.'
```

```callout
kind: definicja
title: 'Pasywacja metalu'
text: |
  **Pasywacja** to samorzutne lub wywołane działaniem silnego utleniacza pokrycie powierzchni metalu cienką, zwartą i nieprzepuszczalną warstewką tlenku, która odcina głębsze warstwy metalu od kontaktu z otoczeniem i zatrzymuje dalszą reakcję.
```

W praktyce i na maturze wyróżniamy dwie postacie pasywacji:

1. **Pasywacja naturalna na powietrzu** – czysta powierzchnia glinu w ułamku sekundy utlenia się tlenem atmosferycznym ($4\text{Al} + 3\text{O}_2 \to 2\text{Al}_2\text{O}_3$). W przeciwieństwie do porowatej, odpadającej rdzy na żelazie, warstewka $\text{Al}_2\text{O}_3$ jest szczelna, twarda i silnie związana z podłożem. Chroni glin przed wodą i powietrzem – w przemyśle pogrubia się ją celowo elektrochemicznie w procesie **anodowania**. Natomiast jeśli warstwę $\text{Al}_2\text{O}_3$ usuniemy (np. mechanicznie lub działaniem $\text{NaOH}$ albo $\text{HCl}$), odsłonięty glin natychmiast reaguje z wodą: $2\text{Al} + 6\text{H}_2\text{O} \to 2\text{Al(OH)}_3\downarrow + 3\text{H}_2\uparrow$.
2. **Pasywacja chemiczna w zimnych stężonych kwasach utleniających** – **glin ($\text{Al}$), żelazo ($\text{Fe}$) i chrom ($\text{Cr}$)** ulegają pasywacji w **zimnym stężonym kwasie azotowym(V)** ($\text{HNO}_3$) oraz w **zimnym stężonym kwasie siarkowym(VI)** ($\text{H}_2\text{SO}_4$). Zjawisko to ma ogromne znaczenie technologiczne:
   - stężony $\text{HNO}_3$ transportuje się w **cysternach aluminiowych** lub ze stali kwasoodpornej,
   - stężony $\text{H}_2\text{SO}_4$ przewozi się w **cysternach stalowych (żelaznych)**.
   Jeśli jednak taki kwas **rozcieńczymy wodą** albo **silnie ogrzejemy**, warstewka pasywna zostaje zniszczona i metal gwałtownie ulega roztworzeniu!

```callout
kind: uwaga
title: 'Pułapka maturalna: pasywacja vs brak reakcji z powodu pozycji w szeregu'
text: |
  Nie myl pasywacji z biernością metali szlachetnych!
  - Miedź ($\text{Cu}$) **nie reaguje** z rozcieńczonym $\text{HCl}$, bo leży w szeregu aktywności za wodorem ($E^\circ > 0$).
  - Żelazo ($\text{Fe}$) i glin ($\text{Al}$) leżą **przed** wodorem ($E^\circ < 0$), ale **nie roztwarzają się** w zimnym stężonym $\text{HNO}_3$ z powodu **pasywacji**. Po ogrzaniu lub rozcieńczeniu kwasu reakcja zachodzi gwałtownie!
```

## 5. Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Analiza mieszaniny magnezu i glinu (klasyczne zadanie maturalne)'
intro: 'Próbkę stopu magnezowo-glinowego o masie $10{,}2\ \text{g}$ wrzucono do nadmiaru wodnego roztworu $\text{NaOH}$. W wyniku reakcji wydzieliło się $6{,}72\ \text{dm}^3$ wodoru (odmierzonego w warunkach normalnych). Oblicz zawartość procentową masową magnezu w tym stopie. Przyjmij $M_{\text{Al}} = 27{,}0\ \text{g/mol}$, $V_m = 22{,}4\ \text{dm}^3/\text{mol}$.'
task: '\%\text{Mg}\ \text{w stopie o masie}\ m_{\text{stopu}} = 10{,}2\ \text{g}\ \text{przy}\ V_{\text{H}_2} = 6{,}72\ \text{dm}^3'
idea: 'Z wodnym roztworem $\text{NaOH}$ reaguje wyłącznie amfoteryczny glin – magnez pozostaje niezmieniony. Z objętości wydzielonego $\text{H}_2$ wyznacz masę $\text{Al}$, a z różnicy mas oblicz masę i udział procentowy $\text{Mg}$.'
steps:
  - label: 'Krok 1 – Zapis równania reakcji'
    eq: '2\text{Al} + 2\text{NaOH} + 6\text{H}_2\text{O} \longrightarrow 2\text{Na}[\text{Al(OH)}_4] + 3\text{H}_2\uparrow'
    op: 'Ustalamy stosunek molowy $n(\text{Al}) : n(\text{H}_2) = 2 : 3$'
    why: 'Magnez jest metalem typowo zasadowym i nie reaguje z roztworem $\text{NaOH}$, więc cały wodór pochodzi z roztwarzania glinu.'
  - label: 'Krok 2 – Liczba moli wydzielonego wodoru'
    eq: 'n(\text{H}_2) = \frac{V_{\text{H}_2}}{V_m} = \frac{6{,}72\ \text{dm}^3}{22{,}4\ \text{dm}^3/\text{mol}} = 0{,}30\ \text{mol}'
    op: 'Przeliczamy mole $\text{H}_2$ na mole przereagowanego glinu'
  - label: 'Krok 3 – Liczba moli i masa glinu'
    eq: 'n(\text{Al}) = \frac{2}{3} \cdot n(\text{H}_2) = \frac{2}{3} \cdot 0{,}30\ \text{mol} = 0{,}20\ \text{mol}'
    op: 'Mnożymy przez masę molową glinu'
  - eq: 'm(\text{Al}) = 0{,}20\ \text{mol} \cdot 27{,}0\ \frac{\text{g}}{\text{mol}} = 5{,}40\ \text{g}'
    op: 'Obliczamy masę magnezu jako różnicę masy stopu i masy glinu'
  - label: 'Krok 4 – Masa i udział procentowy magnezu'
    eq: 'm(\text{Mg}) = 10{,}2\ \text{g} - 5{,}40\ \text{g} = 4{,}80\ \text{g}'
    op: 'Obliczamy procent masowy magnezu w stopie'
  - eq: '\%\text{Mg} = \frac{4{,}80\ \text{g}}{10{,}2\ \text{g}} \cdot 100\% \approx 47{,}1\%'
final: '\%\text{Mg} \approx 47{,}1\%'
result: 'Stop zawiera ok. $47{,}1\%$ magnezu i $52{,}9\%$ glinu.'
```

```derivation
title: 'Przykład 2 – Reakcja sodu z wodą i stężenie procentowe powstałego roztworu'
intro: 'Do $195{,}6\ \text{g}$ wody wrzucono kawałek sodu o masie $4{,}60\ \text{g}$. Oblicz stężenie procentowe otrzymanego roztworu $\text{NaOH}$ (pomiń parowanie wody). Przyjmij $M_{\text{Na}} = 23{,}0\ \text{g/mol}$, $M_{\text{NaOH}} = 40{,}0\ \text{g/mol}$, $M_{\text{H}_2} = 2{,}0\ \text{g/mol}$.'
task: 'c_p(\text{NaOH})\ \text{po reakcji}\ 4{,}60\ \text{g}\ \text{Na}\ \text{z}\ 195{,}6\ \text{g}\ \text{H}_2\text{O}'
idea: 'Oblicz masę powstałego $\text{NaOH}$ oraz masę uchodzącego z naczynia gazowego $\text{H}_2$ – tę drugą musisz odjąć od sumy mas substratów, aby uzyskać masę końcowego roztworu!'
steps:
  - label: 'Krok 1 – Równanie reakcji i liczba moli sodu'
    eq: '2\text{Na} + 2\text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2\uparrow'
    op: 'Obliczamy liczbę moli sodu'
  - eq: 'n(\text{Na}) = \frac{4{,}60\ \text{g}}{23{,}0\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Wyznaczamy liczbę moli i masę $\text{NaOH}$ oraz $\text{H}_2$'
  - label: 'Krok 2 – Masy produktów'
    eq: 'n(\text{NaOH}) = 0{,}20\ \text{mol} \implies m(\text{NaOH}) = 0{,}20\ \text{mol} \cdot 40{,}0\ \frac{\text{g}}{\text{mol}} = 8{,}00\ \text{g}'
    op: 'Wyznaczamy masę wodoru, który opuścił zlewkę'
  - eq: 'n(\text{H}_2) = \frac{1}{2} \cdot 0{,}20\ \text{mol} = 0{,}10\ \text{mol} \implies m(\text{H}_2) = 0{,}10\ \text{mol} \cdot 2{,}0\ \frac{\text{g}}{\text{mol}} = 0{,}20\ \text{g}'
    op: 'Obliczamy masę roztworu końcowego'
    why: 'Zgodnie z prawem zachowania masy gazowy wodór ulatnia się z układu otwartego, więc nie wchodzi w skład masy roztworu.'
  - label: 'Krok 3 – Masa roztworu i stężenie procentowe'
    eq: 'm_{\text{r}} = m(\text{H}_2\text{O}) + m(\text{Na}) - m(\text{H}_2) = 195{,}6\ \text{g} + 4{,}60\ \text{g} - 0{,}20\ \text{g} = 200{,}0\ \text{g}'
    op: 'Obliczamy $c_p$'
  - eq: 'c_p = \frac{m(\text{NaOH})}{m_{\text{r}}} \cdot 100\% = \frac{8{,}00\ \text{g}}{200{,}0\ \text{g}} \cdot 100\% = 4{,}0\%'
final: 'c_p(\text{NaOH}) = 4{,}0\%'
```

## 6. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Regeneracja powietrza w łodzi podwodnej'
prompt: 'Nadtlenek sodu $\text{Na}_2\text{O}_2$ pochłania wydychany $\text{CO}_2$ i uwalnia tlen. Oblicz, jaką objętość tlenu (w warunkach normalnych) można otrzymać z $390\ \text{g}$ technicznego nadtlenku sodu zawierającego $80\%$ czystego $\text{Na}_2\text{O}_2$ ($M_{\text{Na}_2\text{O}_2} = 78{,}0\ \text{g/mol}$, $V_m = 22{,}4\ \text{dm}^3/\text{mol}$).'
hint: 'Najpierw oblicz masę czystego $\text{Na}_2\text{O}_2$, następnie zapisz zbilansowane równanie reakcji z $\text{CO}_2$ i sprawdź stosunek molowy $\text{Na}_2\text{O}_2 : \text{O}_2$.'
idea: 'Z $2\ \text{moli}\ \text{Na}_2\text{O}_2$ powstaje $1\ \text{mol}\ \text{O}_2$. Przelicz masę czystego nadtlenku na mole, a potem na objętość gazu.'
steps:
  - eq: 'm(\text{Na}_2\text{O}_2) = 390\ \text{g} \cdot 0{,}80 = 312\ \text{g}'
    op: 'Przeliczamy masę na liczbę moli'
  - eq: 'n(\text{Na}_2\text{O}_2) = \frac{312\ \text{g}}{78{,}0\ \text{g/mol}} = 4{,}00\ \text{mol}'
    op: 'Korzystamy ze stechiometrii reakcji $2\text{Na}_2\text{O}_2 + 2\text{CO}_2 \to 2\text{Na}_2\text{CO}_3 + \text{O}_2$'
  - eq: 'n(\text{O}_2) = \frac{1}{2} \cdot 4{,}00\ \text{mol} = 2{,}00\ \text{mol}'
    op: 'Obliczamy objętość tlenu w warunkach normalnych'
  - eq: 'V(\text{O}_2) = 2{,}00\ \text{mol} \cdot 22{,}4\ \frac{\text{dm}^3}{\text{mol}} = 44{,}8\ \text{dm}^3'
final: 'V(\text{O}_2) = 44{,}8\ \text{dm}^3'
```

```reveal
title: 'Zadanie 2 – Rozróżnienie wiórków magnezu i glinu'
prompt: 'Masz dwie nieopisane probówki ze srebrzystymi wiórkami: w jednej znajduje się magnez, a w drugiej glin. Zaprojektuj jednoetapowe doświadczenie z użyciem jednego odczynnika, które pozwoli jednoznacznie rozróżnić te metale. Podaj nazwę odczynnika, przewidywane obserwacje oraz zapis jonowy skrócony zachodzącej reakcji.'
hint: 'Wykorzystaj różnicę w charakterze chemicznym obu metali wobec mocnych zasad.'
answer: |
  - **Odczynnik:** wodny roztwór wodorotlenku sodu $\text{NaOH(aq)}$ (lub $\text{KOH(aq)}$).
  - **Obserwacje:** w jednej probówce wiórki metalu roztwarzają się z intensywnym wydzielaniem bezbarwnego gazu – to **glin**. W drugiej probówce brak objawów reakcji – to **magnez**.
  - **Równanie jonowe skrócone:**

  $$
  2\text{Al} + 2\text{OH}^- + 6\text{H}_2\text{O} \longrightarrow 2[\text{Al(OH)}_4]^- + 3\text{H}_2\uparrow
  $$
```

```reveal
title: 'Zadanie 3 – Reakcja glinu z kwasem i zasadą: ile moli wodoru?'
prompt: 'Dwie jednakowe próbki glinu o masie po $2{,}70\ \text{g}$ każda roztworzono całkowicie: pierwszą w nadmiarze $\text{HCl(aq)}$, a drugą w nadmiarze $\text{NaOH(aq)}$. Porównaj objętości wydzielonego wodoru (w tych samych warunkach ciśnienia i temperatury) w obu probówkach.'
hint: 'Sprawdź zmianę stopnia utlenienia glinu w obu reakcjach.'
idea: 'W obu reakcjach glin utlenia się ze stopnia $0$ do $+\text{III}$, oddając $3$ elektrony na każdy atom $\text{Al}$, więc stosunek $n(\text{Al}) : n(\text{H}_2)$ wynosi zawsze $2 : 3$.'
steps:
  - eq: 'n(\text{Al}) = \frac{2{,}70\ \text{g}}{27{,}0\ \text{g/mol}} = 0{,}10\ \text{mol}'
    op: 'Dla obu reakcji z $2\ \text{moli}\ \text{Al}$ powstają $3\ \text{mole}\ \text{H}_2$'
    why: 'Zarówno w $\text{AlCl}_3$, jak i w $\text{Na}[\text{Al(OH)}_4]$ glin ma stopień utlenienia $+\text{III}$, a redukcji ulegają atomy wodoru ze stopnia $+\text{I}$ do $0$.'
  - eq: 'n_1(\text{H}_2) = n_2(\text{H}_2) = \frac{3}{2} \cdot 0{,}10\ \text{mol} = 0{,}15\ \text{mol}'
final: 'V_1(\text{H}_2) = V_2(\text{H}_2)'
result: 'W obu probówkach wydzieli się **dokładnie taka sama objętość wodoru** (w warunkach normalnych po $3{,}36\ \text{dm}^3$).'
```

## 7. Utrwalenie – połącz i uporządkuj

```match
title: 'Połącz metal lub zjawisko z właściwym produktem albo opisem'
pairs:
  - left: 'Spalanie sodu w nadmiarze tlenu'
    right: 'Powstaje głównie nadtlenek $\text{Na}_2\text{O}_2$ ($\text{O}$ na $-\text{I}$)'
  - left: 'Spalanie potasu w nadmiarze tlenu'
    right: 'Powstaje głównie ponadtlenek $\text{KO}_2$ ($\text{O}$ na $-\frac{1}{2}$)'
  - left: 'Glin w wodnym roztworze $\text{NaOH}$'
    right: 'Roztwarza się do jonów $[\text{Al(OH)}_4]^-$ z wydzieleniem $\text{H}_2$'
  - left: 'Glin w zimnym stężonym $\text{HNO}_3$'
    right: 'Ulega pasywacji – szczelna warstewka tlenku blokuje reakcję'
  - left: 'Magnez z parą wodną w wysokiej temperaturze'
    right: 'Tworzy tlenek $\text{MgO}$ i gazowy wodór $\text{H}_2$'
```

```order
title: 'Ułóż pierwiastki według ROSNĄCEGO charakteru metalicznego'
task: 'Ustaw pierwiastki od najsłabszego do najsilniejszego charakteru metalicznego (od góry do dołu).'
items:
  - '$\text{Al}$ (grupa 13., okres 3.)'
  - '$\text{Mg}$ (grupa 2., okres 3.)'
  - '$\text{Na}$ (grupa 1., okres 3.)'
  - '$\text{K}$ (grupa 1., okres 4.)'
  - '$\text{Cs}$ (grupa 1., okres 6.)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – wiązanie metaliczne, metale grup 1 i 2, glin i pasywacja'
questions:
  - question: 'Dlaczego temperatura topnienia magnezu ($650\,^\circ\text{C}$) jest znacznie wyższa niż temperatura topnienia sodu ($98\,^\circ\text{C}$)?'
    options:
      - text: 'Kation $\text{Mg}^{2+}$ ma mniejszy promień i większy ładunek niż $\text{Na}^+$, a do morza elektronów każdy atom magnezu oddaje $2$ elektrony zamiast $1$.'
        correct: true
      - text: 'Magnez tworzy kryształ kowalencyjny, natomiast sód kryształ metaliczny.'
        feedback: 'Oba pierwiastki tworzą kryształy metaliczne z wiązaniem metalicznym.'
      - text: 'Atom magnezu ma więcej powłok elektronowych niż atom sodu.'
        feedback: 'Oba pierwiastki leżą w 3. okresie, więc ich atomy mają po $3$ powłoki elektronowe.'
      - text: 'W magnezie występują międzycząsteczkowe wiązania wodorowe.'
        feedback: 'W czystych metalach nie ma wodoru ani wiązań wodorowych.'
    explanation: 'Większa gęstość elektronowa w morzu elektronów i wyższy ładunek mniejszych kationów $\text{Mg}^{2+}$ sprawiają, że wiązanie metaliczne w magnezie jest wyraźnie silniejsze niż w sodzie.'
  - question: 'Który zestaw zawiera WYŁĄCZNIE metale ulegające pasywacji w zimnym stężonym kwasie azotowym(V)?'
    options:
      - text: '$\text{Al},\ \text{Fe},\ \text{Cr}$'
        correct: true
      - text: '$\text{Cu},\ \text{Ag},\ \text{Au}$'
        feedback: 'Miedź i srebro reagują gwałtownie ze stężonym $\text{HNO}_3$, a złoto nie reaguje z powodu wysokiego potencjału standardowego, nie pasywacji.'
      - text: '$\text{Na},\ \text{K},\ \text{Ca}$'
        feedback: 'Litowce i wapń reagują bardzo burzliwie z kwasami – nie pasywują się.'
      - text: '$\text{Zn},\ \text{Mg},\ \text{Cu}$'
        feedback: 'Żaden z tych trzech metali nie ulega pasywacji w stężonym $\text{HNO}_3$.'
    explanation: 'Trójka maturalna metali pasywujących się w zimnym stężonym $\text{HNO}_3$ (i zimnym stężonym $\text{H}_2\text{SO}_4$) to glin, żelazo i chrom.'
  - question: 'W którym z poniższych związków tlen występuje na stopniu utlenienia $-\text{I}$?'
    options:
      - text: '$\text{Na}_2\text{O}_2$'
        correct: true
      - text: '$\text{Li}_2\text{O}$'
        feedback: 'W tlenku litu $\text{Li}_2\text{O}$ tlen ma klasyczny stopień utlenienia $-\text{II}$.'
      - text: '$\text{KO}_2$'
        feedback: 'W ponadtlenku potasu $\text{KO}_2$ średni stopień utlenienia tlenu wynosi $-\frac{1}{2}$.'
      - text: '$\text{MgO}$'
        feedback: 'W tlenku magnezu tlen ma stopień utlenienia $-\text{II}$.'
    explanation: '$\text{Na}_2\text{O}_2$ to nadtlenek sodu – dwa kationy $\text{Na}^+$ równoważą anion nadtlenkowy $\text{O}_2^{2-}$, w którym każdy atom tlenu ma stopień utlenienia $-\text{I}$.'
  - question: 'Jaki jest poprawny zapis jonowy skrócony reakcji glinu z wodnym roztworem wodorotlenku potasu?'
    options:
      - text: '$2\text{Al} + 2\text{OH}^- + 6\text{H}_2\text{O} \longrightarrow 2[\text{Al(OH)}_4]^- + 3\text{H}_2\uparrow$'
        correct: true
      - text: '$\text{Al} + 3\text{OH}^- \longrightarrow \text{Al(OH)}_3\downarrow$'
        feedback: 'W tym zapisie nie zgadza się ani bilans ładunku, ani fakt, że z metalu glinu wydziela się gazowy wodór.'
      - text: '$2\text{Al} + 6\text{OH}^- \longrightarrow 2\text{Al}^{3+} + 3\text{H}_2\uparrow + 3\text{O}_2\uparrow$'
        feedback: 'W środowisku zasadowym nie powstają wolne kationy $\text{Al}^{3+}$ ani tlen.'
      - text: '$\text{Al} + \text{K}^+ + 4\text{OH}^- \longrightarrow \text{K}[\text{Al(OH)}_4]$'
        feedback: 'Jony $\text{K}^+$ są jonami obserwującymi (nie wpisujemy ich w zapisie skróconym), a poza tym brakuje wydzielającego się $\text{H}_2$.'
    explanation: 'Glin roztwarza się w mocnych zasadach z udziałem wody, tworząc aniony tetrahydroksoglinianowe $[\text{Al(OH)}_4]^-$ i gazowy wodór.'
  - question: 'Który wodorotlenek metalu grupy 2. wykazuje właściwości amfoteryczne?'
    options:
      - text: '$\text{Be(OH)}_2$'
        correct: true
      - text: '$\text{Mg(OH)}_2$'
        feedback: '$\text{Mg(OH)}_2$ ma charakter zasadowy (nie roztwarza się w nadmiarze $\text{NaOH}$).'
      - text: '$\text{Ca(OH)}_2$'
        feedback: 'Wodorotlenek wapnia ma charakter silnie zasadowy.'
      - text: '$\text{Ba(OH)}_2$'
        feedback: 'Wodorotlenek baru jest najmocniejszą zasadą w grupie 2.'
    explanation: 'W grupie 2. jedynie beryl (najmniejszy promień i najwyższa elektroujemność w grupie) tworzy tlenek $\text{BeO}$ i wodorotlenek $\text{Be(OH)}_2$ o charakterze amfoterycznym.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Wiązanie metaliczne** to bezkierunkowe oddziaływanie kationów metalu z gazem zdelokalizowanych elektronów; tłumaczy przewodnictwo, połysk, kowalność oraz wzrost $T_{\text{topn}}$ w szeregu $\text{Na} < \text{Mg} < \text{Al}$.
  - **Aktywność metali** rośnie w dół grupy i maleje z lewej na prawą w okresie; przy spalaniu w nadmiarze $\text{O}_2$ lit daje tlenek ($\text{Li}_2\text{O}$), sód nadtlenek ($\text{Na}_2\text{O}_2$), a potas ponadtlenek ($\text{KO}_2$).
  - **Glin** jest metalem lekkim i **amfoterycznym**: reaguje zarówno z kwasami nieutleniającymi ($\to \text{Al}^{3+} + \text{H}_2$), jak i z mocnymi zasadami ($\to [\text{Al(OH)}_4]^- + \text{H}_2$).
  - **Pasywacja** to powstanie szczelnej warstewki tlenku chroniącej metal: naturalna warstewka $\text{Al}_2\text{O}_3$ zabezpiecza glin na powietrzu, a zimne stężone $\text{HNO}_3$ i $\text{H}_2\text{SO}_4$ pasywują $\text{Al}$, $\text{Fe}$ oraz $\text{Cr}$.
```
