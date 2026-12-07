---
title: 'Kwasy, sole, ciągi przemian nieorganicznych i reakcje wypierania słabszych kwasów'
requirements: ["VII.7", "VII.9", "VII.10", "VII.11"]
minutes: 50
status: recenzja
goals:
  - sklasyfikujesz kwasy ze względu na skład (tlenowe i beztlenowe), moc oraz właściwości utleniające i dobierzesz metodę ich otrzymywania,
  - zapiszesz równania otrzymywania soli co najmniej dziesięcioma różnymi drogami oraz równania rozkładu termicznego wybranych soli i wodorotlenków,
  - przewidzisz przebieg reakcji wypierania kwasów słabszych, nietrwałych lub bardziej lotnych z ich soli oraz reakcji soli amonowych z zasadami,
  - zaprojektujesz wieloetapowe ciągi przemian nieorganicznych łączące pierwiastki, tlenki, wodorotlenki, kwasy i sole.
keywords:
  - klasyfikacja kwasów
  - kwasy utleniające i nieutleniające
  - metody otrzymywania soli
  - wypieranie kwasów z soli
  - rozkład termiczny soli
  - ciągi przemian nieorganicznych
  - sole amonowe
  - kwas krzemowy
---

## Dlaczego stężony H₂SO₄ wypiera z soli mocny kwas solny?

Każda osoba przygotowująca się do matury wie, że „mocniejszy kwas wypiera słabszy z jego soli” – dlatego kwas solny bez problemu wypiera kwas węglowy z marmuru $\text{CaCO}_3$. Skąd jednak bierze się laboratoryjna metoda otrzymywania chlorowodoru polegająca na polewaniu stałego $\text{NaCl}$ stężonym kwasem siarkowym(VI), skoro w roztworze wodnym $\text{HCl}$ jest mocniejszym kwasem niż $\text{H}_2\text{SO}_4$ (szczególnie w drugim stopniu dysocjacji)?

W tej lekcji uporządkujesz pełną klasyfikację kwasów, poznasz kilkanaście uniwersalnych dróg syntezy soli i zobaczysz, że o sukcesie reakcji wypierania decyduje **reguła równowagi**: reakcja zachodzi do końca wtedy, gdy produkt ucieka ze środowiska reakcji – jako słaby elektrolit, osad albo lotny gaz!

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty kwasów i soli
prompt: W ciągach przemian nieorganicznych łączysz reakcje kwasów, zasad, tlenków i soli w jeden logiczny łańcuch.
tabs:
  - label: Wzory i nazwy kwasów
    text: 'Kwasy beztlenowe nie zawierają tlenu ($\text{HCl}$, $\text{H}_2\text{S}$), a kwasy tlenowe powstają formalnie z tlenków kwasowych i wody ($\text{H}_2\text{SO}_4$, $\text{HNO}_3$, $\text{H}_3\text{PO}_4$).'
    link: /lekcja/pp2025-sp-8-chemia/kwasy-wzory-nazwy-modele
    linkLabel: Wróć do kwasów (klasa VIII)
  - label: Budowa i wzory soli
    text: 'Każda sól jest połączeniem kationu metalu (lub $\text{NH}_4^+$) z anionem reszty kwasowej o zerowym ładunku wypadkowym.'
    link: /lekcja/pp2025-sp-8-chemia/sole-budowa-wzory-nazwy
    linkLabel: Wróć do wzorów soli (klasa VIII)
  - label: Zobojętnianie kwasu zasadą
    text: 'W zapisie jonowym skróconym zobojętnianie mocnego kwasu mocną zasadą sprowadza się zawsze do $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-reakcja-zobojetniania
    linkLabel: Wróć do reakcji zobojętniania (klasa VIII)
```

## Klasyfikacja kwasów i metody ich otrzymywania

W chemii rozszerzonej oceniamy każdy kwas według **trzech kryteriów**: składu (tlenowe vs beztlenowe), mocy ($K_a$) oraz właściwości utleniających.

| Kryterium podziału | Kategoria | Najważniejsze przykłady maturalne | Kluczowa konsekwencja w reakcjach |
|---|---|---|---|
| **Skład** | Beztlenowe | $\text{HF}$, $\text{HCl}$, $\text{HBr}$, $\text{HI}$, $\text{H}_2\text{S}$, $\text{HCN}$ | Otrzymywane przez rozpuszczenie wodorku w wodzie lub wypieranie z soli (nie mają bezwodnika tlenkowego!). |
| **Skład** | Tlenowe | $\text{H}_2\text{SO}_4$, $\text{H}_2\text{SO}_3$, $\text{HNO}_3$, $\text{HNO}_2$, $\text{H}_3\text{PO}_4$, $\text{H}_2\text{CO}_3$, $\text{HClO}_4$, $\text{H}_2\text{SiO}_3$ | Większość otrzymujemy z tlenku kwasowego i wody; wyjątek to nierozpuszczalny $\text{H}_2\text{SiO}_3$ (otrzymywany przez wypieranie z krzemianów!). |
| **Moc (w wodzie)** | Mocne ($\alpha \approx 100\%$) | $\text{HCl}$, $\text{HBr}$, $\text{HI}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$ (I stopień), $\text{HClO}_4$, $\text{HClO}_3$, $\text{HMnO}_4$ | W równaniach jonowych zapisujemy je w postaci całkowicie zdysocjowanej (np. $\text{H}^+ + \text{Cl}^-$). |
| **Moc (w wodzie)** | Słabe i średniej mocy | $\text{H}_3\text{PO}_4$, $\text{HF}$, $\text{HNO}_2$, $\text{H}_2\text{SO}_3$, $\text{H}_2\text{CO}_3$, $\text{H}_2\text{S}$, $\text{HClO}$, $\text{HCN}$, $\text{H}_2\text{SiO}_3$ | W równaniach jonowych pozostawiamy je w zapisie cząsteczkowym; są łatwo wypierane ze swoich soli przez kwasy mocniejsze. |
| **Właściwości redoks** | Nieutleniające (utleniaczem jest $\text{H}^+$) | $\text{HCl}$, $\text{HBr}$, rozc. $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_4$ | Reagują tylko z metalami o $E^\circ < 0$ (przed wodorem w szeregu elektrochemicznym), wydzielając **$\text{H}_2\uparrow$**. Nie roztwarzają $\text{Cu}$ ani $\text{Ag}$. |
| **Właściwości redoks** | Utleniające (utleniaczem jest anion reszty kwasowej!) | $\text{HNO}_3$ (rozc. i stęż.), stęż. $\text{H}_2\text{SO}_4$ na gorąco | Reagują również z metalami półszlachetnymi ($\text{Cu}$, $\text{Ag}$), ale **nie wydzielają $\text{H}_2$**, lecz produkty redukcji reszty kwasowej ($\text{NO}_2$, $\text{NO}$, $\text{SO}_2$)! |

### Trzy główne metody otrzymywania kwasów

1. **Tlenek kwasowy + woda** (dla kwasów tlenowych z wyjątkiem $\text{H}_2\text{SiO}_3$):
   $$
   \text{SO}_3 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{SO}_4, \qquad \text{N}_2\text{O}_5 + \text{H}_2\text{O} \longrightarrow 2\text{HNO}_3, \qquad \text{P}_4\text{O}_{10} + 6\text{H}_2\text{O} \longrightarrow 4\text{H}_3\text{PO}_4
   $$
2. **Synteza wodorku z pierwiastków i rozpuszczenie w wodzie** (dla kwasów beztlenowych):
   $$
   \text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}_{(g)} \xrightarrow{\text{H}_2\text{O}} \text{HCl}_{(aq)}, \qquad \text{H}_2 + \text{S} \xrightarrow{T} \text{H}_2\text{S}_{(g)} \xrightarrow{\text{H}_2\text{O}} \text{H}_2\text{S}_{(aq)}
   $$
3. **Wypieranie kwasu słabszego, nietrwałego lub lotnego z jego soli**:
   $$
   \text{Na}_2\text{SiO}_3 + 2\text{HCl} \longrightarrow 2\text{NaCl} + \text{H}_2\text{SiO}_3\downarrow
   $$
   $$
   \text{NaCl}_{(s)} + \text{H}_2\text{SO}_{4(\text{stęż.})} \xrightarrow{T} \text{NaHSO}_4 + \text{HCl}\uparrow
   $$

## Dwanaście metod otrzymywania soli – pełny arsenał maturalny

W zadaniach z ciągów przemian oraz projektowania syntez nieorganicznych musisz swobodnie dobierać jedną z kilkunastu sprawdzonych dróg otrzymywania soli. Zestawienie poniżej stanowi kompletną mapę syntezy soli:

| Lp. | Schemat reakcji | Przykład równania | Warunek / uwaga maturalna |
|---|---|---|---|
| 1 | **kwas + zasada** (zobojętnianie) | $\text{H}_2\text{SO}_4 + 2\text{NaOH} \to \text{Na}_2\text{SO}_4 + 2\text{H}_2\text{O}$ | Zawsze zachodzi; przy niedomiarze zasady z kwasu wieloprotonowego powstaje wodorosól ($\text{NaHSO}_4$). |
| 2 | **kwas + wodorotlenek nierozpuszczalny** | $2\text{HNO}_3 + \text{Cu}(\text{OH})_2 \to \text{Cu}(\text{NO}_3)_2 + 2\text{H}_2\text{O}$ | Znakomita metoda na sole metali półszlachetnych bez użycia kwasów utleniających. |
| 3 | **kwas + tlenek zasadowy / amfoteryczny** | $\text{Fe}_2\text{O}_3 + 6\text{HCl} \to 2\text{FeCl}_3 + 3\text{H}_2\text{O}$ | Zachodzi nawet dla tlenków nierozpuszczalnych w wodzie ($\text{CuO}$, $\text{FeO}$, $\text{Al}_2\text{O}_3$). |
| 4 | **kwas nieutleniający + metal aktywny** | $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$ | Metal musi mieć $E^\circ < 0$ (np. $\text{Mg}, \text{Al}, \text{Zn}, \text{Fe}$); $\text{Fe} + 2\text{HCl}$ daje zawsze sól żelaza(**II**)! |
| 5 | **kwas utleniający + metal (także $\text{Cu}, \text{Ag}$)** | $\text{Cu} + 4\text{HNO}_{3(\text{stęż.})} \to \text{Cu}(\text{NO}_3)_2 + 2\text{NO}_2\uparrow + 2\text{H}_2\text{O}$ | Nie wydziela się $\text{H}_2$; zimny stęż. $\text{HNO}_3$ pasywuje $\text{Al}$, $\text{Fe}$ i $\text{Cr}$! |
| 6 | **tlenek kwasowy + zasada** | $\text{SO}_2 + 2\text{NaOH} \to \text{Na}_2\text{SO}_3 + \text{H}_2\text{O}$ | W nadmiarze tlenku kwasowego powstaje wodorosól ($\text{NaHSO}_3$). |
| 7 | **tlenek zasadowy + tlenek kwasowy** | $\text{CaO} + \text{SiO}_2 \xrightarrow{T} \text{CaSiO}_3$ | Synteza bezwodna (np. w wielkim piecu lub podczas wiązania zaprawy: $\text{CaO} + \text{CO}_2 \to \text{CaCO}_3$). |
| 8 | **metal + niemetal** | $2\text{Fe} + 3\text{Cl}_2 \xrightarrow{T} 2\text{FeCl}_3$, $\quad \text{Fe} + \text{S} \xrightarrow{T} \text{FeS}$ | Tylko dla soli kwasów beztlenowych! Chlor utlenia żelazo do $+\text{III}$, a siarka do $+\text{II}$. |
| 9 | **sól$_1$ + sól$_2 \to$ sól$_3\downarrow$ + sól$_4$** | $\text{AgNO}_3 + \text{NaCl} \to \text{AgCl}\downarrow + \text{NaNO}_3$ | Obie sole wyjściowe muszą być rozpuszczalne, a co najmniej jeden produkt trudno rozpuszczalny. |
| 10 | **sól$_1$ + kwas$_1 \to$ sól$_2$ + kwas$_2$** | $\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$ | Kwas$_2$ musi być słabszy, nietrwały, lotny albo trudno rozpuszczalny (ew. sól$_2$ wytrąca się jako osad, np. $\text{BaCl}_2 + \text{H}_2\text{SO}_4 \to \text{BaSO}_4\downarrow + 2\text{HCl}$). |
| 11 | **sól$_1$ + zasada$_1 \to$ sól$_2$ + wodorotlenek$\downarrow$ (lub $\text{NH}_3\uparrow$)** | $\text{NH}_4\text{Cl} + \text{NaOH} \xrightarrow{T} \text{NaCl} + \text{NH}_3\uparrow + \text{H}_2\text{O}$ | Powstaje trudno rozpuszczalny wodorotlenek (np. $\text{Cu}(\text{OH})_2\downarrow$) albo słaba i lotna zasada $\text{NH}_3\uparrow$. |
| 12 | **sól$_1$ + metal$_1 \to$ sól$_2$ + metal$_2$** | $\text{Fe} + \text{CuSO}_4 \to \text{FeSO}_4 + \text{Cu}\downarrow$ | Metal$_1$ musi być aktywniejszy od metalu$_2$ (niższy $E^\circ$), ale nie może reagować gwałtownie z wodą (dlatego nie używamy $\text{Na}$ ani $\text{K}$!). |

```scene
model: chemia/sole-skladanka
title: 'Wzory produktów: sól obojętna czy wodorosól?'
caption: 'Kationy i aniony soli z tabeli. Wybierz jony pod rysunkiem albo włącz „Układam samodzielnie” i dobieraj liczbę jonów, aż suma ładunków wyniesie zero. Rozmiary drobin są umowne.'
height: 500
markers: false
params: { widok: skladanka, krzyz: false, etap: 5, metal: fe, reszta: cl }
controls:
  - id: metal
    label: Kation metalu
    type: choice
    options: [{ value: na, label: 'Na⁺' }, { value: k, label: 'K⁺' }, { value: ca, label: 'Ca²⁺' }, { value: mg, label: 'Mg²⁺' }, { value: al, label: 'Al³⁺' }, { value: fe, label: 'Fe³⁺' }, { value: cu, label: 'Cu²⁺' }]
  - id: reszta
    label: Anion reszty kwasowej
    type: choice
    options: [{ value: cl, label: 'Cl⁻' }, { value: no3, label: 'NO₃⁻' }, { value: so4, label: 'SO₄²⁻' }, { value: hso4, label: 'HSO₄⁻' }, { value: co3, label: 'CO₃²⁻' }, { value: hco3, label: 'HCO₃⁻' }, { value: po4, label: 'PO₄³⁻' }]
  - { id: buduj, label: Układam samodzielnie, type: toggle, value: false }
steps:
  - title: 'Metal + niemetal: FeCl₃'
    text: 'Chlor jest silnym utleniaczem, więc w reakcji $2\text{Fe} + 3\text{Cl}_2 \to 2\text{FeCl}_3$ powstaje kation $\text{Fe}^{3+}$. Jego ładunek równoważą trzy aniony $\text{Cl}^-$.'
    state: { metal: fe, reszta: cl, buduj: false }
    focus: bilans
  - title: 'NaCl + stężony H₂SO₄: wodorosól'
    text: 'W reakcji $\text{NaCl} + \text{H}_2\text{SO}_4 \to \text{NaHSO}_4 + \text{HCl}\uparrow$ kwas siarkowy(VI) oddaje tylko jeden proton. Anion $\text{HSO}_4^-$ ma ładunek $1-$, więc wystarcza jeden kation $\text{Na}^+$.'
    state: { metal: na, reszta: hso4, buduj: false }
  - title: 'Nadmiar CO₂: Ca(HCO₃)₂'
    text: 'W etapie 4 przykładu 1 nadmiar $\text{CO}_2$ zamienia nierozpuszczalny $\text{CaCO}_3$ w wodorowęglan wapnia. Każdy anion $\text{HCO}_3^-$ ma ładunek $1-$, więc na jeden kation $\text{Ca}^{2+}$ przypadają dwa.'
    state: { metal: ca, reszta: hco3, buduj: false }
  - title: 'Sól obojętna: CaCO₃'
    text: 'Kation $\text{Ca}^{2+}$ i anion $\text{CO}_3^{2-}$ łączą się w stosunku $1 : 1$. Z tego nierozpuszczalnego węglanu kwas solny wypiera nietrwały kwas węglowy – ucieka $\text{CO}_2$.'
    state: { metal: ca, reszta: co3, buduj: false }
  - title: 'Twoja kolej: fosforan(V) wapnia'
    text: 'Dobierz przyciskami liczbę kationów $\text{Ca}^{2+}$ i anionów $\text{PO}_4^{3-}$, aby otrzymać obojętny wzór soli budującej kości i apatyt.'
    state: { metal: ca, reszta: po4, buduj: true }
parts:
  - id: kation
    name: Kation metalu
    text: 'Jon dodatni o ładunku równym stopniowi utlenienia metalu w otrzymanej soli.'
  - id: anion
    name: Anion reszty kwasowej
    text: 'W resztach wieloatomowych ładunek dotyczy całej grupy atomów. Anion wodorosoli zachowuje część atomów wodoru z kwasu, więc ma mniejszy ładunek ($\text{HSO}_4^-$ zamiast $\text{SO}_4^{2-}$).'
  - id: bilans
    name: Bilans ładunków
    text: 'Suma ładunków kationów i anionów musi wynosić $0$ – to pierwszy test poprawności wzoru soli.'
  - id: wzor
    name: Wzór sumaryczny soli
    text: 'Najprostszy stosunek jonów, z nawiasem przy wielokrotnie wziętej reszcie wieloatomowej.'
  - id: nazwa
    name: Nazwa systematyczna
    text: 'Nazwa anionu reszty kwasowej i nazwa metalu (z cyfrą rzymską tylko przy zmiennym stopniu utlenienia).'
```

## Reakcje wypierania kwasów i zasad z soli oraz rozkład termiczny

### Mechanizm wypierania kwasów słabszych, nietrwałych lub lotnych

Każda reakcja wypierania ma wspólną siłę napędową: **usunięcie jednego z produktów ze środowiska reakcji** (jako słabo zdysocjowanego kwasu, uciekającego gazu lub wytrącającego się osadu), co przesuwa równowagę całkowicie w prawo.

1. **Wypieranie kwasu słabszego i nietrwałego ($\text{H}_2\text{CO}_3$, $\text{H}_2\text{SO}_3$)** – rozkład natychmiastowy do wody i tlenku gazowego:
   $$
   \text{CaCO}_3 + 2\text{HCl} \longrightarrow \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow \qquad (\text{jonowo: } \text{CaCO}_3 + 2\text{H}^+ \longrightarrow \text{Ca}^{2+} + \text{H}_2\text{O} + \text{CO}_2\uparrow)
   $$
   $$
   \text{Na}_2\text{SO}_3 + \text{H}_2\text{SO}_4 \longrightarrow \text{Na}_2\text{SO}_4 + \text{H}_2\text{O} + \text{SO}_2\uparrow \qquad (\text{jonowo: } \text{SO}_3^{2-} + 2\text{H}^+ \longrightarrow \text{H}_2\text{O} + \text{SO}_2\uparrow)
   $$
2. **Wypieranie kwasu słabego i gazowego ($\text{H}_2\text{S}$)** – charakterystyczny zapach zgniłych jaj:
   $$
   \text{FeS} + 2\text{HCl} \longrightarrow \text{FeCl}_2 + \text{H}_2\text{S}\uparrow \qquad (\text{jonowo: } \text{FeS} + 2\text{H}^+ \longrightarrow \text{Fe}^{2+} + \text{H}_2\text{S}\uparrow)
   $$
3. **Wypieranie kwasu jeszcze słabszego i nierozpuszczalnego ($\text{H}_2\text{SiO}_3$)** – nawet słaby kwas węglowy wypiera kwas krzemowy z roztworu szkła wodnego ($\text{Na}_2\text{SiO}_3$), dając biały, galaretowaty osad:
   $$
   \text{Na}_2\text{SiO}_3 + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{Na}_2\text{CO}_3 + \text{H}_2\text{SiO}_3\downarrow \qquad (\text{jonowo: } \text{SiO}_3^{2-} + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{CO}_3^{2-} + \text{H}_2\text{SiO}_3\downarrow)
   $$
4. **Wypieranie kwasu bardziej lotnego przez kwas nielotny** – tutaj nie liczy się $K_a$ w wodzie, lecz temperatura wrzenia! Kwas siarkowy(VI) ($T_w \approx 337\,^\circ\text{C}$) wypiera lotny gazowy chlorowodór (lub pary $\text{HNO}_3$) ze stałej soli na gorąco:
   $$
   \text{NaCl}_{(s)} + \text{H}_2\text{SO}_{4(\text{stęż.})} \xrightarrow{T} \text{NaHSO}_4 + \text{HCl}\uparrow
   $$
   $$
   \text{KNO}_{3(s)} + \text{H}_2\text{SO}_{4(\text{stęż.})} \xrightarrow{T} \text{KHSO}_4 + \text{HNO}_3\uparrow
   $$
   *(W wyższej temperaturze wodorosiarczan reaguje z kolejną porcją $\text{NaCl}$ do $\text{Na}_2\text{SO}_4 + \text{HCl}\uparrow$.)*
5. **Wypieranie słabej i lotnej zasady ($\text{NH}_3$) z soli amonowych przez mocną zasadę** – to najważniejsza reakcja wykrywania kationów $\text{NH}_4^+$!
   $$
   \text{NH}_4\text{Cl} + \text{NaOH} \xrightarrow{T} \text{NaCl} + \text{NH}_3\uparrow + \text{H}_2\text{O} \qquad (\text{jonowo: } \text{NH}_4^+ + \text{OH}^- \xrightarrow{T} \text{NH}_3\uparrow + \text{H}_2\text{O})
   $$
   Wydzielający się gaz ma ostry zapach i barwi wilgotny uniwersalny papierek wskaźnikowy na niebiesko-zielono (lub papier z fenoloftaleiną na malinowo).

### Pięć najważniejszych rozkładów termicznych na maturze rozszerzonej

```callout
kind: zapamietaj
title: 'Rozkład termiczny soli i wodorotlenków – 5 równań pewniaków'
text: |
  1. **Węglan wapnia** (wypalanie wapna palonego): $\text{CaCO}_3 \xrightarrow{T} \text{CaO} + \text{CO}_2\uparrow$
  2. **Wodorowęglan sodu** (działanie proszku do pieczenia, rozkład już powyżej ok. $60\text{–}100\,^\circ\text{C}$): $2\text{NaHCO}_3 \xrightarrow{T} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}\uparrow + \text{CO}_2\uparrow$
     *(Uwaga: węglany metali 1. grupy, jak $\text{Na}_2\text{CO}_3$ i $\text{K}_2\text{CO}_3$, NIE rozkładają się w temperaturze palnika laboratoryjnego!)*
  3. **Chlorek amonu** (odwracalna dysocjacja termiczna – po ochłodzeniu na ściankach probówki znów osadza się biały nalot $\text{NH}_4\text{Cl}$): $\text{NH}_4\text{Cl} \xrightleftharpoons{T} \text{NH}_3\uparrow + \text{HCl}\uparrow$
  4. **Wodorotlenek miedzi(II)** (niebieski osad czernieje podczas ogrzewania): $\text{Cu}(\text{OH})_2 \xrightarrow{T} \text{CuO} + \text{H}_2\text{O}$
  5. **Manganian(VII) potasu** (laboratoryjna metoda otrzymywania tlenu – redoks wewnątrzcząsteczkowy!): $2\text{KMnO}_4 \xrightarrow{T} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2\uparrow$
```

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Zaprojektowanie 5-etapowego ciągu przemian wapnia'
intro: 'Zapisz zbilansowane równania reakcji ilustrujące ciąg przemian: $\text{Ca} \xrightarrow{1} \text{CaO} \xrightarrow{2} \text{Ca}(\text{OH})_2 \xrightarrow{3} \text{CaCO}_3 \xrightarrow{4} \text{Ca}(\text{HCO}_3)_2 \xrightarrow{5} \text{CaCl}_2$.'
steps:
  - label: 'Etap 1 – synteza tlenku zasadowego'
    eq: '2\text{Ca} + \text{O}_2 \xrightarrow{T} 2\text{CaO}'
    op: 'Spalamy metaliczny wapń w tlenie'
  - label: 'Etap 2 – gaszenie wapna'
    eq: '\text{CaO} + \text{H}_2\text{O} \longrightarrow \text{Ca}(\text{OH})_2'
    op: 'Tlenek zasadowy reaguje z wodą, dając zasadę wapniową'
  - label: 'Etap 3 – mętnienie wody wapiennej'
    eq: '\text{Ca}(\text{OH})_2 + \text{CO}_2 \longrightarrow \text{CaCO}_3\downarrow + \text{H}_2\text{O}'
    op: 'Stechiometryczna ilość $\text{CO}_2$ wytrąca biały osad $\text{CaCO}_3$'
  - label: 'Etap 4 – roztwarzanie osadu w nadmiarze CO₂'
    eq: '\text{CaCO}_3 + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{Ca}(\text{HCO}_3)_2'
    op: 'Nadmiar $\text{CO}_2$ przeprowadza nierozpuszczalny węglan w rozpuszczalny wodorowęglan'
    why: 'Ten sam proces rzeźbi jaskinie krasowe i powoduje twardość przemijającą wody.'
  - label: 'Etap 5 – wypieranie kwasu węglowego mocnym kwasem'
    eq: '\text{Ca}(\text{HCO}_3)_2 + 2\text{HCl} \longrightarrow \text{CaCl}_2 + 2\text{H}_2\text{O} + 2\text{CO}_2\uparrow'
    op: 'Kwas solny wypiera nietrwały $\text{H}_2\text{CO}_3$ z wodorosoli'
final: '\text{Ca} \to \text{CaO} \to \text{Ca}(\text{OH})_2 \to \text{CaCO}_3 \to \text{Ca}(\text{HCO}_3)_2 \to \text{CaCl}_2'
```

```derivation
title: 'Przykład 2 – Analiza termicznego rozkładu mieszaniny Na₂CO₃ i NaHCO₃'
task: 'm_{\text{mieszaniny}} = 10{,}0\text{ g}, \quad m_{\text{po prażeniu}} = 6{,}90\text{ g}, \quad M_{\text{NaHCO}_3} = 84{,}0\ \frac{\text{g}}{\text{mol}}'
idea: 'Podczas ogrzewania rozkłada się wyłącznie $\text{NaHCO}_3$ (a $\text{Na}_2\text{CO}_3$ jest trwały termicznie). Cały ubytek masy pochodzi od ulatniających się par $\text{H}_2\text{O}$ i $\text{CO}_2$ – na każde $2\text{ mole}$ rozłożonego $\text{NaHCO}_3$ ubywa $1\text{ mol}\ \text{H}_2\text{O}$ i $1\text{ mol}\ \text{CO}_2$.'
steps:
  - eq: '2\text{NaHCO}_3 \xrightarrow{T} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}\uparrow + \text{CO}_2\uparrow'
    op: 'Zapisujemy równanie rozkładu wodorowęglanu sodu'
  - eq: '\Delta m_{\text{dośw.}} = 10{,}0\text{ g} - 6{,}90\text{ g} = 3{,}10\text{ g}'
    op: 'Obliczamy rzeczywisty ubytek masy próbki'
  - eq: '\Delta M_{\text{na 2 mole NaHCO}_3} = M_{\text{H}_2\text{O}} + M_{\text{CO}_2} = 18{,}0 + 44{,}0 = 62{,}0\ \frac{\text{g}}{2\text{ mol}}'
    op: 'Obliczamy ubytek masy przypadający na $2\text{ mole}$ rozłożonego $\text{NaHCO}_3$'
    why: 'Z $2 \cdot 84{,}0 = 168{,}0\text{ g}$ wodorowęglanu powstaje $106{,}0\text{ g}$ stałego $\text{Na}_2\text{CO}_3$, a $62{,}0\text{ g}$ ucieka jako gazy.'
  - eq: '\frac{2\text{ mol NaHCO}_3}{62{,}0\text{ g ubytku}} = \frac{n_{\text{NaHCO}_3}}{3{,}10\text{ g ubytku}} \implies n_{\text{NaHCO}_3} = 0{,}100\text{ mol}'
    op: 'Wyznaczamy liczbę moli $\text{NaHCO}_3$ w próbce'
  - eq: 'm_{\text{NaHCO}_3} = 0{,}100\text{ mol} \cdot 84{,}0\ \frac{\text{g}}{\text{mol}} = 8{,}40\text{ g}'
    op: 'Obliczamy masę $\text{NaHCO}_3$ w mieszaninie'
  - eq: '\%_{\text{NaHCO}_3} = \frac{8{,}40\text{ g}}{10{,}0\text{ g}} \cdot 100\% = 84{,}0\%'
    op: 'Obliczamy udział masowy wodorowęglanu sodu'
final: '\%_{\text{NaHCO}_3} = 84{,}0\%'
result: 'Mieszanina wyjściowa zawierała $84{,}0\%$ masowych $\text{NaHCO}_3$ oraz $16{,}0\%$ masowych $\text{Na}_2\text{CO}_3$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Czy ta reakcja zajdzie? Przewidywanie reakcji soli z kwasami i zasadami'
prompt: 'Oceń, które z poniższych reakcji zajdą w roztworze wodnym (lub w podanych warunkach). Dla reakcji zachodzących zapisz równanie jonowe skrócone (a dla bezwodnej – cząsteczkowe): a) $\text{Na}_2\text{SO}_3 + \text{HCl}$, b) $\text{Na}_2\text{SO}_4 + \text{HCl}$, c) $\text{Cu} + \text{HCl}_{(aq)}$, d) $(\text{NH}_4)_2\text{SO}_4 + \text{KOH}$ (na gorąco), e) $\text{Na}_2\text{SiO}_3 + \text{H}_2\text{SO}_4$.'
hint: 'Sprawdź, czy powstaje słabszy/nietrwały/lotny kwas, słaba zasada $\text{NH}_3$, osad lub czy metal leży przed wodorem w szeregu aktywności.'
parts:
  - label: 'a) Na₂SO₃ + HCl'
    idea: 'Mocny $\text{HCl}$ wypiera słaby i nietrwały kwas $\text{H}_2\text{SO}_3$, który rozpada się na $\text{H}_2\text{O}$ i $\text{SO}_2\uparrow$.'
    steps:
      - eq: '\text{SO}_3^{2-} + 2\text{H}^+ \longrightarrow \text{H}_2\text{O} + \text{SO}_2\uparrow'
        op: 'Zapis jonowy skrócony'
    final: '\text{SO}_3^{2-} + 2\text{H}^+ \longrightarrow \text{H}_2\text{O} + \text{SO}_2\uparrow'
  - label: 'b) Na₂SO₄ + HCl'
    steps:
      - eq: '\text{Reakcja nie zachodzi}'
        op: 'Oba kwasy są mocne, wszystkie potencjalne produkty są dobrze rozpuszczalne – nie ubywa żaden jon.'
    final: '\text{brak reakcji}'
  - label: 'c) Cu + HCl(aq)'
    steps:
      - eq: '\text{Reakcja nie zachodzi}'
        op: 'Miedź ($E^\circ = +0{,}34\text{ V}$) leży za wodorem i nie reaguje z nieutleniającym kwasem solnym.'
    final: '\text{brak reakcji}'
  - label: 'd) (NH₄)₂SO₄ + KOH (T)'
    steps:
      - eq: '\text{NH}_4^+ + \text{OH}^- \xrightarrow{T} \text{NH}_3\uparrow + \text{H}_2\text{O}'
        op: 'Mocna zasada wypiera słaby, lotny amoniak z soli amonowej'
    final: '\text{NH}_4^+ + \text{OH}^- \xrightarrow{T} \text{NH}_3\uparrow + \text{H}_2\text{O}'
  - label: 'e) Na₂SiO₃ + H₂SO₄'
    steps:
      - eq: '\text{SiO}_3^{2-} + 2\text{H}^+ \longrightarrow \text{H}_2\text{SiO}_3\downarrow'
        op: 'Wytrąca się galaretowaty, trudno rozpuszczalny i bardzo słaby kwas krzemowy'
    final: '\text{SiO}_3^{2-} + 2\text{H}^+ \longrightarrow \text{H}_2\text{SiO}_3\downarrow'
```

```reveal
title: 'Ćwiczenie 2 – Trzy różne metody otrzymania chlorku magnezu MgCl₂'
prompt: 'Zaproponuj trzy odmienne metody otrzymania $\text{MgCl}_2$ z następujących substratów: a) z metalicznego magnezu, b) z węglanu magnezu $\text{MgCO}_3$, c) z nierozpuszczalnego wodorotlenku magnezu $\text{Mg}(\text{OH})_2$. Zapisz zbilansowane równania reakcji (oraz zaznacz gazy).'
hint: 'W każdej metodzie możesz użyć kwasu solnego $\text{HCl}$ (a w a) również bezpośrednio chloru $\text{Cl}_2$).'
parts:
  - label: 'a) Z metalicznego Mg'
    steps:
      - eq: '\text{Mg} + 2\text{HCl} \longrightarrow \text{MgCl}_2 + \text{H}_2\uparrow \quad (\text{albo } \text{Mg} + \text{Cl}_2 \xrightarrow{T} \text{MgCl}_2)'
        op: 'Kwas nieutleniający + metal aktywny (lub synteza z pierwiastków)'
    final: '\text{Mg} + 2\text{HCl} \longrightarrow \text{MgCl}_2 + \text{H}_2\uparrow'
  - label: 'b) Z MgCO₃ (wypieranie słabego kwasu)'
    steps:
      - eq: '\text{MgCO}_3 + 2\text{HCl} \longrightarrow \text{MgCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow'
        op: 'Kwas solny wypiera nietrwały kwas węglowy'
    final: '\text{MgCO}_3 + 2\text{HCl} \longrightarrow \text{MgCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow'
  - label: 'c) Z Mg(OH)₂'
    steps:
      - eq: '\text{Mg}(\text{OH})_2 + 2\text{HCl} \longrightarrow \text{MgCl}_2 + 2\text{H}_2\text{O}'
        op: 'Roztwarzanie wodorotlenku w kwasie'
    final: '\text{Mg}(\text{OH})_2 + 2\text{HCl} \longrightarrow \text{MgCl}_2 + 2\text{H}_2\text{O}'
```

```reveal
title: 'Ćwiczenie 3 – Ciąg przemian miedzi i siarki'
prompt: 'Uzupełnij i zapisz zbilansowane równania reakcji dla ciągu przemian: $\text{Cu} \xrightarrow{1} \text{CuO} \xrightarrow{2} \text{CuSO}_4 \xrightarrow{3} \text{Cu}(\text{OH})_2 \xrightarrow{4} \text{CuO} \xrightarrow{5} \text{CuCl}_2$.'
hint: 'Etap 4 to termiczny rozkład niebieskiego osadu wodorotlenku miedzi(II), a etap 5 – reakcja z kwasem solnym.'
parts:
  - label: 'Etapy 1–3'
    steps:
      - eq: '1.\quad 2\text{Cu} + \text{O}_2 \xrightarrow{T} 2\text{CuO}'
        op: 'Utlenienie miedzi tlenem na gorąco'
      - eq: '2.\quad \text{CuO} + \text{H}_2\text{SO}_4 \longrightarrow \text{CuSO}_4 + \text{H}_2\text{O}'
        op: 'Roztwarzanie tlenku zasadowego w kwasie'
      - eq: '3.\quad \text{CuSO}_4 + 2\text{NaOH} \longrightarrow \text{Cu}(\text{OH})_2\downarrow + \text{Na}_2\text{SO}_4'
        op: 'Strącenie niebieskiego wodorotlenku'
    final: '\text{Cu} \to \text{CuO} \to \text{CuSO}_4 \to \text{Cu}(\text{OH})_2'
  - label: 'Etapy 4–5'
    steps:
      - eq: '4.\quad \text{Cu}(\text{OH})_2 \xrightarrow{T} \text{CuO} + \text{H}_2\text{O}'
        op: 'Termiczny rozkład wodorotlenku (osad czernieje)'
      - eq: '5.\quad \text{CuO} + 2\text{HCl} \longrightarrow \text{CuCl}_2 + \text{H}_2\text{O}'
        op: 'Otrzymanie chlorku miedzi(II) z tlenku (sama miedź z $\text{HCl}$ by nie zareagowała!)'
    final: '\text{Cu}(\text{OH})_2 \to \text{CuO} \to \text{CuCl}_2'
```

## Utrwalenie: rozpoznaj produkt gazowy lub osad

```match
title: 'Połącz układ reagujący z głównym produktem napędzającym reakcję'
pairs:
  - left: '$\text{CaCO}_3 + 2\text{HCl}$'
    right: '$\text{CO}_2\uparrow$ (rozkład nietrwałego $\text{H}_2\text{CO}_3$)'
  - left: '$\text{FeS} + 2\text{HCl}$'
    right: '$\text{H}_2\text{S}\uparrow$ (wypieranie słabego kwasu gazowego)'
  - left: '$\text{Na}_2\text{SO}_3 + \text{H}_2\text{SO}_4$'
    right: '$\text{SO}_2\uparrow$ (rozkład nietrwałego $\text{H}_2\text{SO}_3$)'
  - left: '$\text{Na}_2\text{SiO}_3 + \text{CO}_2 + \text{H}_2\text{O}$'
    right: '$\text{H}_2\text{SiO}_3\downarrow$ (osad bardzo słabego kwasu)'
  - left: '$\text{NaCl}_{(s)} + \text{H}_2\text{SO}_{4(\text{stęż.})} \xrightarrow{T}$'
    right: '$\text{HCl}\uparrow$ (wypieranie kwasu lotnego przez nielotny)'
  - left: '$\text{NH}_4\text{Cl} + \text{NaOH} \xrightarrow{T}$'
    right: '$\text{NH}_3\uparrow$ (wypieranie lotnej, słabej zasady)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – kwasy, sole, rozkład termiczny i wypieranie'
questions:
  - question: 'Dlaczego w reakcji stałego $\text{NaCl}$ ze stężonym $\text{H}_2\text{SO}_4$ na gorąco wydziela się gazowy $\text{HCl}$?'
    options:
      - text: 'Ponieważ $\text{H}_2\text{SO}_4$ jest w roztworze wodnym wielokrotnie mocniejszy od $\text{HCl}$.'
        feedback: 'W roztworze wodnym $\text{HCl}$ ma większą stałą dysocjacji niż $\text{H}_2\text{SO}_4$ – w rozcieńczonych roztworach wodnych reakcja w ogóle nie zachodzi.'
      - text: 'Ponieważ $\text{HCl}$ jest lotnym gazem i ucieka ze środowiska reakcji, natomiast stężony $\text{H}_2\text{SO}_4$ jest nielotny.'
        correct: true
      - text: 'Ponieważ powstaje nierozpuszczalny osad $\text{NaHSO}_4$.'
        feedback: 'Sole sodu są bardzo dobrze rozpuszczalne; siłą napędową jest ucieczka gazowego $\text{HCl}$.'
      - text: 'Ponieważ jony $\text{Cl}^-$ utleniają się do $\text{Cl}_2$.'
        feedback: 'Stężony $\text{H}_2\text{SO}_4$ nie utlenia $\text{Cl}^-$ do $\text{Cl}_2$ (w przeciwieństwie do $\text{Br}^-$ i $\text{I}^-$).'
    explanation: 'W układzie bezwodnym/stężonym decyduje lotność: gazowy $\text{HCl}$ opuszcza układ, przesuwając równowagę zgodnie z regułą Le Chateliera-Brauna całkowicie w prawo.'
  - question: 'Jaką metodą NIE można otrzymać chlorku miedzi(II) $\text{CuCl}_2$?'
    options:
      - text: '$\text{CuO} + 2\text{HCl}$'
        feedback: 'Tlenek miedzi(II) reaguje z kwasem solnym, dając niebieskozielony roztwór $\text{CuCl}_2$.'
      - text: '$\text{Cu}(\text{OH})_2 + 2\text{HCl}$'
        feedback: 'Wodorotlenek miedzi(II) bez problemu roztwarza się w kwasie solnym.'
      - text: '$\text{Cu} + 2\text{HCl}_{(aq)}$'
        correct: true
      - text: '$\text{Cu} + \text{Cl}_2 \xrightarrow{T}$'
        feedback: 'Bezpośrednia synteza miedzi z gazowym chlorem daje bezwodny $\text{CuCl}_2$.'
    explanation: 'Miedź znajduje się za wodorem w szeregu elektrochemicznym ($E^\circ = +0{,}34\text{ V}$), więc nie wypiera wodoru z nieutleniającego kwasu solnego.'
  - question: 'Jakie produkty powstają w wyniku ogrzewania wodorowęglanu sodu $\text{NaHCO}_3$ w probówce?'
    options:
      - text: '$\text{Na}_2\text{O}$, $\text{H}_2\text{O}$ i $\text{CO}_2$'
        feedback: 'Węglan sodu $\text{Na}_2\text{CO}_3$ jest trwały termicznie i nie rozkłada się w warunkach palnika do $\text{Na}_2\text{O}$.'
      - text: '$\text{Na}_2\text{CO}_3$, $\text{H}_2\text{O}$ i $\text{CO}_2$'
        correct: true
      - text: '$\text{NaOH}$ i $\text{CO}_2$'
        feedback: 'Wodorotlenek sodu reagowałby z $\text{CO}_2$, dając $\text{Na}_2\text{CO}_3$ i $\text{H}_2\text{O}$.'
      - text: '$\text{NaHCO}_3$ nie ulega rozkładowi podczas ogrzewania.'
        feedback: 'Wodorowęglany rozkładają się łatwo już poniżej $150\,^\circ\text{C}$ – na tym polega działanie sody oczyszczonej w piekarnictwie.'
    explanation: 'Zachodzi równanie $2\text{NaHCO}_3 \xrightarrow{T} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}\uparrow + \text{CO}_2\uparrow$.'
  - question: 'Przez wodny roztwór krzemianu sodu $\text{Na}_2\text{SiO}_3$ przepuszczono strumień $\text{CO}_2$. Co zaobserwujesz i dlaczego?'
    options:
      - text: 'Nie zajdzie żadna zmiana, ponieważ kwas węglowy jest zbyt słaby.'
        feedback: 'Kwas węglowy jest słaby, ale kwas krzemowy jest od niego jeszcze słabszy i wytrąca się jako osad!'
      - text: 'Wytrąci się biały, galaretowaty osad kwasu krzemowego $\text{H}_2\text{SiO}_3$.'
        correct: true
      - text: 'Wytrąci się biały osad $\text{Na}_2\text{CO}_3$.'
        feedback: 'Węglan sodu jest dobrze rozpuszczalny w wodzie.'
      - text: 'Wydzieli się gazowy wodór.'
        feedback: 'Nie zachodzi tu reakcja redoks.'
    explanation: 'Kwas węglowy ($\text{CO}_2 + \text{H}_2\text{O}$) jest mocniejszy od kwasu krzemowego, a dodatkową siłą napędową reakcji jest wytrącanie się nierozpuszczalnego $\text{H}_2\text{SiO}_3\downarrow$.'
  - question: 'Jakie produkty powstają podczas prażenia manganianu(VII) potasu $\text{KMnO}_4$?'
    options:
      - text: '$\text{K}_2\text{O}$, $\text{MnO}$ i $\text{O}_2$'
        feedback: 'W rozkładzie termicznym $\text{KMnO}_4$ potas pozostaje w soli $\text{K}_2\text{MnO}_4$, a mangan redukuje się do $+\text{VI}$ i $+\text{IV}$.'
      - text: '$\text{K}_2\text{MnO}_4$, $\text{MnO}_2$ i $\text{O}_2$'
        correct: true
      - text: '$\text{KMnO}_2$ i $\text{O}_2$'
        feedback: 'Nie powstaje taki związek.'
      - text: '$\text{Mn}_2\text{O}_7$ i $\text{K}_2\text{O}$'
        feedback: '$\text{Mn}_2\text{O}_7$ jest nietrwały i sam rozkłada się wybuchowo z wydzieleniem tlenu.'
    explanation: 'Równanie $2\text{KMnO}_4 \xrightarrow{T} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2\uparrow$ to klasyczna laboratoryjna metoda otrzymywania tlenu.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Kwasy, sole i wypieranie – kluczowe zasady'
text: |
  - **Kwasy** klasyfikujemy według składu (tlenowe i beztlenowe), mocy (mocne vs słabe) oraz charakteru redoks (nieutleniające reagują tylko z metalami o $E^\circ < 0$ z wydzieleniem $\text{H}_2$; utleniające $\text{HNO}_3$ i gorący stęż. $\text{H}_2\text{SO}_4$ roztwarzają też $\text{Cu}$ i $\text{Ag}$, bez wydzielania $\text{H}_2$).
  - **Sole** można syntetyzować na kilkanaście sposobów – przy wyborze ścieżki w ciągu przemian zawsze sprawdzaj rozpuszczalność substratów i produktów, szereg elektrochemiczny metali oraz lotność powstających gazów.
  - **Reakcja soli z kwasem** zachodzi, gdy powstaje kwas słabszy, nietrwały ($\text{H}_2\text{CO}_3 \to \text{H}_2\text{O} + \text{CO}_2\uparrow$, $\text{H}_2\text{SO}_3 \to \text{H}_2\text{O} + \text{SO}_2\uparrow$), gazowy ($\text{H}_2\text{S}\uparrow$), trudno rozpuszczalny ($\text{H}_2\text{SiO}_3\downarrow$) albo bardziej lotny w układzie bezwodnym ($\text{NaCl}_{(s)} + \text{H}_2\text{SO}_{4(\text{stęż.})} \xrightarrow{T} \text{NaHSO}_4 + \text{HCl}\uparrow$).
  - **Sole amonowe** z mocnymi zasadami na gorąco uwalniają amoniak ($\text{NH}_4^+ + \text{OH}^- \xrightarrow{T} \text{NH}_3\uparrow + \text{H}_2\text{O}$), a kluczowe rozkłady termiczne ($\text{CaCO}_3$, $\text{NaHCO}_3$, $\text{NH}_4\text{Cl}$, $\text{Cu}(\text{OH})_2$, $\text{KMnO}_4$) warto znać z pamięci.
```
