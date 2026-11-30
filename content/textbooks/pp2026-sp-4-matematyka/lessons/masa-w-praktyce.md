---
title: 'Masa w praktyce: zakupy i przepisy'
requirements: ["kl4-6.2.7", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - obliczysz koszt zakupu części kilograma (np. 50 dag, 25 dag, 20 dag), znając cenę za 1 kg,
  - porównasz opłacalność opakowań o różnych masach i cenach,
  - przeliczysz ilości składników w przepisie kuchennym oraz sprawdzisz wagę torby z zakupami.
keywords: [zakupy, cena za kilogram, opłacalność, przepisy kulinarne, masa netto, budżet]
---

## Szarlotka dla babci i zakupy za 40 zł

Staś z tatą pieką na urodziny babci domową szarlotkę. Zajrzeli do książki kucharskiej, sprawdzili spiżarnię i wyruszyli do osiedlowego sklepiku z banknotem **40 zł** w kieszeni.

W sklepie na każdej półce kryje się mała matematyczna łamigłówka:
- ser i jabłka mają cenę za **1 kg**, ale kupujemy ich inną ilość,
- płatki migdałowe stoją w dwóch różnych paczkach – mniejszej i większej,
- a papierowa torba wytrzyma maksymalnie **5 kg** zakupów.

Zobacz, jak umiejętność przeliczania jednostek masy pomaga kupować mądrze i nie przepłacać!

## Cena za 1 kg, a kupujemy 25 dag – jak to policzyć?

Na stoisku ze świeżym serem widnieje cenówka: **Ser żółty – 36 zł za 1 kg**. Staś prosi o **25 dag** sera, a tata dorzuca jeszcze **50 dag** białego twarogu po **20 zł za 1 kg**. Ile zapłacą?

```scene
model: matematyka/waga-sklepowa
title: Waga z ceną za kilogram
caption: Wybierz towar i przesuń suwak masy. Patrz na dwa paski – ile części kilograma kupujesz, tyle części ceny płacisz.
height: 460
params: { tryb: porcja }
controls:
  - id: towar
    label: Towar
    type: choice
    options: [{ value: ser, label: ser }, { value: twarog, label: twaróg }, { value: orzechy, label: orzechy }]
  - { id: masa, label: Masa, type: slider, min: 5, max: 100, step: 5, value: 100, unit: dag }
steps:
  - title: Cały kilogram
    text: 'Na wadze leży **1 kg** twarogu, czyli $100\text{ dag}$. Za cały kilogram płacimy dokładnie tyle, ile mówi cenówka: **20 zł**.'
    state: { towar: twarog, masa: 100 }
  - title: Pół kilograma
    text: '$50\text{ dag}$ to połowa paska masy – $\frac{1}{2}\text{ kg}$. Pasek ceny dzieli się tak samo: płacimy połowę ceny, $20\text{ zł} : 2 = \mathbf{10\text{ zł}}$.'
    state: { towar: twarog, masa: 50 }
  - title: Ćwierć kilograma
    text: 'Teraz ser żółty za $36\text{ zł}$ za kilogram. $25\text{ dag}$ to **jedna z 4 równych części** kilograma, więc płacimy jedną z 4 części ceny: $36\text{ zł} : 4 = \mathbf{9\text{ zł}}$.'
    state: { towar: ser, masa: 25 }
  - title: Dziesiąta część
    text: 'Orzechy po $45\text{ zł}$ za kilogram. Kilogram to **10 porcji po 10 dag**. Jedna porcja kosztuje $45\text{ zł} : 10 = \mathbf{4{,}50\text{ zł}}$.'
    state: { towar: orzechy, masa: 10 }
  - title: Trzy porcje po 10 dag
    text: '$30\text{ dag}$ to 3 takie części – płacimy 3 razy więcej: $3 \cdot 4{,}50\text{ zł} = \mathbf{13{,}50\text{ zł}}$.'
    state: { towar: orzechy, masa: 30 }
  - title: Twoja kolej
    text: 'Ustaw ser i $75\text{ dag}$. Na ile części dzieli się kilogram i ile z nich kupujesz? Policz w myślach, a potem sprawdź na wyświetlaczu.'
    state: { towar: ser, masa: 75 }
parts:
  - id: towar
    name: Towar na wadze
    text: Na przodzie wagi widać nazwę towaru i jego **cenę za 1 kg** – od niej zaczynamy każdy rachunek.
  - id: wyswietlacz
    name: Wyświetlacz wagi
    text: 'Masa w dekagramach i jako część kilograma (np. $25\text{ dag} = \frac{1}{4}\text{ kg}$), cena za kilogram i kwota **do zapłaty**.'
  - id: pasek-masy
    name: Pasek masy
    text: Cały pasek to **1 kg = 100 dag**, podzielony na równe części. Zamalowane części to masa na wadze.
  - id: pasek-ceny
    name: Pasek ceny
    text: Cały pasek to cena za 1 kg, podzielona na **tyle samo** części co pasek masy. Ile części masy kupujesz, tyle części ceny płacisz.
  - id: rachunek
    name: Rachunek
    text: Najpierw cena jednej części (cena za kilogram podzielona przez liczbę części), potem razy liczbę kupionych części.
```

```steps
title: Jak obliczyć cenę porcji z ceny za kilogram?
steps:
  - icon: 🧀
    title: Połówka kilograma (50 dag)
    text: '$50\text{ dag}$ to dokładnie **pół kilograma** ($\frac{1}{2}\text{ kg}$). Dzielimy cenę za kilogram na 2. Twaróg kosztuje $20\text{ zł}$ za $1\text{ kg}$, więc za $50\text{ dag}$ zapłacimy $20\text{ zł} : 2 = \mathbf{10\text{ zł}}$.'
  - icon: 🔪
    title: Ćwiartka kilograma (25 dag)
    text: '$25\text{ dag}$ to dokładnie **ćwierć kilograma** ($\frac{1}{4}\text{ kg}$). Dzielimy cenę za kilogram na 4! Ser żółty kosztuje $36\text{ zł}$ za $1\text{ kg}$, więc za $25\text{ dag}$ zapłacimy $36\text{ zł} : 4 = \mathbf{9\text{ zł}}$.'
  - icon: 🔟
    title: Dziesiąta część kilograma (10 dag = 100 g)
    text: 'W kilogramie mieści się **10 porcji po 10 dag**. Jeśli orzechy kosztują $45\text{ zł}$ za $1\text{ kg}$ ($4500\text{ gr}$), to $10\text{ dag}$ kosztuje $4500\text{ gr} : 10 = 450\text{ gr}$, czyli **4 zł 50 gr**.'
  - icon: ✖️
    title: A na przykład 30 dag?
    text: 'Gdy znasz już cenę za $10\text{ dag}$, łatwo policzysz $30\text{ dag}$ – to po prostu **3 razy więcej**! $3 \cdot 4\text{ zł } 50\text{ gr} = \mathbf{13\text{ zł } 50\text{ gr}}$.'
done: Umiem policzyć każdą porcję!
```

## Która paczka opłaca się bardziej?

Przed półką z kakao Staś zawahał się:
- **Paczka mała:** `100 g` za **6 zł**.
- **Paczka rodzinna:** `200 g` za **10 zł**.

Która paczka jest korzystniejsza? Nie wystarczy spojrzeć na cenę (`6 zł < 10 zł`), bo paczki mają różną masę! **Porównujemy ceny za taką samą masę.**

```scene
model: matematyka/waga-sklepowa
title: Która paczka kakao opłaca się bardziej?
caption: Wybierz wspólną masę. Na pasku układamy tyle paczek, ile się zmieści, i dodajemy ich ceny.
height: 440
params: { tryb: paczki }
controls:
  - id: wspolna
    label: Porównaj za
    type: choice
    options: [{ value: polka, label: na półce }, { value: '100', label: 100 g }, { value: '200', label: 200 g }, { value: '1000', label: 1 kg }]
steps:
  - title: Na półce
    text: 'Mała paczka kosztuje **6 zł**, rodzinna **10 zł**. Mała jest tańsza? Spójrz na paski: w rodzinnej jest **2 razy więcej** kakao.'
    state: { wspolna: polka }
  - title: Ta sama masa – 200 g
    text: 'Dwie małe paczki to też $200\text{ g}$. Kosztują $2 \cdot 6\text{ zł} = 12\text{ zł}$, a rodzinna tylko **10 zł**. Rodzinna jest tańsza o **2 zł**.'
    state: { wspolna: '200' }
  - title: Za każde 100 g
    text: 'Połowa paczki rodzinnej to $100\text{ g}$ za $10\text{ zł} : 2 = 5\text{ zł}$. W małej paczce te same $100\text{ g}$ kosztują $6\text{ zł}$.'
    state: { wspolna: '100' }
  - title: Cena za 1 kg
    text: 'W kilogramie mieści się 10 małych paczek ($10 \cdot 6\text{ zł} = 60\text{ zł}$) albo 5 rodzinnych ($5 \cdot 10\text{ zł} = 50\text{ zł}$). Taką **cenę za 1 kg** sklep drukuje małymi cyframi na cenówce.'
    state: { wspolna: '1000' }
parts:
  - id: wspolna-masa
    name: Wspólna masa
    text: Podziałka pokazuje masę, dla której porównujemy ceny. Porównywać wolno tylko ceny za **tę samą masę**.
  - id: paczka-mala
    name: Paczka mała
    text: '$100\text{ g}$ za $6\text{ zł}$. Każdy prostokąt to jedna paczka z jej ceną.'
  - id: paczka-rodzinna
    name: Paczka rodzinna
    text: '$200\text{ g}$ za $10\text{ zł}$. Przy $100\text{ g}$ mieści się tylko połowa paczki – i połowa ceny.'
  - id: werdykt
    name: Wynik porównania
    text: Która paczka daje tę samą masę taniej i o ile złotych.
```

W paczce rodzinnej jest `200 g`, czyli dokładnie **2 razy więcej** kakao niż w małej paczce. Gdybyśmy kupili dwie małe paczki (`200 g`), zapłacilibyśmy $2 \cdot 6\text{ zł} = \mathbf{12\text{ zł}}$. Paczka rodzinna kosztuje tylko **10 zł**, więc oszczędzamy **2 zł** (płacimy `5 zł` za każde `100 g` zamiast `6 zł`)!

```callout
kind: wskazowka
title: Zasada mądrego kupującego
text: 'Gdy porównujesz dwa opakowania tego samego produktu, **sprowadź je do wspólnej masy** – na przykład policz, ile kosztowałoby $100\text{ g}$, $200\text{ g}$ albo $1\text{ kg}$ każdego z nich. W sklepach często znajdziesz też małym drukiem na cenówce gotową „cenę za 1 kg”!'
```

```callout
kind: ciekawostka
title: Co znaczy „masa netto” na słoiku?
text: 'Na etykietach produktów spożywczych zobaczysz napis **masa netto** (np. „masa netto: 320 g”). To masa samego jedzenia **bez opakowania**. Masa samego słoika to **tara**, a masa wszystkiego razem – **brutto**. Płacisz za jedzenie w środku, więc patrz na masę netto!'
```

## W kuchni – sprawdzamy przepis i spiżarnię

Przepis na jedną blachę szarlotki wygląda tak:

| Składnik | Potrzeba na 1 blachę | Ile mamy w domu? | Czy trzeba dokupić? |
|---|---|---|---|
| Mąka pszenna | 40 dag | 1 kg | Nie – wystarczy i jeszcze zostanie! |
| Masło | 250 g | 1 kostka (200 g) | Tak – brakuje 50 g (kupimy 1 kostkę 200 g). |
| Cukier | 15 dag | 500 g | Nie – mamy aż 50 dag. |
| Jabłka | 1 kg 20 dag | 0 g | Tak – kupimy 1 kg 50 dag (na zapas po obraniu). |

```scene
model: matematyka/waga-sklepowa
title: Przepis i spiżarnia
caption: Paski pokazują, ile czego potrzeba i ile mamy. Wybierz wspólną jednostkę, żeby porównać liczby.
height: 460
params: { tryb: spizarnia }
controls:
  - id: jednostka
    label: Jednostka
    type: choice
    options: [{ value: przepis, label: jak w przepisie }, { value: g, label: g }, { value: dag, label: dag }, { value: kg, label: kg i dag }]
  - id: blachy
    label: Blachy
    type: choice
    options: [{ value: 1, label: '1' }, { value: 2, label: '2' }]
steps:
  - title: Różne jednostki
    text: 'Mąki potrzeba $40\text{ dag}$, a w torebce jest $1\text{ kg}$. Liczby 40 i 1 nic nie mówią, bo jednostki są różne! Tylko przy maśle obie liczby są w gramach: **brakuje 50 g**.'
    state: { jednostka: przepis, blachy: 1 }
  - title: Wszystko w dekagramach
    text: '$1\text{ kg} = 100\text{ dag}$, $500\text{ g} = 50\text{ dag}$, $250\text{ g} = 25\text{ dag}$. Teraz widać: mąki zostanie **60 dag**, cukru **35 dag**, a masła brakuje **5 dag**.'
    state: { jednostka: dag, blachy: 1 }
  - title: Wszystko w gramach
    text: 'Ta sama spiżarnia w gramach: mąki zostanie $600\text{ g}$, masła brakuje $50\text{ g}$. Paski się nie zmieniły – zmienił się tylko zapis liczb.'
    state: { jednostka: g, blachy: 1 }
  - title: Jabłek nie ma wcale
    text: 'Jabłek potrzeba $1\text{ kg } 20\text{ dag}$, a w domu jest $0\text{ g}$ – trzeba kupić co najmniej tyle. Tata kupi trochę więcej, na zapas po obraniu.'
    state: { jednostka: kg, blachy: 1 }
  - title: Dwie blachy
    text: 'Każdy składnik razy 2: mąki $80\text{ dag}$ (z torebki $1\text{ kg}$ zostanie $20\text{ dag}$), masła $500\text{ g}$, cukru $30\text{ dag}$, jabłek $2\text{ kg } 40\text{ dag}$.'
    state: { jednostka: dag, blachy: 2 }
parts:
  - id: jednostka
    name: Wspólna jednostka
    text: Zanim porównasz dwie masy, zapisz je w **tej samej jednostce**. „Jak w przepisie” pokazuje oryginalne zapisy.
  - id: mamy
    name: Mamy w domu
    text: Wypełniony pasek – ile składnika jest w spiżarni.
  - id: potrzeba
    name: Potrzeba do przepisu
    text: Przerywana ramka – ile składnika wymaga przepis (razy liczba blach).
  - id: roznica
    name: Zostanie czy brakuje
    text: 'Gdy mamy więcej, niż potrzeba – **zostanie** reszta. Gdy mniej – **brakuje** i trzeba dokupić (różowy kawałek paska).'
```

Zobacz, ile mąki zostanie w torebce po upieczeniu szarlotki:
$1\text{ kg} = 100\text{ dag}$, więc $100\text{ dag} - 40\text{ dag} = \mathbf{60\text{ dag}}$ (czyli $600\text{ g}$).

A co, gdyby Staś z tatą chcieli upiec od razu **dwie** blachy szarlotki? Każdy składnik trzeba pomnożyć przez 2:
- mąka: $2 \cdot 40\text{ dag} = 80\text{ dag}$ (nadal wystarczy z torebki `1 kg`!),
- masło: $2 \cdot 250\text{ g} = 500\text{ g}$ (czyli pół kilograma!),
- cukier: $2 \cdot 15\text{ dag} = 30\text{ dag}$,
- jabłka: $2 \cdot 1\text{ kg } 20\text{ dag} = 2\text{ kg } 40\text{ dag}$.

```callout
kind: uwaga
title: Wspólna jednostka w przepisach
text: 'W jednym przepisie często spotkasz obok siebie gramy i dekagramy (np. 40 dag mąki i 250 g masła). Zanim cokolwiek dodasz albo porównasz ze spiżarnią, zamień oba zapisy na **tę samą jednostkę**!'
```

## Twoja kolej

```match
title: 'Orzechy włoskie kosztują 40 zł za 1 kg – połącz masę z ceną'
pairs:
  - { left: '50 dag (1/2 kg)', right: '20 zł' }
  - { left: '25 dag (1/4 kg)', right: '10 zł' }
  - { left: '10 dag (100 g)', right: '4 zł' }
  - { left: '75 dag (3/4 kg)', right: '30 zł' }
  - { left: '20 dag (200 g)', right: '8 zł' }
```

```reveal
title: Zadanie 1 – które płatki wybrać?
prompt: 'Płatki owsiane marki A kosztują 4 zł za paczkę 500 g. Płatki marki B kosztują 7 zł za paczkę 1 kg. Które płatki są tańsze w przeliczeniu na 1 kg i o ile złotych?'
hint: Ile paczek po 500 g trzeba kupić, żeby dostać 1 kg?
steps:
  - label: 'Krok 1 – Ile paczek marki A tworzy $1\text{ kg}$?'
    text: 'Jeden kilogram to $1000\text{ g}$, a jedna paczka marki A waży $500\text{ g}$.'
    eq: '1000\text{ g} : 500\text{ g} = 2'
    op: 'Mnożymy cenę jednej paczki ($4\text{ zł}$) przez $2$'
    why: 'Aby porównać obie marki uczciwie, musimy obliczyć cenę za taką samą masę ($1\text{ kg}$).'
  - label: 'Krok 2 – Cena $1\text{ kg}$ płatków marki A'
    eq: '2 \cdot 4\text{ zł} = 8\text{ zł}'
    op: 'Porównujemy z ceną $1\text{ kg}$ płatków marki B ($7\text{ zł}$)'
    why: 'Odejmujemy niższą cenę od wyższej, aby znaleźć różnicę na kilogramie.'
  - label: 'Krok 3 – Różnica cen za kilogram'
    eq: '8\text{ zł} - 7\text{ zł} = 1\text{ zł}'
result: '**Marka B jest tańsza o $1\text{ zł}$ na każdym kilogramie** ($7\text{ zł}$ zamiast $8\text{ zł}$).'
```

```reveal
title: Zadanie 2 – czy wytrzyma papierowa torba?
prompt: 'Tata i Staś włożyli do papierowej torby: 2 kg ziemniaków, 1 kg 50 dag jabłek, 60 dag marchwi, 200 g masła i 50 dag makaronu. Torba ma napis „udźwig do 5 kg”. Czy zakupy bezpiecznie się w niej zmieszczą?'
hint: Zamień wszystkie masy na dekagramy (albo gramy) i dodaj je do siebie.
steps:
  - label: 'Krok 1 – Zamiana wszystkich mas na dekagramy'
    text: 'Ziemniaki: $200\text{ dag}$, jabłka: $150\text{ dag}$, marchew: $60\text{ dag}$, masło: $20\text{ dag}$, makaron: $50\text{ dag}$.'
    eq: '200\text{ dag} + 150\text{ dag} + 60\text{ dag} + 20\text{ dag} + 50\text{ dag}'
    op: 'Dodajemy wszystkie składniki w tej samej jednostce'
    why: 'Dopiero gdy wszystkie masy są zapisane w dekagramach, możemy je bezpiecznie zsumować.'
  - label: 'Krok 2 – Łączna masa zakupów'
    eq: '480\text{ dag}'
    note: 'To dokładnie $4\text{ kg } 80\text{ dag}$.'
    op: 'Porównujemy z udźwigiem torby ($5\text{ kg} = 500\text{ dag}$)'
    why: 'Sprawdzamy, czy łączna masa jest mniejsza niż $500\text{ dag}$.'
  - label: 'Krok 3 – Porównanie z udźwigiem torby'
    eq: '480\text{ dag} < 500\text{ dag}'
result: 'Torba **wytrzyma** – zakupy ważą **$4\text{ kg } 80\text{ dag}$**, więc zostało jeszcze **$20\text{ dag}$** zapasu.'
```

```reveal
title: Zadanie 3 – sprawdzamy paragon z warzywniaka
prompt: 'Pola kupiła: 2 kg pomidorów po 8 zł za kg, 50 dag ogórków po 10 zł za kg oraz 25 dag malin po 24 zł za kg. Podała kasjerce banknot 50 zł. Ile reszty powinna otrzymać?'
hint: Policz koszt każdego produktu osobno, dodaj wszystkie kwoty i odejmij od 50 zł.
steps:
  - label: 'Krok 1 – Koszt pomidorów ($2\text{ kg}$ po $8\text{ zł}$)'
    eq: '2 \cdot 8\text{ zł} = 16\text{ zł}'
    op: 'Obliczamy koszt ogórków ($50\text{ dag} = \frac{1}{2}\text{ kg}$)'
    why: 'Za pół kilograma płacimy dokładnie połowę ceny za kilogram.'
  - label: 'Krok 2 – Koszt ogórków'
    eq: '10\text{ zł} : 2 = 5\text{ zł}'
    op: 'Obliczamy koszt malin ($25\text{ dag} = \frac{1}{4}\text{ kg}$)'
    why: 'Za ćwierć kilograma płacimy jedną czwartą ceny za kilogram.'
  - label: 'Krok 3 – Koszt malin'
    eq: '24\text{ zł} : 4 = 6\text{ zł}'
    op: 'Dodajemy ceny wszystkich trzech produktów'
    why: 'Poznamy w ten sposób łączną kwotę do zapłaty przy kasie.'
  - label: 'Krok 4 – Razem do zapłaty'
    eq: '16\text{ zł} + 5\text{ zł} + 6\text{ zł} = 27\text{ zł}'
    op: 'Odejmujemy kwotę rachunku od banknotu $50\text{ zł}$'
    why: 'Różnica to reszta, którą powinna wydać kasjerka.'
  - label: 'Krok 5 – Obliczenie reszty'
    eq: '50\text{ zł} - 27\text{ zł} = 23\text{ zł}'
result: 'Pola powinna otrzymać **$23\text{ zł}$** reszty.'
```

## Sprawdź się

```quiz
title: Zakupy i przepisy na wagę
questions:
  - question: Kilogram truskawek kosztuje 16 zł. Ile zapłacisz za 25 dag truskawek?
    options:
      - text: '4 zł'
        correct: true
      - text: '8 zł'
        feedback: 8 zł to cena za 50 dag (pół kilograma), a pytamy o 25 dag (ćwierć kilograma).
      - text: '2 zł'
      - text: '12 zł'
    explanation: '$25\text{ dag}$ to $\frac{1}{4}\text{ kg}$, więc $16\text{ zł} : 4 = 4\text{ zł}$.'
  - question: Na 1 blachę ciasta potrzeba 35 dag mąki. Ile mąki zostanie z kilogramowej paczki po upieczeniu 2 blach?
    options:
      - text: '30 dag (300 g)'
        correct: true
      - text: '65 dag'
        feedback: Tyle zostanie po upieczeniu jednej blachy, a pieczemy dwie.
      - text: '70 dag'
        feedback: 70 dag zużyjemy – pytanie brzmi, ile zostanie w torebce!
      - text: '3 dag'
    explanation: |
      Najpierw obliczamy, ile mąki potrzeba na $2$ blachy:

      $$
      2 \cdot 35\text{ dag} = 70\text{ dag}
      $$

      Następnie odejmujemy tę ilość od $1\text{ kg}$, czyli $100\text{ dag}$:

      $$
      100\text{ dag} - 70\text{ dag} = 30\text{ dag}
      $$
  - question: Paczka rodzynek 200 g kosztuje 5 zł, a paczka 500 g kosztuje 14 zł. Który zakup jest bardziej opłacalny?
    options:
      - text: 'Paczka 200 g (za 1 kg wyjdzie 25 zł, a z dużej paczki 28 zł).'
        correct: true
      - text: 'Paczka 500 g, bo większe opakowania są zawsze tańsze.'
        feedback: 'Uwaga – nie zawsze! Sprawdź cenę za 1 kg obu paczek: 5 · 5 zł = 25 zł oraz 2 · 14 zł = 28 zł.'
      - text: 'Oba opakowania kosztują tyle samo za kilogram.'
    explanation: |
      Porównujemy koszt za $1\text{ kg}$ ($1000\text{ g}$). W kilogramie mieści się $5$ paczek po $200\text{ g}$:

      $$
      5 \cdot 5\text{ zł} = 25\text{ zł}
      $$

      Albo $2$ paczki po $500\text{ g}$:

      $$
      2 \cdot 14\text{ zł} = 28\text{ zł}
      $$

      Mniejsze opakowanie wychodzi taniej o $3\text{ zł}$ na kilogramie!
  - question: 'Słoik miodu waży łącznie 650 g. Na etykiecie widnieje napis „Masa netto: 400 g”. Ile waży sam pusty słoik z pokrywką?'
    options:
      - text: '250 g'
        correct: true
      - text: '400 g'
        feedback: 400 g to masa samego miodu w środku.
      - text: '1050 g'
      - text: '200 g'
  - question: Kilogram winogron kosztuje 12 zł. Ile kosztuje 1 kg 50 dag winogron?
    options:
      - text: '18 zł'
        correct: true
      - text: '15 zł'
        feedback: 50 dag to pół kilograma, czyli połowa z 12 zł (6 zł), a nie 3 zł.
      - text: '24 zł'
        feedback: 24 zł to cena za całe 2 kg.
      - text: '6 zł'
```

## Podsumowanie

- Z ceny za `1 kg` błyskawicznie obliczysz koszt mniejszych porcji: **50 dag** to cena podzielona przez 2, **25 dag** – przez 4, a **10 dag** – przez 10.
- Aby porównać opłacalność dwóch opakowań o różnej masie, oblicz cenę za **tę samą masę** (np. za `100 g` lub `1 kg`). Większe opakowanie nie zawsze jest tańsze!
- **Masa netto** oznacza masę samego produktu bez opakowania.
- Przed dodawaniem lub odejmowaniem składników z przepisu i spiżarni zamień wszystkie masy na wspólną jednostkę.
