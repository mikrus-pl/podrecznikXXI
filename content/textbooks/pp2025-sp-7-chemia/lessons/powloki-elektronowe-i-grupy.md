---
title: "Powłoki elektronowe: dlaczego pierwiastki jednej grupy są do siebie podobne"
requirements: ["II.6", "II.2"]
minutes: 45
status: szkic
goals:
  - 'rozmieścisz elektrony atomu na powłokach K, L, M i N (dla pierwiastków o $Z$ od 1 do 20),'
  - 'odczytasz z układu okresowego liczbę powłok i liczbę elektronów walencyjnych (grupy 1–2 i 13–18),'
  - 'wyjaśnisz, dlaczego pierwiastki jednej grupy mają podobne właściwości,'
  - 'opiszesz, jak zmieniają się właściwości pierwiastków w okresie – od metali do niemetali.'
keywords: [powłoka elektronowa, elektrony walencyjne, grupa, okres, litowce, fluorowce, gazy szlachetne, metale, niemetale]
---

## Sód i potas – jak bliźniaki

Sód i potas to miękkie, srebrzyste metale. Oba można kroić nożem. Oba wrzucone do wody gwałtownie z nią reagują i wydzielają wodór. Oba łączą się z chlorem w białą sól: $\text{NaCl}$ i $\text{KCl}$.

W układzie okresowym leżą w tej samej kolumnie – w grupie 1. Neon i argon też leżą w jednej kolumnie i też są do siebie podobne: oba to bezbarwne gazy, które prawie z niczym nie reagują.

Skąd to podobieństwo, skoro sód i potas mają różną liczbę protonów (11 i 19)? Odpowiedź kryje się w tym, jak elektrony układają się wokół jądra.

## Chmura elektronowa ma warstwy

Z lekcji o budowie atomu wiesz, że elektrony tworzą wokół jądra chmurę elektronową. Ta chmura nie jest jednolita. Część elektronów przebywa blisko jądra, a część – dalej od niego.

Elektrony, które przebywają w podobnej odległości od jądra, tworzą jedną **powłokę elektronową**. Najbliżej jądra jest powłoka **K**, dalej **L**, potem **M** i **N**. Na rysunkach powłoki to okręgi – ale to tylko umowny znak, a nie tory elektronów.

Każda powłoka mieści ograniczoną liczbę elektronów. Dla pierwszych 20 pierwiastków wystarczy zapamiętać trzy liczby: na powłoce K mieszczą się najwyżej **2** elektrony, na L – **8**, a na M (do wapnia) – też **8**. Elektrony zajmują powłoki po kolei, od najbliższej jądra.

```scene
model: chemia/powloki-elektronowe
title: Elektrony zajmują powłoki po kolei
caption: 'Model powłokowy: okręgi to powłoki K, L, M, niebieskie kulki to elektrony, liczba w jądrze to jego ładunek. Rozmiary są umowne. Kliknij kolorowe pole w małym układzie okresowym, żeby zmienić pierwiastek.'
height: 470
params: { widok: atom }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    value: H
    options: [{ value: H, label: H }, { value: He, label: He }, { value: C, label: C }, { value: N, label: N }, { value: O, label: O }, { value: Ne, label: Ne }, { value: S, label: S }, { value: Ar, label: Ar }]
  - { id: walencyjne, label: Elektrony walencyjne, type: toggle, value: false }
steps:
  - title: 'Wodór: jeden elektron'
    text: 'Atom wodoru ma $1$ proton i $1$ elektron. Elektron zajmuje powłokę K. Zapisujemy to tak: $\text{K}^1$.'
    state: { pierwiastek: H, walencyjne: false }
  - title: 'Hel: powłoka K pełna'
    text: 'Hel ($Z = 2$) ma dwa elektrony. Powłoka K mieści najwyżej dwa, więc u helu jest pełna: $\text{K}^2$.'
    state: { pierwiastek: He, walencyjne: false }
  - title: 'Azot: druga powłoka'
    text: 'Azot ma $7$ elektronów. Dwa zajmują powłokę K, a pozostałe $5$ – powłokę L: $\text{K}^2\,\text{L}^5$.'
    state: { pierwiastek: N, walencyjne: false }
    focus: powloka-l
  - title: 'Neon: L też pełna'
    text: 'Neon ($Z = 10$): $\text{K}^2\,\text{L}^8$. Obie powłoki są pełne. Następny elektron musiałby trafić na nową powłokę M.'
    state: { pierwiastek: Ne, walencyjne: false }
  - title: 'Siarka: trzy powłoki'
    text: 'Siarka ma $16$ elektronów: $2 + 8 + 6$. Zapis: $\text{K}^2\,\text{L}^8\,\text{M}^6$.'
    state: { pierwiastek: S, walencyjne: false }
  - title: Ostatnia powłoka
    text: 'Elektrony z ostatniej, najdalszej powłoki nazywamy **walencyjnymi**. Siarka ma ich $6$. To one biorą udział w reakcjach.'
    state: { pierwiastek: S, walencyjne: true }
    focus: walencyjne
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Liczba w środku to ładunek jądra, czyli liczba protonów $Z$. Tyle samo elektronów ma obojętny atom.'
  - id: powloka-k
    name: Powłoka K
    text: 'Najbliższa jądra. Mieści najwyżej 2 elektrony.'
  - id: powloka-l
    name: Powłoka L
    text: 'Druga od jądra. Mieści najwyżej 8 elektronów.'
  - id: powloka-m
    name: Powłoka M
    text: 'Trzecia od jądra. U pierwiastków do wapnia mieści 8 elektronów.'
  - id: walencyjne
    name: Elektrony walencyjne
    text: 'Elektrony ostatniej powłoki. Tylko one przechodzą do innych atomów albo tworzą z nimi wspólne pary.'
  - id: konfiguracja
    name: Zapis powłok
    text: 'Litera to powłoka, mała liczba u góry – ile na niej elektronów. Suma liczb równa się $Z$.'
  - id: uklad-okresowy
    name: Wycinek układu okresowego
    text: 'Okresy 1–3 i grupy 1, 2, 13–18. Numer okresu to liczba powłok.'
```

```callout
kind: definicja
title: Powłoka elektronowa i elektrony walencyjne
text: '**Powłoka elektronowa** to zbiór elektronów, które przebywają w podobnej odległości od jądra. **Elektrony walencyjne** to elektrony ostatniej (zewnętrznej) powłoki atomu. W reakcjach chemicznych atom oddaje, przyjmuje albo uwspólnia właśnie elektrony walencyjne – jądro i powłoki wewnętrzne się nie zmieniają.'
```

## Adres w układzie okresowym zdradza powłoki

Nie musisz za każdym razem rozpisywać wszystkich elektronów. Wystarczy spojrzeć, gdzie pierwiastek leży w układzie okresowym.

```steps
title: Co mówi numer okresu i numer grupy?
steps:
  - icon: ↔️
    title: Okres = liczba powłok
    text: 'Pierwiastki okresu 1 mają jedną powłokę, okresu 2 – dwie, okresu 3 – trzy. Sód leży w okresie 3, więc ma trzy powłoki: K, L i M.'
  - icon: ↕️
    title: 'Grupy 1 i 2'
    text: 'Liczba elektronów walencyjnych to numer grupy. Sód (grupa 1) ma $1$ elektron walencyjny, magnez (grupa 2) – $2$.'
  - icon: '🔢'
    title: 'Grupy 13–18'
    text: 'Od numeru grupy odejmij $10$. Glin (grupa 13) ma $13 - 10 = 3$ elektrony walencyjne, chlor (grupa 17) – $7$, argon (grupa 18) – $8$.'
  - icon: ⚠️
    title: Wyjątek – hel
    text: 'Hel leży w grupie 18, ale ma tylko $2$ elektrony. Jego jedyna powłoka K jest jednak pełna – tak jak ostatnie powłoki neonu i argonu.'
done: Umiem odczytać
```

Przykład: fosfor leży w okresie 3 i w grupie 15. Ma więc trzy powłoki i $15 - 10 = 5$ elektronów walencyjnych. Jego liczba atomowa to $15$, więc rozkład elektronów to $\text{K}^2\,\text{L}^8\,\text{M}^5$ – i rzeczywiście $2 + 8 + 5 = 15$.

## Rodzina w jednej kolumnie

Ustaw obok siebie atomy z jednej grupy. Porównaj liczbę powłok i liczbę elektronów na ostatniej powłoce.

```scene
model: chemia/rodziny-pierwiastkow
title: Atomy jednej grupy obok siebie
caption: 'Atomy stoją jeden pod drugim, jak w kolumnie układu okresowego. Przełącznik wyróżnia elektrony walencyjne. Rozmiary atomów są umowne.'
height: 480
markers: false
controls:
  - id: uklad
    label: Grupa
    type: choice
    value: grupa-1
    options: [{ value: grupa-1, label: grupa 1 }, { value: grupa-2, label: grupa 2 }, { value: grupa-17, label: grupa 17 }, { value: grupa-18, label: grupa 18 }]
  - { id: walencyjne, label: Elektrony walencyjne, type: toggle, value: false }
steps:
  - title: Lit, sód, potas
    text: 'Trzy metale z grupy 1. Z góry na dół przybywa powłok: lit ma dwie, sód trzy, potas cztery.'
    state: { uklad: grupa-1, walencyjne: false }
  - title: Wspólna cecha
    text: 'Na ostatniej powłoce każdy z nich ma **jeden** elektron. Atom łatwo oddaje ten jeden elektron – dlatego wszystkie trzy tworzą jony $1+$: $\text{Li}^+$, $\text{Na}^+$, $\text{K}^+$.'
    state: { uklad: grupa-1, walencyjne: true }
    focus: walencyjne
  - title: Coraz gwałtowniej
    text: 'Lit reaguje z wodą spokojnie, sód gwałtownie, a potas – bardzo gwałtownie. Elektron walencyjny potasu jest najdalej od jądra i najsłabiej przez nie przyciągany, więc potas oddaje go najłatwiej.'
    state: { uklad: grupa-1, walencyjne: true }
    focus: wlasciwosci
  - title: Fluor i chlor
    text: 'Fluorowce mają po **siedem** elektronów walencyjnych. Brakuje im jednego do ośmiu, więc chętnie go przyjmują i tworzą jony $1-$: $\text{F}^-$, $\text{Cl}^-$.'
    state: { uklad: grupa-17, walencyjne: true }
  - title: Gazy szlachetne
    text: 'Hel ma pełną powłokę K (2 elektrony), neon i argon – po osiem elektronów na ostatniej powłoce. Ich atomy nie muszą oddawać ani przyjmować elektronów, dlatego prawie nie reagują.'
    state: { uklad: grupa-18, walencyjne: true }
  - title: Twoja kolej
    text: 'Wybierz grupę 2. Ile elektronów walencyjnych mają beryl, magnez i wapń? Jaki ładunek będą miały ich jony?'
    state: { uklad: grupa-2, walencyjne: false }
parts:
  - id: jadro
    name: Jądro
    text: 'Liczba w jądrze to $Z$. W grupie rośnie z góry na dół.'
  - id: powloki
    name: Powłoki wewnętrzne
    text: 'Pełne powłoki bliżej jądra. Nie biorą udziału w reakcjach.'
  - id: walencyjne
    name: Elektrony walencyjne
    text: 'Elektrony ostatniej powłoki. W jednej grupie każdy atom ma ich tyle samo.'
  - id: konfiguracja
    name: Zapis powłok
    text: 'Nazwa, liczba atomowa i rozkład elektronów na powłokach.'
  - id: wlasciwosci
    name: Właściwość z doświadczenia
    text: 'Dla metali – jak reagują z wodą, dla niemetali – jak wyglądają.'
```

```callout
kind: zapamietaj
title: Dlaczego pierwiastki jednej grupy są podobne?
text: 'Atomy pierwiastków jednej grupy mają **tyle samo elektronów walencyjnych**. A w reakcjach chemicznych uczestniczą właśnie te elektrony. Dlatego pierwiastki jednej grupy reagują podobnie i tworzą związki o podobnych wzorach, na przykład $\text{LiCl}$, $\text{NaCl}$, $\text{KCl}$. Różnią się liczbą powłok – stąd różnice w tym, jak gwałtownie reagują.'
```

## W okresie: od metalu do niemetalu

Teraz przejdź wzdłuż wiersza układu okresowego – od sodu do argonu. Wszystkie te atomy mają po trzy powłoki. Zmienia się liczba elektronów na ostatniej z nich.

```scene
model: chemia/rodziny-pierwiastkow
title: Okres 3 i okres 2 – atom po atomie
caption: 'Kolor symbolu i tła pokazuje charakter pierwiastka – jak w układzie okresowym na poprzedniej lekcji. Kliknij atom, żeby zobaczyć jego zapis powłok. Rozmiary są umowne.'
height: 480
markers: false
controls:
  - id: uklad
    label: Okres
    type: choice
    value: okres-3
    options: [{ value: okres-3, label: okres 3 }, { value: okres-2, label: okres 2 }]
  - { id: walencyjne, label: Elektrony walencyjne, type: toggle, value: false }
steps:
  - title: Osiem atomów, trzy powłoki
    text: 'Od sodu do argonu każdy atom ma trzy powłoki. Z każdym krokiem w prawo przybywa jednego protonu w jądrze i jednego elektronu na powłoce M.'
    state: { uklad: okres-3, walencyjne: false }
  - title: Od 1 do 8
    text: 'Liczba elektronów walencyjnych rośnie: $1, 2, 3, 4, 5, 6, 7, 8$.'
    state: { uklad: okres-3, walencyjne: true }
    focus: konfiguracja
  - title: Metale po lewej
    text: 'Sód, magnez i glin mają 1–3 elektrony walencyjne. Łatwo je oddają – to metale.'
    state: { uklad: okres-3, walencyjne: true }
  - title: Niemetale po prawej
    text: 'Fosfor, siarka i chlor mają 5–7 elektronów walencyjnych. Chętniej przyjmują elektrony albo tworzą wspólne pary – to niemetale. Krzem leży pośrodku: to półmetal.'
    state: { uklad: okres-3, walencyjne: true }
    focus: wlasciwosci
  - title: Okres 2 – to samo
    text: 'W okresie 2 jest tak samo: lit i beryl to metale, bor – półmetal, od węgla do fluoru – niemetale, a na końcu gaz szlachetny neon.'
    state: { uklad: okres-2, walencyjne: true }
parts:
  - id: jadro
    name: Jądro
    text: 'Ładunek jądra rośnie o 1 przy każdym kroku w prawo.'
  - id: powloki
    name: Powłoki wewnętrzne
    text: 'W całym okresie takie same: w okresie 3 to pełne powłoki K i L.'
  - id: walencyjne
    name: Elektrony walencyjne
    text: 'Na ostatniej powłoce – od 1 u metalu z grupy 1 do 8 u gazu szlachetnego.'
  - id: konfiguracja
    name: Liczba elektronów walencyjnych
    text: 'Liczba w kółku przy symbolu.'
  - id: wlasciwosci
    name: Charakter pierwiastka
    text: 'Szary – metal, żółty – półmetal, zielony – niemetal, fioletowy – gaz szlachetny.'
```

Dlaczego właściwości zmieniają się w okresie stopniowo? W każdym kroku w prawo jądro ma o jeden proton więcej, a powłok jest tyle samo. Silniejsze jądro mocniej przyciąga elektrony walencyjne. Sód trzyma swój jeden elektron słabo i łatwo go oddaje. Chlor mocno przyciąga swoje elektrony i chętnie przyjmuje jeszcze jeden.

## Ćwiczenia

```reveal
title: Zadanie 1 – od adresu do powłok
prompt: 'Odczytaj z adresu w układzie okresowym liczbę powłok i elektronów walencyjnych, a potem zapisz rozkład elektronów na powłokach: a) magnez (okres 3, grupa 2), b) tlen (okres 2, grupa 16), c) wapń (okres 4, grupa 2).'
hint: 'Okres = liczba powłok. Dla grup 13–18 odejmij od numeru grupy 10. Suma elektronów musi być równa $Z$.'
parts:
  - label: 'a) magnez, Z = 12'
    task: '\text{Mg}:\ 3\ \text{powłoki},\ 2\ \text{elektrony walencyjne}'
    steps:
      - eq: '2 + 8 + 2 = 12'
    final: '\text{K}^2\,\text{L}^8\,\text{M}^2'
  - label: 'b) tlen, Z = 8'
    task: '\text{O}:\ 2\ \text{powłoki},\ 16 - 10 = 6\ \text{elektronów walencyjnych}'
    steps:
      - eq: '2 + 6 = 8'
    final: '\text{K}^2\,\text{L}^6'
  - label: 'c) wapń, Z = 20'
    task: '\text{Ca}:\ 4\ \text{powłoki},\ 2\ \text{elektrony walencyjne}'
    idea: 'Powłoki K, L i M zajmują po kolei $2$, $8$ i $8$ elektronów, a dwa ostatnie trafiają na powłokę N.'
    steps:
      - eq: '2 + 8 + 8 + 2 = 20'
    final: '\text{K}^2\,\text{L}^8\,\text{M}^8\,\text{N}^2'
```

```reveal
title: Zadanie 2 – kto jest do kogo podobny?
prompt: 'Brom ($\text{Br}$) leży w grupie 17, w okresie 4. Do którego pierwiastka jest bardziej podobny: do potasu (okres 4, grupa 1) czy do chloru (okres 3, grupa 17)? Ile elektronów walencyjnych ma brom i jaki jon będzie tworzył?'
hint: 'O podobieństwie decyduje liczba elektronów walencyjnych, a nie numer okresu.'
answer: 'Brom jest podobny do **chloru**, bo leży z nim w tej samej grupie. Ma tyle samo elektronów walencyjnych: $17 - 10 = 7$. Brakuje mu jednego elektronu do ośmiu, więc – jak chlor – tworzy jon $\text{Br}^-$, a z sodem związek $\text{NaBr}$, podobny do $\text{NaCl}$. Z potasem łączy go tylko numer okresu, czyli liczba powłok (cztery).'
```

## Sprawdź się

```quiz
title: Powłoki, grupy i okresy
questions:
  - question: 'Ile elektronów mieści najwyżej powłoka K?'
    options:
      - text: '2'
        correct: true
      - text: '8'
        feedback: 'Osiem mieści powłoka L. Powłoka K, najbliższa jądra, jest najmniejsza.'
      - text: '1'
        feedback: 'Jeden elektron ma na niej wodór, ale hel ma tam już dwa.'
  - question: 'Siarka ma $Z = 16$. Jak rozmieszczone są jej elektrony?'
    options:
      - text: '$\text{K}^2\,\text{L}^8\,\text{M}^6$'
        correct: true
      - text: '$\text{K}^8\,\text{L}^8$'
        feedback: 'Na powłoce K mieszczą się najwyżej 2 elektrony.'
      - text: '$\text{K}^2\,\text{L}^6\,\text{M}^8$'
        feedback: 'Elektrony zajmują powłoki po kolei – najpierw wypełnia się L (8), dopiero potem M.'
      - text: '$\text{K}^2\,\text{L}^{14}$'
        feedback: 'Powłoka L mieści najwyżej 8 elektronów.'
  - question: 'Pierwiastek leży w okresie 2 i w grupie 17. Ile ma powłok i ile elektronów walencyjnych?'
    options:
      - text: '2 powłoki i 7 elektronów walencyjnych'
        correct: true
      - text: '17 powłok i 2 elektrony walencyjne'
        feedback: 'Zamieniono znaczenie numerów. Okres mówi o liczbie powłok, a grupa – o elektronach walencyjnych.'
      - text: '2 powłoki i 17 elektronów walencyjnych'
        feedback: 'Dla grup 13–18 od numeru grupy odejmujemy 10: $17 - 10 = 7$.'
    explanation: 'To fluor: $\text{K}^2\,\text{L}^7$.'
  - question: 'Dlaczego lit, sód i potas mają podobne właściwości chemiczne?'
    options:
      - text: 'Ich atomy mają po jednym elektronie walencyjnym.'
        correct: true
      - text: 'Ich atomy mają tyle samo powłok.'
        feedback: 'Liczba powłok jest różna: 2, 3 i 4. Wspólna jest liczba elektronów na ostatniej powłoce.'
      - text: 'Ich jądra mają tyle samo protonów.'
        feedback: 'Każdy pierwiastek ma inną liczbę protonów – to ona odróżnia pierwiastki.'
      - text: 'Wszystkie są gazami.'
        feedback: 'To metale – ciała stałe, które można kroić nożem.'
  - question: 'Jak zmienia się charakter pierwiastków w okresie 3 od lewej do prawej?'
    options:
      - text: 'od metali przez półmetal do niemetali, a na końcu gaz szlachetny'
        correct: true
      - text: 'od niemetali do metali'
        feedback: 'Metale (sód, magnez, glin) są po lewej stronie okresu.'
      - text: 'wszystkie pierwiastki okresu są metalami'
        feedback: 'Siarka i chlor to niemetale, a argon to gaz szlachetny.'
    explanation: 'Na – Mg – Al to metale, Si – półmetal, P – S – Cl to niemetale, Ar – gaz szlachetny.'
```

## Podsumowanie

- Elektrony tworzą wokół jądra **powłoki**: K (najwyżej 2 elektrony), L (8), M (do wapnia 8), N. Zajmują je po kolei.
- **Elektrony walencyjne** to elektrony ostatniej powłoki. W reakcjach chemicznych biorą udział tylko one.
- **Numer okresu** to liczba powłok. **Liczba elektronów walencyjnych** to numer grupy (grupy 1–2) albo numer grupy minus 10 (grupy 13–18); hel ma 2.
- Pierwiastki jednej **grupy** mają tyle samo elektronów walencyjnych, dlatego reagują podobnie.
- W **okresie** liczba elektronów walencyjnych rośnie od 1 do 8, a właściwości zmieniają się od metali, przez półmetale, do niemetali i gazu szlachetnego.
