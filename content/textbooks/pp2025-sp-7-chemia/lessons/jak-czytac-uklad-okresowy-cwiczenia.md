---
title: "Warsztat: szyfr układu okresowego i budowa drobin"
requirements: ["II.2", "II.3", "II.4", "II.5", "II.10"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz zagadki „Kim jestem?” na podstawie grupy, okresu oraz liczby protonów, neutronów i elektronów,'
  - 'sprawnie wyznaczysz liczbę protonów, neutronów i elektronów zarówno w obojętnych atomach, jak i w kationach oraz anionach,'
  - 'bezbłędnie zaklasyfikujesz serię drobin i ocenisz relacje między parami jąder (izotopy kontra różne pierwiastki).'
keywords: [układ okresowy, proton, neutron, elektron, kation, anion, cząsteczka, izotopy, ćwiczenia]
---

## Laboratorium detektywów chemii

Wyobraź sobie, że pracujesz w szkolnym laboratorium analitycznym. W zeszłym tygodniu z kilku etykiet na fiolkach zatarły się nazwy pierwiastków i wzory drobin – zostały tylko strzępki danych: „okres 3, grupa 17”, „$12$ protonów i $10$ elektronów”, „${}^{40}_{19}\text{K}$ i ${}^{40}_{20}\text{Ca}$”.

Dziś nie poznajemy żadnych nowych definicji. Zamiast tego trenujemy w praktyce wszystkie narzędzia z Rozdziału 2, żeby rozwiązywanie zadań z układu okresowego i budowy drobin stało się szybkie, pewne i automatyczne. Na starcie masz przed sobą podręczną mapę pierwszych 20 pierwiastków – korzystaj z niej śmiało w każdej stacji warsztatu!

| $Z$ | Symbol | Nazwa | Grupa | Okres | Charakter | $Z$ | Symbol | Nazwa | Grupa | Okres | Charakter |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $1$ | $\text{H}$ | wodór | $1$ | $1$ | niemetal | $11$ | $\text{Na}$ | sód | $1$ | $3$ | metal |
| $2$ | $\text{He}$ | hel | $18$ | $1$ | gaz szlachetny | $12$ | $\text{Mg}$ | magnez | $2$ | $3$ | metal |
| $3$ | $\text{Li}$ | lit | $1$ | $2$ | metal | $13$ | $\text{Al}$ | glin | $13$ | $3$ | metal |
| $4$ | $\text{Be}$ | beryl | $2$ | $2$ | metal | $14$ | $\text{Si}$ | krzem | $14$ | $3$ | półmetal |
| $5$ | $\text{B}$ | bor | $13$ | $2$ | półmetal | $15$ | $\text{P}$ | fosfor | $15$ | $3$ | niemetal |
| $6$ | $\text{C}$ | węgiel | $14$ | $2$ | niemetal | $16$ | $\text{S}$ | siarka | $16$ | $3$ | niemetal |
| $7$ | $\text{N}$ | azot | $15$ | $2$ | niemetal | $17$ | $\text{Cl}$ | chlor | $17$ | $3$ | niemetal |
| $8$ | $\text{O}$ | tlen | $16$ | $2$ | niemetal | $18$ | $\text{Ar}$ | argon | $18$ | $3$ | gaz szlachetny |
| $9$ | $\text{F}$ | fluor | $17$ | $2$ | niemetal | $19$ | $\text{K}$ | potas | $1$ | $4$ | metal |
| $10$ | $\text{Ne}$ | neon | $18$ | $2$ | gaz szlachetny | $20$ | $\text{Ca}$ | wapń | $2$ | $4$ | metal |

## Stacja 1: Zagadki „Kim jestem?” z układem okresowym

```scene
model: chemia/uklad-okresowy
title: 'Trening: znajdź pierwiastek na mapie'
caption: 'Kliknij numer okresu (z lewej) i numer grupy (u góry) – podświetlą się wiersz i kolumna, a szukana kratka leży na ich skrzyżowaniu. Kliknięta kratka pokazuje kartę pierwiastka. Na telefonie stuknij mapkę u góry, żeby przesunąć lupę.'
height: 480
controls:
  - id: tryb
    label: Widok
    type: choice
    value: adres
    options: [{ value: adres, label: grupy i okresy }, { value: charakter, label: metale i niemetale }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
steps:
  - title: 'Znajdź: okres 4, grupa 17'
    text: 'Szukasz pierwiastka z **okresu 4** i **grupy 17**. Wiersz i kolumna już świecą – znajdź ich skrzyżowanie i kliknij tę kratkę. Dopiero potem przejdź dalej.'
    state: { tryb: adres, z: 0, grupa: 17, okres: 4 }
  - title: 'Sprawdź: to brom'
    text: 'Na skrzyżowaniu stoi **brom** ($\text{Br}$, $Z = 35$). Z karty odczytasz: obojętny atom ma $35$ protonów i $35$ elektronów, a jako pierwiastek grupy 17 ma $7$ elektronów walencyjnych.'
    state: { tryb: adres, z: 35, grupa: 17, okres: 4 }
  - title: 'Znajdź: Z = 26'
    text: 'Teraz szukasz po liczbie atomowej. Ścieżka doszła do $Z = 10$. Licz dalej kratka po kratce – w każdym wierszu $Z$ rośnie o 1 – aż do $Z = 26$. Możesz też przesunąć suwak $Z$.'
    state: { tryb: adres, z: 10, sciezka: true }
  - title: 'Sprawdź: to żelazo'
    text: '$Z = 26$ ma **żelazo** ($\text{Fe}$): okres 4, grupa 8. To metal przejściowy (grupy 3–12) – dla takich pierwiastków nie odczytujemy liczby elektronów walencyjnych z numeru grupy.'
    state: { tryb: adres, z: 26, sciezka: true }
  - title: 'Znajdź: okres 5, grupa 14'
    text: 'Przełączamy widok na **metale i niemetale**. Znajdź pierwiastek z okresu 5 i grupy 14. Jaki ma charakter: metal, półmetal czy niemetal?'
    state: { tryb: charakter, z: 0, grupa: 14, okres: 5 }
  - title: 'Sprawdź: cyna to metal'
    text: 'To **cyna** ($\text{Sn}$, $Z = 50$) – metal. Spójrz na całą grupę 14: węgiel to niemetal, krzem i german to półmetale, a cyna i ołów – metale. Charakter może się zmieniać nawet w jednej rodzinie.'
    state: { tryb: charakter, z: 50, grupa: 14 }
  - title: Twoja kolej
    text: 'Rozwiąż zagadki poniżej. Gdy obliczysz liczbę atomową, odszukaj pierwiastek na mapie – karta pokaże jego adres i liczbę elektronów w obojętnym atomie.'
    state: { tryb: adres, z: 0 }
parts:
  - id: okresy
    name: Numery okresów
    text: 'Okres to poziomy wiersz (1–7). Kliknij numer, żeby podświetlić wiersz.'
  - id: grupy
    name: Numery grup
    text: 'Grupa to pionowa kolumna (1–18). Kliknij numer, żeby podświetlić kolumnę.'
  - id: kratka
    name: Karta pierwiastka
    text: 'Symbol, nazwa, liczba atomowa $Z$ i masa atomowa, adres (grupa i okres), elektrony walencyjne (grupy 1, 2 i 13–18) oraz liczba protonów i elektronów w obojętnym atomie.'
  - id: polmetale
    name: Półmetale
    text: 'Bor, krzem, german, arsen, antymon i tellur – przy schodkowej granicy między metalami a niemetalami (widać ją w widoku „metale i niemetale”).'
  - id: lantanowce
    name: Lantanowce
    text: 'Pasek pod tablicą: pierwiastki od $Z = 57$ do $Z = 71$. Należą do okresu 6.'
```

Rozszyfruj każdy z czterech pierwiastków, łącząc wskazówki o adresie w tabeli oraz liczbie cząstek subatomowych. Najpierw zapisz swoją odpowiedź w zeszycie, a dopiero potem odsłoń rozwiązanie.

```reveal
title: Zagadka 1 – Adres i rodzina
prompt: 'Leżę w **okresie 3** i w **grupie 13**. Jestem lekkim, srebrzystym metalem, z którego robi się folię śniadaniową i ramy rowerów. Kim jestem? Podaj mój symbol, nazwę, liczbę atomową $Z$ oraz liczbę elektronów w moim obojętnym atomie.'
hint: 'Odszukaj w tabeli powyżej wiersz, w którym Okres = 3 oraz Grupa = 13.'
answer: 'To **glin ($\text{Al}$)**! Ma liczbę atomową **$Z = 13$**, więc w jądrze ma $13$ protonów, a w obojętnym atomie jest **$13$ elektronów**.'
```

```reveal
title: Zagadka 2 – Gaz szlachetny z sąsiedztwa chloru
prompt: 'Mój obojętny atom ma dokładnie o **$1$ proton więcej** niż atom chloru ($\text{Cl}$). Nie lubię wchodzić w reakcje chemiczne, dlatego napełnia się mną przestrzeń między szybami nowoczesnych okien. Podaj moją nazwę, symbol, grupę oraz okres.'
hint: 'Sprawdź liczbę atomową chloru ($Z = 17$) i dodaj $1$.'
answer: 'Chlor ma $Z = 17$, więc ja mam $Z = 18$. To **argon ($\text{Ar}$)** – leży w **grupie 18** (gazy szlachetne) i w **okresie 3**.'
```

```reveal
title: Zagadka 3 – Z liczby neutronów i liczby masowej
prompt: 'Jedno z moich jąder ma liczbę masową $A = 31$ oraz $16$ neutronów. Kim jestem? W jakiej grupie i w jakim okresie leżę w układzie okresowym?'
hint: 'Skoro $A = Z + N$, to liczbę protonów $Z$ obliczysz ze wzoru $Z = A - N$!'
intro: 'Dane: $A = 31$, $N = 16$. Szukane: liczba protonów $Z$, a z niej pierwiastek, grupa i okres.'
idea: 'Liczba masowa to protony i neutrony razem: $A = Z + N$. Gdy od wszystkich cząstek jądra odejmiemy neutrony, zostaną same protony – a liczba protonów to numer kratki pierwiastka w układzie okresowym.'
steps:
  - eq: 'A = Z + N'
    op: 'Odejmujemy $N$ od obu stron'
    why: 'Jak na wadze szalkowej: zdejmujemy z obu stron to samo, więc równość zostaje – a po prawej zostaje samo $Z$.'
  - eq: 'Z = A - N'
    op: 'Podstawiamy $A = 31$ i $N = 16$'
  - eq: 'Z = 31 - 16'
final: 'Z = 15'
result: 'Pierwiastek o $Z = 15$ to **fosfor ($\text{P}$)** – niemetal leżący w **grupie 15** i w **okresie 3**.'
```

```reveal
title: 'Zagadka 4 – Poziom mistrzowski: tajemniczy jon!'
prompt: 'Jestem kationem o ładunku **$2+$**. W mojej chmurze elektronowej jest **$18$ elektronów**, a w moim jądrze znajduje się **$20$ neutronów**. a) Ile mam protonów i jaki pierwiastek tworzę? b) Podaj moją grupę, okres oraz pełny zapis z liczbą masową, atomową i ładunkiem!'
hint: 'Kation o ładunku $2+$ powstał przez ODDANIE $2$ elektronów – zatem przed oddaniem (jako obojętny atom) miał o $2$ elektrony więcej, czyli tyle samo protonów!'
intro: 'Dane: kation o ładunku $2+$, $18$ elektronów, $N = 20$. Szukane: liczba protonów, pierwiastek, grupa, okres i pełny zapis jonu.'
idea: 'Kation powstaje, gdy atom **oddaje** elektrony – jądro się przy tym nie zmienia. Ładunek $2+$ znaczy, że plusów (protonów) jest o $2$ więcej niż minusów (elektronów). Liczba protonów $Z$ wskazuje pierwiastek, a $A = Z + N$ – liczbę masową.'
parts:
  - label: 'a) Protony i pierwiastek'
    steps:
      - eq: 'Z = e^- + 2'
        op: 'Podstawiamy $e^- = 18$'
        why: 'Jako obojętny atom miał tyle elektronów co protonów, a potem oddał $2$. Żeby odtworzyć liczbę protonów, oddane elektrony dodajemy z powrotem.'
      - eq: 'Z = 18 + 2'
        op: 'Szukamy kratki nr $20$ w układzie okresowym'
        why: 'Liczba protonów to numer kratki pierwiastka: $20$ protonów ma każdy atom wapnia.'
    final: 'Z = 20,\ \text{wapń (Ca)}'
  - label: 'b) Grupa, okres i pełny zapis'
    task: 'A = Z + N'
    steps:
      - eq: 'A = 20 + 20 = 40'
        op: 'Składamy pełny zapis kationu'
        why: 'U góry po lewej stoi liczba masowa $A = 40$, na dole po lewej liczba atomowa $Z = 20$, a ładunek $2+$ w prawym górnym rogu symbolu. Kratka nr $20$ leży w grupie 2 i w okresie 4.'
    final: '\text{grupa 2, okres 4};\ {}^{40}_{20}\text{Ca}^{2+}'
```

## Stacja 2: Liczymy protony, neutrony i elektrony – także w jonach!

Kiedy na jednym zadaniu łączą się zapis jądra ${}^{A}_{Z}\text{E}$ oraz znak ładunku jonu, przydaje się niezawodny trzyetapowy przepis.

```steps
title: 'Niezawodny przepis na p⁺, n⁰ i e⁻ w każdej drobinie jednoatomowej'
steps:
  - icon: ➕
    title: 'Krok 1: Protony (zawsze dolna liczba Z)'
    text: 'Liczba protonów to ZAWSZE $p^+ = Z$. Ładunek jonu nigdy nie zmienia liczby protonów!'
  - icon: ⚪
    title: 'Krok 2: Neutrony (górna minus dolna)'
    text: 'Liczba neutronów to ZAWSZE $n^0 = A - Z$. Ładunek jonu również nie zmienia liczby neutronów!'
  - icon: ➖
    title: 'Krok 3: Elektrony (tu patrz na ładunek!)'
    text: 'W **obojętnym atomie**: $e^- = Z$. W **kationie** (znak $+$, oddane elektrony): odejmujesz ładunek od $Z$ (np. dla $2+$ liczysz $Z - 2$). W **anionie** (znak $-$, przyjęte elektrony): dodajesz wartość ładunku do $Z$ (np. dla $2-$ liczysz $Z + 2$).'
done: Do dzieła!
```

```callout
kind: wskazowka
title: 'Szybka kontrola wyniku'
text: 'Po policzeniu protonów i elektronów zawsze zrób półsekundowe sprawdzenie: dodaj $(+p^+) + (-e^-)$. Jeśli wynik dokładnie zgadza się z ładunkiem w prawym górnym rogu drobiny, masz 100% pewności, że rachunek jest bezbłędny!'
```

Przećwicz ten przepis na czterech konkretnych drobinach!

```reveal
title: Zadanie warsztatowe 1 – Kompletny bilans czterech jonów
prompt: 'Oblicz liczbę protonów ($p^+$), neutronów ($n^0$) i elektronów ($e^-$) w każdej z poniższych drobin: a) ${}^{23}_{11}\text{Na}^+$, b) ${}^{35}_{17}\text{Cl}^-$, c) ${}^{27}_{13}\text{Al}^{3+}$, d) ${}^{16}_{8}\text{O}^{2-}$. Które z tych drobin mają identyczną liczbę elektronów?'
idea: 'Jądro jonu jest takie samo jak jądro atomu: protony to $Z$, neutrony to $A - Z$. Zmienia się tylko liczba elektronów: kation (ładunek $+$) **oddał** elektrony, więc odejmujemy je od $Z$; anion (ładunek $-$) **przyjął** elektrony, więc je dodajemy. Ile – mówi liczba przy znaku ładunku.'
parts:
  - label: 'a) kation sodu'
    steps:
      - eq: '{}^{23}_{11}\text{Na}^+'
        op: 'Ładunek $1+$: oddał $1$ elektron'
        why: 'Po oddaniu jednego minusa jeden proton zostaje bez pary – stąd ładunek $1+$. Elektronów jest więc o $1$ mniej niż protonów.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 11 \\
          n^0 &: \; 23 - 11 = 12 \\
          e^- &: \; 11 - 1 = 10
          \end{aligned}
    final: '11\ \text{p}^+,\ 12\ \text{n}^0,\ 10\ \text{e}^-'
  - label: 'b) anion chlorkowy'
    steps:
      - eq: '{}^{35}_{17}\text{Cl}^-'
        op: 'Ładunek $1-$: przyjął $1$ elektron'
        why: 'Uwaga na znak! Minus oznacza, że minusów jest więcej niż plusów – atom elektron **przyjął**, więc tym razem dodajemy.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 17 \\
          n^0 &: \; 35 - 17 = 18 \\
          e^- &: \; 17 + 1 = 18
          \end{aligned}
    final: '17\ \text{p}^+,\ 18\ \text{n}^0,\ 18\ \text{e}^-'
  - label: 'c) kation glinu'
    steps:
      - eq: '{}^{27}_{13}\text{Al}^{3+}'
        op: 'Ładunek $3+$: oddał $3$ elektrony'
      - eq: |
          \begin{aligned}
          p^+ &: \; 13 \\
          n^0 &: \; 27 - 13 = 14 \\
          e^- &: \; 13 - 3 = 10
          \end{aligned}
    final: '13\ \text{p}^+,\ 14\ \text{n}^0,\ 10\ \text{e}^-'
  - label: 'd) anion tlenkowy'
    steps:
      - eq: '{}^{16}_{8}\text{O}^{2-}'
        op: 'Ładunek $2-$: przyjął $2$ elektrony'
      - eq: |
          \begin{aligned}
          p^+ &: \; 8 \\
          n^0 &: \; 16 - 8 = 8 \\
          e^- &: \; 8 + 2 = 10
          \end{aligned}
    final: '8\ \text{p}^+,\ 8\ \text{n}^0,\ 10\ \text{e}^-'
result: 'Aż trzy zupełnie różne jony – **$\text{Na}^+$, $\text{Al}^{3+}$ i $\text{O}^{2-}$** – mają dokładnie po **$10$ elektronów** (tyle samo co obojętny atom gazu szlachetnego neonu $\text{Ne}$!). Natomiast $\text{Cl}^-$ ma $18$ elektronów – jak argon $\text{Ar}$.'
```

```order
task: 'Ułóż podane drobiny w kolejności od NAJMNIEJSZEJ do NAJWIĘKSZEJ liczby elektronów (policz e⁻ dla każdej drobiny!).'
items:
  - 'Kation litu Li⁺ (Z = 3, oddał 1 elektron → 2 e⁻)'
  - 'Obojętny atom węgla C (Z = 6 → 6 e⁻)'
  - 'Anion fluorkowy F⁻ (Z = 9, przyjął 1 elektron → 10 e⁻)'
  - 'Obojętny atom fosforu P (Z = 15 → 15 e⁻)'
  - 'Anion siarczkowy S²⁻ (Z = 16, przyjął 2 elektrony → 18 e⁻)'
```

## Stacja 3: Sortownia drobin (atom / cząsteczka / kation / anion)

Czas na szybki test klasyfikacji – także z podchwytliwymi jonami wieloatomowymi i cząsteczkami jedno- oraz wielopierwiastkowymi!

```match
title: Posortuj drobiny do odpowiednich kategorii
pairs:
  - { left: 'Ar (argon)', right: 'atom – 1 atom, ładunek 0' }
  - { left: 'O₃ (ozon)', right: 'cząsteczka – 3 połączone atomy tlenu, ładunek 0' }
  - { left: 'CH₄ (metan)', right: 'cząsteczka – 5 połączonych atomów (1 C i 4 H), ładunek 0' }
  - { left: 'K⁺ (jon potasu)', right: 'kation jednoatomowy – ładunek +1' }
  - { left: 'S²⁻ (jon siarczkowy)', right: 'anion jednoatomowy – ładunek −2' }
  - { left: 'OH⁻ (jon wodorotlenkowy)', right: 'anion wieloatomowy – 2 atomy o łącznym ładunku −1' }
  - { left: 'NH₄⁺ (jon amonowy)', right: 'kation wieloatomowy – 5 atomów o łącznym ładunku +1' }
```

```reveal
title: Zadanie warsztatowe 2 – Złap różnicę w parach sobowtórów!
prompt: 'W każdej parze wskaż rodzaj pierwszej i drugiej drobiny oraz wyjaśnij, na czym polega różnica między nimi: a) $\text{H}_2$ i $\text{H}^+$, b) $\text{S}$ i $\text{S}^{2-}$, c) $\text{H}_2\text{O}$ i $\text{OH}^-$, d) $\text{Mg}$ i $\text{Mg}^{2+}$.'
answer: 'a) $\text{H}_2$ to **cząsteczka** (dwa połączone atomy wodoru, ładunek $0$), a $\text{H}^+$ to **kation** (pojedynczy atom wodoru po oddaniu elektronu, ładunek $+1$). b) $\text{S}$ to obojętny **atom** siarki ($16\ \text{p}^+, 16\ \text{e}^-$), a $\text{S}^{2-}$ to **anion** siarczkowy ($16\ \text{p}^+, 18\ \text{e}^-$). c) $\text{H}_2\text{O}$ to obojętna **cząsteczka** wody (ładunek $0$), a $\text{OH}^-$ to wieloatomowy **anion** wodorotlenkowy (ładunek $-1$). d) $\text{Mg}$ to obojętny **atom** magnezu ($12\ \text{p}^+, 12\ \text{e}^-$), a $\text{Mg}^{2+}$ to **kation** magnezu ($12\ \text{p}^+, 10\ \text{e}^-$).'
```

## Stacja 4: Detektyw izotopów

Pamiętasz żelazną regułę? **Zawsze najpierw patrz na dolną liczbę $Z$ (liczbę protonów)!** Sprawdź swoją czujność na pięciu parach jąder.

```match
title: Oceń każdą parę jąder – izotopy czy różne pierwiastki?
pairs:
  - { left: '¹⁶₈O oraz ¹⁸₈O', right: 'izotopy tlenu (Z = 8 w obu, różna liczba neutronów: 8 i 10)' }
  - { left: '³⁹₁₉K oraz ⁴⁰₁₉K', right: 'izotopy potasu (Z = 19 w obu, różna liczba neutronów: 20 i 21)' }
  - { left: '⁴⁰₁₉K oraz ⁴⁰₂₀Ca', right: 'dwa różne pierwiastki (różne Z: 19 i 20, mimo równej liczby masowej A = 40!)' }
  - { left: '¹⁴₆C oraz ¹⁴₇N', right: 'dwa różne pierwiastki (węgiel i azot – różne Z mimo równego A = 14!)' }
  - { left: '²⁴₁₂Mg oraz ²⁶₁₂Mg', right: 'izotopy magnezu (Z = 12 w obu, różna liczba neutronów: 12 i 14)' }
```

```reveal
title: Zadanie warsztatowe 3 – Uzupełnij tabelę detektywa
prompt: 'Masz pięć nieoznaczonych jąder: A ($6\ \text{p}^+, 7\ \text{n}^0$), B ($7\ \text{p}^+, 7\ \text{n}^0$), C ($6\ \text{p}^+, 8\ \text{n}^0$), D ($8\ \text{p}^+, 8\ \text{n}^0$), E ($7\ \text{p}^+, 8\ \text{n}^0$). Korzystając z tabeli pierwszych 20 pierwiastków, zapisz każde jądro w postaci ${}^{A}_{Z}\text{E}$, a następnie wypisz **wszystkie pary izotopów**.'
idea: 'Liczba masowa to protony i neutrony razem: $A = Z + N$, a symbol pierwiastka wskazuje sama liczba protonów $Z$. Izotopy to jądra tego samego pierwiastka – mają to samo $Z$, a różnią się liczbą neutronów.'
steps:
  - eq: |
      \begin{aligned}
      \text{A}: &\; 6 + 7 = 13 \\
      \text{B}: &\; 7 + 7 = 14 \\
      \text{C}: &\; 6 + 8 = 14 \\
      \text{D}: &\; 8 + 8 = 16 \\
      \text{E}: &\; 7 + 8 = 15
      \end{aligned}
    op: 'Dopisujemy symbole według liczby protonów $Z$'
    why: 'Pierwiastek wyznacza tylko liczba protonów: $6$ ma węgiel ($\text{C}$), $7$ – azot ($\text{N}$), $8$ – tlen ($\text{O}$). Liczba neutronów pierwiastka nie zmienia.'
  - eq: |
      \begin{aligned}
      \text{A}: &\; {}^{13}_{6}\text{C} \\
      \text{B}: &\; {}^{14}_{7}\text{N} \\
      \text{C}: &\; {}^{14}_{6}\text{C} \\
      \text{D}: &\; {}^{16}_{8}\text{O} \\
      \text{E}: &\; {}^{15}_{7}\text{N}
      \end{aligned}
    op: 'Łączymy w pary jądra o tym samym $Z$'
    why: 'Izotopy to odmiany tego samego pierwiastka, więc muszą mieć tę samą dolną liczbę. Takie samo $A$ albo tyle samo neutronów nie wystarczy.'
  - eq: |
      \begin{aligned}
      Z = 6: &\; {}^{13}_{6}\text{C} \;\text{i}\; {}^{14}_{6}\text{C} \\
      Z = 7: &\; {}^{14}_{7}\text{N} \;\text{i}\; {}^{15}_{7}\text{N}
      \end{aligned}
final: '\text{A i C (węgiel)},\ \text{B i E (azot)}'
result: 'Uwaga na pułapki: B i C mają to samo $A = 14$, a C, D i E mają po $8$ neutronów – ale różne $Z$ oznacza różne pierwiastki!'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: warsztat z układu okresowego i drobin'
questions:
  - question: 'Który pierwiastek leży w okresie 2 i grupie 17 układu okresowego?'
    options:
      - text: 'fluor (F, Z = 9)'
        correct: true
      - text: 'chlor (Cl, Z = 17)'
        feedback: 'Chlor też leży w grupie 17, ale w okresie 3! W okresie 2, tuż nad chlorem, stoi fluor.'
      - text: 'neon (Ne, Z = 10)'
        feedback: 'Neon leży w okresie 2, ale w grupie 18 (gazy szlachetne).'
      - text: 'tlen (O, Z = 8)'
        feedback: 'Tlen leży w okresie 2 i grupie 16.'
  - question: 'Ile protonów, neutronów i elektronów zawiera anion tlenkowy ¹⁸₈O²⁻?'
    options:
      - text: '8 protonów, 10 neutronów, 10 elektronów'
        correct: true
      - text: '8 protonów, 10 neutronów, 6 elektronów'
        feedback: 'Anion o ładunku 2− przyjął 2 elektrony (a nie oddał!), więc elektronów jest 8 + 2 = 10.'
      - text: '8 protonów, 18 neutronów, 10 elektronów'
        feedback: 'Liczba neutronów to różnica A − Z, czyli 18 − 8 = 10 (18 to suma protonów i neutronów).'
      - text: '10 protonów, 8 neutronów, 10 elektronów'
        feedback: 'Dolna liczba 8 to liczba protonów – przy tworzeniu jonu liczba protonów się nie zmienia!'
  - question: 'Który z poniższych zestawów zawiera WYŁĄCZNIE pary izotopów tego samego pierwiastka?'
    options:
      - text: '¹²₆C i ¹³₆C  oraz  ³⁵₁₇Cl i ³⁷₁₇Cl'
        correct: true
      - text: '¹⁴₆C i ¹⁴₇N  oraz  ¹₁H i ²₁H'
        feedback: '¹⁴₆C i ¹⁴₇N mają różne Z (6 i 7), więc to dwa różne pierwiastki, a nie izotopy!'
      - text: '⁴⁰₁₈Ar i ⁴⁰₂₀Ca  oraz  ¹⁶₈O i ¹⁸₈O'
        feedback: '⁴⁰₁₈Ar i ⁴⁰₂₀Ca mają różne Z (18 i 20) – to argon i wapń, różne pierwiastki.'
      - text: '²³₁₁Na i ²⁴₁₂Mg  oraz  ³⁹₁₉K i ⁴⁰₁₉K'
        feedback: 'Sód (Z = 11) i magnez (Z = 12) to dwa różne pierwiastki.'
  - question: 'Drobina składa się z jednego jądra o 12 protonach i 13 neutronach oraz z chmury 10 elektronów. Jaki jest jej poprawny zapis?'
    options:
      - text: '²⁵₁₂Mg²⁺'
        correct: true
      - text: '²⁵₁₂Mg²⁻'
        feedback: 'Sprawdź znak ładunku: (+12) + (−10) = +2. Protonów jest więcej niż elektronów, więc to kation Mg²⁺!'
      - text: '¹³₁₂Mg²⁺'
        feedback: 'U góry stoi liczba masowa A, czyli suma protonów i neutronów: 12 + 13 = 25, a nie sama liczba neutronów (13).'
      - text: '²⁵₁₀Ne²⁺'
        feedback: 'O tym, jaki to pierwiastek, decyduje liczba protonów (12 = Mg), a nie liczba elektronów (10)!'
  - question: 'Które z poniższych stwierdzeń są prawdziwe? (Zaznacz wszystkie poprawne.)'
    multiple: true
    options:
      - text: 'Kation Na⁺ (Z = 11) i anion F⁻ (Z = 9) mają taką samą liczbę elektronów (po 10).'
        correct: true
      - text: 'Pierwiastek z grupy 1 i okresu 4 to potas (K), który jest metalem.'
        correct: true
      - text: 'Drobina O₃ jest anionem, bo zawiera trzy atomy tlenu.'
        feedback: 'O₃ nie ma żadnego znaku ładunku w prawym górnym rogu – to elektrycznie obojętna cząsteczka (ozon)!'
      - text: 'Liczba neutronów w kationie ²³₁₁Na⁺ jest taka sama jak w obojętnym atomie ²³₁₁Na.'
        correct: true
```

## Podsumowanie

- Z adresu w układzie okresowym (**grupa i okres**) błyskawicznie odczytasz pierwiastek, jego liczbę atomową $Z$ i charakter (metal / niemetal / gaz szlachetny).
- Dla każdej jednoatomowej drobiny o zapisie ${}^{A}_{Z}\text{E}$ (z ewentualnym ładunkiem) działają trzy proste kroki: **$p^+ = Z$**, **$n^0 = A - Z$**, a liczbę elektronów $e^-$ dopasowujesz do ładunku (kation oddał elektrony, anion je przyjął).
- W klasyfikacji drobin (atom / cząsteczka / kation / anion) zawsze sprawdzaj dwa fakty: obecność znaku ładunku u góry oraz liczbę połączonych atomów.
- W parach jąder rozstrzyga wyłącznie **liczba atomowa $Z$**: równe $Z$ i różne $N$ to izotopy; różne $Z$ to zawsze dwa różne pierwiastki.
