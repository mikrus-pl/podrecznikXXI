---
title: 'Ogniwa galwaniczne: półogniwa, schemat ogniwa, reakcje elektrodowe i obliczanie SEM'
requirements: ["IX.1", "IX.2", "IX.3", "IX.4"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz i opiszesz budowę półogniw I rodzaju, półogniw redoks oraz półogniw gazowych (w tym standardowej elektrody wodorowej SHE),
  - wyjaśnisz rolę klucza elektrolitycznego oraz wskażesz kierunek przepływu elektronów w obwodzie zewnętrznym i migracji kationów oraz anionów w elektrolicie,
  - zapiszesz schemat ogniwa odwracalnego i nieodwracalnego w konwencji IUPAC (anoda `(-)` po lewej, katoda `(+)` po prawej) oraz równania procesów elektrodowych,
  - zaprojektujesz ogniwo realizujące zadaną reakcję redoks, obliczysz jego siłę elektromotoryczną $\text{SEM}^\circ$ oraz zmiany masy obu elektrod podczas pracy ogniwa.
keywords:
  - ogniwo galwaniczne
  - półogniwo
  - ogniwo Daniella
  - anoda i katoda
  - klucz elektrolityczny
  - schemat ogniwa IUPAC
  - standardowa elektroda wodorowa
  - siła elektromotoryczna SEM
  - zmiana masy elektrod
---

## Jak zamienić samorzutną reakcję redoks w źródło prądu?

Jeśli zanurzysz blaszkę cynkową bezpośrednio w niebieskim roztworze siarczanu(VI) miedzi(II), cynk pokryje się czerwonobrunatnym nalotem miedzi, a roztwór zauważalnie się ogrzeje. Zachodzi samorzutna reakcja $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$, ale cała jej energia marnuje się w postaci ciepła, ponieważ elektrony przeskakują bezpośrednio z atomów cynku na kationy miedzi w jednym naczyniu.

Genialny pomysł elektrochemii polega na **przestrzennym rozdzieleniu procesu utleniania i procesu redukcji** do dwóch osobnych naczyń – **półogniw** – i zmuszeniu elektronów, aby po drodze wykonały pracę w przewodniku zewnętrznym (zasilając woltomierz, diodę albo telefon). Tak właśnie działa **ogniwo galwaniczne**.

```recap
title: Zanim zaczniesz – odśwież ogniwo Volty i szereg aktywności
prompt: W tej lekcji przenosimy budowę ogniwa z poziomu jakościowego na pełny zapis konwencji IUPAC, obliczenia SEM i stechiometrię zmian masy elektrod.
tabs:
  - label: Ogniwo Volty i Daniella (podstawy)
    text: 'W ogniwie galwanicznym anoda ma znak $(-)$ i zachodzi na niej utlenianie, a katoda ma znak $(+)$ i zachodzi na niej redukcja.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: Wróć do laboratorium ogniwa Volty (klasa I)
  - label: Szereg elektrochemiczny metali
    text: 'Im niższy potencjał standardowy $E^\circ$, tym łatwiej metal oddaje elektrony i tym chętniej staje się anodą w ogniwie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-aktywnosc-metali-i-szereg
    linkLabel: Wróć do aktywności metali (klasa I)
  - label: Przewodnictwo metali
    text: 'W przewodniku zewnętrznym (drucie) prąd przenoszą swobodne elektrony, natomiast w roztworze elektrolitu – wyłącznie jony.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-metaliczne-i-przewodnictwo
    linkLabel: Wróć do wiązania metalicznego (klasa I)
```

## Trzy typy półogniw i standardowa elektroda wodorowa (SHE)

**Półogniwo** to układ złożony z przewodnika elektronowego (elektrody) zanurzonego w roztworze elektrolitu zawierającym sprzężoną parę redoks. Na poziomie rozszerzonym musisz rozpoznawać trzy rodzaje półogniw:

| Typ półogniwa | Budowa | Przykład zapisu schematycznego | Równanie równowagi redukcyjnej |
|---|---|---|---|
| **Półogniwo I rodzaju** (metaliczne) | Płytka metalu zanurzona w roztworze soli zawierającej kationy tego samego metalu | $\text{Zn} \mid \text{Zn}^{2+}$ lub $\text{Cu}^{2+} \mid \text{Cu}$ | $\text{M}^{n+} + ne^- \rightleftharpoons \text{M}$ |
| **Półogniwo redoks** | Elektroda obojętna chemicznie (np. drut platynowy $\text{Pt}$ lub pręt grafitowy $\text{C}$) zanurzona w roztworze obu form redoks | $\text{Pt} \mid \text{Fe}^{3+}, \text{Fe}^{2+}$ lub $\text{Pt} \mid \text{MnO}_4^-, \text{Mn}^{2+}, \text{H}^+$ | $\text{Fe}^{3+} + e^- \rightleftharpoons \text{Fe}^{2+}$ |
| **Półogniwo gazowe** | Elektroda obojętna (np. platyna pokryta czernią platynową) omywana gazem i zanurzona w roztworze odpowiednich jonów | $\text{Pt} \mid \text{H}_{2(g)} \mid \text{H}^+_{(aq)}$ lub $\text{Pt} \mid \text{Cl}_{2(g)} \mid \text{Cl}^-_{(aq)}$ | $2\text{H}^+ + 2e^- \rightleftharpoons \text{H}_2$ |

```callout
kind: definicja
title: 'Standardowa elektroda wodorowa (SHE) – zerowy punkt odniesienia'
text: |
  Pojedynczego potencjału półogniwa nie da się zmierzyć bezwzględnie – zawsze mierzymy **różnicę potencjałów** między dwoma półogniwami. Dlatego przyjęto międzynarodowy punkt zero: **standardową elektrodę wodorową (SHE)**: $\text{Pt} \mid \text{H}_{2(g)}\ (1013\text{ hPa}) \mid \text{H}^+_{(aq)}\ (1\ \text{mol/dm}^3)$ w $T = 298\text{ K}$, dla której $E^\circ = 0{,}00\text{ V}$.
  **Potencjał standardowy dowolnego półogniwa $E^\circ$** to SEM ogniwa utworzonego z tego półogniwa i standardowej elektrody wodorowej (ze znakiem $+$ gdy badane półogniwo jest katodą, oraz $-$ gdy jest anodą).
```

## Budowa ogniwa, klucz elektrolityczny i ogniwa odwracalne vs nieodwracalne

Obejrzyj w interaktywnej scenie różnicę między **nieodwracalnym ogniwem Volty** (jedna zlewka z $\text{H}_2\text{SO}_4$, polaryzacja pęcherzykami $\text{H}_2$ na miedzi) a **odwracalnym ogniwem Daniella** (dwa osobne półogniwa połączone kluczem elektrolitycznym, brak gazu na katodzie, możliwość odwrócenia procesu prądem zewnętrznym).

```scene
model: chemia/ogniwo-volty-i-daniella
title: 'Ogniwo Daniella i ogniwo Volty: elektrony w przewodzie, jony w kluczu'
caption: 'Przełączaj pod rysunkiem ogniwo Volty i ogniwo Daniella; przycisk w scenie zamyka obwód. Elektrony płyną przewodem zawsze od anody do katody, a przez klucz elektrolityczny przechodzą tylko jony. Liczba i wielkość drobin są umowne.'
height: 480
params: { ogniwo: daniell }
controls:
  - id: ogniwo
    label: Ogniwo
    type: choice
    options: [{ value: volta, label: 'Volty (nieodwracalne)' }, { value: daniell, label: 'Daniella (odwracalne)' }]
    value: daniell
  - { id: jony, label: Ruch jonów, type: toggle, value: true }
steps:
  - title: 'Ogniwo Daniella – dwa osobne półogniwa'
    text: 'Po lewej półogniwo anodowe $\text{Zn}|\text{Zn}^{2+}$ ($E^\circ = -0{,}76\text{ V}$), po prawej półogniwo katodowe $\text{Cu}^{2+}|\text{Cu}$ ($E^\circ = +0{,}34\text{ V}$). Woltomierz wskazuje $\text{SEM}^\circ = 1{,}10\text{ V}$.'
    state: { ogniwo: daniell, etap: start, jony: true }
  - title: 'Anoda (−): utlenianie i ubytek masy cynku'
    text: 'Na blaszce cynkowej zachodzi $\text{Zn} \to \text{Zn}^{2+} + 2e^-$. Kationy przechodzą do roztworu, więc **masa anody maleje**, a stężenie $\text{Zn}^{2+}$ rośnie.'
    state: { ogniwo: daniell, etap: praca, jony: true }
    focus: anoda
  - title: 'Katoda (+): redukcja i przyrost masy miedzi'
    text: 'Elektrony płyną przewodem zewnętrznym do miedzi, gdzie zachodzi $\text{Cu}^{2+} + 2e^- \to \text{Cu}$. Miedź osadza się na blaszce – **masa katody rośnie**, a niebieska barwa roztworu $\text{CuSO}_4$ blednie.'
    state: { ogniwo: daniell, etap: praca, jony: true }
    focus: katoda
  - title: 'Klucz elektrolityczny – wyłącznie ruch jonów!'
    text: 'Aby utrzymać elektroobojętność obu roztworów, przez klucz (np. z $\text{KNO}_3$ lub $\text{KCl}$) **aniony migrują w stronę anody**, a **kationy w stronę katody**. Elektrony nigdy nie płyną przez klucz!'
    state: { ogniwo: daniell, etap: praca, jony: true }
    focus: klucz
  - title: 'Porównanie: nieodwracalne ogniwo Volty'
    text: 'W ogniwie Volty oba metale zanurzono w tym samym roztworze $\text{H}_2\text{SO}_4$. Na katodzie wydziela się gazowy $\text{H}_2$, co powoduje spadek napięcia (polaryzację) i sprawia, że ogniwo jest nieodwracalne.'
    state: { ogniwo: volta, etap: koniec, jony: false }
parts:
  - id: anoda
    name: 'Anoda (−): półogniwo o niższym E°'
    text: 'Tu zachodzi **utlenianie** ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$). Elektrony odpływają w drut – stąd biegun ujemny. Masa elektrody maleje.'
  - id: katoda
    name: 'Katoda (+): półogniwo o wyższym E°'
    text: 'Tu zachodzi **redukcja** ($\text{Cu}^{2+} + 2e^- \to \text{Cu}$ w ogniwie Daniella). Masa blaszki miedzianej rośnie.'
  - id: elektrolit
    name: Roztwory elektrolitów
    text: 'W ogniwie Daniella roztwory $\text{ZnSO}_4$ i $\text{CuSO}_4$ są rozdzielone – nie mieszają się, więc miedź nie osadza się bezpośrednio na cynku.'
  - id: klucz
    name: Klucz elektrolityczny
    text: 'Rurka wypełniona roztworem lub żelem mocnego elektrolitu (np. $\text{KNO}_3$, $\text{KCl}$). Zamyka obwód wewnętrzny i zachowuje elektroobojętność: aniony do anody, kationy do katody.'
  - id: woltomierz
    name: Woltomierz
    text: 'Mierzy różnicę potencjałów (w obwodzie otwartym – siłę elektromotoryczną SEM).'
  - id: przewod
    name: Przewód zewnętrzny
    text: 'Tędy płyną **elektrony** – zawsze od anody $(-)$ do katody $(+)$.'
  - id: rownania
    name: Równania połówkowe
    text: 'Anoda: utlenianie, katoda: redukcja. Liczba elektronów oddanych musi być równa liczbie pobranych.'
```

```callout
kind: zapamietaj
title: 'Kluczowe zasady pracy ogniwa galwanicznego (pewniaki maturalne!)'
text: |
  1. **Mnemonik elektrodowy:** **A**noda = **U**tlenianie (obie na samogłoskę), **K**atoda = **R**edukcja (obie na spółgłoskę). W ogniwie galwanicznym anoda jest biegunem **ujemnym $(-)$**, a katoda **dodatnim $(+)$**.
  2. **Która elektroda jest katodą?** Zawsze półogniwo o **wyższym potencjale standardowym $E^\circ$** (silniejszy utleniacz); półogniwo o **niższym $E^\circ$** jest anodą.
  3. **Trzy zadania klucza elektrolitycznego** (np. $\text{KNO}_3$ w agarze):
     - zamyka obwód elektryczny wewnątrz ogniwa (przewodnictwo jonowe),
     - zapobiega bezpośredniemu zmieszaniu roztworów z obu półogniw,
     - wyrównuje ładunek w półogniwach: **aniony** płyną ku **anodzie** (gdzie przybywa kationów $\text{Zn}^{2+}$), a **kationy** płyną ku **katodzie** (gdzie ubywa kationów $\text{Cu}^{2+}$).
     *(Uwaga: jeśli w jednym z półogniw są jony $\text{Ag}^+$ lub $\text{Pb}^{2+}$, w kluczu użyj $\text{KNO}_3$, a NIE $\text{KCl}$, żeby nie wytrącił się osad $\text{AgCl}$ ani $\text{PbCl}_2$!)*
  4. **Co po wyjęciu klucza elektrolitycznego?** Obwód zostaje przerwany i wskazanie woltomierza natychmiast spada do **$0\text{ V}$**!
```

## Konwencja IUPAC zapisu schematu ogniwa i obliczanie SEM°

Ogniwo Daniella to tylko jedna para półogniw. Zestaw w scenie inne pary z tej lekcji i zobacz, co o roli elektrody decyduje.

```scene
model: chemia/redoks-potencjaly
title: 'Dowolne dwa półogniwa: anoda, katoda, schemat i SEM°'
caption: 'Wybierz pod rysunkiem dwa półogniwa. Anodą (−) zostaje to o niższym E° (na osi różowe), katodą (+) to o wyższym (niebieskie); świecący odcinek osi to SEM°. Na szkicu elektrony płyną przewodem od anody do katody, a jony – przez klucz z KNO₃. Pt oznacza elektrodę platynową.'
height: 540
markers: false
params: { tryb: ogniwo, p1: zn, p2: cu }
controls:
  - id: p1
    label: Półogniwo 1
    type: choice
    options: [{ value: zn, label: 'Zn²⁺/Zn' }, { value: fe, label: 'Fe²⁺/Fe' }, { value: ni, label: 'Ni²⁺/Ni' }, { value: cu, label: 'Cu²⁺/Cu' }, { value: fe3, label: 'Fe³⁺/Fe²⁺' }, { value: ag, label: 'Ag⁺/Ag' }]
  - id: p2
    label: Półogniwo 2
    type: choice
    options: [{ value: zn, label: 'Zn²⁺/Zn' }, { value: fe, label: 'Fe²⁺/Fe' }, { value: ni, label: 'Ni²⁺/Ni' }, { value: cu, label: 'Cu²⁺/Cu' }, { value: fe3, label: 'Fe³⁺/Fe²⁺' }, { value: ag, label: 'Ag⁺/Ag' }]
steps:
  - title: 'Ogniwo Daniella w zapisie IUPAC'
    text: 'Niższy potencjał ma cynk ($-0{,}76\ \text{V}$), więc jego półogniwo jest anodą i stoi w schemacie po lewej. $\text{SEM}^\circ = 0{,}34\ \text{V} - (-0{,}76\ \text{V}) = 1{,}10\ \text{V}$ – na osi to długość świecącego odcinka.'
    state: { p1: zn, p2: cu }
  - title: 'Półogniwo redoks z platyną'
    text: 'Jony $\text{Fe}^{3+}$ i $\text{Fe}^{2+}$ są w tym samym roztworze, więc katodą jest drut platynowy – tylko przekazuje elektrony. Miedź oddaje elektrony, jony $\text{Fe}^{3+}$ je przyjmują, a $\text{SEM}^\circ = 0{,}43\ \text{V}$, jak w przykładzie 1.'
    state: { p1: cu, p2: fe3 }
  - title: 'Elektroda wodorowa: punkt zero'
    text: 'Względem elektrody wodorowej ($E^\circ = 0$) mierzy się potencjały standardowe. Miedź ma wyższy potencjał, więc tu anodą jest elektroda wodorowa: na platynie $\text{H}_2$ oddaje elektrony. SEM tego ogniwa, $0{,}34\ \text{V}$, to potencjał standardowy półogniwa miedziowego.'
    state: { p1: h, p2: cu }
  - title: 'Ta sama miedź jako anoda'
    text: 'W parze z półogniwem srebrowym to miedź ma niższy potencjał i staje się anodą – o roli półogniwa decyduje partner. Na każdy atom miedzi przypadają dwa jony $\text{Ag}^+$; stąd zmiany masy elektrod w przykładzie 2.'
    state: { p1: cu, p2: ag }
    focus: rownania
  - title: 'Twoja kolej'
    text: 'Wybierz pod rysunkiem dwa różne półogniwa. Zanim spojrzysz na szkic, przewidź, które będzie anodą, w którą stronę popłyną kationy w kluczu i ile wyniesie $\text{SEM}^\circ$.'
    state: { p1: fe, p2: fe }
parts:
  - id: os
    name: Oś potencjałów E°
    text: 'Półogniwo położone niżej (niższy $E^\circ$) jest anodą, wyżej – katodą. Odcinek między nimi to $\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}}$.'
  - id: ogniwo
    name: Szkic ogniwa
    text: 'Elektrody (metal albo platyna), przewód z woltomierzem i klucz elektrolityczny: elektrony płyną od anody do katody, kationy z klucza – ku katodzie, aniony – ku anodzie.'
  - id: rownania
    name: Schemat i równania
    text: 'Schemat IUPAC (anoda po lewej, `||` – klucz), równania elektrodowe, równanie sumaryczne i obliczenie $\text{SEM}^\circ$.'
```

Aby jednoznacznie zapisać budowę dowolnego ogniwa jednym wierszem, stosujemy międzynarodową **konwencję IUPAC**:

1. **Anodę $(-)$** piszemy zawsze po **lewej** stronie, a **katodę $(+)$** po **prawej** stronie.
2. Pojedyncza pionowa kreska **`|`** oznacza **granicę faz** (np. ciało stałe $|$ roztwór, elektroda $|$ gaz $|$ roztwór).
3. Podwójna pionowa kreska **`||`** oznacza **klucz elektrolityczny** (lub przegrodę porowatą).
4. Przecinek **`,`** oddziela składniki znajdujące się w **tej samej fazie** (np. jony $\text{Fe}^{3+}, \text{Fe}^{2+}$ w jednym roztworze).
5. Elektrody metaliczne lub obojętne ($\text{Pt}$, $\text{C}$) zapisujemy na **zewnętrznych końcach** schematu.

**Przykłady poprawnych schematów IUPAC:**
- Ogniwo Daniella (odwracalne):
  $$
  (-)\ \text{Zn}_{(s)} \mid \text{Zn}^{2+}_{(aq)} \parallel \text{Cu}^{2+}_{(aq)} \mid \text{Cu}_{(s)}\ (+)
  $$
- Ogniwo z półogniwem gazowym (SHE) i półogniwem redoks:
  $$
  (-)\ \text{Pt} \mid \text{H}_{2(g)} \mid \text{H}^+_{(aq)} \parallel \text{Fe}^{3+}_{(aq)}, \text{Fe}^{2+}_{(aq)} \mid \text{Pt}\ (+)
  $$
- Ogniwo Volty (nieodwracalne, wspólny elektrolit bez klucza):
  $$
  (-)\ \text{Zn}_{(s)} \mid \text{H}_2\text{SO}_{4(aq)} \mid \text{Cu}_{(s)}\ (+)
  $$

**Standardowa siła elektromotoryczna ogniwa ($\text{SEM}^\circ$)** wyraża się zawsze wzorem:

$$
\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}}
$$

Dla prawidłowo zaprojektowanego, samorzutnie pracującego ogniwa wartość $\text{SEM}^\circ$ jest **zawsze dodatnia** ($\text{SEM}^\circ > 0$). Pamiętaj: **nigdy nie mnożymy $E^\circ$ przez współczynniki stechiometryczne**!

### Obowiązkowe doświadczenie: budowa ogniwa Daniella i pomiar napięcia

W pracowni do jednej zlewki wlewamy $1\ \text{mol/dm}^3$ roztwór $\text{ZnSO}_4$ i wkładamy oczyszczoną blaszkę $\text{Zn}$, a do drugiej zlewki wlewamy $1\ \text{mol/dm}^3$ roztwór $\text{CuSO}_4$ i wkładamy blaszkę $\text{Cu}$. Obie zlewki łączymy U-rurką (kluczem elektrolitycznym z nasyconym $\text{KCl}$ lub $\text{KNO}_3$ w agarze), a blaszki podłączamy przewodami do woltomierza cyfrowego: blaszkę $\text{Cu}$ do gniazda `(+)` i blaszkę $\text{Zn}$ do gniazda `(-)`.
- **Obserwacje:** Woltomierz wskazuje dodatnie napięcie bliskie $1{,}10\text{ V}$ (przy zamianie przewodów wyświetla $-1{,}10\text{ V}$). Po wyjęciu klucza napięcie natychmiast spada do $0{,}00\text{ V}$. Po długotrwałej pracy pod obciążeniem masa blaszki $\text{Zn}$ maleje, masa blaszki $\text{Cu}$ rośnie, a roztwór $\text{CuSO}_4$ blednie.

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Zaprojektowanie ogniwa dla zadanej reakcji redoks (półogniwo redoks)'
intro: 'Zaprojektuj ogniwo galwaniczne, w którym zachodzi samorzutna reakcja $\text{Cu}_{(s)} + 2\text{Fe}^{3+}_{(aq)} \longrightarrow \text{Cu}^{2+}_{(aq)} + 2\text{Fe}^{2+}_{(aq)}$. Zapisz równania elektrodowe, schemat IUPAC oraz oblicz $\text{SEM}^\circ$, wiedząc, że $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}$ oraz $E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) = +0{,}77\text{ V}$.'
steps:
  - label: '1. Wskazanie anody i katody'
    eq: 'E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V} < E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) = +0{,}77\text{ V}'
    op: 'Niższy potencjał ma miedź (anoda), wyższy ma układ żelaza (katoda)'
  - label: '2. Równania elektrodowe'
    eq: '\text{Anoda } (-): \ \text{Cu} \longrightarrow \text{Cu}^{2+} + 2e^-, \qquad \text{Katoda } (+): \ 2\text{Fe}^{3+} + 2e^- \longrightarrow 2\text{Fe}^{2+}'
    op: 'Ponieważ obie formy żelaza są jonami w roztworze, katodą musi być elektroda obojętna (np. $\text{Pt}$)'
    why: 'W półogniwie redoks nie wolno użyć blaszki żelaznej jako elektrody, bo żelazo samo przereagowałoby z jonami $\text{Fe}^{3+}$!'
  - label: '3. Schemat ogniwa w konwencji IUPAC'
    eq: '(-)\ \text{Cu}_{(s)} \mid \text{Cu}^{2+}_{(aq)} \parallel \text{Fe}^{3+}_{(aq)}, \text{Fe}^{2+}_{(aq)} \mid \text{Pt}\ (+)'
    op: 'Anoda po lewej, klucz $\parallel$ pośrodku, katoda redoks z platyną po prawej'
  - label: '4. Obliczenie SEM°'
    eq: '\text{SEM}^\circ = E^\circ_{\text{kat}} - E^\circ_{\text{an}} = 0{,}77\text{ V} - 0{,}34\text{ V} = 0{,}43\text{ V}'
    op: 'Nie mnożymy $0{,}77\text{ V}$ przez $2$!'
final: '\text{SEM}^\circ = 0{,}43\text{ V}'
```

```derivation
title: 'Przykład 2 – Klasyk maturalny: obliczanie zmiany masy elektrod w ogniwie Cu–Ag'
task: '(-)\ \text{Cu} \mid \text{Cu}^{2+} \parallel \text{Ag}^+ \mid \text{Ag}\ (+), \quad \Delta m_{\text{katody}} = +5{,}40\text{ g}, \quad M_{\text{Cu}} = 63{,}5\ \frac{\text{g}}{\text{mol}}, \quad M_{\text{Ag}} = 107{,}9\ \frac{\text{g}}{\text{mol}}'
idea: 'Elektrony oddane przez anodę w całości trafiają na katodę. Z równania sumarycznego $\text{Cu} + 2\text{Ag}^+ \to \text{Cu}^{2+} + 2\text{Ag}$ wynika, że na każde $2\text{ mole}$ osadzonego srebra roztwarza się dokładnie $1\text{ mol}$ miedzi.'
steps:
  - eq: '\text{Anoda } (-): \ \text{Cu} \longrightarrow \text{Cu}^{2+} + 2e^-; \qquad \text{Katoda } (+): \ 2\text{Ag}^+ + 2e^- \longrightarrow 2\text{Ag}'
    op: 'Zapisujemy równania elektrodowe z równą liczbą elektronów ($2e^-$)'
  - eq: 'n_{\text{Ag}} = \frac{5{,}40\text{ g}}{107{,}9\ \text{g/mol}} \approx 0{,}0500\text{ mol}'
    op: 'Obliczamy liczbę moli srebra osadzonego na katodzie'
  - eq: 'n_{\text{Cu}} = \frac{1}{2} \cdot n_{\text{Ag}} = \frac{1}{2} \cdot 0{,}0500\text{ mol} = 0{,}0250\text{ mol}'
    op: 'Ze stechiometrii ($1\text{ mol Cu} : 2\text{ mole Ag}$) wyznaczamy liczbę moli roztworzonej miedzi'
    why: 'Ten sam ładunek $0{,}0500\text{ mol}\ e^-$ redukuje $0{,}0500\text{ mol}\ \text{Ag}^+$, ale utlenia tylko połowę tej liczby moli dwuwartościowej miedzi.'
  - eq: '\Delta m_{\text{anody}} = -n_{\text{Cu}} \cdot M_{\text{Cu}} = -0{,}0250\text{ mol} \cdot 63{,}5\ \frac{\text{g}}{\text{mol}} \approx -1{,}59\text{ g}'
    op: 'Obliczamy ubytek masy elektrody miedzianej'
final: '\Delta m_{\text{anody}} = -1{,}59\text{ g}'
result: 'Masa katody srebrnej wzrosła o $5{,}40\text{ g}$, a jednocześnie masa anody miedzianej zmalała o $1{,}59\text{ g}$.'
```

```derivation
title: 'Przykład 3 – Wyznaczanie nieznanego potencjału E° z pomiaru SEM ogniwa'
task: '(-)\ \text{M} \mid \text{M}^{2+} \parallel \text{Cu}^{2+} \mid \text{Cu}\ (+), \quad \text{SEM}^\circ = 0{,}62\text{ V}, \quad E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}'
idea: 'Ze schematu IUPAC od razu wiesz, że półogniwo nieznanego metalu $\text{M}$ stoi po lewej (jest anodą), a półogniwo miedziane po prawej (jest katodą). Podstaw dane do wzoru $\text{SEM}^\circ = E^\circ_{\text{kat}} - E^\circ_{\text{an}}$.'
steps:
  - eq: '\text{SEM}^\circ = E^\circ(\text{Cu}^{2+}/\text{Cu}) - E^\circ(\text{M}^{2+}/\text{M})'
    op: 'Zapisujemy wzór na SEM dla podanego schematu'
  - eq: '0{,}62\text{ V} = 0{,}34\text{ V} - E^\circ(\text{M}^{2+}/\text{M})'
    op: 'Podstawiamy znane wartości'
  - eq: 'E^\circ(\text{M}^{2+}/\text{M}) = 0{,}34\text{ V} - 0{,}62\text{ V} = -0{,}28\text{ V}'
    op: 'Wyznaczamy szukany potencjał standardowy (odpowiada kobaltowi $\text{Co}$)'
final: 'E^\circ(\text{M}^{2+}/\text{M}) = -0{,}28\text{ V}'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Analiza ogniwa z elektrodą gazową (chlorową)'
prompt: 'Dane jest ogniwo o schemacie: $(-)\ \text{Fe}_{(s)} \mid \text{Fe}^{2+}_{(aq)} \parallel \text{Cl}^-_{(aq)} \mid \text{Cl}_{2(g)} \mid \text{Pt}\ (+)$, gdzie $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$ oraz $E^\circ(\text{Cl}_2/2\text{Cl}^-) = +1{,}36\text{ V}$. a) Napisz równania procesów na anodzie, katodzie oraz równanie sumaryczne. b) Oblicz $\text{SEM}^\circ$. c) Wskaż kierunek przepływu elektronów w przewodzie oraz jonów $\text{K}^+$ i $\text{NO}_3^-$ w kluczu elektrolitycznym.'
hint: 'Uważaj na znaki przy odejmowaniu liczby ujemnej: $1{,}36 - (-0{,}44)$!'
parts:
  - label: 'a) Równania elektrodowe i sumaryczne'
    steps:
      - eq: '\text{Anoda } (-): \ \text{Fe} \longrightarrow \text{Fe}^{2+} + 2e^-'
        op: 'Utlenianie żelaza'
      - eq: '\text{Katoda } (+): \ \text{Cl}_2 + 2e^- \longrightarrow 2\text{Cl}^-'
        op: 'Redukcja gazowego chloru na platynie'
      - eq: '\text{Sumarycznie: } \text{Fe} + \text{Cl}_2 \longrightarrow \text{Fe}^{2+} + 2\text{Cl}^-'
        op: 'Dodajemy równania stronami'
    final: '\text{Fe} + \text{Cl}_2 \longrightarrow \text{Fe}^{2+} + 2\text{Cl}^-'
  - label: 'b) Obliczenie SEM°'
    steps:
      - eq: '\text{SEM}^\circ = 1{,}36\text{ V} - (-0{,}44\text{ V}) = 1{,}80\text{ V}'
        op: 'Różnica potencjałów katody i anody'
    final: '\text{SEM}^\circ = 1{,}80\text{ V}'
  - label: 'c) Kierunki przepływu ładunków'
    steps:
      - eq: '\text{Elektrony w drucie: } \text{Fe} \longrightarrow \text{Pt}'
        op: 'Zawsze od anody $(-)$ do katody $(+)$'
      - eq: '\text{W kluczu: } \text{NO}_3^- \to \text{półogniwo } \text{Fe}/\text{Fe}^{2+}, \quad \text{K}^+ \to \text{półogniwo chlorowe}'
        op: 'Aniony do anody (równoważą nowe $\text{Fe}^{2+}$), kationy do katody (równoważą nowe $\text{Cl}^-$)'
    final: 'e^-: \text{Fe} \to \text{Pt}; \quad \text{NO}_3^- \to \text{anoda}; \quad \text{K}^+ \to \text{katoda}'
```

```reveal
title: 'Ćwiczenie 2 – Łączna zmiana masy obu elektrod w ogniwie Zn–Ag'
prompt: 'W pracującym ogniwie $(-)\ \text{Zn} \mid \text{Zn}^{2+} \parallel \text{Ag}^+ \mid \text{Ag}\ (+)$ masa elektrody cynkowej zmalała o $1{,}308\text{ g}$. Oblicz przyrost masy elektrody srebrnej oraz $\text{SEM}^\circ$ tego ogniwa. Dane: $M_{\text{Zn}} = 65{,}4\ \text{g/mol}$, $M_{\text{Ag}} = 107{,}9\ \text{g/mol}$, $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V}$, $E^\circ(\text{Ag}^+/\text{Ag}) = +0{,}80\text{ V}$.'
hint: 'Oblicz liczbę moli roztworzonego $\text{Zn}$; liczba moli osadzonego $\text{Ag}$ jest dwa razy większa.'
idea: 'Z równania $\text{Zn} + 2\text{Ag}^+ \to \text{Zn}^{2+} + 2\text{Ag}$ mamy $n_{\text{Ag}} = 2\,n_{\text{Zn}}$.'
steps:
  - eq: 'n_{\text{Zn}} = \frac{1{,}308\text{ g}}{65{,}4\ \text{g/mol}} = 0{,}0200\text{ mol}'
    op: 'Obliczamy liczbę moli utlenionego cynku'
  - eq: 'n_{\text{Ag}} = 2 \cdot 0{,}0200\text{ mol} = 0{,}0400\text{ mol}'
    op: 'Wyznaczamy liczbę moli zredukowanego srebra'
  - eq: '\Delta m_{\text{Ag}} = 0{,}0400\text{ mol} \cdot 107{,}9\ \frac{\text{g}}{\text{mol}} = 4{,}316\text{ g} \approx 4{,}32\text{ g}'
    op: 'Obliczamy przyrost masy katody'
  - eq: '\text{SEM}^\circ = 0{,}80\text{ V} - (-0{,}76\text{ V}) = 1{,}56\text{ V}'
    op: 'Obliczamy standardową SEM ogniwa'
final: '\Delta m_{\text{Ag}} \approx +4{,}32\text{ g}, \qquad \text{SEM}^\circ = 1{,}56\text{ V}'
```

```reveal
title: 'Ćwiczenie 3 – Dobór pary półogniw dającej największą SEM'
prompt: 'Masz do dyspozycji cztery półogniwa: $\text{Mg}^{2+}/\text{Mg}$ ($-2{,}37\text{ V}$), $\text{Zn}^{2+}/\text{Zn}$ ($-0{,}76\text{ V}$), $\text{Cu}^{2+}/\text{Cu}$ ($+0{,}34\text{ V}$) oraz $\text{Ag}^+/\text{Ag}$ ($+0{,}80\text{ V}$). Zbuduj z dwóch spośród nich ogniwo o największej możliwej wartości $\text{SEM}^\circ$: zapisz jego schemat IUPAC, oblicz $\text{SEM}^\circ$ i wskaż elektrolit, który należy umieścić w kluczu (wybierz $\text{KNO}_3$ albo $\text{KCl}$ i uzasadnij wybór).'
hint: 'Największą różnicę potencjałów daje para skrajna (najniższy i najwyższy $E^\circ$). Sprawdź rozpuszczalność $\text{AgCl}$!'
answer: |
  - **Wybrana para:** anoda $\text{Mg}^{2+}/\text{Mg}$ ($-2{,}37\text{ V}$) oraz katoda $\text{Ag}^+/\text{Ag}$ ($+0{,}80\text{ V}$).
  - **Schemat IUPAC:** $(-)\ \text{Mg}_{(s)} \mid \text{Mg}^{2+}_{(aq)} \parallel \text{Ag}^+_{(aq)} \mid \text{Ag}_{(s)}\ (+)$.
  - **Obliczenie SEM:** $\text{SEM}^\circ = 0{,}80\text{ V} - (-2{,}37\text{ V}) = 3{,}17\text{ V}$.
  - **Dobór elektrolitu do klucza:** należy użyć **$\text{KNO}_3$** (a nie $\text{KCl}$), ponieważ jony $\text{Cl}^-$ z $\text{KCl}$ wytrąciłyby z kationami $\text{Ag}^+$ trudno rozpuszczalny osad $\text{AgCl}\downarrow$, zaburzając pracę ogniwa!
```

## Utrwalenie: dopasowanie elementów i kolejność analizy ogniwa

```match
title: 'Dopasuj element lub symbol schematu ogniwa do jego roli'
pairs:
  - left: 'znak $\parallel$ w schemacie IUPAC'
    right: 'klucz elektrolityczny łączący dwa półogniwa'
  - left: 'znak $\mid$ w schemacie IUPAC'
    right: 'granica faz (np. metal / roztwór lub gaz / roztwór)'
  - left: 'półogniwo po lewej stronie schematu'
    right: 'anoda $(-)$, niższy $E^\circ$, zachodzi utlenianie'
  - left: 'półogniwo po prawej stronie schematu'
    right: 'katoda $(+)$, wyższy $E^\circ$, zachodzi redukcja'
  - left: 'przewód zewnętrzny'
    right: 'płyną nim elektrony od anody do katody'
  - left: 'aniony w kluczu elektrolitycznym'
    right: 'migrują w stronę półogniwa anodowego'
```

```order
title: 'Ułóż etapy projektowania ogniwa z dwóch zadanych półogniw'
items:
  - 'Odczytaj w tablicach standardowe potencjały redukcyjne $E^\circ$ obu półogniw.'
  - 'Przypisz niższy $E^\circ$ do anody $(-)$, a wyższy $E^\circ$ do katody $(+)$.'
  - 'Zapisz równanie utleniania dla anody i równanie redukcji dla katody, wyrównując liczbę elektronów.'
  - 'Zapisz schemat ogniwa w konwencji IUPAC: anoda po lewej, podwójna kreska, katoda po prawej.'
  - 'Oblicz $\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}}$ (bez mnożenia przez współczynniki).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – ogniwa galwaniczne, schemat IUPAC i SEM'
questions:
  - question: 'W pracującym ogniwie Daniella $(-)\ \text{Zn} \mid \text{Zn}^{2+} \parallel \text{Cu}^{2+} \mid \text{Cu}\ (+)$ z kluczem zawierającym roztwór $\text{KNO}_3$ prawdziwe jest zdanie:'
    options:
      - text: 'Elektrony płyną przez klucz elektrolityczny od cynku do miedzi.'
        feedback: 'Przez klucz elektrolityczny i roztwory płyną **wyłącznie jony**, nigdy swobodne elektrony!'
      - text: 'Jony $\text{NO}_3^-$ migrują przez klucz w stronę półogniwa cynkowego, a jony $\text{K}^+$ – w stronę półogniwa miedzianego.'
        correct: true
      - text: 'Masa elektrody cynkowej rośnie, a masa elektrody miedzianej maleje.'
        feedback: 'Odwrotnie: cynk się utlenia (roztwarza), więc masa anody maleje, a miedź się osadza, więc masa katody rośnie.'
      - text: 'Jony $\text{K}^+$ migrują do półogniwa cynkowego, gdzie jest nadmiar ładunku dodatniego.'
        feedback: 'Nadmiar kationów $\text{Zn}^{2+}$ w półogniwie anodowym musi zostać zrównoważony przez **aniony** $\text{NO}_3^-$.'
    explanation: 'Na anodzie przybywa kationów $\text{Zn}^{2+}$, więc z klucza dopływają tam aniony $\text{NO}_3^-$; na katodzie ubywa kationów $\text{Cu}^{2+}$, więc dopływają tam kationy $\text{K}^+$.'
  - question: 'Który zapis jest poprawnym schematem IUPAC ogniwa złożonego ze standardowej elektrody wodorowej ($E^\circ = 0{,}00\text{ V}$) i półogniwa cynkowego ($E^\circ = -0{,}76\text{ V}$)?'
    options:
      - text: '$(-)\ \text{Pt} \mid \text{H}_2 \mid \text{H}^+ \parallel \text{Zn}^{2+} \mid \text{Zn}\ (+)$'
        feedback: 'Cynk ma niższy potencjał ($-0{,}76\text{ V} < 0{,}00\text{ V}$), więc to półogniwo cynkowe musi być anodą (po lewej)!'
      - text: '$(-)\ \text{Zn} \mid \text{Zn}^{2+} \parallel \text{H}^+ \mid \text{H}_2 \mid \text{Pt}\ (+)$'
        correct: true
      - text: '$(-)\ \text{Zn}^{2+} \mid \text{Zn} \parallel \text{Pt} \mid \text{H}_2 \mid \text{H}^+\ (+)$'
        feedback: 'Elektrody stałe ($\text{Zn}$ i $\text{Pt}$) zapisujemy zawsze na zewnętrznych końcach schematu, a roztwory przy kluczu.'
      - text: '$(-)\ \text{Zn} \parallel \text{Zn}^{2+} \mid \text{H}^+ \mid \text{H}_2 \mid \text{Pt}\ (+)$'
        feedback: 'Podwójna kreska $\parallel$ oznacza klucz elektrolityczny – stoi między dwoma roztworami, a nie między metalem a roztworem.'
    explanation: 'Półogniwo o niższym potencjale ($\text{Zn}/\text{Zn}^{2+}$) umieszczamy po lewej jako anodę, a elektrodę wodorową po prawej jako katodę (z platyną na zewnątrz).'
  - question: 'Oblicz $\text{SEM}^\circ$ ogniwa $(-)\ \text{Al} \mid \text{Al}^{3+} \parallel \text{Fe}^{2+} \mid \text{Fe}\ (+)$, jeśli $E^\circ(\text{Al}^{3+}/\text{Al}) = -1{,}66\text{ V}$ oraz $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$.'
    options:
      - text: '$+1{,}22\text{ V}$'
        correct: true
      - text: '$-2{,}10\text{ V}$'
        feedback: 'W poprawnie zapisanym ogniwie $\text{SEM}^\circ$ jest zawsze dodatnia – tu dodano oba potencjały zamiast je odjąć.'
      - text: '$+2{,}10\text{ V}$'
        feedback: 'Sprawdź znaki: $-0{,}44 - (-1{,}66) = -0{,}44 + 1{,}66 = +1{,}22\text{ V}$!'
      - text: '$+2{,}00\text{ V}$'
        feedback: 'Nie mnożymy potencjałów przez współczynniki $2$ i $3$ z równania $2\text{Al} + 3\text{Fe}^{2+} \to 2\text{Al}^{3+} + 3\text{Fe}$!'
    explanation: '$\text{SEM}^\circ = E^\circ_{\text{kat}} - E^\circ_{\text{an}} = -0{,}44\text{ V} - (-1{,}66\text{ V}) = +1{,}22\text{ V}$.'
  - question: 'Dlaczego w ogniwie z półogniwem $\text{Fe}^{3+}/\text{Fe}^{2+}$ stosujemy elektrodę z platyny lub grafitu?'
    options:
      - text: 'Ponieważ platyna ulega utlenianiu szybciej niż żelazo.'
        feedback: 'Platyna jest metalem szlachetnym i NIE bierze udziału w reakcji chemicznej.'
      - text: 'Ponieważ obie formy redoks ($\text{Fe}^{3+}$ i $\text{Fe}^{2+}$) są jonami w roztworze, więc potrzebny jest bierny chemicznie przewodnik wymieniający elektrony.'
        correct: true
      - text: 'Ponieważ platyna zastępuje klucz elektrolityczny.'
        feedback: 'Klucz elektrolityczny nadal jest niezbędny.'
      - text: 'Ponieważ jony $\text{Fe}^{3+}$ nie przewodzą prądu w wodzie.'
        feedback: 'Roztwór soli żelaza(III) bardzo dobrze przewodzi prąd jonowy.'
    explanation: 'W półogniwach redoks elektroda obojętna ($\text{Pt}$ lub grafit) służy wyłącznie jako powierzchnia doprowadzająca lub odbierająca elektrony bez roztwarzania się.'
  - question: 'Co stanie się ze wskazaniem woltomierza podłączonego do ogniwa Daniella, jeśli wyjmiesz klucz elektrolityczny z jednej ze zlewek?'
    options:
      - text: 'Wzrośnie dwukrotnie.'
        feedback: 'Bez klucza nie ma zamkniętego obwodu.'
      - text: 'Nie zmieni się, bo elektrony płyną tylko przewodem zewnętrznym.'
        feedback: 'Bez przepływu jonów przez klucz obwód jest otwarty i natychmiast ustaje możliwość pomiaru napięcia między rozdzielonymi półogniwami.'
      - text: 'Spadnie natychmiast do $0\text{ V}$.'
        correct: true
      - text: 'Zmieni znak na przeciwny.'
        feedback: 'Znak zmienia się przy zamianie przewodów na zaciskach woltomierza, nie przy przerwaniu obwodu.'
    explanation: 'Klucz elektrolityczny zamyka obwód wewnętrzny ogniwa – jego wyjęcie przerywa obwód, a woltomierz wskazuje $0\text{ V}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Ogniwa galwaniczne i SEM – esencja maturalna'
text: |
  - **Ogniwo galwaniczne** zamienia energię samorzutnej reakcji redoks na energię elektryczną dzięki rozdzieleniu utleniania (**anoda $(-)$**, niższy $E^\circ$) i redukcji (**katoda $(+)$**, wyższy $E^\circ$).
  - Wyróżniamy półogniwa **I rodzaju** ($\text{M}|\text{M}^{n+}$), **redoks** ($\text{Pt}|\text{Fe}^{3+},\text{Fe}^{2+}$) oraz **gazowe** (w tym standardową elektrodę wodorową SHE: $\text{Pt}|\text{H}_2|\text{H}^+$, $E^\circ = 0{,}00\text{ V}$).
  - **Konwencja IUPAC**: anoda po lewej, katoda po prawej, `|` oznacza granicę faz, `||` klucz elektrolityczny, a przecinek składniki w tej samej fazie. W przewodzie elektrony płyną od $(-)$ do $(+)$, a w kluczu **aniony płyną ku anodzie, kationy ku katodzie**.
  - **Siłę elektromotoryczną** obliczamy ze wzoru $\text{SEM}^\circ = E^\circ_{\text{katody}} - E^\circ_{\text{anody}} > 0$ (nigdy nie mnożąc $E^\circ$ przez współczynniki!), a zmiany masy elektrod wyznaczamy z bilansu elektronowego równań elektrodowych.
```
