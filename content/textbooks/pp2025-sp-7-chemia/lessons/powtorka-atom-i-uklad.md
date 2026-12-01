---
title: "Powtórka: atom, jony i układ okresowy"
requirements: ["I.8", "II.1", "II.2", "II.3", "II.4", "II.5", "II.7", "II.10"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie pojęcia z Rozdziału 2: budowę atomu, drobiny, zapis jądra i izotopy, reakcje jądrowe oraz układ okresowy,'
  - 'utrwalisz definicje i wzory za pomocą fiszek, tabel porównawczych oraz zadań dopasowania,'
  - 'rozwiążesz zestaw zadań treningowych i sprawdzisz, które elementy masz już pewnie opanowane przed sprawdzianem.'
keywords: [powtórka, atom, proton, neutron, elektron, kation, anion, cząsteczka, izotopy, reakcja jądrowa, układ okresowy]
---

## Mapa całego Rozdziału 2 w jednej pigułce

W tym rozdziale zeszliśmy do najmniejszej skali materii – aż do wnętrza atomu – a potem spojrzeliśmy z góry na całą mapę 118 pierwiastków. Zanim przejdziesz do sprawdzianu, zbierzmy całą wiedzę w trzech przejrzystych zestawieniach.

### 1. Cząstki subatomowe i budowa atomu

Atom składa się z maleńkiego, gęstego **jądra atomowego** (prawie cała masa atomu!) oraz rozległej **chmury elektronowej** (prawie cała objętość atomu). Cały atom jest **elektrycznie obojętny**, ponieważ ma dokładnie tyle samo protonów co elektronów.

| Cząstka | Symbol | Położenie | Ładunek względny | Udział w masie atomu |
|---|---|---|---|---|
| **Proton** | $\text{p}^+$ | jądro atomowe | $+1$ (dodatni) | duży (ok. $1\ \text{u}$) |
| **Neutron** | $\text{n}^0$ | jądro atomowe | $0$ (obojętny) | duży (ok. $1\ \text{u}$) |
| **Elektron** | $\text{e}^-$ | chmura elektronowa | $-1$ (ujemny) | znikomy (ok. $1840$ razy lżejszy od protonu) |

### 2. Cztery rodzaje drobin (test dwóch pytań)

| Rodzaj drobiny | Liczba atomów | Ładunek sumaryczny | Jak powstaje / przykłady |
|---|---|---|---|
| **Atom** | $1$ | $0$ | pojedynczy obojętny atom: $\text{He}$, $\text{Na}$, $\text{Fe}$ |
| **Cząsteczka** | co najmniej $2$ | $0$ | połączone atomy o łącznym ładunku $0$: $\text{O}_2$, $\text{H}_2\text{O}$, $\text{CO}_2$ |
| **Kation** | $1$ lub więcej | dodatni ($+$) | przez **oddanie** elektronów: $\text{Na}^+$, $\text{Mg}^{2+}$, $\text{Al}^{3+}$, $\text{NH}_4^+$ |
| **Anion** | $1$ lub więcej | ujemny ($-$) | przez **przyjęcie** elektronów: $\text{Cl}^-$, $\text{O}^{2-}$, $\text{S}^{2-}$, $\text{OH}^-$ |

### 3. Zapis jądra, izotopy, reakcje jądrowe i układ okresowy

- **Zapis jądra ${}^{A}_{Z}\text{E}$**: dolna liczba $Z$ to **liczba atomowa** (= liczba protonów = tożsamość pierwiastka); górna liczba $A$ to **liczba masowa** ($A = Z + N$). Liczba neutronów: **$N = A - Z$**.
- **Izotopy** mają **takie samo $Z$** i **różne $N$** (np. ${}^{12}_{6}\text{C}$ i ${}^{14}_{6}\text{C}$; ${}^{1}_{1}\text{H}$, ${}^{2}_{1}\text{H}$, ${}^{3}_{1}\text{H}$; ${}^{35}_{17}\text{Cl}$ i ${}^{37}_{17}\text{Cl}$). Różne $Z$ to ZAWSZE **dwa różne pierwiastki** – nawet przy tym samym $A$ (np. ${}^{14}_{6}\text{C}$ i ${}^{14}_{7}\text{N}$)!
- **Reakcja chemiczna kontra jądrowa**: w chemicznej jądra są nietknięte (przestawiają się tylko elektrony); w **jądrowej** zmienia się samo jądro, powstają inne pierwiastki i uwalniają się miliony razy większe porcje energii (fuzja w Słońcu, rozszczepienie w elektrowni jądrowej, rozpad w przyrodzie, medycynie nuklearnej i datowaniu ${}^{14}\text{C}$).
- **Układ okresowy**: porządkuje pierwiastki według **rosnącej liczby atomowej $Z$**; ma **7 okresów** (poziomych wierszy) i **18 grup** (pionowych kolumn o podobnych właściwościach); po lewej i w środku leżą **metale**, w prawym górnym rogu (plus wodór) – **niemetale**, a w grupie 18 – **gazy szlachetne**.

```callout
kind: zapamietaj
title: Trzy najczęstsze pułapki przed sprawdzianem
text: '**1.** Tworząc jony, atomy wymieniają wyłącznie **elektrony** – protony w jądrze nigdy się nie ruszają! **2.** Kation dodatni ma **MNIEJ** elektronów niż protonów (oddał minusy), a anion ujemny ma **WIĘCEJ** elektronów niż protonów (przyjął minusy). **3.** Porównując dwa jądra, ZAWSZE najpierw patrz na dolną liczbę $Z$: jeśli $Z$ jest różne, to są dwa różne pierwiastki, nawet gdy górne $A$ jest identyczne!'
```

Zanim sięgniesz po fiszki, rozpoznaj trzy drobiny w kreatorze – najpierw odpowiedz w myślach, dopiero potem przejdź do następnego kroku.

```scene
model: chemia/budowa-atomu-i-izotopy
title: 'Powtórka: co to za drobina?'
caption: 'W krokach z pytaniem karta z odpowiedzią jest zakryta – policz cząstki na licznikach. Model umowny: nie zachowuje skali.'
height: 440
params: { protony: 9, neutrony: 10, elektrony: 10, zagadka: true }
controls:
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: nic
    options:
      - { value: nic, label: wszystko }
      - { value: protony, label: protony }
      - { value: neutrony, label: neutrony }
      - { value: elektrony, label: elektrony }
steps:
  - title: 'Pytanie 1: jaki to pierwiastek i jaki ładunek?'
    text: 'Drobina ma $9$ protonów, $10$ neutronów i $10$ elektronów. Ustal: który to pierwiastek, ile wynosi ładunek i czy to atom, kation, czy anion. Zapisz ją w postaci ${}^{A}_{Z}\text{E}$.'
    state: { protony: 9, neutrony: 10, elektrony: 10, zagadka: true, wyroznij: nic }
  - title: 'Odpowiedź 1'
    text: '$Z = 9$, więc to fluor. $A = 9 + 10 = 19$. Ładunek: $(+9) + (-10) = -1$, czyli **anion** ${}^{19}_{9}\text{F}^-$.'
    state: { protony: 9, neutrony: 10, elektrony: 10, zagadka: false, wyroznij: nic }
  - title: 'Pytanie 2: więcej plusów czy minusów?'
    text: 'Teraz $13$ protonów, $14$ neutronów i $10$ elektronów. Jaki to pierwiastek, jaki ma ładunek i jak zapiszesz tę drobinę?'
    state: { protony: 13, neutrony: 14, elektrony: 10, zagadka: true, wyroznij: nic }
  - title: 'Odpowiedź 2'
    text: '$Z = 13$ to glin, $A = 13 + 14 = 27$. Ładunek: $(+13) + (-10) = +3$, więc to **kation** ${}^{27}_{13}\text{Al}^{3+}$ – atom glinu oddał $3$ elektrony.'
    state: { protony: 13, neutrony: 14, elektrony: 10, zagadka: false, wyroznij: nic }
  - title: 'Pytanie 3: izotopy czy różne pierwiastki?'
    text: 'To jądro ma $19$ protonów i $21$ neutronów. Obok w myślach połóż argon ${}^{40}_{18}\text{Ar}$. Czy to izotopy tego samego pierwiastka? Na którą liczbę patrzysz najpierw?'
    state: { protony: 19, neutrony: 21, elektrony: 19, zagadka: true, wyroznij: nic }
  - title: 'Odpowiedź 3'
    text: 'To potas ${}^{40}_{19}\text{K}$. Liczba masowa jest ta sama ($40$), ale $Z$ jest różne: $19 \neq 18$. To **dwa różne pierwiastki**, nie izotopy.'
    state: { protony: 19, neutrony: 21, elektrony: 19, zagadka: false, porownaj: Ar-40, wyroznij: nic }
  - title: Twoja kolej
    text: 'To atom wapnia. Zrób z niego jon $\text{Ca}^{2+}$. Które liczniki działają, a które nie – i dlaczego tak jest w każdej reakcji chemicznej?'
    state: { protony: 20, neutrony: 20, elektrony: 20, zagadka: false, zablokuj: jadro, wyroznij: nic }
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Maleńkie centrum atomu zbudowane z protonów i neutronów. Skupia prawie całą masę atomu i zawsze ma ładunek dodatni.'
  - id: chmura
    name: Chmura elektronowa
    text: 'Obszar wokół jądra, w którym przebywają elektrony. Niebieskie kropki pokazują tylko, **ile** ich jest – elektron nie ma wyznaczonego toru. Chmura jest gęstsza bliżej jądra.'
  - id: proton
    name: Protony
    text: 'Różowe kulki w jądrze, każda o ładunku $+1$. Przyciski zmieniają ich liczbę – a razem z nią pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki w jądrze, ładunek $0$. Dodają masy i pomagają utrzymać protony razem, ale nie zmieniają ani ładunku, ani pierwiastka.'
  - id: elektron
    name: Elektrony
    text: 'Niebieskie kropki w chmurze, każda o ładunku $-1$. Tylko ich liczbę atom zmienia w zjawiskach chemicznych.'
```

## Fiszki na rozgrzewkę

Przejrzyj fiszki i najpierw spróbuj odpowiedzieć w myślach, zanim odwrócisz kartę.

```flashcards
title: Najważniejsze pojęcia Rozdziału 2
cards:
  - { front: 'Jądro atomowe', back: 'Maleńkie, dodatnio naładowane centrum atomu złożone z protonów (+1) i neutronów (0); skupia ponad 99,9% masy atomu.' }
  - { front: 'Chmura elektronowa', back: 'Rozległy obszar wokół jądra, w którym z dużym prawdopodobieństwem przebywają ujemnie naładowane elektrony (−1).' }
  - { front: 'Kation', back: 'Jon o ładunku dodatnim – powstaje przez ODDANIE elektronów przez atom lub grupę atomów (np. Na⁺, Mg²⁺, NH₄⁺).' }
  - { front: 'Anion', back: 'Jon o ładunku ujemnym – powstaje przez PRZYJĘCIE elektronów przez atom lub grupę atomów (np. Cl⁻, O²⁻, OH⁻).' }
  - { front: 'Liczba atomowa Z', back: 'Liczba protonów w jądrze atomowym; jednoznacznie określa pierwiastek i porządkuje układ okresowy.' }
  - { front: 'Liczba masowa A', back: 'Łączna liczba protonów i neutronów w jądrze (A = Z + N). Liczba neutronów to N = A − Z.' }
  - { front: 'Izotopy', back: 'Atomy tego samego pierwiastka o tej samej liczbie protonów (Z), ale różnej liczbie neutronów (N), np. ¹²₆C i ¹⁴₆C.' }
  - { front: 'Reakcja jądrowa', back: 'Przemiana samego jądra atomowego – powstają inne pierwiastki lub izotopy i wydzielają się ogromne ilości energii.' }
  - { front: 'Grupy i okresy', back: '18 pionowych grup (rodziny pierwiastków o podobnych właściwościach) i 7 poziomych okresów (wierszy rosnącego Z).' }
```

## Dopasuj i uporządkuj

```match
title: Połącz zapis lub przykład z właściwym opisem
pairs:
  - { left: '³⁵₁₇Cl i ³⁷₁₇Cl', right: 'izotopy tego samego pierwiastka (równe Z = 17, różne N)' }
  - { left: '¹⁴₆C i ¹⁴₇N', right: 'dwa różne pierwiastki o takiej samej liczbie masowej A = 14' }
  - { left: 'Mg²⁺', right: 'kation magnezu (12 protonów, 10 elektronów)' }
  - { left: 'CO₂', right: 'obojętna cząsteczka (3 połączone atomy, ładunek 0)' }
  - { left: 'fuzja wodoru w hel w Słońcu', right: 'naturalna reakcja jądrowa – łączenie lekkich jąder' }
  - { left: 'He, Ne, Ar (grupa 18)', right: 'gazy szlachetne – niereaktywne pierwiastki z ostatniej kolumny' }
```

```order
task: 'Ułóż pierwiastki zgodnie z ich kolejnością w układzie okresowym – od NAJMNIEJSZEJ do NAJWIĘKSZEJ liczby atomowej Z.'
items:
  - 'Hel (He, Z = 2 – okres 1, grupa 18)'
  - 'Węgiel (C, Z = 6 – okres 2, grupa 14)'
  - 'Tlen (O, Z = 8 – okres 2, grupa 16)'
  - 'Sód (Na, Z = 11 – okres 3, grupa 1)'
  - 'Chlor (Cl, Z = 17 – okres 3, grupa 17)'
  - 'Wapń (Ca, Z = 20 – okres 4, grupa 2)'
```

## Zadania treningowe przed sprawdzianem

Rozwiąż poniższe cztery zadania w zeszycie, zanim odsłonisz odpowiedzi.

```reveal
title: Trening 1 – Budowa atomu i jonu
prompt: 'Dane są dwa zapisy drobin magnezu: ${}^{24}_{12}\text{Mg}$ oraz ${}^{24}_{12}\text{Mg}^{2+}$. a) Podaj liczbę protonów, neutronów i elektronów w każdej z nich. b) Wyjaśnij, dlaczego pierwsza drobina jest atomem, a druga kationem, choć obie mają identyczne jądro.'
idea: 'Protony to dolna liczba $Z$, neutrony to $A - Z$. W obojętnym atomie elektronów jest tyle co protonów. Kation o ładunku $2+$ ma to samo jądro, ale **oddał** $2$ elektrony.'
parts:
  - label: 'a) atom ${}^{24}_{12}\text{Mg}$'
    steps:
      - eq: '{}^{24}_{12}\text{Mg}'
        op: 'Brak znaku ładunku – elektronów tyle co protonów'
        why: 'Tylko przy równej liczbie plusów i minusów ładunki się znoszą i drobina jest obojętna.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 12 \\
          n^0 &: \; 24 - 12 = 12 \\
          e^- &: \; 12
          \end{aligned}
    final: '12\ \text{p}^+,\ 12\ \text{n}^0,\ 12\ \text{e}^-'
  - label: 'a) kation ${}^{24}_{12}\text{Mg}^{2+}$'
    steps:
      - eq: '{}^{24}_{12}\text{Mg}^{2+}'
        op: 'Jądro to samo, elektronów o $2$ mniej'
        why: 'Jony powstają przez oddawanie albo przyjmowanie elektronów – jądro zostaje nietknięte, więc protony i neutrony liczymy tak samo jak w atomie. Ładunek $2+$ znaczy, że atom oddał $2$ elektrony.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 12 \\
          n^0 &: \; 24 - 12 = 12 \\
          e^- &: \; 12 - 2 = 10
          \end{aligned}
    final: '12\ \text{p}^+,\ 12\ \text{n}^0,\ 10\ \text{e}^-'
  - label: 'b) Bilans ładunków obu drobin'
    steps:
      - eq: |
          \begin{aligned}
          \text{Mg}: &\; (+12) + (-12) = 0 \\
          \text{Mg}^{2+}: &\; (+12) + (-10) = +2
          \end{aligned}
        op: 'Porównujemy wyniki'
        why: 'Ładunek drobiny to suma ładunków protonów ($+1$ każdy) i elektronów ($-1$ każdy); neutrony dają $0$. W atomie plusów i minusów jest po $12$, więc się znoszą. W kationie zostało tylko $10$ minusów – dwa plusy nie mają pary.'
    final: '\text{ładunek Mg} = 0,\quad \text{ładunek Mg}^{2+} = +2'
result: 'Obie drobiny mają identyczne jądro. W atomie ładunki dokładnie się znoszą, a w kationie po oddaniu $2$ elektronów przeważają dodatnie protony – dlatego ma ładunek $+2$.'
```

```reveal
title: Trening 2 – Klasyfikacja drobin
prompt: 'Zaklasyfikuj każdą z poniższych drobin jako **atom**, **cząsteczkę**, **kation** albo **anion**: $\text{Ne}$, $\text{H}_2\text{O}$, $\text{Cl}^-$, $\text{K}^+$, $\text{O}_2$, $\text{Al}^{3+}$, $\text{OH}^-$, $\text{Cu}$.'
answer: '**Atomy:** $\text{Ne}$, $\text{Cu}$. **Cząsteczki:** $\text{H}_2\text{O}$, $\text{O}_2$. **Kationy:** $\text{K}^+$, $\text{Al}^{3+}$. **Aniony:** $\text{Cl}^-$, $\text{OH}^-$.'
```

```reveal
title: Trening 3 – Izotopy i różne pierwiastki
prompt: 'Porównaj trzy jądra: X (${}^{1}_{1}\text{H}$), Y (${}^{3}_{1}\text{H}$), Z (${}^{3}_{2}\text{He}$). a) Które dwa z nich są izotopami tego samego pierwiastka i jak nazywają się te izotopy? b) Dlaczego Y i Z NIE są izotopami, mimo że oba mają liczbę masową $A = 3$?'
answer: 'a) **X i Y** to izotopy wodoru (oba mają $Z = 1$ proton, różnią się liczbą neutronów: $0$ i $2$). X to **prot**, a Y to **tryt**. b) Y ($Z = 1$, wodór) i Z ($Z = 2$, hel) mają **różną liczbę protonów**, więc należą do **dwóch różnych pierwiastków chemicznych** – równa liczba masowa $A = 3$ nie czyni z nich izotopów!'
```

```reveal
title: Trening 4 – Reakcja jądrowa kontra chemiczna
prompt: 'Podaj **dwie** główne różnice między reakcją chemiczną a reakcją jądrową. Następnie podaj po jednym przykładzie reakcji jądrowej: a) zachodzącej naturalnie w przyrodzie, b) wykorzystywanej przez człowieka w medycynie lub archeologii.'
answer: '**Różnice:** (1) W reakcji chemicznej jądra pozostają nietknięte i nie powstają nowe pierwiastki, natomiast w reakcji jądrowej zmienia się samo jądro i często powstają inne pierwiastki. (2) Reakcje jądrowe uwalniają miliony razy większe porcje energii z tej samej masy materii niż reakcje chemiczne. **Przykłady:** a) fuzja wodoru w hel we wnętrzu Słońca i gwiazd (lub naturalne rozpady promieniotwórcze w skorupie Ziemi); b) radioterapia nowotworów / diagnostyka obrazowa (medycyna nuklearna) lub datowanie radiowęglowe ${}^{14}\text{C}$ (archeologia).'
```

## Sprawdź się – szybki test powtórkowy

```quiz
title: 'Test powtórkowy – Rozdział 2'
questions:
  - question: 'Która cząstka subatomowa znajduje się w chmurze elektronowej i jaki ma ładunek?'
    options:
      - text: 'elektron, ładunek −1'
        correct: true
      - text: 'proton, ładunek +1'
        feedback: 'Proton znajduje się w jądrze atomowym, a nie w chmurze elektronowej!'
      - text: 'neutron, ładunek 0'
        feedback: 'Neutron również znajduje się w jądrze atomowym.'
      - text: 'elektron, ładunek +1'
        feedback: 'Elektron ma ładunek ujemny (−1), a nie dodatni.'
  - question: 'Jak powstaje anion siarczkowy S²⁻ z obojętnego atomu siarki (Z = 16)?'
    options:
      - text: 'atom siarki przyjmuje 2 elektrony i ma wtedy 16 protonów oraz 18 elektronów'
        correct: true
      - text: 'atom siarki oddaje 2 protony i ma wtedy 14 protonów oraz 16 elektronów'
        feedback: 'Protony w jądrze się nie zmieniają! Przy 14 protonach nie byłaby to już siarka, tylko krzem.'
      - text: 'atom siarki oddaje 2 elektrony i ma wtedy 16 protonów oraz 14 elektronów'
        feedback: 'Po oddaniu 2 elektronów ładunek byłby dodatni (2+), czyli powstałby kation, a nie anion S²⁻.'
      - text: 'atom siarki przyjmuje 2 neutrony'
        feedback: 'Dodanie neutronów zmienia izotop, ale nie nadaje ładunku elektrycznego.'
  - question: 'Ile neutronów zawiera jądro atomu sodu ²³₁₁Na?'
    options:
      - text: '12 neutronów'
        correct: true
      - text: '11 neutronów'
        feedback: '11 to liczba protonów (Z). Liczbę neutronów liczymy odejmowaniem A − Z, czyli 23 − 11 = 12.'
      - text: '23 neutrony'
        feedback: '23 to suma protonów i neutronów (liczba masowa A).'
      - text: '34 neutrony'
        feedback: 'Liczby A i Z odejmujemy, a nie dodajemy!'
  - question: 'Która para zapisów przedstawia IZOTOPY tego samego pierwiastka?'
    options:
      - text: '¹²₆C i ¹⁴₆C'
        correct: true
      - text: '¹⁴₆C i ¹⁴₇N'
        feedback: 'Różne dolne liczby Z (6 i 7) oznaczają dwa różne pierwiastki (węgiel i azot).'
      - text: '⁴⁰₁₈Ar i ⁴⁰₂₀Ca'
        feedback: 'Różne Z (18 i 20) – to argon i wapń, różne pierwiastki.'
      - text: '¹⁶₈O i ¹⁴₆C'
        feedback: 'Oba jądra mają po 8 neutronów, ale różne liczby protonów (8 i 6), więc to różne pierwiastki.'
  - question: 'Które z poniższych zastosowań wykorzystuje reakcje jądrowe?'
    options:
      - text: 'produkcja energii w elektrowni jądrowej i datowanie znalezisk metodą ¹⁴C'
        correct: true
      - text: 'spalanie węgla kamiennego w piecu centralnego ogrzewania'
        feedback: 'Spalanie węgla to klasyczna reakcja chemiczna – jądra węgla i tlenu się nie zmieniają.'
      - text: 'wypiekanie ciasta z użyciem proszku do pieczenia'
        feedback: 'Rozkład proszku do pieczenia to reakcja chemiczna.'
      - text: 'rozpuszczanie cukru w gorącej herbacie'
        feedback: 'To zwykły proces fizyczny (rozpuszczanie), bez zmian w jądrach atomowych.'
  - question: 'Co jest prawdą o układzie okresowym pierwiastków?'
    options:
      - text: 'pierwiastki ułożone są według wzrastającej liczby atomowej Z w 7 okresach i 18 grupach'
        correct: true
      - text: 'pierwiastki w jednym okresie (poziomym wierszu) mają identyczne właściwości chemiczne'
        feedback: 'Zbliżone właściwości chemiczne mają pierwiastki z tej samej PIONOWEJ GRUPY, a nie z jednego okresu!'
      - text: 'w układzie okresowym większość pierwiastków to gazy szlachetne'
        feedback: 'Gazy szlachetne to tylko jedna kolumna (grupa 18); ok. 80% pierwiastków to metale.'
      - text: 'pierwiastki ułożone są alfabetycznie według swoich symboli'
        feedback: 'Porządek wyznacza ściśle rosnąca liczba atomowa Z.'
```

## Podsumowanie – ostatni przegląd przed sprawdzianem

- Jeśli bez problemu rozróżniasz ładunki protonu (`+1`), neutronu (`0`) i elektronu (`-1`) – budowę atomu masz w kieszeni.
- Jeśli potrafisz dwoma pytaniami odróżnić **atom**, **cząsteczkę**, **kation** i **anion** oraz policzyć elektrony w jonie – drobiny i jony masz opanowane.
- Jeśli z zapisu ${}^{A}_{Z}\text{E}$ natychmiast liczysz $p^+ = Z$ i $N = A - Z$, a w parach jąder patrzysz najpierw na $Z$ – izotopy nie sprawią Ci kłopotu.
- Jeśli rozróżniasz reakcję chemiczną od jądrowej i potrafisz podać naturalne oraz wywołane przez człowieka przykłady przemian jądrowych – tę część materiału masz już opanowaną.
- Jeśli umiesz odczytać grupę, okres, $Z$, symbol i charakter pierwiastka z układu okresowego – układ okresowy masz w małym palcu. Czas na sprawdzian!
