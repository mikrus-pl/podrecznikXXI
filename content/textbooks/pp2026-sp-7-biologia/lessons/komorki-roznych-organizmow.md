---
title: Komórki roślin, grzybów i bakterii
requirements: ["9.1", "9.p1.1"]
minutes: 45
status: szkic
goals:
  - rozpoznasz komórkę zwierzęcą, roślinną, grzyba i bakterii,
  - wskażesz elementy, które mają wszystkie komórki,
  - wymienisz cechy, którymi te komórki się różnią,
  - wyjaśnisz, co znaczy „jedność i różnorodność” budowy organizmów.
keywords: [komórka roślinna, komórka grzyba, komórka bakterii, ściana komórkowa, chloroplast, wakuola, nukleoid, rzęska, jedność i różnorodność, celuloza, chityna]
---

## Wszystko z komórek – ale z jakich?

Teoria komórkowa mówi, że **każdy** organizm jest zbudowany z komórek. Człowiek, dąb, pieczarka, bakteria z jogurtu – wszystkie.

Czy to znaczy, że ich komórki są takie same? Porównajmy cztery komórki obok siebie: **zwierzęcą**, **roślinną**, **grzyba** (drożdży – tych samych, które nadmuchiwały balonik) i **bakterii**.

## Cztery komórki obok siebie

W tej scenie elementy są wspólne dla wszystkich komórek. Gdy klikniesz np. „jądro”, zaświecą się jądra we **wszystkich** komórkach naraz – od razu widać, która go nie ma.

```scene
model: biologia/cztery-komorki
title: Komórka zwierzęca, roślinna, grzyba i bakterii
caption: Model nie zachowuje proporcji – komórka bakterii jest w rzeczywistości ok. 10 razy mniejsza od pozostałych. Kolory są umowne.
height: 520
controls:
  - { id: ruch, label: Ruch cytoplazmy, type: toggle, value: true }
  - { id: etykiety, label: Podpisy komórek, type: toggle, value: true }
steps:
  - title: Cztery komórki
    text: U góry – komórka **zwierzęca** i **roślinna**. Na dole – komórka **grzyba** (drożdży) i **bakterii**. Najpierw poszukajmy tego, co je łączy.
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Wspólne – błona komórkowa
    text: Każda komórka ma **błonę komórkową**. Oddziela wnętrze od otoczenia i reguluje, co wnika do środka.
    focus: blona
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Wspólne – cytoplazma
    text: Każda komórka jest wypełniona **cytoplazmą**, w której zachodzą procesy życiowe.
    focus: cytoplazma
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Wspólne – rybosomy i DNA
    text: Każda komórka ma **rybosomy**, które wytwarzają białka, i **DNA** – informację o budowie i działaniu komórki.
    focus: rybosomy
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Różnica – jądro komórkowe
    text: Komórka zwierzęca, roślinna i grzyba mają **jądro**. Komórka bakterii – **nie ma**! Jej DNA leży swobodnie w cytoplazmie.
    focus: jadro
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: DNA bez jądra
    text: U bakterii DNA tworzy splątaną nić – **nukleoid**. Obok bywają małe, koliste cząsteczki DNA – **plazmidy**.
    focus: nukleoid
    camera: [2.1, -1.0, 3.3]
    target: [1.7, -1.35, 0]
  - title: Różnica – mitochondria
    text: '**Mitochondria** mają komórki zwierzęce, roślinne i grzybów. Bakterie ich nie mają – energię uwalniają w cytoplazmie i przy błonie komórkowej.'
    focus: mitochondria
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Różnica – ściana komórkowa
    text: 'Komórka roślinna, grzyba i bakterii mają na zewnątrz błony sztywną **ścianę komórkową**. Każda jest zbudowana z czegoś innego: u roślin z **celulozy**, u grzybów zawiera **chitynę**, u bakterii – **mureinę**. Komórka zwierzęca ściany nie ma.'
    focus: sciana
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: Tylko u roślin – chloroplasty
    text: Zielone **chloroplasty** ma tylko komórka roślinna. Zawierają zielony barwnik – **chlorofil**. W nich roślina wytwarza pokarm dzięki energii światła (fotosynteza). Popatrz – chloroplasty krążą razem z cytoplazmą.
    focus: chloroplasty
    camera: [2.15, 1.75, 4.4]
    target: [1.75, 1.3, 0]
    state: { ruch: true }
  - title: Wakuola
    text: Większość komórki roślinnej zajmuje **wakuola** – duży pęcherz z sokiem komórkowym. Napiera na ścianę i sprawia, że komórka jest jędrna. Wakuole mają też grzyby; w komórkach zwierzęcych są co najwyżej drobne pęcherzyki.
    focus: wakuola
    camera: [2.15, 1.75, 4.4]
    target: [1.75, 1.3, 0]
  - title: Drożdże pączkują
    text: Drożdże to **grzyby jednokomórkowe**. Widzisz mniejszą „bańkę” z boku? To pączek – nowa komórka, która wyrasta z komórki drożdży i w końcu się od niej oddzieli.
    camera: [-1.45, -0.95, 3.6]
    target: [-1.6, -1.3, 0]
  - title: Rzęska bakterii
    text: Niektóre bakterie mają **rzęski** (wici). Rzęska obraca się jak śruba napędowa i popycha bakterię do przodu.
    focus: rzeska
    camera: [2.4, -1.0, 3.4]
    target: [2.0, -1.35, 0]
parts:
  - id: blona
    name: Błona komórkowa
    text: Mają ją **wszystkie** komórki. Oddziela komórkę od otoczenia i reguluje przepływ substancji.
  - id: cytoplazma
    name: Cytoplazma
    text: Mają ją **wszystkie** komórki. To półpłynne wnętrze z organellami, w którym zachodzą procesy życiowe.
  - id: rybosomy
    name: Rybosomy
    text: Mają je **wszystkie** komórki. Wytwarzają białka.
  - id: jadro
    name: Jądro komórkowe
    text: Mają je komórki **zwierząt, roślin i grzybów**. Komórka bakterii nie ma jądra.
  - id: mitochondria
    name: Mitochondria
    text: Mają je komórki **zwierząt, roślin i grzybów**. Uwalniają energię z pokarmu. Bakterie nie mają mitochondriów.
  - id: sciana
    name: Ściana komórkowa
    text: Sztywna osłona na zewnątrz błony. U **roślin** – z celulozy, u **grzybów** – zawiera chitynę, u **bakterii** – z mureiny. Komórka zwierzęca nie ma ściany.
  - id: chloroplasty
    name: Chloroplasty
    text: Tylko w komórkach **roślin** (i glonów). Zawierają zielony chlorofil; zachodzi w nich fotosynteza.
  - id: wakuola
    name: Wakuola
    text: Pęcherz z sokiem komórkowym. W komórce **roślinnej** jest ogromna i zajmuje większość wnętrza; mniejsze wakuole mają **grzyby**.
  - id: nukleoid
    name: Nukleoid i plazmidy
    text: DNA **bakterii** – splątana nić leżąca w cytoplazmie, bez otoczki. Plazmidy to małe, koliste cząsteczki DNA.
  - id: rzeska
    name: Rzęska (wić) bakterii
    text: Długa nić, którą bakteria obraca jak śrubą i dzięki temu pływa. Nie wszystkie bakterie mają rzęski.
```

## Porównanie w tabeli

| element | zwierzęca | roślinna | grzyba | bakterii |
|---|:-:|:-:|:-:|:-:|
| błona komórkowa | ✓ | ✓ | ✓ | ✓ |
| cytoplazma | ✓ | ✓ | ✓ | ✓ |
| rybosomy | ✓ | ✓ | ✓ | ✓ |
| DNA | w jądrze | w jądrze | w jądrze | w cytoplazmie (nukleoid) |
| jądro komórkowe | ✓ | ✓ | ✓ | ✗ |
| mitochondria | ✓ | ✓ | ✓ | ✗ |
| ściana komórkowa | ✗ | ✓ celuloza | ✓ z chityną | ✓ mureina |
| chloroplasty | ✗ | ✓ | ✗ | ✗ |
| wakuola | ✗ (drobne pęcherzyki) | ✓ duża | ✓ | ✗ |

```callout
kind: zapamietaj
title: Jedność i różnorodność
text: "**Jedność** – wszystkie komórki mają błonę, cytoplazmę, rybosomy i DNA. To znak, że wszystkie organizmy łączy wspólne pochodzenie i podobny sposób życia. **Różnorodność** – komórki różnią się innymi elementami. Ściana, chloroplasty czy wakuola to przystosowania do sposobu życia: roślina nie biega, ale wytwarza pokarm w świetle i potrzebuje sztywnej podpory."
```

Organizmy, których komórki mają jądro (zwierzęta, rośliny, grzyby), biolodzy nazywają **jądrowymi** (eukariontami). Bakterie to organizmy **bezjądrowe** (prokarionty).

## Komórki roślin pod mikroskopem

Komórki roślin łatwo zobaczyć w pracowni. Wystarczy cebula i liść moczarki z akwarium.

```steps
title: Preparat ze skórki cebuli i liścia moczarki
steps:
  - icon: 🧅
    text: Oderwij mięsistą łuskę cebuli. Pęsetą zdejmij z jej wewnętrznej strony cieniutką, przezroczystą **skórkę**.
  - icon: 💧
    text: Połóż skórkę w kropli wody na szkiełku podstawowym i przykryj szkiełkiem nakrywkowym – tak samo jak przy preparacie z policzka.
  - icon: 🟫
    text: Wybarw preparat kroplą **płynu Lugola** i bibułą. Jądra zabarwią się na żółtobrązowo, a ściany komórkowe staną się wyraźne.
  - icon: 🔬
    text: Pod mikroskopem zobaczysz komórki ułożone jak **cegły w murze** – każda otoczona ścianą komórkową.
  - icon: 🌿
    text: Teraz liść **moczarki kanadyjskiej** (rośliny akwariowej) w kropli wody. Zobaczysz zielone **chloroplasty** – po chwili zaczną powoli krążyć wokół wakuoli.
  - title: Porównaj
    text: Narysuj komórkę cebuli i komórkę nabłonka z policzka. Podpisz, co mają wspólnego, a czym się różnią.
done: Do pracowni!
```

## Sprawdź się

```match
title: Która komórka?
pairs:
  - { left: ma chloroplasty, right: komórka roślinna }
  - { left: nie ma jądra, right: komórka bakterii }
  - { left: ściana zawiera chitynę, right: komórka grzyba }
  - { left: nie ma ściany komórkowej, right: komórka zwierzęca }
```

```quiz
title: Pięć pytań
questions:
  - question: Zaznacz elementy, które mają **wszystkie** komórki.
    multiple: true
    options:
      - { text: błona komórkowa, correct: true }
      - { text: cytoplazma, correct: true }
      - { text: rybosomy, correct: true }
      - { text: jądro komórkowe, feedback: Bakterie nie mają jądra. }
      - { text: ściana komórkowa, feedback: Komórka zwierzęca nie ma ściany. }
  - question: Pod mikroskopem widać komórkę z grubą ścianą, dużą wakuolą i zielonymi ziarnami. Jaka to komórka?
    options:
      - { text: roślinna, correct: true }
      - { text: zwierzęca, feedback: Komórka zwierzęca nie ma ściany ani chloroplastów. }
      - { text: grzyba, feedback: Grzyby nie mają chloroplastów. }
      - { text: bakterii, feedback: Bakterie nie mają chloroplastów ani dużej wakuoli. }
  - question: Gdzie znajduje się DNA w komórce bakterii?
    options:
      - text: Swobodnie w cytoplazmie – tworzy nukleoid.
        correct: true
      - text: W jądrze komórkowym.
        feedback: Bakterie nie mają jądra.
      - text: W chloroplastach.
  - question: Czym różni się ściana komórkowa rośliny od ściany grzyba?
    options:
      - text: Ściana rośliny jest z celulozy, a ściana grzyba zawiera chitynę.
        correct: true
      - text: Niczym – są identyczne.
      - text: Roślina ma ścianę z chityny, a grzyb z celulozy.
        feedback: Odwrotnie!
  - question: Dlaczego mówimy o „jedności” budowy organizmów?
    options:
      - text: Bo wszystkie komórki mają te same podstawowe elementy – błonę, cytoplazmę, rybosomy i DNA.
        correct: true
      - text: Bo wszystkie komórki wyglądają tak samo.
        feedback: Komórki bardzo się różnią – to „różnorodność”.
      - text: Bo wszystkie organizmy są jednokomórkowe.
```

## Podsumowanie

- Wszystkie komórki mają **błonę komórkową**, **cytoplazmę**, **rybosomy** i **DNA** – to jedność budowy organizmów.
- Komórki zwierząt, roślin i grzybów mają **jądro** i **mitochondria**; bakterie ich nie mają – ich DNA tworzy **nukleoid**.
- **Ścianę komórkową** mają rośliny (z celulozy), grzyby (z chityną) i bakterie (z mureiny); zwierzęta jej nie mają.
- Tylko komórki roślin mają **chloroplasty**, a w komórce roślinnej zwykle dominuje duża **wakuola**.
- Różnice w budowie komórek to przystosowania do sposobu życia organizmów.
