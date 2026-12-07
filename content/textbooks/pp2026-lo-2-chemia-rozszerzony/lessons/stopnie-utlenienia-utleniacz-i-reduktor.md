---
title: 'Stopnie utlenienia, utleniacz i reduktor oraz reakcje dysproporcjonowania'
requirements: ["VIII.1", "VIII.2", "VIII.3", "VIII.4"]
minutes: 45
status: recenzja
goals:
  - obliczysz stopnie utlenienia pierwiastków w cząsteczkach i jonach związków nieorganicznych (z uwzględnieniem nadtlenków, wodorków metali, $\text{OF}_2$ i tiosiarczanów) oraz dla poszczególnych atomów węgla w związkach organicznych,
  - przewidzisz maksymalny, minimalny i typowe stopnie utlenienia pierwiastka na podstawie jego konfiguracji elektronowej oraz położenia w układzie okresowym,
  - ocenisz, czy dana substancja może pełnić rolę wyłącznie utleniacza, wyłącznie reduktora czy obu jednocześnie,
  - rozpoznasz reakcje redoks, wskażesz utleniacz, reduktor, proces utleniania i redukcji oraz odróżnisz dysproporcjonowanie od synproporcjonowania.
keywords:
  - stopień utlenienia
  - utleniacz
  - reduktor
  - utlenianie i redukcja
  - dysproporcjonowanie
  - synproporcjonowanie
  - nadtlenki i wodorki
  - stopień utlenienia węgla
  - układ okresowy a redoks
---

## Ten sam związek może spalać albo gasić? Podwójne oblicze wody utlenionej i SO₂

Woda utleniona ($\text{H}_2\text{O}_2$) potrafi utlenić jony jodkowe $\text{I}^-$ do brązowego jodu $\text{I}_2$, ale w spotkaniu z fioletowym $\text{KMnO}_4$ sama odbarwia roztwór i ulega utlenieniu do tlenu $\text{O}_2$! Podobnie dwutlenek siarki $\text{SO}_2$ w reakcji z $\text{KMnO}_4$ jest reduktorem, ale w spotkaniu z siarkowodorem $\text{H}_2\text{S}$ działa jak utleniacz i wytrąca żółtą siarkę.

Dlaczego jedne substancje działają jak „chemiczne kameleony” (mogą zarówno oddawać, jak i przyjmować elektrony), a inne – jak $\text{KMnO}_4$ lub $\text{NH}_3$ – potrafią działać wyłącznie w jedną stronę? Wszystko staje się przejrzyste, gdy opanujesz **stopnie utlenienia** i powiążesz je z drabiną stopni utlenienia w układzie okresowym.

```recap
title: Zanim zaczniesz – odśwież elektroujemność i proste jony
prompt: Stopień utlenienia wynika z umownego przypisania wspólnych par elektronowych bardziej elektroujemnemu atomowi.
tabs:
  - label: Jony proste i stopień utlenienia
    text: 'Dla jonu jednoatomowego (np. $\text{Fe}^{3+}$, $\text{S}^{2-}$) stopień utlenienia jest równy dokładnie ładunkowi tego jonu ($+\text{III}$, $-\text{II}$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: Wróć do jonów prostych i stopnia utlenienia (klasa I)
  - label: Elektroujemność i polaryzacja wiązań
    text: 'Skala Paulinga rozstrzyga, który atom „przeciąga” parę elektronową wiązania kowalencyjnego ($\text{F} > \text{O} > \text{N} \approx \text{Cl} > \text{C} > \text{H}$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: Wróć do elektroujemności (klasa I)
  - label: Układ okresowy i elektrony walencyjne
    text: 'Liczba elektronów walencyjnych pierwiastków bloków s i p określa, ile elektronów atom może maksymalnie oddać albo przyjąć do oktetu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: Wróć do trendów w układzie okresowym (klasa I)
```

## Stopień utlenienia a wartościowość i ładunek jonu

```callout
kind: definicja
title: 'Stopień utlenienia – precyzyjna definicja i zapis'
text: |
  **Stopień utlenienia** to umowny ładunek, jaki miałby dany atom w cząsteczce lub jonie, gdyby wszystkie wiązania chemiczne w tej drobinie traktować jako czysto jonowe (czyli gdyby każdą wspólną parę elektronową w całości przypisać atomowi o wyższej elektroujemności).

  **Uwaga na notację CKE:**
  - **Stopień utlenienia** zapisujemy ze znakiem **przed** cyfrą rzymską (lub arabską): $+\text{VI}$, $-\text{II}$, $0$ (np. $\overset{+\text{VI}}{\text{S}}$ w $\text{H}_2\text{SO}_4$).
  - **Ładunek jonu** zapisujemy z liczbą arabską **przed** znakiem: $2+$, $3-$ (np. $\text{Fe}^{3+}$, $\text{SO}_4^{2-}$).
  - **Wartościowość** nie ma znaku (jest liczbą naturalną określającą liczbę wiązań): w $\text{CH}_4$ i $\text{CO}_2$ węgiel jest tak samo czterowartościowy ($\text{IV}$), ale jego stopnie utlenienia wynoszą odpowiednio $-\text{IV}$ i $+\text{IV}$!
```

### Hierarchia reguł wyznaczania stopni utlenienia (kolejność ma znaczenie!)

Gdy obliczasz stopnie utlenienia ze wzoru sumarycznego, stosuj reguły **ściśle w podanej kolejności** – wcześniejsza reguła ma pierwszeństwo przed późniejszą (to natychmiast wyjaśnia wszystkie wyjątki!):

```steps
title: 'Algorytm wyznaczania stopni utlenienia (z wyjątkami maturalnymi)'
steps:
  - title: 'Reguła 1 – Pierwiastki w stanie wolnym'
    text: 'Każdy atom w substancji prostej ($\text{Fe}$, $\text{O}_2$, $\text{O}_3$, $\text{S}_8$, $\text{P}_4$, $\text{Cl}_2$) ma stopień utlenienia równy **$0$**.'
  - title: 'Reguła 2 – Jon jednoatomowy i zasada sumy'
    text: 'W obojętnej cząsteczce suma stopni utlenienia wszystkich atomów wynosi **$0$**; w jonie złożonym równa się **ładunkowi jonu** (np. w $\text{Cr}_2\text{O}_7^{2-}$ suma wynosi $-2$, w $\text{NH}_4^+$ wynosi $+1$).'
  - title: 'Reguła 3 – Pierwiastki o stałych stopniach utlenienia'
    text: '**Fluor** w każdym związku ma zawsze **$-\text{I}$** (największa elektroujemność w układzie okresowym!). Metale 1. grupy ($\text{Li}, \text{Na}, \text{K}$) mają zawsze **$+\text{I}$**, metale 2. grupy ($\text{Mg}, \text{Ca}, \text{Ba}$) zawsze **$+\text{II}$**, a glin ($\text{Al}$) zawsze **$+\text{III}$**.'
  - title: 'Reguła 4 – Wodór (i wyjątek wodorków metali!)'
    text: 'Wodór ma zwykle **$+\text{I}$**, ALE w **wodorkach metali** (np. $\text{NaH}$, $\text{CaH}_2$, $\text{LiAlH}_4$) reguła 3 ma pierwszeństwo – więc wodór przyjmuje stopień utlenienia **$-\text{I}$**!'
  - title: 'Reguła 5 – Tlen (i trzy słynne wyjątki!)'
    text: 'Tlen ma zazwyczaj **$-\text{II}$**, ALE gdy koliduje z regułami 3 lub 4: w **fluorku tlenu $\text{OF}_2$** tlen ma **$+\text{II}$** (bo fluor zawsze $-\text{I}$); w **nadtlenkach** ($\text{H}_2\text{O}_2$, $\text{Na}_2\text{O}_2$, $\text{BaO}_2$) tlen ma **$-\text{I}$**; w **ponadtlenkach** ($\text{KO}_2$) tlen ma **$-\frac{1}{2}$**.'
  - title: 'Reguła 6 – Pozostałe atomy i przypadki ułamkowe / nierównocenne'
    text: 'Stopień utlenienia pozostałego pierwiastka wyznaczasz z prostego równania algebraicznego. Uwaga: ze wzoru sumarycznego dostajesz **średni** stopień utlenienia (np. w $\text{Fe}_3\text{O}_4$: $+\frac{8}{3}$, w tiosiarczanie $\text{S}_2\text{O}_3^{2-}$: średni $+\text{II}$, choć ze struktury centralny atom siarki ma $+\text{VI}$, a skrajny $-\text{II}$, lub w innej konwencji elektroujemnościowej $+\text{IV}$ i $0$ – średnia to zawsze $+\text{II}$!).'
done: 'Reguły opanowane!'
```

### Stopnie utlenienia atomów węgla w związkach organicznych

W chemii organicznej różne atomy węgla w tej samej cząsteczce mają często **różne** stopnie utlenienia. Jak je wyznaczyć bezbłędnie? Narysuj wzór strukturalny i „rozetnij” w myślach każde wiązanie wychodzące z badanego atomu węgla:

- Wiązanie **$\text{C}-\text{C}$** (także podwójne/potrójne między węglami): różnica elektroujemności $= 0 \implies$ wkład **$0$**.
- Wiązanie **$\text{C}-\text{H}$**: węgiel ($2{,}55$) jest bardziej elektroujemny niż wodór ($2{,}20$) $\implies$ każde wiązanie $\text{C}-\text{H}$ daje węglowi **$-1$**.
- Wiązanie **$\text{C}-\text{O}$, $\text{C}-\text{N}$, $\text{C}-\text{Cl}$, $\text{C}-\text{Br}$**: heteroatom jest bardziej elektroujemny od węgla $\implies$ każde takie wiązanie (pojedyncze $= +1$, podwójne $\text{C}=\text{O}$ $= +2$) daje węglowi **$+1$** na jedną kreskę wiązania!

Spójrz na drabinę utleniania związków jednowęglowych:
$$
\overset{-\text{IV}}{\text{C}}\text{H}_4 \xrightarrow{\text{utlenianie}} \overset{-\text{II}}{\text{C}}\text{H}_3\text{OH} \xrightarrow{\text{utlenianie}} \text{H}\overset{0}{\text{C}}\text{HO} \xrightarrow{\text{utlenianie}} \text{H}\overset{+\text{II}}{\text{C}}\text{OOH} \xrightarrow{\text{utlenianie}} \overset{+\text{IV}}{\text{C}}\text{O}_2
$$

A w cząsteczce etanolu $\text{CH}_3-\text{CH}_2-\text{OH}$:
- węgiel grupy $-\text{CH}_3$ (trzy $\text{C}-\text{H}$, jedno $\text{C}-\text{C}$): $3 \cdot (-1) + 0 = -\text{III}$,
- węgiel grupy $-\text{CH}_2\text{OH}$ (dwa $\text{C}-\text{H}$, jedno $\text{C}-\text{C}$, jedno $\text{C}-\text{O}$): $2 \cdot (-1) + 0 + (+1) = -\text{I}$.
*(Średni stopień utlenienia ze wzoru $\text{C}_2\text{H}_6\text{O}$ to $\frac{-3 + (-1)}{2} = -\text{II}$ – zgadza się idealnie!)*

## Utleniacz, reduktor i położenie w układzie okresowym

```callout
kind: definicja
title: 'Cztery pojęcia redoks – bez cienia pomyłki'
text: |
  - **Utlenianie** – oddawanie elektronów; stopień utlenienia atomu **rośnie** (np. $\text{Fe}^{2+} \to \text{Fe}^{3+} + e^-$).
  - **Redukcja** – pobieranie elektronów; stopień utlenienia atomu **maleje** (np. $\text{MnO}_4^- \to \text{Mn}^{2+}$).
  - **Reduktor** – substancja (lub drobina), która **oddaje elektrony** (redukuje partnera, a sama **ulega utlenianiu**).
  - **Utleniacz** – substancja (lub drobina), która **przyjmuje elektrony** (utlenia partnera, a sama **ulega redukcji**).
```

```scene
model: chemia/stopnie-utlenienia-drabina
title: 'Drabina stopni utlenienia: kto może oddać, a kto przyjąć elektrony'
caption: 'Wybierz pierwiastek pod rysunkiem i kliknij drobinę na drabinie. Strzałka w górę: drobina może oddać elektrony (ulec utlenieniu, czyli działać jako reduktor). Strzałka w dół: może je przyjąć (ulec redukcji, czyli działać jako utleniacz). Odstępy między szczeblami są umowne.'
height: 520
markers: false
params: { tryb: rola, pierwiastek: S, wybor: '' }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    options: [{ value: S, label: 'S' }, { value: N, label: 'N' }, { value: Mn, label: 'Mn' }, { value: Cr, label: 'Cr' }, { value: Cl, label: 'Cl' }, { value: C, label: 'C' }, { value: O, label: 'O' }]
steps:
  - title: 'Siarka: od −II do +VI'
    text: 'Szczeble to stopnie utlenienia siarki. Siarka ma $6$ elektronów walencyjnych: najwyższy stopień to $+\text{VI}$ ($\text{H}_2\text{SO}_4$), najniższy $6 - 8 = -\text{II}$ ($\text{H}_2\text{S}$). Kliknij dowolną drobinę.'
    state: { pierwiastek: S, wybor: '' }
  - title: 'H₂S: tylko reduktor'
    text: 'Siarka w $\text{H}_2\text{S}$ stoi na najniższym szczeblu. Ma komplet ośmiu elektronów walencyjnych – może je tylko oddawać. Dlatego $\text{H}_2\text{S}$ bywa wyłącznie reduktorem.'
    state: { pierwiastek: S, wybor: H2S }
  - title: 'H₂SO₄: tylko utleniacz'
    text: 'Na szczeblu $+\text{VI}$ siarka ma formalnie oddane wszystkie sześć elektronów walencyjnych. Wyżej nie pójdzie, więc stężony $\text{H}_2\text{SO}_4$ może tylko przyjmować elektrony – jest wyłącznie utleniaczem.'
    state: { pierwiastek: S, wybor: H2SO4 }
  - title: 'SO₂: w obie strony'
    text: 'Szczebel pośredni $+\text{IV}$: z $\text{KMnO}_4$ siarka idzie w górę do $+\text{VI}$ (utlenia się), a z $\text{H}_2\text{S}$ w dół do $0$ (redukuje się). Stąd podwójne oblicze $\text{SO}_2$ ze wstępu.'
    state: { pierwiastek: S, wybor: SO2 }
  - title: 'Mangan: MnO₄⁻ na szczycie'
    text: 'W $\text{KMnO}_4$ mangan ma $+\text{VII}$ – najwyższy stopień, więc jon $\text{MnO}_4^-$ jest wyłącznie utleniaczem. Dla metalu najniższym szczeblem jest $0$ – sam metal może być tylko reduktorem.'
    state: { pierwiastek: Mn, wybor: MnO4^- }
  - title: 'Twoja kolej: chlor'
    text: 'Kliknij kolejne drobiny chloru. Która może być tylko utleniaczem, a która tylko reduktorem? Czy $\text{Cl}_2$ może jednocześnie oddawać i przyjmować elektrony?'
    state: { pierwiastek: Cl, wybor: '' }
parts:
  - id: drabina
    name: Drabina stopni utlenienia
    text: 'Pionowa oś: stopnie utlenienia jednego pierwiastka, od najniższego do najwyższego. Na szczeblach drobiny, w których pierwiastek ma dany stopień.'
  - id: strzalki
    name: Strzałki
    text: 'W górę (różowa): utlenianie – stopień rośnie, drobina oddaje elektrony. W dół (niebieska): redukcja – stopień maleje, drobina przyjmuje elektrony.'
  - id: opis
    name: Rola drobiny
    text: 'Najwyższy szczebel – tylko utleniacz, najniższy – tylko reduktor, pośredni – jedno i drugie.'
```

Dla pierwiastków grup głównych (bloku s i p) **konfiguracja elektronowa** natychmiast wyznacza granice stopni utlenienia:
- **Maksymalny stopień utlenienia** $=$ liczba elektronów walencyjnych (numer grupy dla gr. 1–2; numer grupy $- 10$ dla gr. 13–17, z wyjątkiem fluoru i tlenu).
- **Minimalny stopień utlenienia niemetalu** $=$ (liczba elektronów walencyjnych) $- 8$ (czyli numer grupy $- 18$).

Dzięki temu od razu rozpoznasz możliwości redoks substancji po tym, na którym szczeblu drabiny stoi pierwiastek:

| Pierwiastek | Najniższy stopień (**tylko reduktor**) | Pośrednie stopnie (**i utleniacz, i reduktor**) | Najwyższy stopień (**tylko utleniacz**) |
|---|---|---|---|
| **Siarka** (gr. 16, $3s^23p^4$) | $\text{S}^{-\text{II}}$ ($\text{H}_2\text{S}$, $\text{Na}_2\text{S}$) | $\text{S}^0$ ($\text{S}_8$), $\text{S}^{+\text{IV}}$ ($\text{SO}_2$, $\text{Na}_2\text{SO}_3$) | $\text{S}^{+\text{VI}}$ ($\text{SO}_3$, stęż. $\text{H}_2\text{SO}_4$) |
| **Azot** (gr. 15, $2s^22p^3$) | $\text{N}^{-\text{III}}$ ($\text{NH}_3$, $\text{NH}_4\text{Cl}$) | $\text{N}^0$ ($\text{N}_2$), $\text{N}^{+\text{II}}$ ($\text{NO}$), $\text{N}^{+\text{III}}$ ($\text{HNO}_2$, $\text{NaNO}_2$), $\text{N}^{+\text{IV}}$ ($\text{NO}_2$) | $\text{N}^{+\text{V}}$ ($\text{HNO}_3$, $\text{KNO}_3$) |
| **Mangan** (gr. 7, $3d^54s^2$) | $\text{Mn}^0$ (metal) | $\text{Mn}^{+\text{II}}$ ($\text{MnSO}_4$), $\text{Mn}^{+\text{IV}}$ ($\text{MnO}_2$), $\text{Mn}^{+\text{VI}}$ ($\text{K}_2\text{MnO}_4$) | $\text{Mn}^{+\text{VII}}$ ($\text{KMnO}_4$) |
| **Chrom** (gr. 6, $3d^54s^1$) | $\text{Cr}^0$ (metal) | $\text{Cr}^{+\text{II}}$, $\text{Cr}^{+\text{III}}$ ($\text{CrCl}_3$, $\text{Cr}_2\text{O}_3$) | $\text{Cr}^{+\text{VI}}$ ($\text{K}_2\text{Cr}_2\text{O}_7$, $\text{K}_2\text{CrO}_4$) |
| **Chlor** (gr. 17, $3s^23p^5$) | $\text{Cl}^{-\text{I}}$ ($\text{HCl}$, $\text{NaCl}$) | $\text{Cl}^0$ ($\text{Cl}_2$), $\text{Cl}^{+\text{I}}$ ($\text{NaClO}$), $\text{Cl}^{+\text{V}}$ ($\text{KClO}_3$) | $\text{Cl}^{+\text{VII}}$ ($\text{HClO}_4$, $\text{KClO}_4$) |

## Dysproporcjonowanie i synproporcjonowanie

Szczególną grupą reakcji redoks są przemiany, w których **ten sam pierwiastek** występuje w roli zarówno utleniacza, jak i reduktora.

```scene
model: chemia/stopnie-utlenienia-drabina
title: 'Dysproporcjonowanie i synproporcjonowanie na drabinie'
caption: 'Strzałki prowadzą od substratu do produktów: w górę (różowa) – utlenianie, w dół (niebieska) – redukcja; przy strzałce liczba elektronów. Wyróżnione są drobiny, które biorą udział w przemianie. Wybierz przemianę pod rysunkiem.'
height: 520
markers: false
params: { tryb: reakcja, reakcja: cl2-zimno }
controls:
  - id: reakcja
    label: Przemiana
    type: choice
    options: [{ value: cl2-zimno, label: 'Cl₂ + NaOH (zimno)' }, { value: cl2-goraco, label: 'Cl₂ + NaOH (gorąco)' }, { value: no2, label: 'NO₂ + H₂O' }, { value: h2o2, label: 'rozkład H₂O₂' }, { value: claus, label: 'H₂S + SO₂' }, { value: nh4no3, label: 'rozkład NH₄NO₃' }, { value: chromian, label: 'CrO₄²⁻ + H⁺' }]
steps:
  - title: 'Chlor na zimno: dwie strzałki z jednego szczebla'
    text: 'Chlor stoi na szczeblu $0$. W zimnym roztworze $\text{NaOH}$ część atomów idzie w górę do $+\text{I}$ ($\text{ClO}^-$), a część w dół do $-\text{I}$ ($\text{Cl}^-$). To **dysproporcjonowanie**.'
    state: { reakcja: cl2-zimno }
  - title: 'Na gorąco: aż do +V'
    text: 'W gorącym roztworze jeden atom chloru oddaje $5$ elektronów (do $+\text{V}$ w $\text{ClO}_3^-$). Te elektrony musi przyjąć pięć innych atomów chloru, po jednym – stąd $5\text{Cl}^-$ na jeden $\text{ClO}_3^-$.'
    state: { reakcja: cl2-goraco }
  - title: 'NO₂ z wodą'
    text: 'Azot z $+\text{IV}$ rozchodzi się na $+\text{V}$ ($\text{HNO}_3$) i $+\text{III}$ ($\text{HNO}_2$): każdy atom oddaje albo przyjmuje jeden elektron, więc oba kwasy powstają w stosunku $1 : 1$.'
    state: { reakcja: no2 }
  - title: 'Synproporcjonowanie: H₂S i SO₂'
    text: 'Teraz strzałki z dwóch różnych szczebli zbiegają się na szczeblu pośrednim $0$. Siarka z $-\text{II}$ oddaje po $2$ elektrony, siarka z $+\text{IV}$ przyjmuje $4$ – dlatego na jedną cząsteczkę $\text{SO}_2$ przypadają dwie cząsteczki $\text{H}_2\text{S}$.'
    state: { reakcja: claus }
  - title: 'Bez strzałek: to nie jest redoks'
    text: 'Chromian(VI) i dichromian(VI) stoją na tym samym szczeblu $+\text{VI}$. Zmienia się barwa roztworu, ale nie stopień utlenienia – to reakcja kwasowo-zasadowa (patrz ramka niżej).'
    state: { reakcja: chromian }
  - title: 'Twoja kolej: azotan(V) amonu'
    text: 'Odczytaj z drabiny: z jakich szczebli startuje azot w $\text{NH}_4\text{NO}_3$, na jaki trafia w $\text{N}_2\text{O}$ i ile elektronów oddaje jeden atom, a ile przyjmuje drugi?'
    state: { reakcja: nh4no3 }
parts:
  - id: drabina
    name: Drabina stopni utlenienia
    text: 'Szczeble pierwiastka, który zmienia stopień utlenienia; wyróżnione drobiny biorą udział w przemianie.'
  - id: strzalki
    name: Strzałki przemiany
    text: 'Dysproporcjonowanie: z jednego szczebla w górę i w dół. Synproporcjonowanie: z dwóch szczebli do jednego pośredniego. Liczba elektronów oddanych równa się liczbie przyjętych.'
  - id: opis
    name: Typ przemiany i równanie
    text: 'Pod drabiną: typ przemiany, zmiany stopni utlenienia i równanie reakcji.'
```

1. **Dysproporcjonowanie (samoutlenianie-samoredukcja)** – atomy tego samego pierwiastka z **jednego pośredniego** stopnia utlenienia przechodzą jednocześnie na stopień **wyższy** i **niższy**:
   - Chlor z zimnym roztworem $\text{NaOH}$ (produkcja wybielacza):
     $$
     \overset{0}{\text{Cl}}_2 + 2\text{NaOH} \xrightarrow{\text{na zimno}} \text{Na}\overset{-\text{I}}{\text{Cl}} + \text{Na}\overset{+\text{I}}{\text{Cl}}\text{O} + \text{H}_2\text{O}
     $$
   - Chlor z gorącym roztworem $\text{NaOH}$:
     $$
     3\overset{0}{\text{Cl}}_2 + 6\text{NaOH} \xrightarrow{T} 5\text{Na}\overset{-\text{I}}{\text{Cl}} + \text{Na}\overset{+\text{V}}{\text{Cl}}\text{O}_3 + 3\text{H}_2\text{O}
     $$
   - Tlenek azotu(IV) z wodą:
     $$
     2\overset{+\text{IV}}{\text{N}}\text{O}_2 + \text{H}_2\text{O} \longrightarrow \text{H}\overset{+\text{III}}{\text{N}}\text{O}_2 + \text{H}\overset{+\text{V}}{\text{N}}\text{O}_3
     $$
   - Rozkład nadtlenku wodoru:
     $$
     2\text{H}_2\overset{-\text{I}}{\text{O}}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\overset{-\text{II}}{\text{O}} + \overset{0}{\text{O}}_2\uparrow
     $$

2. **Synproporcjonowanie (komproporcjonowanie)** – proces odwrotny: atomy tego samego pierwiastka o **dwóch różnych** stopniach utlenienia (niższym i wyższym) przechodzą wspólnie na jeden stopień **pośredni**:
   - Siarkowodór z tlenkiem siarki(IV) (proces Clausa odsiarczania gazów):
     $$
     2\text{H}_2\overset{-\text{II}}{\text{S}} + \overset{+\text{IV}}{\text{S}}\text{O}_2 \longrightarrow 3\overset{0}{\text{S}}\downarrow + 2\text{H}_2\text{O}
     $$
   - Reakcja jodanu(V) z jodkiem w środowisku kwasowym:
     $$
     \overset{+\text{V}}{\text{I}}\text{O}_3^- + 5\overset{-\text{I}}{\text{I}}^- + 6\text{H}^+ \longrightarrow 3\overset{0}{\text{I}}_2 + 3\text{H}_2\text{O}
     $$
   - Rozkład azotanu(V) amonu:
     $$
     \overset{-\text{III}}{\text{N}}\text{H}_4\overset{+\text{V}}{\text{N}}\text{O}_3 \xrightarrow{T} \overset{+\text{I}}{\text{N}}_2\text{O}\uparrow + 2\text{H}_2\text{O}
     $$

```callout
kind: uwaga
title: 'Pułapka maturalna: nie każda zmiana barwy to reakcja redoks!'
text: |
  Po zakwaszeniu żółtego roztworu chromianu(VI) potasu $\text{K}_2\text{CrO}_4$ roztwór zmienia barwę na pomarańczową (powstaje dichromian(VI) $\text{Cr}_2\text{O}_7^{2-}$): $2\text{CrO}_4^{2-} + 2\text{H}^+ \rightleftharpoons \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}$.
  Policz stopień utlenienia chromu po obu stronach: w $\text{CrO}_4^{2-}$ wynosi $+\text{VI}$, i w $\text{Cr}_2\text{O}_7^{2-}$ także wynosi **$+\text{VI}$**! Żaden pierwiastek nie zmienił stopnia utlenienia – to reakcja **kwasowo-zasadowa (kondensacji)**, a nie reakcja redoks!
```

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Wyznaczanie stopni utlenienia w związkach nietypowych i jonach złożonych'
intro: 'Oblicz stopnie utlenienia podkreślonych pierwiastków w drobinach: a) $\text{OF}_2$, b) $\text{Na}_2\text{S}_2\text{O}_3$, c) $\text{Cr}_2\text{O}_7^{2-}$, d) $\text{NaBH}_4$ (borowodorek sodu).'
parts:
  - label: 'a) Tlen w OF₂'
    idea: 'Fluor jest bardziej elektroujemny niż tlen, więc zawsze przyjmuje stopień $-\text{I}$.'
    steps:
      - eq: 'x + 2 \cdot (-1) = 0'
        op: 'Zapisujemy równanie bilansu dla obojętnej cząsteczki'
      - eq: 'x = +2'
        op: 'Rozwiązujemy równanie'
    final: '\text{O: } +\text{II}, \quad \text{F: } -\text{I}'
  - label: 'b) Średni stopień utlenienia siarki w Na₂S₂O₃'
    idea: 'Sód ma zawsze $+\text{I}$, tlen $-\text{II}$; z równania otrzymasz średni stopień utlenienia siarki.'
    steps:
      - eq: '2 \cdot (+1) + 2 \cdot x + 3 \cdot (-2) = 0'
        op: 'Układamy równanie dla $\text{Na}_2\text{S}_2\text{O}_3$'
      - eq: '2x - 4 = 0 \implies x = +2'
        op: 'Wyznaczamy średni stopień utlenienia siarki'
        why: 'W strukturze anionu tiosiarczanowego $\text{S}_2\text{O}_3^{2-}$ oba atomy siarki są nierównocenne (jeden jest centralny, drugi terminalny), ale do bilansów redoks i na maturze z powodzeniem używamy średniego stopnia $+\text{II}$.'
    final: '\text{S}_{\text{średni}}: +\text{II}'
  - label: 'c) Chrom w Cr₂O₇²⁻'
    idea: 'W jonie złożonym suma stopni utlenienia musi być równa ładunkowi jonu ($-2$), a nie zeru!'
    steps:
      - eq: '2 \cdot x + 7 \cdot (-2) = -2'
        op: 'Zapisujemy bilans dla anionu dichromianowego(VI)'
      - eq: '2x = +12 \implies x = +6'
        op: 'Wyznaczamy stopień utlenienia chromu'
    final: '\text{Cr: } +\text{VI}'
  - label: 'd) Bor w NaBH₄'
    idea: 'W wodorku złożonym (hydrydzie) sód ma $+\text{I}$, a wodór związany z metaloidem borem (elektroujemność $\text{B} = 2{,}04 < \text{H} = 2{,}20$) ma $-\text{I}$.'
    steps:
      - eq: '(+1) + x + 4 \cdot (-1) = 0'
        op: 'Podstawiamy $\text{Na}^{+\text{I}}$ i cztery atomy $\text{H}^{-\text{I}}$'
      - eq: 'x = +3'
        op: 'Wyznaczamy stopień utlenienia boru'
    final: '\text{B: } +\text{III}, \quad \text{H: } -\text{I}'
```

```derivation
title: 'Przykład 2 – Stopnie utlenienia każdego atomu węgla w kwasie octowym i acetonie'
intro: 'Wyznacz stopnie utlenienia wszystkich atomów węgla w cząsteczce: a) kwasu octowego $\text{CH}_3\text{COOH}$, b) propanonu (acetonu) $\text{CH}_3\text{COCH}_3$.'
parts:
  - label: 'a) Kwas octowy CH₃–COOH'
    idea: 'Wiązanie $\text{C}-\text{C}$ nie wpływa na stopień utlenienia ($0$), wiązanie $\text{C}-\text{H}$ wnosi $-1$, a każde wiązanie $\text{C}-\text{O}$ wnosi $+1$.'
    steps:
      - eq: '\text{C}_2 \ (\text{grupa } -\text{CH}_3): \quad 3 \cdot (-1) + 0 = -3'
        op: 'Węgiel metylowy ma $3$ wiązania z $\text{H}$ i $1$ z $\text{C}$'
      - eq: '\text{C}_1 \ (\text{grupa } -\text{COOH}): \quad 0 + (+2) + (+1) = +3'
        op: 'Węgiel karboksylowy ma $1$ wiązanie z $\text{C}$, wiązanie podwójne $\text{C}=\text{O}$ ($+2$) i pojedyncze $\text{C}-\text{OH}$ ($+1$)'
    final: '\text{C}_2: -\text{III}, \quad \text{C}_1: +\text{III} \quad (\text{średni: } 0)'
  - label: 'b) Propanon (aceton) CH₃–CO–CH₃'
    idea: 'Dwa skrajne węgle metylowe są identyczne, a środkowy węgiel karbonylowy łączy się podwójnie z tlenem i pojedynczo z dwoma węglami.'
    steps:
      - eq: '\text{C}_1, \text{C}_3 \ (\text{grupy } -\text{CH}_3): \quad 3 \cdot (-1) + 0 = -3'
        op: 'Skrajne atomy węgla'
      - eq: '\text{C}_2 \ (\text{grupa } >\text{C}=\text{O}): \quad 0 + 0 + (+2) = +2'
        op: 'Środkowy atom węgla ma dwa wiązania $\text{C}-\text{C}$ ($0$) i jedno $\text{C}=\text{O}$ ($+2$)'
    final: '\text{C}_1, \text{C}_3: -\text{III}, \quad \text{C}_2: +\text{II}'
```

```derivation
title: 'Przykład 3 – Analiza reakcji redoks: utleniacz, reduktor, typ przemiany'
intro: 'Dla reakcji $\text{MnO}_2 + 4\text{HCl} \xrightarrow{T} \text{MnCl}_2 + \text{Cl}_2\uparrow + 2\text{H}_2\text{O}$ wyznacz stopnie utlenienia zmieniających się pierwiastków, wskaż utleniacz, reduktor oraz wyjaśnij podwójną rolę kwasu solnego.'
steps:
  - eq: '\overset{+\text{IV}}{\text{Mn}}\text{O}_2 + 4\text{H}\overset{-\text{I}}{\text{Cl}} \xrightarrow{T} \overset{+\text{II}}{\text{Mn}}\overset{-\text{I}}{\text{Cl}}_2 + \overset{0}{\text{Cl}}_2\uparrow + 2\text{H}_2\text{O}'
    op: 'Zapisujemy stopnie utlenienia manganu i chloru po obu stronach'
  - eq: '\text{Redukcja: } \text{Mn}^{+\text{IV}} + 2e^- \longrightarrow \text{Mn}^{+\text{II}}'
    op: 'Stopień utlenienia manganu maleje – $\text{MnO}_2$ jest utleniaczem'
  - eq: '\text{Utlenianie: } 2\text{Cl}^{-\text{I}} \longrightarrow \text{Cl}_2^0 + 2e^-'
    op: 'Stopień utlenienia części jonów chlorkowych rośnie – $\text{HCl}$ (jony $\text{Cl}^-$) pełni rolę reduktora'
    why: 'Z czterech moli $\text{HCl}$ tylko połowa ($2$ mole $\text{Cl}^-$) ulega utlenieniu do $\text{Cl}_2$; pozostałe $2$ mole dostarczają anionów do soli $\text{MnCl}_2$ i środowiska kwasowego!'
final: '\text{Utleniacz: } \text{MnO}_2; \quad \text{Reduktor: } \text{HCl}\ (\text{Cl}^-)'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Stopnie utlenienia w pułapkach maturalnych'
prompt: 'Wyznacz stopień utlenienia wskazanego pierwiastka: a) azotu w $\text{NH}_4\text{NO}_3$ (dla **każdego** atomu azotu osobno!), b) tlenu w $\text{KO}_2$ i $\text{H}_2\text{O}_2$, c) chloru w $\text{Ca}(\text{ClO})_2$, d) węgla w kwasie mrówkowym $\text{HCOOH}$ i w etenie $\text{CH}_2=\text{CH}_2$.'
hint: 'W $\text{NH}_4\text{NO}_3$ rozdziel sól na kation $\text{NH}_4^+$ i anion $\text{NO}_3^-$! W $\text{Ca}(\text{ClO})_2$ wapń ma zawsze $+\text{II}$.'
parts:
  - label: 'a) Dwa różne atomy azotu w NH₄NO₃'
    idea: 'Traktuj kation $\text{NH}_4^+$ i anion $\text{NO}_3^-$ niezależnie.'
    steps:
      - eq: '\text{NH}_4^+: \quad x + 4 \cdot (+1) = +1 \implies x = -3'
        op: 'Azot w kationie amonowym'
      - eq: '\text{NO}_3^-: \quad y + 3 \cdot (-2) = -1 \implies y = +5'
        op: 'Azot w anionie azotanowym(V)'
    final: '\text{N w NH}_4^+: -\text{III}; \quad \text{N w NO}_3^-: +\text{V}'
  - label: 'b) Tlen w KO₂ i H₂O₂'
    steps:
      - eq: '\text{KO}_2: \quad (+1) + 2x = 0 \implies x = -\tfrac{1}{2}'
        op: 'Ponadtlenek potasu (ułamkowy stopień utlenienia tlenu)'
      - eq: '\text{H}_2\text{O}_2: \quad 2 \cdot (+1) + 2y = 0 \implies y = -1'
        op: 'Nadtlenek wodoru'
    final: '\text{O w KO}_2: -\tfrac{1}{2}; \quad \text{O w H}_2\text{O}_2: -\text{I}'
  - label: 'c) Chlor w Ca(ClO)₂'
    steps:
      - eq: '\text{ClO}^-: \quad x + (-2) = -1 \implies x = +1'
        op: 'Anion chloranowy(I)'
    final: '\text{Cl: } +\text{I}'
  - label: 'd) Węgiel w HCOOH i CH₂=CH₂'
    steps:
      - eq: '\text{HCOOH}: \quad (-1) + (+2) + (+1) = +2'
        op: 'Jedno $\text{C}-\text{H}$, podwójne $\text{C}=\text{O}$ i pojedyncze $\text{C}-\text{OH}$'
      - eq: '\text{CH}_2=\text{CH}_2: \quad 2 \cdot (-1) + 0 = -2'
        op: 'Każdy węgiel ma dwa $\text{C}-\text{H}$ i podwójne $\text{C}=\text{C}$'
    final: '\text{C w HCOOH: } +\text{II}; \quad \text{C w C}_2\text{H}_4: -\text{II}'
```

```reveal
title: 'Ćwiczenie 2 – Tylko utleniacz, tylko reduktor czy oba?'
prompt: 'Określ, jaką funkcję redoks (wyłącznie utleniacz, wyłącznie reduktor, czy zarówno utleniacz, jak i reduktor) może pełnić podkreślony pierwiastek w substancjach: a) $\text{NH}_3$ ($\text{N}$), b) $\text{HNO}_3$ ($\text{N}$), c) $\text{NaNO}_2$ ($\text{N}$), d) $\text{H}_2\text{S}$ ($\text{S}$), e) $\text{SO}_2$ ($\text{S}$), f) $\text{KMnO}_4$ ($\text{Mn}$).'
hint: 'Porównaj obliczony stopień utlenienia z minimalnym i maksymalnym stopniem możliwym dla danej grupy układu okresowego.'
answer: |
  - **a) $\text{NH}_3$ ($\text{N}^{-\text{III}}$)** – najniższy możliwy stopień azotu $\implies$ **wyłącznie reduktor**.
  - **b) $\text{HNO}_3$ ($\text{N}^{+\text{V}}$)** – najwyższy możliwy stopień azotu $\implies$ **wyłącznie utleniacz**.
  - **c) $\text{NaNO}_2$ ($\text{N}^{+\text{III}}$)** – stopień pośredni (między $-\text{III}$ a $+\text{V}$) $\implies$ **zarówno utleniacz, jak i reduktor**.
  - **d) $\text{H}_2\text{S}$ ($\text{S}^{-\text{II}}$)** – najniższy możliwy stopień siarki $\implies$ **wyłącznie reduktor**.
  - **e) $\text{SO}_2$ ($\text{S}^{+\text{IV}}$)** – stopień pośredni (między $-\text{II}$ a $+\text{VI}$) $\implies$ **zarówno utleniacz, jak i reduktor**.
  - **f) $\text{KMnO}_4$ ($\text{Mn}^{+\text{VII}}$)** – najwyższy możliwy stopień manganu $\implies$ **wyłącznie utleniacz**.
```

```reveal
title: 'Ćwiczenie 3 – Klasyfikacja reakcji: redoks zwykły, dysproporcjonowanie, synproporcjonowanie czy nie-redoks?'
prompt: 'Zaklasyfikuj każdą z poniższych reakcji i wskaż zmieniające się stopnie utlenienia: a) $\text{P}_4 + 3\text{NaOH} + 3\text{H}_2\text{O} \to 3\text{NaH}_2\text{PO}_2 + \text{PH}_3$, b) $\text{CaCO}_3 \xrightarrow{T} \text{CaO} + \text{CO}_2$, c) $2\text{H}_2\text{S} + \text{SO}_2 \to 3\text{S} + 2\text{H}_2\text{O}$, d) $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2$.'
hint: 'Sprawdź, czy ten sam pierwiastek jednocześnie zwiększa i zmniejsza stopień utlenienia (dysproporcjonowanie), czy dwa różne stopnie jednego pierwiastka zbiegają się w jeden pośredni (synproporcjonowanie).'
answer: |
  - **a) Dysproporcjonowanie**: fosfor zmienia stopień utlenienia z $0$ na $+\text{I}$ (w $\text{NaH}_2\text{PO}_2$) i jednocześnie na $-\text{III}$ (w $\text{PH}_3$).
  - **b) Reakcja NIE jest reakcją redoks**: $\text{Ca}$ ($+\text{II}$), $\text{C}$ ($+\text{IV}$) i $\text{O}$ ($-\text{II}$) zachowują niezmienione stopnie utlenienia.
  - **c) Synproporcjonowanie**: siarka z $-\text{II}$ (w $\text{H}_2\text{S}$) i z $+\text{IV}$ (w $\text{SO}_2$) przechodzi na wspólny stopień pośredni $0$ ($\text{S}$).
  - **d) Zwykła reakcja redoks**: $\text{Zn}$ utlenia się z $0$ na $+\text{II}$ (reduktor), a $\text{H}^+$ redukuje się z $+\text{I}$ na $0$ (utleniacz).
```

## Utrwalenie: dopasowania i fiszki

```match
title: 'Dopasuj substancję do roli redoks pierwiastka centralnego'
pairs:
  - left: '$\text{H}_2\text{S}$ ($\text{S}^{-\text{II}}$)'
    right: 'wyłącznie reduktor (najniższy stopień siarki)'
  - left: '$\text{SO}_2$ ($\text{S}^{+\text{IV}}$)'
    right: 'zarówno utleniacz, jak i reduktor'
  - left: 'stęż. $\text{H}_2\text{SO}_4$ ($\text{S}^{+\text{VI}}$)'
    right: 'wyłącznie utleniacz (najwyższy stopień siarki)'
  - left: '$\text{KMnO}_4$ ($\text{Mn}^{+\text{VII}}$)'
    right: 'wyłącznie utleniacz (najwyższy stopień manganu)'
  - left: '$\text{H}_2\text{O}_2$ ($\text{O}^{-\text{I}}$)'
    right: 'zarówno utleniacz, jak i reduktor (może też dysproporcjonować)'
  - left: '$\text{NH}_3$ ($\text{N}^{-\text{III}}$)'
    right: 'wyłącznie reduktor (najniższy stopień azotu)'
```

```flashcards
title: 'Fiszki – wyjątki stopni utlenienia i pojęcia redoks'
cards:
  - front: 'Stopień utlenienia tlenu w $\text{OF}_2$'
    back: '$+\text{II}$ (fluor ma zawsze $-\text{I}$)'
  - front: 'Stopień utlenienia wodoru w $\text{NaH}$ i $\text{CaH}_2$'
    back: '$-\text{I}$ (wodorki jonowe metali)'
  - front: 'Stopień utlenienia tlenu w $\text{H}_2\text{O}_2$ i $\text{Na}_2\text{O}_2$'
    back: '$-\text{I}$ (nadtlenki z mostkiem $-\text{O}-\text{O}-$)'
  - front: 'Różnica między dysproporcjonowaniem a synproporcjonowaniem'
    back: 'Dysproporcjonowanie: $1 \text{ stopień} \to \text{wyższy} + \text{niższy}$ (np. $\text{Cl}_2 + \text{NaOH}$). Synproporcjonowanie: $\text{niższy} + \text{wyższy} \to 1 \text{ pośredni}$ (np. $\text{H}_2\text{S} + \text{SO}_2 \to \text{S}$).'
  - front: 'Czy reduktor ulega utlenianiu, czy redukcji?'
    back: 'Reduktor oddaje elektrony, więc sam ulega **utlenianiu** (jego stopień utlenienia rośnie).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – stopnie utlenienia, utleniacz, reduktor i dysproporcjonowanie'
questions:
  - question: 'W którym z poniższych związków tlen ma stopień utlenienia różny od $-\text{II}$?'
    options:
      - text: '$\text{KMnO}_4$'
        feedback: 'W $\text{KMnO}_4$ tlen ma typowy stopień utlenienia $-\text{II}$, a mangan $+\text{VII}$.'
      - text: '$\text{CrO}_3$'
        feedback: 'To tlenek chromu(VI) – tlen ma tu stopień $-\text{II}$.'
      - text: '$\text{Na}_2\text{O}_2$'
        correct: true
      - text: '$\text{MnO}_2$'
        feedback: 'W tlenku manganu(IV) mangan ma $+\text{IV}$, a tlen $-\text{II}$.'
    explanation: 'Sód leży w 1. grupie i ma zawsze $+\text{I}$, więc w $\text{Na}_2\text{O}_2$ mamy $2 \cdot (+1) + 2x = 0 \implies x = -1$ (nadtlenek sodu).'
  - question: 'Jakie są stopnie utlenienia atomów węgla w cząsteczce etanolu $\text{CH}_3-\text{CH}_2-\text{OH}$?'
    options:
      - text: 'Oba atomy węgla mają stopień utlenienia $-\text{II}$.'
        feedback: '$-\text{II}$ to jedynie **średni** stopień utlenienia obu atomów węgla, ale strukturalnie mają różne otoczenie!'
      - text: 'Grupa $-\text{CH}_3$: $-\text{III}$; grupa $-\text{CH}_2\text{OH}$: $-\text{I}$.'
        correct: true
      - text: 'Grupa $-\text{CH}_3$: $+\text{III}$; grupa $-\text{CH}_2\text{OH}$: $+\text{I}$.'
        feedback: 'Węgiel jest bardziej elektroujemny od wodoru, więc wiązania $\text{C}-\text{H}$ dają ujemny wkład dla węgla.'
      - text: 'Grupa $-\text{CH}_3$: $-\text{IV}$; grupa $-\text{CH}_2\text{OH}$: $0$.'
        feedback: 'Wiązanie $\text{C}-\text{C}$ daje wkład $0$, a nie $-1$.'
    explanation: 'Dla $-\text{CH}_3$: $3 \cdot (-1) + 0 = -3$ ($-\text{III}$). Dla $-\text{CH}_2\text{OH}$: $2 \cdot (-1) + 0 + (+1) = -1$ ($-\text{I}$).'
  - question: 'Która z poniższych reakcji jest reakcją dysproporcjonowania?'
    options:
      - text: '$2\text{H}_2\text{S} + \text{SO}_2 \longrightarrow 3\text{S} + 2\text{H}_2\text{O}$'
        feedback: 'To synproporcjonowanie – dwa różne stopnie siarki ($-\text{II}$ i $+\text{IV}$) przechodzą w jeden stopień pośredni ($0$).'
      - text: '$2\text{NO}_2 + \text{H}_2\text{O} \longrightarrow \text{HNO}_2 + \text{HNO}_3$'
        correct: true
      - text: '$2\text{CrO}_4^{2-} + 2\text{H}^+ \rightleftharpoons \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}$'
        feedback: 'To nie jest w ogóle reakcja redoks (chrom ma $+\text{VI}$ po obu stronach).'
      - text: '$\text{Cu} + 2\text{Ag}^+ \longrightarrow \text{Cu}^{2+} + 2\text{Ag}$'
        feedback: 'To klasyczna reakcja redoks między dwoma różnymi pierwiastkami.'
    explanation: 'W reakcji $2\text{NO}_2 + \text{H}_2\text{O} \to \text{HNO}_2 + \text{HNO}_3$ azot ze stopnia $+\text{IV}$ przechodzi jednocześnie na niższy stopień $+\text{III}$ oraz wyższy $+\text{V}$.'
  - question: 'Który z poniższych zestawów zawiera WYŁĄCZNIE substancje, w których zaznaczony pierwiastek może pełnić zarówno rolę utleniacza, jak i reduktora?'
    options:
      - text: '$\text{SO}_2$ ($\text{S}$), $\text{NaNO}_2$ ($\text{N}$), $\text{MnO}_2$ ($\text{Mn}$)'
        correct: true
      - text: '$\text{H}_2\text{S}$ ($\text{S}$), $\text{HNO}_3$ ($\text{N}$), $\text{KMnO}_4$ ($\text{Mn}$)'
        feedback: 'Wszystkie trzy są na skrajnych stopniach utlenienia ($\text{S}^{-\text{II}}$ tylko reduktor, $\text{N}^{+\text{V}}$ i $\text{Mn}^{+\text{VII}}$ tylko utleniacze).'
      - text: '$\text{H}_2\text{SO}_4$ ($\text{S}$), $\text{SO}_2$ ($\text{S}$), $\text{NH}_3$ ($\text{N}$)'
        feedback: '$\text{S}^{+\text{VI}}$ jest tylko utleniaczem, a $\text{N}^{-\text{III}}$ tylko reduktorem.'
      - text: '$\text{K}_2\text{Cr}_2\text{O}_7$ ($\text{Cr}$), $\text{NaCl}$ ($\text{Cl}$), $\text{KMnO}_4$ ($\text{Mn}$)'
        feedback: '$\text{Cr}^{+\text{VI}}$ i $\text{Mn}^{+\text{VII}}$ są tylko utleniaczami, a $\text{Cl}^{-\text{I}}$ tylko reduktorem.'
    explanation: 'W $\text{SO}_2$ ($\text{S}^{+\text{IV}}$), $\text{NaNO}_2$ ($\text{N}^{+\text{III}}$) i $\text{MnO}_2$ ($\text{Mn}^{+\text{IV}}$) pierwiastki stoją na pośrednich stopniach utlenienia, więc mogą zarówno przyjmować, jak i oddawać elektrony.'
  - question: 'W reakcji $2\text{FeCl}_3 + \text{H}_2\text{S} \longrightarrow 2\text{FeCl}_2 + \text{S}\downarrow + 2\text{HCl}$ wskaż poprawne przyporządkowanie utleniacza i procesu utleniania:'
    options:
      - text: 'Utleniacz: $\text{H}_2\text{S}$; utlenianie: $\text{Fe}^{3+} \to \text{Fe}^{2+}$.'
        feedback: 'Żelazo zmniejsza stopień utlenienia z $+\text{III}$ do $+\text{II}$, więc ulega **redukcji** (jest utleniaczem), a nie utlenianiu.'
      - text: 'Utleniacz: $\text{FeCl}_3$ ($\text{Fe}^{3+}$); utlenianie: $\text{S}^{-\text{II}} \to \text{S}^0$.'
        correct: true
      - text: 'Utleniacz: $\text{Cl}^-$; utlenianie: $\text{H}^+ \to \text{H}^+$.'
        feedback: 'Ani chlor, ani wodór nie zmieniają stopnia utlenienia w tej reakcji.'
      - text: 'Utleniacz: $\text{FeCl}_2$; utlenianie: $\text{S}^0 \to \text{S}^{-\text{II}}$.'
        feedback: 'Utleniacz i reduktor to zawsze substraty, a nie produkty reakcji.'
    explanation: '$\text{Fe}^{3+}$ pobiera elektron ($\text{Fe}^{3+} + e^- \to \text{Fe}^{2+}$), więc $\text{FeCl}_3$ jest utleniaczem; równocześnie $\text{S}^{-\text{II}}$ oddaje $2$ elektrony, ulegając utlenieniu do wolnej siarki $\text{S}^0$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Stopnie utlenienia i podstawy redoks – checklista maturalna'
text: |
  - **Stopień utlenienia** wyznaczaj według ścisłej hierarchii reguł: pierwiastki wolne $= 0$, fluor $= -\text{I}$, gr. 1 $= +\text{I}$, gr. 2 $= +\text{II}$, $\text{Al} = +\text{III}$, wodór $= +\text{I}$ (wyjątek: wodorki metali $-\text{I}$), tlen $= -\text{II}$ (wyjątki: $\text{OF}_2 \to +\text{II}$, nadtlenki $\to -\text{I}$, ponadtlenki $\to -\frac{1}{2}$).
  - W **związkach organicznych** stopień utlenienia konkretnego atomu węgla licz ze wzoru strukturalnego: $\text{C}-\text{C}$ daje $0$, każde $\text{C}-\text{H}$ daje $-1$, a każde wiązanie z bardziej elektroujemnym atomem ($\text{O}, \text{N}, \text{Cl}$) daje $+1$.
  - **Najwyższy** stopień utlenienia oznacza wyłącznie **utleniacz**, **najniższy** – wyłącznie **reduktor**, a **pośredni** – możliwość działania zarówno jako utleniacz, jak i reduktor (oraz dysproporcjonowania).
  - W **dysproporcjonowaniu** jeden stopień rozszczepia się na wyższy i niższy (np. $\text{Cl}_2 + \text{NaOH}$, $\text{NO}_2 + \text{H}_2\text{O}$), a w **synproporcjonowaniu** dwa różne stopnie zbiegają się w jeden pośredni (np. $2\text{H}_2\text{S} + \text{SO}_2 \to 3\text{S} + 2\text{H}_2\text{O}$).
```
