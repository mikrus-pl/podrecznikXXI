---
title: "Doświadczenie: zmieniam jedną rzecz naraz"
requirements: ["I.2", "I.3", "VIII.8.a"]
minutes: 45
status: szkic
goals:
  - zaplanujesz doświadczenie, w którym zmieniasz tylko jedną rzecz,
  - nazwiesz to, co zmieniasz, to, co mierzysz, i to, co zostawiasz bez zmian,
  - zbadasz, od czego zależy okres wahadła.
keywords: [doświadczenie, zmienna, warunki stałe, wahadło, okres, uczciwe porównanie]
---

## Huśtawka na placu zabaw

Na dwóch takich samych huśtawkach siedzą tata i jego mała córka. Oboje bujają się spokojnie, bez odpychania nogami. Czyja huśtawka buja się szybciej – ta z cięższym tatą czy ta z lżejszą córką?

Huśtawka to **wahadło**: ciało zawieszone tak, że może się kołysać tam i z powrotem. Zbadajmy, od czego zależy rytm wahadła. Zrobimy to jak prawdziwi badacze – uczciwie.

## Wahadło – nowe słowa

```steps
title: Z czego składa się wahadło?
steps:
  - icon: 🧵
    text: 'Najprostsze wahadło to **ciężarek** zawieszony na **nici**. Drugi koniec nici jest przymocowany do **statywu**.'
  - text: '**Długość wahadła** mierzymy od punktu zawieszenia do środka ciężarka.'
  - text: '**Wychylenie** to kąt, o jaki odciągamy nić od pionu, zanim puścimy ciężarek.'
  - text: 'Ciężarek leci w jedną stronę, potem wraca. Jedno **pełne wahnięcie** to ruch tam i z powrotem – od skrajnego położenia do tego samego skrajnego położenia.'
  - title: Okres
    text: 'Czas jednego pełnego wahnięcia to **okres wahadła**. Oznaczamy go literą $T$ i mierzymy w sekundach.'
done: Dalej
```

## Trzy pytania, trzy hipotezy

Od czego może zależeć okres wahadła? Klasa zgłosiła trzy pomysły:

| pytanie badawcze | hipoteza |
|---|---|
| Czy okres zależy od **masy** ciężarka? | Cięższy ciężarek kołysze się wolniej. |
| Czy okres zależy od **długości** wahadła? | Dłuższe wahadło kołysze się wolniej. |
| Czy okres zależy od **wychylenia**? | Mocniej wychylone wahadło kołysze się wolniej, bo ma dłuższą drogę. |

Zanim zaczniesz, zapisz w zeszycie, która hipoteza wydaje Ci się prawdziwa. Potem sprawdź wszystkie trzy.

## Uczciwe porównanie

Co by było, gdyby Ola zawiesiła **cięższy** ciężarek na **dłuższej** nici i okres się wydłużył? Nie wiedziałaby, co jest przyczyną: masa czy długość? A może obie naraz?

```callout
kind: zapamietaj
title: Zmieniaj jedną rzecz naraz
text: 'W uczciwym doświadczeniu zmieniasz **tylko jedną** wielkość, a wszystkie pozostałe zostawiasz **bez zmian**. Wtedy wiesz, że to właśnie ta zmiana dała inny wynik.'
```

W każdym doświadczeniu są trzy rodzaje wielkości:

| co to jest? | nazwa w nauce | przykład dla pytania o masę |
|---|---|---|
| to, co **zmieniasz** celowo | zmienna niezależna | masa ciężarka |
| to, co **mierzysz**, żeby zobaczyć skutek | zmienna zależna | okres wahadła |
| to, co zostawiasz **bez zmian** | warunki stałe (kontrolowane) | długość nici, wychylenie |

## Laboratorium wahadła

Za Twoim wahadłem wisi **wahadło wzorcowe**: 100 cm, 100 g, 10°. Oba zaczynają ruch w tej samej chwili. Jeśli po Twojej zmianie oba wahadła dalej kołyszą się w jednym rytmie, to ta zmiana nie wpłynęła na okres.

```scene
model: fizyka/wahadlo
title: Od czego zależy okres wahadła?
caption: Zmieniaj suwakami jedną rzecz naraz i porównuj swoje wahadło z wahadłem wzorcowym. Stoper sam liczy pełne wahnięcia.
height: 500
controls:
  - { id: dlugosc, label: Długość wahadła, type: slider, min: 20, max: 150, step: 5, value: 100, unit: cm }
  - { id: masa, label: Masa ciężarka, type: slider, min: 20, max: 500, step: 10, value: 100, unit: g }
  - { id: wychylenie, label: Wychylenie, type: slider, min: 5, max: 45, step: 1, value: 10, unit: "°" }
  - { id: wzorzec, label: Wahadło wzorcowe, type: toggle, value: true }
steps:
  - title: Wahadło na statywie
    text: Ciężarek wisi na nici przymocowanej do statywu. Odciągamy go i puszczamy – wahadło zaczyna się kołysać.
    state: { dlugosc: 100, masa: 100, wychylenie: 10, wzorzec: true }
  - title: Długość
    text: '**Długość wahadła** to odległość od punktu zawieszenia do środka ciężarka. Teraz wynosi 100 cm.'
    focus: nic
  - title: Wychylenie
    text: 'Zielony klin na kątomierzu pokazuje **wychylenie** – o ile stopni odciągnęliśmy nić od pionu. Teraz 10°.'
    focus: katomierz
  - title: Okres na stoperze
    text: 'Stoper liczy **pełne wahnięcia**. Okres obliczamy, dzieląc czas przez liczbę wahnięć. Dla tego wahadła wychodzi około **2,01 s**.'
    focus: stoper
  - title: Zmieniam tylko masę
    text: 'Masa ciężarka rośnie ze 100 g do **400 g**. Długość i wychylenie zostają bez zmian. Popatrz: wahadło dalej kołysze się **razem** z wzorcowym. Okres się nie zmienił!'
    focus: ciezarek
    state: { dlugosc: 100, masa: 400, wychylenie: 10 }
  - title: Zmieniam tylko długość
    text: 'Masa wraca do 100 g, a długość maleje do **40 cm**. Krótkie wahadło kołysze się dużo szybciej – okres to około **1,27 s**. Wahadła rozjeżdżają się już po jednym wahnięciu.'
    focus: nic
    state: { dlugosc: 40, masa: 100, wychylenie: 10 }
  - title: Zmieniam tylko wychylenie
    text: 'Długość wraca do 100 cm, a wychylenie rośnie do **30°**. Okres zmienia się bardzo mało: z 2,01 s na 2,04 s. Przy małych wychyleniach okres prawie nie zależy od wychylenia.'
    focus: katomierz
    state: { dlugosc: 100, masa: 100, wychylenie: 30 }
  - title: Teraz Ty
    text: 'Przełącz się na „Odkrywaj”. Sprawdź, jak długie musi być wahadło, żeby okres wynosił **1 s**. A jak długie, żeby okres był 2 razy dłuższy niż dla wahadła 25 cm?'
    state: { dlugosc: 100, masa: 100, wychylenie: 10 }
parts:
  - id: statyw
    name: Statyw
    text: Trzyma wahadło nieruchomo. Gdyby punkt zawieszenia się chwiał, pomiary byłyby niepewne.
  - id: nic
    name: Nić – długość wahadła
    text: Długość wahadła mierzymy od punktu zawieszenia do **środka** ciężarka. Zmieniasz ją pierwszym suwakiem.
  - id: ciezarek
    name: Ciężarek
    text: Jego **masę** zmieniasz drugim suwakiem. Większa masa to większy ciężarek, ale ruch wahadła się nie zmienia.
  - id: katomierz
    name: Kątomierz i wychylenie
    text: Zielony klin pokazuje **wychylenie początkowe** w stopniach. Zmieniasz je trzecim suwakiem.
  - id: stoper
    name: Stoper
    text: 'Mierzy czas i liczy **pełne wahnięcia**. Okres: $T = \dfrac{\text{czas}}{\text{liczba wahnięć}}$.'
  - id: wzorzec
    name: Wahadło wzorcowe
    text: 'Niebieskie wahadło za Twoim: zawsze 100 cm, 100 g, 10°. Porównanie z nim od razu pokazuje, czy Twoja zmiana wpłynęła na okres.'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'W modelu nie ma oporu powietrza, dlatego wahadło kołysze się bez końca. Prawdziwe wahadło powoli się zatrzymuje, ale jego okres prawie się przy tym nie zmienia. Nić w modelu nic nie waży i się nie rozciąga.'
```

## Wyniki i wnioski

Tak mogą wyglądać wyniki klasy (wychylenie 10°, czas 10 pełnych wahnięć):

| długość | masa | czas 10 wahnięć | okres $T$ |
|---|---|---|---|
| 100 cm | 100 g | 20,1 s | 2,01 s |
| 100 cm | 400 g | 20,1 s | 2,01 s |
| 40 cm | 100 g | 12,7 s | 1,27 s |
| 25 cm | 100 g | 10,0 s | 1,00 s |

```callout
kind: zapamietaj
title: Wniosek z badania wahadła
text: 'Okres wahadła **zależy od długości**: im dłuższe wahadło, tym dłuższy okres. Okres **nie zależy od masy** ciężarka. Przy małych wychyleniach (do kilkunastu stopni) **prawie nie zależy od wychylenia**.'
```

Wróć do huśtawek: tata i córka bujają się w **tym samym rytmie**, jeśli łańcuchy huśtawek są tak samo długie.

```reveal
title: Zadanie – co poszło nie tak?
prompt: 'Kuba chciał sprawdzić, czy okres zależy od masy. Do pierwszego pomiaru wziął ciężarek 50 g na nici 30 cm, a do drugiego ciężarek 200 g na nici 80 cm. Okres wyszedł dłuższy dla cięższego ciężarka. Kuba napisał wniosek: „Cięższe wahadło kołysze się wolniej”. Co jest nie tak?'
hint: Ile rzeczy zmienił Kuba między pomiarami?
answer: 'Kuba zmienił **dwie rzeczy naraz**: masę i długość. Nie wie więc, która zmiana wydłużyła okres. Z naszego badania wiemy, że winna była długość, a nie masa. Uczciwe doświadczenie: ta sama nić (np. 50 cm), ciężarki 50 g i 200 g, to samo wychylenie.'
```

## Doświadczenie do domu: wahadło z nitki

Potrzebujesz: nitki albo sznurka (ok. 1 m), małego ciężarka (klucz, nakrętka, gumka do mazania), taśmy klejącej, linijki i stopera w telefonie.

1. Przyklej nitkę do brzegu stołu tak, żeby ciężarek wisiał swobodnie.
2. Ustaw długość 25 cm. Wychyl ciężarek niewiele (na kilka centymetrów) i puść.
3. Zmierz czas **10 pełnych wahnięć**. Podziel wynik przez 10 – to okres.
4. Powtórz dla długości 50 cm i 100 cm. Wyniki zapisz w tabeli.

```callout
kind: wskazowka
title: Dlaczego 10 wahnięć?
text: Jedno wahnięcie trwa krótko, a stoper uruchamiasz i zatrzymujesz ręką – zawsze trochę za wcześnie albo za późno. Gdy mierzysz 10 wahnięć, ta pomyłka rozkłada się na 10 okresów i wynik jest dokładniejszy. Więcej o tym na lekcji o niedokładności pomiarów.
```

Zagadka na koniec: ile razy dłuższe musi być wahadło, żeby jego okres był **2 razy** dłuższy? Sprawdź w laboratorium albo w domu (porównaj 25 cm i 100 cm).

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Chcesz sprawdzić, czy okres wahadła zależy od jego długości. Co musisz zostawić bez zmian?
    multiple: true
    options:
      - text: masę ciężarka
        correct: true
      - text: wychylenie
        correct: true
      - text: długość nici
        feedback: Długość to właśnie to, co zmieniasz.
    explanation: Zmieniasz tylko długość. Masę i wychylenie zostawiasz takie same – to warunki stałe.
  - question: Co to jest okres wahadła?
    options:
      - text: czas jednego pełnego wahnięcia (tam i z powrotem)
        correct: true
      - text: największe wychylenie wahadła
        feedback: To jest wychylenie (amplituda), nie okres.
      - text: liczba wahnięć w ciągu minuty
        feedback: To inna wielkość – o niej będzie mowa w klasie VIII.
  - question: Wahadło wykonało 10 pełnych wahnięć w 15 s. Ile wynosi jego okres?
    options:
      - text: 1,5 s
        correct: true
      - text: 150 s
        feedback: Trzeba podzielić czas przez liczbę wahnięć, a nie pomnożyć.
      - text: 0,67 s
        feedback: Odwrotnie! Dzielimy czas przez liczbę wahnięć.
    explanation: |
      Okres to czas jednego pełnego wahnięcia, więc dzielimy łączny czas przez liczbę wahnięć:

      $$
      T = \frac{15\ \text{s}}{10} = 1{,}5\ \text{s}
      $$
  - question: Jak zmieni się okres wahadła, gdy zawiesisz na nim cięższy ciężarek (bez zmiany długości i wychylenia)?
    options:
      - text: nie zmieni się
        correct: true
      - text: wydłuży się
      - text: skróci się
    explanation: Okres wahadła nie zależy od masy ciężarka.
```

## Podsumowanie

- W uczciwym doświadczeniu zmieniasz **jedną rzecz naraz**, a pozostałe warunki zostawiasz bez zmian.
- To, co zmieniasz, to **zmienna niezależna**. To, co mierzysz, to **zmienna zależna**. Reszta to **warunki stałe**.
- **Okres wahadła** $T$ to czas jednego pełnego wahnięcia. Mierzymy czas wielu wahnięć i dzielimy go przez ich liczbę.
- Okres wahadła zależy od **długości**, nie zależy od **masy**, a przy małych wychyleniach prawie nie zależy od **wychylenia**.
