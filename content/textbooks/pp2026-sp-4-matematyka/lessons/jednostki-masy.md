---
title: Gramy, dekagramy, kilogramy, tony
requirements: ["kl4-6.2.7"]
minutes: 45
status: szkic
goals:
  - poznasz jednostki masy (gram, dekagram, kilogram, tona) i zrozumiesz ich przedrostki,
  - oszacujesz masy przedmiotów z codziennego życia,
  - przeliczysz jednostki masy z większych na mniejsze i odwrotnie.
keywords: [masa, gram, dekagram, kilogram, tona, przedrostki, przeliczanie masy]
---

## Co łączy spinacz, ser, plecak i most?

W sobotę Lena poszła z mamą na zakupy, a potem na spacer nad rzekę. W ciągu jednego przedpołudnia zobaczyła cztery różne oznaczenia masy:
- na tabliczce czekolady napis **100 g**,
- na karteczce przy serze żółtym **25 dag**,
- na wadze w domu szkolny plecak pokazał **4 kg**,
- a przed drewnianym mostem stał znak zakazu wjazdu dla samochodów cięższych niż **3 t**.

Wszystkie te zapisy mówią o **masie** – czyli potocznie o tym, jak ciężki jest dany przedmiot. Dlaczego mamy aż cztery jednostki? Dokładnie z tego samego powodu co przy długości: nikt nie podaje masy ciężarówki w gramach ani masy cukierka w tonach!

## Przedrostki wracają – znamy już tę sztuczkę!

Jeśli pamiętasz przedrostki z lekcji o długości, to jednostki masy opanujesz błyskawicznie.

```steps
title: Rodzina jednostek masy – od najlżejszej do najcięższej
steps:
  - icon: 📎
    title: Gram (g)
    text: 'Bardzo lekka jednostka. Zwykły metalowy spinacz biurowy ma masę około **1 g**, a mała moneta 1 gr waży niecałe **2 g**. W gramach podajemy składniki przypraw, słodyczy (czekolada ma zwykle **100 g**) i porcje na opakowaniach.'
  - icon: 🧀
    title: Dekagram (dag)
    text: 'Przedrostek **deka** pochodzi z greki i oznacza **10**. Dlatego **1 dekagram (1 dag) = 10 g**. Tyle waży na przykład duży orzech włoski albo płaska łyżka cukru. W polskich sklepach na wagę bardzo często prosimy o 20 czy 30 dag sera lub wędliny.'
  - icon: 🎒
    title: Kilogram (kg)
    text: 'Przedrostek **kilo** już znasz – oznacza **1000**. Zatem **1 kilogram (1 kg) = 1000 g**. Skoro w każdym dekagramie mieści się 10 gramów, to w kilogramie jest $1000 : 10 = \mathbf{100\text{ dag}}$! Masę 1 kg ma paczka cukru, torebka mąki albo litrowa butelka wody.'
  - icon: 🐘
    title: Tona (t)
    text: 'Dla naprawdę ciężkich obiektów używamy **tony**: **1 tona (1 t) = 1000 kg**. Niewielki samochód osobowy ma masę nieco ponad **1 t**, a dorosły słoń afrykański potrafi ważyć nawet **5–6 t**.'
done: Wszystko układa się w całość!
```

```callout
kind: definicja
title: Związki między jednostkami masy
text: '**1 dag = 10 g** · **1 kg = 100 dag = 1000 g** · **1 t = 1000 kg**. Przedrostek **deka** oznacza 10, a **kilo** oznacza 1000.'
```

```callout
kind: ciekawostka
title: Dlaczego w Polsce mówimy „dwadzieścia deko”?
text: 'Słowo „deko” to potoczny skrót od **dekagrama**. W wielu krajach (na przykład w Niemczech czy Francji) dekagramów prawie się nie używa – tam zamiast 25 dag sera na etykiecie widnieje od razu 250 g. U nas oba zapisy są na porządku dziennym, więc warto umieć przeliczać je w mgnieniu oka!'
```

## Ściągawka masy – tabela porównań

| Jednostka | Skrót | Przeliczenie | Przykład z życia |
|---|:---:|---|---|
| gram | **g** | podstawa małych mas | spinacz biurowy (ok. 1 g), kostka masła (200 g) |
| dekagram | **dag** | $1\text{ dag} = 10\text{ g}$ | garść rodzynek (ok. 3 dag), małe jabłko (ok. 15 dag) |
| kilogram | **kg** | $1\text{ kg} = 100\text{ dag} = 1000\text{ g}$ | paczka cukru (1 kg), plecak szkolny (4 kg) |
| tona | **t** | $1\text{ t} = 1000\text{ kg}$ | mały samochód (ok. 1 t), ciężarówka z węglem (10 t) |

## Przeliczanie masy – ta sama zasada co w długości

```scene
model: matematyka/tablica-jednostek
title: Tablica jednostek masy
caption: Kliknij nazwę jednostki nad kolumną, żeby przeczytać tę samą masę w innej jednostce. Strzałkami zmieniasz masę.
height: 450
params: { uklad: masa, zakres: t-g }
controls:
  - { id: miarka, label: Pasek, type: toggle, value: true }
steps:
  - title: Dekagram
    text: '**1 dag** stoi o jedną kolumnę na lewo od gramów: $1\text{ dag} = 10\text{ g}$.'
    state: { zakres: kg-g, wartosc: 1, w: dag, jednostka: g, para: "" }
  - title: Kilogram
    text: 'Od kolumny dag do kolumny kg są dwa skoki: $1\text{ kg} = 100\text{ dag}$. A w gramach – $1000\text{ g}$.'
    state: { zakres: kg-g, wartosc: 1, w: kg, jednostka: dag, para: "" }
  - title: Ser na wagę
    text: '**25 dag** sera czytane w gramach: przecinek idzie o kolumnę w prawo, dochodzi zero – **250 g**.'
    state: { zakres: kg-g, wartosc: 25, w: dag, jednostka: g, para: "" }
  - title: 2 kg 35 dag
    text: 'Dwójka w kolumnie kg, 35 w kolumnach dag. W dekagramach: **235 dag**, w kilogramach: $2{,}35\text{ kg}$.'
    state: { zakres: kg-g, wartosc: 235, w: dag, jednostka: dag, para: kg-dag }
  - title: Znowu pilnuj zera
    text: '$1\text{ kg }5\text{ dag}$: w kolumnie dziesiątek dekagramów stoi zero. To **105 dag**, nie 15 dag.'
    state: { zakres: kg-g, wartosc: 105, w: dag, jednostka: dag, para: kg-dag }
  - title: Tony
    text: '**4 t** czytane w kilogramach: trzy kolumny w prawo, trzy zera – $4000\text{ kg}$.'
    state: { zakres: t-kg, wartosc: 4, w: t, jednostka: kg, para: "" }
parts:
  - id: tablica
    name: Tablica jednostek masy
    text: 'Kolumny od ton do gramów. Między t a kg oraz między kg a dag są kolumny bez nazwy.'
  - id: przecinek
    name: Przecinek
    text: 'Stoi tuż za kolumną jednostki, w której czytamy masę.'
  - id: odczyt
    name: Odczyt
    text: 'Ta sama masa zapisana w różnych jednostkach.'
```

Pamiętasz zasadę banknotu i monet? Tutaj działa identycznie!
- **Z większej jednostki na mniejszą → mnożymy** (bo drobnych sztuk jest więcej):
  $$3\text{ kg} = 3 \cdot 100\text{ dag} = 300\text{ dag} = 3000\text{ g}$$
  $$25\text{ dag} = 25 \cdot 10\text{ g} = 250\text{ g}$$
  $$4\text{ t} = 4 \cdot 1000\text{ kg} = 4000\text{ kg}$$
- **Z mniejszej jednostki na większą → dzielimy** (bo większych paczek jest mniej):
  $$500\text{ g} = 500 : 10\text{ dag} = 50\text{ dag}$$
  $$6000\text{ kg} = 6000 : 1000\text{ t} = 6\text{ t}$$
- **Wyrażenia dwumianowane:**
  $$2\text{ kg } 35\text{ dag} = 200\text{ dag} + 35\text{ dag} = 235\text{ dag}$$
  $$1\text{ kg } 450\text{ g} = 1000\text{ g} + 450\text{ g} = 1450\text{ g}$$

```callout
kind: uwaga
title: Znowu pilnuj zera!
text: 'Ile dekagramów to **1 kg 5 dag**? Ponieważ $1\text{ kg} = 100\text{ dag}$, dostajemy $100\text{ dag} + 5\text{ dag} = \mathbf{105\text{ dag}}$ (nie 15 dag!). A ile gramów to **2 kg 40 g**? $2000\text{ g} + 40\text{ g} = \mathbf{2040\text{ g}}$ (nie 240 g!).'
```

## Połówki i ćwiartki w masie

W kuchni i na zakupach co krok słyszysz „pół kilo” albo „ćwierć kilo”. Zobacz, jak prosto to przeliczyć:
- **pół kilograma** ($\frac{1}{2}\text{ kg}$) $= 1000\text{ g} : 2 = \mathbf{500\text{ g}} = \mathbf{50\text{ dag}}$
- **ćwierć kilograma** ($\frac{1}{4}\text{ kg}$) $= 1000\text{ g} : 4 = \mathbf{250\text{ g}} = \mathbf{25\text{ dag}}$
- **trzy czwarte kilograma** ($\frac{3}{4}\text{ kg}$) $= 3 \cdot 250\text{ g} = \mathbf{750\text{ g}} = \mathbf{75\text{ dag}}$
- **pół tony** ($\frac{1}{2}\text{ t}$) $= 1000\text{ kg} : 2 = \mathbf{500\text{ kg}}$

## Twoja kolej

```match
title: Połącz równe masy
pairs:
  - { left: '25 dag', right: '250 g' }
  - { left: '1 kg 5 dag', right: '105 dag' }
  - { left: '1/2 kg', right: '500 g' }
  - { left: '2 t 300 kg', right: '2300 kg' }
  - { left: '3/4 kg', right: '75 dag' }
```

```order
title: Od najlżejszego do najcięższego
task: Zamień masy w myślach na gramy i ułóż od najmniejszej do największej.
items:
  - '80 g'
  - '15 dag'
  - 'ćwierć kilograma'
  - '500 g'
  - '1 kg 20 dag'
```

```reveal
title: Zadanie 1 – ciężki plecak
prompt: 'Plecak szkolny Leny z książkami waży 4 kg 20 dag. Sam pusty plecak waży 850 g. Ile gramów ważą spakowane do niego książki i przybory?'
hint: Zamień masę pełnego plecaka najpierw na gramy ($1\text{ kg} = 1000\text{ g}$, $1\text{ dag} = 10\text{ g}$).
answer: '$4\text{ kg } 20\text{ dag} = 4000\text{ g} + 200\text{ g} = 4200\text{ g}$. Odejmujemy masę pustego plecaka: $4200\text{ g} - 850\text{ g} = \mathbf{3350\text{ g}}$ (czyli **3 kg 35 dag**).'
```

```reveal
title: Zadanie 2 – waga szalkowa
prompt: 'Na lewej szalce wagi leży dynia o masie 2 kg 30 dag. Na prawej stoją odważniki: 1 kg, 50 dag, 50 dag i 10 dag. Jakiego jednego odważnika brakuje, żeby szalki były w równowadze?'
hint: Policz sumę odważników na prawej szalce w dekagramach i porównaj z masą dyni.
answer: 'Dynia ma masę $230\text{ dag}$. Na prawej szalce jest $100 + 50 + 50 + 10 = 210\text{ dag}$. Brakuje $230\text{ dag} - 210\text{ dag} = \mathbf{20\text{ dag}}$ (czyli odważnika **200 g**).'
```

```reveal
title: Zadanie 3 – ciężarówka na moście
prompt: 'Przed mostem stoi znak: „Zakaz wjazdu pojazdów cięższych niż 4 t”. Pusta furgonetka waży 2 t 400 kg i wiezie 15 skrzynek z jabłkami po 100 kg każda. Czy może bezpiecznie przejechać przez ten most?'
hint: Oblicz masę ładunku, dodaj masę furgonetki i porównaj z 4000 kg.
answer: 'Ładunek waży $15 \cdot 100\text{ kg} = 1500\text{ kg}$. Furgonetka z ładunkiem ma masę $2400\text{ kg} + 1500\text{ kg} = 3900\text{ kg}$. Ponieważ $4\text{ t} = 4000\text{ kg}$, a $3900\text{ kg} < 4000\text{ kg}$, furgonetka **może bezpiecznie przejechać** (ma jeszcze 100 kg zapasu).'
```

## Sprawdź się

```quiz
title: Jednostki masy
questions:
  - question: Ile gramów to 18 dag?
    options:
      - text: '180 g'
        correct: true
      - text: '1800 g'
        feedback: Przedrostek „deka” oznacza 10, nie 100.
      - text: '18 g'
      - text: '28 g'
        feedback: Mnożymy przez 10, a nie dodajemy 10.
    explanation: 'Ponieważ $1\text{ dag} = 10\text{ g}$, to $18\text{ dag} = 18 \cdot 10\text{ g} = 180\text{ g}$.'
  - question: Ile dekagramów mieści się w 3 kilogramach?
    options:
      - text: '300 dag'
        correct: true
      - text: '30 dag'
        feedback: 1 kg to aż 100 dag!
      - text: '3000 dag'
        feedback: 3000 to liczba gramów, a pytamy o dekagramy.
      - text: '3000 g'
  - question: Która z tych mas jest największa?
    options:
      - text: '2 kg 50 dag'
        correct: true
      - text: '2050 g'
        feedback: 2050 g to 2 kg 5 dag.
      - text: '240 dag'
        feedback: 240 dag to 2 kg 40 dag.
      - text: '1900 g'
    explanation: 'W gramach to kolejno: 2500 g, 2050 g, 2400 g i 1900 g. Największa jest pierwsza.'
  - question: Ile kilogramów to 5 t 60 kg?
    options:
      - text: '5060 kg'
        correct: true
      - text: '560 kg'
        feedback: 1 tona to 1000 kg, więc 5 ton to 5000 kg, a nie 500 kg.
      - text: '5600 kg'
        feedback: 5600 kg to 5 t 600 kg.
      - text: '50 060 kg'
  - question: Zaznacz wszystkie prawdziwe równości.
    multiple: true
    options:
      - text: '1/4 kg = 250 g'
        correct: true
      - text: '40 dag = 400 g'
        correct: true
      - text: '3000 kg = 3 t'
        correct: true
      - text: '2 kg 5 dag = 25 dag'
        feedback: 2 kg to 200 dag, więc 2 kg 5 dag = 205 dag.
```

## Podsumowanie

- Podstawowe jednostki masy to **gram (g)**, **dekagram (dag)**, **kilogram (kg)** i **tona (t)**.
- Przedrostki ułatwiają zapamiętanie przeliczników: **deka** = $10$ ($1\text{ dag} = 10\text{ g}$), **kilo** = $1000$ ($1\text{ kg} = 1000\text{ g} = 100\text{ dag}$), a $1\text{ t} = 1000\text{ kg}$.
- Z większej jednostki na mniejszą **mnożymy**, a z mniejszej na większą **dzielimy**.
- W wyrażeniach dwumianowanych pilnujemy zer: $1\text{ kg } 5\text{ dag} = 105\text{ dag}$, a $3\text{ t } 40\text{ kg} = 3040\text{ kg}$.
