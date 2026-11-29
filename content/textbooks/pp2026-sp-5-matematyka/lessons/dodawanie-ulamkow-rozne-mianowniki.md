---
title: Dodawanie i odejmowanie ułamków o różnych mianownikach
requirements: ["kl4-6.1.27", "kl4-6.1.30"]
minutes: 45
status: szkic
goals:
  - dodasz i odejmiesz ułamki zwykłe o różnych mianownikach, sprowadzając je do wspólnego mianownika,
  - dodasz liczby mieszane oraz odejmiesz je z pożyczaniem całości,
  - porównasz wielkości ułamkowe różnicowo (obliczysz, o ile jedna jest większa od drugiej).
keywords: [dodawanie ułamków, odejmowanie ułamków, wspólny mianownik, liczby mieszane, pożyczanie całości]
---

## Pół szklanki i jedna trzecia szklanki mleka

Lena piecze w sobotę gofry. Do ciasta musi wlać **$\frac{1}{2}$ szklanki** mleka, a do polewy czekoladowej jeszcze **$\frac{1}{3}$ szklanki** mleka. Ile łącznie mleka potrzebuje?

Gdy dodajesz $3$ złote i $50$ groszy, nie piszesz przecież, że masz $53$ „złotogrosze” – najpierw zamieniasz wszystko na tę samą jednostkę (grosze). Z ułamkami jest dokładnie tak samo! Nie można bezpośrednio dodać połówek do trzecich, bo mają różną wielkość. Najpierw sprowadzamy je do **wspólnego mianownika**.

```scene
model: matematyka/wspolny-mianownik
title: Dodawanie na wspólnych kratkach
caption: Dołóż cięcia, żeby kratki były równe – wtedy kratki obu ułamków można zsypać do jednego prostokąta.
height: 460
params: { tryb: porownaj }
controls:
  - { id: l1, label: Pierwszy – licznik, type: slider, min: 0, max: 8, value: 1 }
  - { id: m1, label: Pierwszy – mianownik, type: slider, min: 1, max: 8, value: 2 }
  - { id: l2, label: Drugi – licznik, type: slider, min: 0, max: 8, value: 1 }
  - { id: m2, label: Drugi – mianownik, type: slider, min: 1, max: 8, value: 3 }
  - id: ciecia
    label: Cięcia
    type: choice
    value: 1
    options: [{ value: 0, label: własne }, { value: 1, label: najmniej kratek }, { value: 2, label: wszystkie }]
  - id: dzialanie
    label: Działanie
    type: choice
    value: dodaj
    options: [{ value: dodaj, label: dodaj }, { value: odejmij, label: odejmij }, { value: porownaj, label: porównaj }]
steps:
  - title: Połówki i trzecie
    text: 'Lewy prostokąt to $\frac{1}{2}$ szklanki (cięcie pionowe), prawy to $\frac{1}{3}$ szklanki (cięcia poziome). Połowa i trzecia część mają różną wielkość – nie dodamy ich tak po prostu.'
    state: { l1: 1, m1: 2, l2: 1, m2: 3, ciecia: 0, dzialanie: dodaj }
  - title: Równe kratki – szóste
    text: 'Dokładamy cięcia: połówki tniemy na 3, trzecie na 2. W obu prostokątach jest teraz $\text{NWW}(2, 3) = 6$ równych kratek: $\frac{1}{2} = \frac{3}{6}$ i $\frac{1}{3} = \frac{2}{6}$.'
    state: { l1: 1, m1: 2, l2: 1, m2: 3, ciecia: 1, dzialanie: dodaj }
  - title: Zsypujemy kratki
    text: 'Kratki są tej samej wielkości, więc wsypujemy je do jednego prostokąta: $3 + 2 = 5$ kratek. Razem $\frac{5}{6}$ szklanki.'
    state: { l1: 1, m1: 2, l2: 1, m2: 3, ciecia: 1, dzialanie: dodaj }
    focus: wynik
  - title: Więcej niż jedna całość
    text: '$\frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6}$. Siedem kratek nie mieści się w jednym prostokącie – jedna całość i jeszcze $\frac{1}{6}$, czyli $1\frac{1}{6}$.'
    state: { l1: 2, m1: 3, l2: 1, m2: 2, ciecia: 1, dzialanie: dodaj }
  - title: Odejmowanie
    text: '$\frac{5}{6} - \frac{3}{8}$: najmniej kratek daje $\text{NWW}(6, 8) = 24$. Z $20$ kratek zabieramy $9$ (przekreślone) i zostaje $\frac{11}{24}$.'
    state: { l1: 5, m1: 6, l2: 3, m2: 8, ciecia: 1, dzialanie: odejmij }
parts:
  - id: pierwszy
    name: Pierwszy ułamek
    text: 'Paski **pionowe**: mianownik mówi, na ile pasków pocięto całość, licznik – ile zamalowano.'
  - id: drugi
    name: Drugi ułamek
    text: 'Pasy **poziome**. Po dołożeniu cięć oba prostokąty mają tyle samo równych kratek.'
  - id: kratka
    name: Wspólna kratka
    text: 'Kratka ma tę samą wielkość w obu prostokątach – liczba kratek w całości to **wspólny mianownik**.'
  - id: wynik
    name: Wynik
    text: 'Dodajemy (albo odejmujemy) tylko **liczby kratek**, czyli liczniki. Wielkość kratki – mianownik – się nie zmienia.'
```

```steps
title: Jak dodać 1/2 i 1/3?
steps:
  - icon: 🔍
    text: 'Szukamy najmniejszego wspólnego mianownika dla $2$ i $3$: to $\text{NWW}(2, 3) = 6$.'
  - icon: 🥛
    text: 'Zamieniamy oba ułamki na szóste części szklanki: $\frac{1}{2} = \frac{3}{6}$ oraz $\frac{1}{3} = \frac{2}{6}$.'
  - icon: ➕
    text: 'Teraz kawałki są tej samej wielkości, więc dodajemy tylko liczniki: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.'
  - title: Odpowiedź
    text: 'Lena potrzebuje łącznie **$\frac{5}{6}$ szklanki** mleka – czyli prawie całą szklankę, bez jednej szóstej!'
done: To ma sens!
```

Sprawdź to na pasku podzielonym na 6 równych części: zamaluj najpierw część na ciasto ($\frac{3}{6}$), a potem część na polewę ($\frac{2}{6}$)!

```fraction
title: Laboratorium – dodaj 1/2 i 1/3 na wspólnym pasku
task: 'Pasek ma 6 części. Zamaluj $\frac{1}{2}$ paska (na ciasto) oraz jeszcze $\frac{1}{3}$ paska (na polewę). Jaka część szklanki wyszła razem?'
denominator: 6
shape: bar
lockDenominator: true
target:
  numerator: 5
  denominator: 6
```

```callout
kind: uwaga
title: Dlaczego 1/2 + 1/3 na pewno NIE równa się 2/5?
text: 'Jeśli ktoś doda licznik do licznika i mianownik do mianownika, dostanie $\frac{1 + 1}{2 + 3} = \frac{2}{5}$. Zatrzymaj się na chwilę i oszacuj: przecież $\frac{2}{5}$ to **mniej niż połowa**! Jak dodanie mleka do połowy szklanki mogłoby sprawić, że mleka jest MNIEJ niż pół szklanki?! Mianowników nigdy nie dodajemy ani nie odejmujemy – najpierw zawsze sprowadzamy je do wspólnego mianownika.'
```

## Dodawanie z przekroczeniem jedności i liczby mieszane

Co się dzieje, gdy suma ułamków przekracza jedność? Wyłączamy całości i – jeśli to możliwe – skracamy wynik! Sprawdź to najpierw na osi liczbowej: oblicz w pamięci $\frac{2}{3} + \frac{1}{2}$ (na wspólnym mianowniku $6$) i zaznacz wynik.

```numberline
title: Oś liczbowa – suma większa od 1
task: 'Oblicz $\frac{2}{3} + \frac{1}{2}$ (zamień na szóste części) i zaznacz wynik na osi liczbowej.'
min: 0
max: 2
subdivisions: 6
target: 1.1667
tolerance: 0.01
```

Jeśli punkt stanął na $1\frac{1}{6}$ – świetnie! Bo $\frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6} = 1\frac{1}{6}$.

Przy dodawaniu **liczb mieszanych** dodajemy osobno całości i osobno części ułamkowe (po sprowadzeniu ich do wspólnego mianownika):

$$
2\frac{3}{4} + 1\frac{5}{6} = 2\frac{9}{12} + 1\frac{10}{12} = 3\frac{19}{12} = 3 + 1\frac{7}{12} = 4\frac{7}{12}
$$

## Odejmowanie i rozmienianie całości

Z odejmowaniem ułamków o różnych mianownikach postępujemy tak samo – sprowadzamy do wspólnego mianownika i odejmujemy liczniki, na przykład:

$$
\frac{5}{6} - \frac{3}{8} = \frac{20}{24} - \frac{9}{24} = \frac{11}{24}
$$

A co zrobić, gdy odejmujemy liczby mieszane, ale pierwszy ułamek jest **mniejszy** niż drugi – na przykład $4\frac{1}{6} - 1\frac{3}{4}$? Wyobraź sobie, że masz w portfelu **4 banknoty i 2 monety**, a masz zapłacić **1 banknot i 9 monet**. Co robisz? Rozmieniasz jeden banknot na drobne! W ułamkach robimy dokładnie to samo – **pożyczamy jedną całość**!

```steps
title: Odejmowanie z pożyczaniem całości (jak rozmienianie banknotu)
steps:
  - icon: 🔍
    text: 'Mamy obliczyć $4\frac{1}{6} - 1\frac{3}{4}$. Sprowadzamy części ułamkowe do wspólnego mianownika $\text{NWW}(6, 4) = 12$: $4\frac{2}{12} - 1\frac{9}{12}$.'
  - icon: 🪙
    text: 'Od $\frac{2}{12}$ nie odejmiemy $\frac{9}{12}$. Rozmieniamy jedną z 4 całości na $\frac{12}{12}$ i dokładamy do $\frac{2}{12}$!'
  - text: 'Zapisujemy to tak: $4\frac{2}{12} = 3 + 1 + \frac{2}{12} = 3 + \frac{12}{12} + \frac{2}{12} = 3\frac{14}{12}$.'
  - icon: ✅
    text: 'Teraz odejmowanie idzie gładko: $3\frac{14}{12} - 1\frac{9}{12} = 2\frac{5}{12}$. Wynik jest już nieskracalny!'
done: Proste jak rozmienianie pieniędzy!
```

Dokładnie tak samo odejmujemy liczbę mieszaną od liczby naturalnej – pożyczamy jedną całość i zamieniamy ją na ułamek o potrzebnym mianowniku:

$$
5 - 2\frac{3}{8} = 4\frac{8}{8} - 2\frac{3}{8} = 2\frac{5}{8}
$$

## O ile więcej? Porównywanie różnicowe

W warsztacie stolarskim Kacper ma deskę długości $2\frac{1}{4}\text{ m}$, a Hania deskę długości $1\frac{5}{6}\text{ m}$. Gdy pytamy: **„O ile metrów deska Kacpra jest dłuższa od deski Hani?”**, zawsze odejmujemy mniejszą liczbę od większej!

$$
2\frac{1}{4} - 1\frac{5}{6} = 2\frac{3}{12} - 1\frac{10}{12} = 1\frac{15}{12} - 1\frac{10}{12} = \frac{5}{12}\text{ m}
$$

Deska Kacpra jest dłuższa o $\frac{5}{12}\text{ m}$. Zauważ, jak łatwo sprawdzić taki wynik dodawaniem: $1\frac{10}{12} + \frac{5}{12} = 1\frac{15}{12} = 2\frac{3}{12} = 2\frac{1}{4}$. Zgadza się co do milimetra!

```callout
kind: zapamietaj
title: Cztery kroki bezbłędnego dodawania i odejmowania
text: |-
  1. Znajdź wspólny mianownik (najlepiej $\text{NWW}$) i rozszerz części ułamkowe.  
  2. Przy odejmowaniu sprawdź, czy trzeba **pożyczyć $1$ całość** i rozmienić ją na kawałki.  
  3. Dodaj lub odejmij osobno całości i osobno liczniki (mianownik zostaje!).  
  4. Na koniec uporządkuj wynik: **wyłącz całości** i **skróć** ułamek.
```

## Sprawdź się

```quiz
title: Dodawanie i odejmowanie o różnych mianownikach
questions:
  - question: 'Ile wynosi $\frac{3}{4} + \frac{1}{6}$?'
    options:
      - text: '$\frac{11}{12}$'
        correct: true
      - text: '$\frac{4}{10}$'
        feedback: 'Nie dodajemy mianowników! Sprowadź oba ułamki do wspólnego mianownika $12$.'
      - text: '$\frac{10}{12}$'
        feedback: '$\frac{3}{4} = \frac{9}{12}$, a $\frac{1}{6} = \frac{2}{12}$, zaś $9 + 2 = 11$.'
      - text: '$1\frac{1}{12}$'
    explanation: '$\text{NWW}(4, 6) = 12$. Stąd $\frac{3}{4} + \frac{1}{6} = \frac{9}{12} + \frac{2}{12} = \frac{11}{12}$.'
  - question: 'Oblicz $\frac{5}{6} - \frac{3}{8}$.'
    options:
      - text: '$\frac{11}{24}$'
        correct: true
      - text: '$\frac{2}{2}$'
        feedback: 'Mianowników nie odejmujemy! Wspólny mianownik dla $6$ i $8$ to $24$.'
      - text: '$\frac{13}{24}$'
        feedback: '$\frac{5}{6} = \frac{20}{24}$ i $\frac{3}{8} = \frac{9}{24}$, a $20 - 9 = 11$.'
      - text: '$\frac{7}{24}$'
    explanation: '$\frac{5}{6} - \frac{3}{8} = \frac{20}{24} - \frac{9}{24} = \frac{11}{24}$.'
  - question: 'Ile wynosi $3\frac{1}{4} - 1\frac{2}{3}$?'
    options:
      - text: '$1\frac{7}{12}$'
        correct: true
      - text: '$2\frac{5}{12}$'
        feedback: 'Po sprowadzeniu masz $3\frac{3}{12} - 1\frac{8}{12}$. Nie wolno odjąć $3$ od $8$ – trzeba pożyczyć jedną całość!'
      - text: '$1\frac{5}{12}$'
        feedback: 'Po pożyczeniu całości dostajesz $2\frac{15}{12}$, a $15 - 8 = 7$.'
      - text: '$2\frac{7}{12}$'
        feedback: 'Pamiętaj, że po pożyczeniu jednej całości z $3$ zostały $2$, a $2 - 1 = 1$.'
    explanation: '$3\frac{1}{4} - 1\frac{2}{3} = 3\frac{3}{12} - 1\frac{8}{12} = 2\frac{15}{12} - 1\frac{8}{12} = 1\frac{7}{12}$.'
  - question: 'Oblicz $6 - 2\frac{5}{9}$.'
    options:
      - text: '$3\frac{4}{9}$'
        correct: true
      - text: '$4\frac{5}{9}$'
        feedback: 'Odejmujesz $2$ i jeszcze $\frac{5}{9}$, więc wynik musi być mniejszy niż $4$!'
      - text: '$4\frac{4}{9}$'
        feedback: 'Po rozmienieniu $6$ na $5\frac{9}{9}$ odejmujemy całości: $5 - 2 = 3$.'
      - text: '$3\frac{5}{9}$'
    explanation: 'Zamieniamy $6 = 5\frac{9}{9}$, więc $5\frac{9}{9} - 2\frac{5}{9} = 3\frac{4}{9}$.'
  - question: 'O ile kilogramów $2\frac{1}{2}\text{ kg}$ malin to więcej niż $1\frac{3}{5}\text{ kg}$ truskawek?'
    options:
      - text: 'o $\frac{9}{10}\text{ kg}$'
        correct: true
      - text: 'o $1\frac{1}{10}\text{ kg}$'
        feedback: 'Po sprowadzeniu masz $2\frac{5}{10} - 1\frac{6}{10}$ – trzeba pożyczyć całość!'
      - text: 'o $\frac{7}{10}\text{ kg}$'
      - text: 'o $4\frac{1}{10}\text{ kg}$'
        feedback: 'Pytanie „o ile więcej?” oznacza odejmowanie, a nie dodawanie.'
    explanation: '$2\frac{1}{2} - 1\frac{3}{5} = 2\frac{5}{10} - 1\frac{6}{10} = 1\frac{15}{10} - 1\frac{6}{10} = \frac{9}{10}\text{ kg}$.'
```

```reveal
title: Zadanie 1 – cztery rachunki na rozgrzewkę
prompt: |-
  Oblicz i zapisz wynik w najprostszej postaci:  
  a) $\frac{2}{5} + \frac{3}{10}$  
  b) $\frac{5}{8} + \frac{7}{12}$  
  c) $3\frac{2}{3} + 2\frac{3}{4}$  
  d) $5\frac{1}{3} - 2\frac{5}{6}$
hint: 'W podpunkcie d) pamiętaj o pożyczeniu całości i o skróceniu wyniku na samym końcu!'
answer: |-
  a) $\frac{4}{10} + \frac{3}{10} = \frac{7}{10}$  
  b) $\frac{15}{24} + \frac{14}{24} = \frac{29}{24} = 1\frac{5}{24}$  
  c) $3\frac{8}{12} + 2\frac{9}{12} = 5\frac{17}{12} = 6\frac{5}{12}$  
  d) $5\frac{2}{6} - 2\frac{5}{6} = 4\frac{8}{6} - 2\frac{5}{6} = 2\frac{3}{6} = 2\frac{1}{2}$.
```

```reveal
title: Zadanie 2 – wstążka na prezenty
prompt: 'Hania miała $3\frac{1}{2}\text{ m}$ kolorowej wstążki. Na zapakowanie pierwszego prezentu zużyła $\frac{3}{4}\text{ m}$, a na drugi prezent $1\frac{1}{5}\text{ m}$. Ile metrów wstążki jej zostało?'
hint: 'Najpierw dodaj długości zużyte na oba prezenty (wspólny mianownik $20$), a potem odejmij tę sumę od $3\frac{1}{2}$.'
answer: |-
  Łącznie Hania zużyła: $\frac{3}{4} + 1\frac{1}{5} = \frac{15}{20} + 1\frac{4}{20} = 1\frac{19}{20}\text{ m}$.  
  Zostało jej: $3\frac{1}{2} - 1\frac{19}{20} = 3\frac{10}{20} - 1\frac{19}{20} = 2\frac{30}{20} - 1\frac{19}{20} = 1\frac{11}{20}\text{ m}$ wstążki.
```

```reveal
title: Zadanie 3 – znajdź błąd Kacpra
prompt: 'Kacper obliczył $4\frac{1}{5} - 1\frac{3}{5}$ i zapisał wynik $3\frac{2}{5}$. Wyjaśnij, jaki błąd popełnił, oblicz poprawny wynik i sprawdź go dodawaniem.'
hint: 'Sprawdź, co Kacper zrobił z licznikami $1$ i $3$ – czy wolno zamieniać je miejscami przy odejmowaniu?'
answer: |-
  Kacper odjął $1$ od $3$ zamiast pożyczyć całość (odejmowanie nie jest przemienne!). Poprawnie: $4\frac{1}{5} - 1\frac{3}{5} = 3\frac{6}{5} - 1\frac{3}{5} = 2\frac{3}{5}$.  
  Sprawdzenie dodawaniem: $2\frac{3}{5} + 1\frac{3}{5} = 3\frac{6}{5} = 4\frac{1}{5}$ – teraz się zgadza!
```

## Podsumowanie

- Przed dodaniem lub odjęciem ułamków o różnych mianownikach **zawsze** sprowadzamy je do wspólnego mianownika (najlepiej $\text{NWW}$).
- Mianowników nigdy nie dodajemy ani nie odejmujemy.
- Gdy w odejmowaniu liczb mieszanych pierwszy ułamek jest mniejszy niż drugi, **pożyczamy $1$ całość** i rozmieniamy ją na części ułamkowe (np. $4\frac{2}{12} = 3\frac{14}{12}$).
- Pytanie „o ile więcej?” lub „o ile mniej?” rozwiązujemy odejmowaniem, a wynik zawsze porządkujemy (wyłączamy całości i skracamy).
