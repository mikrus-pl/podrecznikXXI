---
title: "Krótkowzroczność i dalekowzroczność: soczewki w okularach"
requirements: ["IX.8"]
minutes: 45
status: szkic
goals:
  - opiszesz oko jako układ soczewek, który tworzy obraz na siatkówce,
  - wyjaśnisz, na czym polega akomodacja,
  - wyjaśnisz, czym są krótkowzroczność i dalekowzroczność,
  - dobierzesz soczewkę, która koryguje każdą z tych wad, i wyjaśnisz, jak działa.
keywords: [oko, rogówka, soczewka oka, siatkówka, akomodacja, krótkowzroczność, dalekowzroczność, okulary, soczewka skupiająca, soczewka rozpraszająca, dioptria]
---

## Z ostatniej ławki

Ola siedzi w ostatniej ławce i mruży oczy – litery na tablicy rozmywają się. Zeszyt na ławce czyta jednak bez kłopotu. Jej kuzyn Tymon ma odwrotnie: tablicę widzi dobrze, ale przy długim czytaniu bolą go oczy, a litery z bliska się rozmazują.

Oboje dostali od lekarza okulary. Szkła Oli są w środku cieńsze niż na brzegach, a szkła Tymona – grubsze. To nie przypadek. W tej lekcji zobaczysz, dlaczego każdemu z nich pomaga inna soczewka.

## Oko jak aparat fotograficzny

W lekcji [Soczewki skupiające i rozpraszające](/lekcja/pp2025-sp-8-fizyka/soczewki) soczewka skupiająca tworzyła na ekranie obraz dalekiego przedmiotu: rzeczywisty, odwrócony i pomniejszony. Oko robi dokładnie to samo.

```steps
title: Droga światła w oku
steps:
  - icon: 👁️
    text: 'Światło wpada do oka przez przezroczystą **rogówkę**. Rogówka jest wypukła – działa jak soczewka skupiająca i załamuje światło najmocniej.'
  - icon: ⚫
    text: 'Dalej światło przechodzi przez **źrenicę** – otwór w tęczówce. Źrenica zwęża się w jasnym świetle i rozszerza w ciemności.'
  - icon: 🔍
    text: 'Za źrenicą jest **soczewka oka** – druga soczewka skupiająca. Jest elastyczna i może zmieniać kształt.'
  - icon: 🖼️
    text: 'Rogówka i soczewka razem tworzą na **siatkówce** – na tylnej ścianie oka – obraz rzeczywisty, odwrócony i pomniejszony. Siatkówka zamienia go na sygnały nerwowe, a mózg „odwraca” obraz.'
done: Dalej
```

Odległość od soczewki do siatkówki jest stała – oko nie może się wydłużyć jak aparat, w którym wysuwa się obiektyw. Jak więc widzi ostro zarówno daleko, jak i blisko?

```callout
kind: definicja
title: Akomodacja
text: '**Akomodacja** to dopasowanie ostrości oka do odległości przedmiotu. Gdy patrzysz z bliska, mięsień wokół soczewki sprawia, że soczewka staje się **bardziej wypukła** – jej ogniskowa się skraca i obraz bliskiego przedmiotu znów powstaje na siatkówce. Gdy patrzysz w dal, soczewka się spłaszcza.'
```

## Oko zdrowe, krótkowzroczne i dalekowzroczne

Model oka poniżej liczy bieg promieni przez rogówkę i soczewkę. Możesz przesuwać przedmiot – strzałkę – i zakładać oku okulary.

```scene
model: biologia/oko-przekroj
title: Wady wzroku i okulary
caption: 'Wybierz oko i okulary, przesuwaj strzałkę. Odległości przed okiem są narysowane w dużym skrócie, a zmiany kształtu soczewki – przerysowane. Kropki pokazują, gdzie spotykają się promienie: zielone – na siatkówce, różowe – przed nią albo za nią.'
height: 480
start: steps
params: { odleglosc: 600, akomodacja: true, jasnosc: 50, wada: zdrowe, okulary: brak, panel: ostrosc, promienie: true }
controls:
  - id: wada
    label: Oko
    type: choice
    value: zdrowe
    options:
      - { value: zdrowe, label: zdrowe }
      - { value: krotkowzrocznosc, label: krótkowzroczne }
      - { value: dalekowzrocznosc, label: dalekowzroczne }
  - id: okulary
    label: Okulary
    type: choice
    value: brak
    options:
      - { value: brak, label: bez okularów }
      - { value: rozpraszajace, label: rozpraszające }
      - { value: skupiajace, label: skupiające }
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 25, max: 600, step: 5, value: 600, unit: cm }
steps:
  - title: Zdrowe oko patrzy w dal
    text: 'Strzałka jest 6 m od oka. Promienie z jej czubka spotykają się **dokładnie na siatkówce**. Obraz jest ostry.'
    state: { wada: zdrowe, okulary: brak, odleglosc: 600 }
  - title: Zdrowe oko czyta
    text: 'Przysuwamy strzałkę na 25 cm. Promienie z bliska bardziej się rozchodzą, więc soczewka się **uwypukla** i skupia je mocniej. Obraz znów powstaje na siatkówce – to akomodacja.'
    focus: soczewka
    state: { wada: zdrowe, okulary: brak, odleglosc: 25 }
  - title: Krótkowzroczność – daleko rozmyte
    text: 'To oko jest **za długie**. Promienie z dalekiej strzałki spotykają się **przed siatkówką**. Na siatkówkę docierają już rozbiegnięte i rysują rozmytą plamę.'
    state: { wada: krotkowzrocznosc, okulary: brak, odleglosc: 600 }
  - title: Krótkowzroczność – z bliska dobrze
    text: 'Strzałka stoi 40 cm od oka. Promienie z bliska są bardziej rozbieżne, więc spotykają się dalej – na siatkówce. Dlatego Ola dobrze widzi zeszyt.'
    state: { wada: krotkowzrocznosc, okulary: brak, odleglosc: 40 }
  - title: Soczewka rozpraszająca
    text: 'Zakładamy okulary z soczewką **rozpraszającą**. Rozchyla ona promienie, zanim wpadną do oka – tak jakby przychodziły z bliska. Oko skupia je dalej i obraz dalekiej strzałki trafia na siatkówkę.'
    focus: okulary
    state: { wada: krotkowzrocznosc, okulary: rozpraszajace, odleglosc: 600 }
  - title: Dalekowzroczność – z bliska rozmyte
    text: 'To oko jest **za krótkie**. Przy książce soczewka uwypukla się, jak tylko może, a promienie i tak spotkałyby się dopiero **za siatkówką**.'
    state: { wada: dalekowzrocznosc, okulary: brak, odleglosc: 25 }
  - title: Soczewka skupiająca
    text: 'Okulary z soczewką **skupiającą** zaczynają skupiać promienie już przed okiem. Oko dokańcza pracę i obraz powstaje na siatkówce.'
    focus: okulary
    state: { wada: dalekowzrocznosc, okulary: skupiajace, odleglosc: 25 }
  - title: Twoja kolej
    text: 'Załóż oku krótkowzrocznemu okulary skupiające. Co się stało z obrazem dalekiej strzałki? Potem sprawdź, czy okulary rozpraszające pomogą oku dalekowzrocznemu.'
    state: { wada: krotkowzrocznosc, okulary: skupiajace, odleglosc: 600 }
parts:
  - id: rogowka
    name: Rogówka
    text: 'Przezroczysta, wypukła przednia część oka. Załamuje światło najmocniej ze wszystkich części oka.'
  - id: soczewka
    name: Soczewka oka
    text: 'Elastyczna soczewka skupiająca. Zmienia kształt, żeby ustawić ostrość (akomodacja).'
  - id: siatkowka
    name: Siatkówka
    text: 'Warstwa komórek światłoczułych na tylnej ścianie oka. Obraz jest ostry, gdy promienie spotykają się dokładnie na niej.'
  - id: okulary
    name: Okulary
    text: 'Rozpraszające (cieńsze w środku) przy krótkowzroczności, skupiające (grubsze w środku) przy dalekowzroczności.'
  - id: promienie
    name: Promienie i miejsce ostrości
    text: 'Zielone kropki – promienie spotykają się na siatkówce. Różowe – przed nią albo za nią.'
  - id: przedmiot
    name: Przedmiot
    text: 'Strzałka, na którą patrzy oko. Możesz ją przesuwać.'
  - id: obraz
    name: Obraz na siatkówce
    text: 'Ostry albo rozmyty – zależnie od tego, gdzie spotykają się promienie.'
```

```callout
kind: definicja
title: Krótkowzroczność i dalekowzroczność
text: '**Krótkowzroczność**: oko jest za długie (albo za mocno skupia światło). Obraz dalekich przedmiotów powstaje **przed siatkówką** – w dal widać nieostro, z bliska dobrze. Koryguje ją soczewka **rozpraszająca**. **Dalekowzroczność**: oko jest za krótkie (albo za słabo skupia światło). Obraz bliskich przedmiotów powstaje **za siatkówką** – z bliska widać nieostro. Koryguje ją soczewka **skupiająca**.'
```

## Dlaczego te soczewki pomagają?

```steps
title: Okulary przesuwają miejsce ostrości
steps:
  - icon: ↔️
    text: 'Oko krótkowzroczne skupia promienie za mocno – spotykają się, zanim dotrą do siatkówki. Skupianie trzeba trochę **osłabić**.'
  - icon: ➖
    text: 'Soczewka rozpraszająca rozchyla promienie. Oko nadal je skupia, ale spotykają się dalej – na siatkówce.'
  - icon: ↔️
    text: 'Oko dalekowzroczne skupia promienie za słabo – spotkałyby się dopiero za siatkówką. Skupianie trzeba **wzmocnić**.'
  - icon: ➕
    text: 'Soczewka skupiająca zaczyna zbierać promienie przed okiem. Oko kończy tę pracę wcześniej i promienie spotykają się na siatkówce.'
done: Rozumiem
```

```callout
kind: ciekawostka
title: Plus i minus na recepcie
text: 'Okulista zapisuje moc soczewek w **dioptriach** (D). Minus oznacza soczewkę rozpraszającą, plus – skupiającą. Recepta „−2,5 D” to okulary dla osoby krótkowzrocznej, „+1,5 D” – dla dalekowzrocznej. Im większa liczba, tym mocniej soczewka załamuje światło: soczewka 1 D ma ogniskową 1 m, a 2 D – 0,5 m.'
```

```callout
kind: ciekawostka
title: Dlaczego babcia czyta z wyciągniętą ręką?
text: 'Z wiekiem soczewka oka twardnieje i coraz słabiej się uwypukla. Akomodacja słabnie, więc po 40. roku życia wiele osób gorzej widzi z bliska, choć oko ma zwykłą długość. To **starczowzroczność**. Pomagają tu również soczewki skupiające – okulary do czytania.'
```

## Doświadczenie: model oka z lupy

**Problem badawczy:** Jak soczewka rozpraszająca poprawia obraz w „za długim” oku?

**Potrzebujesz:** lupy (soczewka oka), białej kartki (siatkówka), okularów osoby krótkowzrocznej (jeśli ktoś w domu ma – to soczewka rozpraszająca), lampki albo okna jako dalekiego przedmiotu.

1. Ustaw kartkę za lupą tak, żeby obraz okna był ostry. To „zdrowe oko”.
2. Odsuń kartkę o 2–3 cm dalej. Obraz się rozmywa – oko jest „za długie”, jak przy krótkowzroczności.
3. Nie ruszając kartki ani lupy, wstaw przed lupę okulary osoby krótkowzrocznej. Poruszaj nimi trochę bliżej i dalej.
4. Opisz, co się dzieje z obrazem.

```reveal
title: Wynik i wniosek
prompt: 'Co powinno się stać w kroku 3? Jaki z tego wniosek?'
hint: 'Soczewka rozpraszająca rozchyla promienie, zanim dotrą do lupy.'
answer: 'Po wstawieniu soczewki rozpraszającej obraz na odsuniętej kartce znów staje się ostry (dla jednego położenia okularów). Soczewka rozproszyła promienie, więc lupa skupiła je dalej – akurat na kartce. **Wniosek:** soczewka rozpraszająca przesuwa miejsce ostrości dalej od soczewki oka i koryguje krótkowzroczność. Jeśli obraz się nie wyostrza, okulary mogą mieć za słabą albo za mocną soczewkę – zmień odległość kartki.'
```

## Dbaj o wzrok

Gdy długo patrzysz z bliska, mięsień, który uwypukla soczewkę, męczy się. Rób przerwy przy czytaniu i ekranie: co jakiś czas popatrz przez okno w dal. Badania pokazują, że dzieci, które dużo czasu spędzają na dworze, w świetle dziennym, rzadziej stają się krótkowzroczne. Jeśli tablica albo litery z bliska zaczynają się rozmywać, powiedz o tym rodzicom i zbadaj wzrok u okulisty albo optometrysty. Więcej o budowie oka przeczytasz w lekcji biologii [Jak powstaje obraz? Oko](/lekcja/pp2025-sp-7-biologia/oko).

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jaki obraz powstaje na siatkówce zdrowego oka?
    options:
      - text: rzeczywisty, odwrócony i pomniejszony
        correct: true
      - text: pozorny, prosty i powiększony
        feedback: Taki obraz daje lupa. Obraz pozorny nie mógłby powstać na siatkówce – tworzą go tylko przedłużenia promieni.
      - text: rzeczywisty, prosty i tej samej wielkości
        feedback: Obraz na siatkówce jest odwrócony i dużo mniejszy od przedmiotu.
  - question: Co dzieje się z soczewką oka, gdy przenosisz wzrok z tablicy na zeszyt?
    options:
      - text: staje się bardziej wypukła – jej ogniskowa się skraca
        correct: true
      - text: spłaszcza się
        feedback: Spłaszcza się przy patrzeniu w dal. Z bliska musi skupiać promienie mocniej.
      - text: przesuwa się bliżej siatkówki
        feedback: Soczewka oka nie przesuwa się – zmienia kształt.
  - question: Osoba krótkowzroczna patrzy na daleki znak drogowy. Gdzie powstaje jego obraz?
    options:
      - text: przed siatkówką
        correct: true
      - text: za siatkówką
        feedback: Tak jest przy dalekowzroczności. Oko krótkowzroczne jest za długie.
      - text: na siatkówce
        feedback: Tak jest w zdrowym oku. Oko krótkowzroczne jest za długie, więc promienie spotykają się przed siatkówką.
  - question: Jakie okulary dobierze lekarz osobie dalekowzrocznej?
    options:
      - text: ze szkłami skupiającymi (plus)
        correct: true
      - text: ze szkłami rozpraszającymi (minus)
        feedback: Szkła rozpraszające przesunęłyby obraz jeszcze dalej za siatkówkę.
      - text: ze zwykłymi szybkami bez soczewek
        feedback: Zwykłe szybki nie zmieniają biegu promieni, więc obraz nadal powstawałby za siatkówką.
  - question: Na recepcie napisano „−3 D”. Co to oznacza?
    options:
      - text: soczewkę rozpraszającą – dla osoby krótkowzrocznej
        correct: true
      - text: soczewkę skupiającą – dla osoby dalekowzrocznej
        feedback: Plus oznacza soczewkę skupiającą, a minus – rozpraszającą.
      - text: że okulary są potrzebne tylko trzy dni
        feedback: Litera D oznacza dioptrie – jednostkę mocy soczewki, a nie dni.
```

## Podsumowanie

- Rogówka i soczewka oka działają jak soczewka skupiająca: tworzą na siatkówce obraz rzeczywisty, odwrócony i pomniejszony.
- **Akomodacja**: soczewka oka uwypukla się przy patrzeniu z bliska i spłaszcza przy patrzeniu w dal, żeby obraz zawsze powstawał na siatkówce.
- **Krótkowzroczność**: oko za długie, obraz dalekich przedmiotów powstaje przed siatkówką. Korygują ją soczewki **rozpraszające** (minus).
- **Dalekowzroczność**: oko za krótkie, obraz bliskich przedmiotów powstaje za siatkówką. Korygują ją soczewki **skupiające** (plus).
- Soczewki w okularach przesuwają miejsce, w którym spotykają się promienie, tak żeby trafiło na siatkówkę.
