---
title: Jak pracuje biolog? Pytanie, hipoteza, eksperyment
requirements: ["1.1", "1.2"]
minutes: 45
status: szkic
goals:
  - odróżnisz obserwację od eksperymentu,
  - postawisz pytanie badawcze i hipotezę,
  - zaplanujesz próbę badawczą i próbę kontrolną,
  - wyjaśnisz, czym jest zmienna i dlaczego badanie trzeba powtarzać.
keywords: [metoda naukowa, obserwacja, eksperyment, problem badawczy, hipoteza, próba badawcza, próba kontrolna, zmienna, wniosek, dowód, teoria, model]
---

## Ciasto, które rośnie

Ktoś w domu piecze ciasto drożdżowe. Zagniata je, przykrywa ściereczką i odstawia w ciepłe miejsce. Po godzinie ciasto jest **dwa razy większe**, a w środku ma pełno dziurek.

Skąd się wzięły te dziurki? Wiele osób powie: „to przez drożdże”. Ale co właściwie robią drożdże? I czego do tego potrzebują?

Tak zaczyna się praca biologa – od tego, że **coś zauważysz** i **zadasz pytanie**.

## Obserwacja i pytanie

Najpierw patrzysz uważnie i zapisujesz, co widzisz. Niczego przy tym nie zmieniasz.

```callout
kind: definicja
title: Obserwacja
text: Uważne oglądanie i opisywanie zjawiska **bez zmieniania warunków**, w których zachodzi. Przykład – liczysz ptaki przy karmniku przez tydzień o tej samej porze.
```

Z obserwacji rodzi się pytanie. Dobre pytanie da się sprawdzić doświadczeniem. Nazywamy je **problemem badawczym**.

> Czy drożdże potrzebują cukru, żeby wytwarzać gaz?

Takie pytanie jest dobre, bo da się na nie odpowiedzieć „tak” albo „nie” po badaniu. Pytanie „Czy drożdże są pożyteczne?” trudno sprawdzić jednym doświadczeniem.

## Hipoteza – odpowiedź na próbę

Zanim zaczniesz badanie, zgadujesz odpowiedź. Ale nie byle jak – na podstawie tego, co już wiesz.

```callout
kind: definicja
title: Hipoteza
text: Przypuszczalna odpowiedź na problem badawczy. Musi dać się **sprawdzić** doświadczeniem. Po badaniu hipotezę **potwierdzamy** albo **odrzucamy**.
```

Nasza hipoteza: **Drożdże wytwarzają gaz, gdy mają cukier. Bez cukru gazu prawie nie ma.**

Odrzucona hipoteza to nie porażka. To też wiadomość – wiesz, że trzeba szukać innego wyjaśnienia.

## Doświadczenie z balonikami

Sprawdźmy hipotezę. Przejdź przewodnik krok po kroku, a potem samodzielnie zmieniaj czas i temperaturę.

```scene
model: biologia/eksperyment-drozdze
title: Czy drożdże potrzebują cukru?
caption: Przewodnik prowadzi przez całe doświadczenie. Na koniec zmieniaj suwaki i sprawdź, co się stanie.
height: 500
controls:
  - { id: czas, label: Czas od początku, type: slider, min: 0, max: 30, step: 1, value: 0, unit: min }
  - { id: temperatura, label: Temperatura wody, type: slider, min: 0, max: 70, step: 1, value: 30, unit: "°C" }
  - { id: cukierB, label: Cukier także w kolbie B, type: toggle }
steps:
  - title: Dwie kolby
    text: Mamy dwie jednakowe kolby. W każdej jest **tyle samo drożdży** i **tyle samo ciepłej wody**. Na szyjkach są baloniki – złapią gaz, jeśli się pojawi.
    state: { czas: 0, temperatura: 30, cukierB: false }
  - title: Próba badawcza
    text: Do kolby **A** dosypujemy łyżeczkę cukru. To jest **próba badawcza** – tu działa czynnik, którego wpływ badamy.
    focus: proba-badawcza
  - title: Próba kontrolna
    text: Kolba **B** jest taka sama, tylko **bez cukru**. To **próba kontrolna**. Służy do porównania – bez niej nie byłoby wiadomo, czy gaz nie powstałby i tak.
    focus: proba-kontrolna
  - title: Te same warunki
    text: Obie kolby stoją w tej samej **kąpieli wodnej**. Termometr pokazuje około 30 °C. Wszystko, czego nie badamy, musi być w obu próbach **takie samo**.
    focus: termometr
  - title: Mija 10 minut
    text: W kolbie A widać **pęcherzyki gazu**. Drożdże to żywe organizmy – rozkładają cukier i wydzielają **dwutlenek węgla**. W kolbie B pęcherzyków prawie nie ma.
    focus: pecherzyki
    camera: [0.3, 0.2, 5.6]
    target: [0, -0.85, 0]
    state: { czas: 10 }
  - title: Mija 25 minut
    text: Balonik na kolbie A jest wyraźnie nadmuchany. Balonik na kolbie B prawie się nie zmienił. To jest **wynik** doświadczenia.
    focus: balony
    camera: [0.5, 1.0, 7.2]
    target: [0, -0.1, 0]
    state: { czas: 25 }
  - title: Wniosek
    text: 'Drożdże wytwarzają gaz, gdy mają cukier. Bez cukru gazu prawie nie ma. **Hipoteza się potwierdziła.** Wniosek odpowiada na problem badawczy: tak, drożdże potrzebują cukru.'
    state: { czas: 25 }
  - title: A gdyby woda była gorąca?
    text: 'Wyobraź sobie, że powtarzasz doświadczenie w wodzie o temperaturze 65 °C. Balonik A ani drgnie. Drożdże to żywe komórki – w takiej temperaturze giną. Temperatura też wpływa na wynik, dlatego w obu próbach musi być taka sama.'
    focus: termometr
    state: { czas: 25, temperatura: 65 }
parts:
  - id: proba-badawcza
    name: Próba badawcza (kolba A)
    text: Drożdże + woda + **cukier**. Tu działa czynnik, którego wpływ sprawdzamy.
  - id: proba-kontrolna
    name: Próba kontrolna (kolba B)
    text: Drożdże + woda, **bez cukru**. Wszystko inne tak samo jak w kolbie A. Wynik porównujemy z próbą badawczą.
  - id: balony
    name: Baloniki
    text: Zbierają gaz, który wydzielają drożdże. Im więcej gazu, tym większy balonik – możesz zmierzyć jego obwód miarką krawiecką.
  - id: pecherzyki
    name: Pęcherzyki gazu
    text: To **dwutlenek węgla**. Drożdże wytwarzają go, gdy rozkładają cukier. Te same pęcherzyki spulchniają ciasto drożdżowe.
  - id: termometr
    name: Termometr
    text: Pilnuje, żeby temperatura była stała i taka sama dla obu prób. Najszybciej drożdże pracują w około 30–40 °C.
  - id: kapiel-wodna
    name: Kąpiel wodna
    text: Naczynie z ciepłą wodą. Dzięki niemu obie kolby mają **tę samą temperaturę** przez całe doświadczenie.
```

Model pokazuje tempo w przybliżeniu. W prawdziwym doświadczeniu baloniki rosną wolniej albo szybciej – zależy to od ilości drożdży i cukru.

## Zmienna – jedna naraz

W doświadczeniu różne rzeczy mogą się zmieniać: ilość cukru, temperatura, ilość drożdży, czas. Każdą z nich nazywamy **zmienną**.

```callout
kind: definicja
title: Zmienna
text: 'Warunek lub cecha, które w badaniu mogą przyjmować różne wartości. W dobrym eksperymencie celowo zmieniasz **tylko jedną zmienną** (tu: cukier), a **mierzysz** inną (tu: wielkość balonika). Pozostałe warunki są stałe.'
```

```steps
title: Dlaczego tylko jedna zmienna?
steps:
  - icon: 🍬
    text: W kolbie A jest cukier, w kolbie B – nie. Balonik A urósł.
  - icon: 🔥
    text: Wyobraź sobie, że kolba A stała też w cieplejszej wodzie niż kolba B.
  - icon: ❓
    text: Teraz nie wiesz, co zadziałało – **cukier** czy **wyższa temperatura**.
  - title: Wniosek
    text: Gdy zmieniasz dwie rzeczy naraz, wynik niczego nie dowodzi. Dlatego próby różnią się **tylko jednym** warunkiem.
done: Jasne!
```

```match
title: Co jest czym w doświadczeniu z drożdżami?
pairs:
  - { left: 'obecność cukru', right: 'zmienna, którą celowo zmieniamy' }
  - { left: 'wielkość balonika', right: 'zmienna, którą mierzymy' }
  - { left: 'temperatura wody', right: 'warunek stały w obu próbach' }
  - { left: 'kolba bez cukru', right: 'próba kontrolna' }
  - { left: 'kolba z cukrem', right: 'próba badawcza' }
```

## Wyniki: tabela i wnioski

Wyniki zapisujesz od razu, w tabeli. Tak mogłyby wyglądać pomiary obwodu baloników (to **przykładowe** liczby):

| czas [min] | 0 | 5 | 10 | 15 | 20 | 25 |
|---|---|---|---|---|---|---|
| kolba A (z cukrem) – obwód balonika [cm] | 12 | 15 | 20 | 26 | 31 | 35 |
| kolba B (bez cukru) – obwód balonika [cm] | 12 | 12 | 12 | 13 | 13 | 13 |

Z tabeli łatwo zrobić wykres. Oś pozioma – czas, oś pionowa – obwód. Linia A pnie się w górę, linia B jest prawie płaska.

```callout
kind: zapamietaj
title: Rzetelne badanie
text: "**Powtarzalność** – wykonaj doświadczenie kilka razy albo przygotuj kilka zestawów prób. Jeden wynik to za mało. **Dokładność** – mierz zawsze tym samym przyrządem i tak samo. **Dokumentowanie** – zapisuj wszystko: datę, warunki, wyniki, także te nieudane."
```

## Od hipotezy do teorii

Jedno doświadczenie daje **dowód** – wynik, który przemawia za hipotezą albo przeciw niej. Gdy wielu badaczy, wiele razy i na różne sposoby, potwierdzi to samo wyjaśnienie, powstaje **teoria naukowa**.

Teoria w nauce to nie „luźne przypuszczenie”. To dobrze sprawdzone wyjaśnienie wielu faktów. Jej najważniejsze zdania nazywamy **twierdzeniami**. Już na jednej z najbliższych lekcji poznasz **teorię komórkową**.

Naukowcy używają też **modeli**. Model to uproszczony obraz czegoś prawdziwego. Sceny w tym podręczniku to modele: pokazują budowę i przebieg zjawisk, ale nie zachowują prawdziwych rozmiarów i kolorów.

```flashcards
title: Słowniczek badacza
cards:
  - { front: 'metoda naukowa', back: 'Sposób zdobywania wiedzy: obserwacja → problem badawczy → hipoteza → eksperyment → wyniki → wniosek.' }
  - { front: 'obserwacja', back: 'Uważne oglądanie zjawiska bez zmieniania warunków.' }
  - { front: 'eksperyment', back: 'Badanie, w którym celowo zmieniamy jeden warunek i sprawdzamy skutek.' }
  - { front: 'hipoteza', back: 'Przypuszczalna odpowiedź na problem badawczy, którą da się sprawdzić.' }
  - { front: 'próba kontrolna', back: 'Próba bez badanego czynnika – służy do porównania wyników.' }
  - { front: 'zmienna', back: 'Warunek, który może się zmieniać. W eksperymencie zmieniamy tylko jedną zmienną naraz.' }
  - { front: 'dowód', back: 'Wynik badania, który przemawia za hipotezą albo przeciw niej.' }
  - { front: 'teoria', back: 'Dobrze sprawdzone wyjaśnienie wielu faktów, poparte licznymi dowodami.' }
  - { front: 'model', back: 'Uproszczony obraz czegoś prawdziwego – rysunek, makieta, scena 3D, wzór.' }
```

## Sprawdź się

```quiz
title: Pięć pytań
questions:
  - question: Która czynność jest obserwacją?
    options:
      - text: Codziennie o 8:00 zapisujesz, ile ptaków siedzi na karmniku.
        correct: true
      - text: Podlewasz jedną roślinę wodą, a drugą wodą z solą.
        feedback: Tu celowo zmieniasz warunki – to eksperyment.
      - text: Stawiasz jedną kolbę z drożdżami w ciepłej, a drugą w zimnej wodzie.
        feedback: Zmieniasz temperaturę – to eksperyment.
    explanation: Obserwacja niczego nie zmienia – tylko uważnie patrzysz i notujesz.
  - question: 'Problem badawczy brzmi: „Czy światło wpływa na kiełkowanie fasoli?”. Która hipoteza do niego pasuje?'
    options:
      - text: Fasola kiełkuje tak samo w ciemności, jak na świetle.
        correct: true
      - text: Fasola jest smaczna po ugotowaniu.
        feedback: Tego nie sprawdzisz doświadczeniem o kiełkowaniu.
      - text: Fasola to roślina.
        feedback: To prawda, ale nie odpowiada na pytanie badawcze.
    explanation: Hipoteza odpowiada na problem badawczy i da się ją sprawdzić. Może się okazać prawdziwa albo fałszywa.
  - question: Po co w doświadczeniu z drożdżami jest kolba bez cukru?
    options:
      - text: Żeby porównać wynik – sprawdzić, co się dzieje bez badanego czynnika.
        correct: true
      - text: Na wypadek, gdyby pierwsza kolba się zbiła.
      - text: Żeby drożdże miały więcej miejsca.
    explanation: To próba kontrolna. Bez niej nie wiadomo, czy gaz nie powstałby także bez cukru.
  - question: Zaznacz wszystkie warunki, które muszą być takie same w obu kolbach.
    multiple: true
    options:
      - { text: temperatura wody, correct: true }
      - { text: ilość drożdży, correct: true }
      - { text: ilość wody, correct: true }
      - { text: obecność cukru, feedback: To jest zmienna, którą celowo zmieniamy. }
  - question: 'Ania przeprowadziła doświadczenie raz i od razu ogłosiła wniosek. Co warto zrobić, żeby wynik był bardziej wiarygodny?'
    options:
      - text: Powtórzyć doświadczenie kilka razy i porównać wyniki.
        correct: true
      - text: Zmienić naraz cukier i temperaturę, żeby było szybciej.
        feedback: Wtedy nie wiadomo, który warunek zadziałał.
      - text: Nic – jeden wynik wystarczy.
    explanation: Powtarzalność to jedna z zasad rzetelnego badania. Przypadek może zafałszować pojedynczy wynik.
```

```reveal
title: Zadanie – zaplanuj eksperyment
prompt: 'Problem badawczy: „Czy nasiona fasoli potrzebują światła, żeby wykiełkować?”. Zaplanuj doświadczenie: postaw hipotezę, opisz próbę badawczą i kontrolną, wymień warunki, które muszą być stałe.'
hint: W próbach zmieniasz tylko jeden warunek – światło. Pomyśl, co jeszcze jest potrzebne do kiełkowania.
answer: 'Hipoteza, np.: „Nasiona fasoli kiełkują także w ciemności”. **Próba badawcza:** 10 nasion na wilgotnej ligninie w zamkniętym, ciemnym pudełku. **Próba kontrolna:** 10 takich samych nasion na wilgotnej ligninie, na świetle. **Warunki stałe:** ta sama temperatura, ta sama ilość wody, ten sam rodzaj i liczba nasion, ten sam czas obserwacji. Po kilku dniach liczysz wykiełkowane nasiona w obu próbach. Zwykle fasola kiełkuje w obu – do kiełkowania potrzebne są woda, tlen i odpowiednia temperatura, a światło jest potrzebne dopiero młodej roślinie.'
```

## Podsumowanie

- Badanie zaczyna się od **obserwacji** i **problemu badawczego**, na który odpowiada **hipoteza**.
- W **eksperymencie** porównujemy **próbę badawczą** (z badanym czynnikiem) i **próbę kontrolną** (bez niego).
- Celowo zmieniamy tylko **jedną zmienną**, a pozostałe warunki są stałe.
- Wyniki zapisujemy w tabeli i na wykresie, badanie **powtarzamy**, a **wniosek** potwierdza albo odrzuca hipotezę.
- **Teoria** to dobrze sprawdzone wyjaśnienie, a **model** – uproszczony obraz rzeczywistości.
