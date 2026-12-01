---
title: "Soczewki skupiające i rozpraszające"
requirements: ["IX.7", "IX.12.a"]
minutes: 45
status: szkic
goals:
  - rozpoznasz soczewkę skupiającą i rozpraszającą po kształcie,
  - opiszesz bieg promieni równoległych do osi optycznej przez obie soczewki,
  - wyjaśnisz, czym są ognisko i ogniskowa soczewki,
  - wyznaczysz obraz przedmiotu w soczewce skupiającej i opiszesz jego cechy.
keywords: [soczewka skupiająca, soczewka rozpraszająca, oś optyczna, ognisko, ogniskowa, środek optyczny, obraz rzeczywisty, obraz pozorny, lupa]
---

## Kropla, która powiększa

Po deszczu na liściu leży kropla wody. Przez nią żyłki liścia wydają się grubsze niż obok. Tak samo działa szkło powiększające, którym dziadek czyta drobny druk na ulotce leku.

Kropla i lupa mają wspólną cechę: są **wypukłe** – w środku grubsze niż na brzegach. Przezroczyste ciało o zakrzywionych powierzchniach, które załamuje światło, nazywamy **soczewką**.

## Dlaczego soczewka skupia światło?

Z lekcji [Złamana łyżeczka: załamanie światła](/lekcja/pp2025-sp-8-fizyka/zalamanie-swiatla) wiesz, że światło skręca na granicy powietrza i szkła, bo w szkle biegnie wolniej.

```steps
title: Soczewka jak wiele pryzmatów
steps:
  - icon: 🔺
    text: 'Promień, który przechodzi przez szklany klin (pryzmat), załamuje się dwa razy – przy wejściu i przy wyjściu. W obu miejscach skręca **w stronę grubszej części** klina.'
  - icon: 🔍
    text: 'Soczewkę wypukłą możesz sobie wyobrazić jako stos takich klinów. Ich grubsze części są zwrócone do środka soczewki.'
  - icon: ↘️
    text: 'Promień przy brzegu trafia na mocno nachylone powierzchnie i skręca mocno w stronę osi. Promień bliżej środka skręca mniej. Promień w samym środku przechodzi prosto.'
  - icon: 🎯
    title: Wniosek
    text: 'Dzięki temu wszystkie promienie równoległe spotykają się w jednym punkcie. Soczewka grubsza w środku **skupia** światło. Soczewka grubsza na brzegach – odwrotnie – **rozprasza** je na boki.'
done: Zobaczmy to
```

```scene
model: fizyka/soczewki
title: Promienie równoległe i soczewka
caption: 'Wybierz soczewkę i zmieniaj ogniskową – kształt soczewki zmieni się razem z nią. Promień załamuje się naprawdę na obu powierzchniach szkła. Na rysunku, jak w zeszycie, zaginamy go tylko raz – na środkowej linii soczewki. Przerywane linie to przedłużenia promieni.'
height: 460
params: { tryb: wiazka }
controls:
  - id: soczewka
    label: Soczewka
    type: choice
    value: skupiajaca
    options:
      - { value: skupiajaca, label: skupiająca }
      - { value: rozpraszajaca, label: rozpraszająca }
  - { id: ogniskowa, label: Ogniskowa, type: slider, min: 6, max: 14, step: 1, value: 10, unit: cm }
steps:
  - title: Soczewka skupiająca
    text: 'Promienie biegną równolegle do **osi optycznej** – prostej przez środek soczewki, prostopadłej do niej. Po przejściu przez soczewkę skupiającą zbiegają się w jednym punkcie.'
    state: { soczewka: skupiajaca, ogniskowa: 10 }
  - title: Ognisko i ogniskowa
    text: 'Ten punkt to **ognisko** F. Jego odległość od środka soczewki to **ogniskowa** f – tu 10 cm. Gdyby światło biegło z prawej strony, zbiegłoby się w drugim ognisku, tak samo daleko po lewej.'
    focus: ognisko
    state: { soczewka: skupiajaca, ogniskowa: 10 }
  - title: Bardziej wypukła – krótsza ogniskowa
    text: 'Bardziej wypukła soczewka mocniej załamuje promienie. Zbiegają się bliżej soczewki – ogniskowa jest krótsza.'
    state: { soczewka: skupiajaca, ogniskowa: 6 }
  - title: Soczewka rozpraszająca
    text: 'Soczewka wklęsła jest cieńsza w środku niż na brzegach. Promienie równoległe po przejściu przez nią **rozchodzą się**.'
    state: { soczewka: rozpraszajaca, ogniskowa: 10 }
  - title: Ognisko pozorne
    text: 'Przedłuż rozchodzące się promienie do tyłu. Przedłużenia spotykają się w punkcie przed soczewką – w **ognisku pozornym**. Samo światło tam nie biegnie. Odległość tego punktu od soczewki to ogniskowa soczewki rozpraszającej.'
    focus: przedluzenia
    state: { soczewka: rozpraszajaca, ogniskowa: 10 }
parts:
  - id: soczewka
    name: Soczewka
    text: 'Skupiająca jest grubsza w środku (wypukła), rozpraszająca – na brzegach (wklęsła).'
  - id: os
    name: Oś optyczna
    text: 'Prosta przechodząca przez środek soczewki, prostopadła do niej.'
  - id: ognisko
    name: Ogniska F
    text: 'Soczewka ma dwa ogniska, po obu stronach, w tej samej odległości od środka.'
  - id: ogniskowa
    name: Ogniskowa f
    text: 'Odległość ogniska od środka soczewki. Im bardziej wypukła soczewka, tym krótsza ogniskowa.'
  - id: srodek
    name: Środek optyczny O
    text: 'Środek soczewki. Promień, który przez niego przechodzi, nie zmienia kierunku.'
  - id: promienie
    name: Promienie
    text: 'Promienie równoległe do osi optycznej.'
  - id: przedluzenia
    name: Przedłużenia
    text: 'Przedłużenia promieni rozproszonych. Spotykają się w ognisku pozornym przed soczewką rozpraszającą.'
```

```callout
kind: definicja
title: Soczewki i ich ogniska
text: '**Soczewka skupiająca** (wypukła, w środku grubsza) skupia promienie równoległe do osi optycznej w **ognisku** F po drugiej stronie soczewki. **Soczewka rozpraszająca** (wklęsła, w środku cieńsza) rozprasza je tak, że zbiegają się tylko ich przedłużenia – w **ognisku pozornym** przed soczewką. Odległość ogniska od środka soczewki to **ogniskowa** f. Każda soczewka ma dwa ogniska, po obu stronach, w tej samej odległości.'
```

## Obraz w soczewce skupiającej

Z każdego punktu przedmiotu wychodzi mnóstwo promieni. Żeby znaleźć jego obraz, wystarczą dwa z nich – takie, których drogę znamy bez liczenia.

```steps
title: Trzy wygodne promienie
steps:
  - icon: 1️⃣
    text: 'Promień **równoległy do osi** po przejściu przez soczewkę biegnie przez ognisko F za soczewką.'
  - icon: 2️⃣
    text: 'Promień przez **środek soczewki** O biegnie dalej prosto.'
  - icon: 3️⃣
    text: 'Promień przez **ognisko przed soczewką** po przejściu przez nią biegnie równolegle do osi.'
  - icon: ✏️
    title: Obraz
    text: 'Tam, gdzie promienie z czubka przedmiotu się przecinają, jest obraz tego czubka. Wystarczą dwa promienie – trzeci pozwala sprawdzić rysunek.'
done: Rysujemy
```

```scene
model: fizyka/soczewki
title: Konstrukcja obrazu
caption: 'Przeciągaj strzałkę albo używaj suwaka. Ogniskowa soczewki: 10 cm. Obraz rysowany linią ciągłą jest rzeczywisty, przerywaną – pozorny.'
height: 460
params: { tryb: obraz, ogniskowa: 10 }
controls:
  - id: soczewka
    label: Soczewka
    type: choice
    value: skupiajaca
    options:
      - { value: skupiajaca, label: skupiająca }
      - { value: rozpraszajaca, label: rozpraszająca }
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 3, max: 30, step: 1, value: 25, unit: cm }
steps:
  - title: Promień równoległy do osi
    text: 'Przedmiot – strzałka – stoi 25 cm przed soczewką. Z jej czubka prowadzimy promień równoległy do osi. Za soczewką biegnie przez ognisko.'
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 1 }
  - title: Promień przez środek
    text: 'Drugi promień z czubka biegnie przez środek soczewki – prosto. Przecina pierwszy promień za soczewką.'
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 2 }
  - title: Obraz rzeczywisty
    text: 'Trzeci promień, przez ognisko przed soczewką, przecina się z nimi w tym samym miejscu. Tam powstaje obraz czubka. Obraz jest **rzeczywisty** (tworzą go same promienie), **odwrócony** i **pomniejszony**.'
    focus: obraz
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 3 }
  - title: Bliżej soczewki
    text: 'Przysuwamy przedmiot na 15 cm – między ognisko a podwójną ogniskową. Obraz odsuwa się od soczewki i rośnie: jest rzeczywisty, odwrócony i **powiększony**. Tak działa projektor.'
    state: { soczewka: skupiajaca, odleglosc: 15, promienie: 3 }
  - title: Przedmiot w ognisku
    text: 'Przedmiot stoi w ognisku. Promienie z czubka wychodzą z soczewki równolegle i nigdzie się nie przecinają – obrazu nie ma.'
    state: { soczewka: skupiajaca, odleglosc: 10, promienie: 3 }
  - title: Lupa
    text: 'Przedmiot stoi bliżej niż ognisko. Promienie za soczewką się rozchodzą, a spotykają się tylko ich przedłużenia – przed soczewką. Obraz jest **pozorny**, **prosty** i **powiększony**. Tak działa lupa.'
    state: { soczewka: skupiajaca, odleglosc: 5, promienie: 3 }
  - title: Soczewka rozpraszająca
    text: 'Soczewka rozpraszająca daje zawsze obraz pozorny, prosty i pomniejszony – bez względu na to, gdzie stoi przedmiot.'
    state: { soczewka: rozpraszajaca, odleglosc: 20, promienie: 3 }
  - title: Twoja kolej
    text: 'Ustaw soczewkę skupiającą. Znajdź położenie przedmiotu, przy którym obraz jest odwrócony i **tej samej wielkości** co przedmiot. Ile wynosi wtedy odległość przedmiotu, a ile obrazu?'
    state: { soczewka: skupiajaca, odleglosc: 28, promienie: 3 }
parts:
  - id: przedmiot
    name: Przedmiot
    text: 'Strzałka o wysokości 4 cm. Możesz ją przesuwać.'
  - id: obraz
    name: Obraz
    text: 'Linia ciągła – obraz rzeczywisty (można go zobaczyć na ekranie). Przerywana – obraz pozorny (widać go tylko przez soczewkę).'
  - id: promienie
    name: Promienie konstrukcyjne
    text: 'Równoległy do osi, przez środek soczewki i przez ognisko.'
  - id: ognisko
    name: Ogniska F
    text: 'Po obu stronach soczewki, 10 cm od jej środka.'
  - id: soczewka
    name: Soczewka
    text: 'Na rysunku promienie zaginamy na jej środkowej linii.'
```

```callout
kind: zapamietaj
title: Jaki obraz daje soczewka skupiająca?
text: 'Gdy przedmiot jest **dalej niż ognisko**, obraz jest **rzeczywisty i odwrócony** – można go złapać na ekranie. Dalej niż podwójna ogniskowa – obraz pomniejszony (aparat fotograficzny, oko), bliżej – powiększony (projektor). Gdy przedmiot jest **bliżej niż ognisko**, obraz jest **pozorny, prosty i powiększony** – to lupa. Soczewka rozpraszająca daje zawsze obraz pozorny, prosty i pomniejszony.'
```

## Doświadczenie: obraz na ekranie

**Problem badawczy:** Gdzie trzeba ustawić ekran, żeby zobaczyć ostry obraz świecącego przedmiotu w soczewce skupiającej?

**Hipoteza:** Jeśli przedmiot stoi dalej niż ognisko, to za soczewką w jednym miejscu powstanie ostry, odwrócony obraz. Im bliżej soczewki przedmiot, tym dalej obraz.

**Potrzebujesz:** lupy (soczewki skupiającej), latarki z naklejoną na szybkę strzałką z czarnej taśmy (albo świeczki – tylko z dorosłym), białej kartki jako ekranu, taśmy mierniczej. Zaciemnij pokój.

1. Najpierw wyznacz ogniskową: stań daleko od okna, skieruj lupę na okno i szukaj na kartce ostrego obrazu okna. Zmierz odległość kartki od lupy – to w przybliżeniu ogniskowa.
2. Ustaw latarkę w odległości trzech ogniskowych od lupy. Przesuwaj ekran za lupą, aż obraz strzałki będzie ostry. Zapisz obie odległości i opisz obraz.
3. Powtórz dla przedmiotu w odległości dwóch i półtorej ogniskowej.
4. Ustaw latarkę bliżej niż ogniskowa. Czy obraz da się złapać na ekranie? Spójrz na strzałkę przez lupę.

Nie patrz przez lupę na Słońce i nie zostawiaj lupy na słońcu – skupione promienie mogą coś podpalić.

```reveal
title: Wyniki i wniosek
prompt: 'Jakie wyniki potwierdzają hipotezę? Co się dzieje w kroku 4? Co, jeśli obraz nigdzie nie jest ostry?'
hint: 'Porównaj z obrazami w scenie dla tych samych odległości.'
answer: 'Dla odległości 3f obraz jest ostry bliżej soczewki, odwrócony i mniejszy od strzałki. Dla 2f – odwrócony, tej samej wielkości, też w odległości 2f. Dla 1,5f – odwrócony, większy i dalej od soczewki. **Wniosek:** hipoteza się potwierdziła – im bliżej soczewki przedmiot, tym dalej i tym większy jest obraz rzeczywisty. W kroku 4 obrazu nie da się złapać na ekranie; patrząc przez lupę, widać powiększoną, prostą strzałkę – obraz pozorny. Jeśli obraz nigdzie nie jest ostry, ekran może być za blisko – obraz rzeczywisty jest zawsze dalej niż ogniskowa; sprawdź też, czy w pokoju jest dość ciemno.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jak odróżnić soczewkę skupiającą od rozpraszającej po kształcie?
    options:
      - text: Skupiająca jest grubsza w środku niż na brzegach, rozpraszająca – cieńsza.
        correct: true
      - text: Skupiająca jest zawsze większa.
        feedback: Wielkość nie ma znaczenia. Liczy się to, czy szkło jest grubsze w środku, czy na brzegach.
      - text: Rozpraszająca jest zawsze z plastiku.
        feedback: O tym, czy soczewka skupia, czy rozprasza, decyduje kształt, a nie materiał.
  - question: Promienie równoległe do osi optycznej przeszły przez soczewkę skupiającą. Gdzie się spotykają?
    options:
      - text: w ognisku za soczewką
        correct: true
      - text: w środku soczewki
        feedback: Promienie załamują się w soczewce, ale spotykają się dopiero za nią – w ognisku.
      - text: nigdzie – nadal są równoległe
        feedback: Tak byłoby w zwykłej szybie. Soczewka wypukła je skupia.
  - question: Co to jest ogniskowa soczewki?
    options:
      - text: odległość ogniska od środka soczewki
        correct: true
      - text: grubość soczewki
        feedback: Grubość wpływa na ogniskową, ale ogniskowa to odległość ogniska od soczewki.
      - text: odległość przedmiotu od soczewki
        feedback: Odległość przedmiotu można zmieniać, a ogniskowa jest stałą cechą soczewki.
  - question: Która soczewka ma krótszą ogniskową – bardziej czy mniej wypukła?
    options:
      - text: bardziej wypukła
        correct: true
      - text: mniej wypukła
        feedback: Bardziej wypukła soczewka mocniej załamuje promienie, więc zbiegają się one bliżej niej.
      - text: obie mają taką samą
        feedback: Ogniskowa zależy od kształtu soczewki – bardziej wypukła ma krótszą.
  - question: 'Lupa ma ogniskową 8 cm. W jakiej odległości od lupy trzeba trzymać znaczek pocztowy, żeby przez lupę zobaczyć go powiększonego i prostego?'
    options:
      - text: mniejszej niż 8 cm
        correct: true
      - text: dokładnie 8 cm
        feedback: Gdy przedmiot stoi w ognisku, promienie wychodzą z lupy równolegle i obrazu nie ma.
      - text: większej niż 16 cm
        feedback: Wtedy powstaje obraz rzeczywisty, odwrócony i pomniejszony – po drugiej stronie lupy.
    explanation: 'Obraz pozorny, prosty i powiększony daje soczewka skupiająca, gdy przedmiot jest bliżej niż ognisko.'
```

## Podsumowanie

- **Soczewka skupiająca** jest grubsza w środku. Promienie równoległe do osi optycznej zbiegają się za nią w **ognisku** F.
- **Soczewka rozpraszająca** jest cieńsza w środku. Promienie równoległe rozchodzą się, a ich przedłużenia spotykają się w **ognisku pozornym** przed soczewką.
- **Ogniskowa** f to odległość ogniska od środka soczewki. Im bardziej wypukła soczewka, tym krótsza ogniskowa.
- Obraz punktu znajdujemy z dwóch promieni: równoległego do osi (potem przez ognisko) i przechodzącego przez środek soczewki (prosto).
- Przedmiot dalej niż ognisko soczewki skupiającej daje obraz **rzeczywisty i odwrócony**, a bliżej niż ognisko – **pozorny, prosty i powiększony** (lupa).
