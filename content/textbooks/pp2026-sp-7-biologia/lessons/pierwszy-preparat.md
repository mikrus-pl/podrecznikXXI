---
title: 'Pierwszy preparat: komórki z Twojego policzka'
requirements: ["2.1", "1.2"]
minutes: 45
status: szkic
goals:
  - przygotujesz preparat świeży i wybarwisz go,
  - ustawisz ostrość, zaczynając od najmniejszego powiększenia,
  - rozpoznasz w komórce błonę komórkową, cytozol i jądro,
  - odróżnisz komórkę od pęcherzyka powietrza i narysujesz to, co widzisz.
keywords: [preparat świeży, szkiełko podstawowe, szkiełko nakrywkowe, barwnik, błękit metylenowy, nabłonek, błona komórkowa, cytozol, jądro komórkowe, rysunek mikroskopowy]
---

## Twoje ciało pod mikroskopem

Wewnętrzna strona policzka jest gładka i wilgotna. Pokrywa ją **nabłonek** – cienka warstwa komórek. Te komórki ciągle się złuszczają i zastępują je nowe. Wystarczy delikatnie potrzeć policzek, żeby zebrać ich setki.

Dziś zobaczysz je na własne oczy. To będą **Twoje** komórki.

## Co przygotować

| sprzęt | materiały |
|---|---|
| mikroskop | woda w zakraplaczu (pipeta) |
| szkiełko podstawowe | jałowy patyczek higieniczny |
| szkiełko nakrywkowe | barwnik – błękit metylenowy |
| igła preparacyjna | bibuła (paski) |

```callout
kind: uwaga
title: Bezpiecznie i higienicznie
text: "Każda osoba pobiera materiał **tylko z własnego policzka**, nowym patyczkiem – i od razu wyrzuca go do kosza. Barwnik barwi skórę i ubranie: pracuj ostrożnie. Szkiełka są cienkie i kruche – trzymaj je za brzegi. Po zajęciach umyj ręce."
```

## Krok po kroku: preparat świeży

Preparat musi być **cienki** i **przezroczysty** – światło z oświetlacza ma przez niego przejść. Obejrzyj animację, a potem przygotuj preparat w pracowni.

```scene
model: biologia/preparat
title: Jak przygotować preparat świeży
caption: Każdy krok to jedna czynność. Suwakiem „Etap” możesz cofnąć się i obejrzeć ruch jeszcze raz.
height: 480
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Czyste szkiełko
    text: Weź czyste **szkiełko podstawowe**. Trzymaj je za brzegi, żeby nie zostawić odcisków palców.
    state: { etap: 0 }
    focus: szkielko-podstawowe
  - title: Kropla wody
    text: '**Pipetą** nanieś na środek szkiełka jedną kroplę wody. W wodzie komórki nie wyschną.'
    state: { etap: 1 }
  - title: Materiał
    text: Czystym **patyczkiem** delikatnie potrzyj wewnętrzną stronę policzka. Zebrany materiał rozprowadź w kropli wody.
    state: { etap: 2 }
  - title: Szkiełko nakrywkowe – pod kątem
    text: '**Szkiełko nakrywkowe** postaw brzegiem przy kropli, pod kątem około 45°, i powoli opuść – pomaga w tym **igła preparacyjna**. Woda wypycha powietrze spod szkiełka, więc nie powstają pęcherzyki.'
    state: { etap: 3 }
  - title: Kropla barwnika
    text: Komórki są prawie przezroczyste. Żeby je lepiej zobaczyć, przy jednej krawędzi szkiełka nakrywkowego nanieś kroplę **barwnika** – błękitu metylenowego.
    state: { etap: 4 }
  - title: Bibuła
    text: Przy przeciwnej krawędzi przyłóż pasek **bibuły**. Bibuła wsysa wodę, a barwnik wpływa pod szkiełko i barwi komórki.
    state: { etap: 5 }
  - title: Preparat gotowy
    text: Barwnik zabarwił komórki – najmocniej ich jądra. Odsącz nadmiar płynu i połóż preparat na stoliku mikroskopu.
    state: { etap: 6 }
parts:
  - id: szkielko-podstawowe
    name: Szkiełko podstawowe
    text: Prostokątna płytka szkła, na której układasz materiał. Matowe pole z boku służy do podpisania preparatu.
  - id: pipeta
    name: Pipeta (zakraplacz)
    text: Służy do nanoszenia pojedynczych kropli wody.
  - id: kropla
    name: Kropla wody
    text: W niej rozprowadzasz materiał. Woda chroni komórki przed wyschnięciem.
  - id: patyczek
    name: Patyczek higieniczny
    text: Nim delikatnie zbierasz komórki z wewnętrznej strony policzka. Jeden patyczek – jedna osoba.
  - id: material
    name: Materiał – komórki nabłonka
    text: Złuszczone komórki nabłonka jamy ustnej. Są płaskie i nieregularne, prawie przezroczyste.
  - id: szkielko-nakrywkowe
    name: Szkiełko nakrywkowe
    text: Cieniutki kwadrat szkła. Przykrywa materiał, spłaszcza go i chroni obiektyw przed zamoczeniem. Opuszczane pod kątem nie zostawia pęcherzyków powietrza.
  - id: igla
    name: Igła preparacyjna
    text: Pomaga powoli opuścić szkiełko nakrywkowe i rozłożyć materiał.
  - id: barwnik
    name: Barwnik (błękit metylenowy)
    text: Barwi elementy komórki na niebiesko – najmocniej jądro. Dzięki temu łatwiej je zobaczyć.
  - id: bibula
    name: Bibuła
    text: Wsysa wodę spod szkiełka nakrywkowego i „przeciąga” barwnik na drugą stronę preparatu.
```

## Patrzymy: od małego do dużego powiększenia

```steps
title: Jak ustawić ostrość
steps:
  - icon: 1️⃣
    text: Obróć rewolwer tak, żeby nad otworem w stoliku był **najkrótszy obiektyw** (najmniejsze powiększenie).
  - icon: 2️⃣
    text: Połóż preparat na stoliku i przytrzymaj go **zaciskami**. Barwny materiał ma być nad otworem.
  - icon: 3️⃣
    text: '**Patrząc z boku**, zbliż stolik do obiektywu śrubą makrometryczną – prawie do zetknięcia.'
  - icon: 4️⃣
    text: Teraz patrz w okular i **powoli oddalaj** stolik, aż zobaczysz ostry obraz.
  - icon: 5️⃣
    text: Przesuń preparat tak, żeby ciekawe miejsce było **w środku** pola widzenia.
  - icon: 6️⃣
    text: Zmień obiektyw na większy. Ostrość popraw już tylko **śrubą mikrometryczną**.
done: Gotowe do oglądania!
```

## Co widać w okularze?

Sprawdź, jak zmienia się obraz, gdy zmieniasz obiektyw, kręcisz śrubą i barwisz preparat.

```scene
model: biologia/pole-widzenia
title: Komórki nabłonka w polu widzenia
caption: Rysunek jest uproszczony. Twój preparat będzie wyglądał trochę inaczej – komórki leżą w nim gęściej albo rzadziej.
height: 430
controls:
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 4
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - { id: ostrosc, label: Śruba (ostrość), type: slider, min: 0, max: 100, step: 1, value: 30 }
  - { id: barwienie, label: Preparat wybarwiony, type: toggle }
steps:
  - title: Rozmyta plama
    text: Zaczynasz od obiektywu 4× (powiększenie 40×). Obraz jest rozmyty. Kręć śrubą – przesuń suwak „Śruba” albo przejdź dalej.
    state: { obiektyw: 4, ostrosc: 30, barwienie: false }
  - title: Ostro!
    text: Teraz obraz jest ostry. Przy 40× komórki to drobne plamki – ale już wiesz, gdzie ich szukać.
    state: { ostrosc: 62 }
  - title: Powiększenie 100×
    text: Przy obiektywie 10× widać kształt komórek. Są **płaskie i wielokątne** – leżą obok siebie jak kafelki albo płatki.
    state: { obiektyw: 10 }
  - title: Powiększenie 400×
    text: Przy obiektywie 40× jedna komórka zajmuje sporą część pola. Bez barwnika jest blada i prawie przezroczysta.
    state: { obiektyw: 40 }
  - title: Po wybarwieniu
    text: Barwnik wydobywa szczegóły. Widać ciemne, owalne **jądro komórkowe**, jaśniejszy **cytozol** i wyraźną granicę komórki – **błonę komórkową**.
    state: { barwienie: true }
    focus: jadro
  - title: Pułapka!
    text: Okrągły kształt z grubą, ciemną obwódką i jasnym środkiem to **pęcherzyk powietrza**, a nie komórka. Pęcherzyki powstają, gdy szkiełko nakrywkowe opadnie za szybko.
    focus: pecherzyk
parts:
  - id: blona
    name: Błona komórkowa
    text: Cienka granica komórki. Oddziela jej wnętrze od otoczenia i decyduje, co wnika do komórki, a co z niej wychodzi.
  - id: cytozol
    name: Cytozol
    text: Półpłynne wnętrze komórki. To w nim zachodzi większość procesów życiowych. Po wybarwieniu jest jasnoniebieski.
  - id: jadro
    name: Jądro komórkowe
    text: Ciemna, owalna plamka, zwykle blisko środka komórki. Zawiera **DNA** – informację, która kieruje życiem komórki.
  - id: pecherzyk
    name: Pęcherzyk powietrza
    text: Nie jest częścią preparatu. Ma idealnie okrągły kształt, grubą ciemną obwódkę i jasny środek. Zmienia wygląd, gdy kręcisz śrubą.
```

Zwróć uwagę na podziałkę obok pola widzenia. Przy powiększeniu 400× całe pole ma średnicę około 0,45 mm, a jedna komórka nabłonka – około 0,06 mm.

## Rysunek z obserwacji

Biolodzy rysują to, co widzą pod mikroskopem. Rysunek zmusza do uważnego patrzenia – i jest **dokumentacją** badania.

```callout
kind: wskazowka
title: Jak narysować obraz mikroskopowy
text: "Rysuj **ołówkiem**, na gładkiej kartce. Narysuj 2–3 komórki, a nie całe pole widzenia. Rysuj tylko to, co **naprawdę widzisz**. Podpisy umieść z boku i połącz je z rysunkiem prostymi liniami. Pod rysunkiem zapisz: **co** to jest, **powiększenie** (np. 400×), **barwnik** i **datę**."
```

| element komórki | jak wygląda pod mikroskopem | zadanie |
|---|---|---|
| **błona komórkowa** | cienka linia – granica komórki | oddziela komórkę od otoczenia, wpuszcza i wypuszcza substancje |
| **cytozol** | jasne, lekko ziarniste wnętrze | środowisko, w którym zachodzą procesy życiowe |
| **jądro komórkowe** | ciemna, owalna plamka | zawiera DNA i kieruje życiem komórki |

## Sprawdź się

```order
task: Ułóż czynności w kolejności przygotowania preparatu.
items:
  - kropla wody na szkiełku podstawowym
  - materiał z policzka w kropli wody
  - szkiełko nakrywkowe opuszczone pod kątem
  - kropla barwnika przy krawędzi szkiełka nakrywkowego
  - bibuła przy przeciwnej krawędzi
  - preparat na stoliku mikroskopu
```

```quiz
title: Cztery pytania
questions:
  - question: Dlaczego szkiełko nakrywkowe opuszczamy powoli i pod kątem?
    options:
      - text: Żeby pod szkiełkiem nie zostały pęcherzyki powietrza.
        correct: true
      - text: Żeby barwnik szybciej wsiąkł.
      - text: Żeby szkiełko się nie przykleiło.
    explanation: Woda stopniowo wypycha powietrze spod opadającego szkiełka.
  - question: Od którego obiektywu zaczynasz oglądanie preparatu?
    options:
      - text: Od tego o najmniejszym powiększeniu.
        correct: true
      - text: Od tego o największym powiększeniu.
        feedback: Przy dużym powiększeniu trudno cokolwiek znaleźć, a łatwo zgnieść preparat.
      - text: Wszystko jedno.
    explanation: Przy małym powiększeniu pole widzenia jest duże – łatwo znaleźć komórki i ustawić ostrość.
  - question: Po co barwimy preparat?
    options:
      - text: Żeby wyraźniej zobaczyć elementy komórki, np. jądro.
        correct: true
      - text: Żeby komórki szybciej rosły.
      - text: Żeby preparat ładniej pachniał.
    explanation: Komórki są prawie przezroczyste. Barwnik zabarwia jedne elementy mocniej, inne słabiej – powstaje kontrast.
  - question: Zaznacz wszystkie elementy, które rozpoznasz w komórce nabłonka pod mikroskopem optycznym.
    multiple: true
    options:
      - { text: jądro komórkowe, correct: true }
      - { text: cytozol, correct: true }
      - { text: błona komórkowa (granica komórki), correct: true }
      - { text: pęcherzyk powietrza, feedback: To nie jest część komórki – to błąd w przygotowaniu preparatu. }
```

```reveal
title: Zadanie – co poszło nie tak?
prompt: Kuba patrzy przez mikroskop i widzi kilka idealnie okrągłych kół z grubą czarną obwódką. Mówi, że to komórki. Co mu odpowiesz? Jak przygotować lepszy preparat?
hint: Przypomnij sobie, jak powinno się opuszczać szkiełko nakrywkowe.
answer: To nie komórki, tylko **pęcherzyki powietrza**. Komórki nabłonka są płaskie, nieregularne i mają jądro. Pęcherzyki powstają, gdy szkiełko nakrywkowe spadnie płasko na kroplę. Trzeba je postawić brzegiem przy kropli, pod kątem około 45°, i powoli opuścić – wtedy woda wypchnie powietrze.
```

## Podsumowanie

- **Preparat świeży**: kropla wody, materiał, szkiełko nakrywkowe opuszczone pod kątem, barwnik przeciągnięty bibułą.
- Oglądanie zaczynasz od **najmniejszego powiększenia**; przy największym używasz tylko **śruby mikrometrycznej**.
- W komórce nabłonka widać **błonę komórkową**, **cytozol** i **jądro komórkowe**.
- **Barwnik** zwiększa kontrast – najmocniej barwi jądro.
- Okrągłe twory z grubą obwódką to **pęcherzyki powietrza**, a nie komórki.
