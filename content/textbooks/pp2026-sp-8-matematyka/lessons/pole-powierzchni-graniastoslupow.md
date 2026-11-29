---
title: "Pole powierzchni graniastosłupów trójkątnych, czworokątnych i sześciokątnych"
requirements: ["kl7-8.3.14", "kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na podstawie rozłożonej siatki wzory P_c = 2P_p + P_b oraz P_b = O_p · H,'
  - 'obliczysz pole powierzchni graniastosłupa prawidłowego trójkątnego, czworokątnego i sześciokątnego,'
  - 'wyznaczysz pole powierzchni graniastosłupa prostego o podstawie rombu lub trapezu z pomocą twierdzenia Pitagorasa.'
keywords: [pole powierzchni całkowitej, pole powierzchni bocznej, siatka graniastosłupa, obwód podstawy, trójkąt równoboczny, sześciokąt foremny, romb, trapez]
---

## Ile papieru potrzeba na zapakowanie pudełka?

Wyobraź sobie, że masz tekturowe pudełko na herbatę w kształcie graniastosłupa – bez zakładek i bez klejenia na zapas. Chcesz dokładnie policzyć, ile centymetrów kwadratowych kartonu zużyto na jego produkcję. Najprostszy sposób to wziąć nożyczki, rozciąć pudełko wzdłuż wybranych krawędzi i **rozłożyć wszystkie ściany na płasko na stole**.

Powstała figura płaska to **siatka graniastosłupa**, a jej pole to dokładnie **pole powierzchni całkowitej ($P_c$)** tej bryły! Kiedy raz zobaczysz rozłożoną siatkę, nie musisz już uczyć się osobnych wzorów dla każdego kształtu graniastosłupa.

## Siatka zdradza uniwersalny wzór na pole powierzchni

Rozetnij w wyobraźni jedną krawędź boczną dowolnego graniastosłupa prostego i rozwiń cały jego „płaszcz” ścian bocznych jak papierową etykietę z puszki. Co widzisz? Wszystkie prostokątne ściany boczne ustawiają się w jednym rzędzie i sklejają w **jeden wielki prostokąt**!

```text
                /\
               /  \   <- gorna podstawa (Pp)
              / a  \
     +-------+------+-------+
     |       |      |       |
     | sciana|sciana| sciana|   H (wysokosc graniastoslupa)
     |   1   |  2   |   3   |
     +-------+------+-------+
     |<---- a + b + c ----->|
        (obwod podstawy Op)
              \    /
               \  /   <- dolna podstawa (Pp)
                \/
```

Szerokość tego wielkiego prostokąta jest dokładnie równa sumie wszystkich boków podstawy – czyli **obwodowi podstawy ($O_p$)** – a jego wysokość to wysokość bryły **$H$**. Dlatego pole całej powierzchni bocznej liczymy jednym ruchem:
$$P_b = O_p \cdot H.$$

Do tego dokładamy dwie jednakowe podstawy (dolną i górną) i dostajemy wzór działający dla **każdego graniastosłupa prostego**:

```callout
kind: definicja
title: Pole powierzchni graniastosłupa prostego
text: 'Pole powierzchni całkowitej graniastosłupa prostego jest równe sumie pól obu jego podstaw oraz pola powierzchni bocznej: **$P_c = 2P_p + P_b$**, gdzie $P_p$ to pole jednej podstawy, a **$P_b = O_p \cdot H$** (obwód podstawy razy wysokość graniastosłupa).'
```

```callout
kind: uwaga
title: Uważaj na otwarte pudełka i akwaria!
text: 'W zadaniach z życia bryła nie zawsze jest zamknięta ze wszystkich stron. Jeśli liczysz ilość szkła na **otwarte akwarium** (bez przykrywy), dodajesz tylko **jedną** podstawę ($P = P_p + P_b$). Jeśli malujesz **ściany boczne** pokoju albo słupa, liczysz wyłącznie $P_b$. Czytaj treść uważnie!'
```

## Pola podstaw trzech graniastosłupów prawidłowych

W graniastosłupach prawidłowych w podstawie leżą wielokąty foremne o boku $a$. Ich pola znasz już z działu o trójkątach szczególnych – zwłaszcza pamiętaj o tym, że **sześciokąt foremny dzieli się dokładnie na $6$ przystających trójkątów równobocznych** o boku $a$!

| graniastosłup prawidłowy | pole jednej podstawy $P_p$ | obwód podstawy $O_p$ | pole boczne $P_b$ |
|---|---|---|---|
| trójkątny (trójkąt równoboczny o boku $a$) | $P_p = \dfrac{a^2\sqrt{3}}{4}$ | $3a$ | $3aH$ |
| czworokątny (kwadrat o boku $a$) | $P_p = a^2$ | $4a$ | $4aH$ |
| sześcian (krawędź $a$, więc $H = a$) | $P_p = a^2$ | $4a$ | $4a^2$ ($P_c = 6a^2$) |
| sześciokątny (sześciokąt foremny o boku $a$) | $P_p = 6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$ | $6a$ | $6aH$ |

### Przykład 1 – graniastosłup prawidłowy trójkątny

Oblicz pole powierzchni całkowitej graniastosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 6\ \text{cm}$ i wysokości $H = 10\ \text{cm}$.

1. **Pole jednej podstawy:**
   $$P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2.$$
2. **Pole obu podstaw:** $2P_p = 2 \cdot 9\sqrt{3} = 18\sqrt{3}\ \text{cm}^2$.
3. **Pole powierzchni bocznej:** obwód podstawy to $O_p = 3 \cdot 6 = 18\ \text{cm}$, więc
   $$P_b = 18 \cdot 10 = 180\ \text{cm}^2.$$
4. **Pole całkowite:**
   $$P_c = (18\sqrt{3} + 180)\ \text{cm}^2.$$

```callout
kind: uwaga
title: Nie łącz liczby z pierwiastkiem z liczbą bez pierwiastka!
text: 'Zapisu $18\sqrt{3} + 180$ **nie wolno** zamieniać na $198\sqrt{3}$! To tak, jakby dodać $18$ jabłek do $180$ złotych. Zostawiamy wynik dokładnie w postaci $(18\sqrt{3} + 180)\ \text{cm}^2$ – lub wyłączamy wspólny czynnik przed nawias: $18(\sqrt{3} + 10)\ \text{cm}^2$.'
```

### Przykład 2 – graniastosłup prawidłowy sześciokątny

Oblicz pole powierzchni całkowitej graniastosłupa prawidłowego sześciokątnego o krawędzi podstawy $a = 4\ \text{cm}$ i wysokości $H = 8\ \text{cm}$.

1. **Pole jednej podstawy (6 trójkątów równobocznych):**
   $$P_p = 6 \cdot \frac{4^2\sqrt{3}}{4} = 6 \cdot \frac{16\sqrt{3}}{4} = 6 \cdot 4\sqrt{3} = 24\sqrt{3}\ \text{cm}^2.$$
2. **Pole obu podstaw:** $2P_p = 48\sqrt{3}\ \text{cm}^2$.
3. **Pole boczne:** $O_p = 6 \cdot 4 = 24\ \text{cm}$, więc $P_b = 24 \cdot 8 = 192\ \text{cm}^2$.
4. **Pole całkowite:** $P_c = (48\sqrt{3} + 192)\ \text{cm}^2$.

## Graniastosłup prosty o podstawie rombu lub trapezu

Nie każdy graniastosłup prosty jest prawidłowy! Często w podstawie leży **romb** albo **trapez**. Wzór $P_c = 2P_p + O_p \cdot H$ działa dokładnie tak samo – trzeba tylko najpierw wyznaczyć brakujące boki podstawy (najczęściej z twierdzenia Pitagorasa), aby obliczyć obwód $O_p$.

### Przykład 3 – podstawa jest rombem

Podstawą graniastosłupa prostego jest romb o przekątnych $e = 12\ \text{cm}$ i $f = 16\ \text{cm}$, a wysokość bryły wynosi $H = 5\ \text{cm}$. Oblicz pole powierzchni całkowitej tego graniastosłupa.

1. **Pole podstawy (ze wzoru na pole rombu z przekątnych):**
   $$P_p = \frac{e \cdot f}{2} = \frac{12 \cdot 16}{2} = 96\ \text{cm}^2 \quad \Rightarrow \quad 2P_p = 192\ \text{cm}^2.$$
2. **Bok rombu $a$:** przekątne rombu dzielą się na połowy ($6\ \text{cm}$ i $8\ \text{cm}$) pod kątem prostym. Z twierdzenia Pitagorasa:
   $$a = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\ \text{cm}.$$
3. **Pole boczne:** obwód rombu to $O_p = 4 \cdot 10 = 40\ \text{cm}$, więc $P_b = 40 \cdot 5 = 200\ \text{cm}^2$.
4. **Pole całkowite:** $P_c = 192 + 200 = 392\ \text{cm}^2$.

### Przykład 4 – podstawa jest trapezem prostokątnym

Podstawą graniastosłupa prostego jest trapez prostokątny o podstawach $10\ \text{cm}$ i $6\ \text{cm}$ oraz wysokości trapezu $h = 3\ \text{cm}$. Wysokość całego graniastosłupa wynosi $H = 7\ \text{cm}$. Oblicz $P_c$.

1. **Pole podstawy (trapezu):**
   $$P_p = \frac{(10 + 6) \cdot 3}{2} = \frac{16 \cdot 3}{2} = 24\ \text{cm}^2 \quad \Rightarrow \quad 2P_p = 48\ \text{cm}^2.$$
2. **Brakujące ukośne ramię trapezu $c$:** opuszczamy wysokość trapezu z wierzchołka krótszej podstawy. Od dłuższej podstawy odcina ona kawałek $10 - 6 = 4\ \text{cm}$. Z Pitagorasa:
   $$c = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = 5\ \text{cm}.$$
3. **Pole boczne:** obwód trapezu to $O_p = 10 + 6 + 3 + 5 = 24\ \text{cm}$, więc $P_b = 24 \cdot 7 = 168\ \text{cm}^2$.
4. **Pole całkowite:** $P_c = 48 + 168 = 216\ \text{cm}^2$.

## Trening obliczeń

```steps
title: Cztery niezawodne kroki przy liczeniu pola powierzchni graniastosłupa
steps:
  - icon: '1'
    title: 'Narysuj samą podstawę na płasko'
    text: 'Zaznacz znane wymiary i sprawdź, czy znasz wszystkie boki podstawy. Jeśli jakiegoś brakuje, wyznacz go (np. z twierdzenia Pitagorasa).'
  - icon: '2'
    title: 'Policz pole jednej podstawy (Pp) i obwód podstawy (Op)'
    text: 'Zapisz oba wyniki wyraźnie z jednostkami: $P_p$ w jednostkach kwadratowych, a $O_p$ w jednostkach długości.'
  - icon: '3'
    title: 'Policz pole powierzchni bocznej (Pb)'
    text: 'Pomnóż obwód podstawy przez wysokość bryły: $P_b = O_p \cdot H$.'
  - icon: '4'
    title: 'Zsumuj ściany – sprawdź, czy bryła jest zamknięta!'
    text: 'Dla pełnego graniastosłupa oblicz $P_c = 2P_p + P_b$. Dla pudełka bez wieczka: $P = P_p + P_b$.'
done: 'Ten schemat chroni przed pominięciem którejkolwiek ściany!'
```

```match
title: Połącz opis podstawy graniastosłupa z polem JEDNEJ podstawy
pairs:
  - { left: 'Trójkąt równoboczny o boku 4 cm', right: '$4\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Sześciokąt foremny o boku 2 cm', right: '$6\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Kwadrat o boku 6 cm', right: '$36\ \text{cm}^2$' }
  - { left: 'Romb o przekątnych 6 cm i 8 cm', right: '$24\ \text{cm}^2$' }
  - { left: 'Trapez o podstawach 5 cm i 9 cm oraz wysokości 4 cm', right: '$28\ \text{cm}^2$' }
```

```reveal
title: Zadanie 1 – zadanie odwrotne (wyznacz wysokość z pola!)
prompt: 'Pole powierzchni całkowitej graniastosłupa prawidłowego czworokątnego wynosi $210\ \text{cm}^2$, a krawędź jego podstawy ma długość $a = 5\ \text{cm}$. Oblicz wysokość $H$ tej bryły.'
hint: 'Najpierw policz pole obu podstaw ($2P_p$) i odejmij je od pola całkowitego – otrzymasz pole powierzchni bocznej $P_b = 4aH$.'
answer: |
  1. Podstawa to kwadrat o boku $5\ \text{cm}$, więc $P_p = 5^2 = 25\ \text{cm}^2$, a obie podstawy mają $2P_p = 50\ \text{cm}^2$.
  2. Pole powierzchni bocznej: $P_b = P_c - 2P_p = 210 - 50 = 160\ \text{cm}^2$.
  3. Obwód podstawy to $O_p = 4 \cdot 5 = 20\ \text{cm}$. Ze wzoru $P_b = O_p \cdot H$ mamy $20 \cdot H = 160$, więc **$H = 8\ \text{cm}$**.

  **Odpowiedź:** Wysokość tego graniastosłupa wynosi **$8\ \text{cm}$**.
```

```reveal
title: Zadanie 2 – kartonowe pudełko na czekoladki
prompt: 'Pudełko na czekoladki ma kształt zamkniętego graniastosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 8\ \text{cm}$ i długości (wysokości bryły) $H = 20\ \text{cm}$. Ile $\text{cm}^2$ kartonu potrzeba na wykonanie jednego pudełka (bez zakładek)? Podaj wynik dokładny oraz przybliżony, przyjmując $\sqrt{3} \approx 1{,}73$.'
hint: 'Pamiętaj, że leżące pudełko nadal ma dwie trójkątne podstawy, a $20\ \text{cm}$ to wysokość graniastosłupa!'
answer: |
  1. Pole jednej podstawy: $P_p = \frac{8^2\sqrt{3}}{4} = \frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2$.
  2. Pole obu podstaw: $2P_p = 32\sqrt{3}\ \text{cm}^2$.
  3. Pole boczne: $P_b = 3 \cdot 8 \cdot 20 = 480\ \text{cm}^2$.
  4. Wynik dokładny: **$P_c = (480 + 32\sqrt{3})\ \text{cm}^2$**.
  5. Wynik przybliżony: $32 \cdot 1{,}73 = 55{,}36$, więc $P_c \approx 480 + 55{,}36 = \mathbf{535{,}36\ \text{cm}^2}$.
```

## Sprawdź się

```quiz
title: 'Quiz: pole powierzchni graniastosłupów'
questions:
  - question: 'Graniastosłup prawidłowy czworokątny ma krawędź podstawy 4 cm i wysokość 9 cm. Jakie jest jego pole powierzchni całkowitej?'
    options:
      - text: '$176\ \text{cm}^2$'
        correct: true
      - text: '$144\ \text{cm}^2$'
        feedback: 'To tylko pole powierzchni bocznej (4 · 4 · 9 = 144) – brakuje obu podstaw!'
      - text: '$160\ \text{cm}^2$'
        feedback: 'Dodano tylko jedną podstawę (144 + 16), a graniastosłup ma dwie podstawy.'
      - text: '$104\ \text{cm}^2$'
        feedback: 'Sprawdź pole ściany bocznej: 4 · 9 = 36 cm², a takich ścian są 4.'
    explanation: 'Pole jednej podstawy to $4^2 = 16\ \text{cm}^2$, obu podstaw $32\ \text{cm}^2$. Pole boczne: $4 \cdot 4 \cdot 9 = 144\ \text{cm}^2$. Razem: $32 + 144 = 176\ \text{cm}^2$.'
  - question: 'Ile wynosi pole powierzchni bocznej graniastosłupa prostego o obwodzie podstawy 22 cm i wysokości 6 cm?'
    options:
      - text: '$132\ \text{cm}^2$'
        correct: true
      - text: '$264\ \text{cm}^2$'
        feedback: 'Nie mnożymy pola bocznego przez 2 – przez 2 mnożymy tylko pole jednej podstawy.'
      - text: '$66\ \text{cm}^2$'
        feedback: 'Ściany boczne są prostokątami, więc we wzorze $P_b = O_p \cdot H$ nie dzielimy przez 2.'
      - text: 'Nie da się obliczyć bez znajomości kształtu podstawy'
        feedback: 'Da się! Po rozłożeniu siatki wszystkie ściany boczne tworzą jeden prostokąt o bokach $O_p$ i $H$.'
    explanation: 'Dla każdego graniastosłupa prostego zachodzi $P_b = O_p \cdot H = 22 \cdot 6 = 132\ \text{cm}^2$.'
  - question: 'Graniastosłup prawidłowy sześciokątny ma krawędź podstawy 2 cm i wysokość 5 cm. Jego pole powierzchni całkowitej wynosi:'
    options:
      - text: '$(12\sqrt{3} + 60)\ \text{cm}^2$'
        correct: true
      - text: '$(6\sqrt{3} + 60)\ \text{cm}^2$'
        feedback: 'To suma pola bocznego i tylko JEDNEJ podstawy ($P_p = 6\sqrt{3}\ \text{cm}^2$).'
      - text: '$72\sqrt{3}\ \text{cm}^2$'
        feedback: 'Nie wolno dodawać $12\sqrt{3} + 60$ jako $72\sqrt{3}$!'
      - text: '$(12\sqrt{3} + 30)\ \text{cm}^2$'
        feedback: 'Obwód sześciokąta to $6 \cdot 2 = 12\ \text{cm}$, więc $P_b = 12 \cdot 5 = 60\ \text{cm}^2$.'
    explanation: 'Jedna podstawa to 6 trójkątów równobocznych o boku 2 cm: $P_p = 6 \cdot \frac{4\sqrt{3}}{4} = 6\sqrt{3}\ \text{cm}^2$, więc $2P_p = 12\sqrt{3}\ \text{cm}^2$. Pole boczne: $6 \cdot 2 \cdot 5 = 60\ \text{cm}^2$.'
  - question: 'Sześcian ma pole powierzchni całkowitej równe 96 cm². Jaką długość ma jego krawędź?'
    options:
      - text: '$4\ \text{cm}$'
        correct: true
      - text: '$16\ \text{cm}$'
        feedback: '$16\ \text{cm}^2$ to pole jednej ściany (96 : 6 = 16). Trzeba jeszcze wyciągnąć pierwiastek!'
      - text: '$8\ \text{cm}$'
        feedback: 'Dla krawędzi 8 cm pole jednej ściany wynosiłoby 64 cm², a całego sześcianu 384 cm².'
      - text: '$6\ \text{cm}$'
        feedback: 'Sześcian o krawędzi 6 cm ma pole $6 \cdot 36 = 216\ \text{cm}^2$.'
    explanation: 'Sześcian ma 6 jednakowych kwadratowych ścian: $6a^2 = 96 \Rightarrow a^2 = 16 \Rightarrow a = 4\ \text{cm}$.'
  - question: 'Akwarium bez pokrywy ma kształt prostopadłościanu o podstawie 50 cm × 30 cm i wysokości 40 cm. Ile centymetrów kwadratowych szkła zużyto na jego wykonanie?'
    options:
      - text: '$7900\ \text{cm}^2$'
        correct: true
      - text: '$9400\ \text{cm}^2$'
        feedback: 'Policzono obie podstawy (razem z górną pokrywą), a akwarium jest otwarte od góry!'
      - text: '$6400\ \text{cm}^2$'
        feedback: 'To tylko 4 ściany boczne – brakuje szklanego dna akwarium.'
      - text: '$60\,000\ \text{cm}^2$'
        feedback: 'To objętość w centymetrach sześciennych ($50 \cdot 30 \cdot 40$), a nie pole szkła!'
    explanation: 'Dno ma pole $50 \cdot 30 = 1500\ \text{cm}^2$. Obwód dna to $2 \cdot (50 + 30) = 160\ \text{cm}$, więc ściany boczne mają $160 \cdot 40 = 6400\ \text{cm}^2$. Razem: $1500 + 6400 = 7900\ \text{cm}^2$.'
```

## Podsumowanie

- Pole powierzchni całkowitej graniastosłupa prostego obliczamy ze wzoru **$P_c = 2P_p + P_b$**.
- Po rozłożeniu siatki wszystkie ściany boczne tworzą jeden prostokąt o bokach równych obwodowi podstawy $O_p$ i wysokości $H$, więc **$P_b = O_p \cdot H$**.
- Dla graniastosłupów prawidłowych o boku podstawy $a$ pole jednej podstawy wynosi: $\frac{a^2\sqrt{3}}{4}$ (trójkątny), $a^2$ (czworokątny), $6 \cdot \frac{a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$ (sześciokątny).
- Gdy podstawa jest rombem lub trapezem, najpierw wyznaczamy brakujące boki (z twierdzenia Pitagorasa), aby policzyć obwód podstawy $O_p$.
- W zadaniach praktycznych zawsze sprawdzaj, czy obiekt jest zamknięty ($2P_p + P_b$), otwarty od góry ($P_p + P_b$), czy liczymy wyłącznie ściany boczne ($P_b$).
