---
title: 'Klasyfikacja, wzory i nazewnictwo systematyczne związków nieorganicznych'
requirements: ["VII.1", "VII.2"]
minutes: 45
status: recenzja
goals:
  - zaklasyfikujesz dowolny związek nieorganiczny na podstawie wzoru sumarycznego lub opisu właściwości do tlenków, wodorków, wodorotlenków, kwasów albo soli (obojętnych, wodorosoli, hydroksosoli i hydratów),
  - ustalisz poprawny wzór sumaryczny na podstawie nazwy w systemie Stocka oraz w systemie stechiometrycznym IUPAC i odwrotnie,
  - rozróżnisz tlenki od nadtlenków oraz wskażesz nietypowe struktury kwasów tlenowych (np. kwasu fosforowego(III)),
  - wykonasz obliczenia stechiometryczne dla hydratów i soli złożonych.
keywords:
  - klasyfikacja związków nieorganicznych
  - nazewnictwo Stocka
  - nazewnictwo stechiometryczne
  - tlenki
  - wodorki
  - wodorotlenki
  - kwasy tlenowe i beztlenowe
  - wodorosole
  - hydroksosole
  - hydraty
---

## Jeden język dla tysięcy substancji: dlaczego chemia potrzebuje precyzyjnej systematyki?

W laboratorium obok siebie mogą stać trzy białe proszki: $\text{Na}_2\text{CO}_3$ (węglan sodu – soda kalcynowana), $\text{NaHCO}_3$ (wodorowęglan sodu – soda oczyszczona) oraz $\text{Na}_2\text{CO}_3 \cdot 10\text{H}_2\text{O}$ (dekahydrat węglanu sodu – soda krystaliczna). Dla oka wyglądają niemal identycznie, ale mają inne masy molowe, inne pH roztworów wodnych i inaczej zachowują się podczas ogrzewania. Jeśli w obliczeniu stechiometrycznym pomylisz sól bezwodną z hydratem albo sól obojętną z wodorosolą, wynik rozjedzie się nawet o kilkadziesiąt procent.

Systematyka i nazewnictwo IUPAC pełnią w chemii rolę jednoznacznego kodu: z samego wzoru odczytasz przynależność do klasy związków i przewidzisz główne typy reakcji, a z nazwy odtworzysz dokładny skład stechiometryczny cząsteczki lub jednostki formalnej kryształu.

```recap
title: Zanim zaczniesz – odśwież podstawy wzorów i nazw
prompt: Jeśli zasady budowania wzorów związków dwupierwiastkowych, kwasów i prostych soli wymagają szybkiego przypomnienia, zajrzyj do wybranych kart.
tabs:
  - label: Związki dwupierwiastkowe
    text: 'W związkach dwupierwiastkowych (np. tlenkach i chlorkach) suma ładunków formalnych musi wynosić zero: dla $\text{Al}_2\text{O}_3$ mamy $2 \cdot (+3) + 3 \cdot (-2) = 0$.'
    link: /lekcja/pp2025-sp-7-chemia/wzory-i-nazwy-dwupierwiastkowe
    linkLabel: Wróć do wzorów związków dwupierwiastkowych (klasa VII)
  - label: Kwasy i reszty kwasowe
    text: 'Liczba atomów wodoru zdolnych do odszczepienia jako $\text{H}^+$ w typowym kwasie określa ładunek (wartościowość) anionu reszty kwasowej, np. $\text{SO}_4^{2-}$ z $\text{H}_2\text{SO}_4$.'
    link: /lekcja/pp2025-sp-8-chemia/kwasy-wzory-nazwy-modele
    linkLabel: Wróć do wzorów i nazw kwasów (klasa VIII)
  - label: Budowa soli obojętnych
    text: 'Sól obojętna jest zbudowana z kationów metalu (lub kationu amonu $\text{NH}_4^+$) i anionów reszty kwasowej w najprostszym stosunku dającym ładunek wypadkowy $0$.'
    link: /lekcja/pp2025-sp-8-chemia/sole-budowa-wzory-nazwy
    linkLabel: Wróć do budowy i nazw soli (klasa VIII)
```

## Pięć głównych klas związków nieorganicznych

W chemii nieorganicznej większość substancji porządkujemy w pięć podstawowych rodzin, pamiętając przy tym o ważnych podgrupach i wyjątkach spotykanych na maturze rozszerzonej.

| Klasa związku | Wzór ogólny / cecha rozpoznawcza | Przykłady | Na co uważać na maturze? |
|---|---|---|---|
| **Tlenki** | $\text{E}_x\text{O}_y$, gdzie tlen występuje na stopniu utlenienia $-\text{II}$ | $\text{CaO}$, $\text{Fe}_2\text{O}_3$, $\text{SO}_3$, $\text{P}_4\text{O}_{10}$, $\text{Mn}_2\text{O}_7$ | $\text{Na}_2\text{O}_2$, $\text{BaO}_2$ i $\text{H}_2\text{O}_2$ to **nadtlenki** (tlen ma stopień $-\text{I}$, wiązanie $-\text{O}-\text{O}-$), a $\text{OF}_2$ to **fluorek tlenu** (tlen $+\text{II}$), a nie tlenek fluoru! |
| **Wodorki** | $\text{E}_x\text{H}_y$ lub $\text{H}_y\text{E}$ (związki dwupierwiastkowe z wodorem) | jonowe: $\text{LiH}$, $\text{NaH}$, $\text{CaH}_2$; kowalencyjne: $\text{NH}_3$, $\text{CH}_4$, $\text{H}_2\text{S}$, $\text{HCl}$ | W wodorkach metali wodór występuje jako anion wodorkowy $\text{H}^-$ (stopień utlenienia $-\text{I}$); w wodorkach niemetali wodór ma zwykle stopień $+\text{I}$. |
| **Wodorotlenki** | $\text{M}(\text{OH})_n$ (kation metalu + aniony $\text{OH}^-$) | $\text{NaOH}$, $\text{Ca}(\text{OH})_2$, $\text{Al}(\text{OH})_3$, $\text{Fe}(\text{OH})_3$, $\text{Cu}(\text{OH})_2$ | Nie każdy wodorotlenek jest zasadą! **Zasada** to wodorotlenek rozpuszczalny w wodzie ($\text{LiOH}$, $\text{NaOH}$, $\text{KOH}$, $\text{Ba}(\text{OH})_2$, $\text{Ca}(\text{OH})_2$). |
| **Kwasy** | $\text{H}_n\text{R}$ (beztlenowe) lub $\text{H}_n\text{EO}_m$ (tlenowe) | beztlenowe: $\text{HCl}$, $\text{HBr}$, $\text{HI}$, $\text{HF}$, $\text{H}_2\text{S}$, $\text{HCN}$; tlenowe: $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_4$, $\text{HClO}_4$ | Uwaga na **kwas fosforowy(III)** $\text{H}_3\text{PO}_3$ (jest **dwuprotonowy**, bo jeden atom $\text{H}$ wiąże się bezpośrednio z fosforem!) oraz **kwas fosforowy(I)** $\text{H}_3\text{PO}_2$ (jednoprotonowy). |
| **Sole** | kation metalu (lub $\text{NH}_4^+$) + anion reszty kwasowej (ew. dodatkowo $\text{H}^+$, $\text{OH}^-$ lub $\text{H}_2\text{O}$) | $\text{K}_2\text{SO}_4$, $\text{NaHCO}_3$, $\text{Cu}_2(\text{OH})_2\text{CO}_3$, $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ | Związki amonowe ($\text{NH}_4\text{Cl}$, $(\text{NH}_4)_2\text{SO}_4$) są solami mimo braku atomu metalu we wzorze! |

```callout
kind: definicja
title: 'Cztery rodzaje soli w programie rozszerzonym'
text: |
  1. **Sole obojętne (proste)** – wszystkie kwasowe atomy wodoru zostały zastąpione kationami metalu lub $\text{NH}_4^+$ i w składzie nie ma grup $\text{OH}^-$ ani wody krystalizacyjnej, np. $\text{Ca}_3(\text{PO}_4)_2$, $\text{Fe}_2(\text{SO}_4)_3$, $\text{NH}_4\text{NO}_3$.
  2. **Wodorosole (sole kwaśne)** – powstają z kwasów wieloprotonowych przez niecałkowite zastąpienie kwasowych atomów wodoru; zawierają anion z atomem wodoru, np. $\text{NaHCO}_3$, $\text{KHSO}_4$, $\text{Ca}(\text{H}_2\text{PO}_4)_2$, $\text{Na}_2\text{HPO}_4$.
  3. **Hydroksosole (sole zasadowe)** – powstają z wodorotlenków wielowodorotlenowych przez niecałkowite zastąpienie grup $\text{OH}^-$ resztami kwasowymi; obok kationu metalu i reszty kwasowej zawierają anion $\text{OH}^-$, np. $\text{Mg}(\text{OH})\text{Cl}$, $\text{Al}(\text{OH})_2\text{NO}_3$, $\text{Cu}_2(\text{OH})_2\text{CO}_3$ (malachit).
  4. **Hydraty (sole uwodnione)** – kryształy soli zawierające w sieci krystalicznej określoną stechiometrycznie liczbę cząsteczek wody krystalizacyjnej (np. $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$, $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$, $(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O}$, $\text{FeSO}_4 \cdot 7\text{H}_2\text{O}$).
```

```callout
kind: uwaga
title: 'Pułapka nazewnicza: wodorosól nie musi mieć odczynu kwasowego!'
text: |
  Historyczna nazwa „sól kwaśna” odnosi się wyłącznie do **budowy** (obecności kwasowego atomu wodoru w anionie), a nie do pH roztworu! Roztwór wodny $\text{NaHCO}_3$ ma odczyn **lekko zasadowy** ($\text{pH} \approx 8{,}3$), ponieważ hydroliza anionu $\text{HCO}_3^-$ przeważa nad jego dysocjacją kwasową. Podobnie roztwór $\text{Na}_2\text{HPO}_4$ jest zasadowy, natomiast roztwory $\text{NaHSO}_4$ i $\text{NaH}_2\text{PO}_4$ są kwasowe. Dlatego w nowoczesnej chemii zawsze używamy precyzyjnego terminu **wodorosól**.
```

## Dwa równoprawne systemy nazewnictwa: Stocka i stechiometryczny

Na maturze rozszerzonej musisz swobodnie posługiwać się dwoma systemami zalecanymi przez IUPAC (Międzynarodową Unię Chemii Czystej i Stosowanej).

### 1. System Stocka (ze stopniem utlenienia w nawiasie)

W nazwie podajemy stopień utlenienia pierwiastka cyfrą rzymską w nawiasie bezpośrednio po jego nazwie, **bez spacji** (np. `tlenek żelaza(III)`, `siarczan(VI) miedzi(II)`).

- **Kiedy NIE wpisujemy cyfry rzymskiej przy metalu?** Gdy dany metal w związkach chemicznych przyjmuje w praktyce szkolnej **jeden stały stopień utlenienia**:
  - grupa 1.: $\text{Li}, \text{Na}, \text{K}, \text{Rb}, \text{Cs}$ (zawsze $+\text{I}$),
  - grupa 2.: $\text{Be}, \text{Mg}, \text{Ca}, \text{Sr}, \text{Ba}$ (zawsze $+\text{II}$),
  - ponadto: $\text{Al}$ ($+\text{III}$), $\text{Zn}$ ($+\text{II}$), $\text{Cd}$ ($+\text{II}$), $\text{Ag}$ ($+\text{I}$).
  Piszemy więc: *chlorek sodu*, *tlenek glinu*, *azotan(V) srebra*, *siarczan(VI) cynku* – bez cyfr rzymskich przy nazwie metalu (wyjątkowo w tlenkach niemetali i w nazwach anionów tlenokwasów stopień utlenienia podajemy zawsze, np. `azotan(V)`, `siarczan(VI)`, `fosforan(V)`, `węglan` – w węglanach cyfrę `(IV)` zwykle się pomija, choć `węglan(IV)` jest również dopuszczalne).
- **Kiedy ZAWSZE wpisujemy cyfrę rzymską przy metalu?** Gdy metal tworzy związki na różnych stopniach utlenienia, np. $\text{Fe}$ ($\text{II}, \text{III}$), $\text{Cu}$ ($\text{I}, \text{II}$), $\text{Cr}$ ($\text{II}, \text{III}, \text{VI}$), $\text{Mn}$ ($\text{II}, \text{IV}, \text{VI}, \text{VII}$), $\text{Sn}$ ($\text{II}, \text{IV}$), $\text{Pb}$ ($\text{II}, \text{IV}$), $\text{Hg}$ ($\text{I}, \text{II}$).

### 2. System stechiometryczny (z przedrostkami zwielokrotniającymi)

W systemie stechiometrycznym nie podajemy stopni utlenienia, lecz **dokładną liczbę atomów lub grup** za pomocą greckich przedrostków:

`mono-` ($1$, często pomijane dla pierwszego składnika), `di-` ($2$), `tri-` ($3$), `tetra-` ($4$), `penta-` ($5$), `heksa-` ($6$), `hepta-` ($7$), `okta-` ($8$), `nona-` ($9$), `deka-` ($10$).

| Wzór | Nazwa w systemie Stocka | Nazwa stechiometryczna |
|---|---|---|
| $\text{CO}$ | tlenek węgla(II) | tlenek węgla (monotlenek węgla) |
| $\text{CO}_2$ | tlenek węgla(IV) | ditlenek węgla |
| $\text{N}_2\text{O}_5$ | tlenek azotu(V) | pentatlenek diazotu |
| $\text{P}_4\text{O}_{10}$ | tlenek fosforu(V) | dekatlenek tetrafosforu |
| $\text{Fe}_3\text{O}_4$ | tlenek żelaza(II) diżelaza(III) (mieszany) | tetratlenek triżelaza |
| $\text{Cr}_2\text{O}_3$ | tlenek chromu(III) | tritlenek dichromu |
| $\text{SF}_6$ | fluorek siarki(VI) | heksafluorek siarki |

Zwróć uwagę na przewagę systemu stechiometrycznego dla tlenków o budowie dimerów lub mieszanych stopniach utlenienia: nazwa **tlenek fosforu(V)** nie rozróżnia wzoru empirycznego $\text{P}_2\text{O}_5$ od rzeczywistej cząsteczki $\text{P}_4\text{O}_{10}$, natomiast **dekatlenek tetrafosforu** jednoznacznie wskazuje wzór $\text{P}_4\text{O}_{10}$. Podobnie **tetratlenek triżelaza** od razu koduje magnetyt $\text{Fe}_3\text{O}_4$.

### Nazewnictwo kwasów tlenowych, wodorosoli, hydroksosoli i hydratów

1. **Kwasy tlenowe i przedrostki `orto-`, `meta-`, `di-`**:
   - Dla tej samej wartościowości pierwiastka centralnego mogą istnieć różne kwasy różniące się stopniem uwodnienia tlenku:
     - $\text{H}_3\text{PO}_4$ – kwas fosforowy(V) (ortofosforowy(V)),
     - $\text{HPO}_3$ – kwas metafosforowy(V),
     - $\text{H}_4\text{P}_2\text{O}_7$ – kwas difosforowy(V) (pirofosforowy(V)),
     - $\text{H}_2\text{CrO}_4$ – kwas chromowy(VI) $\to$ anion $\text{CrO}_4^{2-}$ (chromian(VI)),
     - $\text{H}_2\text{Cr}_2\text{O}_7$ – kwas dichromowy(VI) $\to$ anion $\text{Cr}_2\text{O}_7^{2-}$ (dichromian(VI)),
     - $\text{H}_2\text{S}_2\text{O}_3$ – kwas tiosiarczanowy (tiosiarczany $\text{S}_2\text{O}_3^{2-}$, gdzie jeden atom tlenu z $\text{SO}_4^{2-}$ zastąpiono atomem siarki).
2. **Wodorosole**: przed nazwą anionu reszty kwasowej dodajemy `wodoro-` (jeden atom $\text{H}$ w anionie) lub `diwodoro-` (dwa atomy $\text{H}$ w anionie):
   - $\text{NaHCO}_3$ – wodorowęglan sodu (anion $\text{HCO}_3^-$ o ładunku $1-$),
   - $\text{Ca}(\text{H}_2\text{PO}_4)_2$ – diwodorofosforan(V) wapnia (anion $\text{H}_2\text{PO}_4^-$ o ładunku $1-$),
   - $\text{K}_2\text{HPO}_4$ – wodorofosforan(V) potasu (anion $\text{HPO}_4^{2-}$ o ładunku $2-$),
   - $\text{NaHS}$ – wodorosiarczek sodu (anion $\text{HS}^-$ o ładunku $1-$).
3. **Hydroksosole**: przed nazwą anionu kwasowego dodajemy człon `hydrokso-` / `dihydrokso-` (w starszym zapisie spotyka się też *zasadowy węglan miedzi(II)*):
   - $\text{Mg}(\text{OH})\text{Cl}$ – chlorek wodorotlenek magnezu lub hydroksochlorek magnezu,
   - $\text{Al}(\text{OH})\text{Cl}_2$ – dichlorek wodorotlenek glinu (hydroksodichlorek glinu),
   - $\text{Cu}_2(\text{OH})_2\text{CO}_3$ – diwodorotlenek węglan dimiedzi(II) (dihydroksowęglan miedzi(II), minerał malachit).
4. **Hydraty**: stosujemy nazewnictwo proporcji stechiometrycznej `– woda (m/n)` lub klasyczny przedrostek przed słowem `hydrat`:
   - $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ – pentahydrat siarczanu(VI) miedzi(II) albo siarczan(VI) miedzi(II) – woda (1/5),
   - $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ – dihydrat siarczanu(VI) wapnia (gips krystaliczny),
   - $(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O}$ (lub $\text{CaSO}_4 \cdot \frac{1}{2}\text{H}_2\text{O}$) – hemihydrat (półwodzian) siarczanu(VI) wapnia albo siarczan(VI) wapnia – woda (2/1) (gips palony).

## Bilans ładunków w wodorosolach i hydroksosolach

Wzór każdej soli – także wodorosoli i hydroksosoli – wynika z jednej zasady: kryształ jest elektrycznie obojętny. Sprawdź to na solach z tej lekcji, zanim przejdziesz do przykładów.

```scene
model: chemia/sole-skladanka
title: 'Wodorosole i hydroksosole: bilans ładunków daje wzór'
caption: 'Po lewej kationy metalu, po prawej aniony: reszta wieloatomowa w przerywanej obwódce z ładunkiem całej grupy. Mała biała kulka w anionie to atom wodoru, który został z kwasu. Wzór i nazwa pojawiają się, gdy suma ładunków wynosi zero. Rozmiary drobin są umowne.'
height: 520
markers: false
params: { widok: skladanka, krzyz: false, etap: 5, metal: na, reszta: hco3, oh: 0 }
controls:
  - id: metal
    label: Kation
    type: choice
    options: [{ value: na, label: 'Na⁺' }, { value: k, label: 'K⁺' }, { value: ca, label: 'Ca²⁺' }, { value: mg, label: 'Mg²⁺' }, { value: al, label: 'Al³⁺' }, { value: fe, label: 'Fe³⁺' }, { value: cu, label: 'Cu²⁺' }]
  - id: reszta
    label: Anion reszty kwasowej
    type: choice
    options: [{ value: hco3, label: 'HCO₃⁻' }, { value: hso4, label: 'HSO₄⁻' }, { value: hso3, label: 'HSO₃⁻' }, { value: h2po4, label: 'H₂PO₄⁻' }, { value: cl, label: 'Cl⁻' }, { value: no3, label: 'NO₃⁻' }, { value: co3, label: 'CO₃²⁻' }]
  - id: oh
    label: Aniony OH⁻ (hydroksosól)
    type: choice
    options: [{ value: 0, label: 'brak' }, { value: 1, label: '1' }, { value: 2, label: '2' }]
  - { id: buduj, label: Układam samodzielnie, type: toggle, value: false }
steps:
  - title: 'Wodorosól: NaHCO₃'
    text: 'Kwas węglowy $\text{H}_2\text{CO}_3$ oddał tylko jeden proton. W anionie $\text{HCO}_3^-$ został atom wodoru (biała kulka), a ładunek całej grupy wynosi $1-$. Jeden kation $\text{Na}^+$ wystarcza: $\text{NaHCO}_3$, wodorowęglan sodu.'
    state: { metal: na, reszta: hco3, oh: 0, buduj: false }
  - title: 'Dwa aniony na jeden kation: Ca(H₂PO₄)₂'
    text: 'Z $\text{H}_3\text{PO}_4$ odszedł jeden proton, więc anion $\text{H}_2\text{PO}_4^-$ ma ładunek $1-$. Kation $\text{Ca}^{2+}$ potrzebuje dwóch takich anionów – stąd nawias i indeks $2$. Przedrostek „diwodoro-” liczy atomy wodoru w anionie, a nie aniony we wzorze.'
    state: { metal: ca, reszta: h2po4, oh: 0, buduj: false }
    focus: bilans
  - title: 'Ten sam anion przy Fe³⁺'
    text: 'Przy kationie $\text{Fe}^{3+}$ ładunek $3+$ równoważą trzy aniony $\text{H}_2\text{PO}_4^-$. Tak powstaje wzór $\text{Fe}(\text{H}_2\text{PO}_4)_3$ z przykładu 1a poniżej.'
    state: { metal: fe, reszta: h2po4, oh: 0, buduj: false }
  - title: 'Hydroksosól: Mg(OH)Cl'
    text: 'W hydroksosoli obok reszty kwasowej jest anion $\text{OH}^-$. Ładunek $\text{Mg}^{2+}$ równoważą razem jeden $\text{OH}^-$ i jeden $\text{Cl}^-$: $(-1) + (-1) = -2$. We wzorze grupa OH stoi w nawiasie zaraz po metalu.'
    state: { metal: mg, reszta: cl, oh: 1, buduj: false }
  - title: 'Malachit: Cu₂(OH)₂CO₃'
    text: 'Dwa aniony $\text{OH}^-$ i jeden $\text{CO}_3^{2-}$ dają razem ładunek $-4$. Jeden kation $\text{Cu}^{2+}$ to za mało – potrzeba dwóch, bo $2 \cdot (+2) = +4$. Ten sam rachunek prowadzi przykład 1c.'
    state: { metal: cu, reszta: co3, oh: 2, buduj: false }
    focus: bilans
  - title: 'Twoja kolej: wodorosiarczan(IV) wapnia'
    text: 'Przyciskami w scenie dobierz liczbę kationów $\text{Ca}^{2+}$ i anionów $\text{HSO}_3^-$, aż suma ładunków wyniesie zero. Potem porównaj wynik z przykładem 1b.'
    state: { metal: ca, reszta: hso3, oh: 0, buduj: true }
parts:
  - id: kation
    name: Kationy metalu
    text: 'Ładunek kationu metalu jest równy jego stopniowi utlenienia ($\text{Na}^+$, $\text{Ca}^{2+}$, $\text{Fe}^{3+}$).'
  - id: anion
    name: Aniony
    text: 'Reszta kwasowa z kwasu wieloprotonowego może zachować atomy wodoru ($\text{HCO}_3^-$, $\text{H}_2\text{PO}_4^-$) – każdy zatrzymany proton zmniejsza ładunek anionu o $1$. W hydroksosolach dochodzą aniony $\text{OH}^-$.'
  - id: bilans
    name: Bilans ładunków
    text: 'Suma ładunków wszystkich kationów i anionów w jednostce wzoru musi wynosić $0$.'
  - id: wzor
    name: Wzór
    text: 'Najmniejsze liczby jonów, które dają sumę ładunków zero. Wieloatomowa reszta wzięta kilka razy stoi w nawiasie, a grupa OH w hydroksosoli – w nawiasie zaraz po metalu.'
  - id: nazwa
    name: Nazwa
    text: 'Przedrostki „wodoro-”, „diwodoro-” mówią, ile atomów wodoru ma anion; „hydrokso-”, „dihydrokso-” – ile jest anionów $\text{OH}^-$. Cyfra rzymska stoi tylko przy metalu o zmiennym stopniu utlenienia.'
```

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Ustalanie wzorów wodorosoli i hydroksosoli z bilansu ładunków'
intro: 'Zapisz wzory sumaryczne: a) diwodorofosforanu(V) żelaza(III), b) wodorosiarczanu(IV) wapnia, c) dihydroksowęglanu miedzi(II) (malachitu).'
parts:
  - label: 'a) diwodorofosforan(V) żelaza(III)'
    idea: 'Wyznacz ładunek anionu wodorosolnego, odejmując od $3$ (liczby atomów $\text{H}$ w $\text{H}_3\text{PO}_4$) liczbę atomów wodoru pozostawionych w anionie.'
    steps:
      - eq: '\text{H}_3\text{PO}_4 \longrightarrow \text{H}^+ + \text{H}_2\text{PO}_4^-'
        op: 'Odszczepienie jednego jonu $\text{H}^+$ daje anion $\text{H}_2\text{PO}_4^-$'
        why: 'Przedrostek „diwodoro-” oznacza dwa atomy $\text{H}$ pozostające w anionie; utrata jednego protonu z obojętnej cząsteczki daje ładunek $1-$.'
      - eq: '1 \cdot (+3) + 3 \cdot (-1) = 0'
        op: 'Dobieramy kation $\text{Fe}^{3+}$ i aniony $\text{H}_2\text{PO}_4^-$'
    final: '\text{Fe}(\text{H}_2\text{PO}_4)_3'
  - label: 'b) wodorosiarczan(IV) wapnia'
    idea: 'Kwas siarkowy(IV) ma wzór $\text{H}_2\text{SO}_3$, więc po odszczepieniu jednego $\text{H}^+$ powstaje anion $\text{HSO}_3^-$.'
    steps:
      - eq: '\text{H}_2\text{SO}_3 \longrightarrow \text{H}^+ + \text{HSO}_3^-'
        op: 'Ustalamy wzór i ładunek anionu wodorosiarczanowego(IV)'
      - eq: '1 \cdot (+2) + 2 \cdot (-1) = 0'
        op: 'Kation $\text{Ca}^{2+}$ wymaga dwóch anionów $\text{HSO}_3^-$'
    final: '\text{Ca}(\text{HSO}_3)_2'
  - label: 'c) dihydroksowęglan miedzi(II)'
    idea: 'W hydroksosoli suma ładunków dodatnich kationów $\text{Cu}^{2+}$ musi zrównoważyć łączny ładunek ujemny dwóch grup $\text{OH}^-$ i jednego anionu $\text{CO}_3^{2-}$.'
    steps:
      - eq: 'q_{\text{anionów}} = 2 \cdot (-1) + 1 \cdot (-2) = -4'
        op: 'Sumujemy ładunki obu rodzajów anionów'
        why: 'Człon „dihydrokso-” wskazuje $2$ jony $\text{OH}^-$ (razem $-2$), a węglan to $1$ jon $\text{CO}_3^{2-}$ (ładunek $-2$).'
      - eq: 'x \cdot (+2) + (-4) = 0 \implies x = 2'
        op: 'Wyznaczamy liczbę kationów $\text{Cu}^{2+}$'
    final: '\text{Cu}_2(\text{OH})_2\text{CO}_3'
```

```derivation
title: 'Przykład 2 – Nazewnictwo systematyczne z wzoru sumarycznego'
intro: 'Podaj poprawne nazwy w systemie Stocka (a dla tlenku także w systemie stechiometrycznym) dla związków: $\text{Cr}_2(\text{SO}_4)_3$, $\text{Cl}_2\text{O}_7$, $\text{Na}_2\text{HPO}_4$ oraz $\text{Mg}(\text{OH})\text{NO}_3$.'
parts:
  - label: 'a) Cr₂(SO₄)₃'
    idea: 'Najpierw określ ładunek anionu $\text{SO}_4^{2-}$ i oblicz stopień utlenienia chromu, bo chrom ma zmienne stopnie utlenienia.'
    steps:
      - eq: '2 \cdot x + 3 \cdot (-2) = 0 \implies x = +3'
        op: 'Wyznaczamy stopień utlenienia chromu'
      - eq: '\text{SO}_4^{2-}: \quad y + 4 \cdot (-2) = -2 \implies y = +6'
        op: 'Potwierdzamy stopień utlenienia siarki w anionie'
    final: '\text{siarczan(VI) chromu(III)}'
  - label: 'b) Cl₂O₇'
    idea: 'W tlenku tlen ma stopień utlenienia $-\text{II}$, skąd odczytujesz stopień chloru; w nazwie stechiometrycznej liczą się wyłącznie indeksy $7$ i $2$.'
    steps:
      - eq: '2 \cdot x + 7 \cdot (-2) = 0 \implies x = +7'
        op: 'Obliczamy stopień utlenienia chloru'
    final: '\text{tlenek chloru(VII) / heptatlenek dichloru}'
  - label: 'c) Na₂HPO₄ i Mg(OH)NO₃'
    idea: 'Sód i magnez mają stałe stopnie utlenienia (brak cyfry rzymskiej przy metalu), natomiast przy fosforze i azocie podajemy stopień utlenienia reszty kwasowej.'
    steps:
      - eq: '\text{Na}_2\text{HPO}_4 = 2\,\text{Na}^+ + \text{HPO}_4^{2-}'
        op: 'Rozpoznajemy anion wodorofosforanowy(V)'
      - eq: '\text{Mg}(\text{OH})\text{NO}_3 = \text{Mg}^{2+} + \text{OH}^- + \text{NO}_3^-'
        op: 'Rozpoznajemy hydroksosól z grupą $\text{OH}^-$ i anionem $\text{NO}_3^-$'
    final: '\text{wodorofosforan(V) sodu; hydroksoazotan(V) magnezu}'
```

```derivation
title: 'Przykład 3 – Ustalanie wzoru hydratu z ubytku masy podczas prażenia'
task: 'm_{\text{hydratu}} = 2{,}50\text{ g}, \quad m_{\text{CuSO}_4} = 1{,}60\text{ g}, \quad \text{wzór: } \text{CuSO}_4 \cdot n\text{H}_2\text{O}'
idea: 'Kropka we wzorze hydratu nie oznacza mnożenia, lecz stosunek molowy $1 : n$ między solą bezwodną a wodą krystalizacyjną. Oblicz liczbę moli soli bezwodnej i odparowanej wody, a potem podziel je przez siebie.'
steps:
  - eq: 'm_{\text{H}_2\text{O}} = 2{,}50\text{ g} - 1{,}60\text{ g} = 0{,}90\text{ g}'
    op: 'Obliczamy masę odparowanej wody krystalizacyjnej'
  - eq: 'M_{\text{CuSO}_4} = 63{,}5 + 32{,}1 + 4 \cdot 16{,}0 = 159{,}6\ \frac{\text{g}}{\text{mol}} \approx 160\ \frac{\text{g}}{\text{mol}}'
    op: 'Wyznaczamy masę molową bezwodnego siarczanu(VI) miedzi(II)'
  - eq: 'M_{\text{H}_2\text{O}} = 2 \cdot 1{,}0 + 16{,}0 = 18{,}0\ \frac{\text{g}}{\text{mol}}'
    op: 'Wyznaczamy masę molową wody'
  - eq: 'n_{\text{CuSO}_4} = \frac{1{,}60\text{ g}}{160\ \text{g/mol}} = 0{,}010\text{ mol}'
    op: 'Obliczamy liczbę moli soli bezwodnej'
  - eq: 'n_{\text{H}_2\text{O}} = \frac{0{,}90\text{ g}}{18{,}0\ \text{g/mol}} = 0{,}050\text{ mol}'
    op: 'Obliczamy liczbę moli wody krystalizacyjnej'
  - eq: 'n = \frac{n_{\text{H}_2\text{O}}}{n_{\text{CuSO}_4}} = \frac{0{,}050\text{ mol}}{0{,}010\text{ mol}} = 5'
    op: 'Dzielimy liczbę moli wody przez liczbę moli soli'
    why: 'W wzorze $\text{CuSO}_4 \cdot n\text{H}_2\text{O}$ na $1\text{ mol}$ soli przypada dokładnie $n\text{ moli}$ wody.'
final: '\text{CuSO}_4 \cdot 5\text{H}_2\text{O}'
result: 'Badany związek to pentahydrat siarczanu(VI) miedzi(II) (siarczan(VI) miedzi(II) – woda (1/5)).'
```

## Wyjątki w budowie kwasów tlenowych: dlaczego H₃PO₃ nie tworzy soli Na₃PO₃?

Na poziomie podstawowym wystarczyło policzyć atomy wodoru we wzorze kwasu, żeby podać jego protonowość. Na poziomie rozszerzonym musisz pamiętać o ważnym wyjątku strukturalnym wśród tlenokwasów fosforu:

- W **kwasie fosforowym(V)** $\text{H}_3\text{PO}_4$ wszystkie trzy atomy wodoru łączą się z atomami tlenu (trzy grupy $-\text{OH}$), więc kwas jest **trójprotonowy** i tworzy wodorosole $\text{NaH}_2\text{PO}_4$, $\text{Na}_2\text{HPO}_4$ oraz sól obojętną $\text{Na}_3\text{PO}_4$.
- W **kwasie fosforowym(III)** $\text{H}_3\text{PO}_3$ (kwas fosfonowy) atom fosforu ma jedno wiązanie podwójne $\text{P}=\text{O}$, dwie grupy $-\text{OH}$ oraz **jeden atom wodoru połączony bezpośrednio z fosforem** ($\text{P}-\text{H}$). Ponieważ elektroujemności fosforu ($2{,}19$) i wodoru ($2{,}20$) są niemal identyczne, wiązanie $\text{P}-\text{H}$ jest praktycznie niepolarne i ten atom wodoru **nie ulega dysocjacji kwasowej**! Kwas $\text{H}_3\text{PO}_3$ jest więc **dwuprotonowy** – w reakcji z nadmiarem $\text{NaOH}$ daje sól $\text{Na}_2\text{HPO}_3$ (fosfonian sodu), a nie $\text{Na}_3\text{PO}_3$.
- Jeszcze dalej idzie **kwas fosforowy(I)** $\text{H}_3\text{PO}_2$ (kwas fosfinowy): ma dwa wiązania $\text{P}-\text{H}$ i tylko jedną grupę $-\text{OH}$, więc jest kwasem **jednoprotonowym** (tworzy wyłącznie sole typu $\text{NaH}_2\text{PO}_2$).

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Klasyfikacja podchwytliwych związków'
prompt: 'Zaklasyfikuj każdą z substancji do właściwej klasy (i podklasy, jeśli dotyczy) oraz podaj jej nazwę systematyczną: a) $\text{Na}_2\text{O}_2$, b) $\text{CaH}_2$, c) $\text{KHSO}_4$, d) $\text{Al}(\text{OH})_2\text{Cl}$, e) $\text{FeSO}_4 \cdot 7\text{H}_2\text{O}$.'
hint: 'Sprawdź stopień utlenienia tlenu w $\text{Na}_2\text{O}_2$ oraz obecność jonów $\text{H}^-$, $\text{H}^+$ w anionie, $\text{OH}^-$ i cząsteczek wody krystalizacyjnej.'
parts:
  - label: 'a) Na₂O₂'
    idea: 'Sód ma zawsze stopień utlenienia $+\text{I}$, więc tlen ma tu stopień $-\text{I}$ – to nadtlenek, a nie tlenek.'
    steps:
      - eq: '2 \cdot (+1) + 2 \cdot x = 0 \implies x = -1'
        op: 'Wyznaczamy stopień utlenienia tlenu'
    final: '\text{nadtlenek sodu (nadtlenki)}'
  - label: 'b) CaH₂'
    idea: 'Związek wapnia ($+\text{II}$) z wodorem ($-\text{I}$) to wodorek jonowy.'
    steps:
      - eq: '(+2) + 2 \cdot (-1) = 0'
        op: 'Weryfikujemy bilans ładunków'
    final: '\text{wodorek wapnia (wodorki jonowe)}'
  - label: 'c) KHSO₄'
    idea: 'Kation potasu i niecałkowicie zobojętniony anion kwasu siarkowego(VI) tworzą wodorosól.'
    steps:
      - eq: '\text{KHSO}_4 = \text{K}^+ + \text{HSO}_4^-'
        op: 'Rozpoznajemy jony składowe'
    final: '\text{wodorosiarczan(VI) potasu (wodorosól)}'
  - label: 'd) Al(OH)₂Cl'
    idea: 'Obecność dwóch grup $\text{OH}^-$ i jednego anionu $\text{Cl}^-$ przy kationie $\text{Al}^{3+}$ wskazuje na hydroksosól.'
    steps:
      - eq: '(+3) + 2 \cdot (-1) + (-1) = 0'
        op: 'Sprawdzamy elektroobojętność'
    final: '\text{dihydroksochlorek glinu / chlorek diwodorotlenek glinu (hydroksosól)}'
  - label: 'e) FeSO₄ · 7 H₂O'
    idea: 'Żelazo ma tu stopień utlenienia $+\text{II}$, a $7$ cząsteczek wody opisuje przedrostek hepta-.'
    steps:
      - eq: 'x + (-2) = 0 \implies x = +2'
        op: 'Wyznaczamy stopień utlenienia żelaza'
    final: '\text{heptahydrat siarczanu(VI) żelaza(II) (hydrat)}'
```

```reveal
title: 'Ćwiczenie 2 – Zapisywanie wzorów z nazw Stocka i stechiometrycznych'
prompt: 'Napisz wzory sumaryczne związków: a) dichromian(VI) potasu, b) diwodorofosforan(V) amonu, c) pentatlenek diwanadu, d) azotan(III) ołowiu(II), e) dekahydrat siarczanu(VI) sodu (sól Glaubera).'
hint: 'Pamiętaj, że kation amonu to $\text{NH}_4^+$, azotan(III) to $\text{NO}_2^-$, a dichromian(VI) to $\text{Cr}_2\text{O}_7^{2-}$.'
parts:
  - label: 'a) dichromian(VI) potasu'
    steps:
      - eq: '2 \cdot (+1) + (-2) = 0 \quad (\text{K}^+, \ \text{Cr}_2\text{O}_7^{2-})'
        op: 'Bilansujemy ładunki'
    final: '\text{K}_2\text{Cr}_2\text{O}_7'
  - label: 'b) diwodorofosforan(V) amonu'
    steps:
      - eq: '(+1) + (-1) = 0 \quad (\text{NH}_4^+, \ \text{H}_2\text{PO}_4^-)'
        op: 'Bilansujemy ładunki'
    final: '\text{NH}_4\text{H}_2\text{PO}_4'
  - label: 'c) pentatlenek diwanadu'
    steps:
      - eq: '\text{di-} = 2, \quad \text{penta-} = 5'
        op: 'Odczytujemy indeksy z przedrostków stechiometrycznych'
    final: '\text{V}_2\text{O}_5'
  - label: 'd) azotan(III) ołowiu(II)'
    steps:
      - eq: '(+2) + 2 \cdot (-1) = 0 \quad (\text{Pb}^{2+}, \ \text{NO}_2^-)'
        op: 'Dobieramy dwa aniony azotanowe(III)'
    final: '\text{Pb}(\text{NO}_2)_2'
  - label: 'e) dekahydrat siarczanu(VI) sodu'
    steps:
      - eq: '\text{Na}_2\text{SO}_4 \text{ oraz } \text{deka-} = 10'
        op: 'Łączymy wzór soli bezwodnej z dziesięcioma cząsteczkami wody'
    final: '\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}'
```

```reveal
title: 'Ćwiczenie 3 – Zawartość procentowa wody krystalizacyjnej w gipsie'
prompt: 'Oblicz zawartość procentową (masową) wody krystalizacyjnej w gipsie dwuwodnym $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$. Przyjmij masy molowe: $M_{\text{Ca}} = 40{,}1\ \text{g/mol}$, $M_{\text{S}} = 32{,}1\ \text{g/mol}$, $M_{\text{O}} = 16{,}0\ \text{g/mol}$, $M_{\text{H}} = 1{,}0\ \text{g/mol}$.'
hint: 'Najpierw policz masę molową całego hydratu (suma masy molowej soli bezwodnej i $2$ moli wody), a następnie podziel masę $2$ moli wody przez masę molową hydratu.'
idea: 'Ułamek masowy wody krystalizacyjnej to iloraz masy $2\text{ moli}$ wody przez masę molową całego hydratu.'
steps:
  - eq: 'M_{\text{CaSO}_4} = 40{,}1 + 32{,}1 + 4 \cdot 16{,}0 = 136{,}2\ \frac{\text{g}}{\text{mol}}'
    op: 'Obliczamy masę molową bezwodnego $\text{CaSO}_4$'
  - eq: 'M_{2\text{H}_2\text{O}} = 2 \cdot (2 \cdot 1{,}0 + 16{,}0) = 36{,}0\ \frac{\text{g}}{\text{mol}}'
    op: 'Obliczamy masę dwóch moli wody'
  - eq: 'M_{\text{hydratu}} = 136{,}2 + 36{,}0 = 172{,}2\ \frac{\text{g}}{\text{mol}}'
    op: 'Dodajemy obie masy (kropka we wzorze oznacza sumowanie mas!)'
  - eq: '\%_{\text{H}_2\text{O}} = \frac{36{,}0\text{ g/mol}}{172{,}2\text{ g/mol}} \cdot 100\% \approx 20{,}9\%'
    op: 'Wyznaczamy procent masowy wody'
final: '\%_{\text{H}_2\text{O}} \approx 20{,}9\%'
```

## Utrwalenie: dopasuj klasy i poćwicz fiszki

```match
title: 'Dopasuj wzór związku do właściwej klasy (lub podklasy)'
pairs:
  - left: '$\text{Na}_2\text{O}_2$'
    right: 'nadtlenek (tlen na stopniu $-\text{I}$)'
  - left: '$\text{Ca}(\text{H}_2\text{PO}_4)_2$'
    right: 'wodorosól kwasu trójprotonowego'
  - left: '$\text{Cu}_2(\text{OH})_2\text{CO}_3$'
    right: 'hydroksosól (sól zasadowa)'
  - left: '$\text{NaH}$'
    right: 'wodorek jonowy'
  - left: '$\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$'
    right: 'hydrat (sól uwodniona)'
  - left: '$\text{NH}_4\text{NO}_3$'
    right: 'sól obojętna (amonowa)'
```

```flashcards
title: 'Fiszki maturalne – nazwy i wzory, które trzeba znać z pamięci'
cards:
  - front: '$\text{KMnO}_4$'
    back: 'manganian(VII) potasu (dawniej nadmanganian potasu)'
  - front: '$\text{K}_2\text{MnO}_4$'
    back: 'manganian(VI) potasu (zielona sól, nie mylić z fioletowym $\text{KMnO}_4$!)'
  - front: '$\text{K}_2\text{Cr}_2\text{O}_7$'
    back: 'dichromian(VI) potasu (pomarańczowy)'
  - front: '$\text{Na}_2\text{S}_2\text{O}_3$'
    back: 'tiosiarczan sodu'
  - front: '$\text{NaClO}$ i $\text{KClO}_3$'
    back: 'chloran(I) sodu (podchloryn) i chloran(V) potasu'
  - front: '$(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O}$'
    back: 'hemihydrat siarczanu(VI) wapnia / siarczan(VI) wapnia – woda (2/1) (gips palony)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – klasyfikacja i nazewnictwo związków nieorganicznych'
questions:
  - question: 'Która z podanych substancji NIE należy do klasy tlenków?'
    options:
      - text: '$\text{Mn}_2\text{O}_7$'
        feedback: 'W $\text{Mn}_2\text{O}_7$ tlen ma stopień utlenienia $-\text{II}$, a mangan $+\text{VII}$ – to klasyczny tlenek.'
      - text: '$\text{Fe}_3\text{O}_4$'
        feedback: 'To tlenek mieszany (tetratlenek triżelaza), w którym tlen występuje na stopniu utlenienia $-\text{II}$.'
      - text: '$\text{BaO}_2$'
        correct: true
      - text: '$\text{P}_4\text{O}_{10}$'
        feedback: 'Dekatlenek tetrafosforu jest tlenkiem kwasowym (tlen ma stopień $-\text{II}$).'
    explanation: 'Bar leży w 2. grupie, więc ma zawsze stopień utlenienia $+\text{II}$. W $\text{BaO}_2$ każdy atom tlenu ma zatem stopień utlenienia $-\text{I}$ – jest to nadtlenek baru, a nie tlenek.'
  - question: 'Która nazwa jest w pełni poprawna w systemie Stocka (bez zbędnych cyfr rzymskich)?'
    options:
      - text: 'siarczan(VI) glinu(III)'
        feedback: 'Glin ma w związkach stały stopień utlenienia $+\text{III}$, dlatego nie piszemy przy nim cyfry rzymskiej.'
      - text: 'azotan(V) miedzi(II)'
        correct: true
      - text: 'chlorek cynku(II)'
        feedback: 'Cynk ma stały stopień utlenienia $+\text{II}$, więc poprawna nazwa to po prostu chlorek cynku.'
      - text: 'wodorotlenek wapnia(II)'
        feedback: 'Wapń należy do 2. grupy (stały stopień $+\text{II}$) – nie podajemy cyfry rzymskiej.'
    explanation: 'Miedź tworzy związki na stopniach $+\text{I}$ i $+\text{II}$, więc w nazwie $\text{Cu}(\text{NO}_3)_2$ musimy zapisać „miedzi(II)”. Przy $\text{Al}$, $\text{Zn}$ i $\text{Ca}$ cyfr rzymskich nie stawiamy.'
  - question: 'Jaki jest poprawny wzór sumaryczny wodorofosforanu(V) wapnia?'
    options:
      - text: '$\text{Ca}(\text{H}_2\text{PO}_4)_2$'
        feedback: 'To diwodorofosforan(V) wapnia (dwa atomy wodoru w anionie $\text{H}_2\text{PO}_4^-$).'
      - text: '$\text{CaHPO}_4$'
        correct: true
      - text: '$\text{Ca}_2\text{HPO}_4$'
        feedback: 'Ładunki by się nie zgadzały: $2 \cdot (+2) + (-2) = +2 \ne 0$.'
      - text: '$\text{Ca}(\text{HPO}_4)_2$'
        feedback: 'Ładunki by się nie zgadzały: $(+2) + 2 \cdot (-2) = -2 \ne 0$.'
    explanation: 'Anion wodorofosforanowy(V) $\text{HPO}_4^{2-}$ ma ładunek $2-$, a kation wapnia $\text{Ca}^{2+}$ ma ładunek $2+$. Równoważą się w stosunku $1 : 1$, co daje wzór $\text{CaHPO}_4$.'
  - question: 'Jaką maksymalną liczbę kationów $\text{Na}^+$ może związać jedna cząsteczka kwasu fosforowego(III) $\text{H}_3\text{PO}_3$ w reakcji z nadmiarem $\text{NaOH}$?'
    options:
      - text: '$1$'
        feedback: 'Jednoprotonowy jest kwas fosforowy(I) $\text{H}_3\text{PO}_2$, natomiast $\text{H}_3\text{PO}_3$ ma dwie grupy $-\text{OH}$.'
      - text: '$2$'
        correct: true
      - text: '$3$'
        feedback: 'Jeden z atomów wodoru w $\text{H}_3\text{PO}_3$ jest związany bezpośrednio z fosforem ($\text{P}-\text{H}$) i nie ulega zobojętnieniu.'
      - text: '$0$, ponieważ nie reaguje z zasadami'
        feedback: '$\text{H}_3\text{PO}_3$ jest kwasem średniej mocy i reaguje z $\text{NaOH}$.'
    explanation: 'W cząsteczce $\text{H}_3\text{PO}_3$ są dwie kwaśne grupy $-\text{OH}$ oraz jedno niepolarne wiązanie $\text{P}-\text{H}$. Kwas jest dwuprotonowy i z nadmiarem zasady tworzy sól $\text{Na}_2\text{HPO}_3$.'
  - question: 'Która nazwa stechiometryczna jednoznacznie odpowiada wzorowi rzeczywistemu $\text{P}_4\text{O}_{10}$?'
    options:
      - text: 'pentatlenek difosforu'
        feedback: 'Ta nazwa odpowiada wzorowi empirycznemu $\text{P}_2\text{O}_5$, a nie rzeczywistemu dimerowi $\text{P}_4\text{O}_{10}$.'
      - text: 'tlenek fosforu(V)'
        feedback: 'To nazwa w systemie Stocka, a nie stechiometryczna.'
      - text: 'dekatlenek tetrafosforu'
        correct: true
      - text: 'tetratlenek dekafosforu'
        feedback: 'Przedrostki są zamienione miejscami – ten wzór oznaczałby $\text{P}_{10}\text{O}_4$.'
    explanation: 'Przedrostek „deka-” oznacza $10$ atomów tlenu, a „tetra-” oznacza $4$ atomy fosforu: $\text{P}_4\text{O}_{10}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Najważniejsze zasady klasyfikacji i nazewnictwa nieorganicznego'
text: |
  - Związki nieorganiczne dzielimy na pięć głównych klas: **tlenki**, **wodorki**, **wodorotlenki**, **kwasy** (beztlenowe i tlenowe) oraz **sole** (obojętne, wodorosole, hydroksosole, hydraty); pamiętaj, że nadtlenki ($\text{Na}_2\text{O}_2$, $\text{H}_2\text{O}_2$) nie są tlenkami, a sole amonowe są solami mimo braku metalu.
  - W **systemie Stocka** stopień utlenienia podajemy w nawiasie bez spacji wyłącznie dla metali o zmiennej wartościowości oraz dla pierwiastków centralnych reszt tlenokwasowych; dla pierwiastków grup 1. i 2. oraz $\text{Al}$, $\text{Zn}$, $\text{Ag}$ i $\text{Cd}$ cyfr rzymskich nie wpisujemy.
  - **System stechiometryczny** (przedrostki `di-`, `tri-`, `tetra-`, `penta-`, …, `deka-`) jednoznacznie koduje rzeczywisty wzór cząsteczkowy (np. $\text{P}_4\text{O}_{10}$ – dekatlenek tetrafosforu, $\text{Fe}_3\text{O}_4$ – tetratlenek triżelaza).
  - W **hydratach** kropka oznacza stosunek molowy soli bezwodnej do wody krystalizacyjnej – przy liczeniu masy molowej hydratu zawsze **dodajemy** masę molową soli bezwodnej i odpowiedniej wielokrotności $M_{\text{H}_2\text{O}}$.
```
