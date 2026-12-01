---
title: "Mieszanina, związek chemiczny, pierwiastek: żelazo i siarka"
requirements: ["I.7"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz pierwiastek (substancję prostą), związek chemiczny i mieszaninę,'
  - 'opiszesz doświadczenie z żelazem i siarką: obserwacje przed reakcją i po niej,'
  - 'wymienisz różnice między mieszaniną a związkiem chemicznym (skład, właściwości, sposób rozdzielania),'
  - 'zaklasyfikujesz substancje z otoczenia do pierwiastków, związków chemicznych i mieszanin.'
keywords: [pierwiastek, substancja prosta, związek chemiczny, mieszanina, żelazo, siarka, siarczek żelaza(II), magnes, stały skład]
---

## Szare i żółte

Na jednym szkiełku leżą szare opiłki żelaza, na drugim – żółta siarka w proszku. Jeśli je zmieszasz, dostaniesz szarożółty proszek. Jeśli ten proszek ogrzejesz, powstanie szaroczarna bryłka.

Proszek i bryłka zawierają te same atomy: żelaza i siarki. A jednak to dwa zupełnie różne „rodzaje” materii. Proszek to **mieszanina**, a bryłka – **związek chemiczny**. Na tej lekcji zobaczysz, po czym je odróżnić.

## Doświadczenie: żelazo i siarka przed reakcją i po niej

**Problem badawczy:** Czy po ogrzaniu mieszaniny żelaza z siarką powstaje nowa substancja?

**Hipoteza:** Po ogrzaniu żelazo łączy się z siarką w nową substancję, która ma inne właściwości niż składniki.

**Potrzebne materiały:** opiłki żelaza (ok. $3{,}5\ \text{g}$), siarka w proszku (ok. $2\ \text{g}$), dwa szkiełka zegarkowe, kartka papieru, magnes w foliowym woreczku, zlewka z wodą, probówka z trudnotopliwego szkła, statyw z łapą, palnik, bagietka.

```callout
kind: uwaga
title: Bezpieczeństwo
text: 'Ogrzewanie mieszaniny to pokaz nauczyciela pod wyciągiem, w okularach ochronnych. Przy wylocie probówki część siarki może się spalić – powstaje wtedy drażniący tlenek siarki(IV). Nie pochylaj się nad probówką. Gorącej probówki nie dotykaj, a produkt wyjmuje nauczyciel po ostygnięciu.'
```

```scene
model: chemia/zelazo-i-siarka
title: Żelazo i siarka – mieszanina i związek
caption: 'Wybierz etap przyciskami pod rysunkiem. W pracowni magnes owija się folią, żeby opiłki dało się z niego zsunąć. Lupa pokazuje model drobinowy – kulki nie zachowują proporcji.'
height: 470
controls:
  - id: etap
    label: Etap
    type: choice
    value: skladniki
    options: [{ value: skladniki, label: '1. składniki' }, { value: mieszanina, label: '2. mieszanina' }, { value: ogrzewanie, label: '3. ogrzewanie' }, { value: produkt, label: '4. produkt' }]
  - { id: magnes, label: Magnes, type: toggle, value: false }
  - { id: lupa, label: Lupa, type: toggle, value: true }
steps:
  - title: Dwie substancje proste
    text: 'Żelazo jest szare i przyciąga je magnes. Siarka jest żółta, krucha i magnes jej nie przyciąga. W lupie: ziarno żelaza to same atomy żelaza, ziarno siarki – same atomy siarki.'
    state: { etap: skladniki, magnes: false, lupa: true }
    focus: lupa
  - title: Mieszamy
    text: 'Po zmieszaniu na kartce nadal widać szare opiłki i żółte drobinki siarki. Każdy składnik zachował swój wygląd.'
    state: { etap: mieszanina, magnes: false, lupa: true }
    focus: mieszanina
  - title: Magnes rozdziela mieszaninę
    text: 'Magnes przyciąga opiłki żelaza, a siarka zostaje na kartce. Mieszaninę rozdzielasz prostym sposobem fizycznym – bez żadnej reakcji.'
    state: { etap: mieszanina, magnes: true, lupa: true }
    focus: magnes
  - title: Ogrzewanie
    text: 'Mieszanina jest w probówce. Naciśnij **Ogrzewaj** i patrz na dno probówki, a potem na palnik.'
    state: { etap: ogrzewanie, lupa: true }
    focus: probowka
  - title: Żarzy się samo
    text: 'Gdy dno się rozżarzy, nauczyciel odsuwa palnik. Mimo to żarzenie przechodzi przez całą zawartość probówki. Reakcja sama wydziela tyle ciepła, że podtrzymuje się do końca.'
    state: { etap: ogrzewanie, lupa: true, gotowe: true }
    focus: siarczek
  - title: Nowa substancja
    text: 'Produkt to szaroczarna, krucha bryłka – **siarczek żelaza(II)**. Magnes go nie przyciąga, a w lupie atomy żelaza i siarki są ułożone na przemian, w stosunku 1 : 1.'
    state: { etap: produkt, magnes: true, lupa: true }
    focus: siarczek
  - title: Twoja kolej
    text: 'Przełączaj etapy 2 i 4 oraz magnes. Wypisz trzy różnice między mieszaniną a produktem reakcji.'
    state: { etap: mieszanina, magnes: false, lupa: false }
parts:
  - id: zelazo
    name: Żelazo
    text: 'Szary metal – tu w postaci drobnych opiłków. Przyciąga go magnes. Tonie w wodzie.'
  - id: siarka
    name: Siarka
    text: 'Żółte, kruche ciało stałe. Magnes jej nie przyciąga. Drobny proszek siarki nie zwilża się wodą i unosi się na jej powierzchni.'
  - id: mieszanina
    name: Mieszanina
    text: 'Żelazo i siarka obok siebie. Każdy składnik zachowuje swoje właściwości, a ich ilości mogą być dowolne.'
  - id: magnes
    name: Magnes
    text: 'Przyciąga żelazo. W mieszaninie wyciąga opiłki, a na siarczek żelaza(II) nie działa.'
  - id: probowka
    name: Probówka
    text: 'Z trudnotopliwego szkła, umocowana w łapie statywu. Ogrzewamy ją od dołu.'
  - id: palnik
    name: Palnik
    text: 'Potrzebny tylko do rozpoczęcia reakcji. Potem reakcja biegnie sama.'
  - id: siarczek
    name: Siarczek żelaza(II)
    text: 'Nowa substancja: szaroczarna i krucha, nie przyciąga jej magnes. Na każdy atom żelaza przypada w niej jeden atom siarki: $\text{FeS}$.'
  - id: lupa
    name: Lupa – model drobinowy
    text: 'W mieszaninie atomy żelaza i atomy siarki tworzą osobne ziarna. W związku atomy obu pierwiastków są połączone i ułożone na przemian.'
```

**Obserwacje** zapisz w tabeli:

| Próba | Żelazo | Siarka | Mieszanina | Produkt ogrzewania |
|---|---|---|---|---|
| wygląd | szare opiłki | żółty proszek | widać szare i żółte drobiny | szaroczarna, krucha bryłka |
| magnes | przyciąga | nie przyciąga | wyciąga opiłki, siarka zostaje | nie przyciąga |
| woda | opiłki toną | proszek pływa po powierzchni | żelazo tonie, siarka pływa | bryłka tonie, nie rozdziela się |

**Wniosek:** Podczas ogrzewania żelazo i siarka przereagowały. Powstała nowa substancja – **siarczek żelaza(II)** – o innych właściwościach niż oba składniki. Hipoteza się potwierdziła.

**Równanie reakcji:**

$$
\text{Fe} + \text{S} \to \text{FeS}
$$

```callout
kind: wskazowka
title: Co, jeśli wynik wyjdzie inaczej?
text: 'Jeżeli magnes przyciąga trochę produktu, w probówce zostało żelazo, które nie przereagowało. Zwykle powodem jest za krótkie ogrzewanie, słabo wymieszane składniki albo zbyt mało siarki. Żelazo i siarka łączą się zawsze w tym samym stosunku mas: na $7\ \text{g}$ żelaza przypadają $4\ \text{g}$ siarki. Nadmiar jednego ze składników zostaje w produkcie jako domieszka.'
```

## Pierwiastek, związek chemiczny, mieszanina

Żelazo i siarka to **pierwiastki**. Każdy z nich jest zbudowany z atomów jednego rodzaju – o tej samej liczbie atomowej $Z$. Takie substancje nazywamy też **substancjami prostymi**.

Siarczek żelaza(II) to **związek chemiczny**. Jest zbudowany z atomów dwóch pierwiastków, które połączyły się w reakcji chemicznej. Ma stały skład i własne właściwości.

Proszek z obu składników to **mieszanina**. Żelazo i siarka leżą w nim obok siebie, ale nie są połączone. Każdy składnik zachowuje swoje właściwości.

```callout
kind: definicja
title: Trzy pojęcia
text: |
  - **Pierwiastek** (substancja prosta) – substancja zbudowana z atomów o tej samej liczbie atomowej $Z$, np. żelazo, siarka, tlen, miedź.
  - **Związek chemiczny** – substancja zbudowana z atomów co najmniej dwóch pierwiastków połączonych chemicznie w stałym stosunku, np. siarczek żelaza(II) $\text{FeS}$, woda $\text{H}_2\text{O}$.
  - **Mieszanina** – co najmniej dwie substancje zmieszane ze sobą, ale niepołączone chemicznie, np. żelazo z siarką, powietrze, woda z solą.
```

Najważniejsze różnice między mieszaniną a związkiem chemicznym zbiera tabela:

| | Mieszanina | Związek chemiczny |
|---|---|---|
| jak powstaje | przez zmieszanie (zjawisko fizyczne) | w reakcji chemicznej |
| skład | dowolny – składników może być więcej albo mniej | stały – np. w $\text{FeS}$ zawsze 1 atom Fe na 1 atom S |
| właściwości | składniki zachowują swoje właściwości | nowe, inne niż właściwości pierwiastków |
| rozdzielanie | metodami fizycznymi (magnes, sączenie, odparowanie, destylacja) | tylko w reakcji chemicznej |

Zwróć uwagę na ostatni wiersz. Siarczku żelaza(II) nie rozdzielisz magnesem ani wodą. Atomy żelaza i siarki są w nim połączone, więc do ich rozdzielenia potrzebna byłaby kolejna reakcja chemiczna.

## Ćwiczenia

```match
title: Pierwiastek, związek czy mieszanina?
pairs:
  - { left: 'miedź w przewodzie elektrycznym', right: 'pierwiastek' }
  - { left: 'woda destylowana', right: 'związek chemiczny' }
  - { left: 'powietrze', right: 'mieszanina jednorodna' }
  - { left: 'piasek z opiłkami żelaza', right: 'mieszanina niejednorodna' }
```

```reveal
title: Zadanie 1 – więcej siarki, niż trzeba
prompt: 'Uczniowie zmieszali $7\ \text{g}$ żelaza z $6\ \text{g}$ siarki i ogrzali. Żelazo przereagowało całkowicie. a) Ile gramów siarczku żelaza(II) powstało? b) Co jeszcze zostało w probówce i ile tego było?'
hint: 'Żelazo i siarka łączą się zawsze w stosunku mas $7 : 4$.'
parts:
  - label: 'a) Masa siarczku'
    task: 'm_{\text{FeS}} = m_{\text{Fe}} + m_{\text{S, która przereagowała}}'
    idea: 'Na $7\ \text{g}$ żelaza przypadają dokładnie $4\ \text{g}$ siarki – tylko ta siarka wchodzi do związku.'
    steps:
      - eq: 'm_{\text{FeS}} = 7\ \text{g} + 4\ \text{g} = 11\ \text{g}'
    final: 'm_{\text{FeS}} = 11\ \text{g}'
  - label: 'b) Nadmiar siarki'
    task: '6\ \text{g} - 4\ \text{g}'
    steps:
      - eq: '6\ \text{g} - 4\ \text{g} = 2\ \text{g}'
    final: 'm_{\text{S, nadmiar}} = 2\ \text{g}'
result: 'W probówce jest $11\ \text{g}$ siarczku żelaza(II) i $2\ \text{g}$ siarki, która nie przereagowała. Razem to znów **mieszanina** – siarki z siarczkiem.'
```

```reveal
title: Zadanie 2 – jak je odróżnić?
prompt: 'Masz dwie probówki z szarawym proszkiem. W jednej jest mieszanina żelaza z siarką, w drugiej – sproszkowany siarczek żelaza(II). Zaproponuj prosty sposób, żeby je odróżnić, i opisz, co zobaczysz.'
hint: 'Jaką właściwość traci żelazo, gdy połączy się z siarką?'
answer: 'Wysyp każdą próbkę na kartkę i zbliż do niej magnes w foliowym woreczku. Z mieszaniny magnes wyciągnie szare opiłki żelaza, a na kartce zostanie żółta siarka. Siarczka żelaza(II) magnes nie przyciągnie – proszek zostanie na miejscu. Można też wsypać próbki do wody: w mieszaninie żółta siarka zostanie na powierzchni, a żelazo opadnie na dno.'
```

## Sprawdź się

```quiz
title: Mieszanina, związek, pierwiastek
questions:
  - question: 'Która substancja jest pierwiastkiem?'
    options:
      - text: 'siarka'
        correct: true
      - text: 'woda'
        feedback: 'Woda $\text{H}_2\text{O}$ składa się z atomów dwóch pierwiastków – to związek chemiczny.'
      - text: 'siarczek żelaza(II)'
        feedback: '$\text{FeS}$ zawiera atomy żelaza i siarki – to związek chemiczny.'
      - text: 'powietrze'
        feedback: 'Powietrze to mieszanina kilku gazów.'
  - question: 'Po czym poznać, że po ogrzaniu żelaza z siarką powstał związek chemiczny, a nie mieszanina?'
    options:
      - text: 'Produkt ma nowe właściwości – na przykład nie przyciąga go magnes.'
        correct: true
      - text: 'Produkt jest cięższy od każdego ze składników osobno.'
        feedback: 'Mieszanina też waży więcej niż każdy składnik osobno. O związku świadczą nowe właściwości.'
      - text: 'Produkt jest ciałem stałym.'
        feedback: 'Żelazo, siarka i ich mieszanina też są ciałami stałymi.'
      - text: 'W produkcie nadal widać szare i żółte drobiny.'
        feedback: 'Tak wygląda mieszanina. W związku drobin składników nie widać – to jedna nowa substancja.'
  - question: 'Którą mieszaninę i jaką metodą rozdzielisz najprościej?'
    options:
      - text: 'opiłki żelaza z siarką – magnesem'
        correct: true
      - text: 'siarczek żelaza(II) – magnesem'
        feedback: 'Siarczek żelaza(II) to związek chemiczny, a nie mieszanina. Magnes go nie przyciąga.'
      - text: 'wodę – sączeniem'
        feedback: 'Czysta woda to związek chemiczny. Sączenie oddziela tylko ciało stałe nierozpuszczone w cieczy.'
  - question: 'Które zdanie o związku chemicznym jest prawdziwe?'
    options:
      - text: 'Ma stały skład – pierwiastki są w nim zawsze w tym samym stosunku.'
        correct: true
      - text: 'Jego składniki można zmieszać w dowolnych ilościach.'
        feedback: 'To cecha mieszaniny. W związku stosunek pierwiastków jest stały.'
      - text: 'Składniki zachowują w nim swoje właściwości.'
        feedback: 'To cecha mieszaniny. Związek ma nowe właściwości – siarczek żelaza(II) nie jest ani żółty, ani przyciągany przez magnes.'
      - text: 'Można go rozdzielić na pierwiastki przez sączenie.'
        feedback: 'Związek rozkłada się na pierwiastki tylko w reakcji chemicznej.'
  - question: 'Woda z solą to:'
    options:
      - text: 'mieszanina'
        correct: true
      - text: 'związek chemiczny'
        feedback: 'Sól i wodę można zmieszać w różnych ilościach i rozdzielić przez odparowanie – to cechy mieszaniny.'
      - text: 'pierwiastek'
        feedback: 'Pierwiastek zbudowany jest z atomów jednego rodzaju. Woda z solą zawiera dwie różne substancje.'
```

## Podsumowanie

- **Pierwiastek** (substancja prosta) jest zbudowany z atomów jednego rodzaju, np. żelazo, siarka.
- **Związek chemiczny** powstaje w reakcji chemicznej. Ma stały skład i nowe właściwości, np. siarczek żelaza(II) $\text{FeS}$: $\text{Fe} + \text{S} \to \text{FeS}$.
- **Mieszanina** to substancje zmieszane, ale niepołączone. Składniki zachowują swoje właściwości, a ich ilości mogą być dowolne.
- Mieszaninę rozdzielasz metodami fizycznymi (np. magnesem), a związek chemiczny – tylko w reakcji chemicznej.
- W doświadczeniu z żelazem i siarką mieszaninę rozdziela magnes, a produktu ogrzewania – już nie.
