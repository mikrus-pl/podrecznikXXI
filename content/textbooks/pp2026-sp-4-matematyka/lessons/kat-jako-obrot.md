---
title: "Kąt pełny, półpełny i wklęsły – kąt jako obrót"
requirements: ["kl4-6.4.2"]
minutes: 45
status: szkic
goals:
  - zrozumiesz kąt jako obrót ramienia wokół wierzchołka,
  - rozpoznasz i wskażesz na rysunku kąt półpełny, pełny oraz wklęsły,
  - 'powiążesz ćwierć obrotu, pół obrotu i pełny obrót z kątami: prostym, półpełnym i pełnym.'
keywords: [kąt jako obrót, kąt półpełny, kąt pełny, kąt wklęsły, kąt wypukły, pół obrotu, pełny obrót]
---

## Komendy na WF-ie i obrót na deskorolce

Staś i Zuzia ćwiczą zbiórkę na WF-ie. Nauczyciel woła: „W prawo zwrot!” – wszyscy robią **ćwierć obrotu** w prawo. Potem pada komenda: „W tył zwrot!” – każdy wykonuje **pół obrotu** i patrzy w dokładnie przeciwną stronę. A gdy Staś robi na deskorolce popisowy skok „trzysta sześćdziesiąt”, kręci się o **cały pełny obrót** i ląduje z powrotem przodem do kierunku jazdy!

To najprostszy i najgłębszy sposób patrzenia na kąt: **kąt opisuje wielkość obrotu** jednego ramienia wokół wierzchołka. A skoro można się obrócić mocniej niż o kąt rozwarty, poznajmy kąty, które powstają przy jeszcze większych obrotach!

```scene
model: matematyka/kat-obrot
title: W prawo zwrot!
caption: Widok z góry na Stasia. Przerywana linia to kierunek, w którym patrzył na początku. Obracaj go suwakiem albo przeciągnij zieloną linię.
height: 440
params: { widok: zwrot }
controls:
  - { id: kat, label: Obrót w prawo, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
  - { id: cwiartki, label: Ćwiartki obrotu, type: toggle, value: false }
steps:
  - title: Na zbiórce
    text: 'Staś stoi twarzą na **północ**. Przerywana linia pokazuje kierunek startowy – to nieruchome ramię kąta.'
    focus: uczen
    state: { kat: 0, cwiartki: false }
  - title: „W prawo zwrot!”
    text: 'Staś obraca się o **ćwierć obrotu** w prawo i patrzy na wschód. Kierunek startowy i nowy kierunek tworzą **kąt prosty**.'
    state: { kat: 90, cwiartki: false }
  - title: „W tył zwrot!”
    text: 'Pół obrotu: Staś patrzy dokładnie w przeciwną stronę, na południe. Oba ramiona leżą na jednej prostej.'
    state: { kat: 180, cwiartki: false }
  - title: Dwa razy w prawo
    text: 'Dwa zwroty w prawo to dwie ćwiartki obrotu. Razem dają **pół obrotu** – tyle samo co „w tył zwrot”.'
    state: { kat: 180, cwiartki: true }
  - title: Trzy czwarte
    text: 'Trzeci zwrot w prawo: Staś patrzy na zachód. Obrót jest większy niż pół, ale mniejszy niż cały.'
    state: { kat: 270, cwiartki: true }
  - title: Skok „trzysta sześćdziesiąt”
    text: 'Pełny obrót – cztery ćwiartki. Staś znów patrzy na północ, a łuk zamknął się w całe kółko.'
    state: { kat: 360, cwiartki: true }
parts:
  - id: uczen
    name: Staś z góry
    text: 'Zielony trójkącik to nos – pokazuje, w którą stronę Staś patrzy.'
  - id: ramie-stale
    name: Kierunek startowy
    text: 'Tam Staś patrzył przed obrotem. To nieruchome ramię kąta.'
  - id: ramie-ruchome
    name: Kierunek po obrocie
    text: 'Obraca się razem ze Stasiem – to drugie ramię kąta.'
  - id: luk
    name: Łuk obrotu
    text: 'Pokazuje, o ile Staś się obrócił: ćwierć, pół albo cały obrót.'
```

## Podróż wskazówki wokół tarczy zegara

Wyobraź sobie zegar, na którym jedna wskazówka stoi nieruchomo na liczbie 12, a druga zaczyna od 12 i powoli obraca się zgodnie z ruchem zegara. Śledź kolejne etapy jej drogi!

```scene
model: matematyka/kat-obrot
title: Wskazówka wokół tarczy
caption: Niebieska wskazówka stoi na 12, zielona obraca się zgodnie z ruchem wskazówek zegara. Przeciągnij ją albo użyj suwaka.
height: 460
params: { widok: zegar }
controls:
  - { id: kat, label: Obrót wskazówki, type: slider, min: 0, max: 360, step: 6, value: 30, unit: "°" }
  - { id: cwiartki, label: Ćwiartki obrotu, type: toggle, value: false }
  - { id: stopnie, label: Stopnie, type: toggle, value: false }
steps:
  - title: Małe drgnięcie
    text: 'Wskazówka przeszła z 12 na 1. To mniej niż ćwierć obrotu – **kąt ostry**.'
    state: { kat: 30, cwiartki: false, stopnie: false }
  - title: Ćwierć obrotu
    text: 'Wskazówka na 3: ćwierć tarczy, 15 minut. To **kąt prosty**.'
    state: { kat: 90, cwiartki: true, stopnie: false }
  - title: Między 3 a 6
    text: 'Wskazówka na 5: więcej niż ćwierć, mniej niż pół obrotu – **kąt rozwarty**.'
    state: { kat: 150, cwiartki: true, stopnie: false }
  - title: Pół obrotu
    text: 'Wskazówka na 6. Obie wskazówki leżą na jednej prostej – to **kąt półpełny**, czyli **2 kąty proste**.'
    state: { kat: 180, cwiartki: true, stopnie: false }
  - title: Dalej niż połowa
    text: 'Wskazówka na 9: trzy czwarte tarczy, 45 minut. Łuk zajmuje już więcej niż pół koła – to **kąt wklęsły**.'
    state: { kat: 270, cwiartki: true, stopnie: false }
  - title: Pełny obrót
    text: 'Wskazówka wróciła na 12 po 60 minutach. Łuk otacza wierzchołek dookoła – **kąt pełny**, czyli **4 kąty proste**.'
    state: { kat: 360, cwiartki: true, stopnie: false }
  - title: Stopnie
    text: 'Pełny obrót podzielono na **360 stopni**. Ćwierć obrotu to $90°$, pół obrotu to $180°$. Przesuwaj wskazówkę i patrz na miarę.'
    state: { kat: 90, cwiartki: true, stopnie: true }
parts:
  - id: tarcza
    name: Tarcza zegara
    text: 'Dwanaście liczb dzieli pełny obrót na 12 równych części. Co trzy liczby – ćwierć obrotu.'
  - id: ramie-stale
    name: Wskazówka na 12
    text: 'Stoi w miejscu – to nieruchome ramię kąta.'
  - id: ramie-ruchome
    name: Wskazówka obracana
    text: 'Obraca się zgodnie z ruchem zegara. Jej obrót to wielkość kąta.'
  - id: luk
    name: Łuk
    text: 'Zawsze patrz na łuk: przy kącie wklęsłym zajmuje więcej niż pół koła, przy kącie pełnym – całe kółko.'
```

```steps
title: Od małego drgnięcia do pełnego obrotu
steps:
  - icon: 🕐
    text: 'Wskazówka rusza z 12 i zatrzymuje się między 12 a 3 (np. na 1 lub 2). Wykonała mniej niż ćwierć obrotu – to **kąt ostry**.'
  - icon: 🕒
    text: 'Wskazówka dociera dokładnie na 3. Przeszła **ćwierć obrotu** ($\frac{1}{4}$ tarczy) – to **kąt prosty**.'
  - icon: 🕓
    text: 'Wskazówka mija 3 i jest między 3 a 6 (np. na 4 lub 5). Przeszła więcej niż ćwierć, ale mniej niż pół obrotu – to **kąt rozwarty**.'
  - icon: 🕕
    text: 'Wskazówka staje na 6! Oba ramiona ułożyły się w jedną prostą linię. Przeszła dokładnie **pół obrotu** ($\frac{1}{2}$ tarczy) – to **kąt półpełny**.'
  - icon: 🕘
    text: 'Wskazówka idzie dalej: na 7, 8, 9, 10 albo 11! Obrót przekroczył już połowę tarczy, ale nie wrócił jeszcze do 12. Ten ogromny kąt to **kąt wklęsły**.'
  - icon: 🕛
    text: 'Wskazówka wraca na 12, zataczając całe koło dookoła. Wykonała **cały obrót** – to **kąt pełny**!'
done: Widzę wszystkie sześć kątów!
```

```callout
kind: ciekawostka
title: Skąd biorą się słynne liczby 90°, 180° i 360°?
text: 'Już kilka tysięcy lat temu w starożytnym Babilonie podzielono cały pełny obrót na **360 równych stopni** (dlaczego właśnie 360? Bo świetnie dzieli się bez reszty przez 2, 3, 4, 5, 6, 8, 9, 10 i 12!). Dlatego **kąt pełny** to 360°, **kąt półpełny** (pół obrotu) to 180°, a **kąt prosty** (ćwierć obrotu) to 90°. Dokładnym mierzeniem kątów w stopniach zajmiesz się z kątomierzem w klasie piątej – dziś najważniejsze, żeby dobrze czuć te główne obroty!'
```

## Kąt półpełny i kąt pełny – ile to kątów prostych?

Skoro kąt prosty to ćwierć obrotu, to łatwo policzyć, jak składają się z niego większe obroty:

- **Kąt półpełny** to pół obrotu, czyli dokładnie **2 kąty proste** przyłożone do siebie! Jego ramiona tworzą jedną prostą i biegną w przeciwne strony – jak książka rozłożona zupełnie na płasko na stole.
- **Kąt pełny** to cały obrót, czyli dokładnie **4 kąty proste** (albo **2 kąty półpełne**)! Jego ramiona pokrywają się ze sobą, ale **łuk** otacza wierzchołek ze wszystkich stron jak pełne kółko.

```callout
kind: uwaga
title: Łuk decyduje o wszystkim!
text: 'Gdy dwa ramiona leżą dokładnie jedno na drugim, sam widok kresek nie wystarcza. Jeśli wskazówka w ogóle się nie ruszyła, to **kąt zerowy** (brak łuku). Jeśli zatoczyła pełne koło i wróciła na start, to **kąt pełny** (łuk tworzy całe kółko wokół wierzchołka).'
```

## Tajemnica pizzy: kąt wypukły i kąt wklęsły

Wyobraź sobie okrągłą pizzę leżącą na stole. Zuzia kroi ją od środka dwoma prostymi cięciami i wyjmuje z niej jeden kawałek (kąt ostry). Spójrz teraz na to, co zostało na talerzu!

Te same dwa cięcia nożem (te same dwa ramiona!) wyznaczyły **jednocześnie dwa kąty**:

- mały kawałek w ręku Zuzi – jest mniejszy od półpełnego (to kąt ostry),
- wielka reszta pizzy na talerzu – jest **większa od półpełnego**, a mniejsza od całego koła. To właśnie **kąt wklęsły**!

Dlaczego nazywa się go „wklęsłym”? Bo miejsce, w którym wyjęto mały kawałek, wygląda jak wgniecenie do środka figury (wklęsłość)!

```callout
kind: definicja
title: Kąt wklęsły i kąty wypukłe
text: '**Kąt wklęsły** to kąt większy od kąta półpełnego, ale mniejszy od kąta pełnego (odpowiada obrotowi większemu niż pół koła i mniejszemu niż pełne koło). Kąty ostry, prosty, rozwarty i półpełny nie mają takiego „wgniecenia” – nazywamy je **kątami wypukłymi**.'
```

Zobacz wszystkie poznane rodzaje kątów w jednym miejscu:

| rodzaj kąta | wielkość obrotu | porównanie z kątami prostymi | przykład z życia |
|---|---|---|---|
| **ostry** | mniej niż $\frac{1}{4}$ obrotu | mniejszy niż 1 kąt prosty | lekko uchylone drzwi |
| **prosty** | dokładnie $\frac{1}{4}$ obrotu | dokładnie 1 kąt prosty | róg kartki, „w prawo zwrot” |
| **rozwarty** | między $\frac{1}{4}$ a $\frac{1}{2}$ obrotu | więcej niż 1, mniej niż 2 kąty proste | otwarty laptop |
| **półpełny** | dokładnie $\frac{1}{2}$ obrotu | dokładnie 2 kąty proste | książka otwarta na płasko, „w tył zwrot” |
| **wklęsły** | między $\frac{1}{2}$ a całym obrotem | więcej niż 2, mniej niż 4 kąty proste | pizza po wyjęciu jednego kawałka |
| **pełny** | cały 1 obrót | dokładnie 4 kąty proste | pełny obrót wskazówki w 60 minut |

## Posegreguj wszystkie kąty

```order
title: Rodzina kątów po kolei
task: 'Ułóż rodzaje kątów od najmniejszego do największego.'
items: ['kąt ostry', 'kąt prosty', 'kąt rozwarty', 'kąt półpełny', 'kąt wklęsły', 'kąt pełny']
```

```match
title: Połącz opis obrotu z rodzajem kąta
pairs:
  - { left: 'ćwierć obrotu', right: 'kąt prosty' }
  - { left: 'pół obrotu (ramiona tworzą jedną prostą)', right: 'kąt półpełny' }
  - { left: 'trzy czwarte obrotu (np. od 12 do 9 zgodnie z zegarem)', right: 'kąt wklęsły' }
  - { left: 'cały obrót dookoła', right: 'kąt pełny' }
  - { left: 'między ćwiercią a połową obrotu', right: 'kąt rozwarty' }
```

## Zadania z obrotem

```reveal
title: Zadanie 1 – minutowa wskazówka zegara
prompt: 'O jaki kąt obraca się duża (minutowa) wskazówka zegara w ciągu: (a) 15 minut, (b) 30 minut, (c) 45 minut, (d) 60 minut?'
hint: 'Pełny obrót minutowej wskazówki trwa dokładnie 60 minut.'
answer: '(a) 15 minut to ćwierć godziny – **kąt prosty**. (b) 30 minut to pół godziny – **kąt półpełny**. (c) 45 minut to trzy czwarte godziny (więcej niż pół obrotu, mniej niż cały) – **kąt wklęsły**. (d) 60 minut to cała godzina – **kąt pełny**.'
```

```reveal
title: Zadanie 2 – dodajemy i odejmujemy kąty
prompt: 'Ile kątów prostych mieści się w kącie półpełnym, a ile w kącie pełnym? Jaki kąt zostanie, jeśli od całej pizzy (kąt pełny) wykroimy jeden mały kawałek będący kątem ostrym?'
hint: 'Kąt prosty to ćwierć koła. Jeśli od całego koła odejmiesz mniej niż ćwierć, zostanie więcej niż trzy czwarte!'
answer: 'W kącie półpełnym mieszczą się **2 kąty proste**, a w kącie pełnym – **4 kąty proste**. Jeśli od kąta pełnego odejmiemy kąt ostry, zostanie więcej niż trzy czwarte koła (więcej niż półpełny, a mniej niż pełny) – czyli **kąt wklęsły**.'
```

```reveal
title: Zadanie 3 – komendy na boisku
prompt: 'Staś stoi twarzą na północ. Wykonuje po kolei dwie komendy: najpierw „w prawo zwrot” (ćwierć obrotu), a potem jeszcze raz „w prawo zwrot”. W którą stronę świata teraz patrzy i jaki łączny kąt obrotu wykonał?'
hint: 'Dwie ćwiartki obrotu w tę samą stronę to razem pół obrotu!'
answer: 'Po pierwszym zwrocie patrzy na wschód, a po drugim – dokładnie na **południe** (w stronę przeciwną do startowej). Dwa kąty proste w tę samą stronę złożyły się na **kąt półpełny**.'
```

## Sprawdź się

```quiz
title: Kąt pełny, półpełny i wklęsły
questions:
  - question: 'Jak ułożone są ramiona kąta półpełnego?'
    options:
      - text: 'Tworzą jedną prostą i biegną w przeciwne strony od wierzchołka.'
        correct: true
      - text: 'Pokrywają się ze sobą w tę samą stronę.'
        feedback: 'Tak wyglądają ramiona kąta pełnego (lub zerowego).'
      - text: 'Są do siebie prostopadłe.'
        feedback: 'Prostopadłe ramiona tworzą kąt prosty (ćwierć obrotu).'
      - text: 'Tworzą trójkąt.'
  - question: 'Który kąt jest większy od półpełnego, ale mniejszy od pełnego?'
    options:
      - text: 'kąt wklęsły'
        correct: true
      - text: 'kąt rozwarty'
        feedback: 'Kąt rozwarty jest mniejszy od półpełnego.'
      - text: 'kąt prosty'
        feedback: 'Kąt prosty to dopiero połowa kąta półpełnego.'
      - text: 'kąt ostry'
    explanation: 'Kąt wklęsły odpowiada obrotowi większemu niż pół koła i mniejszemu niż całe koło.'
  - question: 'Z ilu kątów prostych składa się kąt pełny?'
    options:
      - text: 'z czterech'
        correct: true
      - text: 'z dwóch'
        feedback: 'Z dwóch kątów prostych składa się kąt półpełny.'
      - text: 'z trzech'
        feedback: 'Trzy kąty proste dają trzy czwarte obrotu – to kąt wklęsły.'
      - text: 'z sześciu'
  - question: 'W ciągu 40 minut wskazówka minutowa zegara pokonuje dwie trzecie tarczy. Jaki to rodzaj kąta?'
    options:
      - text: 'kąt wklęsły'
        correct: true
      - text: 'kąt rozwarty'
        feedback: 'Pół tarczy to 30 minut (kąt półpełny), więc 40 minut przekracza już kąt półpełny!'
      - text: 'kąt półpełny'
        feedback: 'Kąt półpełny odpowiada dokładnie 30 minutom.'
      - text: 'kąt pełny'
        feedback: 'Na kąt pełny wskazówka potrzebuje całych 60 minut.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Kąt półpełny składa się z dwóch kątów prostych.'
        correct: true
      - text: 'Dwa cięcia od środka okrągłej pizzy wyznaczają dwa kąty, które razem tworzą kąt pełny.'
        correct: true
      - text: 'Każdy kąt wklęsły jest mniejszy od kąta rozwartego.'
        feedback: 'Jest odwrotnie: każdy kąt wklęsły jest większy od półpełnego, więc także większy od każdego kąta rozwartego.'
      - text: 'Gdy na rysunku oba ramiona kąta leżą na sobie, łuk pełnego koła oznacza kąt pełny.'
        correct: true
```

## Podsumowanie

- Kąt można rozumieć jako **obrót** jednego ramienia wokół wierzchołka (jak ruch wskazówki zegara).
- **Kąt półpełny** to pół obrotu (2 kąty proste; ramiona tworzą jedną prostą).
- **Kąt pełny** to cały obrót (4 kąty proste lub 2 kąty półpełne; łuk otacza wierzchołek dookoła).
- **Kąt wklęsły** jest większy od półpełnego i mniejszy od pełnego – na przykład „reszta pizzy” po wyjęciu kawałka.
- Zawsze patrz na **łuk** zaznaczony na rysunku – to on wskazuje, o który z dwóch kątów między ramionami chodzi.
