---
title: "Kwas octowy: właściwości i reakcje"
requirements: ["IX.5"]
minutes: 45
status: szkic
goals:
  - 'zbadasz właściwości fizyczne kwasu etanowego (octowego) i odczyn jego roztworu,'
  - 'zapiszesz równanie dysocjacji kwasu octowego i wyjaśnisz, który atom wodoru się odrywa,'
  - 'zapiszesz równania reakcji kwasu octowego z metalami, tlenkami metali i wodorotlenkami,'
  - 'nazwiesz sole kwasu octowego – octany.'
keywords: [kwas etanowy, kwas octowy, ocet, dysocjacja, odczyn kwasowy, octany, octan sodu, octan magnezu, octan miedzi(II), kwas słaby, zobojętnianie]
---

## Ocet z zapomnianego wina

Otwarta butelka wina po kilku tygodniach kwaśnieje i pachnie octem. To praca bakterii octowych: zamieniają etanol w kwas octowy, korzystając z tlenu z powietrza.

$$
\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \xrightarrow{\text{bakterie}} \text{CH}_3\text{COOH} + \text{H}_2\text{O}
$$

Ocet z kuchni to roztwór kwasu octowego w wodzie, zwykle 6- albo 10-procentowy. Wzór i nazwy kwasu octowego znasz z [lekcji o kwasach karboksylowych](/lekcja/pp2025-sp-8-chemia/kwasy-karboksylowe). Teraz sprawdzimy, czy zachowuje się jak „prawdziwy” kwas – taki jak kwas solny.

## Badamy kwas octowy

**Problem badawczy:** Czy kwas octowy ma właściwości typowe dla kwasów?

**Hipoteza:** Roztwór kwasu octowego ma odczyn kwasowy, reaguje z magnezem (wydziela się wodór), z tlenkiem miedzi(II) i z zasadą sodową. Powstają sole – octany.

**Odczynniki i sprzęt:** ocet spirytusowy (10-procentowy roztwór kwasu octowego), uniwersalny papierek wskaźnikowy, oranż metylowy, wstążka magnezowa, tlenek miedzi(II), zasada sodowa, fenoloftaleina, probówki, zlewka z gorącą wodą (łaźnia wodna), okulary ochronne i rękawice.

```steps
title: Przebieg i obserwacje
steps:
  - icon: 👃
    title: Wygląd i zapach
    text: 'Obejrzyj ocet i ostrożnie powąchaj, nawiewając ręką. Obserwacja: bezbarwna ciecz o ostrym zapachu octu. Kwas octowy miesza się z wodą w każdym stosunku.'
  - icon: 1️⃣
    title: Odczyn
    text: 'Zanurz w occie papierek uniwersalny, a do drugiej porcji dodaj kroplę oranżu metylowego. Obserwacja: papierek zabarwia się na czerwono (pH ok. 3), oranż metylowy – też na czerwono.'
  - icon: 2️⃣
    title: Magnez
    text: 'Do probówki z octem wrzuć kawałek wstążki magnezowej. Obserwacja: z powierzchni metalu spokojnie wydzielają się pęcherzyki gazu, magnez powoli znika.'
  - icon: 3️⃣
    title: Tlenek miedzi(II)
    text: 'Do probówki z octem wsyp szczyptę czarnego tlenku miedzi(II) i wstaw ją do gorącej wody. Obserwacja: czarny proszek stopniowo znika, roztwór robi się niebieskozielony.'
  - icon: 4️⃣
    title: Zasada sodowa
    text: 'Do probówki z zasadą sodową dodaj kroplę fenoloftaleiny – roztwór jest malinowy. Dodawaj ocet kroplami. Obserwacja: malinowa barwa znika.'
done: Teraz wnioski i równania.
```

**Wnioski:** Kwas octowy ma właściwości kwasów. Jego roztwór ma odczyn kwasowy. Kwas octowy reaguje z aktywnym metalem (wydziela się wodór), z tlenkiem metalu i z wodorotlenkiem – w każdej z tych reakcji powstaje sól kwasu octowego, czyli **octan**.

```callout
kind: uwaga
title: Ocet tak, stężony kwas – ostrożnie
text: 'Stężony kwas octowy jest żrący, a jego opary drażnią oczy i drogi oddechowe. W pracowni używamy rozcieńczonego roztworu albo octu, w okularach ochronnych. Zapach sprawdzamy, nawiewając go ręką, nigdy wprost znad naczynia.'
```

## Skąd odczyn kwasowy: dysocjacja

W cząsteczce kwasu octowego są cztery atomy wodoru. Odrywa się tylko jeden – ten z grupy $-\text{COOH}$.

```scene
model: chemia/dysocjacja
title: Kwas octowy i kwas solny w wodzie
caption: 'Model jednej cząsteczki. W roztworze kwasu octowego na jony rozpada się tylko niewielka część cząsteczek, w roztworze kwasu solnego – praktycznie wszystkie. Wielkości drobin są umowne.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Kwas
    type: choice
    options: [{ value: ch3cooh, label: 'CH₃COOH' }, { value: hcl, label: 'HCl' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: false }
steps:
  - title: Cząsteczka kwasu octowego
    text: 'Grupa $\text{CH}_3$ i grupa karboksylowa $-\text{COOH}$. Trzy atomy wodoru są związane z węglem, jeden – z tlenem.'
    state: { zwiazek: ch3cooh, rozpad: false }
  - title: Odrywa się wodór z grupy –COOH
    text: 'W wodzie od grupy karboksylowej odrywa się kation $\text{H}^+$. Zostaje **anion octanowy** $\text{CH}_3\text{COO}^-$. Atomy wodoru przy węglu zostają na miejscu.'
    state: { zwiazek: ch3cooh, rozpad: true }
    focus: wodor
  - title: Dlaczego właśnie ten wodór?
    text: 'Tlen mocno przyciąga elektrony wiązania z wodorem, dlatego ten wodór łatwo odrywa się jako jon $\text{H}^+$. Węgiel przyciąga elektrony słabo – wodory przy nim się nie odrywają.'
    state: { zwiazek: ch3cooh, rozpad: true }
    focus: reszta
  - title: Porównaj z kwasem solnym
    text: 'Chlorowodór w wodzie też oddaje kation $\text{H}^+$. Różnica: w kwasie solnym rozpadają się prawie wszystkie cząsteczki, w occie – tylko niewielka ich część.'
    state: { zwiazek: hcl, rozpad: true }
parts:
  - id: wodor
    name: Kation wodoru
    text: 'Jon $\text{H}^+$ oderwany od grupy $-\text{COOH}$. To on nadaje roztworowi odczyn kwasowy.'
  - id: reszta
    name: Anion reszty kwasowej
    text: 'W kwasie octowym – anion octanowy $\text{CH}_3\text{COO}^-$, z trzema atomami wodoru przy węglu.'
  - id: woda
    name: Woda
    text: 'Dysocjacja zachodzi w wodzie – dlatego wzór wody piszemy nad strzałką.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Po lewej cząsteczka kwasu, po prawej jony. Suma ładunków po prawej wynosi zero.'
```

$$
\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+
$$

```callout
kind: zapamietaj
title: Kwas octowy jest kwasem słabym
text: 'W roztworze kwasu octowego na jony rozpada się tylko niewielka część cząsteczek. Jonów $\text{H}^+$ jest więc mniej niż w kwasie solnym o tym samym stężeniu. Dlatego kwas octowy reaguje spokojniej – np. magnez wydziela w nim wodór wolniej niż w kwasie solnym.'
```

## Reakcje kwasu octowego – sole zwane octanami

Sól kwasu octowego to kation metalu i **anion octanowy** $\text{CH}_3\text{COO}^-$ (wartościowość reszty: I). We wzorze octanu metal zapisujemy na końcu: $\text{CH}_3\text{COONa}$, $(\text{CH}_3\text{COO})_2\text{Mg}$. Nazwa: *octan* + nazwa metalu.

```scene
model: chemia/sole-skladanka
title: Octany – sole kwasu octowego
caption: 'Jony narysowane osobno – w krysztale soli jest ich ogromnie dużo. Wielkości drobin i kolory pierwiastków są umowne. Zwróć uwagę, że w octanach metal zapisujemy na końcu wzoru.'
height: 470
params: { widok: skladanka, krzyz: false, reszta: ch3coo }
controls:
  - id: metal
    label: Kation metalu
    type: choice
    options: [{ value: na, label: 'Na⁺' }, { value: k, label: 'K⁺' }, { value: mg, label: 'Mg²⁺' }, { value: al, label: 'Al³⁺' }, { value: cu, label: 'Cu²⁺' }]
steps:
  - title: Octan sodu
    text: 'Jeden kation $\text{Na}^+$ i jeden anion octanowy $\text{CH}_3\text{COO}^-$. Wzór: $\text{CH}_3\text{COONa}$ – metal na końcu.'
    state: { metal: na, reszta: ch3coo, etap: 5 }
    focus: wzor
  - title: Anion octanowy to cała grupa
    text: 'Ładunek $1-$ ma cała reszta $\text{CH}_3\text{COO}$ w przerywanej obwódce – dwa atomy węgla, dwa tlenu i trzy wodoru.'
    state: { metal: na, reszta: ch3coo, etap: 5 }
    focus: anion
  - title: Octan magnezu
    text: 'Kation $\text{Mg}^{2+}$ potrzebuje dwóch anionów octanowych. Resztę bierzemy w nawias: $(\text{CH}_3\text{COO})_2\text{Mg}$.'
    state: { metal: mg, reszta: ch3coo, etap: 5 }
    focus: bilans
  - title: Twoja kolej
    text: 'Wybierz kation miedzi(II), a potem glinu. Zanim spojrzysz na wzór, przewidź, ile anionów octanowych będzie potrzebnych.'
    state: { metal: cu, reszta: ch3coo, etap: 1 }
parts:
  - id: kation
    name: Kation metalu
    text: 'Jon dodatni. Jego ładunek jest równy wartościowości metalu.'
  - id: anion
    name: Anion octanowy
    text: 'Reszta kwasu octowego $\text{CH}_3\text{COO}^-$ – jeden jon z siedmiu atomów, o ładunku $1-$.'
  - id: bilans
    name: Bilans ładunków
    text: 'Suma ładunków kationów i anionów musi wynosić zero.'
  - id: wzor
    name: Wzór octanu
    text: 'Reszta octanowa na początku, metal na końcu. Gdy anionów jest więcej niż jeden – reszta w nawiasie z indeksem.'
  - id: nazwa
    name: Nazwa
    text: '*Octan* + nazwa metalu w dopełniaczu, np. octan sodu, octan miedzi(II).'
```

Równania reakcji z doświadczenia:

$$
\begin{gathered}
2\,\text{CH}_3\text{COOH} + \text{Mg} \longrightarrow (\text{CH}_3\text{COO})_2\text{Mg} + \text{H}_2\uparrow \\
2\,\text{CH}_3\text{COOH} + \text{CuO} \longrightarrow (\text{CH}_3\text{COO})_2\text{Cu} + \text{H}_2\text{O} \\
\text{CH}_3\text{COOH} + \text{NaOH} \longrightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O}
\end{gathered}
$$

| Z czym reaguje kwas octowy | Przykład | Powstaje |
|---|---|---|
| metal aktywny | $2\,\text{CH}_3\text{COOH} + \text{Zn} \longrightarrow (\text{CH}_3\text{COO})_2\text{Zn} + \text{H}_2\uparrow$ | octan cynku i wodór |
| tlenek metalu | $2\,\text{CH}_3\text{COOH} + \text{MgO} \longrightarrow (\text{CH}_3\text{COO})_2\text{Mg} + \text{H}_2\text{O}$ | octan magnezu i woda |
| wodorotlenek | $\text{CH}_3\text{COOH} + \text{KOH} \longrightarrow \text{CH}_3\text{COOK} + \text{H}_2\text{O}$ | octan potasu i woda |

To te same typy reakcji, które znasz z [lekcji o zobojętnianiu i otrzymywaniu soli](/lekcja/pp2025-sp-8-chemia/laboratorium-reakcja-zobojetniania). Kwas octowy zachowuje się tu jak kwasy nieorganiczne.

```derivation
title: Kwas octowy i wodorotlenek wapnia
task: '\text{CH}_3\text{COOH} + \text{Ca(OH)}_2 \longrightarrow\ ?'
idea: 'Kation $\text{Ca}^{2+}$ wiąże dwa aniony octanowe, więc potrzeba dwóch cząsteczek kwasu. Każdy oddany jon $\text{H}^+$ łączy się z jednym $\text{OH}^-$ w cząsteczkę wody.'
steps:
  - eq: '\text{CH}_3\text{COOH} + \text{Ca(OH)}_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}'
    op: 'Uzgadniamy resztę octanową: po prawej są dwie, więc $2\,\text{CH}_3\text{COOH}$'
  - eq: '2\,\text{CH}_3\text{COOH} + \text{Ca(OH)}_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodę: dwa jony $\text{H}^+$ i dwa jony $\text{OH}^-$ dają $2\,\text{H}_2\text{O}$'
  - eq: '2\,\text{CH}_3\text{COOH} + \text{Ca(OH)}_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + 2\,\text{H}_2\text{O}'
final: '2\,\text{CH}_3\text{COOH} + \text{Ca(OH)}_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + 2\,\text{H}_2\text{O}'
result: 'Powstały octan wapnia i woda. Sprawdzenie: C $4 = 4$, H $8 + 2 = 6 + 4$, O $4 + 2 = 4 + 2$, Ca $1 = 1$.'
```

## Poćwicz

```reveal
title: Zadanie 1 – dokończ równania
prompt: 'Dokończ i uzgodnij równania reakcji kwasu octowego: a) z potasem, b) z tlenkiem wapnia, c) z wodorotlenkiem sodu. Nazwij powstałe sole.'
parts:
  - label: 'a)'
    task: '\text{CH}_3\text{COOH} + \text{K} \longrightarrow\ ?'
    idea: 'Metal wypiera wodór z grupy $-\text{COOH}$. Cząsteczka $\text{H}_2$ ma dwa atomy wodoru, więc potrzeba dwóch cząsteczek kwasu.'
    steps:
      - eq: '2\,\text{CH}_3\text{COOH} + 2\,\text{K} \longrightarrow 2\,\text{CH}_3\text{COOK} + \text{H}_2\uparrow'
    final: '2\,\text{CH}_3\text{COOH} + 2\,\text{K} \longrightarrow 2\,\text{CH}_3\text{COOK} + \text{H}_2\uparrow\ \text{(octan potasu)}'
  - label: 'b)'
    task: '\text{CH}_3\text{COOH} + \text{CaO} \longrightarrow\ ?'
    idea: 'Wapń ma wartościowość II – wiąże dwie reszty octanowe. Tlen z tlenku i dwa atomy H z kwasów tworzą wodę.'
    steps:
      - eq: '2\,\text{CH}_3\text{COOH} + \text{CaO} \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}'
    final: '2\,\text{CH}_3\text{COOH} + \text{CaO} \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}\ \text{(octan wapnia)}'
  - label: 'c)'
    task: '\text{CH}_3\text{COOH} + \text{NaOH} \longrightarrow\ ?'
    idea: 'Reakcja zobojętniania: jeden $\text{H}^+$ i jeden $\text{OH}^-$ dają wodę, reszta to sól.'
    steps:
      - eq: '\text{CH}_3\text{COOH} + \text{NaOH} \longrightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O}'
    final: '\text{CH}_3\text{COOH} + \text{NaOH} \longrightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O}\ \text{(octan sodu)}'
```

```reveal
title: Zadanie 2 – ile atomów wodoru się odrywa?
prompt: 'Kuba napisał: $\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} 4\,\text{H}^+ + \text{C}_2\text{O}_2^{4-}$, bo „w cząsteczce są cztery atomy wodoru”. Wyjaśnij, gdzie jest błąd.'
hint: 'Które atomy wodoru są związane z tlenem, a które z węglem?'
answer: 'Odrywa się tylko atom wodoru z grupy karboksylowej $-\text{COOH}$ – jest związany z tlenem, który mocno przyciąga elektrony. Trzy atomy wodoru w grupie $\text{CH}_3$ są związane z węglem i zostają w anionie. Poprawnie: $\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+$.'
```

## Sprawdź się

```quiz
title: Kwas octowy
questions:
  - question: 'Jaki odczyn ma ocet i jak to sprawdzić?'
    options:
      - text: 'kwasowy – papierek uniwersalny barwi się na czerwono'
        correct: true
        feedback: 'W occie są jony $\text{H}^+$ z dysocjacji kwasu octowego. pH octu wynosi ok. 3.'
      - text: 'obojętny – bo ocet można dodawać do jedzenia'
        feedback: 'To, że ocet jest jadalny w małych ilościach, nie oznacza odczynu obojętnego. Papierek wskaże odczyn kwasowy.'
      - text: 'zasadowy – fenoloftaleina barwi się na malinowo'
        feedback: 'W occie fenoloftaleina zostaje bezbarwna. Malinowa jest tylko w zasadach.'
  - question: 'Które równanie dysocjacji kwasu octowego jest poprawne?'
    options:
      - text: '$\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+$'
        correct: true
        feedback: 'Odrywa się tylko wodór grupy karboksylowej.'
      - text: '$\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CO}^+ + \text{OH}^-$'
        feedback: 'Kwas oddaje jon $\text{H}^+$, a nie $\text{OH}^-$. Aniony $\text{OH}^-$ dają zasady.'
      - text: '$\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{COOH}^- + \text{CH}_3^+$'
        feedback: 'Łańcuch węglowy się nie rozpada. Od cząsteczki odrywa się tylko kation wodoru.'
  - question: 'Jaki gaz wydziela się w reakcji kwasu octowego z magnezem?'
    options:
      - text: 'wodór'
        correct: true
        feedback: '$2\,\text{CH}_3\text{COOH} + \text{Mg} \longrightarrow (\text{CH}_3\text{COO})_2\text{Mg} + \text{H}_2\uparrow$.'
      - text: 'tlen'
        feedback: 'Tlen się tu nie wydziela. Magnez wypiera z kwasu wodór.'
      - text: 'tlenek węgla(IV)'
        feedback: '$\text{CO}_2$ wydziela się, gdy kwas reaguje z węglanem (np. ocet z sodą), a nie z metalem.'
  - question: 'Jaki wzór ma octan wapnia?'
    options:
      - text: '$(\text{CH}_3\text{COO})_2\text{Ca}$'
        correct: true
        feedback: 'Kation $\text{Ca}^{2+}$ i dwa aniony $\text{CH}_3\text{COO}^-$; metal na końcu wzoru.'
      - text: '$\text{CH}_3\text{COOCa}$'
        feedback: 'Wapń ma wartościowość II, więc potrzebuje dwóch reszt octanowych.'
      - text: '$\text{Ca(CH}_3\text{COO)}$'
        feedback: 'Brakuje drugiej reszty octanowej, a w octanach metal zapisujemy na końcu.'
  - question: 'Dlaczego magnez reaguje z kwasem octowym spokojniej niż z kwasem solnym o tym samym stężeniu?'
    options:
      - text: 'Kwas octowy jest kwasem słabym – w roztworze jest mniej jonów $\text{H}^+$.'
        correct: true
        feedback: 'Tylko niewielka część cząsteczek kwasu octowego rozpada się na jony.'
      - text: 'Kwas octowy w ogóle nie reaguje z metalami.'
        feedback: 'Reaguje – w doświadczeniu wydzielał się wodór, tylko wolniej.'
      - text: 'W kwasie octowym magnez się nie rozpuszcza, tylko pływa.'
        feedback: 'Magnez w occie znika – przechodzi do roztworu jako kation $\text{Mg}^{2+}$ w octanie magnezu.'
```

## Podsumowanie

- Kwas octowy (etanowy) $\text{CH}_3\text{COOH}$ to bezbarwna ciecz o ostrym zapachu, mieszająca się z wodą w każdym stosunku. Ocet to jego 6–10-procentowy roztwór.
- Roztwór kwasu octowego ma **odczyn kwasowy**. W wodzie odrywa się tylko wodór z grupy $-\text{COOH}$: $\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+$. To kwas słaby – dysocjuje tylko niewielka część cząsteczek.
- Kwas octowy reaguje z **metalami aktywnymi** (wydziela się wodór), z **tlenkami metali** i z **wodorotlenkami** (powstaje woda). W każdej z tych reakcji powstaje sól – **octan**.
- We wzorach octanów metal zapisujemy na końcu: $\text{CH}_3\text{COONa}$ – octan sodu, $(\text{CH}_3\text{COO})_2\text{Mg}$ – octan magnezu, $(\text{CH}_3\text{COO})_2\text{Cu}$ – octan miedzi(II).
