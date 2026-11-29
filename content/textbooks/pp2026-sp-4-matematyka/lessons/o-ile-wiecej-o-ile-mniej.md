---
title: 'O ile więcej? O ile mniej?'
requirements: ["kl4-6.1.14"]
minutes: 45
status: szkic
goals:
  - porównasz dwie liczby różnicowo, odpowiadając na pytania „o ile więcej?” i „o ile mniej?”,
  - narysujesz schemat paskowy do zadania, żeby nie wpaść w pułapkę słów „więcej” i „mniej”,
  - rozwiążesz zadania tekstowe z porównywaniem różnicowym, w tym zadania o odwróconym szyku.
keywords: [porównywanie różnicowe, o ile więcej, o ile mniej, różnica, schemat paskowy]
---

## Kto jest wyższy i o ile?

Antek i jego starsza siostra Zuzia mierzą wzrost przy futrynie drzwi. Antek ma **142 cm**, a Zuzia **158 cm**. Kreska Zuzi jest wyżej niż kreska Antka. Odcinek między obiema kreskami mówi nam dwie rzeczy naraz:
- Zuzia jest **o 16 cm wyższa** od Antka,
- Antek jest **o 16 cm niższy** od Zuzi.

Zauważ, że oba zdania opisują **ten sam kawałek** – różnicę między większą a mniejszą liczbą:
$$
158 - 142 = 16
$$

## Porównywanie różnicowe na paskach

```scene
model: matematyka/paski-porownania
title: Dwa paski i jeden wystający kawałek
caption: Przeciągnij koniec paska Antka albo Zuzi. Limonkowy kawałek to różnica – ten sam w obu zdaniach.
height: 440
params: { tryb: porownaj, kto1: Antek, kto2: Zuzia, jedn: cm, a: 142, b: 158, max: 200, min: 100, pytanie: oile }
controls:
  - { id: a, label: Antek, type: slider, min: 100, max: 190, step: 1, value: 142, unit: cm }
  - { id: b, label: Zuzia, type: slider, min: 100, max: 190, step: 1, value: 158, unit: cm }
  - { id: dodaj, label: Oboje rosną o, type: slider, min: 0, max: 10, step: 1, value: 0, unit: cm }
steps:
  - title: Dwa paski równo od lewej
    text: 'Pasek Antka ma długość $142$, pasek Zuzi – $158$. Oba zaczynają się w tym samym miejscu, więc od razu widać, który jest dłuższy.'
    state: { a: 142, b: 158, dodaj: 0, pytanie: "" }
  - title: Liczy się tylko to, co wystaje
    text: 'Do przerywanej linii oba paski są jednakowe. Limonkowy kawałek wystaje z paska Zuzi – i dokładnie tego kawałka brakuje paskowi Antka.'
    state: { a: 142, b: 158, dodaj: 0, pytanie: oile }
  - title: Jedno odejmowanie, dwa zdania
    text: 'Długość kawałka to $158 - 142 = 16$. Ten sam wynik czytamy na dwa sposoby: Zuzia jest o $16\text{ cm}$ wyższa, Antek jest o $16\text{ cm}$ niższy.'
    state: { a: 142, b: 158, dodaj: 0, pytanie: oile }
  - title: Oboje rosną o tyle samo
    text: 'Za jakiś czas oboje urosną o $10\text{ cm}$. Paski są dłuższe o jaśniejszy początek, ale wystający kawałek się nie zmienił: $168 - 152 = 16$.'
    state: { a: 142, b: 158, dodaj: 10, pytanie: oile }
  - title: Twoja kolej
    text: 'Przeciągnij końce pasków. Ustaw Antka na $150$, a Zuzię na $135$ – kto jest teraz wyższy i o ile? Sprawdź odejmowaniem.'
    state: { dodaj: 0, pytanie: oile }
parts:
  - id: pasek1
    name: Pasek Antka
    text: 'Długość paska to wzrost Antka. Koniec paska można przeciągać.'
  - id: pasek2
    name: Pasek Zuzi
    text: 'Dłuższy pasek to większa liczba. Część do przerywanej linii pokrywa się z paskiem Antka.'
  - id: roznica
    name: Różnica
    text: 'Wystający kawałek dłuższego paska i przerywany obrys przy krótszym to ta sama długość: różnica obu liczb.'
  - id: dzialanie
    name: Odejmowanie
    text: 'Od większej liczby odejmujemy mniejszą. Wynik odpowiada na oba pytania: „o ile więcej?” i „o ile mniej?”.'
```

Kiedy porównujemy dwie wielkości, najwygodniej wyobrazić sobie dwa poziome paski ustawione jeden pod drugim, równo od lewej strony:
- dłuższy pasek to większa liczba (tu: **158 cm** – Zuzia),
- krótszy pasek to mniejsza liczba (tu: **142 cm** – Antek),
- wystająca końcówka dłuższego paska to ich **różnica** (**16 cm**).

```callout
kind: definicja
title: Porównywanie różnicowe
text: 'Aby odpowiedzieć na pytanie **„o ile więcej?”** albo **„o ile mniej?”** (a także: o ile drożej, o ile wyżej, o ile starszy), zawsze **odejmujemy liczbę mniejszą od większej**. Takie porównanie nazywamy **porównywaniem różnicowym**.'
```

```steps
title: Jak porównać dwie wysokości?
steps:
  - icon: 📏
    text: 'Rysujemy w wyobraźni dwa paski: krótszy ma długość **142**, a dłuższy – **158**.'
  - icon: ✂️
    text: 'Część dłuższego paska (142) pokrywa się z krótszym paskiem. Interesuje nas tylko **wystający kawałek**.'
  - icon: ➖
    text: 'Obliczamy długość wystającego kawałka przez odejmowanie: $158 - 142 = 16$.'
  - title: Dwie strony tego samego wyniku
    text: '158 jest **o 16 większe** od 142, a 142 jest **o 16 mniejsze** od 158.'
done: Jedno odejmowanie daje obie odpowiedzi!
```

## Pułapka słów „więcej” i „mniej”

Wiele osób w szkole stosuje zgubny skrót: widzę w zadaniu słowo „więcej”, więc od razu dodaję; widzę „mniej”, więc od razu odejmuję. **To pułapka!** Przeczytaj uważnie dwa bardzo podobne zdania o Kubie i Mai:

- **Zdanie A:** Kuba ma **34** naklejki. Maja ma **o 12 naklejek więcej** niż Kuba. Ile naklejek ma Maja?
- **Zdanie B:** Kuba ma **34** naklejki – to **o 12 naklejek więcej**, niż ma Maja. Ile naklejek ma Maja?

W obu zdaniach pada słowo **„więcej”**, ale odpowiedzi są zupełnie różne! Dlaczego? Sprawdźmy na paskach!

```scene
model: matematyka/paski-porownania
title: To samo słowo „więcej” – dwa różne paski
caption: Przełącz zdanie A i zdanie B. Zanim wybierzesz działanie, sprawdź, czyj pasek jest dłuższy.
height: 440
params: { tryb: zbuduj, kto1: Kuba, kto2: Maja, a: 34, o: 12, relacja: o-wiecej, szyk: prosty, klocki: false }
controls:
  - id: szyk
    label: Zdanie
    type: choice
    value: prosty
    options:
      - { value: prosty, label: 'A – Maja ma o 12 … niż Kuba' }
      - { value: odwrocony, label: 'B – Kuba ma 34, to o 12 … niż Maja' }
  - id: relacja
    label: Słowo w zdaniu
    type: choice
    value: o-wiecej
    options:
      - { value: o-wiecej, label: więcej }
      - { value: o-mniej, label: mniej }
steps:
  - title: Zdanie A – kto ma więcej?
    text: '„Maja ma o $12$ naklejek więcej niż Kuba”. Dłuższy pasek ma **Maja**: to cały pasek Kuby i jeszcze limonkowy kawałek.'
    state: { szyk: prosty, relacja: o-wiecej, pokaz: 1 }
  - title: Zdanie A – działanie
    text: 'Szukamy dłuższego paska, więc dodajemy: $34 + 12 = 46$ naklejek.'
    state: { szyk: prosty, relacja: o-wiecej, pokaz: 2 }
  - title: Zdanie B – stop!
    text: '„Kuba ma $34$ naklejki – to o $12$ więcej, niż ma Maja”. Znowu słowo „więcej”. Zanim cokolwiek policzysz: czyj pasek jest dłuższy?'
    focus: zdanie
    state: { szyk: odwrocony, relacja: o-wiecej, pokaz: 0 }
  - title: Dłuższy pasek ma Kuba
    text: 'To **Kuba** ma więcej. Pasek Mai jest krótszy o limonkowy kawałek – Maja ma o $12$ **mniej**.'
    state: { szyk: odwrocony, relacja: o-wiecej, pokaz: 1 }
  - title: Zdanie B – działanie
    text: 'Szukamy krótszego paska, więc odejmujemy: $34 - 12 = 22$ naklejki.'
    state: { szyk: odwrocony, relacja: o-wiecej, pokaz: 2 }
  - title: Sprawdzenie
    text: 'Czy $34$ to o $12$ więcej niż $22$? $22 + 12 = 34$ – zgadza się.'
    state: { szyk: odwrocony, relacja: o-wiecej, pokaz: 3 }
  - title: A gdy w zdaniu jest „mniej”?
    text: '„Kuba ma $34$ naklejki – to o $12$ mniej, niż ma Maja”. Słowo „mniej”, a pasek Mai jest dłuższy: $34 + 12 = 46$.'
    state: { szyk: odwrocony, relacja: o-mniej, pokaz: 3 }
parts:
  - id: zdanie
    name: Zdanie z zadania
    text: 'Podkreślone słowo jeszcze nie mówi, jakie działanie wybrać. W zdaniu odwróconym (różowe słowo) prowadzi do działania odwrotnego.'
  - id: pasek1
    name: Pasek Kuby
    text: 'Znana liczba: $34$ naklejki.'
  - id: pasek2
    name: Pasek Mai
    text: 'Szukana liczba. Najpierw ustalamy, czy ten pasek jest dłuższy, czy krótszy od paska Kuby.'
  - id: roznica
    name: Kawałek 12
    text: 'O tyle różnią się paski. Wystaje z paska tej osoby, która ma więcej.'
  - id: dzialanie
    name: Działanie i sprawdzenie
    text: 'Dłuższy pasek – dodajemy. Krótszy pasek – odejmujemy. Sprawdzamy działaniem odwrotnym.'
```

```steps
title: Rozbrajamy zdanie-pułapkę (Zdanie B)
steps:
  - icon: 🛑
    text: 'Zatrzymaj się i zadaj najważniejsze pytanie: **KTO ma dłuższy pasek (więcej naklejek)?**'
  - icon: 👦
    text: 'Czytamy Zdanie B jeszcze raz: „Kuba ma 34 naklejki – to o 12 więcej, niż ma Maja”. Czyli to **Kuba** ma dłuższy pasek (34)!'
  - icon: 👧
    text: 'Skoro Kuba ma więcej, to **Maja musi mieć MNIEJ** niż 34 – dokładnie o 12 mniej.'
  - icon: ➖
    text: 'Liczymy krótszy pasek Mai przez odejmowanie: $34 - 12 = 22$ naklejki!'
  - icon: ✅
    text: 'Sprawdzenie: czy 34 to o 12 więcej niż 22? $22 + 12 = 34$. Zgadza się!'
done: Już się nie dam nabrać!
```

Porównaj oba zdania obok siebie:
- W **Zdaniu A** dłuższy pasek ma Maja → $34 + 12 = 46$ naklejek.
- W **Zdaniu B** dłuższy pasek ma Kuba (34), a Maja ma krótszy → $34 - 12 = 22$ naklejki.

```callout
kind: uwaga
title: Nigdy nie zgaduj działania po jednym słowie!
text: 'Słowo „więcej” może prowadzić do odejmowania, a słowo „mniej” – do dodawania! Zanim wybierzesz znak + albo −, zawsze ustal, **kto ma więcej**, i sprawdź, czy szukasz dłuższego paska (dodajemy), czy krótszego paska (odejmujemy).'
```

```callout
kind: wskazowka
title: Rysuj paski na brudno
text: 'Dwie poziome kreski na marginesie zajmują pięć sekund, a ratują przed najczęstszym błędem w zadaniach tekstowych. Podpisz oba paski imionami i zaznacz znaną liczbę oraz wystającą różnicę.'
```

## Twoja kolej

```match
title: Dopasuj treść zadania do właściwego działania
pairs:
  - { left: 'Ala ma 40 zł, a Filip o 15 zł więcej. Ile ma Filip?', right: '40 + 15' }
  - { left: 'Ala ma 40 zł – to o 15 zł więcej, niż ma Filip. Ile ma Filip?', right: '40 − 15' }
  - { left: 'Ala ma 40 zł – to o 15 zł mniej, niż ma Filip. Ile ma Filip?', right: '40 + 15' }
  - { left: 'Ala ma 40 zł, a Filip 15 zł. O ile więcej ma Ala?', right: '40 − 15' }
```

```reveal
title: Zadanie 1 – muszelki nad morzem
prompt: 'Kasia zebrała 27 muszelek – to o 9 muszelek mniej, niż zebrała Ola. Ile muszelek zebrała Ola? Ile muszelek zebrały obie dziewczynki razem?'
hint: 'Kto zebrał więcej muszelek: Kasia czy Ola? Jeśli Kasia ma o 9 mniej, to pasek Oli jest dłuższy czy krótszy?'
answer: |
  1. Kasia ma **mniej** muszelek niż Ola, więc Ola ma dłuższy pasek – o 9 więcej:
     $27 + 9 = 36$ muszelek.
  2. Obie razem zebrały:
     $27 + 36 = 63$ muszelki.
  Sprawdzenie: czy 27 to o 9 mniej niż 36? $36 - 9 = 27$. Zgadza się!
```

```reveal
title: Zadanie 2 – trzy dni w muzeum
prompt: 'W poniedziałek muzeum odwiedziło 340 osób. We wtorek było o 85 osób mniej niż w poniedziałek, a w środę o 120 osób więcej niż we wtorek. O ile więcej osób odwiedziło muzeum w środę niż w poniedziałek?'
hint: 'Oblicz po kolei liczbę zwiedzających we wtorek i w środę, a potem porównaj środę z poniedziałkiem.'
answer: |
  - Poniedziałek: **340** osób.
  - Wtorek: $340 - 85 = 255$ osób.
  - Środa: $255 + 120 = 375$ osób.
  - Różnica między środą a poniedziałkiem: $375 - 340 = 35$ osób.

  W środę muzeum odwiedziło o **35 osób więcej** niż w poniedziałek.
  *(Ciekawostka: można to też zauważyć od razu bez liczby 340! Najpierw ubyło 85, potem przybyło 120, czyli zmiana to $120 - 85 = 35$ osób na plus!)*
```

```reveal
title: Zadanie 3 – zagadka o wieku
prompt: 'Tata ma 39 lat, a Filip ma 11 lat. (a) O ile lat tata jest starszy od Filipa? (b) O ile lat tata będzie starszy od Filipa za 10 lat?'
hint: 'Za 10 lat obaj będą o 10 lat starsi – czy pasek różnicy zmieni swoją długość?'
answer: |
  - (a) Różnica wieku teraz: $39 - 11 = 28$ lat. Tata jest starszy o **28 lat**.
  - (b) Za 10 lat tata będzie miał $39 + 10 = 49$ lat, a Filip $11 + 10 = 21$ lat. Różnica: $49 - 21 = 28$ lat.
  Tata nadal będzie starszy o **28 lat**! Jeśli obie liczby powiększymy o tyle samo, ich różnica w ogóle się nie zmienia.
```

## Sprawdź się

```quiz
title: O ile więcej? O ile mniej?
questions:
  - question: 'O ile liczba 512 jest większa od liczby 348?'
    options:
      - text: 'o 164'
        correct: true
      - text: 'o 860'
        feedback: 'Pytanie „o ile większa” oznacza różnicę (odejmowanie), nie sumę.'
      - text: 'o 236'
        feedback: 'Uwaga na rozmienianie przy odejmowaniu 512 − 348!'
      - text: 'o 174'
        feedback: 'Sprawdź dodawaniem: 174 + 348 = 522, to za dużo o 10.'
    explanation: 'Odejmujemy mniejszą od większej: 512 − 348 = 164.'
  - question: 'Plecak kosztuje 135 zł – to o 28 zł więcej niż kosztuje piórnik. Ile kosztuje piórnik?'
    options:
      - text: '107 zł'
        correct: true
      - text: '163 zł'
        feedback: 'Uwaga na pułapkę! To plecak jest droższy (135 zł), więc piórnik musi być tańszy.'
      - text: '117 zł'
        feedback: 'Sprawdź dodawaniem: 117 + 28 = 145 ≠ 135.'
      - text: '103 zł'
    explanation: 'Plecak jest droższy o 28 zł, więc piórnik jest tańszy o 28 zł: 135 − 28 = 107 zł.'
  - question: 'Rower kosztuje 790 zł – to o 160 zł mniej, niż kosztuje hulajnoga elektryczna. Ile kosztuje hulajnoga?'
    options:
      - text: '950 zł'
        correct: true
      - text: '630 zł'
        feedback: 'Skoro rower kosztuje mniej niż hulajnoga, to hulajnoga musi być droższa od 790 zł!'
      - text: '850 zł'
        feedback: '790 + 160 = 790 + 100 + 60 = 950.'
      - text: '940 zł'
    explanation: 'Hulajnoga jest droższa od roweru o 160 zł: 790 + 160 = 950 zł.'
  - question: 'Liczba o 47 mniejsza od 215 to…'
    options:
      - text: '168'
        correct: true
      - text: '262'
        feedback: 'Szukamy liczby mniejszej od 215, więc odejmujemy.'
      - text: '178'
        feedback: 'Sprawdź: 178 + 47 = 225.'
      - text: '162'
    explanation: '215 − 47 = 215 − 50 + 3 = 165 + 3 = 168.'
  - question: 'Które zdanie znaczy dokładnie to samo, co „Rzeka A jest o 120 km dłuższa od rzeki B”?'
    options:
      - text: 'Rzeka B jest o 120 km krótsza od rzeki A.'
        correct: true
      - text: 'Rzeka A ma długość 120 km.'
        feedback: '120 km to różnica długości, a nie długość rzeki A.'
      - text: 'Obie rzeki mają razem 120 km.'
      - text: 'Rzeka B jest o 120 km dłuższa od rzeki A.'
        feedback: 'To zdanie odwraca, która rzeka jest dłuższa.'
    explanation: 'Jeśli A jest o 120 km dłuższa od B, to B jest o 120 km krótsza od A.'
```

## Podsumowanie

- Pytania **„o ile więcej?”** i **„o ile mniej?”** oznaczają **porównywanie różnicowe**: zawsze odejmujemy liczbę mniejszą od większej.
- Dwa zdania: „A jest o 16 większe od B” oraz „B jest o 16 mniejsze od A” mówią dokładnie to samo.
- Nie zgaduj działania po samym słowie „więcej” lub „mniej”. Najpierw sprawdź (najlepiej na prostym **schemacie paskowym**), która wielkość jest większa, a która mniejsza.
- Jeśli do obu liczb dodamy tyle samo (albo od obu odejmiemy tyle samo), ich różnica się nie zmienia.
