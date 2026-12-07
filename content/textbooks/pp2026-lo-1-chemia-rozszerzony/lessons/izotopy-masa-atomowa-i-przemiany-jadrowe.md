---
title: "Izotopy, średnia masa atomowa i równania przemian jądrowych"
requirements: ["I.1", "I.3", "I.4"]
minutes: 45
status: recenzja
goals:
  - zastosujesz pojęcia nuklid, izotop, izobar, mol, stała Avogadra oraz jednostka masy atomowej ($\text{u}$),
  - obliczysz średnią masę atomową pierwiastka na podstawie jego składu izotopowego oraz wyznaczysz skład procentowy z podanej masy atomowej,
  - zapiszesz i zbilansujesz równania naturalnych rozpadów $\alpha$, $\beta^-$, wychwytu elektronu $K$ oraz sztucznych reakcji jądrowych,
  - wyznaczysz liczbę przemian $\alpha$ i $\beta^-$ w szeregu promieniotwórczym oraz obliczysz masę izotopu pozostałą po zadanym czasie półtrwania $T_{1/2}$.
keywords: [nuklid, izotop, średnia masa atomowa, mol, stała Avogadra, rozpad alfa, rozpad beta minus, wychwyt K, sztuczne reakcje jądrowe, okres półtrwania]
---

## Dlaczego masa atomowa chloru w tablicy wynosi 35,45 u?

Skoro każdy proton i neutron ma masę zbliżoną do $1\ \text{u}$, a liczba nukleonów w pojedynczym jądrze jest zawsze liczbą całkowitą, to skąd w układzie okresowym biorą się ułamkowe masy atomowe – takie jak $35{,}45\ \text{u}$ dla chloru albo $63{,}55\ \text{u}$ dla miedzi? Odpowiedź kryje się w samym jądrze: niemal każdy naturalnie występujący pierwiastek jest **mieszaniną izotopów**, a wartość z układu okresowego to ich średnia ważona. Co więcej, niektóre jądra są nietrwałe i samorzutnie przekształcają się w jądra zupełnie innych pierwiastków.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Odśwież zapis liczby atomowej i masowej, różnicę między reakcją jądrową a chemiczną oraz działania na potęgach.'
tabs:
  - label: 'Liczba atomowa, masowa i izotopy'
    text: 'Zapis $^{A}_{Z}\text{E}$ podaje liczbę protonów $Z$ oraz łączną liczbę nukleonów $A = Z + N$. Izotopy mają to samo $Z$, lecz różne $N$.'
    link: /lekcja/pp2025-sp-7-chemia/izotopy-i-zapis-jadra
    linkLabel: 'Wróć do lekcji o izotopach'
  - label: 'Reakcja jądrowa a chemiczna'
    text: 'W reakcjach chemicznych zmienia się tylko układ elektronów, natomiast w reakcjach jądrowych zmienia się skład jądra i powstają nowe pierwiastki.'
    link: /lekcja/pp2025-sp-7-chemia/reakcje-jadrowe-a-chemiczne
    linkLabel: 'Wróć do lekcji o reakcjach jądrowych'
  - label: 'Masa atomowa i stechiometria'
    text: 'Masa atomowa i cząsteczkowa wyrażona w unitach ($\text{u}$) liczbowo odpowiada masie molowej w $\text{g/mol}$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Przypomnij masę atomową i molową'
  - label: 'Potęgi w obliczeniach'
    text: 'Obliczenia z okresem półtrwania $T_{1/2}$ korzystają ze wzoru wykładniczego z podstawą $\frac{1}{2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: 'Przypomnij potęgi i wykładniki'
```

---

## Nuklid, izotop, mol i stała Avogadra

W chemii jądrowej i stechiometrii potrzebujesz precyzyjnego rozróżnienia kilku pojęć fundamentalnych:

- **Nuklid** ($^A_Z\text{E}$) to zbiór atomów o ściśle określonej liczbie atomowej $Z$ (liczbie protonów) i liczbie masowej $A$ (łącznej liczbie protonów i neutronów: $A = Z + N$). Każdy pojedynczy izotop konkretnego pierwiastka, np. $^{14}_6\text{C}$ czy $^{238}_{92}\text{U}$, jest nuklidem.
- **Izotopy** to nuklidy tego samego pierwiastka (jednakowe $Z$), różniące się liczbą neutronów $N$, a więc i liczbą masową $A$ (np. izotopy wodoru: prot $^1_1\text{H}$, deuter $^2_1\text{H}$ i tryt $^3_1\text{H}$). Ponieważ mają identyczną konfigurację elektronową, ich **właściwości chemiczne są niemal jednakowe**, ale różnią się gęstością, masą, temperaturą topnienia i trwałością jądra.
- **Izobary** to nuklidy różnych pierwiastków o tej samej liczbie masowej $A$, ale różnych $Z$ (np. $^{14}_6\text{C}$ i $^{14}_7\text{N}$ oraz $^{40}_{19}\text{K}$ i $^{40}_{18}\text{Ar}$). **Izotony** to nuklidy o tej samej liczbie neutronów $N$ (np. $^{14}_6\text{C}$ i $^{16}_8\text{O}$ mają po $8$ neutronów).
- **Jednostka masy atomowej ($1\ \text{u}$)** jest zdefiniowana jako $\frac{1}{12}$ masy pojedynczego atomu nuklidu węgla $^{12}\text{C}$:
  $$
  1\ \text{u} = \frac{1}{12}\,m({}^{12}\text{C}) \approx 1{,}66 \cdot 10^{-24}\ \text{g}
  $$
- **Mol** to jednostka liczności materii w układzie SI: $1\ \text{mol}$ dowolnych drobin (atomów, cząsteczek, jonów, elektronów) zawiera zawsze dokładnie **stałą Avogadra** $N_A$ drobin:
  $$
  N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}, \qquad 1\ \text{u} \cdot N_A \approx 1\ \text{g/mol}
  $$

---

## Średnia masa atomowa pierwiastka

Naturalna próbka pierwiastka zawiera jego trwałe izotopy w określonym **składzie izotopowym** wyrażonym w procentach atomowych (molowych) $p_1, p_2, \dots, p_k$ (gdzie $p_1 + p_2 + \dots + p_k = 100\%$). **Średnią masę atomową** pierwiastka obliczamy jako średnią ważoną mas poszczególnych izotopów $m_1, m_2, \dots, m_k$:

$$
m_{\text{at}} = \frac{p_1 \cdot m_1 + p_2 \cdot m_2 + \dots + p_k \cdot m_k}{100\%}
$$

```callout
kind: wskazowka
title: 'Obliczenia w obie strony – kiedy użyć A, a kiedy dokładnej masy izotopu?'
text: |
  - Jeśli w zadaniu podano **dokładne masy izotopowe** (np. $m({}^{35}\text{Cl}) = 34{,}97\ \text{u}$), wstawiaj je do wzoru bez zaokrąglania.
  - Jeśli podano tylko **liczby masowe** izotopów (np. $^{35}\text{Cl}$ i $^{37}\text{Cl}$), przyjmuj w obliczeniach $m_i \approx A_i\ \text{u}$.
  - Dla pierwiastka złożonego z **dwóch izotopów** zawsze oznaczaj ich udziały procentowe jako $x$ oraz $(100 - x)$ – dostaniesz jedno proste równanie liniowe!
```

```derivation
title: 'Przykład 1 – Wyznaczanie składu izotopowego chloru ze średniej masy atomowej'
intro: 'Chlor naturalny składa się z dwóch trwałych izotopów: $^{35}\text{Cl}$ i $^{37}\text{Cl}$. Oblicz zawartość procentową obu izotopów, wiedząc, że średnia masa atomowa chloru wynosi $35{,}45\ \text{u}$, a następnie oblicz średnią masę jednego atomu chloru w gramach.'
parts:
  - label: 'a) Skład procentowy izotopów chloru'
    task: 'm_{\text{at}}(\text{Cl}) = 35{,}45\ \text{u},\quad A_1 = 35,\ A_2 = 37 \implies p_1,\ p_2'
    idea: 'Oznacz udział procentowy izotopu $^{35}\text{Cl}$ przez $x$, wtedy udział $^{37}\text{Cl}$ wynosi $100 - x$, i podstaw do wzoru na średnią ważoną.'
    steps:
      - eq: '35{,}45 = \frac{35 \cdot x + 37 \cdot (100 - x)}{100}'
        op: 'Podstawiamy dane do wzoru na średnią masę atomową'
      - eq: '3545 = 35x + 3700 - 37x'
        op: 'Mnożymy obie strony przez $100$ i opuszczamy nawias'
      - eq: '2x = 3700 - 3545 = 155'
        op: 'Przenosimy wyrazy z $x$ na lewą stronę, a liczby na prawą'
      - eq: 'x = \frac{155}{2} = 77{,}5\% \implies 100\% - x = 22{,}5\%'
        op: 'Dzielimy przez $2$ i obliczamy udział drugiego izotopu'
        why: 'Wynik ma sens: $35{,}45\ \text{u}$ leży znacznie bliżej $35$ niż $37$, więc izotop lżejszy musi dominować (ok. $\frac{3}{4}$ wszystkich atomów).'
    final: 'p({}^{35}\text{Cl}) = 77{,}5\%,\qquad p({}^{37}\text{Cl}) = 22{,}5\%'
  - label: 'b) Średnia masa 1 atomu chloru w gramach'
    task: 'm_{\text{at}}(\text{Cl}) = 35{,}45\ \text{u} \implies m_1\ [\text{g}]'
    idea: 'Podziel masę molową $M(\text{Cl}) = 35{,}45\ \text{g/mol}$ przez stałą Avogadra $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$ (lub pomnóż $35{,}45$ przez $1{,}66 \cdot 10^{-24}\ \text{g}$).'
    steps:
      - eq: 'm_1 = \frac{M(\text{Cl})}{N_A} = \frac{35{,}45\ \text{g/mol}}{6{,}02 \cdot 10^{23}\ \text{mol}^{-1}}'
        op: 'Stosujemy zależność między masą molową a masą pojedynczego atomu'
      - eq: 'm_1 \approx 5{,}89 \cdot 10^{-23}\ \text{g}'
        op: 'Wykonujemy dzielenie'
    final: 'm_1(\text{Cl}) \approx 5{,}89 \cdot 10^{-23}\ \text{g}'
```

---

## Naturalne przemiany promieniotwórcze i sztuczne reakcje jądrowe

Jądra o zbyt dużej masie ($Z > 83$) lub niekorzystnym stosunku liczby neutronów do protonów ($N/Z$) ulegają samorzutnym przemianom promieniotwórczym. W **każdej** reakcji jądrowej – naturalnej i sztucznej – spełnione są dwa bezwzględne prawa zachowania:

$$
\sum A_{\text{substratów}} = \sum A_{\text{produktów}} \qquad \text{oraz} \qquad \sum Z_{\text{substratów}} = \sum Z_{\text{produktów}}
$$

Zbadaj na interaktywnym modelu jądra, jak w rozpadzie $\alpha$ i $\beta^-$ zmieniają się liczby protonów, neutronów i zapis nuklidu.

```scene
model: fizyka/rozpad-jadra
title: 'Rozpady alfa i beta minus pod lupą'
caption: 'Protony są różowe, neutrony szare. Wybierz jądro i sprawdź na licznikach Z, N, A, jak działają prawa zachowania podczas rozpadu α (rad-226, uran-238) i β⁻ (węgiel-14, jod-131). Model pokazuje rozpady α, β⁻ i emisję γ; wychwyt elektronu K i rozpad β⁺ opisuje tabela pod sceną. Duże jądra narysowano mniejszymi kulkami.'
height: 440
params: { widok: rozpad, jadro: Ra-226, wykonane: 0 }
controls:
  - id: jadro
    label: Jądro
    type: choice
    value: Ra-226
    options:
      - { value: Ra-226, label: rad-226 (α) }
      - { value: U-238, label: uran-238 (szereg) }
      - { value: C-14, label: węgiel-14 (β⁻) }
      - { value: I-131, label: jod-131 (β⁻ + γ) }
steps:
  - title: 'Rozpad α radu-226'
    text: 'Jądro $^{226}_{88}\text{Ra}$ wyrzuca cząstkę $\alpha$ ($^4_2\text{He}$): ubywają $2$ protony i $2$ neutrony. Powstaje radon $^{222}_{86}\text{Rn}$.'
    state: { jadro: Ra-226, wykonane: 1 }
    focus: zapis
  - title: 'Rozpad β⁻ węgla-14'
    text: 'W jądrze $^{14}_{6}\text{C}$ jeden neutron zmienia się w proton z emisją elektronu $^0_{-1}\text{e}$. Liczba masowa $A = 14$ nie zmienia się, a $Z$ rośnie o $1$: powstaje stabilny azot $^{14}_{7}\text{N}$.'
    state: { jadro: C-14, wykonane: 1 }
    focus: czastka
  - title: 'Rozpad β⁻ z emisją γ w jodzie-131'
    text: 'Po rozpadzie $\beta^-$ jądro pochodne $^{131}_{54}\text{Xe}^*$ jest w stanie wzbudzonym (gwiazdka). Pozbywa się nadmiaru energii, wysyłając foton promieniowania $\gamma$ – liczby $A$ i $Z$ się nie zmieniają.'
    state: { jadro: I-131, wykonane: 2 }
    focus: zapis
  - title: 'Twoja kolej: szereg uranowy'
    text: 'Klikaj kolejne przemiany uranu $^{238}_{92}\text{U}$ i zapisuj, które to $\alpha$, a które $\beta^-$. Ile rozpadów każdego rodzaju prowadzi do trwałego ołowiu $^{206}_{82}\text{Pb}$? Sprawdź wynik w przykładzie 2.'
    state: { jadro: U-238, wykonane: 0 }
parts:
  - id: proton
    name: Protony
    text: 'Ich liczba $Z$ decyduje o tym, z jakim pierwiastkiem mamy do czynienia.'
  - id: neutron
    name: Neutrony
    text: 'W rozpadzie $\alpha$ ubywają $2$ neutrony, a w rozpadzie $\beta^-$ jeden neutron zamienia się w proton.'
  - id: liczniki
    name: Liczniki Z, N, A
    text: 'Bieżący skład jądra: $Z$ – protony, $N$ – neutrony, $A = Z + N$ – nukleony.'
  - id: zapis
    name: Równanie przemiany
    text: 'Sprawdź sumę górnych ($A$) i dolnych ($Z$) indeksów po obu stronach strzałki.'
  - id: czastka
    name: Emitowana cząstka
    text: 'Cząstka $\alpha$ ($^4_2\text{He}$), elektron $\beta^-$ ($^0_{-1}\text{e}$) lub kwant $\gamma$ ($^0_0\gamma$).'
  - id: przemiany
    name: Przyciski przemian
    text: 'Pozwalają wywołać właściwą dla danego nuklidu przemianę promieniotwórczą.'
```

### Najważniejsze rodzaje przemian i cząstek jądrowych

| Typ przemiany | Schemat ogólny | Zmiana $A$ i $Z$ | Przesunięcie w układzie okresowym | Przykład |
|---|---|---|---|---|
| **Rozpad $\alpha$** | $^{A}_{Z}\text{E} \to {}^{A-4}_{Z-2}\text{Y} + {}^{4}_{2}\text{He}$ | $\Delta A = -4$, $\Delta Z = -2$ | $2$ miejsca w lewo | $^{238}_{92}\text{U} \to {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}$ |
| **Rozpad $\beta^-$** | $^{A}_{Z}\text{E} \to {}^{A}_{Z+1}\text{Y} + {}^{0}_{-1}\text{e}$ | $\Delta A = 0$, $\Delta Z = +1$ | $1$ miejsce w prawo | $^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + {}^{0}_{-1}\text{e}$ |
| **Wychwyt elektronu $K$** | $^{A}_{Z}\text{E} + {}^{0}_{-1}\text{e} \to {}^{A}_{Z-1}\text{Y}$ | $\Delta A = 0$, $\Delta Z = -1$ | $1$ miejsce w lewo | $^{40}_{19}\text{K} + {}^{0}_{-1}\text{e} \to {}^{40}_{18}\text{Ar}$ |
| **Rozpad $\beta^+$** (uzup.) | $^{A}_{Z}\text{E} \to {}^{A}_{Z-1}\text{Y} + {}^{0}_{+1}\text{e}$ | $\Delta A = 0$, $\Delta Z = -1$ | $1$ miejsce w lewo | $^{11}_{6}\text{C} \to {}^{11}_{5}\text{B} + {}^{0}_{+1}\text{e}$ |
| **Emisja $\gamma$** | $^{A}_{Z}\text{E}^* \to {}^{A}_{Z}\text{E} + {}^{0}_{0}\gamma$ | $\Delta A = 0$, $\Delta Z = 0$ | brak zmiany pierwiastka | $^{137}_{56}\text{Ba}^* \to {}^{137}_{56}\text{Ba} + {}^{0}_{0}\gamma$ |

W **wychwycie elektronu $K$** (wychwycie elektronowym) jądro ubogie w neutrony przechwytuje elektron z najbliższej powłoki $K$, w wyniku czego jeden proton zmienia się w neutron ($^1_1\text{p} + {}^0_{-1}\text{e} \to {}^1_0\text{n}$). Zwróć uwagę na różnicę zapisu: w rozpadzie $\beta^-$ elektron stoi **po prawej** stronie strzałki (jest emitowany), a w wychwycie $K$ stoi **po lewej** (jest pochłaniany)!

W **sztucznych reakcjach jądrowych** stabilne jądro bombarduje się cząstkami przyspieszonymi (np. cząstkami $\alpha$ $^4_2\text{He}$, protonami $^1_1\text{p}$, deuteronami $^2_1\text{H}$ lub neutronami $^1_0\text{n}$). Historyczne klasyki maturalne:
- pierwsza sztuczna reakcja jądrowa (Rutherford, 1919):
  $$
  {}^{14}_{7}\text{N} + {}^{4}_{2}\text{He} \longrightarrow {}^{17}_{8}\text{O} + {}^{1}_{1}\text{p}
  $$
- odkrycie neutronu (Chadwick, 1932):
  $$
  {}^{9}_{4}\text{Be} + {}^{4}_{2}\text{He} \longrightarrow {}^{12}_{6}\text{C} + {}^{1}_{0}\text{n}
  $$

```steps
title: 'Jak w 30 sekund zbilansować każdą reakcję jądrową?'
steps:
  - title: 'Krok 1 – Zapisz znane nuklidy z pełnymi indeksami A i Z'
    text: 'Pamiętaj o małych cząstkach: $\alpha = {}^{4}_{2}\text{He}$, $\beta^- = {}^{0}_{-1}\text{e}$, proton $= {}^{1}_{1}\text{p}$, neutron $= {}^{1}_{0}\text{n}$.'
  - title: 'Krok 2 – Wyrównaj górny wiersz (bilans liczby masowej A)'
    text: 'Suma liczb masowych po lewej musi być równa sumie po prawej (jeśli przed cząstką stoi współczynnik, np. $2\,{}^{1}_{0}\text{n}$, pomnóż jej $A$ przez ten współczynnik!).'
  - title: 'Krok 3 – Wyrównaj dolny wiersz (bilans ładunku Z)'
    text: 'Suma liczb atomowych po lewej musi równać się sumie po prawej – z uwzględnieniem znaku minus przy elektronie ${}^{0}_{-1}\text{e}$!'
  - title: 'Krok 4 – Zidentyfikuj symbol pierwiastka wyłącznie po liczbie Z'
    text: 'O nazwie i symbolu pierwiastka decyduje zawsze dolny indeks $Z$ odczytany z układu okresowego.'
done: 'Bilans A i Z gotowy!'
```

---

## Szeregi promieniotwórcze i okres półtrwania (T½)

### Liczba przemian α i β⁻ w szeregu promieniotwórczym

Gdy ciężkie jądro przechodzi w lżejsze w wyniku ciągu $x$ rozpadów $\alpha$ i $y$ rozpadów $\beta^-$:

$$
{}^{A_1}_{Z_1}\text{X} \longrightarrow {}^{A_2}_{Z_2}\text{Y} + x\,{}^{4}_{2}\text{He} + y\,{}^{0}_{-1}\text{e}
$$

ponieważ rozpad $\beta^-$ **nie zmienia liczby masowej $A$**, liczbę rozpadów $\alpha$ obliczamy zawsze jako pierwszą:

$$
x = \frac{A_1 - A_2}{4}, \qquad \text{a następnie z bilansu } Z:\quad Z_1 = Z_2 + 2x - y \implies y = 2x - (Z_1 - Z_2)
$$

### Okres półtrwania (T½)

**Okres półtrwania ($T_{1/2}$)** to czas, po którym dokładnie **połowa** jąder (a więc i połowa masy) danego izotopu promieniotwórczego ulega rozpadowi. Po upływie czasu $t$ odpowiadającego $n = \frac{t}{T_{1/2}}$ okresom półtrwania masa **pozostałego** izotopu wynosi:

$$
m(t) = m_0 \cdot \left(\frac{1}{2}\right)^n = \frac{m_0}{2^n}, \qquad \text{gdzie } n = \frac{t}{T_{1/2}}
$$

```callout
kind: uwaga
title: 'Pułapka maturalna: masa pozostała a masa rozłożona!'
text: |
  Wzór $m(t) = m_0 \cdot \left(\frac{1}{2}\right)^n$ daje zawsze masę izotopu, która **pozostała** nierozłożona! Jeśli zadanie pyta, ile substancji **uległo rozpadowi** (lub podaje procent, który się rozpadł), musisz odjąć od całości: $\Delta m = m_0 - m(t)$.
  Przykład: jeśli rozpadło się $87{,}5\%$ próbki, to **pozostało** $100\% - 87{,}5\% = 12{,}5\% = \frac{1}{8} = \left(\frac{1}{2}\right)^3$, czyli upłynęły $3$ okresy półtrwania.
```

---

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 2 – Szereg uranowo-radowy oraz sztuczna reakcja jądrowa'
intro: 'Wyznacz liczbę rozpadów $\alpha$ i $\beta^-$ prowadzących od uranu $^{238}_{92}\text{U}$ do trwałego ołowiu $^{206}_{82}\text{Pb}$, a następnie uzupełnij równanie sztucznej syntezy jądrowej.'
parts:
  - label: 'a) Szereg ²³⁸U → ²⁰⁶Pb'
    task: '{}^{238}_{92}\text{U} \longrightarrow {}^{206}_{82}\text{Pb} + x\,{}^{4}_{2}\text{He} + y\,{}^{0}_{-1}\text{e}'
    idea: 'Najpierw oblicz $x$ z bilansu liczby masowej $A$, potem $y$ z bilansu liczby atomowej $Z$.'
    steps:
      - eq: '238 = 206 + 4x + 0 \cdot y \implies 4x = 32 \implies x = 8'
        op: 'Bilansujemy liczbę masową $A$'
      - eq: '92 = 82 + 2 \cdot 8 + (-1) \cdot y \implies 92 = 98 - y \implies y = 6'
        op: 'Podstawiamy $x = 8$ do bilansu liczby atomowej $Z$'
        why: 'Osiem rozpadów $\alpha$ zmniejszyłoby $Z$ aż o $16$ (do $76$), więc sześć rozpadów $\beta^-$ podnosi $Z$ z $76$ do $82$ (ołów).'
    final: 'x = 8\ \text{rozpadów }\alpha,\qquad y = 6\ \text{rozpadów }\beta^-'
  - label: 'b) Uzupełnienie sztucznej reakcji jądrowej'
    task: '{}^{239}_{94}\text{Pu} + {}^{4}_{2}\text{He} \longrightarrow {}^{A}_{Z}\text{X} + {}^{1}_{0}\text{n}'
    idea: 'Zbilansuj sumy indeksów górnych i dolnych po obu stronach równania i odczytaj symbol dla otrzymanego $Z$.'
    steps:
      - eq: 'A = 239 + 4 - 1 = 242'
        op: 'Obliczamy liczbę masową $A$ nieznanego nuklidu'
      - eq: 'Z = 94 + 2 - 0 = 96 \implies \text{kiur (Cm)}'
        op: 'Obliczamy liczbę atomową $Z$ i odczytujemy pierwiastek z tablicy'
    final: '{}^{239}_{94}\text{Pu} + {}^{4}_{2}\text{He} \longrightarrow {}^{242}_{96}\text{Cm} + {}^{1}_{0}\text{n}'
```

```derivation
title: 'Przykład 3 – Obliczenia z okresem półtrwania jodu-131'
intro: 'Okres półtrwania promieniotwórczego izotopu $^{131}\text{I}$ (stosowanego w medycynie nuklearnej) wynosi $T_{1/2} = 8\ \text{dni}$. Z początkowej próbki o masie $m_0 = 40\ \text{g}$ oblicz masę $^{131}\text{I}$, która pozostanie po $32\ \text{dniach}$, oraz masę izotopu, która uległa rozpadowi.'
steps:
  - label: 'Liczba okresów półtrwania'
    eq: 'n = \frac{t}{T_{1/2}} = \frac{32\ \text{dni}}{8\ \text{dni}} = 4'
    op: 'Dzielimy całkowity czas przez okres półtrwania'
  - label: 'Masa pozostałego izotopu'
    eq: 'm(t) = m_0 \cdot \left(\frac{1}{2}\right)^n = 40\ \text{g} \cdot \left(\frac{1}{2}\right)^4 = \frac{40\ \text{g}}{16} = 2{,}5\ \text{g}'
    op: 'Podstawiamy $m_0$ i $n = 4$ do wzoru na rozpad promieniotwórczy'
    why: 'Cztery kolejne połowienia: $40\ \text{g} \to 20\ \text{g} \to 10\ \text{g} \to 5\ \text{g} \to 2{,}5\ \text{g}$.'
  - label: 'Masa izotopu, która uległa rozpadowi'
    eq: '\Delta m = m_0 - m(t) = 40\ \text{g} - 2{,}5\ \text{g} = 37{,}5\ \text{g}'
    op: 'Odejmujemy masę pozostałą od masy początkowej'
final: 'm_{\text{poz}} = 2{,}5\ \text{g},\qquad \Delta m = 37{,}5\ \text{g}'
```

---

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Średnia masa atomowa magnezu'
prompt: 'Naturalny magnez zawiera $79{,}0\%$ izotopu $^{24}\text{Mg}$, $10{,}0\%$ izotopu $^{25}\text{Mg}$ oraz $11{,}0\%$ izotopu $^{26}\text{Mg}$. Oblicz średnią masę atomową magnezu (przyjmij masy izotopów równe ich liczbom masowym).'
hint: 'Podstaw trzy składniki do wzoru na średnią ważoną i podziel przez $100\%$.'
idea: 'Każdy udział procentowy pomnóż przez odpowiednią liczbę masową i zsumuj iloczyny.'
steps:
  - eq: 'm_{\text{at}}(\text{Mg}) = \frac{79{,}0 \cdot 24 + 10{,}0 \cdot 25 + 11{,}0 \cdot 26}{100}\ \text{u}'
    op: 'Podstawiamy dane do wzoru na średnią ważoną'
  - eq: 'm_{\text{at}}(\text{Mg}) = \frac{1896 + 250 + 286}{100}\ \text{u} = \frac{2432}{100}\ \text{u} = 24{,}32\ \text{u}'
    op: 'Sumujemy licznik i dzielimy przez $100$'
final: 'm_{\text{at}}(\text{Mg}) = 24{,}32\ \text{u}'
```

```reveal
title: 'Ćwiczenie 2 – Trzy równania przemian jądrowych'
prompt: 'Zapisz pełne, zbilansowane równania przemian: a) rozpad $\alpha$ radonu $^{222}_{86}\text{Rn}$, b) wychwyt elektronu $K$ przez beryl $^{7}_{4}\text{Be}$, c) bombardowanie glinu cząstkami $\alpha$: $^{27}_{13}\text{Al} + {}^{4}_{2}\text{He} \to {}^{30}_{15}\text{P} + \text{?}$.'
hint: 'W wychwycie $K$ elektron ${}^{0}_{-1}\text{e}$ zapisujemy po lewej stronie strzałki.'
parts:
  - label: 'a) Rozpad α radonu-222'
    task: '{}^{222}_{86}\text{Rn} \longrightarrow {}^{A}_{Z}\text{Y} + {}^{4}_{2}\text{He}'
    steps:
      - eq: 'A = 222 - 4 = 218,\quad Z = 86 - 2 = 84\ (\text{Po})'
        op: 'Odejmujemy $4$ od $A$ i $2$ od $Z$'
    final: '{}^{222}_{86}\text{Rn} \longrightarrow {}^{218}_{84}\text{Po} + {}^{4}_{2}\text{He}'
  - label: 'b) Wychwyt elektronu K przez beryl-7'
    task: '{}^{7}_{4}\text{Be} + {}^{0}_{-1}\text{e} \longrightarrow {}^{A}_{Z}\text{Y}'
    steps:
      - eq: 'A = 7 + 0 = 7,\quad Z = 4 + (-1) = 3\ (\text{Li})'
        op: 'Sumujemy indeksy po lewej stronie'
    final: '{}^{7}_{4}\text{Be} + {}^{0}_{-1}\text{e} \longrightarrow {}^{7}_{3}\text{Li}'
  - label: 'c) Bombardowanie glinu-27 cząstką α'
    task: '{}^{27}_{13}\text{Al} + {}^{4}_{2}\text{He} \longrightarrow {}^{30}_{15}\text{P} + {}^{A}_{Z}\text{x}'
    steps:
      - eq: 'A = 27 + 4 - 30 = 1,\quad Z = 13 + 2 - 15 = 0 \implies {}^{1}_{0}\text{n}'
        op: 'Wyznaczamy brakującą cząstkę z bilansu $A$ i $Z$'
    final: '{}^{27}_{13}\text{Al} + {}^{4}_{2}\text{He} \longrightarrow {}^{30}_{15}\text{P} + {}^{1}_{0}\text{n}'
```

```reveal
title: 'Ćwiczenie 3 – Wyznaczanie okresu półtrwania z procentu rozpadu'
prompt: 'Po czasie $t = 45\ \text{min}$ rozpadowi uległo $87{,}5\%$ początkowej masy pewnego izotopu promieniotwórczego. Oblicz jego okres półtrwania $T_{1/2}$.'
hint: 'Uwaga na pułapkę: najpierw policz, jaki procent próbki **pozostał** nierozłożony!'
idea: 'Zamień pozostały procent na ułamek o postaci $\left(\frac{1}{2}\right)^n$, wyznacz $n$, a następnie podziel czas $t$ przez $n$.'
steps:
  - eq: 'p_{\text{poz}} = 100\% - 87{,}5\% = 12{,}5\% = \frac{12{,}5}{100} = \frac{1}{8}'
    op: 'Obliczamy ułamek masy, który pozostał po $45\ \text{min}$'
  - eq: '\frac{1}{8} = \left(\frac{1}{2}\right)^3 \implies n = 3'
    op: 'Odczytujemy liczbę okresów półtrwania'
  - eq: 'T_{1/2} = \frac{t}{n} = \frac{45\ \text{min}}{3} = 15\ \text{min}'
    op: 'Dzielimy czas całkowity przez liczbę okresów półtrwania'
final: 'T_{1/2} = 15\ \text{min}'
```

---

## Utrwal typy przemian i słowniczek jądrowy

```match
title: 'Dopasuj typ przemiany jądrowej do zmiany A i Z'
pairs:
  - left: 'Rozpad $\alpha$ (emisja $^{4}_{2}\text{He}$)'
    right: '$\Delta A = -4$, $\Delta Z = -2$ (2 miejsca w lewo)'
  - left: 'Rozpad $\beta^-$ (emisja $^{0}_{-1}\text{e}$)'
    right: '$\Delta A = 0$, $\Delta Z = +1$ (1 miejsce w prawo)'
  - left: 'Wychwyt elektronu $K$'
    right: '$\Delta A = 0$, $\Delta Z = -1$ (elektron po lewej stronie równania)'
  - left: 'Emisja kwantu $\gamma$'
    right: '$\Delta A = 0$, $\Delta Z = 0$ (przejście ze stanu wzbudzonego jądra)'
  - left: 'Izotopy'
    right: 'Jednakowe $Z$, różne $N$ i różne $A$'
  - left: 'Izobary'
    right: 'Jednakowe $A$, różne $Z$'
```

```flashcards
title: 'Fiszki – kluczowe pojęcia działu jądrowego'
cards:
  - front: 'Nuklid'
    back: 'Zbiór atomów o ściśle określonej liczbie protonów ($Z$) i liczbie masowej ($A$), zapisywany jako $^{A}_{Z}\text{E}$.'
  - front: 'Stała Avogadra ($N_A$)'
    back: 'Liczba drobin w $1\ \text{molu}$ materii: $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$.'
  - front: 'Jednostka masy atomowej ($1\ \text{u}$)'
    back: '$\frac{1}{12}$ masy atomu nuklidu $^{12}\text{C}$, czyli około $1{,}66 \cdot 10^{-24}\ \text{g}$.'
  - front: 'Wychwyt elektronu $K$'
    back: 'Przemiana jądrowa, w której jądro pochłania elektron z powłoki $K$: $^{A}_{Z}\text{E} + {}^{0}_{-1}\text{e} \to {}^{A}_{Z-1}\text{Y}$.'
  - front: 'Okres półtrwania ($T_{1/2}$)'
    back: 'Czas, po którym połowa początkowej liczby jąder (lub masy) izotopu promieniotwórczego ulega rozpadowi.'
```

---

## Sprawdź się

```quiz
title: 'Sprawdź się – izotopy, masa atomowa i przemiany jądrowe'
questions:
  - question: 'Pierwiastek $X$ składa się z dwóch izotopów o liczbach masowych $10$ i $11$. Średnia masa atomowa $X$ wynosi $10{,}8\ \text{u}$. Jaki jest skład procentowy izotopu $^{11}X$?'
    options:
      - text: '$20\%$'
        feedback: '$20\%$ to udział lżejszego izotopu $^{10}X$. Ponieważ średnia $10{,}8$ leży bliżej $11$, dominować musi $^{11}X$.'
      - text: '$80\%$'
        correct: true
      - text: '$50\%$'
        feedback: 'Przy równym udziale $50\%$ / $50\%$ średnia wynosiłaby dokładnie $10{,}5\ \text{u}$.'
      - text: '$75\%$'
        feedback: 'Dla $75\%$ izotopu $^{11}X$ średnia wynosiłaby $0{,}25 \cdot 10 + 0{,}75 \cdot 11 = 10{,}75\ \text{u}$.'
    explanation: 'Z równania $\frac{10(100 - x) + 11x}{100} = 10{,}8$ dostajemy $1000 + x = 1080$, czyli $x = 80\%$ izotopu $^{11}X$ (to bor naturalny).'
  - question: 'Jaką drobiną jest produkt $Y$ powstający z jądra $^{210}_{84}\text{Po}$ po jednym rozpadzie $\alpha$ i jednym rozpadzie $\beta^-$?'
    options:
      - text: '$^{206}_{83}\text{Bi}$'
        correct: true
      - text: '$^{206}_{82}\text{Pb}$'
        feedback: 'Ołów $^{206}_{82}\text{Pb}$ powstaje po samym rozpadzie $\alpha$; dodanie rozpadu $\beta^-$ zwiększa jeszcze $Z$ o $1$.'
      - text: '$^{206}_{81}\text{Tl}$'
        feedback: 'Rozpad $\beta^-$ zwiększa liczbę atomową $Z$ o $1$, a nie zmniejsza.'
      - text: '$^{205}_{83}\text{Bi}$'
        feedback: 'Rozpad $\alpha$ zmniejsza $A$ o $4$, a rozpad $\beta^-$ nie zmienia $A$: $210 - 4 = 206$.'
    explanation: 'Rozpad $\alpha$: $A = 210 - 4 = 206$, $Z = 84 - 2 = 82$. Następnie rozpad $\beta^-$: $A = 206$, $Z = 82 + 1 = 83$ (bizmut $\text{Bi}$).'
  - question: 'Które równanie poprawnie przedstawia wychwyt elektronu $K$?'
    options:
      - text: '$^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + {}^{0}_{-1}\text{e}$'
        feedback: 'To rozpad $\beta^-$ (emisja elektronu), a nie jego wychwyt.'
      - text: '$^{40}_{19}\text{K} + {}^{0}_{-1}\text{e} \to {}^{40}_{18}\text{Ar}$'
        correct: true
      - text: '$^{40}_{19}\text{K} + {}^{0}_{-1}\text{e} \to {}^{40}_{20}\text{Ca}$'
        feedback: 'Sprawdź bilans ładunku po lewej: $19 + (-1) = 18$, a nie $20$!'
      - text: '$^{226}_{88}\text{Ra} \to {}^{222}_{86}\text{Rn} + {}^{4}_{2}\text{He}$'
        feedback: 'To rozpad $\alpha$.'
    explanation: 'W wychwycie $K$ jądro pochłania elektron z powłoki $K$ (zapis po lewej stronie równania), więc $A$ pozostaje bez zmian, a $Z$ maleje o $1$: $19 + (-1) = 18$.'
  - question: 'W sztucznej reakcji jądrowej $^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \to {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + k\,{}^{1}_{0}\text{n}$ liczba uwolnionych neutronów $k$ wynosi:'
    options:
      - text: '$1$'
        feedback: 'Policz sumę $A$ po lewej ($236$) i po prawej bez neutronów ($141 + 92 = 233$). Różnica jest większa niż $1$.'
      - text: '$2$'
        feedback: 'Dla $k = 2$ suma $A$ po prawej wynosiłaby $235 \ne 236$.'
      - text: '$3$'
        correct: true
      - text: '$4$'
        feedback: 'Dla $k = 4$ suma $A$ po prawej wynosiłaby $237 \ne 236$.'
    explanation: 'Z bilansu liczby masowej: $235 + 1 = 141 + 92 + k \cdot 1 \implies 236 = 233 + k \implies k = 3$ (to klasyczna reakcja rozszczepienia uranu-235).'
  - question: 'Próbka izotopu promieniotwórczego o okresie półtrwania $T_{1/2} = 10\ \text{h}$ miała początkowo masę $64\ \text{g}$. Po jakim czasie w próbce pozostaną $4\ \text{g}$ tego izotopu?'
    options:
      - text: 'Po $20\ \text{h}$'
        feedback: 'Po $20\ \text{h}$ ($2$ okresy) zostanie $\frac{64}{4} = 16\ \text{g}$.'
      - text: 'Po $30\ \text{h}$'
        feedback: 'Po $30\ \text{h}$ ($3$ okresy) zostanie $\frac{64}{8} = 8\ \text{g}$.'
      - text: 'Po $40\ \text{h}$'
        correct: true
      - text: 'Po $160\ \text{h}$'
        feedback: 'Masa nie maleje liniowo (16 razy nie oznacza 16 okresów, lecz $2^4 = 16$, czyli $4$ okresy).'
    explanation: 'Stosunek $\frac{m(t)}{m_0} = \frac{4}{64} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$, więc upłynęły $n = 4$ okresy półtrwania: $t = 4 \cdot 10\ \text{h} = 40\ \text{h}$.'
```

---

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Nuklid** ($^{A}_{Z}\text{E}$) ma ściśle określone $Z$ i $A$; **izotopy** mają to samo $Z$ (i niemal identyczne właściwości chemiczne), ale różne $N$ i $A$; $1\ \text{mol}$ to $N_A = 6{,}02 \cdot 10^{23}$ drobin.
  - **Średnią masę atomową** obliczamy jako średnią ważoną mas izotopów; dla mieszaniny dwuizotopowej stosujemy oznaczenia $x$ oraz $100 - x$.
  - W każdej reakcji jądrowej zachowana jest **suma liczb masowych $A$** i **suma ładunków $Z$**: rozpad $\alpha$ obniża $A$ o $4$ i $Z$ o $2$, rozpad $\beta^-$ podnosi $Z$ o $1$, a wychwyt $K$ obniża $Z$ o $1$ bez zmiany $A$.
  - W obliczeniach z **okresem półtrwania $T_{1/2}$** wzór $m(t) = m_0 \cdot \left(\frac{1}{2}\right)^{t/T_{1/2}}$ daje masę **pozostałą**, a masa rozłożona to zawsze $\Delta m = m_0 - m(t)$.
```
