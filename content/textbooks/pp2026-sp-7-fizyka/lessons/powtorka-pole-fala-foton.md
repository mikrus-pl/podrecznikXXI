---
title: "Powtórka: pole, fala i foton w jednym obrazie"
requirements: ["2.p1.1", "2.p1.3", "3.1"]
minutes: 45
status: szkic
goals:
  - ułożysz w całość pojęcia z rozdziału – od ładunku do fotonu,
  - odpowiesz, czy światło i pole elektromagnetyczne to to samo,
  - rozprawisz się z kilkoma częstymi nieporozumieniami.
keywords: [powtórka, ładunek, pole elektromagnetyczne, fala elektromagnetyczna, widmo, foton]
---

## Jedna opowieść zamiast sześciu

W tym rozdziale było sześć lekcji i sporo nowych słów. Wszystkie opowiadają jednak **jedną historię**. Przejdź ją jeszcze raz, krok po kroku.

```steps
title: Od ładunku do fotonu
steps:
  - icon: ➕
    title: 1. Ładunek
    text: Cząstki mają **ładunek elektryczny** – dodatni albo ujemny. To od niego wszystko się zaczyna.
  - icon: 🎈
    title: 2. Pole elektryczne
    text: Ładunek zmienia przestrzeń wokół siebie – wytwarza **pole elektryczne**. Pole działa siłą na inne ładunki.
  - icon: 🧭
    title: 3. Pole magnetyczne
    text: Ładunek, który **się porusza**, wytwarza dodatkowo **pole magnetyczne**. Pokazuje je igła kompasu.
  - icon: 🔗
    title: 4. Jedno pole
    text: Zmiana pola magnetycznego wytwarza elektryczne, a zmiana elektrycznego – magnetyczne. To dwa składniki jednego **pola elektromagnetycznego**.
  - icon: 〰️
    title: 5. Fala
    text: Ładunek, który **drga**, wysyła w pole zmarszczki. Biegną one z prędkością światła także przez próżnię. To **fala elektromagnetyczna**.
  - icon: 🌈
    title: 6. Rodzina fal
    text: Częstotliwość drgań może być dowolna. Stąd cała rodzina – od fal radiowych po promieniowanie gamma. **Światło widzialne** to jej wąski pasek.
  - icon: 🎯
    title: 7. Foton
    text: Fala oddaje energię **porcjami**. Jedna porcja to **foton**. Im większa częstotliwość, tym większa porcja.
done: Mam cały obraz!
```

## Zmarszczki jeszcze raz

Zanim przejdziemy do pytań, pobaw się jeszcze raz najważniejszą sceną rozdziału. Tym razem bez przewodnika.

```scene
model: fizyka/drgajacy-ladunek
title: Pole stoi, fala biegnie
caption: Najpierw zostaw ładunek w spokoju. Potem przesuń go powoli. Na koniec potrząśnij nim albo włącz drgania.
height: 460
start: explore
controls:
  - { id: drgania, label: Drgania, type: toggle, value: false }
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.5, max: 1.6, step: 0.1, value: 1, unit: Hz }
  - { id: odbiornik, label: Daleki ładunek, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij czas, type: toggle, value: false }
parts:
  - id: ladunek
    name: Ładunek
    text: Gdy ładunek stoi w miejscu, ma wokół siebie stałe pole, ale niczego nie wysyła. Gdy zaczyna drgać, wysyła w przestrzeń falę.
  - id: linie
    name: Linie pola
    text: Proste linie to pole, które stoi. Załamania, które biegną po liniach, to fala.
  - id: odbiornik
    name: Daleki ładunek
    text: Fala dociera do niego z opóźnieniem i nim szarpie. Tak fala przenosi energię z miejsca na miejsce.
```

## Pytania, które warto sobie zadać

Poniższe zdania brzmią rozsądnie. Niektóre są prawdziwe, inne tylko w połowie. Najpierw spróbuj ocenić każde samodzielnie, potem odsłoń odpowiedź.

```reveal
title: „Światło i pole elektromagnetyczne to to samo”
prompt: Prawda czy fałsz?
hint: Pomyśl o magnesie na lodówce. Ma pole. Czy świeci?
answer: '**Prawie – i warto znać tę jedną różnicę.** Światło jest zrobione wyłącznie z pola elektromagnetycznego i z niczego więcej – to prawda. Ale nie każde pole jest światłem. Światło to **fala**, czyli zaburzenie pola, które biegnie przez przestrzeń i niesie energię. Pole może też po prostu **stać w miejscu**, jak wokół magnesu na lodówce albo nieruchomego balonu. Najlepsze porównanie to jezioro i fala na jeziorze: fala jest zrobiona z wody jeziora, ale spokojna tafla to jeszcze nie fala.'
```

```reveal
title: „Fale radiowe to coś innego niż światło”
prompt: Prawda czy fałsz?
hint: Co je różni, a co mają wspólne?
answer: '**Fałsz.** Fizycznie to **dokładnie to samo zjawisko**: drgające pole elektryczne i magnetyczne, które w próżni biegnie 300 000 km/s i oddaje energię w fotonach. Różni je tylko **częstotliwość** (a więc długość fali i energia jednego fotonu). Fale radiowe drgają miliony razy wolniej niż światło widzialne. W języku codziennym oddzieliliśmy je od „światła” dlatego, że oko ich nie widzi, odkryto je osobno i inaczej zachowują się wobec przeszkód.'
```

```reveal
title: „Każde pole składa się z fotonów”
prompt: Prawda czy fałsz?
hint: Czym jest foton według definicji z lekcji?
answer: '**Nie tak prosto.** Foton to najmniejsza porcja energii **fali** elektromagnetycznej. Każda taka fala – radiowa, Wi-Fi, cieplna (podczerwień), światło widzialne, nadfiolet, rentgen, gamma – składa się z fotonów. Natomiast pole, które **stoi w miejscu**, nie jest strumieniem lecących fotonów: z magnesu na lodówce nic nie wylatuje i magnes nie traci energii. Poza tym w przyrodzie istnieją też inne pola niż elektromagnetyczne – na przykład pole grawitacyjne, które przyciąga Cię do Ziemi. Ono z fotonami nie ma nic wspólnego.'
```

```reveal
title: „Fotony różnych fal są różne”
prompt: Prawda czy fałsz? Jeśli prawda – czym się różnią?
hint: Wskaźnik w scenie z lampą zmieniał się tylko przy jednym pokrętle.
answer: '**Prawda – ale różnią się tylko jedną cechą.** Każdy foton leci w próżni z tą samą prędkością i żaden nie ma ładunku. Różnią się wyłącznie **energią** jednej porcji, która wynika z częstotliwości fali. Foton światła fioletowego niesie prawie dwa razy więcej energii niż czerwonego, foton rentgenowski – tysiące razy więcej, a foton fali radiowej – miliony razy mniej.'
```

```reveal
title: „Jaśniejsze światło ma silniejsze fotony”
prompt: Prawda czy fałsz?
hint: Co się działo na ekranie z czujników, gdy przyciemniano lampę?
answer: '**Fałsz.** Jaśniejsze światło to **więcej** fotonów na sekundę, a nie mocniejsze fotony. Energia pojedynczego fotonu zależy tylko od barwy. Dlatego nawet bardzo jasne czerwone światło nie wybije elektronu z płytki, a słaby nadfiolet – tak.'
```

```reveal
title: „Fala elektromagnetyczna potrzebuje czegoś, w czym się rozchodzi”
prompt: Prawda czy fałsz?
hint: Co jest między Słońcem a Ziemią?
answer: '**Fałsz.** Fala na wodzie potrzebuje wody, dźwięk – powietrza. Fala elektromagnetyczna to zmiana **samego pola**, a pole jest wszędzie, także w próżni. Zmienne pole elektryczne i magnetyczne podtrzymują się nawzajem i nie potrzebują żadnego ośrodka.'
```

```callout
kind: ciekawostka
title: Dla bardzo dociekliwych – a jednak fotony?
text: 'Najdokładniejsza teoria pola elektromagnetycznego, jaką stworzyli fizycy (elektrodynamika kwantowa), rzeczywiście wiąże **całe** to pole z fotonem – także zwykłe, nieruchome przyciąganie między balonem a włosami. W obliczeniach pojawiają się wtedy tzw. fotony „wirtualne”. Nie są to jednak małe kulki lecące od balonu do włosów – nie da się ich złapać żadnym czujnikiem i balon nie traci przez nie energii. Dlatego w intuicyjnym obrazie warto trzymać się jasnego podziału: **foton to cegiełka pola elektromagnetycznego, ale prawdziwe, lecące fotony pojawiają się tam, gdzie biegnie fala**.'
```

## Uporządkuj

```match
title: Połącz pojęcie z opisem
pairs:
  - { left: ładunek elektryczny, right: 'cecha cząstek; źródło pola' }
  - { left: pole elektryczne, right: 'działa siłą na ładunki, także nieruchome' }
  - { left: pole magnetyczne, right: 'wytwarzają je ładunki w ruchu; pokazuje je kompas' }
  - { left: fala elektromagnetyczna, right: 'biegnąca zmiana pola, wysyłana przez drgający ładunek' }
  - { left: światło widzialne, right: 'wąski pasek fal, na który reaguje oko' }
  - { left: foton, right: 'najmniejsza porcja energii fali' }
```

```order
task: Ułóż fale od najmniejszej do największej częstotliwości (i energii fotonu).
items: [fale radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, promieniowanie rentgenowskie, promieniowanie gamma]
```

```flashcards
title: Fiszki
cards:
  - { front: Co wytwarza pole elektryczne?, back: 'Ładunek elektryczny. Także zmieniające się pole magnetyczne.' }
  - { front: Co wytwarza pole magnetyczne?, back: 'Ładunek w ruchu (prąd). Także zmieniające się pole elektryczne.' }
  - { front: Kiedy ładunek wysyła falę?, back: 'Gdy zmienia swój ruch – na przykład drga.' }
  - { front: Ile wynosi prędkość światła w próżni?, back: 'Około 300 000 km/s. Tak samo dla każdej fali elektromagnetycznej.' }
  - { front: Od czego zależy barwa światła?, back: 'Od częstotliwości fali. Najmniejszą częstotliwość ma światło czerwone, a największą ma światło fioletowe.' }
  - { front: Od czego zależy energia fotonu?, back: 'Tylko od częstotliwości fali. Im większa, tym większa energia.' }
  - { front: Czym jest jasność światła?, back: 'Liczbą fotonów przylatujących w ciągu sekundy.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Naelektryzowany balon leży nieruchomo na stole. Co jest wokół niego?
    options:
      - text: pole elektryczne, które stoi w miejscu
        correct: true
      - text: fala elektromagnetyczna
        feedback: Fala powstaje tylko wtedy, gdy ładunek zmienia swój ruch. Balon leży spokojnie.
      - text: strumień fotonów
        feedback: Z nieruchomego balonu nic nie wylatuje. Fotony to porcje energii fali.
  - question: Tym samym balonem ktoś zaczyna szybko potrząsać. Co się zmienia?
    options:
      - text: Balon zaczyna wysyłać bardzo słabą falę elektromagnetyczną o małej częstotliwości.
        correct: true
      - text: Nic – pole porusza się razem z balonem i tyle.
        feedback: Ładunek, który zmienia ruch, zawsze wysyła falę. Tutaj jest ona tak słaba, że trudno ją wykryć.
      - text: Balon zaczyna świecić światłem widzialnym.
        feedback: Światło widzialne wymaga setek bilionów drgań na sekundę. Ręką się tak nie da.
    explanation: Potrząsanie kilka razy na sekundę daje falę o częstotliwości kilku herców – to bardzo długie fale radiowe (jedna taka fala ma kilkadziesiąt tysięcy kilometrów długości!).
  - question: Co odróżnia światło czerwone od niebieskiego?
    multiple: true
    options:
      - { text: częstotliwość fali, correct: true }
      - { text: energia pojedynczego fotonu, correct: true }
      - { text: prędkość w próżni }
      - { text: długość fali, correct: true }
    explanation: Prędkość w próżni jest taka sama dla wszystkich fal elektromagnetycznych.
  - question: Antena radia odbiera stację. Co dzieje się w antenie?
    options:
      - text: Pole elektryczne fali porusza elektronami w metalu.
        correct: true
      - text: Fala ogrzewa antenę, a radio mierzy temperaturę.
      - text: Antena przyciąga fotony jak magnes.
        feedback: Fotony nie mają ładunku i magnes ich nie przyciąga. Antena po prostu stoi na drodze fali.
  - question: Które zdanie najlepiej opisuje związek między polem, falą i fotonem?
    options:
      - text: Pole jest wszędzie; fala to biegnąca zmiana pola; foton to porcja energii tej fali.
        correct: true
      - text: Pole, fala i foton to trzy nazwy tej samej rzeczy.
        feedback: To trzy różne pojęcia, choć ściśle powiązane.
      - text: Pole składa się z fal, a fale z ładunków.
        feedback: Ładunki są źródłem pola, a nie jego składnikiem.
```

## Podsumowanie

- Wszystko zaczyna się od **ładunku**. Nieruchomy ładunek wytwarza wokół siebie pole elektryczne, a ładunek w ruchu wytwarza dodatkowo pole magnetyczne. Razem tworzą jedno **pole elektromagnetyczne**.
- Pole może **stać** (balon, magnes) albo się **zmieniać**. Zmiana, która biegnie przez przestrzeń, to **fala elektromagnetyczna**.
- **Światło to fala elektromagnetyczna.** Fale radiowe, mikrofale, podczerwień, nadfiolet, promieniowanie rentgenowskie i gamma to ta sama fala o innej częstotliwości.
- Fala oddaje energię **fotonami**. Fotony różnych fal różnią się tylko **energią**, a ta zależy od częstotliwości.
- Jasność to liczba fotonów. Barwa to energia każdego z nich.
