---
title: 'Powtórka: komórka pod lupą'
requirements: ["1.1", "1.2", "2.1", "9.1"]
minutes: 45
status: szkic
goals:
  - przypomnisz sobie najważniejsze pojęcia rozdziału,
  - sprawdzisz, co już umiesz, a co trzeba powtórzyć,
  - przygotujesz się do sprawdzianu.
keywords: [powtórka, metoda naukowa, mikroskop, preparat, komórka, teoria komórkowa, organelle, poziomy budowy organizmu]
---

## Mapa rozdziału

```steps
title: Co już wiesz – w siedmiu krokach
steps:
  - icon: 🧪
    title: Jak pracuje biolog
    text: Obserwacja → problem badawczy → hipoteza → eksperyment z **próbą badawczą i kontrolną** → wyniki → wniosek. Zmieniamy tylko **jedną zmienną** naraz.
  - icon: 🔬
    title: Mikroskop
    text: Światło biegnie z oświetlacza przez preparat, obiektyw i tubus do okularu. **Powiększenie = okular × obiektyw.**
  - icon: 🧫
    title: Preparat
    text: Kropla wody, materiał, szkiełko nakrywkowe pod kątem, barwnik i bibuła. Oglądanie zaczynasz od **najmniejszego powiększenia**.
  - icon: 🟢
    title: Wnętrze komórki
    text: Błona komórkowa, cytozol, jądro – widać je pod mikroskopem optycznym. Mitochondria, rybosomy, siateczka, aparat Golgiego – pod elektronowym.
  - icon: 📜
    title: Teoria komórkowa
    text: Wszystko, co żyje, jest z komórek; komórka to podstawowa jednostka życia; **każda komórka powstaje z komórki**.
  - icon: 🌿
    title: Różne komórki
    text: Wszystkie mają błonę, cytoplazmę, rybosomy i DNA. Bakterie nie mają jądra; rośliny mają ścianę z celulozy, chloroplasty i dużą wakuolę.
  - icon: 🧍
    title: Od komórki do organizmu
    text: Komórka → tkanka → narząd → układ narządów → organizm. Organizm działa jako całość.
done: Do ćwiczeń!
```

## Odkryj jeszcze raz

Kliknij każdy element komórki i sprawdź, czy pamiętasz jego zadanie, zanim przeczytasz opis.

```scene
model: biologia/cztery-komorki
title: Cztery komórki – sprawdź pamięć
caption: Najpierw powiedz na głos, do czego służy element, a dopiero potem kliknij i sprawdź.
height: 480
start: explore
controls:
  - { id: etykiety, label: Podpisy komórek, type: toggle, value: true }
parts:
  - { id: blona, name: Błona komórkowa, text: 'Wszystkie komórki. Oddziela komórkę od otoczenia i reguluje przepływ substancji.' }
  - { id: cytoplazma, name: Cytoplazma, text: 'Wszystkie komórki. Wnętrze, w którym zachodzą procesy życiowe.' }
  - { id: rybosomy, name: Rybosomy, text: 'Wszystkie komórki. Wytwarzają białka.' }
  - { id: jadro, name: Jądro komórkowe, text: 'Zwierzęta, rośliny, grzyby. Zawiera DNA i kieruje życiem komórki.' }
  - { id: mitochondria, name: Mitochondria, text: 'Zwierzęta, rośliny, grzyby. Uwalniają energię z pokarmu.' }
  - { id: sciana, name: Ściana komórkowa, text: 'Rośliny (celuloza), grzyby (z chityną), bakterie (mureina).' }
  - { id: chloroplasty, name: Chloroplasty, text: 'Tylko rośliny. Fotosynteza – wytwarzanie pokarmu w świetle.' }
  - { id: wakuola, name: Wakuola, text: 'Duża u roślin, mniejsza u grzybów. Zbiornik soku komórkowego.' }
  - { id: nukleoid, name: Nukleoid, text: 'Bakterie. DNA bez otoczki jądrowej.' }
  - { id: rzeska, name: Rzęska bakterii, text: 'Niektóre bakterie. Obraca się i napędza komórkę.' }
```

## Fiszki

```flashcards
title: Najważniejsze pojęcia rozdziału
cards:
  - { front: 'hipoteza', back: 'Przypuszczalna odpowiedź na problem badawczy, którą można sprawdzić.' }
  - { front: 'próba kontrolna', back: 'Próba bez badanego czynnika – wynik porównujemy z próbą badawczą.' }
  - { front: 'zmienna', back: 'Warunek, który może się zmieniać; w eksperymencie zmieniamy tylko jedną.' }
  - { front: 'powiększenie mikroskopu', back: 'Powiększenie okularu × powiększenie obiektywu (np. 10 × 40 = 400×).' }
  - { front: 'śruba mikrometryczna', back: 'Małe pokrętło do dokładnego ustawiania ostrości przy dużym powiększeniu.' }
  - { front: 'cytozol', back: 'Półpłynna substancja wypełniająca komórkę.' }
  - { front: 'cytoplazma', back: 'Cytozol razem z organellami.' }
  - { front: 'jądro komórkowe', back: 'Zawiera DNA i kieruje życiem komórki.' }
  - { front: 'mitochondrium', back: 'Organellum, w którym z udziałem tlenu uwalnia się energia z pokarmu.' }
  - { front: 'teoria komórkowa', back: 'Wszystko z komórek; komórka – podstawowa jednostka życia; komórka powstaje z komórki.' }
  - { front: 'tkanka', back: 'Zespół komórek o podobnej budowie, które pełnią to samo zadanie.' }
  - { front: 'narząd', back: 'Część ciała zbudowana z kilku tkanek, pełniąca określone zadanie (np. serce).' }
```

## Sprawdź się

```match
title: Połącz organellum z zadaniem
pairs:
  - { left: 'rybosomy', right: 'wytwarzają białka' }
  - { left: 'mitochondria', right: 'uwalniają energię z pokarmu' }
  - { left: 'aparat Golgiego', right: 'pakuje i wysyła substancje' }
  - { left: 'chloroplasty', right: 'fotosynteza' }
  - { left: 'błona komórkowa', right: 'reguluje, co wnika do komórki' }
  - { left: 'wakuola', right: 'zbiornik soku komórkowego' }
```

```order
task: Ułóż czynności przy oglądaniu preparatu we właściwej kolejności.
items:
  - ustaw najmniejszy obiektyw nad otworem stolika
  - połóż preparat na stoliku i przytrzymaj zaciskami
  - patrząc z boku, zbliż stolik do obiektywu
  - patrząc w okular, oddalaj stolik śrubą makrometryczną aż do ostrego obrazu
  - zmień obiektyw na większy i popraw ostrość śrubą mikrometryczną
```

```quiz
title: Test powtórkowy – osiem pytań
questions:
  - question: 'Zosia sprawdza, czy temperatura wpływa na pracę drożdży. Co powinno być **różne** w jej dwóch próbach?'
    options:
      - { text: temperatura, correct: true }
      - { text: ilość drożdży, feedback: To warunek, który musi być stały. }
      - { text: ilość cukru, feedback: To warunek, który musi być stały. }
    explanation: W eksperymencie zmieniamy tylko badany czynnik – tu temperaturę.
  - question: Okular ma powiększenie 10×, a obiektyw 40×. Jakie jest powiększenie mikroskopu?
    options:
      - { text: 400×, correct: true }
      - { text: 50× }
      - { text: 4× }
  - question: Którą częścią mikroskopu zmieniasz obiektyw?
    options:
      - { text: rewolwerem, correct: true }
      - { text: przesłoną, feedback: Przesłona reguluje ilość światła. }
      - { text: śrubą makrometryczną, feedback: Śruby służą do ustawiania ostrości. }
  - question: Jak pod mikroskopem odróżnić pęcherzyk powietrza od komórki?
    options:
      - text: Pęcherzyk jest idealnie okrągły, ma grubą ciemną obwódkę i nie ma jądra.
        correct: true
      - text: Pęcherzyk jest zawsze mniejszy od komórki.
      - text: Pęcherzyk barwi się na niebiesko.
  - question: Który element komórki zawiera DNA?
    options:
      - { text: jądro komórkowe, correct: true }
      - { text: wakuola }
      - { text: ściana komórkowa }
  - question: Komórki których organizmów **nie** mają jądra?
    options:
      - { text: bakterii, correct: true }
      - { text: drożdży, feedback: Drożdże to grzyby – ich komórki mają jądro. }
      - { text: roślin }
      - { text: zwierząt }
  - question: Które założenie teorii komórkowej sformułował Rudolf Virchow?
    options:
      - { text: Każda komórka pochodzi z komórki., correct: true }
      - { text: Wszystkie rośliny są zbudowane z komórek., feedback: To stwierdził Schleiden. }
      - { text: Korek składa się z komórek., feedback: To obserwacja Hooke'a. }
  - question: 'Co jest narządem: serce, krew, układ krwionośny czy komórka mięśniowa?'
    options:
      - { text: serce, correct: true }
      - { text: krew, feedback: Krew to tkanka. }
      - { text: układ krwionośny, feedback: To układ narządów. }
      - { text: komórka mięśniowa, feedback: To komórka – najniższy poziom budowy. }
```

```reveal
title: Zadanie 1 – zaplanuj badanie
prompt: 'Zaplanuj doświadczenie, które sprawdzi, czy sól wpływa na pracę drożdży. Podaj problem badawczy, hipotezę, próbę badawczą, próbę kontrolną i warunki stałe.'
hint: Skorzystaj z doświadczenia z balonikami. Co trzeba dodać tylko do jednej kolby?
answer: '**Problem:** Czy sól wpływa na wytwarzanie gazu przez drożdże? **Hipoteza:** Dodatek soli zmniejsza ilość gazu wytwarzanego przez drożdże. **Próba badawcza:** drożdże + ciepła woda + cukier + łyżeczka soli, balonik na szyjce. **Próba kontrolna:** drożdże + ciepła woda + cukier, bez soli, balonik na szyjce. **Warunki stałe:** ilość drożdży, wody i cukru, temperatura, czas, wielkość baloników. Doświadczenie warto powtórzyć kilka razy.'
```

```reveal
title: Zadanie 2 – rozpoznaj komórkę
prompt: Pod mikroskopem widać komórki ułożone jak cegły w murze, każda otoczona grubą ścianą. Nie ma w nich zielonych ziarenek. Czy to mogą być komórki roślinne? Uzasadnij.
hint: Pomyśl o tym, czy każda część rośliny jest zielona.
answer: 'Tak. Ściana komórkowa i ułożenie „jak cegły” wskazują na komórki roślinne. Chloroplasty mają tylko te komórki roślin, które są wystawione na światło – np. komórki liści. Skórka cebuli rośnie pod ziemią i ma bezbarwne komórki bez chloroplastów.'
```

## Przed sprawdzianem

```callout
kind: wskazowka
title: Lista kontrolna przed sprawdzianem
text: |
  Sprawdź, czy umiesz bez zaglądania do podręcznika:

  1. opisać doświadczenie z próbą badawczą i kontrolną,
  2. wskazać części mikroskopu i obliczyć powiększenie,
  3. opisać przygotowanie preparatu krok po kroku,
  4. podać zadania błony, cytozolu, jądra i mitochondriów,
  5. wymienić założenia teorii komórkowej,
  6. porównać komórki czterech grup organizmów,
  7. ułożyć poziomy budowy organizmu.

  Jeśli któryś punkt sprawia kłopot – wróć na chwilę do tamtej lekcji.
```

## Podsumowanie

- Metoda naukowa: obserwacja, problem badawczy, hipoteza, eksperyment z próbą kontrolną, wniosek.
- Mikroskop optyczny powiększa tyle, ile wynosi iloczyn powiększeń okularu i obiektywu.
- Każda komórka ma błonę, cytoplazmę, rybosomy i DNA; jądro i mitochondria mają komórki zwierząt, roślin i grzybów.
- Teoria komórkowa: wszystko, co żyje, jest zbudowane z komórek, a każda komórka powstaje z komórki.
- Organizm człowieka: komórka → tkanka → narząd → układ narządów → organizm.
