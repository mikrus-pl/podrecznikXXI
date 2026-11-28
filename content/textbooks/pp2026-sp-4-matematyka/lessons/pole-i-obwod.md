---
title: 'Pole a obwód – dwie różne miary'
requirements: ["kl4-6.4.14", "kl4-6.4.15", "kl4-6.6.3.a"]
minutes: 45
status: szkic
goals:
  - odróżnisz pole od obwodu w sytuacjach z codziennego życia i dobierzesz właściwą jednostkę,
  - odkryjesz na przykładach, że figury o tym samym obwodzie mogą mieć zupełnie różne pola,
  - przekonasz się, że figury o tym samym polu mogą mieć bardzo różne obwody.
keywords: [pole a obwód, płot i trawnik, ten sam obwód różne pola, to samo pole różne obwody, maksymalne pole]
---

## Płot a trawnik – dwie różne wizyty w sklepie

Bartek i jego tata urządzają w ogrodzie prostokątny trawnik o wymiarach **$6\text{ m}$ na $4\text{ m}$**. Przed wyjazdem do sklepu ogrodniczego zapisują dwie rzeczy na liście zakupów:

1. **Siatka na płot dookoła trawnika** – ile metrów bieżących siatki trzeba kupić?
   Obchodzimy brzeg dookoła: $6 + 4 + 6 + 4 = \mathbf{20\text{ m}}$. To jest **obwód**!
2. **Trawa w rolkach do wyłożenia całego środka** – ile metrów kwadratowych trawy potrzeba?
   Pokrywamy wnętrze kwadratami: $6 \cdot 4 = \mathbf{24\text{ m}^2}$. To jest **pole**!

Płot i trawnik opisują ten sam ogródek, ale mierzą **dwie zupełnie różne rzeczy**: płot idzie **po brzegu**, a trawa wypełnia **wnętrze**.

| cecha | **Obwód** (płot, ramka, listwa) | **Pole** (trawnik, szyba, podłoga) |
|---|---|---|
| co mierzy? | długość **brzegu** (linii dookoła figury) | wielkość **wnętrza** (powierzchni figury) |
| jak liczymy dla prostokąta $a \times b$? | dodajemy boki: $2 \cdot a + 2 \cdot b$ | mnożymy sąsiednie boki: $a \cdot b$ |
| jakie jednostki? | jednostki **długości**: $\text{mm}, \text{cm}, \text{dm}, \text{m}, \text{km}$ | jednostki **pola**: $\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2, \text{km}^2$ |
| przykład z pokoju | listwy przypodłogowe wokół ścian | panele lub wykładzina na podłodze |

## Eksperyment 1: ten sam płot, a zupełnie inne trawniki!

Wyobraź sobie, że masz dokładnie **$16\text{ m}$ siatki** i chcesz zbudować prostokątny wybieg dla królików (o bokach wyrażonych w pełnych metrach). Każdy wybieg ma dokładnie taki sam obwód ($16\text{ m}$), więc suma dwóch sąsiednich boków (długości i szerokości) musi wynosić połowę obwodu, czyli **$8\text{ m}$**. Sprawdź, ile miejsca do biegania dostaną króliki przy różnych kształtach!

```steps
title: 16 metrów płotu – cztery różne wybiegi
steps:
  - icon: 📏
    text: '**Wybieg 7 m × 1 m:** bardzo długi, wąski korytarz. Obwód: $2 \cdot 7 + 2 \cdot 1 = 16\text{ m}$. Pole: $7 \cdot 1 = \mathbf{7\text{ m}^2}$.'
  - icon: 🌿
    text: '**Wybieg 6 m × 2 m:** trochę szerszy. Obwód nadal $16\text{ m}$, ale pole rośnie aż do $6 \cdot 2 = \mathbf{12\text{ m}^2}$!'
  - icon: 🐇
    text: '**Wybieg 5 m × 3 m:** jeszcze wygodniejszy. Obwód nadal $16\text{ m}$, a pole to już $5 \cdot 3 = \mathbf{15\text{ m}^2}$.'
  - icon: 🏆
    text: '**Wybieg 4 m × 4 m (kwadrat!):** ten sam płot $16\text{ m}$, a pole wynosi aż $4 \cdot 4 = \mathbf{16\text{ m}^2}$ – ponad dwa razy więcej niż w wąskim korytarzu!'
  - title: Wielkie odkrycie
    text: 'Ten sam obwód może zamykać **bardzo różne pola**! Wśród prostokątów o ustalonym obwodzie **największe pole ma kwadrat**.'
done: Króliki wybierają kwadrat!
```

## Eksperyment 2: ten sam trawnik, a ile potrzeba płotu?

A teraz odwróćmy sytuację! Pola kupiła dokładnie **$12$ kwadratowych płytek** po $1\text{ m}^2$ każda i chce ułożyć z nich prostokątny placyk, a potem ogrodzić go niskim płotkiem. Pole zawsze będzie równe **$12\text{ m}^2$**, ale ile płotka zużyje Pola?

| wymiary prostokąta | pole | obwód (długość płotka) |
|---|---|---|
| $12\text{ m} \times 1\text{ m}$ (bardzo wąski pasek) | $12\text{ m}^2$ | $2 \cdot 12 + 2 \cdot 1 = \mathbf{26\text{ m}}$ |
| $6\text{ m} \times 2\text{ m}$ | $12\text{ m}^2$ | $2 \cdot 6 + 2 \cdot 2 = \mathbf{16\text{ m}}$ |
| $4\text{ m} \times 3\text{ m}$ (najbardziej zbliżony do kwadratu) | $12\text{ m}^2$ | $2 \cdot 4 + 2 \cdot 3 = \mathbf{14\text{ m}}$ |

Zobacz, jaka ogromna różnica! Wąski pasek $12 \times 1$ ma **takie samo pole**, ale wymaga prawie **dwa razy dłuższego płotu** ($26\text{ m}$ zamiast $14\text{ m}$) niż zwarty prostokąt $4 \times 3$.

```callout
kind: uwaga
title: Najczęstszy mit do obalenia!
text: '**Większy obwód wcale nie oznacza większego pola!** Na przykład prostokąt $10\text{ m} \times 1\text{ m}$ ma duży obwód ($22\text{ m}$), a małe pole ($10\text{ m}^2$). Tymczasem kwadrat $4\text{ m} \times 4\text{ m}$ ma mniejszy obwód ($16\text{ m}$), a znacznie większe pole ($16\text{ m}^2$!).'
```

## Zagadka wyciętego narożnika

Wyobraź sobie kwadratową kartkę o boku $5\text{ cm}$. Jej pole wynosi $25\text{ cm}^2$, a obwód $20\text{ cm}$. Teraz wytnij nożyczkami w prawym górnym rogu mały kwadracik o boku $2\text{ cm}$.

Co stało się z **polem**? Oczywiście **zmalało** o wycięty kawałek: $25 - 4 = 21\text{ cm}^2$.

A co stało się z **obwodem**? Uważaj! Dwa odcięte kawałki brzegu (górny długości $2\text{ cm}$ i prawy długości $2\text{ cm}$) zniknęły z zewnątrz, ale dokładnie na ich miejsce pojawiły się **dwa nowe boki w środku wnęki** – też długości $2\text{ cm}$ i $2\text{ cm}$! Sprawdź sumę wszystkich sześciu boków nowej figury:

$$5 + 5 + 3 + 2 + 2 + 3 = \mathbf{20\text{ cm}}$$

Pole zmalało, a **obwód nie zmienił się ani o milimetr**! Niesamowite, prawda?

## Pole czy obwód? Sprawdź intuicję!

```match
title: Co trzeba obliczyć w każdej sytuacji – pole czy obwód?
pairs:
  - { left: 'ile metrów koronki obszyć dookoła obrusu', right: 'obwód' }
  - { left: 'ile puszek farby kupić na pomalowanie ściany', right: 'pole' }
  - { left: 'jak długi łańcuch lampek zawiesić wzdłuż krawędzi okna', right: 'obwód' }
  - { left: 'jak dużą szybę zamówić do rozbitego okna', right: 'pole' }
  - { left: 'ile kafelków położyć na podłodze w łazience', right: 'pole' }
  - { left: 'ile metrów listwy przybić przy podłodze wokół pokoju', right: 'obwód' }
```

## Zadania z rozumowaniem

```reveal
title: Zadanie 1 – która działka ma większe pole, a która dłuższy płot?
prompt: 'Działka A ma wymiary 20 m na 5 m. Działka B to kwadrat o boku 11 m. Która działka ma większy obwód (wymaga dłuższego płotu), a która ma większe pole?'
hint: Oblicz osobno obwód i pole dla działki A oraz dla działki B, a potem porównaj wyniki.
answer: |
  **Działka A ($20\text{ m} \times 5\text{ m}$):** obwód $= 2 \cdot 20 + 2 \cdot 5 = 50\text{ m}$, pole $= 20 \cdot 5 = 100\text{ m}^2$.  
  **Działka B ($11\text{ m} \times 11\text{ m}$):** obwód $= 4 \cdot 11 = 44\text{ m}$, pole $= 11 \cdot 11 = 121\text{ m}^2$.  
  **Wniosek:** Działka A wymaga **dłuższego płotu** ($50\text{ m} > 44\text{ m}$), ale to działka B ma **większe pole** ($121\text{ m}^2 > 100\text{ m}^2$)!
```

```reveal
title: Zadanie 2 – maksymalne pole z 20 m sznurka
prompt: 'Masz sznurek długości 20 m i chcesz wyznaczyć na plaży prostokątne boisko o bokach będących liczbami naturalnymi (w metrach). Jakie wymiary wybrać, aby boisko miało jak największe pole? A jakie dadzą najmniejsze pole?'
hint: 'Połowa obwodu to $20 : 2 = 10\text{ m}$ – tyle musi wynosić suma długości i szerokości. Wypisz pary liczb, które dają w sumie $10$.'
answer: |
  Pary boków o sumie $10\text{ m}$ to: $9 \times 1$ (pole $9\text{ m}^2$), $8 \times 2$ (pole $16\text{ m}^2$), $7 \times 3$ (pole $21\text{ m}^2$), $6 \times 4$ (pole $24\text{ m}^2$) oraz $5 \times 5$ (pole $25\text{ m}^2$).  
  **Największe pole ($25\text{ m}^2$)** daje kwadrat **$5\text{ m} \times 5\text{ m}$**.  
  **Najmniejsze pole ($9\text{ m}^2$)** daje wąski pasek **$9\text{ m} \times 1\text{ m}$**.
```

```reveal
title: Zadanie 3 – z obwodu do pola kwadratu
prompt: 'Kwadratowy serwetnik ma obwód równy 36 cm. Ile wynosi jego pole?'
hint: Najpierw z obwodu kwadratu oblicz długość jednego boku, a dopiero potem jego pole.
answer: |
  Kwadrat ma $4$ równe boki, więc jeden bok ma długość $36 : 4 = 9\text{ cm}$.  
  Teraz liczymy pole kwadratu: $P = 9\text{ cm} \cdot 9\text{ cm} = \mathbf{81\text{ cm}^2}$.
```

## Sprawdź się

```quiz
title: Pole a obwód – pięć pytań
questions:
  - question: 'Prostokąt ma boki $8\text{ cm}$ i $3\text{ cm}$. Ile wynoszą jego obwód i pole?'
    options:
      - text: 'obwód $22\text{ cm}$, pole $24\text{ cm}^2$'
        correct: true
      - text: 'obwód $24\text{ cm}$, pole $22\text{ cm}^2$'
        feedback: Zamieniono pole z obwodem! Obwód to suma boków ($8+3+8+3$), a pole to iloczyn ($8 \cdot 3$).
      - text: 'obwód $11\text{ cm}$, pole $24\text{ cm}^2$'
        feedback: '$8 + 3 = 11\text{ cm}$ to tylko połowa obwodu (dwa boki z czterech).'
      - text: 'obwód $22\text{ cm}^2$, pole $24\text{ cm}$'
        feedback: Spójrz na jednostki – obwód mierzymy w $\text{cm}$, a pole w $\text{cm}^2$!
  - question: Które zdanie jest prawdziwe?
    options:
      - text: Dwa prostokąty o takim samym obwodzie mogą mieć różne pola.
        correct: true
      - text: Jeśli dwa prostokąty mają ten sam obwód, to zawsze mają takie samo pole.
        feedback: 'Pamiętasz wybieg dla królików? $7 \times 1$ i $4 \times 4$ mają obwód $16$, ale pola $7$ i $16$!'
      - text: Jeśli prostokąt ma większy obwód, to zawsze ma też większe pole.
        feedback: 'Nie zawsze! Na przykład $10 \times 1$ ma obwód $22$ i pole $10$, a kwadrat $4 \times 4$ ma obwód $16$ i pole $16$.'
      - text: Pole i obwód zawsze wyrażamy w tej samej jednostce.
  - question: 'Z 16 jednakowych kwadratów $1\text{ cm}^2$ ułożono dwa prostokąty: $16\text{ cm} \times 1\text{ cm}$ oraz $4\text{ cm} \times 4\text{ cm}$. Który z nich ma mniejszy obwód?'
    options:
      - text: 'kwadrat $4\text{ cm} \times 4\text{ cm}$ (obwód $16\text{ cm}$)'
        correct: true
      - text: 'pasek $16\text{ cm} \times 1\text{ cm}$ (obwód $34\text{ cm}$)'
      - text: Oba mają taki sam obwód, bo mają takie samo pole.
        feedback: To samo pole nie oznacza tego samego obwodu! $34\text{ cm}$ to ponad dwa razy więcej niż $16\text{ cm}$.
      - text: Oba mają obwód $16\text{ cm}$.
  - question: 'Z kwadratowej kartki $6\text{ cm} \times 6\text{ cm}$ wycięto w jednym narożniku kwadrat $1\text{ cm} \times 1\text{ cm}$. Co stało się z polem i obwodem?'
    options:
      - text: Pole zmalało, a obwód pozostał taki sam.
        correct: true
      - text: Zmalało zarówno pole, jak i obwód.
        feedback: 'Policz boki po wycięciu rogu: $6 + 6 + 5 + 1 + 1 + 5 = 24\text{ cm}$, czyli dokładnie tyle samo co przed wycięciem!'
      - text: Pole zostało takie samo, a obwód zmalał.
      - text: Obwód wzrósł, a pole zmalało.
  - question: 'Kwadrat ma pole $25\text{ cm}^2$. Ile wynosi jego obwód?'
    options:
      - text: '$20\text{ cm}$'
        correct: true
      - text: '$25\text{ cm}$'
        feedback: 'Najpierw znajdź bok kwadratu: $5 \cdot 5 = 25$, więc bok ma $5\text{ cm}$. Teraz obwód: $4 \cdot 5$.'
      - text: '$10\text{ cm}$'
      - text: '$100\text{ cm}$'
    explanation: 'Skoro $P = 25\text{ cm}^2$, to bok kwadratu wynosi $5\text{ cm}$. Jego obwód to $4 \cdot 5\text{ cm} = 20\text{ cm}$.'
```

## Podsumowanie

- **Obwód** to długość **brzegu** (płot, ramka, listwa – mierzymy w $\text{cm}, \text{m}$), a **pole** to wielkość **wnętrza** (trawnik, podłoga, szyba – mierzymy w $\text{cm}^2, \text{m}^2$).
- Figury o **tym samym obwodzie** mogą mieć bardzo różne pola – spośród prostokątów największe pole ma **kwadrat**.
- Figury o **tym samym polu** mogą mieć bardzo różne obwody – wąskie paski mają ogromny obwód w porównaniu do zwartych kształtów.
- Większy obwód wcale nie oznacza większego pola, a wycięcie narożnika z prostokąta zmniejsza pole, nie zmieniając obwodu!
