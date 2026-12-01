---
title: "Ładunek bez dotykania: indukcja elektrostatyczna"
requirements: ["VI.4", "VI.5", "VI.15.a"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak naelektryzowane ciało przesuwa elektrony w metalu, choć go nie dotyka,
  - wytłumaczysz, dlaczego naelektryzowany balon przyciąga obojętną puszkę i skrawki papieru,
  - naelektryzujesz elektroskop przez indukcję i przewidzisz znak jego ładunku,
  - rozpoznasz elektroskopem znak nieznanego ładunku.
keywords: [indukcja elektrostatyczna, elektrony swobodne, przewodnik, elektroskop, uziemienie, polaryzacja]
---

## Puszka, która goni balon

Połóż na stole pustą aluminiową puszkę po napoju. Potrzyj balon o włosy i zbliż go do puszki – ale jej nie dotykaj. Puszka zaczyna się toczyć w stronę balonu. Odsuwasz balon, a ona toczy się za nim.

Puszka nie była naelektryzowana. Nikt jej nie dotknął i nie dostała ani jednego elektronu. Dlaczego więc balon ją przyciąga? Odpowiedź kryje się w metalu, z którego jest zrobiona.

## Elektrony uciekają przed laską

W metalu część elektronów nie należy do żadnego atomu. To **elektrony swobodne** – mogą się przesuwać po całym kawałku metalu. (Więcej o nich dowiesz się w lekcji [Co płynie w przewodzie?](/lekcja/pp2025-sp-8-fizyka/co-plynie-w-przewodzie).) Zobaczmy, co zrobią, gdy w pobliżu pojawi się ładunek.

```scene
model: fizyka/elektroskop
title: Laska blisko kulki, ale bez dotykania
caption: 'Przeciągaj laskę albo używaj suwaka, ale nie dosuwaj jej do samej kulki. Jeden znak na rysunku to wiele miliardów prawdziwych ładunków.'
height: 470
controls:
  - id: laska
    label: Laska
    type: choice
    value: ujemna
    options:
      - { value: ujemna, label: "plastikowa (−)" }
      - { value: dodatnia, label: "szklana (+)" }
  - { id: odleglosc, label: Odległość laski, type: slider, min: 0, max: 100, step: 1, value: 100 }
  - id: widok
    label: Pokaż
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie ładunki }
      - { value: nadmiar, label: tylko nadmiar i niedobór }
steps:
  - title: Obojętny elektroskop
    text: 'Elektroskop jest obojętny: w kulce i w listkach jest tyle samo elektronów co jonów dodatnich. Laska z nadmiarem elektronów jest jeszcze daleko.'
    state: { laska: ujemna, odleglosc: 100, ladunek: 0, widok: wszystkie }
  - title: Przysuwamy laskę
    text: 'Laska zbliża się do kulki, ale jej nie dotyka. Jej elektrony **odpychają** elektrony swobodne w metalu. Część z nich przesuwa się po pręcie w dół, do listków. Listki mają teraz nadmiar elektronów i się rozchylają.'
    state: { laska: ujemna, odleglosc: 12, ladunek: 0, widok: wszystkie }
  - title: Co zostało w kulce?
    text: 'W kulce brakuje teraz elektronów, więc ma ładunek **dodatni** – przeciwny do ładunku laski. Jony nigdzie się nie ruszyły. Przesunęły się tylko elektrony.'
    focus: kulka
    state: { laska: ujemna, odleglosc: 12, ladunek: 0, widok: wszystkie }
  - title: Odsuwamy laskę
    text: 'Laska się oddala i elektrony wracają na swoje miejsca. Listki opadają. Elektroskop przez cały czas był obojętny – żaden elektron go nie opuścił.'
    state: { laska: ujemna, odleglosc: 100, ladunek: 0, widok: wszystkie }
  - title: Laska dodatnia
    text: 'Szklana laska ma niedobór elektronów. **Przyciąga** elektrony swobodne do kulki. Listkom brakuje teraz elektronów – mają ładunek dodatni i też się rozchylają.'
    state: { laska: dodatnia, odleglosc: 12, ladunek: 0, widok: wszystkie }
  - title: Tylko nadmiar i niedobór
    text: 'W podręcznikach rysuje się zwykle tylko nadmiar (−) i niedobór (+) elektronów. Bliżej laski – ładunek przeciwnego znaku, dalej – tego samego znaku co laska.'
    state: { laska: dodatnia, odleglosc: 12, ladunek: 0, widok: nadmiar }
parts:
  - id: laska
    name: Laska
    text: 'Naelektryzowany izolator. Działa na elektrony w metalu na odległość – przez swoje pole elektryczne.'
  - id: kulka
    name: Kulka
    text: 'Bliższa część metalu. Dostaje ładunek przeciwnego znaku niż laska.'
  - id: listki
    name: Listki
    text: 'Dalsza część metalu. Dostaje ładunek tego samego znaku co laska – dlatego listki się rozchylają.'
  - id: elektrony
    name: Elektrony swobodne
    text: 'Przesuwają się w metalu: odpychane przez ładunek ujemny, przyciągane przez dodatni.'
  - id: jony
    name: Jony metalu
    text: 'Stoją w miejscu. Tam, skąd elektrony się odsunęły, przeważa ładunek dodatni jonów.'
```

```callout
kind: definicja
title: Indukcja elektrostatyczna
text: 'Gdy do przewodnika zbliżamy ciało naelektryzowane, elektrony swobodne w przewodniku przesuwają się: ładunek ujemny je odpycha, a dodatni przyciąga. W części **bliższej** ciała naelektryzowanego zbiera się ładunek **przeciwnego** znaku, a w części **dalszej** – ładunek **tego samego** znaku. To zjawisko nazywamy **indukcją elektrostatyczną**. Cały przewodnik nadal jest obojętny – ładunki tylko się rozdzieliły.'
```

## Dlaczego puszka toczy się za balonem?

Teraz możesz rozwiązać zagadkę z początku lekcji.

```steps
title: Siły na puszkę
steps:
  - icon: 🎈
    text: 'Balon ma ładunek ujemny. Przez indukcję elektrony swobodne w puszce odsuwają się na jej dalszą stronę.'
  - icon: ➕
    text: 'Bliższa strona puszki ma teraz ładunek **dodatni**. Balon ją **przyciąga**.'
  - icon: ➖
    text: 'Dalsza strona puszki ma ładunek **ujemny**. Balon ją **odpycha** – ale słabiej, bo jest dalej.'
  - icon: ⚖️
    title: Wniosek
    text: 'Siła elektryczna słabnie z odległością, więc przyciąganie bliższej strony wygrywa z odpychaniem dalszej. W sumie puszka jest **przyciągana** i toczy się w stronę balonu.'
done: Zagadka rozwiązana
```

A skrawki papieru? Papier to izolator – elektrony nie mogą po nim wędrować. W każdej cząsteczce papieru chmura elektronów przesuwa się jednak odrobinę w stronę balonu albo od niego. Cząsteczki ustawiają się jak malutkie pary „plus–minus”, a wynik jest ten sam: bliżej balonu jest ładunek przeciwnego znaku i papier jest przyciągany. Działa to słabiej niż w metalu, dlatego balon unosi tylko lekkie skrawki.

## Elektryzowanie przez indukcję

Indukcja pozwala naelektryzować elektroskop **bez oddawania mu ani jednego elektronu z laski**. Potrzebny jest do tego palec.

```scene
model: fizyka/elektroskop
title: Elektryzowanie przez indukcję
caption: 'Przejdź kroki po kolei. Dotknięcie palcem łączy elektroskop z Ziemią – elektrony mogą wtedy odpłynąć do Ziemi albo z niej przypłynąć.'
height: 470
controls:
  - { id: odleglosc, label: Odległość laski, type: slider, min: 0, max: 100, step: 1, value: 29 }
  - { id: uziemienie, label: Dotknij kulki palcem, type: toggle, value: false }
  - id: widok
    label: Pokaż
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie ładunki }
      - { value: nadmiar, label: tylko nadmiar i niedobór }
steps:
  - title: Laska blisko
    text: 'Laska z ładunkiem ujemnym jest blisko kulki. Elektrony uciekły do listków, które się rozchyliły.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 0, uziemienie: false, widok: wszystkie }
  - title: Dotykamy kulki palcem
    text: 'Elektrony odpychane przez laskę mają teraz drogę ucieczki dalej niż do listków – przez ciało do Ziemi. Odpływają, a listki **opadają**.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 0, uziemienie: true, widok: wszystkie }
  - title: Zabieramy palec
    text: 'Najpierw zabieramy palec – laska wciąż jest blisko. Nic się nie zmienia, ale droga powrotu dla elektronów jest już zamknięta.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 2, uziemienie: false, widok: wszystkie }
  - title: Odsuwamy laskę
    text: 'Teraz odsuwamy laskę. Brakujących elektronów nic już nie uzupełni. Niedobór rozkłada się po całym metalu i listki się rozchylają. Elektroskop ma ładunek **dodatni** – przeciwny do ładunku laski.'
    state: { laska: ujemna, odleglosc: 100, ladunek: 2, uziemienie: false, widok: wszystkie }
  - title: Laska nic nie straciła
    text: 'Policz minusy na lasce: wciąż są cztery. Laska tylko „przegoniła” elektrony z elektroskopu do Ziemi. Tym samym ładunkiem można naelektryzować wiele elektroskopów po kolei.'
    focus: laska
    state: { laska: ujemna, odleglosc: 100, ladunek: 2, uziemienie: false, widok: wszystkie }
parts:
  - id: palec
    name: Palec
    text: 'Ciało człowieka przewodzi. Palec łączy elektroskop z Ziemią – ogromnym zbiornikiem elektronów.'
  - id: laska
    name: Laska
    text: 'Przez cały czas zachowuje swój ładunek – niczego nie oddaje.'
  - id: listki
    name: Listki
    text: 'Opadają, gdy elektroskop jest połączony z Ziemią, i rozchylają się, gdy na końcu zostaje w nim niedobór elektronów.'
```

```callout
kind: zapamietaj
title: Kolejność ma znaczenie
text: 'Przy elektryzowaniu przez indukcję: 1) zbliż laskę, 2) dotknij kulki palcem, 3) **zabierz palec**, 4) dopiero teraz odsuń laskę. Elektroskop dostaje ładunek **przeciwnego** znaku niż laska. Jeśli odsuniesz laskę, zanim zabierzesz palec, elektrony wrócą z Ziemi i elektroskop zostanie obojętny.'
```

## Jak elektroskopem rozpoznać znak ładunku?

Sam elektroskop nie powie Ci, czy ładunek jest dodatni, czy ujemny. Wystarczy jednak naelektryzować go ładunkiem znanego znaku. Potem zbliżamy do kulki ciało o nieznanym ładunku – bez dotykania.

```scene
model: fizyka/elektroskop
title: Elektroskop z ładunkiem ujemnym i nieznana laska
caption: 'Elektroskop ma na początku nadmiar elektronów. Wybierz laskę i powoli ją przysuwaj. Obserwuj, czy listki rozchylają się bardziej, czy opadają.'
height: 470
params: { widok: nadmiar, znakLaski: false }
controls:
  - id: laska
    label: Laska
    type: choice
    value: ujemna
    options:
      - { value: ujemna, label: "laska A" }
      - { value: dodatnia, label: "laska B" }
  - { id: odleglosc, label: Odległość laski, type: slider, min: 0, max: 100, step: 1, value: 100 }
steps:
  - title: Elektroskop z ładunkiem ujemnym
    text: 'Elektroskop naelektryzowano wcześniej ładunkiem ujemnym. Listki są lekko rozchylone.'
    state: { laska: ujemna, odleglosc: 100, ladunek: -2 }
  - title: Laska A
    text: 'Zbliżamy laskę A. Listki rozchylają się **bardziej**. Laska odpycha elektrony do listków, więc ma ładunek tego samego znaku co elektroskop – ujemny.'
    state: { laska: ujemna, odleglosc: 30, ladunek: -2 }
  - title: Laska B
    text: 'Zbliżamy laskę B. Listki **opadają**. Laska ściąga elektrony z listków do kulki, więc ma ładunek przeciwnego znaku – dodatni.'
    state: { laska: dodatnia, odleglosc: 30, ladunek: -2 }
  - title: Jeszcze bliżej
    text: 'Gdy laskę B przysuniesz jeszcze bliżej, listki mogą się znowu lekko rozchylić – teraz z ładunkiem dodatnim. Dlatego obserwujemy **pierwszy** ruch listków, gdy laska dopiero się zbliża.'
    state: { laska: dodatnia, odleglosc: 4, ladunek: -2 }
```

## Doświadczenie: indukcja w pracowni

Zrób to doświadczenie szkolnym elektroskopem (albo elektroskopem ze słoika z poprzedniej lekcji).

**Problem badawczy:** Czy można naelektryzować elektroskop, nie dotykając go naelektryzowaną laską?

**Hipoteza:** Jeśli zbliżymy laskę, dotkniemy kulki palcem, zabierzemy palec i dopiero potem odsuniemy laskę, elektroskop zostanie naelektryzowany ładunkiem przeciwnego znaku niż laska.

**Potrzebujesz:** elektroskopu, plastikowej laski (albo linijki), wełnianej ściereczki, szklanej pałeczki i jedwabnej (albo bawełnianej) ściereczki.

1. Rozładuj elektroskop, dotykając kulki palcem.
2. Potrzyj plastikową laskę wełną. Zbliż ją do kulki na 2–3 cm. Zapisz, co robią listki.
3. Nie ruszając laską, dotknij kulki palcem. Zabierz palec. Odsuń laskę. Zapisz, co robią listki.
4. Sprawdź znak: zbliż powoli tę samą plastikową laskę. Listki opadają czy rozchylają się bardziej?
5. Rozładuj elektroskop i powtórz kroki 2–4 ze szklaną pałeczką potartą jedwabiem.

```reveal
title: Co powinno wyjść?
prompt: 'Opisz obserwacje z kroków 2–4 i podaj wniosek. Co mogło pójść nie tak, jeśli po kroku 3 listki wiszą razem?'
hint: 'W kroku 4 zbliżasz laskę o znanym ładunku do elektroskopu o ładunku, który chcesz poznać.'
answer: 'W kroku 2 listki się rozchylają, choć laska nie dotyka kulki (indukcja). Po dotknięciu palcem opadają. Po zabraniu palca i odsunięciu laski znów się rozchylają – elektroskop jest naelektryzowany. W kroku 4 zbliżana plastikowa laska (ujemna) sprawia, że listki **opadają** – więc elektroskop ma ładunek **dodatni**, przeciwny do laski. **Wniosek:** hipoteza się potwierdziła. Jeśli po kroku 3 listki wiszą razem, najczęściej odsunięto laskę, zanim zabrano palec, albo laska dotknęła kulki. Pomaga też suche powietrze w pracowni.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Do obojętnej metalowej kuli zbliżamy (bez dotykania) laskę z ładunkiem dodatnim. Co się dzieje w kuli?
    options:
      - text: Elektrony swobodne przesuwają się na stronę bliższą lasce.
        correct: true
      - text: Protony przesuwają się na stronę dalszą od laski.
        feedback: Jony dodatnie w metalu stoją w miejscu. Przesuwają się elektrony swobodne.
      - text: Kula dostaje elektrony z laski.
        feedback: Laska nie dotyka kuli, więc żaden elektron nie przechodzi między nimi.
  - question: Jaki ładunek ma cała kula z poprzedniego pytania, gdy laska jest blisko?
    options:
      - text: Cała kula jest obojętna – ładunki tylko się rozdzieliły.
        correct: true
      - text: dodatni
        feedback: Kula nie oddała ani nie dostała żadnego elektronu. Jej części mają ładunki przeciwne, ale w sumie dają zero.
      - text: ujemny
        feedback: Kula nie dostała żadnego elektronu. Jej części mają ładunki przeciwne, ale w sumie dają zero.
  - question: Dlaczego naelektryzowany grzebień przyciąga obojętną aluminiową kulkę?
    options:
      - text: Bliżej grzebienia gromadzi się ładunek przeciwnego znaku, a przyciąganie bliższej części wygrywa z odpychaniem dalszej.
        correct: true
      - text: Bo grzebień oddaje kulce część swoich elektronów.
        feedback: Kulka jest przyciągana, zanim zetknie się z grzebieniem.
      - text: Bo grzebień jest magnesem.
        feedback: To oddziaływanie elektryczne, nie magnetyczne. Plastikowy grzebień nie przyciąga gwoździ.
  - question: 'Elektroskop elektryzujemy przez indukcję laską z ładunkiem ujemnym. Jaki ładunek będzie miał na końcu?'
    options:
      - text: dodatni
        correct: true
      - text: ujemny
        feedback: Laska odpycha elektrony, a palec pozwala im odpłynąć do Ziemi. Elektroskopowi zostaje niedobór elektronów.
      - text: żaden – zostanie obojętny
        feedback: Zostanie obojętny tylko wtedy, gdy odsuniesz laskę, zanim zabierzesz palec.
  - question: Elektroskop ma ładunek dodatni. Zbliżamy do niego nieznany ładunek i listki rozchylają się bardziej. Jaki znak ma ten ładunek?
    options:
      - text: dodatni
        correct: true
      - text: ujemny
        feedback: Ładunek ujemny przyciągnąłby elektrony do listków. Ich niedobór by zmalał i listki by opadły.
      - text: Nie da się tego stwierdzić.
        feedback: Da się – właśnie po tym, czy listki rozchylają się bardziej, czy opadają.
```

## Podsumowanie

- **Indukcja elektrostatyczna** to przesunięcie elektronów swobodnych w przewodniku pod wpływem pobliskiego ładunku. Bliżej tego ładunku gromadzi się ładunek przeciwnego znaku, dalej – tego samego znaku.
- Przy indukcji ciało jako całość pozostaje obojętne. Elektrony tylko się przesuwają, a jony stoją w miejscu.
- Ciała obojętne są przyciągane przez naelektryzowane, bo bliższa część ma ładunek przeciwnego znaku, a siła słabnie z odległością.
- Elektroskop można naelektryzować przez indukcję: zbliż laskę, dotknij kulki palcem, zabierz palec, odsuń laskę. Dostaje wtedy ładunek przeciwnego znaku niż laska.
- Elektroskop o znanym ładunku rozpoznaje znak innego ładunku: listki rozchylają się bardziej – ten sam znak, opadają – znak przeciwny.
