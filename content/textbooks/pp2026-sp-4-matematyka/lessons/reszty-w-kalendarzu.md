---
title: 'Reszty z dzielenia: liczby parzyste i dni tygodnia'
requirements: ["kl4-6.1.13", "kl4-6.2.8"]
minutes: 45
status: szkic
goals:
  - rozpoznasz liczby parzyste i nieparzyste po reszcie z dzielenia przez 2,
  - sprawdzisz, co dzieje się z parzystością po dodaniu dwóch liczb,
  - obliczysz dzień tygodnia za kilkanaście lub kilkadziesiąt dni za pomocą reszty z dzielenia przez 7,
  - wykorzystasz reszty z dzielenia w zadaniach o kalendarzu i powtarzających się cyklach.
keywords: [reszta z dzielenia, liczba parzysta, liczba nieparzysta, kalendarz, dzień tygodnia, cykl]
---

## Urodziny za 25 dni – jaki to dzień tygodnia?

Maja sprawdza w kalendarzu, kiedy ma urodziny. Dziś jest **środa**, a do przyjęcia zostało dokładnie **25 dni**. Maja nie chce liczyć na palcach przez pół godziny. Czy da się szybko sprawdzić, czy urodziny wypadną w weekend?

Tak! Wystarczy zauważyć, że dni tygodnia kręcą się w kółko co **7 dni**. Po 7 dniach od środy znowu jest środa. Po 14 dniach – też środa. Po 21 dniach – nadal środa! Pełne tygodnie nic nie zmieniają. Liczy się tylko to, co **zostaje jako reszta** z dzielenia przez 7.

```scene
model: matematyka/kolo-tygodnia
title: Koło dni tygodnia
caption: Ustaw suwakiem liczbę dni i patrz, jak kropka okrąża tarczę. Kliknij dzień na tarczy, żeby zacząć od innego dnia.
height: 440
params: { cykl: tydzien, start: 2, dni: 25, etap: 2 }
controls:
  - { id: dni, label: Liczba dni, type: slider, min: 0, max: 100, step: 1, value: 25 }
  - { id: wstecz, label: Cofaj się (dni temu), type: toggle }
steps:
  - title: Dziś środa
    text: 'Dziś jest **środa** – to dzień startu. Urodziny Mai będą za **25 dni**.'
    focus: start
    state: { start: 2, dni: 25, wstecz: false, etap: 0 }
  - title: Pełne tygodnie
    text: 'Dzielimy przez 7: $25 = 3 \cdot 7 + 4$. Kropka robi **3 pełne okrążenia** (21 dni) i wraca na środę. Pełne tygodnie nic nie zmieniają.'
    focus: tygodnie
    state: { start: 2, dni: 25, wstecz: false, etap: 1 }
  - title: Liczy się reszta
    text: 'Zostaje reszta **4**: czwartek, piątek, sobota, **niedziela**. Za 25 dni będzie niedziela!'
    focus: reszta
    state: { start: 2, dni: 25, wstecz: false, etap: 2 }
  - title: Reszta zero
    text: 'Za 14 dni: $14 = 2 \cdot 7 + 0$. Reszta 0 – trafiamy w **ten sam dzień**, środę.'
    state: { start: 2, dni: 14, wstecz: false, etap: 2 }
  - title: Dwa dni dalej
    text: 'Dziś poniedziałek, a my pytamy o dzień za 30 dni: $30 = 4 \cdot 7 + 2$ → dwa dni dalej, czyli **środa**.'
    focus: wynik
    state: { start: 0, dni: 30, wstecz: false, etap: 2 }
  - title: W drugą stronę
    text: 'Dziś wtorek. Co było **16 dni temu**? $16 = 2 \cdot 7 + 2$ – cofamy się o 2 dni: poniedziałek, **niedziela**.'
    state: { start: 1, dni: 16, wstecz: true, etap: 2 }
parts:
  - id: tarcza
    name: Tarcza tygodnia
    text: 'Siedem dni ułożonych w koło. Po niedzieli znów jest poniedziałek – dni kręcą się w kółko co 7.'
  - id: start
    name: Dzień startu
    text: 'Od tego dnia liczymy. Kliknij inny dzień na tarczy, żeby go zmienić.'
  - id: tygodnie
    name: Pełne okrążenia
    text: 'Każde pełne okrążenie to 7 dni – tydzień. Po nim jesteśmy znowu w dniu startu, więc pełne tygodnie można pominąć.'
  - id: reszta
    name: Skoki reszty
    text: 'Reszta z dzielenia przez 7 mówi, o ile dni trzeba się jeszcze przesunąć. Może wynosić tylko 0, 1, 2, 3, 4, 5 albo 6.'
  - id: wynik
    name: Zapis z resztą
    text: 'Liczba dni = pełne tygodnie · 7 + reszta. Wynik to dzień startu przesunięty o resztę.'
```

```steps
title: Jak reszta podpowiada dzień tygodnia?
steps:
  - icon: 📅
    text: 'Dziś jest **środa**, a urodziny Mai będą za **25 dni**.'
  - text: 'Dzielimy 25 przez 7, bo tydzień ma 7 dni: $25 : 7 = 3\text{ r. }4$ (sprawdzenie: $3 \cdot 7 + 4 = 25$).'
  - text: 'Trzy pełne tygodnie (21 dni) sprowadzają nas z powrotem do **środy**.'
  - text: 'Została reszta **4**. Przesuwamy się od środy o 4 dni do przodu: czwartek (1), piątek (2), sobota (3), **niedziela** (4).'
  - title: Wniosek
    text: 'Za 25 dni będzie **niedziela**! Do obliczenia dnia tygodnia potrzebna jest tylko **reszta z dzielenia przez 7**.'
done: Super sprytne!
```

Gdy reszta z dzielenia liczby dni przez 7 wynosi **0** (na przykład za 7, 14, 21 albo 70 dni), trafiamy dokładnie w ten sam dzień tygodnia, od którego zaczynamy.

```callout
kind: zapamietaj
title: Złota zasada reszty
text: 'Reszta z dzielenia jest zawsze **mniejsza od dzielnika**. Gdy dzielisz przez 2, reszta może wynosić tylko **0** albo **1**. Gdy dzielisz przez 7, możliwe reszty to **0, 1, 2, 3, 4, 5, 6**.'
```

## Liczby parzyste i nieparzyste – reszta z dzielenia przez 2

Na lekcji WF-u klasa Kacpra ustawia się **dwójkami**. Kiedy w klasie jest 20 osób, wszystkie mają parę i nikt nie zostaje sam ($20 : 2 = 10\text{ r. }0$). Kiedy dołącza jedna osoba i jest 21 dzieci, powstaje 10 par i **1 osoba** zostaje bez pary ($21 : 2 = 10\text{ r. }1$).

Właśnie na tym polega podział liczb naturalnych na **parzyste** i **nieparzyste**!

```callout
kind: definicja
title: Liczby parzyste i nieparzyste
text: |
  **Liczba parzysta** przy dzieleniu przez 2 daje resztę **0** (dzieli się przez 2 bez reszty). To liczby: 0, 2, 4, 6, 8, 10, 12, …

  **Liczba nieparzysta** przy dzieleniu przez 2 daje resztę **1**. To liczby: 1, 3, 5, 7, 9, 11, 13, …
```

Nie trzeba za każdym razem dzielić dużej liczby przez 2, żeby poznać jej parzystość. Wystarczy spojrzeć na **ostatnią cyfrę** (cyfrę jedności):
- liczby zakończone cyfrą **0, 2, 4, 6 lub 8** są parzyste (np. 348, 1020, 75 612),
- liczby zakończone cyfrą **1, 3, 5, 7 lub 9** są nieparzyste (np. 95, 4001, 83 107).

Dlaczego wystarczy ostatnia cyfra? Bo każda dziesiątka dzieli się na 2 bez reszty ($10 = 5 \cdot 2$). Wszystko, co stoi przed cyfrą jedności, to pełne dziesiątki – więc o tym, czy zostanie samotna jedność, decyduje wyłącznie cyfra jedności.

### Co się dzieje, gdy dodajemy liczby?

Wyobraź sobie dwie klasy ustawione dwójkami. Co się stanie, gdy połączymy dwie klasy o **nieparzystej** liczbie uczniów? W pierwszej klasie jedna osoba nie miała pary i w drugiej klasie jedna osoba nie miała pary. Po połączeniu te dwie samotne osoby tworzą **nową parę** ($1 + 1 = 2$)!

| rodzaj składników | reszty po dzieleniu przez 2 | przykład | wynik jest… |
|---|---|---|---|
| parzysta + parzysta | $0 + 0 = 0$ | $14 + 22 = 36$ | **parzysty** |
| nieparzysta + nieparzysta | $1 + 1 = 2$ (nowa para!) | $13 + 25 = 38$ | **parzysty** |
| parzysta + nieparzysta | $0 + 1 = 1$ | $16 + 9 = 25$ | **nieparzysty** |

```callout
kind: ciekawostka
title: Czy zero jest parzyste?
text: 'Tak! $0 : 2 = 0\text{ r. }0$. Zero daje resztę 0 przy dzieleniu przez 2 i stoi na osi dokładnie między nieparzystymi liczbami (i przed 1, tak jak 2 stoi między 1 a 3). Liczby parzyste i nieparzyste przeplatają się co jeden.'
```

## Kalendarzowe koło – tygodnie i miesiące

W kalendarzu mamy nie tylko 7-dniowe tygodnie, ale też **12 miesięcy** w roku. Zatem po 12, 24 czy 36 miesiącach wracamy do tego samego miesiąca! Jeśli Pola zapisała się na kółko szachowe w **marcu**, to jaki miesiąc będzie za **20 miesięcy**?

```scene
model: matematyka/kolo-tygodnia
title: Koło miesięcy
caption: Ta sama sztuczka dla 12 miesięcy. Zmień liczbę miesięcy suwakiem albo kliknij inny miesiąc startu.
height: 440
params: { cykl: miesiace, start: 2, dni: 20, etap: 2 }
controls:
  - { id: dni, label: Liczba miesięcy, type: slider, min: 0, max: 40, step: 1, value: 20 }
steps:
  - title: Start w marcu
    text: 'Pola zapisała się na kółko szachowe w **marcu**. Jaki miesiąc będzie za **20 miesięcy**?'
    focus: start
    state: { start: 2, dni: 20, etap: 0 }
  - title: Pełny rok
    text: '$20 = 1 \cdot 12 + 8$. Po 12 miesiącach (pełnym roku) znów jest marzec.'
    focus: tygodnie
    state: { start: 2, dni: 20, etap: 1 }
  - title: Reszta 8
    text: 'Zostaje 8 miesięcy: kwiecień, maj, …, **listopad**.'
    state: { start: 2, dni: 20, etap: 2 }
parts:
  - id: tarcza
    name: Koło roku
    text: Dwanaście miesięcy ułożonych w koło. Po grudniu znów jest styczeń.
  - id: tygodnie
    name: Pełne lata
    text: Każde pełne okrążenie to 12 miesięcy. Po nim wracamy do miesiąca startu.
  - id: reszta
    name: Skoki reszty
    text: Reszta z dzielenia przez 12 mówi, o ile miesięcy trzeba się jeszcze przesunąć.
```

Dzielimy 20 przez 12:

$$
20 : 12 = 1\text{ r. }8
$$

Po 12 miesiącach znów jest marzec. Przesuwamy się jeszcze o 8 miesięcy: kwiecień (1), maj (2), czerwiec (3), lipiec (4), sierpień (5), wrzesień (6), październik (7), **listopad** (8).

A co, jeśli pytamy o dzień, który **już był**? Na przykład dziś jest **wtorek**. Jaki dzień tygodnia był **16 dni temu**? Dzielimy: $16 : 7 = 2\text{ r. }2$. Dwa pełne tygodnie temu też był wtorek. Cofamy się o 2 dni: poniedziałek (1), **niedziela** (2).

```callout
kind: wskazowka
title: Szybka reszta z dzielenia przez 10
text: 'A jaka jest reszta z dzielenia liczby przez 10? To po prostu jej **cyfra jedności**! Na przykład $347 : 10 = 34\text{ r. }7$, bo 340 dzieli się na 10 bez reszty i zostaje 7.'
```

## Poćwicz w praktyce

```match
title: Dziś jest poniedziałek. Połącz przesunięcie z dniem tygodnia
pairs:
  - { left: 'za 7 dni (reszta 0)', right: 'poniedziałek' }
  - { left: 'za 10 dni (reszta 3)', right: 'czwartek' }
  - { left: 'za 15 dni (reszta 1)', right: 'wtorek' }
  - { left: 'za 26 dni (reszta 5)', right: 'sobota' }
  - { left: 'za 30 dni (reszta 2)', right: 'środa' }
```

```reveal
title: Zadanie 1 – książka z biblioteki
prompt: 'Kacper wypożyczył książkę w piątek. Musi ją oddać za 100 dni. W jaki dzień tygodnia wypada termin zwrotu?'
hint: 'Podziel 100 przez 7 i sprawdź resztę. Ile wynosi $14 \cdot 7$?'
answer: 'Dzielimy 100 przez 7: $100 : 7 = 14\text{ r. }2$, bo $14 \cdot 7 = 98$ i $100 - 98 = 2$. Po 14 pełnych tygodniach znów jest piątek. Dodajemy 2 dni: sobota (1), **niedziela** (2). Termin zwrotu wypada w niedzielę (biblioteka może być zamknięta, więc lepiej oddać wcześniej!).'
```

```reveal
title: Zadanie 2 – koraliki w rytmie
prompt: 'Maja nawleka koraliki w stałej kolejności: czerwony, niebieski, żółty, zielony – i od początku (czyli w cyklu po 4 kolory). Jaki kolor będzie miał 35. koralik?'
hint: 'Podziel 35 przez 4. Reszta 1 oznacza pierwszy kolor w cyklu, reszta 2 – drugi, reszta 3 – trzeci, a reszta 0 – ostatni (czwarty).'
answer: 'Dzielimy 35 przez 4: $35 : 4 = 8\text{ r. }3$ (bo $8 \cdot 4 = 32$). Powstanie 8 pełnych czwórek i jeszcze 3 koraliki: 1. czerwony, 2. niebieski, 3. **żółty**. 35. koralik będzie żółty.'
```

```reveal
title: Zadanie 3 – zagadka z parzystością
prompt: 'Czy suma pięciu liczb nieparzystych może być liczbą parzystą? Sprawdź na przykładzie i wyjaśnij, dlaczego tak się dzieje.'
hint: 'Pomyśl o parach: każda liczba nieparzysta ma jedną samotną jedność. Ile samotnych jedności masz przy pięciu takich liczbach?'
answer: 'Nie, suma pięciu liczb nieparzystych jest zawsze **nieparzysta**. Każda z pięciu liczb zostawia po jednej samotnej jedności. Z czterech samotnych jedności powstaną 2 pary, ale **piąta jedność** zawsze zostanie bez pary. Przykład: $1 + 3 + 5 + 7 + 9 = 25$ (liczba nieparzysta).'
```

## Sprawdź się

```quiz
title: Reszty, parzystość i kalendarz
questions:
  - question: 'Dziś jest czwartek. Jaki dzień tygodnia będzie za 23 dni?'
    options:
      - text: 'sobota'
        correct: true
      - text: 'piątek'
        feedback: 'Sprawdź resztę z dzielenia $23 : 7$. Ponieważ $3 \cdot 7 = 21$, reszta wynosi 2.'
      - text: 'niedziela'
        feedback: 'Od czwartku przesuwamy się o 2 dni, nie o 3.'
      - text: 'wtorek'
    explanation: '$23 : 7 = 3\text{ r. }2$. Czwartek + 2 dni = sobota.'
  - question: 'Która z poniższych liczb jest nieparzysta (daje resztę 1 przy dzieleniu przez 2)?'
    options:
      - text: '73'
        correct: true
      - text: '48'
        feedback: 'Ostatnia cyfra to 8 – liczba jest parzysta.'
      - text: '100'
        feedback: 'Ostatnia cyfra to 0 – $100 : 2 = 50\text{ r. }0$.'
      - text: '204'
        feedback: 'Ostatnia cyfra to 4 – liczba jest parzysta.'
  - question: 'Jakie wszystkie reszty mogą pojawić się przy dzieleniu liczby naturalnej przez 7?'
    options:
      - text: '0, 1, 2, 3, 4, 5, 6'
        correct: true
      - text: '1, 2, 3, 4, 5, 6, 7'
        feedback: 'Reszta nigdy nie jest równa dzielnikowi (7 daje kolejną pełną siódemkę i resztę 0).'
      - text: '0, 1, 2, 3, 4, 5, 6, 7'
        feedback: 'Reszta musi być mniejsza od dzielnika.'
      - text: 'tylko 1, 2, 3, 4, 5, 6'
        feedback: 'Gdy liczba dzieli się bez reszty, mówimy, że reszta wynosi 0.'
  - question: 'Bez wykonywania dodawania określ, jaką liczbą jest suma $137 + 249$.'
    options:
      - text: 'parzystą'
        correct: true
      - text: 'nieparzystą'
        feedback: 'Obie liczby są nieparzyste. Dwie reszty po 1 łączą się w parę!'
    explanation: 'Nieparzysta + nieparzysta = parzysta ($137 + 249 = 386$).'
  - question: 'Dziś jest wtorek. Zaznacz wszystkie terminy, które także wypadną we wtorek.'
    multiple: true
    options:
      - text: 'za 7 dni'
        correct: true
      - text: 'za 21 dni'
        correct: true
      - text: 'za 15 dni'
        feedback: '$15 : 7 = 2\text{ r. }1$, czyli będzie środa.'
      - text: 'za 35 dni'
        correct: true
    explanation: 'Ten sam dzień tygodnia wypada wtedy, gdy liczba dni dzieli się przez 7 bez reszty: 7, 21 i 35.'
```

## Podsumowanie

- **Liczby parzyste** dają resztę 0 przy dzieleniu przez 2 (kończą się cyfrą 0, 2, 4, 6 lub 8), a **nieparzyste** dają resztę 1 (kończą się cyfrą 1, 3, 5, 7 lub 9).
- Suma dwóch liczb nieparzystych jest zawsze **parzysta**, bo dwie reszty po 1 łączą się w nową parę.
- Reszta z dzielenia jest zawsze **mniejsza od dzielnika**.
- Aby wyznaczyć dzień tygodnia za $n$ dni, dzielimy $n$ przez **7** i przesuwamy się o tyle dni, ile wynosi **reszta** (w przód lub w tył).
- Ten sam pomysł działa dla miesięcy (dzielenie przez **12**) oraz powtarzających się wzorów i rytmów.
