---
title: "Notatka z doświadczenia: od pytania do wniosku"
requirements: ["1.3", "1.6", "1.7"]
minutes: 45
status: szkic
goals:
  - przeprowadzisz (w laboratorium i w domu) badanie stygnięcia herbaty,
  - zapiszesz wyniki w tabeli,
  - sporządzisz notatkę z doświadczenia według stałego planu,
  - sformułujesz wniosek i porównasz go z wynikami innych osób.
keywords: [notatka z doświadczenia, tabela wyników, wniosek, stygnięcie, dyskusja wyników]
---

## Herbata pod spodkiem

Babcia zawsze przykrywa kubek herbaty spodkiem. – Żeby nie wystygła – mówi. Czy to działa? A może to tylko przyzwyczajenie?

To dobre pytanie badawcze. Dziś przeprowadzimy całe badanie – od pytania do wniosku – i nauczymy się je **zapisywać**. Dobra notatka pozwala innym powtórzyć Twoje doświadczenie i sprawdzić, czy dojdą do tego samego.

## Plan notatki

```steps
title: Siedem części notatki z doświadczenia
steps:
  - icon: ❓
    title: 1. Pytanie badawcze
    text: 'Co chcesz sprawdzić? „Czy przykryta herbata stygnie wolniej niż nieprzykryta?”'
  - icon: 💡
    title: 2. Hipoteza
    text: 'Twoje przypuszczenie, zapisane **przed** doświadczeniem. „Przykryta herbata stygnie wolniej.”'
  - icon: 🧰
    title: 3. Przyrządy i materiały
    text: 'Czego potrzebujesz? Dwa jednakowe kubki, pokrywka, gorąca woda lub herbata, dwa termometry, stoper, miarka.'
  - icon: 📝
    title: 4. Przebieg
    text: 'Co robisz krok po kroku. Wypisz: co **zmieniasz** (pokrywka), co **mierzysz** (temperatura co 4 minuty), co zostawiasz **bez zmian** (ilość herbaty, temperatura początkowa, kubki, miejsce).'
  - icon: 📊
    title: 5. Wyniki
    text: 'Pomiary zapisane w **tabeli** – z jednostkami w nagłówkach.'
  - icon: ✅
    title: 6. Wnioski
    text: 'Odpowiedź na pytanie badawcze. Czy hipoteza się potwierdziła?'
  - icon: ⚠️
    title: 7. Źródła niedokładności
    text: 'Co mogło zaburzyć wyniki? Co można poprawić następnym razem?'
done: Zaczynamy badanie
```

## Laboratorium: dwa kubki

Kubek **A** to wzorzec: 250 ml herbaty, bez pokrywki. W kubku **B** zmieniamy **jedną** rzecz. Jedna sekunda animacji to jedna minuta doświadczenia.

```scene
model: fizyka/stygniecie
title: Która herbata wystygnie szybciej?
caption: Zmieniaj warunki w kubku B i obserwuj termometry oraz wykres. Po 30 minutach doświadczenie zaczyna się od nowa.
height: 500
controls:
  - { id: pokrywka, label: Pokrywka na kubku B, type: toggle, value: false }
  - { id: objetosc, label: Herbata w kubku B, type: slider, min: 100, max: 400, step: 50, value: 250, unit: ml }
  - { id: pokoj, label: Temperatura w pokoju, type: slider, min: 0, max: 30, step: 1, value: 20, unit: "°C" }
steps:
  - title: Dwa jednakowe kubki
    text: Do dwóch jednakowych kubków nalewamy po **250 ml** herbaty o temperaturze **90 °C**. Kubki stoją obok siebie, w pokoju jest 20 °C.
    focus: kubek-a
    state: { pokrywka: false, objetosc: 250, pokoj: 20 }
  - title: Termometry
    text: W każdym kubku jest sonda termometru elektronicznego. Temperaturę widać na odczytach obok kubków.
    focus: termometr
  - title: Zmieniamy jedną rzecz
    text: 'Kubek B przykrywamy pokrywką. To **jedyna** różnica między kubkami.'
    focus: pokrywka
    state: { pokrywka: true }
  - title: Para
    text: 'Nad otwartym kubkiem unosi się para. Gorąca woda **paruje**, a parowanie zabiera ciepło. Pokrywka zatrzymuje parę w kubku.'
    focus: para
  - title: Wykres rośnie
    text: 'Na tablicy powstaje wykres. Punkty to pomiary co 2 minuty, **niebieski** to kubek A, **różowy** to kubek B. Żółta przerywana linia to temperatura w pokoju.'
    focus: wykres
  - title: Wynik
    text: 'Po 20 minutach herbata w kubku A ma około **58 °C**, a w przykrytym kubku B około **70 °C**. Przykryta herbata stygnie wolniej.'
    focus: kubek-b
  - title: Teraz Ty
    text: 'Zdejmij pokrywkę i sprawdź inne pytanie: czy **mniej** herbaty stygnie szybciej? Zmieniaj tylko ilość herbaty w kubku B.'
    state: { pokrywka: false, objetosc: 100 }
parts:
  - id: kubek-a
    name: Kubek A (wzorzec)
    text: 250 ml herbaty, bez pokrywki. Jego warunków nie zmieniamy – porównujemy z nim kubek B.
  - id: kubek-b
    name: Kubek B
    text: W tym kubku zmieniamy **jedną** rzecz naraz – pokrywkę albo ilość herbaty.
  - id: termometr
    name: Termometry
    text: Sondy termometrów elektronicznych zanurzone w herbacie. Odczyt co 0,1 °C.
  - id: pokrywka
    name: Pokrywka
    text: Ogranicza parowanie i ucieczkę ciepłego powietrza znad herbaty.
  - id: para
    name: Para nad kubkiem
    text: Im gorętsza herbata, tym więcej pary. Parowanie zabiera ciepło – dlatego otwarta herbata stygnie szybciej.
  - id: wykres
    name: Wykres temperatury
    text: Na osi poziomej jest czas (w minutach), na osi pionowej temperatura (w °C). Każdy punkt to jeden pomiar.
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'Model stygnięcia jest prosty: im większa różnica temperatur między herbatą a pokojem, tym szybciej herbata stygnie. Prawdziwe wyniki zależą też od kształtu i materiału kubka, od przeciągu i od tego, czy herbata jest mieszana. Liczby z modelu są realistyczne, ale Twoje pomiary mogą wyjść inne.'
```

## Przykładowa notatka

Tak może wyglądać notatka z tego badania.

```callout
kind: zapamietaj
title: 'Notatka: Czy przykryta herbata stygnie wolniej?'
text: |
  - **Pytanie badawcze:** Czy przykryta herbata stygnie wolniej niż nieprzykryta?
  - **Hipoteza:** Przykryta herbata stygnie wolniej.
  - **Przyrządy i materiały:** 2 jednakowe kubki, pokrywka, czajnik, 2 termometry kuchenne, stoper, miarka kuchenna.
  - **Przebieg:** Do obu kubków nalano po 250 ml gorącej wody o temperaturze 90 °C. Kubek B przykryto pokrywką. Co 4 minuty odczytywano temperaturę w obu kubkach. Bez zmian: ilość wody, kubki, miejsce na stole, temperatura w pokoju (20 °C).
  - **Wyniki:** w tabeli poniżej.
  - **Wniosek:** Po 20 minutach woda w przykrytym kubku miała o 12 °C wyższą temperaturę niż w otwartym. Hipoteza się potwierdziła: przykryta herbata stygnie wolniej.
  - **Źródła niedokładności:** termometry odczytywane co 1 °C, odczyt w obu kubkach nie w tej samej chwili, przeciąg z okna.
```

Tabela wyników do tej notatki:

| czas $t$ [min] | 0 | 4 | 8 | 12 | 16 | 20 |
|---|---|---|---|---|---|---|
| temperatura w kubku A (otwartym) [°C] | 90 | 82 | 75 | 69 | 63 | 58 |
| temperatura w kubku B (przykrytym) [°C] | 90 | 86 | 81 | 77 | 74 | 70 |

```callout
kind: wskazowka
title: Dobra tabela
text: 'W nagłówku każdego wiersza (albo kolumny) zapisz **nazwę wielkości i jednostkę** w nawiasie kwadratowym, np. „czas [min]”. W komórkach są wtedy same liczby. Czas – to, co ustalasz z góry – wpisz w pierwszym wierszu.'
```

## Wniosek to odpowiedź na pytanie

Wniosek nie jest powtórzeniem wyników. To **odpowiedź na pytanie badawcze**, poparta wynikami.

```reveal
title: Zadanie – napisz wniosek
prompt: 'Pytanie badawcze: „Czy w mniejszej ilości herbata stygnie szybciej?”. Wyniki po 20 minutach: 100 ml – 51 °C, 250 ml – 58 °C, 400 ml – 62 °C (wszystkie kubki otwarte, temperatura początkowa 90 °C). Napisz wniosek.'
hint: Zacznij od odpowiedzi „tak” albo „nie”, a potem podaj dowód z wyników.
answer: 'Tak – **im mniej herbaty w kubku, tym szybciej stygnie**. Po 20 minutach 100 ml herbaty ostygło do 51 °C, a 400 ml – tylko do 62 °C. Hipoteza, że mała ilość stygnie szybciej, się potwierdziła. (Te liczby możesz sprawdzić w laboratorium, przesuwając suwak ilości herbaty).'
```

## Dyskusja: dlaczego wyniki się różnią?

Ola i Kuba wykonali w domach to samo doświadczenie z pokrywką. Ola dostała różnicę 12 °C po 20 minutach, a Kuba tylko 5 °C. Porozmawiajcie w grupach:

- Czy któreś z nich zrobiło błąd? Jak to sprawdzić?
- Co mogło być inne w ich doświadczeniach? (Pomyślcie o kubkach, pokrywkach, miejscu, termometrach.)
- Czy oba wyniki potwierdzają hipotezę?

```callout
kind: wskazowka
title: Jak rozmawiać o wynikach?
text: 'Porównuj **wyniki**, a nie osoby. Pytaj: „Jak wyglądał Twój pomiar?”, „Co było u Ciebie inne?”. Jeśli wyniki się różnią, ale oba potwierdzają tę samą regułę – to dobra wiadomość: reguła jest mocna.'
```

## Doświadczenie do domu: Twoja notatka

```callout
kind: uwaga
title: Bezpieczeństwo
text: Pracujesz z gorącą wodą! Wodę z czajnika nalewa osoba dorosła. Kubki stoją na stabilnym stole, z dala od krawędzi. Nie dotykaj gorącej wody i nie pij jej w trakcie doświadczenia.
```

Wybierz jedno pytanie i wykonaj badanie z termometrem kuchennym (albo termometrem do kąpieli dla niemowląt):

- Czy przykryta herbata stygnie wolniej?
- Czy herbata w szklance stygnie szybciej niż w kubku?
- Czy mieszanie łyżeczką przyspiesza stygnięcie?

Zapisz notatkę według siedmiu punktów i przynieś ją na lekcję. Porównacie wyniki w klasie.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Kiedy zapisujemy hipotezę?
    options:
      - text: przed wykonaniem doświadczenia
        correct: true
      - text: po zapisaniu wyników
        feedback: Hipoteza zapisana po doświadczeniu to już nie przypuszczenie, tylko dopasowanie do wyników.
      - text: wcale nie trzeba jej zapisywać
  - question: Który zapis nagłówka tabeli jest poprawny?
    options:
      - text: temperatura [°C]
        correct: true
      - text: temperatura
        feedback: Brakuje jednostki.
      - text: '[°C]'
        feedback: Brakuje nazwy wielkości.
  - question: 'W badaniu „Czy przykryta herbata stygnie wolniej?” co powinno być takie samo w obu kubkach?'
    multiple: true
    options:
      - text: ilość herbaty
        correct: true
      - text: temperatura początkowa
        correct: true
      - text: rodzaj kubka
        correct: true
      - text: przykrycie
        feedback: To jest właśnie to, co zmieniamy.
  - question: Co jest wnioskiem z badania?
    options:
      - text: Przykryta herbata stygnie wolniej – po 20 minutach była o 12 °C cieplejsza.
        correct: true
      - text: Po 20 minutach herbata miała 58 °C i 70 °C.
        feedback: To są wyniki. Wniosek odpowiada na pytanie badawcze.
      - text: Lubię ciepłą herbatę.
```

## Podsumowanie

- Notatka z doświadczenia ma stały plan: **pytanie, hipoteza, przyrządy, przebieg, wyniki, wnioski, źródła niedokładności**.
- Wyniki zapisujemy w **tabeli**. W nagłówkach podajemy nazwę wielkości i jednostkę.
- **Wniosek** to odpowiedź na pytanie badawcze poparta wynikami.
- Przykryta herbata stygnie wolniej, bo pokrywka ogranicza parowanie.
- Różne wyniki w różnych domach to okazja do rozmowy: co było inne i czy reguła się potwierdza?
