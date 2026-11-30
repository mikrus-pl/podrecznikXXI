---
title: 'Rysujemy cyrklem: promień, średnica, cięciwa'
requirements: ["kl4-6.4.6"]
minutes: 45
status: szkic
goals:
  - narysujesz cyrklem dokładny okrąg o podanym promieniu lub średnicy,
  - wskażesz i narysujesz w okręgu promień, cięciwę oraz średnicę,
  - wykorzystasz zależność między promieniem a średnicą w obliczeniach i zadaniach praktycznych.
keywords: [cyrkiel, promień, średnica, cięciwa, okrąg, koło]
---

## Jak poskromić cyrkiel?

Na boisku do narysowania okręgu wystarczył sznurek i kreda. W zeszycie rolę ręki trzymającej środek przejmuje metalowa igła **cyrkla**, a rolę kredy na napiętym sznurku – jego grafit.

Początkowo cyrkiel potrafi się ślizgać po kartce albo rozjeżdżać w połowie kółka. Zobacz pięć prostych zasad, dzięki którym Twoje okręgi wyjdą idealnie równe już od pierwszej próby.

```scene
model: matematyka/kolo-i-okrag
title: Cyrkiel z góry
caption: Ustaw rozwartość cyrkla na linijce, a potem obróć cyrkiel wokół igły (suwakiem albo przeciągając grafit).
height: 440
params: { tryb: cyrkiel }
controls:
  - { id: rozwartosc, label: Rozwartość cyrkla, type: slider, min: 1, max: 4.5, step: 0.5, value: 3, unit: cm }
  - { id: obrot, label: Obrót cyrkla, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
steps:
  - title: Igła w punkcie S
    text: 'Igła cyrkla stoi w punkcie $S$ – to będzie **środek** okręgu.'
    focus: srodek
    state: { rozwartosc: 3, obrot: 0 }
  - title: Rozwartość na linijce
    text: 'Igła przy **zerze** linijki, grafit przy kresce **3**. Rozwartość cyrkla to **promień**: $r = 3\text{ cm}$.'
    focus: linijka
    state: { rozwartosc: 3, obrot: 0 }
  - title: Obracamy za główkę
    text: 'Trzymamy cyrkiel za główkę i obracamy go wokół igły. Rozwartość się nie zmienia.'
    focus: cyrkiel
    state: { rozwartosc: 3, obrot: 200 }
  - title: Pełny obrót
    text: 'Po pełnym obrocie mamy okrąg o promieniu 3 cm. Każdy jego punkt jest 3 cm od $S$.'
    state: { rozwartosc: 3, obrot: 360 }
  - title: Większa rozwartość
    text: 'Szerzej rozstawione nóżki – większy promień, większy okrąg. Ustaw suwak i narysuj swój okrąg.'
    state: { rozwartosc: 4.5, obrot: 360 }
parts:
  - id: cyrkiel
    name: Cyrkiel
    text: 'Igła trzyma środek, grafit rysuje. Odległość między nimi to promień.'
  - id: linijka
    name: Linijka
    text: 'Igłę przykładamy do **zera**, grafit do kreski z długością promienia.'
  - id: srodek
    name: Środek S
    text: 'Miejsce wbicia igły.'
  - id: okrag
    name: Okrąg
    text: 'Linia narysowana grafitem – wszystkie jej punkty są tak samo daleko od $S$.'
```

```steps
title: Rysujemy dokładny okrąg cyrklem
steps:
  - icon: '📓'
    text: 'Podłóż pod kartkę drugi zeszyt albo grubszą podkładkę – igła cyrkla wbije się delikatnie w papier i nie będzie się ślizgać.'
  - icon: '📍'
    text: 'Zaznacz ołówkiem punkt $S$ – to będzie środek okręgu. Przyłóż igłę cyrkla do zera na linijce i rozstaw nóżki na żądaną długość **promienia**.'
  - icon: '☝️'
    text: 'Wbij igłę dokładnie w punkt $S$. Złap cyrkiel **za samą górną główkę** (uchwyt) – nigdy za nóżki, bo łatwo zmienić rozstaw!'
  - icon: '🔄'
    text: 'Lekko pochyl cyrkiel w stronę, w którą rysujesz, i płynnym ruchem palców zakreśl pełny obrót dookoła środka $S$.'
  - title: Gotowe!
    text: 'Sprawdź linijką, czy odległość od środka $S$ do dowolnego miejsca na narysowanej linii zgadza się z wybranym promieniem.'
```

## Trzy ważne odcinki: promień, cięciwa i średnica

Gdy masz już narysowany okrąg o środku $S$, możesz poprowadzić w nim różne odcinki. Trzy z nich mają specjalne nazwy i ważne zadania w geometrii.

Wyobraź sobie koło rowerowe oraz okrągłą pizzę:

- **Promień ($r$)** działa jak **szprycha w kole roweru** – łączy środek $S$ z dowolnym punktem na okręgu. Każdy okrąg ma nieskończenie wiele promieni i **wszystkie mają taką samą długość**.
- **Cięciwa** przypomina **linkę napiętą w łuku do strzelania** – łączy **dwa dowolne punkty leżące na okręgu**. Może być bardzo krótka (gdy końce leżą tuż obok siebie) albo coraz dłuższa, gdy odsuwamy jej końce od siebie.
- **Średnica ($d$)** to cięcie nożem dokładnie przez sam **środek** pizzy! Łączy dwa punkty leżące na okręgu i **przechodzi przez środek $S$**.

```callout
kind: definicja
title: Promień, cięciwa, średnica
text: '**Promień** to odcinek łączący środek okręgu z punktem na okręgu. **Cięciwa** to odcinek łączący dwa punkty leżące na okręgu. **Średnica** to cięciwa przechodząca przez środek okręgu.'
```

## Dlaczego średnica jest najdłuższą cięciwą i równa się dwóm promieniom?

```scene
model: matematyka/kolo-i-okrag
title: Przesuwana cięciwa
caption: Przeciągnij zieloną cięciwę w górę albo w dół (albo użyj suwaka). Patrz, jak zmienia się jej długość.
height: 440
params: { tryb: cieciwa, r: 4 }
controls:
  - { id: h, label: Odległość cięciwy od środka, type: slider, min: 0, max: 3.8, step: 0.2, value: 3.2, unit: cm }
  - { id: promienie, label: Promienie do końców, type: toggle, value: false }
steps:
  - title: Krótka cięciwa
    text: 'Cięciwa $AB$ blisko brzegu jest krótka. Jej oba końce leżą na okręgu.'
    focus: cieciwa
    state: { h: 3.6, promienie: false }
  - title: Bliżej środka
    text: 'Przesuwamy cięciwę w stronę środka $S$ – robi się coraz dłuższa. Przerywana linia to średnica, z którą ją porównujemy.'
    state: { h: 2.4, promienie: false }
  - title: Jeszcze bliżej
    text: 'Cięciwa prawie dogania średnicę, ale nadal jest krótsza.'
    state: { h: 1.2, promienie: false }
  - title: Przez środek
    text: 'Cięciwa przechodzi przez $S$ – to **średnica**. Dłuższej cięciwy nie ma!'
    focus: cieciwa
    state: { h: 0, promienie: false }
  - title: Dwa promienie
    text: 'Średnica to dwa promienie w jednej linii: $d = r + r = 2 \cdot r = 8\text{ cm}$.'
    focus: promien
    state: { h: 0, promienie: true }
  - title: Ominąć środek
    text: 'Każda inna cięciwa omija środek bokiem. Promienie $SA$ i $SB$ tworzą wtedy „daszek”, a cięciwa jest krótsza niż $r + r$.'
    state: { h: 2, promienie: true }
parts:
  - id: cieciwa
    name: Cięciwa AB
    text: 'Odcinek łączący dwa punkty okręgu. Najdłuższa jest wtedy, gdy przechodzi przez środek.'
  - id: srednica
    name: Średnica dla porównania
    text: 'Przerywana linia przez środek. Rzut cięciwy na nią jest zawsze krótszy.'
  - id: promien
    name: Promienie
    text: 'Odcinki od środka do końców cięciwy – każdy ma długość $r$.'
  - id: srodek
    name: Środek S
    text: 'Gdy cięciwa przez niego przechodzi, jest średnicą.'
```

Spójrz na średnicę $AB$ przechodzącą przez środek $S$. Podziel ją wzrokiem dokładnie w punkcie $S$:

- od brzegu $A$ do środka $S$ biegnie jeden promień (długość $r$),
- od środka $S$ prosto do przeciwległego brzegu $B$ biegnie drugi promień (długość $r$).

Oba promienie leżą na jednej prostej i składają się w jeden odcinek! Dlatego długość średnicy $d$ jest zawsze **dokładnie dwa razy większa** od długości promienia $r$:

$$
d = 2 \cdot r \qquad \text{oraz} \qquad r = d : 2
$$

A dlaczego żadna inna cięciwa nie może być dłuższa od średnicy? Wyobraź sobie, że kroisz okrągłą pizzę prostym cięciem noża: cięcie z brzegu jest krótkie, a im bliżej środka kroisz, tym dłuższy odcinek powstaje. Najdłuższe cięcie przechodzi dokładnie przez sam środek! Każda inna cięciwa omija środek „bokiem”, więc jest krótsza niż dwa promienie ułożone w jednej linii.

```callout
kind: zapamietaj
title: Związek między promieniem, średnicą i cięciwą
text: '**Średnica to najdłuższa cięciwa okręgu** i zawsze ma długość równą dwóm promieniom: $d = 2 \cdot r$. Każda średnica jest cięciwą, ale nie każda cięciwa jest średnicą!'
```

## Pułapka z rozstawem cyrkla!

Dawid dostał polecenie: *Narysuj okrąg o średnicy 8 cm*. Rozstawił nóżki cyrkla na 8 cm i narysował wielki okrąg, który prawie nie zmieścił się w zeszycie! Gdzie popełnił błąd?

```scene
model: matematyka/kolo-i-okrag
title: Pułapka Dawida
caption: Zadanie – okrąg o średnicy 8 cm. Ustaw rozwartość cyrkla i obróć go.
height: 440
params: { tryb: cyrkiel, srednica: 8 }
controls:
  - { id: rozwartosc, label: Rozwartość cyrkla, type: slider, min: 1, max: 8, step: 0.5, value: 8, unit: cm }
  - { id: obrot, label: Obrót cyrkla, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
steps:
  - title: Rozwartość 8 cm
    text: 'Dawid rozstawił cyrkiel na **8 cm**. Grafit wylądował daleko poza kartką!'
    state: { rozwartosc: 8, obrot: 0 }
  - title: Za duży okrąg
    text: 'Rozwartość to **promień**. Okrąg o promieniu 8 cm ma średnicę aż **16 cm**.'
    state: { rozwartosc: 8, obrot: 360 }
  - title: Dzielimy przez 2
    text: 'Średnica 8 cm, więc promień $8\text{ cm} : 2 = 4\text{ cm}$. Tyle ustawiamy na linijce.'
    focus: linijka
    state: { rozwartosc: 4, obrot: 0 }
  - title: Dobry okrąg
    text: 'Okrąg o promieniu 4 cm ma średnicę $2 \cdot 4\text{ cm} = 8\text{ cm}$ – dokładnie tyle, ile w poleceniu.'
    state: { rozwartosc: 4, obrot: 360 }
parts:
  - id: linijka
    name: Linijka
    text: 'Odmierzamy na niej **promień**, nie średnicę.'
  - id: cyrkiel
    name: Cyrkiel
    text: 'Odległość igły od grafitu to promień rysowanego okręgu.'
  - id: okrag
    name: Okrąg
    text: 'Różowy, gdy rozwartość równa się średnicy z polecenia – wtedy okrąg jest dwa razy za duży.'
```

```callout
kind: uwaga
title: Rozstaw cyrkla to zawsze promień!
text: 'Odległość między igłą a grafitem cyrkla to **promień**, a nie średnica. Gdy w zadaniu podano **średnicę**, najpierw podziel ją przez 2, a dopiero potem odmierz wynik na linijce! Dla średnicy 8 cm rozstaw cyrkla wynosi $8\text{ cm} : 2 = 4\text{ cm}$.'
```

## Twoja kolej

Połącz pojęcie lub opis okręgu z właściwą odpowiedzią.

```match
title: Promień, średnica, cięciwa i cyrkiel
pairs:
  - { left: 'odcinek od środka S do punktu na okręgu', right: 'promień' }
  - { left: 'odcinek łączący dwa dowolne punkty na okręgu', right: 'cięciwa' }
  - { left: 'najdłuższa cięciwa przechodząca przez środek S', right: 'średnica' }
  - { left: 'okrąg o średnicy 10 cm', right: 'rozstaw cyrkla równy 5 cm' }
  - { left: 'okrąg o promieniu 6 cm', right: 'najdłuższa cięciwa ma 12 cm' }
  - { left: 'miejsce wbicia igły cyrkla', right: 'środek okręgu S' }
```

Ułóż opisane okręgi od najmniejszego do największego. Zamień wszystko najpierw na promień w milimetrach!

```order
title: Od najmniejszego do największego okręgu
task: Uporządkuj okręgi od najmniejszego do największego.
items:
  - 'Okrąg o promieniu 25 mm'
  - 'Okrąg o średnicy 6 cm'
  - 'Okrąg o promieniu 35 mm'
  - 'Okrąg o średnicy 8 cm'
  - 'Okrąg o promieniu 5 cm'
```

```reveal
title: Zadanie 1 – pudełko na pizzę
prompt: Pizzeria piecze okrągłą pizzę o promieniu 16 cm i pakuje ją w kwadratowe pudełko, w którym pizza dotyka wszystkich czterech ścianek. Jaki jest bok tego pudełka i ile wynosi jego obwód?
hint: Szerokość całej pizzy od brzegu do brzegu to jej średnica!
steps:
  - label: 'Krok 1 – Obliczamy średnicę pizzy (bok pudełka)'
    text: 'Szerokość pizzy to jej średnica $d$, czyli dwa promienie.'
    eq: '2 \cdot 16\text{ cm} = 32\text{ cm}'
    op: 'Obliczamy obwód kwadratowego pudełka'
    why: 'Pizza dotyka wszystkich czterech ścianek, więc bok kwadratowego pudełka ma długość $32\text{ cm}$, a kwadrat ma $4$ równe boki.'
  - label: 'Krok 2 – Obliczamy obwód pudełka'
    eq: '4 \cdot 32\text{ cm} = 128\text{ cm}'
result: 'Bok pudełka ma długość **$32\text{ cm}$**, a jego obwód wynosi **$128\text{ cm}$**.'
```

```reveal
title: Zadanie 2 – dwa stykające się okręgi
prompt: Emilia narysowała dwa okręgi, które dotykają się zewnętrznymi brzegami dokładnie w jednym punkcie (jak koła okularów). Pierwszy ma środek $A$ i promień 3 cm, a drugi ma środek $B$ i średnicę 8 cm. Jaka jest odległość między środkami $A$ i $B$?
hint: Aby dojść od środka $A$ do środka $B$, przechodzisz najpierw przez promień pierwszego okręgu do punktu styku, a potem przez promień drugiego okręgu!
steps:
  - label: 'Krok 1 – Promień drugiego okręgu ($r_2$)'
    text: 'Pierwszy okrąg ma promień $r_1 = 3\text{ cm}$. Dla drugiego znamy średnicę $8\text{ cm}$, więc dzielimy ją przez $2$.'
    eq: '8\text{ cm} : 2 = 4\text{ cm}'
    op: 'Dodajemy oba promienie'
    why: 'Droga od środka $A$ do punktu styku ma długość $r_1$, a od punktu styku do środka $B$ ma długość $r_2$.'
  - label: 'Krok 2 – Odległość między środkami $A$ i $B$'
    eq: '3\text{ cm} + 4\text{ cm} = 7\text{ cm}'
result: 'Odległość między środkami $A$ i $B$ wynosi **$7\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – pomyśl dokładnie
prompt: Czy promień okręgu jest cięciwą? Uzasadnij swoją odpowiedź jednym krótkim zdaniem.
hint: Sprawdź, gdzie muszą leżeć oba końce cięciwy, a gdzie leżą końce promienia!
answer: '**Nie**, promień nie jest cięciwą. Cięciwa musi mieć **oba końce na okręgu**, natomiast jeden z końców promienia to środek $S$, który nie leży na okręgu.'
```

## Sprawdź się

```quiz
title: Promień, średnica i cięciwa
questions:
  - question: Chcesz narysować cyrklem okrąg o średnicy 14 cm. Na ile centymetrów rozstawisz nóżki cyrkla?
    options:
      - text: '7 cm'
        correct: true
      - text: '14 cm'
        feedback: Gdy rozstawisz nóżki na 14 cm, promień wyniesie 14 cm, a średnica aż 28 cm!
      - text: '28 cm'
        feedback: Rozstaw cyrkla to połowa średnicy, nie jej podwojenie.
      - text: '4 cm'
    explanation: 'Rozstaw cyrkla to promień, czyli połowa średnicy: $14\text{ cm} : 2 = 7\text{ cm}$.'
  - question: Okrąg ma promień 9 cm. Jaka jest długość najdłuższej cięciwy, jaką można w nim narysować?
    options:
      - text: '18 cm'
        correct: true
      - text: '9 cm'
        feedback: 9 cm to promień; najdłuższa cięciwa to średnica, czyli dwa promienie.
      - text: '4 cm 5 mm'
      - text: '36 cm'
  - question: Odcinek $MN$ łączy dwa punkty leżące na okręgu, ale nie przechodzi przez środek $S$. Jak nazywa się ten odcinek?
    options:
      - text: Cięciwa (niebędąca średnicą)
        correct: true
      - text: Średnica
        feedback: Średnica musi przechodzić przez środek okręgu.
      - text: Promień
        feedback: Promień łączy środek z jednym punktem na okręgu.
      - text: Przekątna
  - question: W okręgu o promieniu 5 cm narysowano cięciwę $KL$. Która z poniższych długości NIE jest możliwa dla odcinka $KL$?
    options:
      - text: '11 cm'
        correct: true
      - text: '10 cm'
        feedback: 10 cm to długość średnicy – taka cięciwa jest jak najbardziej możliwa!
      - text: '8 cm'
        feedback: Każda długość mniejsza niż średnica (10 cm) jest możliwa.
      - text: '3 cm'
    explanation: 'Najdłuższa możliwa cięciwa to średnica o długości $2 \cdot 5\text{ cm} = 10\text{ cm}$. Cięciwa o długości 11 cm nie zmieści się w tym okręgu.'
  - question: Zaznacz wszystkie zdania prawdziwe.
    multiple: true
    options:
      - text: Każda średnica okręgu jest cięciwą.
        correct: true
      - text: Wszystkie promienie jednego okręgu mają tę samą długość.
        correct: true
      - text: Średnica okręgu jest dwa razy dłuższa od promienia.
        correct: true
      - text: Promień jest szczególnym rodzajem cięciwy.
        feedback: Jeden koniec promienia leży w środku okręgu, a cięciwa ma oba końce na okręgu.
```

## Podsumowanie

- Rozstaw nóżek **cyrkla** wyznacza zawsze **promień** okręgu – gdy znasz średnicę, najpierw podziel ją przez 2.
- **Promień ($r$)** łączy środek okręgu z punktem na okręgu; wszystkie promienie danego okręgu są równe.
- **Cięciwa** łączy dwa dowolne punkty na okręgu.
- **Średnica ($d$)** to cięciwa przechodząca przez środek okręgu – jest **najdłuższą cięciwą** i spełnia zależność $d = 2 \cdot r$.
- Promień **nie jest** cięciwą, bo jego jeden koniec leży w środku okręgu, a nie na brzegu.
