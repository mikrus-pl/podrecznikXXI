---
title: "Rozpuszczalność, stężenie procentowe i molowe, przeliczanie Cp ↔ Cm i roztwory hydratów"
requirements: ["V.2", "V.3"]
minutes: 50
status: recenzja
goals:
  - wykonasz obliczenia z wykorzystaniem krzywych rozpuszczalności (wytrącanie osadu przy ochładzaniu i po odparowaniu wody),
  - przeliczysz stężenie procentowe na molowe i odwrotnie ($C_p \leftrightarrow C_m$) z pełną kontrolą jednostek gęstości,
  - wykonasz obliczenia dotyczące rozcieńczania, zatężania, mieszania roztworów i sporządzania roztworów z hydratów oraz zaprojektujesz przygotowanie roztworu w kolbie miarowej.
keywords: [rozpuszczalność, krzywa rozpuszczalności, roztwór nasycony, stężenie procentowe, stężenie molowe, gęstość roztworu, hydrat, kolba miarowa, reguła krzyża]
---

## Dlaczego na butelce z kwasem w laboratorium są napisane jednocześnie „98%” i „1,84 g/cm³”?

W przepisie kuchennym wystarczy stężenie procentowe – waga kuchenna mierzy gramy. Ale gdy w laboratorium analitycznym przeprowadzasz reakcję chemiczną w roztworze, nie odważasz roztworów na wadze, tylko **odmierzasz ich objętość** pipetą lub biuretą i od razu chcesz wiedzieć, ile **moli** substancji właśnie wlano do kolby. Stężenie procentowe ($C_p$) mówi o gramach na $100\ \text{g}$ roztworu, a stężenie molowe ($C_m$) o molach w $1\ \text{dm}^3$ roztworu. Kluczem, który łączy te dwa światy, jest **gęstość roztworu**.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli chcesz odświeżyć podstawy stężenia procentowego, krzywe rozpuszczalności lub ważenie odczynników w pracowni, skorzystaj z kart poniżej.
tabs:
  - label: Stężenie procentowe
    text: 'Stężenie procentowe $C_p = \frac{m_s}{m_r} \cdot 100\%$ określa, ile gramów substancji rozpuszczonej znajduje się w $100\ \text{g}$ roztworu.'
    link: /lekcja/pp2025-sp-7-chemia/stezenie-procentowe-podstawy
    linkLabel: Wróć do stężenia procentowego (klasa VII)
  - label: Krzywe rozpuszczalności
    text: 'Krzywa rozpuszczalności pokazuje maksymalną masę substancji rozpuszczalnej w $100\ \text{g}$ wody w danej temperaturze.'
    link: /lekcja/pp2025-sp-7-chemia/rozpuszczalnosc-i-wykresy
    linkLabel: Wróć do krzywych rozpuszczalności (klasa VII)
  - label: Stężenie a rozpuszczalność
    text: 'Dla roztworu nasyconego $C_p = \frac{R}{100 + R} \cdot 100\%$, ponieważ masa roztworu to $100\ \text{g}$ wody plus $R\ \text{g}$ soli.'
    link: /lekcja/pp2025-sp-7-chemia/stezenie-a-rozpuszczalnosc
    linkLabel: Wróć do przeliczania $R \leftrightarrow C_p$ (klasa VII)
  - label: Sporządzanie roztworu
    text: 'Odważenie substancji na wytarowanym szkiełku zegarkowym i rozpuszczenie jej w zlewce to podstawa sporządzania roztworu o zadanym $C_p$.'
    link: /lekcja/pp2025-sp-7-chemia/laboratorium-sporzadzanie-roztworu
    linkLabel: Wróć do pracowni roztworów (klasa VII)
```

## Rozpuszczalność (R) i obliczenia z krzywych rozpuszczalności

**Rozpuszczalność** $R$ substancji w danej temperaturze to maksymalna liczba gramów tej substancji, jaką można rozpuścić w **$100\ \text{g}$ rozpuszczalnika** (najczęściej wody), aby otrzymać **roztwór nasycony**. Zwróć uwagę na zasadniczą różnicę między definicjami:
- w **rozpuszczalności $R$** mianownikiem jest $100\ \text{g}$ **wody** (masa roztworu wynosi więc $100\ \text{g} + R$),
- w **stężeniu procentowym $C_p$** mianownikiem jest $100\ \text{g}$ **roztworu** ($m_r = m_s + m_{\text{H}_2\text{O}}$).

Dlatego dla każdego roztworu nasyconego zachodzą ścisłe zależności:

$$
C_p = \frac{R}{100 + R} \cdot 100\% \qquad \Longleftrightarrow \qquad R = \frac{C_p \cdot 100}{100\% - C_p}
$$

Dla większości soli stałych (np. $\text{KNO}_3$, $\text{CuSO}_4$, $\text{NH}_4\text{Cl}$) rozpuszczalność **rośnie** wraz z temperaturą (proces rozpuszczania jest endotermiczny), natomiast dla gazów (np. $\text{CO}_2$, $\text{O}_2$, $\text{NH}_3$) rozpuszczalność **maleje** ze wzrostem temperatury i **rośnie** ze wzrostem ciśnienia.

Sprawdź na krzywych rozpuszczalności, jak temperatura decyduje o tym, ile soli zostaje w roztworze, a ile wypada w postaci kryształów:

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Krzywa rozpuszczalności: roztwór nasycony i krystalizacja przy chłodzeniu'
caption: 'Zlewka z wodą, powiększenie roztworu i krzywe rozpuszczalności z danych tablicowych. Punkt na wykresie to masa substancji przeliczona na 100 g wody: pod krzywą roztwór jest nienasycony, na krzywej – nasycony, nad krzywą – nasycony z osadem na dnie.'
height: 500
params: { widok: wykres, woda: 100 }
controls:
  - id: sol
    label: Substancja
    type: choice
    options: [{ value: KNO3, label: 'KNO₃' }, { value: NaCl, label: NaCl }, { value: CuSO4, label: 'CuSO₄' }]
  - { id: temperatura, label: Temperatura, type: slider, min: 0, max: 80, step: 10, value: 20, unit: '°C' }
  - { id: masa, label: Masa substancji, type: slider, min: 0, max: 240, step: 1, value: 32, unit: g }
steps:
  - title: Rozpuszczalność a stężenie procentowe
    text: 'W $100\ \text{g}$ wody w $20\,^\circ\text{C}$ rozpuszcza się $32\ \text{g}$ $\text{KNO}_3$ – punkt leży na krzywej, roztwór jest nasycony. Rozpuszczalność odnosi się do $100\ \text{g}$ **wody**, a stężenie procentowe do $132\ \text{g}$ **roztworu**: $C_p = \frac{32}{132} \cdot 100\% = 24{,}2\%$.'
    state: { sol: KNO3, temperatura: 20, masa: 32, woda: 100 }
  - title: Nad krzywą – osad
    text: 'Po wsypaniu $50\ \text{g}$ soli w tej samej temperaturze punkt jest nad krzywą. W roztworze zostaje $32\ \text{g}$, a $18\ \text{g}$ leży na dnie. Roztwór nad osadem jest nasycony, więc jego stężenie się nie zmienia.'
    state: { sol: KNO3, temperatura: 20, masa: 50, woda: 100 }
  - title: Gorący roztwór nasycony
    text: 'Przykład 1 poniżej: $420\ \text{g}$ roztworu nasyconego w $60\,^\circ\text{C}$ to $200\ \text{g}$ wody i $220\ \text{g}$ $\text{KNO}_3$. Na $100\ \text{g}$ wody przypada $\frac{220}{200} \cdot 100\ \text{g} = 110\ \text{g}$ soli – dokładnie tyle, ile wynosi $R_{60}$, więc punkt leży na krzywej.'
    state: { sol: KNO3, temperatura: 60, masa: 220, woda: 200 }
  - title: Chłodzenie – masa wody się nie zmienia
    text: 'Oziębiamy do $20\,^\circ\text{C}$. Wody wciąż jest $200\ \text{g}$, a rozpuści się w niej tylko $2 \cdot 32 = 64\ \text{g}$ soli. Reszta, $220 - 64 = 156\ \text{g}$, krystalizuje. Punkt przesuwa się poziomo w lewo: soli na $100\ \text{g}$ wody jest tyle samo, obniża się tylko granica rozpuszczalności.'
    state: { sol: KNO3, temperatura: 20, masa: 220, woda: 200, zT: 60 }
  - title: Chlorek sodu – prawie płaska krzywa
    text: 'Nasycony roztwór $\text{NaCl}$ z $200\ \text{g}$ wody w $60\,^\circ\text{C}$ ($74{,}6\ \text{g}$ soli) po oziębieniu do $20\,^\circ\text{C}$ wydzieli tylko ok. $2{,}6\ \text{g}$ kryształów. Dlatego sól kuchenną krystalizuje się przez odparowanie wody, a nie przez chłodzenie.'
    state: { sol: NaCl, temperatura: 20, masa: 74.6, woda: 200, zT: 60 }
  - title: Twoja kolej
    text: 'Masz $100\ \text{g}$ wody w $80\,^\circ\text{C}$. Ustaw suwakiem masę $\text{KNO}_3$ tak, żeby roztwór był nasycony, i przewidź, ile soli wykrystalizuje po oziębieniu do $40\,^\circ\text{C}$. Potem przesuń temperaturę i sprawdź.'
    state: { sol: KNO3, temperatura: 80, masa: 100, woda: 100 }
parts:
  - id: zlewka
    name: Zlewka z wodą
    text: 'Masa wody jest stała, dopóki jej nie odparujesz. Wartość $R$ bez podanej temperatury nie ma sensu.'
  - id: osad
    name: Kryształy na dnie
    text: 'Substancja ponad limit rozpuszczalności w danej masie wody i temperaturze.'
  - id: lupa
    name: Powiększenie roztworu
    text: 'W roztworze nasyconym z osadem ustala się równowaga dynamiczna: tyle samo drobin przechodzi do roztworu, ile wraca do kryształów.'
  - id: odczyty
    name: Odczyty
    text: 'Limit rozpuszczalności dla tej masy wody, masa w roztworze, masa osadu i stężenie procentowe roztworu nad osadem.'
  - id: wykres
    name: Krzywe rozpuszczalności
    text: 'Rozpuszczalność $R$ w gramach na $100\ \text{g}$ wody w zależności od temperatury; dla $\text{KNO}_3$ rośnie bardzo szybko, dla $\text{NaCl}$ prawie wcale.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Temperatura i masa substancji przeliczona na $100\ \text{g}$ wody. Pusty punkt i strzałka – temperatura przed oziębieniem.'
```


Najważniejsza zasada w zadaniach z **ochładzaniem roztworu nasyconego**: podczas chłodzenia bez odparowania **masa wody pozostaje stała**. Wszystko zawsze odnosisz właśnie do tej stałej masy wody!

```derivation
title: 'Przykład 1 – krystalizacja soli podczas oziębiania roztworu nasyconego'
intro: 'Rozpuszczalność azotanu(V) potasu ($\text{KNO}_3$) w temperaturze $60\,^\circ\text{C}$ wynosi $R_{60} = 110\ \text{g} / 100\ \text{g}\ \text{H}_2\text{O}$, a w temperaturze $20\,^\circ\text{C}$ wynosi $R_{20} = 32\ \text{g} / 100\ \text{g}\ \text{H}_2\text{O}$. Oziębiono $420\ \text{g}$ roztworu nasyconego $\text{KNO}_3$ z temperatury $60\,^\circ\text{C}$ do $20\,^\circ\text{C}$. Oblicz masę soli, która wykrystalizowała.'
task: 'm_{r,60} = 420\ \text{g},\; R_{60} = 110\ \text{g},\; R_{20} = 32\ \text{g} \;\longrightarrow\; m_{\text{osadu}} = ?'
idea: 'Rozbij masę gorącego roztworu ($420\ \text{g}$) na masę wody i masę soli, oblicz, ile soli rozpuści się w tej samej masie wody w $20\,^\circ\text{C}$, i odejmij obie masy soli.'
steps:
  - eq: 'm_{r,\text{tab}}(60\,^\circ\text{C}) = 100\ \text{g}\ \text{H}_2\text{O} + 110\ \text{g}\ \text{KNO}_3 = 210\ \text{g}\ \text{roztworu}'
    op: 'Porównujemy $420\ \text{g}$ naszego roztworu z tablicową porcją $210\ \text{g}$'
    why: 'Nasz roztwór ma dokładnie $2$ razy większą masę, więc zawiera $2$ razy więcej wody i $2$ razy więcej soli.'
  - eq: 'm_{\text{H}_2\text{O}} = \frac{420\ \text{g}}{210\ \text{g}} \cdot 100\ \text{g} = 200\ \text{g}, \qquad m_{s,60} = \frac{420\ \text{g}}{210\ \text{g}} \cdot 110\ \text{g} = 220\ \text{g}'
    op: 'Obliczamy maksymalną masę $\text{KNO}_3$, która pozostanie rozpuszczona w $200\ \text{g}$ wody w $20\,^\circ\text{C}$'
  - eq: 'm_{s,20} = \frac{200\ \text{g}}{100\ \text{g}} \cdot 32\ \text{g} = 64\ \text{g}'
    op: 'Obliczamy masę wykrystalizowanego osadu jako różnicę mas soli'
  - eq: 'm_{\text{osadu}} = m_{s,60} - m_{s,20} = 220\ \text{g} - 64\ \text{g} = 156\ \text{g}'
final: 'm_{\text{osadu}} = 156\ \text{g}\ \text{KNO}_3'
result: 'Nad $156\ \text{g}$ wykrystalizowanych kryształów $\text{KNO}_3$ pozostaje $264\ \text{g}$ roztworu nasyconego w $20\,^\circ\text{C}$ ($200\ \text{g}$ wody i $64\ \text{g}$ soli).'
```

## Stężenie procentowe (Cₚ), molowe (Cₘ) i przeliczanie Cₚ ↔ Cₘ

```callout
kind: definicja
title: Stężenie molowe (Cₘ)
text: |
  **Stężenie molowe** $C_m$ (często oznaczane po prostu $c$) określa liczbę moli substancji rozpuszczonej przypadającą na $1\ \text{dm}^3$ **roztworu**:

  $C_m = \frac{n_s}{V_r} = \frac{m_s}{M \cdot V_r} \quad \left[\frac{\text{mol}}{\text{dm}^3}\right]$

  Pamiętaj: $V_r$ to objętość całego **roztworu** (wyrażona w $\text{dm}^3$, gdzie $1\ \text{dm}^3 = 1\ \text{L} = 1000\ \text{cm}^3$), a **nie** objętość samego rozpuszczalnika!
```

Jak przejść bezpośrednio między $C_p$ a $C_m$? Zapisz definicję $C_m$ dla $V_r = 1\ \text{dm}^3$ roztworu o gęstości $d$:
- masa $1\ \text{dm}^3$ roztworu wynosi $m_r = d \cdot V_r$,
- masa substancji rozpuszczonej w tej porcji to $m_s = \frac{C_p \cdot m_r}{100\%} = \frac{C_p \cdot d \cdot V_r}{100\%}$,
- dzieląc $m_s$ przez $M \cdot V_r$, skracamy $V_r$ i otrzymujemy wzór przeliczeniowy:

$$
C_m = \frac{C_p \cdot d}{M \cdot 100\%} \qquad \Longleftrightarrow \qquad C_p = \frac{C_m \cdot M}{d} \cdot 100\%
$$

```callout
kind: uwaga
title: 'Najczęstsza pułapka maturalna: jednostki gęstości g/cm³ a g/dm³!'
text: |
  We wzorze $C_m = \frac{C_p \cdot d}{M \cdot 100\%}$ gęstość $d$ **MUSI być wyrażona w $\text{g/dm}^3$**, aby jednostki dały $\frac{\text{g/dm}^3}{\text{g/mol}} = \frac{\text{mol}}{\text{dm}^3}$!

  W zadaniach maturalnych gęstość prawie zawsze podaje się w $\text{g/cm}^3$ (np. $d = 1{,}84\ \text{g/cm}^3$). Pierwszym ruchem przed podstawieniem do wzoru zawsze pomnóż ją przez $1000$:
  $1{,}84\ \text{g/cm}^3 = 1840\ \text{g/dm}^3$.
  Pominięcie tego kroku zaniża wynik aż $1000$-krotnie!
```

## Rozcieńczanie, zatężanie i mieszanie roztworów

W czasie **rozcieńczania** (dodawania czystej wody) oraz **zatężania przez odparowanie wody** nie zmienia się ilość substancji rozpuszczonej ($m_{s,1} = m_{s,2}$ oraz $n_{s,1} = n_{s,2}$):

$$
m_{r,1} \cdot C_{p,1} = m_{r,2} \cdot C_{p,2} \qquad \text{oraz} \qquad C_{m,1} \cdot V_1 = C_{m,2} \cdot V_2
$$

Podczas **mieszania dwóch roztworów** tej samej substancji sumują się masy (lub liczby moli) substancji rozpuszczonej:

$$
m_{r,1} C_{p,1} + m_{r,2} C_{p,2} = (m_{r,1} + m_{r,2}) C_{p,\text{końc}}
$$

$$
C_{m,1} V_1 + C_{m,2} V_2 = C_{m,\text{końc}} (V_1 + V_2) \quad (\text{przy założeniu addytywności objętości})
$$

Z równania bilansu masy wynika też szybka **reguła krzyża** do wyznaczania stosunku masowego mieszanych roztworów:

$$
\frac{m_{r,1}}{m_{r,2}} = \frac{|C_{p,\text{końc}} - C_{p,2}|}{|C_{p,1} - C_{p,\text{końc}}|}
$$

(Dla czystej wody przyjmujesz $C_p = 0\%$, a dla czystej substancji bezwodnej $C_p = 100\%$.)

```derivation
title: 'Przykład 2 – przeliczenie $C_p \to C_m$ i rozcieńczanie stężonego $\text{H}_2\text{SO}_4$'
intro: 'Stężony kwas siarkowy(VI) ma $C_p = 98\%$ i gęstość $d = 1{,}84\ \text{g/cm}^3$ ($M_{\text{H}_2\text{SO}_4} = 98\ \text{g/mol}$). a) Oblicz jego stężenie molowe $C_m$. b) Jaką objętość tego kwasu należy odmierzyć, aby sporządzić $500\ \text{cm}^3$ roztworu o stężeniu $0{,}92\ \text{mol/dm}^3$?'
parts:
  - label: 'a) Obliczenie stężenia molowego stężonego kwasu'
    task: 'C_p = 98\%,\; d = 1{,}84\ \text{g/cm}^3,\; M = 98\ \text{g/mol} \;\longrightarrow\; C_{m,1} = ?'
    idea: 'Zamień gęstość z $\text{g/cm}^3$ na $\text{g/dm}^3$, a potem podstaw do wzoru $C_m = \frac{C_p \cdot d}{M \cdot 100\%}$.'
    steps:
      - eq: 'd = 1{,}84\ \text{g/cm}^3 = 1840\ \text{g/dm}^3'
        op: 'Podstawiamy dane do wzoru z pełnymi jednostkami'
      - eq: 'C_{m,1} = \frac{98\% \cdot 1840\ \text{g/dm}^3}{98\ \text{g/mol} \cdot 100\%} = 18{,}4\ \text{mol/dm}^3'
    final: 'C_{m,1} = 18{,}4\ \text{mol/dm}^3'
  - label: 'b) Objętość stężonego kwasu do rozcieńczenia'
    task: 'C_{m,1} = 18{,}4\ \text{mol/dm}^3,\; C_{m,2} = 0{,}92\ \text{mol/dm}^3,\; V_2 = 0{,}500\ \text{dm}^3 \;\longrightarrow\; V_1 = ?'
    idea: 'Skorzystaj z zachowania liczby moli kwasu podczas rozcieńczania: $C_{m,1} V_1 = C_{m,2} V_2$.'
    steps:
      - eq: 'C_{m,1} \cdot V_1 = C_{m,2} \cdot V_2 \implies V_1 = \frac{C_{m,2} \cdot V_2}{C_{m,1}}'
        op: 'Podstawiamy dane liczbowe'
      - eq: 'V_1 = \frac{0{,}92\ \text{mol/dm}^3 \cdot 0{,}500\ \text{dm}^3}{18{,}4\ \text{mol/dm}^3} = 0{,}025\ \text{dm}^3 = 25{,}0\ \text{cm}^3'
    final: 'V_1 = 25{,}0\ \text{cm}^3'
result: 'Zasada BHP: odmierzony stężony $\text{H}_2\text{SO}_4$ wlewaj zawsze powoli **do wody** (nigdy odwrotnie!), ponieważ rozcieńczanie jest silnie egzotermiczne, a cięższy kwas opadając w dół oddaje ciepło całej objętości wody.'
```

## Roztwory przygotowywane z hydratów (np. CuSO₄ · 5H₂O)

Gdy rozpuszczasz w wodzie kryształy hydratu (np. niebieskiego pięciowodnego siarczanu(VI) miedzi(II) $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$), sieć krystaliczna rozpada się: jony $\text{Cu}^{2+}$ i $\text{SO}_4^{2-}$ przechodzą do roztworu, a **woda krystalizacyjna uwalnia się i miesza z wodą stanowiącą rozpuszczalnik**.

```callout
kind: zapamietaj
title: 'Złota reguła hydratów w zadaniach ze stężeń'
text: |
  1. **Substancją rozpuszczoną ($m_s$)** w gotowym roztworze jest **wyłącznie sól bezwodna** (np. $\text{CuSO}_4$, $M = 159{,}5\ \text{g/mol}$), a **NIE** cały hydrat ($M = 249{,}5\ \text{g/mol}$)!
  2. **Liczba moli** soli bezwodnej w roztworze jest równa liczbie moli użytego hydratu: $n_{\text{CuSO}_4} = n_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}}$.
  3. **Masa całego roztworu** wynosi $m_r = m_{\text{hydratu}} + m_{\text{H}_2\text{O, dodanej}}$ (bo woda krystalizacyjna już jest zawarta w masie hydratu!).
```

```derivation
title: 'Przykład 3 – sporządzanie roztworu o zadanym $C_p$ z hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$'
intro: 'Oblicz, jaką masę hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ ($M = 249{,}5\ \text{g/mol}$) oraz jaką masę wody należy użyć, aby sporządzić $319\ \text{g}$ $10\%$-owego roztworu siarczanu(VI) miedzi(II) ($M_{\text{CuSO}_4} = 159{,}5\ \text{g/mol}$).'
task: 'm_r = 319\ \text{g},\; C_p = 10\% \;\longrightarrow\; m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = ?,\; m_{\text{H}_2\text{O, dodanej}} = ?'
idea: 'Najpierw oblicz masę i liczbę moli bezwodnego $\text{CuSO}_4$ w $319\ \text{g}$ roztworu, potem przelicz tę samą liczbę moli na masę hydratu, a masę dodanej wody oblicz z różnicy $m_r - m_{\text{hydratu}}$.'
steps:
  - eq: 'm_{\text{CuSO}_4} = m_r \cdot \frac{C_p}{100\%} = 319\ \text{g} \cdot 0{,}10 = 31{,}9\ \text{g}'
    op: 'Przeliczamy masę soli bezwodnej na liczbę moli'
  - eq: 'n_{\text{CuSO}_4} = \frac{31{,}9\ \text{g}}{159{,}5\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Ponieważ $1\ \text{mol}$ hydratu dostarcza $1\ \text{mol}$ soli bezwodnej, obliczamy masę hydratu'
  - eq: 'n_{\text{hydratu}} = 0{,}20\ \text{mol} \implies m_{\text{hydratu}} = 0{,}20\ \text{mol} \cdot 249{,}5\ \text{g/mol} = 49{,}9\ \text{g}'
    op: 'Obliczamy masę wody, którą trzeba dolać do odważonego hydratu'
    why: 'W $49{,}9\ \text{g}$ hydratu jest już ukryte $49{,}9 - 31{,}9 = 18{,}0\ \text{g}$ wody krystalizacyjnej – dlatego od $319\ \text{g}$ odejmujesz całą masę hydratu, a nie masę samej soli bezwodnej!'
  - eq: 'm_{\text{H}_2\text{O, dodanej}} = m_r - m_{\text{hydratu}} = 319\ \text{g} - 49{,}9\ \text{g} = 269{,}1\ \text{g}'
final: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 49{,}9\ \text{g}, \quad m_{\text{H}_2\text{O, dodanej}} = 269{,}1\ \text{g}'
result: 'Sprawdzenie: $49{,}9\ \text{g} + 269{,}1\ \text{g} = 319{,}0\ \text{g}$ roztworu, w którym znajduje się $31{,}9\ \text{g}$ bezwodnego $\text{CuSO}_4$, czyli dokładnie $10{,}0\%$.'
```

## Obowiązkowe doświadczenie: sporządzanie roztworu o określonym Cₘ (kolba miarowa)

Przygotowanie roztworu o zadanym **stężeniu molowym** (wymaganie V.3) różni się zasadniczo od sporządzania roztworu o zadanym $C_p$! Jeśli masz otrzymać $250\ \text{cm}^3$ roztworu $\text{CuSO}_4$ o stężeniu $0{,}20\ \text{mol/dm}^3$, **nie wolno** rozpuścić soli w $250\ \text{cm}^3$ wody, ponieważ sama sól zajmuje objętość (a w dodatku podczas rozpuszczania może zachodzić kontrakcja lub ekspansja objętości), więc końcowa objętość roztworu byłaby inna niż $250\ \text{cm}^3$.

Prześledź dokładną procedurę laboratoryjną, którą trzeba znać na maturę:

```steps
title: 'Procedura laboratoryjna: sporządzanie 250 cm³ roztworu CuSO₄ o stężeniu 0,20 mol/dm³ z hydratu'
steps:
  - title: '1. Obliczenia przed pracą'
    text: 'Potrzebna liczba moli soli: $n = C_m \cdot V = 0{,}20\ \text{mol/dm}^3 \cdot 0{,}250\ \text{dm}^3 = 0{,}050\ \text{mol}$. Masa hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$: $m = 0{,}050\ \text{mol} \cdot 249{,}5\ \text{g/mol} = 12{,}48\ \text{g}$.'
  - title: '2. Odważenie i rozpuszczenie w zlewce'
    text: 'Na wadze analitycznej lub technicznej wytaruj szkiełko zegarkowe (lub zlewkę), odważ $12{,}48\ \text{g}$ kryształów i rozpuść je w zlewce w **mniejszej** ilości wody destylowanej (ok. $100\ \text{cm}^3$), mieszając bagietką.'
  - title: '3. Przeniesienie ilościowe do kolby miarowej'
    text: 'Przelej roztwór przez lejek do **kolby miarowej o pojemności $250\ \text{cm}^3$**. Zlewkę, bagietkę i lejek kilkakrotnie opłucz małymi porcjami wody destylowanej z tryskawki, a popłuczyny wlej również do kolby miarowej (przeniesienie ilościowe!).'
  - title: '4. Uzupełnienie do kreski miarowej'
    text: 'Dolej wody destylowanej do szyjki kolby, a końcówkę uzupełnij zakraplaczem (pipetą Pasteura) tak, aby **dolny menisk** cieczy stykał się dokładnie z kreską $250\ \text{cm}^3$ (na wysokości oczu!).'
  - title: '5. Dokładne wymieszanie'
    text: 'Zatkaj kolbę miarową korkiem i kilkukrotnie odwróć ją do góry dnem, aby ujednolicić stężenie w całej objętości roztworu.'
done: Procedura zapamiętana!
```

```match
title: Połącz sytuację obliczeniową z poprawną zależnością
pairs:
  - left: 'Przeliczenie $C_p \to C_m$ przy gęstości $d$ podanej w $\text{g/dm}^3$'
    right: '$C_m = \frac{C_p \cdot d}{M \cdot 100\%}$'
  - left: 'Rozcieńczanie roztworu o znanym stężeniu molowym'
    right: '$C_{m,1} \cdot V_1 = C_{m,2} \cdot V_2$'
  - left: 'Stężenie procentowe roztworu nasyconego o rozpuszczalności $R$'
    right: '$C_p = \frac{R}{100 + R} \cdot 100\%$'
  - left: 'Roztwór przygotowany z hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$'
    right: '$m_s = m_{\text{CuSO}_4}$, a $m_r = m_{\text{hydratu}} + m_{\text{H}_2\text{O, dodanej}}$'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – przeliczanie $C_m \to C_p$'
prompt: 'Wodny roztwór wodorotlenku sodu ($\text{NaOH}$, $M = 40\ \text{g/mol}$) ma stężenie molowe $C_m = 6{,}0\ \text{mol/dm}^3$ oraz gęstość $d = 1{,}20\ \text{g/cm}^3$. Oblicz stężenie procentowe $C_p$ tego roztworu.'
hint: 'Zamień gęstość na $\text{g/dm}^3$ ($1{,}20 \cdot 1000$) i oblicz masę $\text{NaOH}$ w $1\ \text{dm}^3$ roztworu.'
idea: 'Przelicz gęstość na $1200\ \text{g/dm}^3$, a potem wstaw dane do przekształconego wzoru $C_p = \frac{C_m \cdot M}{d} \cdot 100\%$.'
steps:
  - eq: 'd = 1{,}20\ \text{g/cm}^3 = 1200\ \text{g/dm}^3'
    op: 'Podstawiamy dane do wzoru $C_p = \frac{C_m \cdot M}{d} \cdot 100\%$'
  - eq: 'C_p = \frac{6{,}0\ \text{mol/dm}^3 \cdot 40\ \text{g/mol}}{1200\ \text{g/dm}^3} \cdot 100\% = \frac{240}{1200} \cdot 100\% = 20{,}0\%'
final: 'C_p = 20{,}0\%'
```

```reveal
title: 'Zadanie 2 – mieszanie dwóch roztworów (reguła krzyża)'
prompt: 'Jakie masy $30\%$-owego oraz $10\%$-owego roztworu chlorku potasu ($\text{KCl}$) należy zmieszać, aby otrzymać $400\ \text{g}$ roztworu $15\%$-owego?'
hint: 'Użyj reguły krzyża albo równania bilansu masy substancji: $0{,}30 m_1 + 0{,}10 (400 - m_1) = 0{,}15 \cdot 400$.'
idea: 'Wyznacz stosunek mas obu roztworów regułą krzyża i podziel łączną masę $400\ \text{g}$ w tym stosunku.'
steps:
  - eq: '\frac{m_1}{m_2} = \frac{|15\% - 10\%|}{|30\% - 15\%|} = \frac{5}{15} = \frac{1}{3}'
    op: 'Dzielimy łączną masę $400\ \text{g}$ na $1 + 3 = 4$ równe części'
  - eq: 'm_1 = \frac{1}{4} \cdot 400\ \text{g} = 100\ \text{g}\ (30\%), \qquad m_2 = \frac{3}{4} \cdot 400\ \text{g} = 300\ \text{g}\ (10\%)'
final: 'm_{30\%} = 100\ \text{g}, \quad m_{10\%} = 300\ \text{g}'
result: 'Sprawdzenie: w $100\ \text{g}$ roztworu $30\%$ jest $30\ \text{g}$ soli, w $300\ \text{g}$ roztworu $10\%$ jest $30\ \text{g}$ soli – łącznie $60\ \text{g}$ w $400\ \text{g}$, czyli $15\%$.'
```

```reveal
title: 'Zadanie 3 – krystalizacja po odparowaniu części wody'
prompt: 'Rozpuszczalność chlorku sodu ($\text{NaCl}$) w temperaturze $20\,^\circ\text{C}$ wynosi $36\ \text{g} / 100\ \text{g}\ \text{H}_2\text{O}$. Z $272\ \text{g}$ roztworu nasyconego $\text{NaCl}$ w tej temperaturze odparowano izotermicznie $50\ \text{g}$ wody. Oblicz masę soli, która wykrystalizowała.'
hint: 'Roztwór wyjściowy jest już nasycony! Każde odparowane $100\ \text{g}$ wody musi więc „uwolnić” $36\ \text{g}$ osadu (możesz też policzyć klasycznie przez bilans masy wody).'
idea: 'Wyznacz masę wody i soli w $272\ \text{g}$ roztworu, odejmij odparowane $50\ \text{g}$ wody i sprawdź, ile soli może pozostać rozpuszczone w pozostałej wodzie.'
steps:
  - eq: '100\ \text{g}\ \text{H}_2\text{O} + 36\ \text{g}\ \text{NaCl} = 136\ \text{g}\ \text{roztworu}'
    op: 'W $272\ \text{g}$ (dwa razy więcej) mamy:'
  - eq: 'm_{\text{H}_2\text{O},1} = 200\ \text{g}, \qquad m_{s,1} = 72\ \text{g}'
    op: 'Po odparowaniu $50\ \text{g}$ wody zostaje $150\ \text{g}$ wody'
  - eq: 'm_{\text{H}_2\text{O},2} = 200\ \text{g} - 50\ \text{g} = 150\ \text{g} \implies m_{s,2} = \frac{150\ \text{g}}{100\ \text{g}} \cdot 36\ \text{g} = 54\ \text{g}'
    op: 'Wyznaczamy masę wykrystalizowanego osadu'
  - eq: 'm_{\text{osadu}} = 72\ \text{g} - 54\ \text{g} = 18\ \text{g}'
final: 'm_{\text{osadu}} = 18\ \text{g}\ \text{NaCl}'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – rozpuszczalność, Cₚ ↔ Cₘ i hydraty'
questions:
  - question: 'Rozpuszczalność pewnej soli w $20\,^\circ\text{C}$ wynosi $R = 25\ \text{g} / 100\ \text{g}\ \text{H}_2\text{O}$. Jakie jest stężenie procentowe jej roztworu nasyconego w tej temperaturze?'
    options:
      - text: '$25\%$'
        feedback: 'To najczęstszy błąd! $25\ \text{g}$ soli przypada na $100\ \text{g}$ wody, czyli na $125\ \text{g}$ całego roztworu.'
      - text: '$20\%$'
        correct: true
      - text: '$33{,}3\%$'
        feedback: 'W mianowniku dodajesz masę soli do masy wody ($100 + 25$), a nie odejmujesz.'
      - text: '$12{,}5\%$'
        feedback: 'Oblicz dokładnie iloraz $25 / 125 \cdot 100\%$.'
    explanation: 'Masa roztworu nasyconego to $100\ \text{g} + 25\ \text{g} = 125\ \text{g}$, więc $C_p = \frac{25}{125} \cdot 100\% = 20\%$.'
  - question: 'Ile wynosi stężenie molowe $36{,}5\%$-owego kwasu solnego ($\text{HCl}$, $M = 36{,}5\ \text{g/mol}$) o gęstości $d = 1{,}18\ \text{g/cm}^3$?'
    options:
      - text: '$0{,}0118\ \text{mol/dm}^3$'
        feedback: 'Zapomniano przeliczyć gęstość z $\text{g/cm}^3$ na $\text{g/dm}^3$ (czynnik $1000$!).'
      - text: '$1{,}18\ \text{mol/dm}^3$'
        feedback: 'Sprawdź potęgę dziesiątki: $36{,}5\% \cdot 1180 / (36{,}5 \cdot 100\%) = 11{,}8$.'
      - text: '$11{,}8\ \text{mol/dm}^3$'
        correct: true
      - text: '$36{,}5\ \text{mol/dm}^3$'
        feedback: 'Masa molowa $\text{HCl}$ skraca się z liczbą $36{,}5$ ze stężenia procentowego.'
    explanation: 'Po zamianie $d = 1180\ \text{g/dm}^3$ otrzymujesz $C_m = \frac{36{,}5\% \cdot 1180\ \text{g/dm}^3}{36{,}5\ \text{g/mol} \cdot 100\%} = 11{,}8\ \text{mol/dm}^3$.'
  - question: 'Aby sporządzić dokładnie $500\ \text{cm}^3$ roztworu $\text{NaOH}$ o stężeniu $0{,}10\ \text{mol/dm}^3$ ($M = 40\ \text{g/mol}$), należy odważyć $2{,}0\ \text{g}$ $\text{NaOH}$, rozpuścić je w ok. $200\ \text{cm}^3$ wody, a następnie:'
    options:
      - text: 'dolać dokładnie $300\ \text{cm}^3$ wody z cylindra miarowego.'
        feedback: 'Objętość roztworu nie musi być sumą objętości wody i stałej substancji – roztwory molowe sporządza się w kolbie miarowej.'
      - text: 'przenieść roztwór ilościowo do kolby miarowej o pojemności $500\ \text{cm}^3$ i uzupełnić wodą destylowaną do kreski.'
        correct: true
      - text: 'dolać $500\ \text{cm}^3$ wody i odparować nadmiar.'
        feedback: 'Taka procedura dałaby ponad $700\ \text{cm}^3$ roztworu o nieznanym stężeniu.'
      - text: 'dolać wody tak, aby masa całego roztworu wynosiła $500\ \text{g}$.'
        feedback: 'Roztwór $\text{NaOH}$ ma gęstość większą niż $1\ \text{g/cm}^3$, więc $500\ \text{g}$ roztworu ma objętość mniejszą niż $500\ \text{cm}^3$.'
    explanation: 'Stężenie molowe odnosi się do ścisłej objętości całego roztworu, dlatego używasz kolby miarowej, przenosząc roztwór z popłuczynami i uzupełniając wodą do dolnego menisku na kresce.'
  - question: 'Rozpuszczono $24{,}95\ \text{g}$ ($0{,}10\ \text{mola}$) hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ w $175{,}05\ \text{g}$ wody. Jakie jest stężenie procentowe otrzymanego roztworu $\text{CuSO}_4$? ($M_{\text{CuSO}_4} = 159{,}5\ \text{g/mol}$)'
    options:
      - text: '$12{,}48\%$'
        feedback: 'W liczniku użyto masy całego hydratu ($24{,}95\ \text{g}$) zamiast masy samej soli bezwodnej $\text{CuSO}_4$ ($15{,}95\ \text{g}$).'
      - text: '$7{,}98\%$'
        correct: true
      - text: '$9{,}11\%$'
        feedback: 'W mianowniku użyto tylko masy dodanej wody ($175{,}05\ \text{g}$) zamiast masy całego roztworu ($200\ \text{g}$).'
      - text: '$15{,}95\%$'
        feedback: 'Masa całego roztworu wynosi $200\ \text{g}$, a nie $100\ \text{g}$.'
    explanation: 'W $0{,}10\ \text{mola}$ hydratu znajduje się $m_s = 15{,}95\ \text{g}$ soli bezwodnej $\text{CuSO}_4$, a łączna masa roztworu to $24{,}95 + 175{,}05 = 200{,}0\ \text{g}$. Stąd $C_p = \frac{15{,}95}{200{,}0} \cdot 100\% = 7{,}975\% \approx 7{,}98\%$.'
  - question: 'Do $200\ \text{cm}^3$ roztworu o stężeniu $1{,}5\ \text{mol/dm}^3$ dolano wodę destylowaną do objętości $600\ \text{cm}^3$. Jakie stężenie molowe ma otrzymany roztwór?'
    options:
      - text: '$0{,}75\ \text{mol/dm}^3$'
        feedback: 'Objętość wzrosła trzykrotnie ($600 / 200 = 3$), nie dwukrotnie.'
      - text: '$0{,}50\ \text{mol/dm}^3$'
        correct: true
      - text: '$0{,}375\ \text{mol/dm}^3$'
        feedback: 'Uważaj na sformułowanie: „do objętości $600\ \text{cm}^3$” oznacza $V_2 = 600\ \text{cm}^3$, a nie $200 + 600 = 800\ \text{cm}^3$!'
      - text: '$4{,}5\ \text{mol/dm}^3$'
        feedback: 'Rozcieńczanie zawsze zmniejsza stężenie roztworu.'
    explanation: 'Z zasady zachowania liczby moli $C_{m,2} = \frac{C_{m,1} V_1}{V_2} = \frac{1{,}5 \cdot 0{,}200}{0{,}600} = 0{,}50\ \text{mol/dm}^3$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Rozpuszczalność $R$** dotyczy $100\ \text{g}$ rozpuszczalnika ($C_p = \frac{R}{100 + R} \cdot 100\%$); przy chłodzeniu roztworu nasyconego stała pozostaje **masa wody**.
  - Przeliczając $C_p \leftrightarrow C_m$ wzorem $C_m = \frac{C_p \cdot d}{M \cdot 100\%}$, zawsze zamieniaj gęstość z $\text{g/cm}^3$ na **$\text{g/dm}^3$** ($\times 1000$).
  - Przy rozcieńczaniu i mieszaniu zachowana jest masa i liczba moli substancji rozpuszczonej ($C_{m,1} V_1 = C_{m,2} V_2$; reguła krzyża dla $C_p$).
  - W zadaniach z **hydratami** masą substancji rozpuszczonej $m_s$ jest wyłącznie masa **soli bezwodnej**, a woda krystalizacyjna przechodzi do rozpuszczalnika.
  - Roztwory o określonym stężeniu molowym sporządzasz w **kolbie miarowej**, przenosząc roztwór ilościowo z popłuczynami i uzupełniając wodą destylowaną do kreski (dolny menisk).
```
