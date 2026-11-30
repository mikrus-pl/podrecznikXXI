---
title: "Liczba atomowa, masowa i izotopy"
requirements: ["3.4"]
minutes: 45
status: szkic
goals:
  - 'odczytasz liczbę atomową Z i liczbę masową A z zapisu jądra i obliczysz na ich podstawie liczbę protonów oraz neutronów,'
  - 'wyjaśnisz, czym są izotopy, na przykładach węgla, wodoru i chloru,'
  - 'rozstrzygniesz bezbłędnie, czy dwa zapisane jądra to izotopy tego samego pierwiastka, czy dwa różne pierwiastki (nawet gdy mają taką samą liczbę masową!).'
keywords: [liczba atomowa, liczba masowa, izotopy, zapis jądra, proton, neutron, prot, deuter, tryt]
---

## Ten sam pierwiastek, a różna waga?

Pomyśl o graficie w ołówku, diamentowym wiertle i starożytnym kawałku drewna wykopanym przez archeologów. Wszystkie te przedmioty zawierają atomy **węgla** – i wszystkie te atomy reagują chemicznie dokładnie tak samo.

A jednak gdyby położyć pojedyncze atomy węgla z tego kawałka drewna na niewyobrażalnie czułej wadze, okazałoby się, że nie ważą tyle samo! Około 99% atomów węgla ma masę około $12\ \text{u}$, około 1% ma masę $13\ \text{u}$, a maleńki ułamek – masę $14\ \text{u}$.

Jak to możliwe, że wszystkie są atomami węgla, skoro różnią się masą? Przecież gdyby zmienić liczbę protonów, przestałyby być węglem! Zgadza się – jedynym elementem jądra, którego liczbę można zmienić bez zmiany pierwiastka, są **obojętne neutrony**. Właśnie tak działają **izotopy**.

## Dwie liczby, które opisują każde jądro: Z i A

Aby dokładnie zapisać skład konkretnego jądra atomowego, chemicy i fizycy używają dwóch liczb umieszczonych po lewej stronie symbolu pierwiastka:

$$
{}^{A}_{Z}\text{E}
$$

Gdzie $\text{E}$ oznacza symbol pierwiastka (np. $\text{C}$, $\text{H}$, $\text{Cl}$), natomiast dwie liczby po lewej stronie to:

1. **Liczba atomowa $Z$** (zawsze **na dole**, ta mniejsza) – to **liczba protonów w jądrze atomowym**.
   - Liczba $Z$ jest jak **dowód tożsamości (numer PESEL) pierwiastka**! Każdy atom, który ma dokładnie $6$ protonów ($Z = 6$), **jest węglem** – bez żadnych wyjątków. Każdy atom o $Z = 1$ jest wodorem, a o $Z = 17$ – chlorem.
   - W elektrycznie obojętnym atomie liczba $Z$ mówi nam od razu także o **liczbie elektronów** (bo w atomie $p^+ = e^-$).

2. **Liczba masowa $A$** (zawsze **u góry**, ta większa lub równa $Z$) – to **łączna liczba protonów i neutronów w jądrze** (czyli wszystkich ciężkich cząstek jądra, zwanych nukleonami):

$$
A = Z + N
$$

Dlaczego do liczby masowej $A$ **nie dodajemy elektronów**? Bo pamiętasz z pierwszej lekcji rozdziału, że elektron jest prawie 1840 razy lżejszy od protonu i neutronu. Jego masa prawie nic nie wnosi – to jak waga dwóch ciężkich arbuzów razem z ziarnkiem kurzu.

A skoro znamy łączną liczbę protonów i neutronów ($A$) oraz samą liczbę protonów ($Z$), to **liczbę neutronów $N$** obliczamy jednym prostym odejmowaniem:

$$
N = A - Z
$$

```callout
kind: definicja
title: Liczba atomowa Z i liczba masowa A
text: '**Liczba atomowa $Z$** to liczba protonów w jądrze atomowym – jednoznacznie identyfikuje pierwiastek chemiczny. **Liczba masowa $A$** to suma liczby protonów ($Z$) i neutronów ($N$) w jądrze: $A = Z + N$. Liczbę neutronów wyznaczamy ze wzoru $N = A - Z$.'
```

```scene
model: chemia/budowa-atomu-i-izotopy
title: Zapis jądra liczony z kulek
caption: 'Zapis po prawej zmienia się razem z jądrem. Model umowny: nukleony leżą płasko, żeby dało się je policzyć, a rysunek nie zachowuje skali.'
height: 440
params: { protony: 6, neutrony: 6, elektrony: 6 }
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
  - title: Jądro węgla i jego zapis
    text: 'Po lewej jądro węgla, po prawej jego zapis ${}^{12}_{6}\text{C}$. Sprawdźmy, skąd biorą się obie liczby.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: nic }
  - title: Dolna liczba Z
    text: 'Policz różowe kulki: jest ich $6$. To **liczba atomowa** $Z = 6$ – stoi na dole i mówi, że to węgiel.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: protony }
  - title: Neutrony, czyli N
    text: 'Szarych kulek też jest $6$, więc $N = 6$. W zapisie nie ma tej liczby wprost – trzeba ją obliczyć.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: neutrony }
  - title: Górna liczba A
    text: 'Wszystkie kulki jądra razem: $A = Z + N = 6 + 6 = 12$. To **liczba masowa** – stoi u góry. W drugą stronę: $N = A - Z = 12 - 6 = 6$.'
    focus: zapis
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: nic }
  - title: Elektronów nie liczymy do A
    text: 'Elektrony są prawie $1840$ razy lżejsze od protonu, więc do liczby masowej ich nie dodajemy. W obojętnym atomie jest ich tyle, ile protonów: $6$.'
    state: { protony: 6, neutrony: 6, elektrony: 6, wyroznij: elektrony }
  - title: Twoja kolej
    text: 'To neon ${}^{20}_{10}\text{Ne}$. Przebuduj go w obojętny atom ${}^{23}_{11}\text{Na}$. Najpierw policz: ile protonów, neutronów i elektronów trzeba dodać?'
    state: { protony: 10, neutrony: 10, elektrony: 10, wyroznij: nic }
parts:
  - id: zapis
    name: Zapis jądra
    text: 'U góry liczba masowa $A$ (protony i neutrony razem), na dole liczba atomowa $Z$ (same protony, na różowo), obok symbol pierwiastka. Pod spodem rachunek $A = Z + N$.'
  - id: proton
    name: Protony
    text: 'Różowe kulki w jądrze, każda o ładunku $+1$. Przyciski zmieniają ich liczbę – a razem z nią pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki w jądrze, ładunek $0$. Dodają masy i pomagają utrzymać protony razem, ale nie zmieniają ani ładunku, ani pierwiastka.'
  - id: elektron
    name: Elektrony
    text: 'Niebieskie kropki w chmurze, każda o ładunku $-1$. Tylko ich liczbę atom zmienia w zjawiskach chemicznych.'
  - id: jadro
    name: Jądro atomowe
    text: 'Maleńkie centrum atomu zbudowane z protonów i neutronów. Skupia prawie całą masę atomu i zawsze ma ładunek dodatni.'
```

Przećwiczmy odczyt zapisu jądra krok po kroku na przykładzie najpowszechniejszego jądra węgla: ${}^{12}_{6}\text{C}$.

```derivation
title: 'Jak odczytać zapis jądra ¹²₆C?'
intro: 'Rozkładamy zapis najpowszechniejszego jądra węgla (${}^{12}_{6}\text{C}$) na liczbę protonów, neutronów i elektronów.'
steps:
  - label: 'Krok 1 – Czytamy dolną liczbę $Z$ (protony)'
    text: 'Na dole po lewej stoi liczba atomowa – to liczba protonów, która decyduje, że mamy do czynienia z węglem ($\text{C}$):'
    eq: 'Z = 6'
    op: 'Odczytujemy teraz górną liczbę $A$ (liczba masowa)'
    why: 'Aby policzyć same neutrony, musimy najpierw znać łączną liczbę ciężkich cząstek w jądrze.'
  - label: 'Krok 2 – Czytamy górną liczbę $A$ (protony i neutrony razem)'
    text: 'U góry po lewej stoi łączna liczba protonów i neutronów w jądrze:'
    eq: 'A = 12'
    op: 'Korzystamy ze wzoru na liczbę neutronów $N = A - Z$'
    why: 'Skoro $A$ obejmuje wszystkie protony i neutrony, po odjęciu samych protonów ($Z$) zostają wyłącznie neutrony.'
  - label: 'Krok 3 – Podstawiamy dane i obliczamy neutrony'
    eq: 'N = 12 - 6'
    op: 'Wykonujemy odejmowanie'
    why: 'Otrzymujemy dokładną liczbę obojętnych neutronów siedzących w jądrze węgla.'
  - label: 'Krok 4 – Liczba neutronów w jądrze'
    eq: 'N = 6'
    op: 'Sprawdzamy liczbę elektronów w chmurze obojętnego atomu'
    why: 'Zapis ${}^{12}_{6}\text{C}$ nie ma znaku ładunku po prawej stronie, więc atom jest elektrycznie obojętny i ma tyle samo elektronów co protonów.'
  - label: 'Krok 5 – Elektrony w obojętnym atomie'
    text: 'Liczba elektronów jest równa liczbie protonów ($Z$):'
    eq: 'e^- = 6'
result: 'Obojętny atom ${}^{12}_{6}\text{C}$ zawiera **$6$ protonów**, **$6$ neutronów** oraz **$6$ elektronów**.'
```

## Izotopy – ta sama rodzina, inna liczba neutronów

```scene
model: chemia/budowa-atomu-i-izotopy
title: Izotopy – zmieniaj tylko neutrony
caption: 'Kafelki pod rysunkiem to izotopy trwałe (linia ciągła) i promieniotwórcze znane z lekcji (linia przerywana). Scena mówi o trwałości jądra tylko to, co pewne. Model nie zachowuje skali.'
height: 440
params: { protony: 6, neutrony: 6, elektrony: 6, izotopy: true }
controls:
  - { id: izotopy, label: Pokaż izotopy pierwiastka, type: toggle, value: true }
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
  - title: Węgiel-12
    text: 'Najczęstsze jądro węgla: $6$ protonów i $6$ neutronów, zapis ${}^{12}_{6}\text{C}$.'
    state: { protony: 6, neutrony: 6, elektrony: 6, izotopy: true, wyroznij: nic }
  - title: Dwa neutrony więcej
    text: 'Doszły dwa neutrony. Protonów jest nadal $6$, więc to wciąż **węgiel** – zmieniła się tylko górna liczba: ${}^{14}_{6}\text{C}$. Takie odmiany jednego pierwiastka to **izotopy**.'
    state: { protony: 6, neutrony: 8, elektrony: 6, izotopy: true, wyroznij: neutrony }
  - title: Trzy izotopy wodoru
    text: 'Wodór ma zawsze $1$ proton. Klikaj kafelki pod rysunkiem: **prot** nie ma neutronu, **deuter** ma jeden, **tryt** dwa. Który licznik się zmienia?'
    state: { protony: 1, neutrony: 0, elektrony: 1, izotopy: true, wyroznij: nic }
  - title: Chlor-35 i chlor-37
    text: 'Obok jądra ${}^{35}_{17}\text{Cl}$ kładziemy ${}^{37}_{17}\text{Cl}$. Scena porównuje je w kolejności z lekcji: najpierw $Z$, potem $N$.'
    state: { protony: 17, neutrony: 18, elektrony: 17, izotopy: true, porownaj: Cl-37, wyroznij: nic }
  - title: 'Pułapka: to samo A'
    text: 'Teraz jądro azotu ${}^{14}_{7}\text{N}$ obok węgla ${}^{14}_{6}\text{C}$. Górne liczby są równe, ale patrzymy na dół: $7 \neq 6$.'
    state: { protony: 7, neutrony: 7, elektrony: 7, izotopy: true, porownaj: C-14, wyroznij: protony }
  - title: 'Pułapka: to samo N'
    text: 'Tlen ${}^{16}_{8}\text{O}$ i węgiel ${}^{14}_{6}\text{C}$ mają po $8$ neutronów. Czy to izotopy? Przeczytaj werdykt pod rysunkiem.'
    state: { protony: 8, neutrony: 8, elektrony: 8, izotopy: true, porownaj: C-14, wyroznij: neutrony }
  - title: Twoja kolej
    text: 'To hel ${}^{4}_{2}\text{He}$. Zmieniaj **tylko neutrony** i czytaj komunikaty: przy ilu neutronach jądro helu jest trwałe? Potem dodaj proton – czy nadal masz izotop helu?'
    state: { protony: 2, neutrony: 2, elektrony: 2, izotopy: true, wyroznij: nic }
parts:
  - id: izotopy
    name: Izotopy pierwiastka
    text: 'Jądra o tej samej liczbie protonów i różnej liczbie neutronów. Kliknięcie kafelka zmienia tylko liczbę neutronów.'
  - id: komunikat
    name: Komunikaty
    text: 'Tu scena pisze, czy jądro o takim składzie jest trwałe, a przy porównaniu dwóch jąder – czy to izotopy, czy dwa różne pierwiastki.'
  - id: zapis
    name: Zapis jądra
    text: 'U góry liczba masowa $A$ (protony i neutrony razem), na dole liczba atomowa $Z$ (same protony, na różowo), obok symbol pierwiastka. Pod spodem rachunek $A = Z + N$.'
  - id: proton
    name: Protony
    text: 'Różowe kulki w jądrze, każda o ładunku $+1$. Przyciski zmieniają ich liczbę – a razem z nią pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki w jądrze, ładunek $0$. Dodają masy i pomagają utrzymać protony razem, ale nie zmieniają ani ładunku, ani pierwiastka.'
```

Teraz porównajmy dwa jądra węgla: ${}^{12}_{6}\text{C}$ i ${}^{14}_{6}\text{C}$.

```derivation
title: 'Porównanie dwóch jąder węgla: ¹²₆C i ¹⁴₆C'
intro: 'Dla obu jąder odczytujemy liczbę protonów $Z$ i obliczamy liczbę neutronów ze wzoru $N = A - Z$.'
steps:
  - label: 'Jądro ${}^{12}_{6}\text{C}$ – liczba protonów i neutronów'
    text: 'Dolna liczba daje $Z = 6$ protonów, a górna to $A = 12$. Liczba neutronów:'
    eq: '12 - 6 = 6'
    op: 'Wykonujemy ten sam rachunek dla jądra ${}^{14}_{6}\text{C}$'
    why: 'Porównanie liczby protonów i neutronów w obu jądrach pokaże, co je łączy, a co różni.'
  - label: 'Jądro ${}^{14}_{6}\text{C}$ – liczba protonów i neutronów'
    text: 'Dolna liczba nadal wynosi $Z = 6$ protonów, ale górna liczba masowa wzrosła do $A = 14$. Liczba neutronów:'
    eq: '14 - 6 = 8'
result: 'Oba jądra mają po **$6$ protonów** ($Z = 6$), ale różnią się liczbą neutronów ($6$ oraz $8$).'
```

Oba jądra mają **tę samą liczbę protonów** ($Z = 6$), więc oba należą do **tego samego pierwiastka – węgla**. Różnią się wyłącznie **liczbą neutronów** (a przez to także liczbą masową $A$). Takie odmiany atomów tego samego pierwiastka nazywamy **izotopami** (z greckiego *isos* = równy, *topos* = miejsce – bo w układzie okresowym zajmują dokładnie tę samą kratkę!).

```callout
kind: definicja
title: Izotopy
text: '**Izotopy** to atomy (lub jądra) **tego samego pierwiastka chemicznego**, które mają **taką samą liczbę protonów** (tę samą liczbę atomową $Z$), ale **różną liczbę neutronów** (i w efekcie różną liczbę masową $A$).'
```

Poznaj trzy najsłynniejsze rodziny izotopów w przyrodzie:

| Pierwiastek | Zapisy izotopów | Liczba protonów ($Z$) | Liczba neutronów ($N = A - Z$) | Co warto wiedzieć? |
|---|---|---|---|---|
| **Węgiel** ($\text{C}$) | ${}^{12}_{6}\text{C}$, ${}^{14}_{6}\text{C}$ | zawsze $6$ | $6$ lub $8$ | ${}^{12}_{6}\text{C}$ to ok. 99% węgla na Ziemi; ${}^{14}_{6}\text{C}$ jest promieniotwórczy i służy do datowania znalezisk archeologicznych |
| **Wodór** ($\text{H}$) | ${}^{1}_{1}\text{H}$, ${}^{2}_{1}\text{H}$, ${}^{3}_{1}\text{H}$ | zawsze $1$ | $0$, $1$ lub $2$ | Jedyne izotopy z własnymi nazwami: **prot** (${}^{1}_{1}\text{H}$ – brak neutronu!), **deuter** (${}^{2}_{1}\text{H}$), **tryt** (${}^{3}_{1}\text{H}$) |
| **Chlor** ($\text{Cl}$) | ${}^{35}_{17}\text{Cl}$, ${}^{37}_{17}\text{Cl}$ | zawsze $17$ | $18$ lub $20$ | W przyrodzie występują razem w stosunku ok. 3 : 1 – dlatego średnia masa atomowa chloru wynosi $35{,}45\ \text{u}$, a nie liczbę całkowitą! |

```callout
kind: ciekawostka
title: Skrót węgiel-14 i woda, która tonie!
text: 'W książkach i artykułach często pisze się skrótowo **węgiel-14** (${}^{14}\text{C}$) albo **chlor-35** (${}^{35}\text{Cl}$) bez podawania dolnej liczby $Z$. Dlaczego? Bo sama nazwa albo symbol pierwiastka już jednoznacznie zdradza $Z$ (węgiel zawsze ma $Z = 6$, chlor zawsze $Z = 17$). Ciekawostka o wodorze: woda zbudowana z cięższego izotopu wodoru – deuteru (${}^{2}_{1}\text{H}$) – nazywa się **ciężką wodą**. Kostka lodu z ciężkiej wody nie pływa jak zwykły lód, tylko tonie na dno szklanki ze zwykłą wodą!'
```

## Pułapka! Izotopy czy dwa różne pierwiastki?

Na sprawdzianach bardzo często dostajesz parę zapisów jąder i pytanie: **jaka relacja łączy te dwa jądra?** Najczęstszy błąd polega na spojrzeniu najpierw na górną liczbę $A$. **Nigdy nie zaczynaj od góry – ZAWSZE patrz najpierw na dół, na liczbę protonów $Z$!**

Porównaj trzy przypadki:
1. **Para ${}^{35}_{17}\text{Cl}$ i ${}^{37}_{17}\text{Cl}$:**
   - Dolne liczby $Z$: $17$ i $17$ → **takie same!**
   - Liczby neutronów $N$: $35 - 17 = 18$ oraz $37 - 17 = 20$ → **różne!**
   - Wniosek: to **izotopy tego samego pierwiastka** (chloru).

2. **Para ${}^{14}_{6}\text{C}$ i ${}^{14}_{7}\text{N}$:**
   - Uwaga! Oba jądra mają u góry tę samą liczbę masową $A = 14$! Kto nie uważa, mógłby pomyśleć, że to izotopy!
   - Ale spójrz na dolne liczby $Z$: pierwsze jądro ma $Z = 6$ protonów (węgiel), a drugie $Z = 7$ protonów (azot) → **różne $Z$!**
   - Wniosek: to **jądra dwóch różnych pierwiastków chemicznych**! (Mimo takiej samej liczby masowej $A = 14$.)

3. **Para ${}^{14}_{6}\text{C}$ i ${}^{16}_{8}\text{O}$:**
   - Sprawdźmy neutrony: w węglu $14 - 6 = 8$ neutronów, w tlenie $16 - 8 = 8$ neutronów.
   - Czy taka sama liczba neutronów czyni z nich izotopy? **Nie!** Znowu patrzymy na $Z$: $6 \neq 8$, więc to **dwa różne pierwiastki chemiczne**!

```callout
kind: zapamietaj
title: 'Błyskawiczny test relacji dwóch jąder'
text: 'Patrz ZAWSZE na dolną liczbę $Z$ (liczbę protonów): jeśli **$Z_1 = Z_2$** i liczby neutronów są różne → to **izotopy tego samego pierwiastka**. Jeśli **$Z_1 \neq Z_2$** → to **dwa różne pierwiastki chemiczne** – nawet wtedy, gdy mają identyczną liczbę masową $A$ (jak ${}^{14}_{6}\text{C}$ i ${}^{14}_{7}\text{N}$) albo identyczną liczbę neutronów!'
```

## Ćwiczenia praktyczne

Poćwicz obliczanie protonów i neutronów oraz rozpoznawanie par jąder.

```match
title: Określ relację między podanymi parami jąder
pairs:
  - { left: '¹²₆C i ¹⁴₆C', right: 'izotopy tego samego pierwiastka (oba mają 6 protonów, różnią się neutronami)' }
  - { left: '¹⁴₆C i ¹⁴₇N', right: 'dwa różne pierwiastki o tej samej liczbie masowej (6 i 7 protonów)' }
  - { left: '¹₁H i ²₁H', right: 'izotopy wodoru: prot (0 neutronów) i deuter (1 neutron)' }
  - { left: '³⁵₁₇Cl i ³⁷₁₇Cl', right: 'izotopy chloru (oba mają 17 protonów, ale 18 i 20 neutronów)' }
  - { left: '⁴⁰₁₈Ar i ⁴⁰₂₀Ca', right: 'dwa różne pierwiastki: argon (18 protonów) i wapń (20 protonów)' }
```

```order
task: 'Ułóż podane jądra atomowe w kolejności od NAJMNIEJSZEJ do NAJWIĘKSZEJ liczby neutronów (policz N = A − Z dla każdego!).'
items:
  - 'Prot ¹₁H (N = 0)'
  - 'Deuter ²₁H (N = 1)'
  - 'Hel ⁴₂He (N = 2)'
  - 'Węgiel ¹²₆C (N = 6)'
  - 'Tlen ¹⁶₈O (N = 8)'
  - 'Sód ²³₁₁Na (N = 12)'
```

```reveal
title: Zadanie 1 – Rozkładamy jądra na czynniki pierwsze
prompt: 'Podaj liczbę protonów, liczbę neutronów oraz liczbę elektronów w obojętnych atomach opisanych zapisami: a) ${}^{19}_{9}\text{F}$, b) ${}^{31}_{15}\text{P}$, c) ${}^{56}_{26}\text{Fe}$.'
hint: 'Liczba protonów $= Z$ (dolna), liczba elektronów w obojętnym atomie $= Z$, liczba neutronów $= A - Z$ (górna minus dolna).'
steps:
  - label: 'Podpunkt a) – Fluor (${}^{19}_{9}\text{F}$)'
    text: 'Z dolnej liczby odczytujemy $Z = 9$ (tyle samo protonów i elektronów w obojętnym atomie), a neutrony liczymy odejmowaniem $A - Z$:'
    eq: |
      \begin{aligned}
      p^+ &: \; 9 \\
      n^0 &: \; 19 - 9 = 10 \\
      e^- &: \; 9
      \end{aligned}
    op: 'Stosujemy ten sam schemat dla atomu fosforu (${}^{31}_{15}\text{P}$)'
    why: 'Dla każdego obojętnego atomu dolna liczba daje protony i elektrony, a różnica górnej i dolnej – neutrony.'
  - label: 'Podpunkt b) – Fosfor (${}^{31}_{15}\text{P}$)'
    eq: |
      \begin{aligned}
      p^+ &: \; 15 \\
      n^0 &: \; 31 - 15 = 16 \\
      e^- &: \; 15
      \end{aligned}
    op: 'Wyznaczamy skład obojętnego atomu żelaza (${}^{56}_{26}\text{Fe}$)'
    why: 'Powtarzamy dokładnie te same trzy kroki dla większych liczb z jądra żelaza.'
  - label: 'Podpunkt c) – Żelazo (${}^{56}_{26}\text{Fe}$)'
    eq: |
      \begin{aligned}
      p^+ &: \; 26 \\
      n^0 &: \; 56 - 26 = 30 \\
      e^- &: \; 26
      \end{aligned}
result: 'a) fluor: $9\ \text{p}^+, 10\ \text{n}^0, 9\ \text{e}^-$; b) fosfor: $15\ \text{p}^+, 16\ \text{n}^0, 15\ \text{e}^-$; c) żelazo: $26\ \text{p}^+, 30\ \text{n}^0, 26\ \text{e}^-$.'
```

```reveal
title: Zadanie 2 – Zapisz jądro na podstawie opisu
prompt: 'Zapisz w postaci ${}^{A}_{Z}\text{E}$ dwa jądra: a) jądro tlenu ($\text{O}$), które zawiera $8$ protonów i $10$ neutronów, b) jądro potasu ($\text{K}$), które zawiera $19$ protonów i $21$ neutronów.'
hint: 'Najpierw policz górną liczbę masową $A = Z + N$!'
steps:
  - label: 'Podpunkt a) – Liczba masowa jądra tlenu'
    text: 'Mamy $Z = 8$ protonów i $N = 10$ neutronów. Dodajemy je ze wzoru $A = Z + N$:'
    eq: '8 + 10 = 18'
    op: 'Wpisujemy $A = 18$ u góry i $Z = 8$ na dole po lewej stronie symbolu $\text{O}$'
    why: 'W zapisie jądra większa liczba masowa $A$ stoi zawsze u góry, a liczba atomowa $Z$ na dole.'
  - label: 'Podpunkt a) – Zapis jądra tlenu'
    eq: '{}^{18}_{8}\text{O}'
    op: 'Obliczamy liczbę masową $A$ dla jądra potasu ($Z = 19$, $N = 21$)'
    why: 'Podobnie jak dla tlenu, najpierw sumujemy wszystkie ciężkie cząstki w jądrze.'
  - label: 'Podpunkt b) – Liczba masowa jądra potasu'
    eq: '19 + 21 = 40'
    op: 'Zapisujemy kompletny symbol jądra potasu'
    why: 'Umieszczamy $A = 40$ u góry oraz $Z = 19$ na dole po lewej stronie symbolu $\text{K}$.'
  - label: 'Podpunkt b) – Zapis jądra potasu'
    eq: '{}^{40}_{19}\text{K}'
result: 'Poprawne zapisy jąder to: a) **${}^{18}_{8}\text{O}$**, b) **${}^{40}_{19}\text{K}$**.'
```

```reveal
title: Zadanie 3 – Cztery tajemnicze jądra z notatki
prompt: 'Badacz zapisał skład czterech jąder bez podawania symboli pierwiastków: jądro P ($17\ \text{p}^+, 18\ \text{n}^0$), jądro Q ($18\ \text{p}^+, 22\ \text{n}^0$), jądro R ($17\ \text{p}^+, 20\ \text{n}^0$), jądro S ($20\ \text{p}^+, 20\ \text{n}^0$). a) Które dwa jądra są izotopami tego samego pierwiastka? b) Które dwa jądra mają taką samą liczbę masową $A$, mimo że należą do różnych pierwiastków? c) Które dwa jądra mają taką samą liczbę neutronów, ale są różnymi pierwiastkami?'
steps:
  - label: 'Krok 1 – Liczby masowe $A = Z + N$ dla czterech jąder'
    text: 'Najpierw dla każdego jądra dodajemy liczbę protonów i liczbę neutronów:'
    eq: |
      \begin{aligned}
      \text{P}: &\; 17 + 18 = 35 \\
      \text{Q}: &\; 18 + 22 = 40 \\
      \text{R}: &\; 17 + 20 = 37 \\
      \text{S}: &\; 20 + 20 = 40
      \end{aligned}
    op: 'Szukamy jąder o identycznej liczbie protonów $Z$ (podpunkt a)'
    why: 'Izotopy należą do tego samego pierwiastka, więc muszą mieć jednakowe $Z$ i różną liczbę neutronów.'
  - label: 'Podpunkt a) – Para izotopów'
    text: 'Jądra **P** i **R** mają po $Z = 17$ protonów (to chlor) i różną liczbę neutronów ($18$ oraz $20$):'
    eq: '{}^{35}_{17}\text{Cl} \quad \text{oraz} \quad {}^{37}_{17}\text{Cl}'
    op: 'Porównujemy policzone liczby masowe $A$ (podpunkt b)'
    why: 'Szukamy dwóch jąder o tej samej górnej liczbie $A$, lecz różnych liczbach protonów $Z$.'
  - label: 'Podpunkt b) – Ta sama liczba masowa, różne pierwiastki'
    text: 'Jądra **Q** ($Z = 18$, argon) i **S** ($Z = 20$, wapń) mają identyczną liczbę masową $A = 40$, ale różne $Z$:'
    eq: '18 \neq 20'
    op: 'Porównujemy liczby neutronów z treści zadania (podpunkt c)'
    why: 'Równa liczba neutronów nie oznacza izotopów – o pierwiastku decyduje wyłącznie liczba protonów $Z$.'
  - label: 'Podpunkt c) – Ta sama liczba neutronów, różne pierwiastki'
    text: 'Jądra **R** ($Z = 17$) i **S** ($Z = 20$) mają po $20$ neutronów, ale różne liczby protonów:'
    eq: '17 \neq 20'
result: 'a) **P i R** (izotopy chloru); b) **Q i S** ($A = 40$, argon i wapń); c) **R i S** (po $20$ neutronów, chlor i wapń).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: liczba atomowa, masowa i izotopy'
questions:
  - question: 'Ile protonów i ile neutronów znajduje się w jądrze atomu chloru o zapisie ³⁷₁₇Cl?'
    options:
      - text: '17 protonów i 20 neutronów'
        correct: true
      - text: '17 protonów i 37 neutronów'
        feedback: 'Górna liczba 37 to suma protonów i neutronów (A = Z + N), a nie sama liczba neutronów! Musisz odjąć: 37 − 17 = 20.'
      - text: '37 protonów i 17 neutronów'
        feedback: 'Liczba protonów Z stoi zawsze na dole, a liczba masowa A u góry.'
      - text: '20 protonów i 17 neutronów'
        feedback: 'Dolna liczba 17 wskazuje liczbę protonów, natomiast 20 to liczba neutronów (37 − 17).'
  - question: 'Co decyduje o tym, że dany atom należy do konkretnego pierwiastka chemicznego (np. jest węglem, a nie azotem)?'
    options:
      - text: 'liczba protonów w jądrze (liczba atomowa Z)'
        correct: true
      - text: 'liczba neutronów w jądrze'
        feedback: 'Izotopy tego samego pierwiastka mają różną liczbę neutronów, a nadal są tym samym pierwiastkiem!'
      - text: 'liczba masowa A'
        feedback: 'Dwa różne pierwiastki mogą mieć tę samą liczbę masową (np. ¹⁴₆C i ¹⁴₇N), więc sama liczba A nie identyfikuje pierwiastka.'
      - text: 'wyłącznie liczba elektronów'
        feedback: 'Atom może oddać lub przyjąć elektrony (stając się jonem), a mimo to pozostaje tym samym pierwiastkiem!'
  - question: 'Jaką relację tworzą jądra ¹⁴₆C oraz ¹⁴₇N?'
    options:
      - text: 'to jądra dwóch różnych pierwiastków chemicznych'
        correct: true
      - text: 'to izotopy tego samego pierwiastka, bo oba mają liczbę masową 14'
        feedback: 'Pułapka! Izotopy muszą mieć taką samą liczbę PROTONÓW (Z). Tutaj 6 ≠ 7, więc to węgiel i azot – dwa różne pierwiastki.'
      - text: 'to dwa identyczne jądra tego samego izotopu'
        feedback: 'Spójrz na dolną liczbę protonów: 6 i 7 to różne pierwiastki.'
      - text: 'to dwa izotopy azotu'
        feedback: 'Tylko jądro o Z = 7 jest azotem; jądro o Z = 6 jest węglem.'
  - question: 'Które z poniższych jąder NIE zawiera w ogóle neutronów?'
    options:
      - text: 'prot ¹₁H'
        correct: true
      - text: 'deuter ²₁H'
        feedback: 'W deuterze N = 2 − 1 = 1 neutron.'
      - text: 'tryt ³₁H'
        feedback: 'W trycie N = 3 − 1 = 2 neutrony.'
      - text: 'hel ⁴₂He'
        feedback: 'W helu N = 4 − 2 = 2 neutrony.'
  - question: 'Atom pewnego izotopu ma 11 protonów i 13 neutronów. Jaki jest jego poprawny zapis jądra (symbol pierwiastka to Na)?'
    options:
      - text: '²⁴₁₁Na'
        correct: true
      - text: '¹³₁₁Na'
        feedback: 'U góry piszemy liczbę masową A, czyli sumę protonów i neutronów: 11 + 13 = 24, a nie samą liczbę neutronów!'
      - text: '¹¹₂₄Na'
        feedback: 'Zamienione miejsca: większa liczba masowa A stoi zawsze u góry, a mniejsza liczba atomowa Z na dole.'
      - text: '²⁴₁₃Na'
        feedback: 'Na dole stoi liczba protonów (11), a nie liczba neutronów (13).'
```

## Podsumowanie

- Zapis jądra ${}^{A}_{Z}\text{E}$ zawiera dwie kluczowe liczby: dolną **liczbę atomową $Z$** (liczba protonów) oraz górną **liczbę masową $A$** (suma protonów i neutronów: $A = Z + N$).
- Liczbę neutronów w jądrze obliczamy zawsze odejmowaniem: **$N = A - Z$**.
- Liczba protonów ($Z$) jest „dowodem tożsamości” pierwiastka – zmieniając $Z$, zmieniasz pierwiastek.
- **Izotopy** to atomy tego samego pierwiastka: mają **takie samo $Z$**, ale **różną liczbę neutronów $N$** (np. ${}^{12}_{6}\text{C}$ i ${}^{14}_{6}\text{C}$; ${}^{1}_{1}\text{H}$, ${}^{2}_{1}\text{H}$, ${}^{3}_{1}\text{H}$; ${}^{35}_{17}\text{Cl}$ i ${}^{37}_{17}\text{Cl}$).
- Dwa jądra o **różnym $Z$** to zawsze **dwa różne pierwiastki**, nawet jeśli mają identyczną liczbę masową $A$ (jak ${}^{14}_{6}\text{C}$ i ${}^{14}_{7}\text{N}$).
