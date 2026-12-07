---
title: "Areny (benzen i toluen): delokalizacja elektronów π, wpływ kierujący podstawników i odróżnianie węglowodorów"
requirements: ["XIII.8", "XIII.9", "XIII.10"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz budowę cząsteczki benzenu (hybrydyzacja $sp^2$, zdelokalizowany sekstet elektronów $\pi$) i uzasadnisz, dlaczego benzen nie odbarwia wody bromowej ani roztworu $\text{KMnO}_4$,
  - zapiszesz równania reakcji substytucji elektrofilowej ($S_E$) benzenu (halogenowanie z $\text{FeBr}_3$, nitrowanie, sulfonowanie, alkilowanie Friedela-Craftsa) oraz reakcji spalania arenów,
  - rozróżnisz warunki bromowania toluenu w pierścień ($\text{FeBr}_3$, brak światła) oraz w łańcuch boczny ($h\nu$) i zapiszesz równanie utleniania toluenu zakwaszonym $\text{KMnO}_4$ do kwasu benzoesowego,
  - przewidzisz położenie nowego podstawnika (*orto/para* albo *meta*) na podstawie wpływu kierującego podstawników I i II rodzaju oraz zaprojektujesz doświadczenie odróżniające heksan, heks-1-en, benzen i toluen.
keywords: [benzen, toluen, areny, delokalizacja elektronów, sekstet aromatyczny, substytucja elektrofilowa, wpływ kierujący podstawników, podstawniki I rodzaju, podstawniki II rodzaju, nitrowanie, alkilowanie Friedela-Craftsa, odróżnianie węglowodorów]
---

## Cząsteczka, która złamała reguły alkenów

Wzór sumaryczny benzenu – $\text{C}_6\text{H}_6$ – sugeruje ogromny niedobór wodoru. Gdyby w sześciowęglowym pierścieniu istniały trzy zwykłe wiązania podwójne (jak w hipotetycznym „cykloheksa-1,3,5-trienie”), benzen powinien gwałtownie odbarwiać wodę bromową i roztwór $\text{KMnO}_4$, reagując w ułamku sekundy. Tymczasem w probówce z wodą bromową albo z zimnym $\text{KMnO}_4$ benzen **nie odbarwia roztworu** – pozostaje obojętny jak alkan! Co więcej, gdy już zmusimy go do reakcji z bromem wobec katalizatora, woli **podstawić** atom wodoru niż przyłączyć brom do pierścienia. Jak wygląda elektronowa tajemnica pierścienia aromatycznego?

```recap
title: Zanim zaczniesz – odśwież wiązania i testy nienasycenia
prompt: Przed przejściem do związków aromatycznych przypomnij sobie wiązanie kowalencyjne, próbę z wodą bromową oraz rozpoznawanie pierścieni w cząsteczkach organicznych.
tabs:
  - label: Wiązania kowalencyjne
    text: 'Atom węgla tworzy cztery wiązania kowalencyjne; w układach sprzężonych niezhybrydyzowane orbitale $p$ mogą nakładać się z obu stron jednocześnie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: Wróć do wiązania kowalencyjnego
  - label: Test wody bromowej
    text: 'Alkeny i alkiny natychmiast odbarwiają wodę bromową w wyniku addycji do zlokalizowanego wiązania $\pi$.'
    link: /lekcja/pp2025-sp-8-chemia/eten-i-etyn
    linkLabel: Przypomnij sobie próbę z wodą bromową
  - label: Pierścienie w przyrodzie i lekach
    text: 'Pierścień benzenowy (grupa fenylowa $-\text{C}_6\text{H}_5$) stanowi szkielet setek leków, barwników i substancji zapachowych.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/rozpoznawanie-grup-w-lekach-i-naturze
    linkLabel: Zobacz pierścienie w znanych cząsteczkach
```

## Budowa benzenu i delokalizacja elektronów π

Badania rentgenograficzne oraz termochemiczne (ciepło uwodornienia) dowiodły, że cząsteczka benzenu ($\text{C}_6\text{H}_6$) ma wyjątkowo symetryczną, płaską budowę:

1. **Hybrydyzacja i geometria:** wszystkie $6$ atomów węgla ma **hybrydyzację $sp^2$**. Tworzą one płaski sześciokąt foremny o kątach wiązań dokładnie $120^\circ$ ($12$ wiązań $\sigma$: sześć $\text{C}-\text{C}$ i sześć $\text{C}-\text{H}$).
2. **Zdelokalizowany sekstet elektronów $\pi$:** każdy z sześciu atomów węgla dysponuje jednym niezhybrydyzowanym orbitalem $2p$ prostopadłym do płaszczyzny pierścienia, obsadzonym jednym elektronem. Orbitale te nakładają się bocznie z oboma sąsiadami naraz, tworząc **wspólną, zamkniętą chmurę $6$ zdelokalizowanych elektronów $\pi$** ponad i pod płaszczyzną pierścienia.
3. **Wyrównanie długości wiązań:** wszystkie sześć wiązań $\text{C}-\text{C}$ w benzenie ma **identyczną długość** ($139\ \text{pm}$) – pośrednią między długością pojedynczego wiązania $\text{C}-\text{C}$ w alkanie ($154\ \text{pm}$) a podwójnego $\text{C}=\text{C}$ w alkenie ($134\ \text{pm}$). Dlatego kółko wpisane w sześciokąt oddaje rzeczywisty stan cząsteczki lepiej niż trzy naprzemienne kreski (wzór Kekulego).
4. **Energia stabilizacji (aromatyczności):** delokalizacja obniża energię cząsteczki o ok. $150\ \text{kJ/mol}$ względem hipotetycznego „cykloheksatrienu”. Reakcja addycji zniszczyłaby ten niezwykle trwały sekstet aromatyczny – dlatego **benzen nie ulega addycji z wodą bromową ani nie odbarwia zimnego roztworu $\text{KMnO}_4$**, lecz preferuje **substytucję**, w której układ aromatyczny zostaje zachowany!

```callout
kind: definicja
title: Związki aromatyczne (areny)
text: '**Areny** (węglowodory aromatyczne) to węglowodory zawierające co najmniej jeden pierścień benzenowy (zdelokalizowany sekstet elektronów $\pi$). Najprostsze z nich to **benzen** ($\text{C}_6\text{H}_6$) i **toluen** (metylobenzen, $\text{C}_6\text{H}_5\text{CH}_3$, szereg homologiczny benzenu: $\text{C}_n\text{H}_{2n-6}$ dla $n \ge 6$). W powietrzu palą się intensywnie **kopcącym płomieniem** z uwagi na ogromny udział masowy węgla ($92{,}3\%$ w benzenie): $2\,\text{C}_6\text{H}_6 + 15\,\text{O}_2 \to 12\,\text{CO}_2 + 6\,\text{H}_2\text{O}$ (spalanie całkowite).'
```

## Substytucja elektrofilowa (SE) w pierścieniu benzenowym

Ponieważ zdelokalizowana chmura elektronów $\pi$ jest stabilna, ale bogata w elektrony, benzen reaguje dopiero z **silnymi elektrofilami** ($\text{E}^+$), które często trzeba najpierw „wygenerować” za pomocą katalizatora (kwasu Lewisa albo stężonego kwasu). W pierwszym etapie elektrofil przyłącza się do pierścienia (tworząc przejściowy karbokation zwany kompleksem $\sigma$), ale już w drugim etapie **odszczepia się proton $\text{H}^+$**, natychmiast **odtwarzając trwały sekstet aromatyczny**!

### Cztery klasyczne reakcje SE benzenu (obowiązkowe na maturze)

1. **Bromowanie / chlorowanie pierścienia** (wymaga katalizatora $\text{FeBr}_3$ lub $\text{FeCl}_3$ – lub opiłków żelaza tworzących go *in situ* – oraz **braku światła**):

$$
\text{C}_6\text{H}_6 + \text{Br}_2 \xrightarrow{\text{FeBr}_3} \text{C}_6\text{H}_5\text{Br} + \text{HBr}\uparrow
$$

   Rola katalizatora: kwas Lewisa $\text{FeBr}_3$ silnie polaryzuje wiązanie $\text{Br}-\text{Br}$, tworząc kompleks $\text{Br}^{\delta+}-\text{Br}^{\delta-}\cdots\text{FeBr}_3$, z którego powstaje aktywny elektrofil atakujący pierścień (a po oderwaniu $\text{H}^+$ z $\text{FeBr}_4^-$ odtwarza się katalizator $\text{FeBr}_3$ i wydziela się gazowy $\text{HBr}$).

2. **Nitrowanie benzenu** (mieszanina nitrująca: **stężony $\text{HNO}_3$ + stężony $\text{H}_2\text{SO}_4$**, $T \approx 50$–$60\ ^\circ\text{C}$):

$$
\text{C}_6\text{H}_6 + \text{HNO}_3 \xrightarrow{\text{H}_2\text{SO}_4\ (\text{stęż.})} \text{C}_6\text{H}_5\text{NO}_2 + \text{H}_2\text{O}
$$

   Rola stężonego $\text{H}_2\text{SO}_4$: jest mocniejszym kwasem niż $\text{HNO}_3$, więc protonuje cząsteczkę $\text{HNO}_3$ i generuje właściwy czynnik elektrofilowy – **kation nitroniowy $\text{NO}_2^+$** ($\text{HNO}_3 + 2\,\text{H}_2\text{SO}_4 \rightleftharpoons \text{NO}_2^+ + \text{H}_3\text{O}^+ + 2\,\text{HSO}_4^-$). Produktem jest **nitrobenzen** (żółta, oleista ciecz o zapachu gorzkich migdałów, cięższa od wody i toksyczna).

3. **Alkilowanie Friedela-Craftsa** (halogenoalkan + bezwodny katalizator $\text{AlCl}_3$):

$$
\text{C}_6\text{H}_6 + \text{CH}_3\text{Cl} \xrightarrow{\text{AlCl}_3\ (\text{bezw.})} \text{C}_6\text{H}_5\text{CH}_3 + \text{HCl}\uparrow
$$

   Pozwala wprowadzić grupę alkilową (np. otrzymać toluen albo etylobenzen z benzenu).

4. **Sulfonowanie** (stężony $\text{H}_2\text{SO}_4$ na gorąco lub oleum $\text{H}_2\text{SO}_4 \cdot n\,\text{SO}_3$; elektrofilem jest $\text{SO}_3$):

$$
\text{C}_6\text{H}_6 + \text{H}_2\text{SO}_4 \xrightarrow{T} \text{C}_6\text{H}_5\text{SO}_3\text{H} + \text{H}_2\text{O} \quad (\text{kwas benzenosulfonowy})
$$

*(Uwaga: w drastycznych warunkach – pod wysokim ciśnieniem, w wysokiej temperaturze i wobec katalizatora $\text{Ni}$ lub $\text{Pt}$ – można wymusić uwodornienie benzenu do cykloheksanu: $\text{C}_6\text{H}_6 + 3\,\text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} \text{C}_6\text{H}_{12}$, a wobec silnego światła UV addycję chloru do heksachlorocykloheksanu $\text{C}_6\text{H}_6\text{Cl}_6$.)*

## Toluen: dwa oblicza jednej cząsteczki i wpływ kierujący podstawników

**Toluen** (metylobenzen, $\text{C}_6\text{H}_5-\text{CH}_3$) jest absolutnym faworytem autorów arkuszy maturalnych CKE, ponieważ łączy w jednej cząsteczce **pierścień aromatyczny** i **łańcuch boczny o charakterze alkanu**. Zmiana warunków reakcji całkowicie przestawia miejsce podstawienia!

```scene
model: chemia/benzen-kierowanie-i-toluen
title: Toluen i brom w dwóch warunkach
caption: 'Wybierz warunki reakcji. Limonkowe obwódki pokazują atomy wodoru, które zastąpi brom. Atomy H pierścienia narysowano tylko w tym widoku; kółko w sześciokącie to zdelokalizowane elektrony π.'
height: 480
markers: false
params: { widok: toluen, warunki: febr3, etap: 0 }
controls:
  - id: warunki
    label: Warunki
    type: choice
    options: [{ value: febr3, label: 'FeBr₃, ciemność' }, { value: swiatlo, label: 'światło (hν)' }]
  - { id: etap, label: Pokaż produkty, type: toggle, value: false }
steps:
  - title: Katalizator FeBr₃ – atak na pierścień
    text: 'Z katalizatorem $\text{FeBr}_3$ powstaje elektrofil, który atakuje zdelokalizowane elektrony $\pi$ pierścienia. Grupa $-\text{CH}_3$ kieruje go w pozycje *orto* (2 i 6) i *para* (4).'
    state: { warunki: febr3, etap: false }
  - title: Produkty substytucji elektrofilowej
    text: 'Powstaje mieszanina 2-bromotoluenu i 4-bromotoluenu, a z probówki uchodzi $\text{HBr}$. Pierścień zachowuje sekstet elektronów $\pi$.'
    state: { warunki: febr3, etap: true }
    focus: produkt
  - title: Światło – atak na grupę CH₃
    text: 'Bez katalizatora, w świetle $h\nu$, cząsteczka $\text{Br}_2$ rozpada się na rodniki. Rodnik $\text{Br}^\bullet$ odrywa atom H od grupy $-\text{CH}_3$ – tak jak od alkanu.'
    state: { warunki: swiatlo, etap: false }
    focus: lancuch-boczny
  - title: Bromek benzylu
    text: 'Produktem jest $\text{C}_6\text{H}_5\text{CH}_2\text{Br}$. Przejściowy rodnik benzylowy $\text{C}_6\text{H}_5\text{CH}_2^\bullet$ jest trwały, bo niesparowany elektron rozkłada się na pierścień.'
    state: { warunki: swiatlo, etap: true }
  - title: Twoja kolej
    text: 'Przełącz warunki i porównaj równania pod rysunkiem. Zapisz, czym różnią się obie reakcje: miejscem podstawienia i typem mechanizmu.'
    state: { warunki: febr3, etap: false }
parts:
  - id: pierscien
    name: Pierścień benzenowy
    text: 'Sześć atomów C $sp^2$ i zdelokalizowany sekstet elektronów $\pi$ – cel elektrofila w reakcji z $\text{FeBr}_3$.'
  - id: lancuch-boczny
    name: Grupa metylowa
    text: 'Łańcuch boczny o charakterze alkanu – ulega substytucji rodnikowej w świetle.'
  - id: produkt
    name: Produkty
    text: 'Z $\text{FeBr}_3$: 2- i 4-bromotoluen. W świetle: bromek benzylu.'
  - id: rownanie
    name: Równanie i typ reakcji
    text: 'SE – substytucja elektrofilowa, SR – substytucja rodnikowa.'
```

```callout
kind: zapamietaj
title: 'Złota reguła bromowania toluenu: katalizator kontra światło!'
text: |
  - **Katalizator ($\text{FeBr}_3$, ciemność)** $\implies$ **substytucja elektrofilowa ($S_E$) w pierścień** w pozycje *orto* (2) i *para* (4): powstaje mieszanina **2-bromotoluenu** (*o*-bromotoluenu) i **4-bromotoluenu** (*p*-bromotoluenu) + $\text{HBr}$.
  - **Światło UV ($h\nu$, bez katalizatora)** $\implies$ **substytucja rodnikowa ($S_R$) w grupę metylową**: powstaje **bromek benzylu** (bromo(fenylo)metan, $\text{C}_6\text{H}_5-\text{CH}_2\text{Br}$) + $\text{HBr}$! (Rodnik benzylowy $\text{C}_6\text{H}_5\text{CH}_2^\bullet$ jest silnie stabilizowany przez delokalizację w pierścieniu.)
```

### Utlenianie łańcucha bocznego toluenu (odróżnianie toluenu od benzenu!)

Sam pierścień benzenowy jest całkowicie odporny na działanie zakwaszonego $\text{KMnO}_4$ – nawet na gorąco. Natomiast **grupa alkilowa przyłączona do pierścienia** (niezależnie od długości – metylowa, etylowa, propylowa, pod warunkiem obecności choć jednego atomu H przy węglu benzylowym!) ulega utlenieniu gorącym zakwaszonym roztworem $\text{KMnO}_4$ do **kwasu benzoesowego** ($\text{C}_6\text{H}_5\text{COOH}$), czemu towarzyszy **odbarwienie fioletowego roztworu**!

```derivation
title: Przykład 1 – Bilans elektronowo-jonowy utleniania toluenu zakwaszonym KMnO₄
intro: 'Zapisz równania połówkowe, zbilansowane równanie jonowe skrócone oraz równanie cząsteczkowe utleniania toluenu gorącym roztworem $\text{KMnO}_4$ zakwaszonym $\text{H}_2\text{SO}_4$ do kwasu benzoesowego.'
steps:
  - label: Krok 1 – Ustalenie stopni utlenienia węgla w łańcuchu bocznym i manganu
    text: 'W grupie $-\text{CH}_3$ (wiązanie $\text{C}-\text{C}$ niepolaryzowane, trzy wiązania $\text{C}-\text{H}$) atom węgla ma stopień utlenienia $-3$. W grupie $-\text{COOH}$ (trzy wiązania z tlenem) ma stopień utlenienia $+3$.'
    eq: '\overset{-3}{\text{C}}\text{H}_3 \longrightarrow \overset{+3}{\text{C}}\text{OOH}\ (\text{oddaje } 6e^-), \qquad \overset{+7}{\text{Mn}}\text{O}_4^- \longrightarrow \overset{+2}{\text{Mn}}^{2+}\ (\text{pobiera } 5e^-)'
    op: 'Zapisujemy półreakcje utleniania i redukcji w środowisku kwasowym ($\text{H}^+$, $\text{H}_2\text{O}$)'
  - eq: '\text{C}_6\text{H}_5\text{CH}_3 + 2\,\text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_5\text{COOH} + 6\,\text{H}^+ + 6e^- \qquad |\cdot 5'
    op: 'Zapisujemy półreakcję redukcji jonu manganianowego(VII) i wyrównujemy elektrony (NWW = 30)'
  - eq: '\text{MnO}_4^- + 8\,\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O} \qquad |\cdot 6'
    op: 'Sumujemy obie półreakcje i skracamy $30\,\text{H}^+$ oraz $10\,\text{H}_2\text{O}$'
    why: 'Po lewej stronie mamy $48\,\text{H}^+$ i $10\,\text{H}_2\text{O}$, a po prawej $30\,\text{H}^+$ i $24\,\text{H}_2\text{O}$ – po redukcji zostaje $18\,\text{H}^+$ po lewej i $14\,\text{H}_2\text{O}$ po prawej.'
  - eq: '5\,\text{C}_6\text{H}_5\text{CH}_3 + 6\,\text{MnO}_4^- + 18\,\text{H}^+ \longrightarrow 5\,\text{C}_6\text{H}_5\text{COOH} + 6\,\text{Mn}^{2+} + 14\,\text{H}_2\text{O}'
    op: 'Przechodzimy do zapisu cząsteczkowego (dopisując $6\,\text{K}^+$ i $9\,\text{SO}_4^{2-}$)'
  - eq: '5\,\text{C}_6\text{H}_5\text{CH}_3 + 6\,\text{KMnO}_4 + 9\,\text{H}_2\text{SO}_4 \xrightarrow{T} 5\,\text{C}_6\text{H}_5\text{COOH} + 6\,\text{MnSO}_4 + 3\,\text{K}_2\text{SO}_4 + 14\,\text{H}_2\text{O}'
final: '5\,\text{C}_6\text{H}_5\text{CH}_3 + 6\,\text{MnO}_4^- + 18\,\text{H}^+ \longrightarrow 5\,\text{C}_6\text{H}_5\text{COOH} + 6\,\text{Mn}^{2+} + 14\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu ładunku: $6 \cdot (-1) + 18 \cdot (+1) = +12$ po lewej oraz $6 \cdot (+2) = +12$ po prawej. Podczas reakcji fioletowy roztwór odbarwia się, a po ochłodzeniu może wytrącać się biały osad słabo rozpuszczalnego w zimnej wodzie kwasu benzoesowego.'
```

### Wpływ kierujący podstawników I i II rodzaju

Gdy w pierścieniu benzenowym znajduje się już jeden podstawnik (przy pozycji `1`), wpływa on zarówno na **szybkość** kolejnej reakcji $S_E$, jak i na **miejsce** wejścia drugiego podstawnika: pozycje sąsiednie **orto** (`2, 6`), naprzeciwległą **para** (`4`) albo naprzemienne **meta** (`3, 5`).

```scene
model: chemia/benzen-kierowanie-i-toluen
title: Gdzie wejdzie drugi podstawnik
caption: 'Pierścień z podstawnikiem przy C1. Niebieskie δ− – pozycje, w których podstawnik zwiększa gęstość elektronową; różowe δ+ – pozycje, z których ją wyciąga. Przełącznik pokazuje, dokąd trafia elektrofil E⁺. Kółka gęstości są jakościowe.'
height: 500
markers: false
params: { widok: kierowanie, podstawnik: CH3, atak: false }
controls:
  - id: podstawnik
    label: Podstawnik przy C1
    type: choice
    options: [{ value: CH3, label: '–CH₃' }, { value: OH, label: '–OH' }, { value: Cl, label: '–Cl' }, { value: NO2, label: '–NO₂' }, { value: COOH, label: '–COOH' }]
  - { id: atak, label: Pokaż atak E⁺, type: toggle, value: false }
steps:
  - title: Grupa metylowa wzbogaca orto i para
    text: 'Grupa $-\text{CH}_3$ oddaje pierścieniowi trochę gęstości elektronowej. Najwięcej jej przybywa w pozycjach 2, 4 i 6 (niebieskie δ−).'
    state: { podstawnik: CH3, atak: false }
    focus: pozycje
  - title: Elektrofil idzie tam, gdzie elektronów jest więcej
    text: 'Elektrofil $\text{E}^+$ atakuje pozycje *orto* i *para*, a cały pierścień reaguje szybciej niż benzen. To podstawnik I rodzaju.'
    state: { podstawnik: CH3, atak: true }
    focus: atak
  - title: Grupa –OH – aktywacja jeszcze silniejsza
    text: 'Wolna para elektronowa tlenu wchodzi w układ $\pi$ pierścienia. Pozycje 2, 4 i 6 są tak bogate w elektrony, że fenol reaguje nawet z wodą bromową, bez katalizatora.'
    state: { podstawnik: OH, atak: true }
  - title: Grupa –NO₂ – kierowanie w meta
    text: 'Grupa nitrowa wyciąga gęstość elektronową z pierścienia, najmocniej z pozycji *orto* i *para* (różowe δ+). Najmniej zubożone zostają pozycje 3 i 5 – tam trafia $\text{E}^+$, a reakcja biegnie wolniej niż z benzenem. To podstawnik II rodzaju.'
    state: { podstawnik: NO2, atak: true }
  - title: Halogen – wyjątek
    text: 'Atom $-\text{Cl}$ silnie wyciąga elektrony (reakcja jest wolniejsza niż z benzenem), ale jego wolne pary kierują elektrofil w pozycje *orto* i *para*.'
    state: { podstawnik: Cl, atak: true }
    focus: opis
  - title: Twoja kolej
    text: 'Wybierz grupę $-\text{COOH}$. Najpierw przewidź, w które pozycje wejdzie elektrofil, a potem włącz atak $\text{E}^+$.'
    state: { podstawnik: COOH, atak: false }
parts:
  - id: pierscien
    name: Pierścień benzenowy
    text: 'Sześć równocennych atomów C – dopóki nie ma podstawnika, każda pozycja jest tak samo dobra.'
  - id: podstawnik
    name: Pierwszy podstawnik
    text: 'Zmienia rozkład gęstości elektronowej w pierścieniu, a przez to miejsce i szybkość kolejnej substytucji.'
  - id: pozycje
    name: Pozycje orto, meta, para
    text: '*orto* – 2 i 6 (obok), *meta* – 3 i 5, *para* – 4 (naprzeciwko).'
  - id: atak
    name: Atak elektrofila
    text: 'Podstawniki I rodzaju kierują w *orto* i *para*, II rodzaju – w *meta*.'
  - id: opis
    name: Aktywacja i dezaktywacja
    text: 'Podstawnik oddający gęstość przyspiesza reakcję (aktywuje), wyciągający – spowalnia (dezaktywuje).'
```

| Typ podstawnika | Kierunek podstawienia | Wpływ na reaktywność pierścienia | Najważniejsze przykłady (CKE) | Mechanizm w skrócie |
|---|---|---|---|---|
| **I rodzaju (aktywujące)** | ***orto* i *para*** (`2`, `4`, `6`) | **zwiększają** szybkość $S_E$ (ułatwiają reakcję względem benzenu) | $-\text{OH}$, $-\text{NH}_2$, $-\text{OR}$, grupy alkilowe $-\text{CH}_3$, $-\text{C}_2\text{H}_5$ | Zwiększają gęstość elektronową w pierścieniu (szczególnie w pozycjach *o* i *p*) przez efekt mezomeryczny $+M$ lub indukcyjny $+I$. |
| **I rodzaju (wyjątek: halogeny!)** | ***orto* i *para*** (`2`, `4`, `6`) | **zmniejszają** szybkość $S_E$ (dezaktywują pierścień!) | $-\text{F}$, $-\text{Cl}$, $-\text{Br}$, $-\text{I}$ | Silnie elektroujemny atom wyciąga elektrony indukcyjnie ($-I$, stąd wolniejsza reakcja), ale wolne pary stabilizują atak w *o* i *p* ($+M$). |
| **II rodzaju (dezaktywujące)** | ***meta*** (`3`, `5`) | **zmniejszają** szybkość $S_E$ (utrudniają reakcję) | $-\text{NO}_2$, $-\text{COOH}$, $-\text{CHO}$, $-\text{SO}_3\text{H}$, $-\text{CN}$, $-\text{COCH}_3$ | Wyciągają gęstość elektronową z pierścienia (szczególnie z pozycji *o* i *p*), więc stosunkowo najmniej zubożone pozostają pozycje *meta*. |

```callout
kind: wskazowka
title: 'Jak nie pomylić kolejności reakcji przy syntezie 3-bromonitrobenzenu i 4-bromonitrobenzenu?'
text: |
  Kolejność wprowadzania podstawników do benzenu **decyduje o izomerze**:
  - Chcesz otrzymać **1-bromo-4-nitrobenzen** (*para*)? Najpierw **bromuj** benzen (atom $-\text{Br}$ kieruje w *orto/para*), a potem **nitruj** bromobenzen!
  - Chcesz otrzymać **1-bromo-3-nitrobenzen** (*meta*)? Najpierw **nitruj** benzen (grupa $-\text{NO}_2$ kieruje w *meta*), a dopiero potem **bromuj** nitrobenzen wobec $\text{FeBr}_3$!
```

## Obowiązkowe doświadczenie: odróżnianie alkanów, alkenów i arenów

W pracowni (obowiązkowe doświadczenie nr 25 podstawy programowej, wymaganie **XIII.10**) możemy rozróżnić cztery bezbarwne, nierozpuszczalne w wodzie ciecze o zbliżonym wyglądzie – **heksan** (alkan), **heks-1-en** (alken), **benzen** (aren) i **toluen** (alkiloaren) – za pomocą dwóch klasycznych odczynników: **wody bromowej** oraz **zakwaszonego $\text{KMnO}_4$**.

Sprawdź w pracowni, jak cztery ciecze reagują z każdym odczynnikiem z tabeli poniżej.

```scene
model: chemia/benzen-odroznianie-weglowodorow
title: Cztery bezbarwne ciecze i pięć prób
caption: 'Wybierz odczynnik i kliknij przycisk w scenie. Przy wodzie bromowej i KMnO₄ górna warstwa to węglowodór (nie miesza się z wodą). W próbach z bromem u wylotu probówki wisi wilgotny papierek wskaźnikowy. Kliknij probówkę, żeby zobaczyć typ reakcji i równanie.'
height: 520
markers: false
params: { odczynnik: bromowa, dodano: false, probowka: 0 }
controls:
  - id: odczynnik
    label: Odczynnik
    type: choice
    options: [{ value: bromowa, label: woda bromowa }, { value: kmno4-zimny, label: 'KMnO₄/H⁺ na zimno' }, { value: kmno4-goracy, label: 'KMnO₄/H⁺ na gorąco' }, { value: febr3, label: 'Br₂ + FeBr₃' }, { value: swiatlo, label: 'Br₂ + światło' }]
  - id: probowka
    label: Szczegóły
    type: choice
    value: 0
    options: [{ value: 1, label: heksan }, { value: 2, label: heks-1-en }, { value: 3, label: benzen }, { value: 4, label: toluen }]
steps:
  - title: Woda bromowa w ciemności
    text: 'Do czterech probówek dodajemy wodę bromową i wstrząsamy. Odbarwia się tylko probówka z heks-1-enem – addycja do wiązania $\text{C}=\text{C}$.'
    state: { odczynnik: bromowa, dodano: true, probowka: 2 }
    focus: obserwacje
  - title: Ekstrakcja to nie reakcja
    text: 'W heksanie, benzenie i toluenie brom przechodzi z wody do górnej warstwy węglowodoru – górna warstwa się barwi, dolna blednie. Bromu nie ubyło, więc to nie jest odbarwienie.'
    state: { odczynnik: bromowa, dodano: true, probowka: 3 }
    focus: probowki
  - title: KMnO₄ na gorąco wyławia toluen
    text: 'Zakwaszony $\text{KMnO}_4$ na gorąco odbarwia się z heks-1-enem i z toluenem: grupa $-\text{CH}_3$ utlenia się do $-\text{COOH}$. Benzen i heksan się nie utleniają.'
    state: { odczynnik: kmno4-goracy, dodano: true, probowka: 4 }
    focus: opis
  - title: Brom z FeBr₃ – benzen kontra heksan
    text: 'Z $\text{Br}_2$ i $\text{FeBr}_3$ w ciemności benzen i toluen odbarwiają brom, a wydzielany $\text{HBr}$ barwi wilgotny papierek na czerwono. Heksan bez światła nie reaguje.'
    state: { odczynnik: febr3, dodano: true, probowka: 3 }
  - title: Brom w świetle
    text: 'W świetle reagują heksan i toluen (substytucja rodnikowa, papierek czerwienieje), heks-1-en przyłącza brom bez $\text{HBr}$, a benzen zostaje bez zmian.'
    state: { odczynnik: swiatlo, dodano: true, probowka: 1 }
  - title: Twoja kolej
    text: 'Wybierz zakwaszony $\text{KMnO}_4$ na zimno i kliknij przycisk w scenie. Która ciecz odbarwi roztwór i dlaczego tylko ona?'
    state: { odczynnik: kmno4-zimny, dodano: false, probowka: 0 }
parts:
  - id: probowki
    name: Probówki
    text: 'Heksan, heks-1-en, benzen i toluen – bezbarwne, nie mieszają się z wodą i są od niej lżejsze.'
  - id: obserwacje
    name: Obserwacje
    text: 'Odbarwienie oznacza, że odczynnik przereagował. Przy wodzie bromowej odróżniaj je od ekstrakcji bromu do górnej warstwy.'
  - id: opis
    name: Typ reakcji i równanie
    text: 'Dla klikniętej probówki: typ reakcji (AE, SE, SR, utlenianie) i równanie albo powód braku reakcji.'
```

### Tabela diagnostyczna: heksan, heks-1-en, benzen i toluen

| Próba doświadczalna | **Heksan** (alkan) | **Heks-1-en** (alken) | **Benzen** (aren) | **Toluen** (alkiloaren) |
|---|---|---|---|---|
| **1. Woda bromowa (w ciemności, $20\ ^\circ\text{C}$)** | brak odbarwienia (ekstrakcja $\text{Br}_2$ do warstwy górnej) | **natychmiastowe odbarwienie** (addycja $A_E$) | brak odbarwienia (ekstrakcja $\text{Br}_2$ do warstwy górnej) | brak odbarwienia (ekstrakcja $\text{Br}_2$ do warstwy górnej) |
| **2. Zakwaszony $\text{KMnO}_4$ na zimno ($20\ ^\circ\text{C}$)** | brak zmian | **szybkie odbarwienie** fioletowego roztworu | brak zmian | brak zmian |
| **3. Zakwaszony $\text{KMnO}_4$ na gorąco ($T$)** | brak zmian | odbarwienie | **brak zmian** | **odbarwienie** (utlenienie $-\text{CH}_3$ do $\text{C}_6\text{H}_5\text{COOH}$!) |
| **4. $\text{Br}_2$ + katalizator $\text{FeBr}_3$ (w ciemności)** | brak reakcji | addycja (nie potrzeba kat.) | **odbarwienie + wydzielanie $\text{HBr}$** (zwilżony papierek uniwersalny czerwienieje!) | **odbarwienie + wydzielanie $\text{HBr}$** |
| **5. $\text{Br}_2$ + światło UV ($h\nu$)** | **odbarwienie + $\text{HBr}$** ($S_R$) | addycja | brak reakcji $S_R$ (pierścień odporny) | **odbarwienie + $\text{HBr}$** ($S_R$ w $-\text{CH}_3$) |
| **6. Spalanie w powietrzu** | jasny, niemal niekopcący płomień | świecący, lekko kopcący płomień | **bardzo silnie kopcący płomień** (dużo sadzy) | **bardzo silnie kopcący płomień** |

```derivation
title: Przykład 2 – Jak w trzech prostych próbach zidentyfikować 4 nieopisane butelki?
intro: 'W czterech nieopisanych butelkach znajdują się: heksan, heks-1-en, benzen i toluen. Zaplanuj minimalny zestaw prób pozwalający jednoznacznie zidentyfikować każdą z tych czterech cieczy i zapisz odpowiednie obserwacje.'
steps:
  - label: Próba 1 – Woda bromowa w ciemności (wszystkie 4 próbki)
    text: 'Tylko jedna probówka odbarwia się natychmiast w temperaturze pokojowej bez wydzielania gazowego $\text{HBr}$.'
    eq: '\text{Odbarwienie w ciemności} \implies \text{heks-1-en}\ (\text{CH}_2=\text{CH}-\text{C}_4\text{H}_9)'
    op: 'Pozostałe trzy ciecze (heksan, benzen, toluen) badamy gorącym zakwaszonym KMnO₄'
  - label: Próba 2 – Zakwaszony KMnO₄ z ogrzewaniem (3 pozostałe próbki)
    text: 'Tylko alkiloaren utlenia się w grupie metylowej do kwasu benzoesowego, odbarwiając fioletowy roztwór.'
    eq: '\text{Odbarwienie }\text{MnO}_4^-/\text{H}^+\text{ na gorąco} \implies \text{toluen}\ (\text{C}_6\text{H}_5\text{CH}_3)'
    op: 'Dla ostatnich dwóch cieczy (heksan i benzen) rozróżniamy reakcją z Br₂ + FeBr₃ w ciemności albo z Br₂ wobec światła UV (lub próbą spalania)'
    why: 'Z $\text{Br}_2/\text{FeBr}_3$ w ciemności reaguje tylko benzen (odbarwienie + kwaśne pary $\text{HBr}$), natomiast z $\text{Br}_2$ wobec światła UV bez katalizatora reaguje heksan.'
  - label: Próba 3 – Brom + opiłki Fe (FeBr₃) w ciemności (2 pozostałe próbki)
    eq: '\text{Odbarwienie + }\text{HBr}\ (\text{czerwienienie wilgotnego papierka}) \implies \text{benzen}; \quad \text{brak zmian} \implies \text{heksan}'
final: '\text{Heks-1-en (Br}_2\text{ ciemność)},\ \text{toluen (KMnO}_4/\text{H}^+,\ T\text{)},\ \text{benzen (Br}_2/\text{FeBr}_3\text{)},\ \text{heksan (brak reakcji)}'
```

## Zadania maturalne i ćwiczenia utrwalające

```match
title: Połącz podstawnik w pierścieniu benzenowym z jego wpływem kierującym i aktywującym
pairs:
  - { left: '$-\text{CH}_3$ (grupa metylowa)', right: 'Podstawnik I rodzaju: kieruje w *orto/para*, **aktywuje** pierścień' }
  - { left: '$-\text{Cl}$ (atom chloru)', right: 'Podstawnik I rodzaju: kieruje w *orto/para*, ale **dezaktywuje** pierścień' }
  - { left: '$-\text{NO}_2$ (grupa nitrowa)', right: 'Podstawnik II rodzaju: kieruje w *meta*, **dezaktywuje** pierścień' }
  - { left: '$-\text{OH}$ (grupa hydroksylowa)', right: 'Podstawnik I rodzaju: kieruje w *orto/para*, **silnie aktywuje** pierścień' }
  - { left: '$-\text{COOH}$ (grupa karboksylowa)', right: 'Podstawnik II rodzaju: kieruje w *meta*, **dezaktywuje** pierścień' }
```

```reveal
title: 'Ćwiczenie 1 – Synteza izomerów: kwas 4-nitrobenzoesowy i kwas 3-nitrobenzoesowy z toluenu'
prompt: 'Mając do dyspozycji toluen oraz dowolne odczynniki nieorganiczne, zaplanuj dwie dwuetapowe syntezy prowadzące do: a) **kwasu 4-nitrobenzoesowego** (*p*-nitrobenzoesowego), b) **kwasu 3-nitrobenzoesowego** (*m*-nitrobenzoesowego). Zapisz kolejność etapów i uzasadnij ją wpływem kierującym podstawników.'
hint: 'Porównaj wpływ kierujący grupy $-\text{CH}_3$ (I rodzaju) oraz grupy $-\text{COOH}$ (II rodzaju)!'
parts:
  - label: 'a) Kwas 4-nitrobenzoesowy (izomer para)'
    task: '\text{Toluen} \longrightarrow \text{kwas 4-nitrobenzoesowy}'
    idea: 'Najpierw przeprowadź nitrowanie toluenu (grupa $-\text{CH}_3$ kieruje w *orto/para*, dając m.in. 4-nitrotoluen), a dopiero potem utlenij grupę metylową gorącym $\text{KMnO}_4/\text{H}^+$ do $-\text{COOH}$.'
    steps:
      - eq: '\text{C}_6\text{H}_5\text{CH}_3 + \text{HNO}_3 \xrightarrow{\text{H}_2\text{SO}_4\ (\text{stęż.})} p\text{-O}_2\text{N}-\text{C}_6\text{H}_4-\text{CH}_3 + \text{H}_2\text{O}\ (\text{+ izomer orto})'
        op: 'Po oddzieleniu izomeru *para* utleniamy grupę metylową'
      - eq: '5\,p\text{-O}_2\text{N}-\text{C}_6\text{H}_4-\text{CH}_3 + 6\,\text{MnO}_4^- + 18\,\text{H}^+ \xrightarrow{T} 5\,p\text{-O}_2\text{N}-\text{C}_6\text{H}_4-\text{COOH} + 6\,\text{Mn}^{2+} + 14\,\text{H}_2\text{O}'
    final: '\text{Kolejność: 1. nitrowanie, 2. utlenianie }\text{KMnO}_4/\text{H}^+'
  - label: 'b) Kwas 3-nitrobenzoesowy (izomer meta)'
    task: '\text{Toluen} \longrightarrow \text{kwas 3-nitrobenzoesowy}'
    idea: 'Odwróć kolejność! Najpierw utlenij toluen do kwasu benzoesowego (powstaje grupa $-\text{COOH}$ kierująca w *meta*), a następnie przeprowadź nitrowanie mieszaniną nitrującą.'
    steps:
      - eq: '5\,\text{C}_6\text{H}_5\text{CH}_3 + 6\,\text{MnO}_4^- + 18\,\text{H}^+ \xrightarrow{T} 5\,\text{C}_6\text{H}_5\text{COOH} + 6\,\text{Mn}^{2+} + 14\,\text{H}_2\text{O}'
        op: 'Nitrujemy kwas benzoesowy – grupa $-\text{COOH}$ kieruje $-\text{NO}_2$ w pozycję *meta*'
      - eq: '\text{C}_6\text{H}_5\text{COOH} + \text{HNO}_3 \xrightarrow{\text{H}_2\text{SO}_4\ (\text{stęż.})} m\text{-O}_2\text{N}-\text{C}_6\text{H}_4-\text{COOH} + \text{H}_2\text{O}'
    final: '\text{Kolejność: 1. utlenianie }\text{KMnO}_4/\text{H}^+\text{, 2. nitrowanie}'
```

```reveal
title: Ćwiczenie 2 – Dwa sposoby bromowania etylobenzenu
prompt: 'Zapisz równania reakcji monobromowania etylobenzenu ($\text{C}_6\text{H}_5-\text{CH}_2-\text{CH}_3$): a) z $\text{Br}_2$ w obecności $\text{FeBr}_3$ bez dostępu światła, b) z $\text{Br}_2$ pod wpływem światła UV bez katalizatora. W podpunkcie b) wskaż, przy którym atomie węgla grupy etylowej nastąpi podstawienie (wykorzystaj trwałość rodników) i podaj nazwę produktu głównego.'
hint: 'W podpunkcie b) porównaj rodnik benzylowy (II-rzędowy i sprzężony z pierścieniem!) $\text{C}_6\text{H}_5-\text{CH}^\bullet-\text{CH}_3$ z rodnikiem I-rzędowym $\text{C}_6\text{H}_5-\text{CH}_2-\text{CH}_2^\bullet$.'
parts:
  - label: 'a) Substytucja elektrofilowa (FeBr₃, brak światła)'
    task: '\text{C}_6\text{H}_5-\text{CH}_2\text{CH}_3 + \text{Br}_2 \xrightarrow{\text{FeBr}_3} \text{?}'
    idea: 'Grupa etylowa jest podstawnikiem I rodzaju, więc kieruje atom bromu do pierścienia w pozycje *orto* i *para*.'
    steps:
      - eq: '\text{C}_6\text{H}_5-\text{C}_2\text{H}_5 + \text{Br}_2 \xrightarrow{\text{FeBr}_3} o\text{- i } p\text{-Br}-\text{C}_6\text{H}_4-\text{C}_2\text{H}_5 + \text{HBr}'
    final: '\text{1-bromo-2-etylobenzen i 1-bromo-4-etylobenzen + HBr}'
  - label: 'b) Substytucja rodnikowa (światło UV)'
    task: '\text{C}_6\text{H}_5-\text{CH}_2\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{?}'
    idea: 'Substytucja biegnie przy węglu II-rzędowym sąsiadującym bezpośrednio z pierścieniem (węgiel benzylowy), gdyż rodnik $\text{C}_6\text{H}_5-\text{CH}^\bullet-\text{CH}_3$ jest silnie stabilizowany przez delokalizację w pierścieniu.'
    steps:
      - eq: '\text{C}_6\text{H}_5-\text{CH}_2-\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{C}_6\text{H}_5-\text{CHBr}-\text{CH}_3 + \text{HBr}'
    final: '\text{1-bromo-1-fenyloetan + HBr}'
```

```reveal
title: Ćwiczenie 3 – Obliczenia z wydajnością nitrowania benzenu
prompt: 'W wyniku nitrowania $39{,}0\ \text{g}$ benzenu ($M_{\text{C}_6\text{H}_6} = 78{,}0\ \text{g/mol}$) za pomocą nadmiaru mieszaniny nitrującej otrzymano $49{,}2\ \text{g}$ nitrobenzenu ($M_{\text{C}_6\text{H}_5\text{NO}_2} = 123{,}0\ \text{g/mol}$). Oblicz procentową wydajność tej reakcji.'
hint: 'Porównaj masę otrzymanego nitrobenzenu z masą teoretyczną wynikającą ze stechiometrii $1:1$.'
steps:
  - eq: 'n(\text{C}_6\text{H}_6) = \frac{39{,}0\ \text{g}}{78{,}0\ \text{g/mol}} = 0{,}50\ \text{mol}'
    op: 'Z równania $\text{C}_6\text{H}_6 + \text{HNO}_3 \xrightarrow{\text{H}_2\text{SO}_4} \text{C}_6\text{H}_5\text{NO}_2 + \text{H}_2\text{O}$ obliczamy teoretyczną masę nitrobenzenu'
  - eq: 'm_{\text{teor}}(\text{C}_6\text{H}_5\text{NO}_2) = 0{,}50\ \text{mol} \cdot 123{,}0\ \text{g/mol} = 61{,}5\ \text{g}'
    op: 'Obliczamy wydajność procentową $W$'
  - eq: 'W = \frac{49{,}2\ \text{g}}{61{,}5\ \text{g}} \cdot 100\% = 80{,}0\%'
final: 'W = 80{,}0\%'
```

## Sprawdź się

```quiz
title: Sprawdź się – benzen, toluen i odróżnianie węglowodorów
questions:
  - question: 'Dlaczego wszystkie sześć wiązań węgiel–węgiel w cząsteczce benzenu ma jednakową długość ($139\ \text{pm}$), a związek nie odbarwia wody bromowej?'
    options:
      - text: 'Ponieważ sześć elektronów z niezhybrydyzowanych orbitali $p$ tworzy wspólny, zdelokalizowany sekstet $\pi$ o dużej energii stabilizacji.'
        correct: true
      - text: 'Ponieważ wszystkie atomy węgla w benzenie mają hybrydyzację $sp^3$ i tworzą wyłącznie wiązania pojedyncze.'
        feedback: 'Wszystkie atomy węgla w benzenie mają hybrydyzację $sp^2$ (płaski sześciokąt o kątach $120^\circ$).'
      - text: 'Ponieważ benzen ma trzy sztywno zlokalizowane wiązania podwójne, które są zasłonięte przez atomy wodoru.'
        feedback: 'Gdyby wiązania $\pi$ były zlokalizowane, długości wiązań w pierścieniu byłyby naprzemiennie równe $154\ \text{pm}$ i $134\ \text{pm}$, a benzen odbarwiałby wodę bromową.'
      - text: 'Ponieważ benzen miesza się z wodą bromową w każdym stosunku i uniemożliwia kontakt z bromem.'
        feedback: 'Benzen jest niepolarny i nie rozpuszcza się w wodzie.'
    explanation: 'Delokalizacja $6$ elektronów $\pi$ wyrównuje długości wszystkich wiązań $\text{C}-\text{C}$ do $139\ \text{pm}$ i silnie stabilizuje pierścień, blokując zwykłą addycję bromu.'
  - question: 'Który produkt organiczny powstanie jako główny w reakcji **toluenu z bromem w obecności światła UV ($h\nu$), bez katalizatora**?'
    options:
      - text: 'bromo(fenylo)metan ($\text{C}_6\text{H}_5\text{CH}_2\text{Br}$, bromek benzylu)'
        correct: true
      - text: 'mieszanina 2-bromotoluenu i 4-bromotoluenu'
        feedback: 'Substytucja w pierścień (*orto/para*) wymaga katalizatora $\text{FeBr}_3$ i braku światła.'
      - text: '3-bromotoluen'
        feedback: 'Grupa metylowa nie kieruje w pozycję *meta*, a światło uruchamia substytucję rodnikową w grupie $-\text{CH}_3$.'
      - text: '1,2-dibromotoluen'
        feedback: 'Pierścień aromatyczny nie ulega addycji bromu.'
    explanation: 'Wobec światła UV bez katalizatora zachodzi substytucja rodnikowa ($S_R$) w alkilowym łańcuchu bocznym: $\text{C}_6\text{H}_5\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{C}_6\text{H}_5\text{CH}_2\text{Br} + \text{HBr}$.'
  - question: 'Jaką rolę pełni stężony kwas siarkowy(VI) podczas nitrowania benzenu mieszaniną nitrującą?'
    options:
      - text: 'Protonuje $\text{HNO}_3$, generując silny elektrofil – kation nitroniowy $\text{NO}_2^+$ (oraz wiąże powstającą wodę).'
        correct: true
      - text: 'Działa jako silny reduktor zamieniający $\text{HNO}_3$ w gazowy $\text{NO}$.'
        feedback: 'W nitrowaniu azot pozostaje na $+V$ stopniu utlenienia ($\text{NO}_2^+$), nie zachodzi redukcja.'
      - text: 'Jest źródłem atomów siarki wbudowywanych do pierścienia obok grupy nitrowej.'
        feedback: 'W temperaturze ok. $50\ ^\circ\text{C}$ zachodzi selektywne nitrowanie, bez sulfonowania pierścienia.'
      - text: 'Rozrywa homolitycznie wiązania $\text{C}-\text{H}$ w benzenie, tworząc wolne rodniki.'
        feedback: 'Nitrowanie biegnie w mechanizmie jonowym substytucji elektrofilowej ($S_E$), a nie rodnikowym.'
    explanation: 'Stężony $\text{H}_2\text{SO}_4$ jest mocniejszym kwasem niż $\text{HNO}_3$ i przekształca go w aktywny kation elektrofilowy $\text{NO}_2^+$.'
  - question: 'Który z poniższych podstawników kieruje kolejny podstawnik w pozycje *orto* i *para*, ale **dezaktywuje** (spowalnia) substytucję elektrofilową w pierścieniu?'
    options:
      - text: 'atom chloru ($-\text{Cl}$)'
        correct: true
      - text: 'grupa hydroksylowa ($-\text{OH}$)'
        feedback: 'Grupa $-\text{OH}$ kieruje w *orto/para* i bardzo silnie **aktywuje** pierścień.'
      - text: 'grupa nitrowa ($-\text{NO}_2$)'
        feedback: 'Grupa $-\text{NO}_2$ dezaktywuje pierścień, ale kieruje w pozycję ***meta***.'
      - text: 'grupa metylowa ($-\text{CH}_3$)'
        feedback: 'Grupa $-\text{CH}_3$ kieruje w *orto/para* i **aktywuje** pierścień.'
    explanation: 'Halogeny ($-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$) stanowią znany wyjątek wśród podstawników I rodzaju: kierują *orto/para*, lecz przez silny efekt indukcyjny ($-I$) spowalniają reakcję $S_E$.'
  - question: 'Który zestaw odczynników pozwala w jednej prostej próbie odróżnić **benzen** od **toluenu**?'
    options:
      - text: 'gorący, zakwaszony kwasem siarkowym(VI) roztwór $\text{KMnO}_4$'
        correct: true
      - text: 'woda bromowa w temperaturze pokojowej bez światła i katalizatora'
        feedback: 'Ani benzen, ani toluen nie odbarwiają wody bromowej w ciemności.'
      - text: 'zimny, obojętny roztwór $\text{KMnO}_4$'
        feedback: 'Utlenienie łańcucha bocznego toluenu wymaga zakwaszenia i ogrzewania – na zimno oba związki nie reagują.'
      - text: 'roztwór $\text{NaOH}$ w temperaturze pokojowej'
        feedback: 'Żaden z tych węglowodorów nie reaguje z wodorotlenkiem sodu.'
    explanation: 'Gorący zakwaszony roztwór $\text{KMnO}_4$ odbarwia się z toluenem (utleniając grupę $-\text{CH}_3$ do kwasu benzoesowego), podczas gdy benzen nie ulega żadnej reakcji.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Benzen ($\text{C}_6\text{H}_6$)** jest płaskim pierścieniem o hybrydyzacji $sp^2$ wszystkich atomów C, równych długościach wiązań $\text{C}-\text{C}$ ($139\ \text{pm}$) i zdelokalizowanym **sekstecie elektronów $\pi$** – dlatego nie odbarwia wody bromowej ani $\text{KMnO}_4$, lecz ulega **substytucji elektrofilowej ($S_E$)**.
  - Główne reakcje $S_E$ benzenu to: **halogenowanie** ($\text{Br}_2/\text{FeBr}_3$), **nitrowanie** ($\text{HNO}_3/\text{H}_2\text{SO}_4$ stęż. przez $\text{NO}_2^+$), **alkilowanie Friedela-Craftsa** ($\text{R}-\text{Cl}/\text{AlCl}_3$) oraz **sulfonowanie**.
  - **Toluen** z $\text{Br}_2/\text{FeBr}_3$ (brak światła) ulega $S_E$ w pierścień (*orto/para*), z $\text{Br}_2/h\nu$ ulega $S_R$ w grupę metylową (do $\text{C}_6\text{H}_5\text{CH}_2\text{Br}$), a z gorącym zakwaszonym $\text{KMnO}_4$ utlenia się w łańcuchu bocznym do **kwasu benzoesowego**.
  - **Podstawniki I rodzaju** kierują w ***orto/para*** ($-\text{OH}, -\text{NH}_2, -\text{R}$ aktywują; halogeny $-\text{X}$ dezaktywują), a **podstawniki II rodzaju** ($-\text{NO}_2, -\text{COOH}, -\text{CHO}, -\text{SO}_3\text{H}$) kierują w ***meta*** i dezaktywują pierścień.
  - Cztery ciecze – **heksan, heks-1-en, benzen i toluen** – jednoznacznie odróżnisz za pomocą wody bromowej w ciemności (heks-1-en), gorącego $\text{KMnO}_4/\text{H}^+$ (toluen) oraz $\text{Br}_2/\text{FeBr}_3$ lub $\text{Br}_2/h\nu$ (benzen vs heksan).
```
