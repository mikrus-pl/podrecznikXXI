---
title: "Estry: estryfikacja Fischera, równowaga chemiczna oraz hydroliza kwasowa i zasadowa"
requirements: ["XVII.1", "XVII.2", "XVII.3", "XVII.4", "XVII.9"]
minutes: 50
status: recenzja
goals:
  - 'rozpoznasz wiązanie estrowe w estrach kwasów karboksylowych i nieorganicznych, nadasz im nazwy systematyczne i zwyczajowe oraz zapiszesz izomery funkcyjne dla wzoru $\text{C}_n\text{H}_{2n}\text{O}_2$,'
  - 'wyjaśnisz mechanizm estryfikacji Fischera (w tym dowód z izotopem $^{18}\text{O}$) oraz podwójną rolę stężonego kwasu siarkowego(VI),'
  - 'zapiszesz wyrażenie na stałą równowagi estryfikacji $K$ (z uwzględnieniem wody!), obliczysz wydajność reakcji i zaplanujesz sposób przesunięcia stanu równowagi,'
  - 'porównasz przebieg odwracalnej hydrolizy kwasowej z nieodwracalną hydrolizą zasadową (zmydlaniem) estrów.'
keywords: [estry, wiązanie estrowe, estryfikacja Fischera, izotop O-18, stała równowagi estryfikacji, hydroliza kwasowa, hydroliza zasadowa, zmydlanie, izomeria funkcyjna, woski]
---

## Dlaczego bez sztuczki z równowagą jedna trzecia substratów zawsze się marnuje?

Kiedy w 1862 roku Marcelin Berthelot i Léon Péan de Saint-Gilles zmieszali $1\ \text{mol}$ bezwodnego kwasu octowego z $1\ \text{molem}$ czystego etanolu, odkryli coś zdumiewającego: choćby mieszaninę ogrzewać przez tygodnie, nigdy nie powstaje więcej niż $\frac{2}{3}\ \text{mola}$ octanu etylu. A gdy zmieszali $1\ \text{mol}$ octanu etylu z $1\ \text{molem}$ wody, reakcja biegła wstecz i zatrzymywała się w dokładnie tym samym miejscu – gdy w naczyniu pozostało $\frac{2}{3}\ \text{mola}$ estru!

To historyczne doświadczenie doprowadziło do sformułowania prawa działania mas i pojęcia **równowagi dynamicznej**. W tej lekcji połączysz chemię organiczną z obliczeniami równowagowymi ze stałej $K$, poznasz elegancki dowód izotopowy mechanizmu estryfikacji oraz dowiesz się, jak jednym ruchem zamienić odwracalną hydrolizę w proces biegnący w $100\%$ do końca.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć podstawy nazewnictwa estrów, lotności lub izomerii konstytucyjnej, wybierz jedną z poniższych kart.'
tabs:
  - label: 'Estry i zapachy owoców'
    text: 'Estry nie tworzą między sobą wiązań wodorowych, dlatego są lotniejsze od kwasów karboksylowych o podobnej masie molowej.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/estry-zapachy-natury-i-reakcja-estryfikacji
    linkLabel: 'Wróć do estrów (klasa III podst.)'
  - label: 'Izomeria konstytucyjna'
    text: 'Kwas karboksylowy i ester o tej samej liczbie atomów węgla ($n \ge 2$) są **izomerami funkcyjnymi** o wzorze $\text{C}_n\text{H}_{2n}\text{O}_2$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do izomerii konstytucyjnej (klasa II)'
  - label: 'Pierwsze równania estryfikacji'
    text: 'Przypomnij sobie prosty schemat łączenia kwasu karboksylowego z alkoholem i rozpoznawania grup estrowych.'
    link: /lekcja/pp2025-sp-8-chemia/estry
    linkLabel: 'Wróć do podstaw estryfikacji'
```

## Budowa, nazewnictwo i izomeria funkcyjna estrów

**Estry** to pochodne kwasów (karboksylowych lub tlenowych kwasów nieorganicznych) oraz alkoholi (lub fenoli), w których atom wodoru grupy $-\text{OH}$ kwasu został zastąpiony grupą węglowodorową $\text{R}_2-$.

Estry kwasów karboksylowych mają wzór ogólny $\text{R}_1-\text{COO}-\text{R}_2$ (gdzie $\text{R}_1$ może być atomem wodoru jak w mrówczanach albo grupą węglowodorową, natomiast $\text{R}_2$ jest zawsze grupą węglowodorową). Charakterystycznym fragmentem jest **grupa estrowa** $-\text{C}(=\text{O})-\text{O}-$ z **wiązaniem estrowym** między węglem karbonylowym (hybrydyzacja $\text{sp}^2$) a atomem tlenu połączonym z $\text{R}_2$.

### Jak poprawnie nazywać i rozpoznawać estry?

Nazwa każdego estru składa się z dwóch członów:
1. **Nazwa reszty kwasowej** z końcówką **`-an`** (systematyczna: *metanian*, *etanian*, *propanian*, *butanian*, *benzoesan*; zwyczajowa: *mrówczan*, *octan*, *maślan*).
2. **Nazwa grupy alkilowej (lub arylowej) z alkoholu** w dopełniaczu (*metylu*, *etylu*, *propylu*, *izopropylu*, *fenylu*).

```callout
kind: uwaga
title: 'Pułapka maturalna: odwrócony zapis wzoru estru!'
text: |
  Na maturze wzór estru bywa zapisywany „od prawej do lewej”, np. $\text{CH}_3\text{CH}_2\text{OOCCH}_3$ zamiast $\text{CH}_3\text{COOCH}_2\text{CH}_3$. **Zawsze odszukaj atom węgla grupy karbonylowej $\text{C}=\text{O}$!** Fragment po stronie $\text{C}=\text{O}$ pochodzi od **kwasu**, a fragment po stronie pojedynczo związanego tlenu $-\text{O}-$ pochodzi od **alkoholu**. Zatem zarówno $\text{CH}_3\text{COOC}_2\text{H}_5$, jak i $\text{C}_2\text{H}_5\text{OOCCH}_3$ to dokładnie ten sam związek – **octan etylu**.
```

### Estry kwasów nieorganicznych

Estry powstają także w reakcji alkoholi z nieorganicznymi kwasami tlenowymi (np. $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_4$):
- **azotan(V) etylu:** $\text{C}_2\text{H}_5\text{OH} + \text{HNO}_3 \xrightarrow{\text{stęż. H}_2\text{SO}_4} \text{C}_2\text{H}_5\text{ONO}_2 + \text{H}_2\text{O}$;
- **triazotan(V) glicerolu** (zwany potocznie i myląco *nitrogliceryną* – mimo że to **ester** kwasu azotowego(V), a nie związek nitrowy, bo atom azotu łączy się z węglem przez mostek tlenowy $-\text{O}-\text{NO}_2$!):

$$
\text{CH}_2(\text{OH})-\text{CH(OH)}-\text{CH}_2(\text{OH}) + 3\text{HNO}_3 \xrightarrow{\text{stęż. H}_2\text{SO}_4} \text{CH}_2(\text{ONO}_2)-\text{CH(ONO}_2)-\text{CH}_2(\text{ONO}_2) + 3\text{H}_2\text{O}
$$

- **estry kwasu fosforowego(V)** pełnią fundamentalną rolę w biochemii – tworzą szkielet kwasów nukleinowych (DNA, RNA) oraz cząsteczki przenośnika energii ATP.

### Izomeria funkcyjna estrów i kwasów karboksylowych

Nasycone monokarboksylowe kwasy i nasycone estry o pojedynczej grupie estrowej spełniają ten sam wzór ogólny **$\text{C}_n\text{H}_{2n}\text{O}_2$** ($n \ge 2$). Liczba izomerów szybko rośnie:
- dla **$\text{C}_2\text{H}_4\text{O}_2$**: $1$ kwas (kwas octowy) + $1$ ester (mrówczan metylu $\text{HCOOCH}_3$);
- dla **$\text{C}_3\text{H}_6\text{O}_2$**: $1$ kwas (kwas propanowy) + $2$ estry (mrówczan etylu $\text{HCOOC}_2\text{H}_5$, octan metylu $\text{CH}_3\text{COOCH}_3$);
- dla **$\text{C}_4\text{H}_8\text{O}_2$**: $2$ kwasy (butanowy, 2-metylopropanowy) + **$4$ estry** (mrówczan propylu, mrówczan izopropylu, octan etylu, propanian metylu).

## Mechanizm estryfikacji Fischera, dowód izotopowy i rola stężonego H₂SO₄

**Obowiązkowe doświadczenie laboratoryjne: otrzymywanie octanu etylu.** W probówce miesza się jednakowe objętości bezwodnego kwasu octowego i etanolu, ostrożnie dodaje kilka kropli stężonego $\text{H}_2\text{SO}_4$ i ogrzewa w łaźni wodnej ($70\text{--}80\,^\circ\text{C}$). Po wylaniu zawartości do zlewki z zimnym roztworem $\text{Na}_2\text{CO}_3$ (który zobojętnia nieprzereagowany kwas) na powierzchni wody oddziela się oleista warstwa octanu etylu (gęstość $0{,}90\ \text{g/cm}^3 < 1{,}00\ \text{g/cm}^3$) o charakterystycznym owocowo-zmywaczowym zapachu.

Kluczowe pytanie mechanistyczne brzmiało przez lata: z której cząsteczki pochodzi atom tlenu wchodzący w skład cząsteczki wody? Odpowiedź przyniosło eleganckie **doświadczenie izotopowe**: przeprowadzono estryfikację kwasu karboksylowego z alkoholem znakowanym cięższym, stabilnym izotopem tlenu **$^{18}\text{O}$** ($\text{R}_2-^{18}\text{OH}$). Analiza spektrometryczna wykazała, że **cały izotop $^{18}\text{O}$ znalazł się w estrze**, natomiast woda zawierała wyłącznie zwykły tlen $^{16}\text{O}$!

$$
\text{R}_1-\text{C}(=\text{O})-\mathbf{\text{OH}} + \mathbf{\text{H}}-^{18}\text{O}-\text{R}_2 \xrightleftharpoons{\text{stęż. H}_2\text{SO}_4,\ T} \text{R}_1-\text{C}(=\text{O})-^{18}\text{O}-\text{R}_2 + \text{H}_2\text{O}
$$

To ostateczny dowód, że w estryfikacji Fischera **od kwasu odrywa się cała grupa $-\text{OH}$, a od alkoholu wyłącznie atom wodoru $-\text{H}$**. Sprawdź to na żywo w scenie interaktywnej z włączonym znacznikiem izotopowym!

```scene
model: chemia/estryfikacja-kwas-i-alkohol
title: 'Mechanizm estryfikacji Fischera i dowód z izotopem ¹⁸O'
caption: 'Wybierz kwas, alkohol i etap reakcji. Znacznik ¹⁸O oznacza atom tlenu alkoholu – śledź, gdzie trafia po powstaniu estru. Wzory są płaskie, reszty R₁ i R₂ zapisane w ramkach.'
height: 480
params: { kwas: octowy, alkohol: etanol, izotop: true }
controls:
  - id: kwas
    label: 'Kwas karboksylowy'
    type: choice
    value: octowy
    options:
      - { value: mrowkowy, label: 'mrówkowy' }
      - { value: octowy, label: 'octowy' }
      - { value: propanowy, label: 'propanowy' }
      - { value: maslowy, label: 'masłowy' }
  - id: alkohol
    label: 'Alkohol'
    type: choice
    value: etanol
    options:
      - { value: metanol, label: 'metanol' }
      - { value: etanol, label: 'etanol' }
      - { value: propanol, label: 'propan-1-ol' }
  - id: etap
    label: 'Etap reakcji'
    type: choice
    value: 0
    options: [{ value: 0, label: 'substraty' }, { value: 1, label: 'co odchodzi' }, { value: 2, label: 'ester i woda' }]
  - { id: izotop, label: 'Oznacz tlen alkoholu (¹⁸O)', type: toggle, value: true }
steps:
  - title: 'Substraty ze znakowanym tlenem alkoholu'
    text: 'Kwas octowy spotyka etanol, w którego grupie $-\text{OH}$ tlen zastąpiono ciężkim izotopem $^{18}\text{O}$.'
    state: { kwas: octowy, alkohol: etanol, etap: 0, izotop: true, nazwa: true }
  - title: 'Które wiązania pękają?'
    text: 'Od kwasu odłącza się cała grupa $-\text{OH}$ (z tlenem $^{16}\text{O}$), a od alkoholu wyłącznie atom wodoru. Tlen $^{18}\text{O}$ zostaje przy reszcie alkilowej alkoholu!'
    state: { kwas: octowy, alkohol: etanol, etap: 1, izotop: true, nazwa: true }
  - title: 'Tlen ¹⁸O wchodzi do cząsteczki estru'
    text: 'Atom tlenu $^{18}\text{O}$ z alkoholu łączy się z atomem węgla karbonylowego kwasu, tworząc **wiązanie estrowe**. Powstająca cząsteczka wody zawiera zwykły tlen z kwasu.'
    state: { kwas: octowy, alkohol: etanol, etap: 2, izotop: true, nazwa: true }
  - title: 'Ta sama droga wstecz – hydroliza'
    text: 'W nadmiarze wody, wobec jonów $\text{H}^+$, reakcja biegnie w lewo: woda rozcina wiązanie estrowe dokładnie w tym samym miejscu, a tlen $^{18}\text{O}$ wraca do cząsteczki alkoholu. W naczyniu obie reakcje biegną jednocześnie – dlatego ustala się stan równowagi, a nie całkowite przereagowanie.'
    state: { kwas: octowy, alkohol: etanol, etap: 0, izotop: true, nazwa: true }
  - title: 'Twoja kolej – nazwij inny ester'
    text: 'Teraz kwas **masłowy** i **etanol**. Przejdź przez etapy i podaj nazwę zwyczajową oraz systematyczną powstającego estru. Gdzie znajdzie się atom $^{18}\text{O}$?'
    state: { kwas: maslowy, alkohol: etanol, etap: 1, izotop: true, nazwa: false }
parts:
  - id: reszta-kwasowa
    name: 'Fragment pochodzący z kwasu'
    text: 'Reszta acylowa $\text{R}_1-\text{C}(=\text{O})-$ zachowuje się w całości w cząsteczce estru.'
  - id: grupa-oh
    name: 'Grupa –OH kwasu'
    text: 'Odłącza się od węgla karbonylowego i tworzy cząsteczkę wody.'
  - id: wodor-alkoholu
    name: 'Atom H alkoholu'
    text: 'Łączy się z grupą $-\text{OH}$ kwasu w cząsteczkę $\text{H}_2\text{O}$.'
  - id: reszta-alkoholu
    name: 'Fragment alkoksylowy –O–R₂'
    text: 'Zawiera izotop $^{18}\text{O}$ – wchodzi w całości do cząsteczki estru.'
  - id: grupa-estrowa
    name: 'Grupa estrowa –COO–'
    text: 'Brak wiązań $\text{O}-\text{H}$ sprawia, że estry nie tworzą wiązań wodorowych między sobą.'
  - id: woda
    name: 'Woda'
    text: 'Produkt uboczny, który wchodzi do wyrażenia na stałą równowagi $K$ estryfikacji!'
  - id: rownanie
    name: 'Równanie równowagowe'
    text: 'Podwójna strzałka $\rightleftharpoons$ podkreśla odwracalność estryfikacji w środowisku kwasowym.'
```

```callout
kind: zapamietaj
title: 'Podwójna rola stężonego kwasu siarkowego(VI) w estryfikacji'
text: |
  1. **Katalizator kwasowy** (dostarcza jonów $\text{H}^+$): protonuje tlen karbonylowy kwasu, ułatwiając atak nukleofilowy cząsteczki alkoholu – obniża energię aktywacji i znacznie **przyspiesza** osiągnięcie stanu równowagi (nie zmienia jednak wartości stałej $K$!).
  2. **Czynnik higroskopijny (odwadniający):** wiąże powstającą w reakcji wodę (tworzy hydraty $\text{H}_2\text{SO}_4 \cdot n\text{H}_2\text{O}$), zmniejszając jej stężenie w mieszaninie reakcyjnej. Zgodnie z **regułą Le Chateliera-Brauna** przesuwa to stan równowagi w stronę produktów i **zwiększa wydajność estru**.
```

## Stała równowagi estryfikacji K i przesuwanie stanu równowagi

Estryfikacja Fischera jest klasyczną **reakcją odwracalną**:

$$
\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \xrightleftharpoons{\text{H}^+,\ T} \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}
$$

```callout
kind: uwaga
title: 'Najczęstszy błąd na maturze: woda JEST w wyrażeniu na stałą K estryfikacji!'
text: 'W reakcjach dysocjacji czy hydrolizy soli w rozcieńczonych roztworach wodnych pomijamy $[\text{H}_2\text{O}]$, bo woda jest rozpuszczalnikiem w ogromnym nadmiarze. **Estryfikacja nie zachodzi w roztworze wodnym!** Mieszamy bezwodny kwas i alkohol, więc woda jest równorzędnym produktem, którego ilość zmienia się drastycznie od zera – **dlatego $[\text{H}_2\text{O}]$ MUSI znaleźć się w liczniku stałej równowagi $K$!**'
```

Wyrażenie na stałą równowagi estryfikacji ma postać:

$$
K = \frac{[\text{CH}_3\text{COOC}_2\text{H}_5]\cdot[\text{H}_2\text{O}]}{[\text{CH}_3\text{COOH}]\cdot[\text{C}_2\text{H}_5\text{OH}]} = \frac{\frac{n_{\text{ester}}}{V}\cdot\frac{n_{\text{H}_2\text{O}}}{V}}{\frac{n_{\text{kwas}}}{V}\cdot\frac{n_{\text{alkohol}}}{V}} = \frac{n_{\text{ester}}\cdot n_{\text{H}_2\text{O}}}{n_{\text{kwas}}\cdot n_{\text{alkohol}}}
$$

Ponieważ suma współczynników stechiometrycznych po obu stronach równania jest jednakowa ($1 + 1 = 1 + 1$), całkowita objętość mieszaniny $V$ skraca się całkowicie! W zadaniach ze stałą równowagi estryfikacji możesz więc liczyć **bezpośrednio na liczbach moli**. Dla reakcji kwasu octowego z etanolem stała równowagi wynosi **$K = 4$** (a ponieważ efekt cieplny estryfikacji jest bliski zeru, $\Delta H \approx 0$, zmiana temperatury praktycznie nie zmienia $K$, lecz jedynie przyspiesza dojście do równowagi).

### Jak zwiększyć wydajność estryfikacji (reguła przekory)?

| Działanie w układzie | Skutek dla stanu równowagi | Czy zmienia się stała $K$? |
| :--- | :--- | :--- |
| Dodanie **nadmiaru tańszego substratu** (kwasu lub alkoholu) | Przesuwa równowagę w prawo (rośnie wydajność względem substratu w niedomiarze) | Nie |
| **Odbieranie wody** (stęż. $\text{H}_2\text{SO}_4$, destylacja azeotropowa, sita molekularne) | Przesuwa równowagę w prawo (rośnie ilość estru) | Nie |
| **Oddestylowywanie lotnego estru** w trakcie reakcji | Przesuwa równowagę w prawo (ester ma często najniższą $T_w$!) | Nie |
| Dodanie dużego **nadmiaru wody** | Przesuwa równowagę w lewo (zachodzi hydroliza estru!) | Nie |
| Zastosowanie samego katalizatora (np. suchego gazowego $\text{HCl}$) | **Nie zmienia położenia równowagi** – jedynie skraca czas jej osiągania | Nie |

## Hydroliza kwasowa a hydroliza zasadowa (zmydlanie)

Rozkład estru pod wpływem wody (lub jonów $\text{OH}^-$) nazywamy **hydrolizą estru**. Na maturze rozszerzonej musisz bezbłędnie odróżniać dwa warianty tego procesu:

1. **Hydroliza kwasowa** (ogrzewanie estru z nadmiarem wody wobec kwasu np. $\text{H}_2\text{SO}_4$ lub $\text{HCl}$): jest procesem **odwracalnym** (dokładną odwrotnością estryfikacji Fischera), prowadzącym do wolnego kwasu karboksylowego i alkoholu:

$$
\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightleftharpoons{\text{H}^+,\ T} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}
$$

2. **Hydroliza zasadowa – zmydlanie** (ogrzewanie estru z wodnym roztworem mocnej zasady $\text{NaOH}$ lub $\text{KOH}$): jest procesem **nieodwracalnym** (biegnie ze $100\%$ wydajnością!):

$$
\begin{aligned}
\text{CH}_3\text{COOC}_2\text{H}_5 + \text{NaOH} &\xrightarrow{T} \text{CH}_3\text{COONa} + \text{C}_2\text{H}_5\text{OH} \\
\text{CH}_3\text{COOC}_2\text{H}_5 + \text{OH}^- &\xrightarrow{T} \text{CH}_3\text{COO}^- + \text{C}_2\text{H}_5\text{OH}
\end{aligned}
$$

**Dlaczego hydroliza zasadowa jest nieodwracalna?** Powstający w trakcie rozpadu estru kwas karboksylowy zostaje natychmiast i nieodwracalnie zobojętniony przez mocną zasadę $\text{OH}^-$ do trwałego, zdelokalizowanego **anionu karboksylanowego $\text{RCOO}^-$**. Ładunek ujemny anionu, rozłożony na oba atomy tlenu, sprawia, że jego atom węgla nie przyciąga już wolnej pary elektronowej tlenu alkoholu – anion nie ulega estryfikacji i droga powrotna jest całkowicie zamknięta! (Jeśli chcesz odzyskać wolny kwas karboksylowy, musisz po zakończeniu zmydlania zakwasić mieszaninę np. kwasem solnym.)

### Właściwości fizyczne i zastosowania estrów

- **Niższe estry** są bezbarwnymi, lotnymi cieczami, słabo rozpuszczalnymi w wodzie, o gęstości mniejszej od wody i przyjemnych zapachach owocowych (np. octan izoamylu – banany, maślan etylu – ananas, octan oktylu – pomarańcze). Stosuje się je jako aromaty spożywcze, składniki perfum oraz doskonałe rozpuszczalniki organiczne (np. octan etylu w zmywaczach do paznokci, klejach i farbach).
- **Woski naturalne** (np. wosk pszczeli, lanolina, wosk karnauba) to stałe estry **wyższych kwasów tłuszczowych i wyższych alkoholi monohydroksylowych** (np. palmitynian mirycylu $\text{C}_{15}\text{H}_{31}\text{COOC}_{30}\text{H}_{61}$). Tworzą wodoodporną warstwę ochronną na liściach, owocach i piórach ptaków oraz służą do produkcji kosmetyków, maści, świec i past nabłyszczających.

## Wyprowadzenia i przykłady maturalne

```derivation
title: 'Przykład 1 – Obliczenie wydajności estryfikacji dla stosunku molowego 1 : 1 (K = 4)'
intro: 'Zmieszano $1{,}0\ \text{mol}$ bezwodnego kwasu octowego i $1{,}0\ \text{mol}$ bezwodnego etanolu w obecności śladowej ilości katalizatora kwasowego. Stała równowagi tej reakcji wynosi $K = 4$. Oblicz skład mieszaniny w stanie równowagi oraz wydajność estryfikacji.'
task: 'n_{\text{równow.}},\ W =\ ? \quad \text{dla}\ n_0(\text{kwas}) = 1{,}0\ \text{mol},\ n_0(\text{alkohol}) = 1{,}0\ \text{mol},\ K = 4'
idea: 'Oznacz przez $x$ liczbę moli powstałego estru (i wody), zapisz ilości równowagowe w tabeli i rozwiąż równanie $K = \frac{x^2}{(1 - x)^2} = 4$ przez spierwiastkowanie obu stron.'
steps:
  - label: 'Bilans moli w stanie równowagi'
    text: 'Z każdego $1\ \text{mola}$ przereagowanego kwasu i alkoholu powstaje $x\ \text{moli}$ estru i $x\ \text{moli}$ wody:'
    eq: 'n_{\text{kwas}} = 1{,}0 - x, \quad n_{\text{alkohol}} = 1{,}0 - x, \quad n_{\text{ester}} = x, \quad n_{\text{H}_2\text{O}} = x'
    op: 'Podstawiamy liczby moli do wyrażenia na stałą równowagi $K$'
    why: 'Objętość mieszaniny $V$ skraca się w ułamku, ponieważ po obu stronach równania stoją po $2$ mole cząsteczek.'
  - eq: 'K = \frac{x \cdot x}{(1{,}0 - x)(1{,}0 - x)} = \frac{x^2}{(1{,}0 - x)^2} = 4'
    op: 'Pierwiastkujemy obie strony (ponieważ $0 < x < 1{,}0$, oba wyrażenia są dodatnie)'
  - eq: '\frac{x}{1{,}0 - x} = 2 \implies x = 2{,}0 - 2x \implies 3x = 2{,}0'
    op: 'Wyznaczamy $x$ oraz wydajność procentową $W$'
  - eq: 'x = \frac{2}{3}\ \text{mol} \approx 0{,}667\ \text{mol}, \qquad W = \frac{0{,}667\ \text{mol}}{1{,}0\ \text{mol}} \cdot 100\% = 66{,}7\%'
final: 'n(\text{ester}) = n(\text{H}_2\text{O}) = 0{,}667\ \text{mol}, \quad n(\text{kwas}) = n(\text{alkohol}) = 0{,}333\ \text{mol}, \quad W = 66{,}7\%'
```

```derivation
title: 'Przykład 2 – Ile nadmiaru etanolu potrzeba, aby osiągnąć wydajność 80%?'
intro: 'Ile moli etanolu należy zmieszać z $1{,}00\ \text{mol}$ kwasu octowego ($K = 4$), aby w stanie równowagi przereagowało dokładnie $80{,}0\%$ użytego kwasu octowego?'
task: 'n_0(\text{C}_2\text{H}_5\text{OH}) = a =\ ? \quad \text{dla}\ W = 80{,}0\%,\ K = 4'
idea: 'Skoro przereagowało $80{,}0\%$ z $1{,}00\ \text{mola}$ kwasu, to w stanie równowagi znasz dokładnie $x = 0{,}80\ \text{mol}$ – jedyną niewiadomą w wyrażeniu na $K$ jest początkowa liczba moli etanolu $a$!'
steps:
  - label: 'Skład mieszaniny w stanie równowagi dla x = 0,80 mol'
    eq: 'n_{\text{ester}} = 0{,}80\ \text{mol}, \quad n_{\text{H}_2\text{O}} = 0{,}80\ \text{mol}, \quad n_{\text{kwas}} = 1{,}00 - 0{,}80 = 0{,}20\ \text{mol}, \quad n_{\text{alkohol}} = a - 0{,}80'
    op: 'Podstawiamy do równania stałej równowagi $K = 4$'
  - eq: '\frac{0{,}80 \cdot 0{,}80}{0{,}20 \cdot (a - 0{,}80)} = 4'
    op: 'Upraszczamy ułamek po lewej stronie ($\frac{0{,}64}{0{,}20} = 3{,}2$)'
  - eq: '\frac{3{,}2}{a - 0{,}80} = 4 \implies a - 0{,}80 = \frac{3{,}2}{4} = 0{,}80'
    op: 'Dodajemy $0{,}80$ do obu stron'
  - eq: 'a = 1{,}60\ \text{mol}'
final: 'n_0(\text{C}_2\text{H}_5\text{OH}) = 1{,}60\ \text{mol}'
result: 'Wystarczy użyć $60\%$ nadmiaru etanolu ($1{,}60\ \text{mol}$ zamiast $1{,}00\ \text{mol}$), aby wydajność względem kwasu octowego wzrosła z $66{,}7\%$ do $80{,}0\%$.'
```

```derivation
title: 'Przykład 3 – Identyfikacja estru na podstawie zmydlania i reakcji produktów'
intro: 'Próbkę $10{,}2\ \text{g}$ estru **E** (nasyconego kwasu monokarboksylowego i alkoholu monohydroksylowego) poddano całkowitemu zmydleniu za pomocą dokładnie $100\ \text{cm}^3$ roztworu $\text{NaOH}$ o stężeniu $1{,}0\ \text{mol/dm}^3$ (bez nadmiaru zasady). Otrzymana sól sodowa **nie daje** próby Tollensa, a wydzielony alkohol po utlenieniu gorącym $\text{CuO}$ daje **keton**. Ustal wzór półstrukturalny i nazwę estru **E**.'
task: '\text{E} + \text{NaOH} \xrightarrow{T} \text{sól (brak Tollensa)} + \text{alkohol (utl. do ketonu)}'
idea: 'Ze stechiometrii zmydlania ($1 : 1$) oblicz masę molową i wzór sumaryczny estru $\text{C}_n\text{H}_{2n}\text{O}_2$, a potem dopasuj strukturę alkoholu II-rzędowego i kwasu (wykluczając kwas mrówkowy!).'
steps:
  - label: 'Wyznaczenie masy molowej i wzoru sumarycznego estru'
    eq: 'n(\text{E}) = n(\text{NaOH}) = 1{,}0\ \text{mol/dm}^3 \cdot 0{,}100\ \text{dm}^3 = 0{,}10\ \text{mol}'
    op: 'Obliczamy masę molową estru **E**'
  - eq: 'M(\text{E}) = \frac{10{,}2\ \text{g}}{0{,}10\ \text{mol}} = 102\ \text{g/mol}'
    op: 'Wyznaczamy $n$ z wzoru ogólnego $\text{C}_n\text{H}_{2n}\text{O}_2$'
  - eq: '12n + 2n + 32 = 102 \implies 14n = 70 \implies n = 5 \implies \text{C}_5\text{H}_{10}\text{O}_2'
    op: 'Analizujemy produkty hydrolizy'
    why: 'Skoro alkohol utlenia się do ketonu, musi być alkoholem **II-rzędowym** (min. $3$ atomy $\text{C}$). Skoro sól NIE daje próby Tollensa, nie może to być mrówczan sodu ($\text{HCOONa}$) – reszta kwasowa musi mieć co najmniej $2$ atomy $\text{C}$!'
  - label: 'Jednoznaczne złożenie fragmentów (2 C + 3 C = 5 C)'
    text: 'Reszta kwasowa ma $2$ atomy $\text{C}$ (kwas octowy), a alkohol II-rzędowy ma $3$ atomy $\text{C}$ (propan-2-ol):'
    eq: '\text{CH}_3\text{COOCH(CH}_3)_2 + \text{NaOH} \xrightarrow{T} \text{CH}_3\text{COONa} + \text{CH}_3\text{CH(OH)CH}_3'
final: '\text{E: }\text{CH}_3\text{COOCH(CH}_3)_2\ \text{(octan izopropylu / etanian 1-metyloetylu)}'
```

## Ćwiczenia do samodzielnego rozwiązania

```reveal
title: 'Ćwiczenie 1 – Obliczanie stałej K estryfikacji z danych doświadczalnych'
prompt: 'Zmieszano $2{,}0\ \text{mole}$ pewnego kwasu karboksylowego z $2{,}0\ \text{molami}$ alkoholu. Po ustaleniu się stanu równowagi stwierdzono (przez odmiareczkowanie nieprzereagowanego kwasu zasadą), że w mieszaninie pozostało $0{,}80\ \text{mol}$ kwasu. Oblicz stałą równowagi $K$ tej reakcji.'
hint: 'Liczba moli przereagowanego kwasu wynosi $2{,}0 - 0{,}80 = 1{,}20\ \text{mol}$ – dokładnie tyle samo powstało estru i wody!'
idea: 'Wyznacz równowagowe liczby moli wszystkich czterech składników i wstaw je do wzoru na $K$.'
steps:
  - eq: 'n_{\text{przereag.}} = 2{,}0 - 0{,}80 = 1{,}20\ \text{mol}'
    op: 'Zapisujemy liczby moli w stanie równowagi'
  - eq: 'n_{\text{kwas}} = n_{\text{alkohol}} = 0{,}80\ \text{mol}, \qquad n_{\text{ester}} = n_{\text{H}_2\text{O}} = 1{,}20\ \text{mol}'
    op: 'Obliczamy stałą równowagi $K$'
  - eq: 'K = \frac{1{,}20 \cdot 1{,}20}{0{,}80 \cdot 0{,}80} = \left(\frac{1{,}20}{0{,}80}\right)^2 = 1{,}5^2 = 2{,}25'
final: 'K = 2{,}25'
```

```reveal
title: 'Ćwiczenie 2 – Wpływ 3-krotnego nadmiaru etanolu na wydajność (K = 4)'
prompt: 'Zmieszano $1{,}00\ \text{mol}$ kwasu octowego z $3{,}00\ \text{molami}$ etanolu ($K = 4$). Oblicz wydajność estryfikacji względem kwasu octowego w stanie równowagi.'
hint: 'Układ prowadzi do równania kwadratowego $3x^2 - 16x + 12 = 0$; wybierz pierwiastek spełniający warunek $0 < x < 1{,}00$.'
idea: 'Podstaw $n_{\text{kwas}} = 1 - x$, $n_{\text{alkohol}} = 3 - x$, $n_{\text{ester}} = n_{\text{H}_2\text{O}} = x$ do stałej $K = 4$.'
steps:
  - eq: '\frac{x^2}{(1 - x)(3 - x)} = 4 \implies x^2 = 4(3 - 4x + x^2)'
    op: 'Porządkujemy równanie kwadratowe'
  - eq: '3x^2 - 16x + 12 = 0'
    op: 'Obliczamy wyróżnik $\Delta$ i mniejszy pierwiastek ($x < 1$)'
  - eq: '\Delta = 256 - 144 = 112, \qquad \sqrt{\Delta} \approx 10{,}583'
    op: 'Wyznaczamy $x$ oraz wydajność $W$'
  - eq: 'x = \frac{16 - 10{,}583}{6} \approx 0{,}903\ \text{mol} \implies W = 90{,}3\%'
final: 'W = 90{,}3\%'
result: 'Trzykrotny nadmiar etanolu podniósł wydajność z $66{,}7\%$ aż do $90{,}3\%$!'
```

```reveal
title: 'Ćwiczenie 3 – Wszystkie izomery estrowe o wzorze C₄H₈O₂'
prompt: 'Zapisz wzory półstrukturalne i nazwy systematyczne (lub zwyczajowe) wszystkich czterech izomerycznych estrów o wzorze sumarycznym $\text{C}_4\text{H}_8\text{O}_2$. Wskaż, które z nich po hydrolizie zasadowej dadzą sól reagującą z odczynnikiem Tollensa.'
hint: 'Rozbij $4$ atomy węgla na część kwasową i alkoholową: $1+3$ (dwa izomery propylu!), $2+2$ oraz $3+1$.'
answer: |
  Cztery izomeryczne estry o wzorze $\text{C}_4\text{H}_8\text{O}_2$:
  1. $\text{HCOOCH}_2\text{CH}_2\text{CH}_3$ – **mrówczan propylu** (metanian propylu),
  2. $\text{HCOOCH(CH}_3)_2$ – **mrówczan izopropylu** (metanian 1-metyloetylu),
  3. $\text{CH}_3\text{COOCH}_2\text{CH}_3$ – **octan etylu** (etanian etylu),
  4. $\text{CH}_3\text{CH}_2\text{COOCH}_3$ – **propanian metylu**.

  **Próba Tollensa:** sól reagującą z odczynnikiem Tollensa (mrówczan sodu $\text{HCOONa}$) dadzą po hydrolizie zasadowej **wyłącznie estry kwasu mrówkowego**, czyli związki **1 i 2** (co więcej, same estry kwasu mrówkowego również mają fragment $\text{H}-\text{C}(=\text{O})-$!).
```

```match
title: 'Dopasuj wzór estru do produktów jego hydrolizy zasadowej (NaOH, T)'
pairs:
  - left: '$\text{HCOOC}_2\text{H}_5$'
    right: '$\text{HCOONa} + \text{C}_2\text{H}_5\text{OH}$'
  - left: '$\text{CH}_3\text{COOCH}_3$'
    right: '$\text{CH}_3\text{COONa} + \text{CH}_3\text{OH}$'
  - left: '$\text{C}_2\text{H}_5\text{OOCCH}_2\text{CH}_3$'
    right: '$\text{CH}_3\text{CH}_2\text{COONa} + \text{C}_2\text{H}_5\text{OH}$'
  - left: '$\text{C}_6\text{H}_5\text{COOCH}_3$'
    right: '$\text{C}_6\text{H}_5\text{COONa} + \text{CH}_3\text{OH}$'
  - left: '$\text{CH}_3\text{COOC}_6\text{H}_5$'
    right: '$\text{CH}_3\text{COONa} + \text{C}_6\text{H}_5\text{ONa}$ (w nadmiarze $\text{NaOH}$!)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – estry, równowaga estryfikacji i hydroliza'
questions:
  - question: 'Przeprowadzono estryfikację kwasu propanowego z metanolem zawierającym izotop $^{18}\text{O}$ ($\text{CH}_3^{18}\text{OH}$) w obecności $\text{H}_2\text{SO}_4$. W których produktach znajdzie się atom $^{18}\text{O}$?'
    options:
      - text: 'wyłącznie w cząsteczce wody ($\text{H}_2^{18}\text{O}$)'
        feedback: 'Doświadczenie izotopowe dowiodło, że tlen wchodzący do wody pochodzi z grupy $-\text{OH}$ kwasu, a nie z alkoholu.'
      - text: 'wyłącznie w cząsteczce estru ($\text{CH}_3\text{CH}_2\text{CO}^{18}\text{OCH}_3$)'
        correct: true
      - text: 'po połowie w estrze i w wodzie'
        feedback: 'Mechanizm jest jednoznaczny: wiązanie $\text{C}-\text{O}$ pęka w kwasie, a w alkoholu pęka wyłącznie wiązanie $\text{O}-\text{H}$.'
      - text: 'w grupie karbonylowej $\text{C}=^{18}\text{O}$ estru'
        feedback: 'Izotop z alkoholu trafia do mostka tlenowego $-\text{O}-\text{CH}_3$, a nie do grupy karbonylowej.'
    explanation: 'W estryfikacji Fischera od kwasu odłącza się grupa $-\text{OH}$, a od alkoholu atom $-\text{H}$, więc tlen $^{18}\text{O}$ alkoholu przechodzi w całości do cząsteczki estru.'
  - question: 'Jaką nazwę ma związek o wzorze $\text{CH}_3\text{CH}_2\text{OOCCH}_3$?'
    options:
      - text: 'propanian metylu'
        feedback: 'Spójrz uważnie, przy którym fragmencie stoi atom węgla grupy $\text{C}=\text{O}$ (zapis $\text{-OOC-}$ oznacza $-\text{O}-\text{C}(=\text{O})-$!).'
      - text: 'octan etylu (etanian etylu)'
        correct: true
      - text: 'mrówczan propylu'
        feedback: 'Żadna ze stron cząsteczki nie ma $1$ atomu węgla.'
      - text: 'kwas butanowy'
        feedback: 'W cząsteczce nie ma wolnej grupy $-\text{COOH}$, lecz grupa estrowa $-\text{OOC}-$.'
    explanation: 'W odwróconym zapisie $\text{CH}_3\text{CH}_2-\text{O}-\text{CO}-\text{CH}_3$ fragment acylowy (z kwasu) to $\text{CH}_3\text{CO}-$ (octan), a alkoholowy to $-\text{OCH}_2\text{CH}_3$ (etylu) – to octan etylu.'
  - question: 'Dlaczego hydroliza zasadowa (zmydlanie) octanu etylu za pomocą wodnego $\text{NaOH}$ przebiega nieodwracalnie, w przeciwieństwie do hydrolizy kwasowej?'
    options:
      - text: 'Ponieważ $\text{NaOH}$ jest silniejszym katalizatorem niż $\text{H}_2\text{SO}_4$.'
        feedback: '$\text{NaOH}$ nie jest tu katalizatorem – zużywa się stechiometrycznie w stosunku $1 : 1$ jako substrat!'
      - text: 'Ponieważ powstający kwas octowy natychmiast reaguje z $\text{OH}^-$ do trwałego anionu $\text{CH}_3\text{COO}^-$, który nie ulega już estryfikacji z etanolem.'
        correct: true
      - text: 'Ponieważ etanol w obecności $\text{NaOH}$ natychmiast wyparowuje.'
        feedback: 'Nieodwracalność ma przyczynę termodynamiczno-chemiczną (powstanie soli), niezależnie od odparowania alkoholu.'
      - text: 'Ponieważ woda w środowisku zasadowym nie rozpuszcza estrów.'
        feedback: 'Słaba rozpuszczalność estrów w wodzie występuje w obu środowiskach i nie decyduje o nieodwracalności.'
    explanation: 'Utworzenie soli sodowej kwasu karboksylowego (anionu $\text{RCOO}^-$) usuwa wolny kwas z układu i uniemożliwia zajście reakcji odwrotnej (estryfikacji).'
  - question: 'Która z poniższych zmian NIE zwiększy wydajności tworzenia octanu etylu w układzie pozostającym w stanie równowagi ($\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}$)?'
    options:
      - text: 'zastosowanie dwukrotnego nadmiaru etanolu'
        feedback: 'Nadmiar substratu przesuwa równowagę w prawo i zwiększa wydajność względem kwasu.'
      - text: 'ciągłe odbieranie powstającej wody środkiem suszącym'
        feedback: 'Usuwanie produktu (wody) przesuwa stan równowagi w stronę estru.'
      - text: 'dodanie większej ilości samego katalizatora (suchego gazowego $\text{HCl}$)'
        correct: true
      - text: 'oddestylowywanie powstającego octanu etylu w trakcie reakcji'
        feedback: 'Usuwanie estru ze środowiska reakcji przesuwa równowagę w stronę produktów.'
    explanation: 'Katalizator przyspiesza w jednakowym stopniu reakcję w prawo i w lewo – skraca czas osiągnięcia równowagi, ale nie zmienia jej położenia ani wydajności końcowej.'
  - question: 'Zmieszano $1{,}0\ \text{mol}$ octanu etylu z $1{,}0\ \text{molem}$ wody w obecności katalizatora $\text{H}^+$ (stała równowagi estryfikacji $K = 4$). Ile moli kwasu octowego powstanie w stanie równowagi?'
    options:
      - text: '$0{,}333\ \text{mol}$ ($\frac{1}{3}\ \text{mola}$)'
        correct: true
      - text: '$0{,}500\ \text{mol}$'
        feedback: 'Sprawdź wartość $K = \frac{n_{\text{ester}}\cdot n_{\text{H}_2\text{O}}}{n_{\text{kwas}}\cdot n_{\text{alkohol}}}$ – dla $0{,}5$ ułamek wyniósłby $1$, a nie $4$.'
      - text: '$0{,}667\ \text{mol}$ ($\frac{2}{3}\ \text{mola}$)'
        feedback: '$0{,}667\ \text{mol}$ to równowagowa ilość **estru** (który pozostał niezhydrolizowany), a pytanie dotyczy ilości powstałego **kwasu**!'
      - text: '$1{,}00\ \text{mol}$'
        feedback: 'Hydroliza kwasowa jest odwracalna i nie biegnie do końca.'
    explanation: 'Stan równowagi nie zależy od strony, od której do niego dochodzimy! Zarówno z $1\ \text{mol kwasu} + 1\ \text{mol alkoholu}$, jak i z $1\ \text{mol estru} + 1\ \text{mol wody}$ otrzymujemy dokładnie ten sam skład: $\frac{2}{3}\ \text{mol}$ estru i wody oraz $\frac{1}{3}\ \text{mol}$ ($0{,}333\ \text{mol}$) kwasu i alkoholu.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Budowa i izomeria:** estry ($\text{R}_1\text{COOR}_2$) zawierają wiązanie estrowe (bez wiązań $\text{O}-\text{H}$, stąd wysoka lotność) i są izomerami funkcyjnymi kwasów karboksylowych ($\text{C}_n\text{H}_{2n}\text{O}_2$). Alkohole tworzą estry także z kwasami nieorganicznymi (np. triazotan(V) glicerolu).
  - **Mechanizm i rola $\text{H}_2\text{SO}_4$:** doświadczenie z izotopem $^{18}\text{O}$ dowodzi, że z kwasu odchodzi $-\text{OH}$, a z alkoholu $-\text{H}$. Stężony $\text{H}_2\text{SO}_4$ działa podwójnie: jako **katalizator** i jako **czynnik wiążący wodę**.
  - **Równowaga estryfikacji:** woda wchodzi do stałej równowagi $K = \frac{n_{\text{ester}}\cdot n_{\text{H}_2\text{O}}}{n_{\text{kwas}}\cdot n_{\text{alkohol}}}$ (objętość się skraca). Dla octanu etylu ($K = 4$) wydajność przy stosunku $1 : 1$ wynosi $66{,}7\%$; zwiększa ją nadmiar substratu, usuwanie wody lub oddestylowywanie estru.
  - **Hydroliza:** kwasowa jest **odwracalna** (daje kwas + alkohol), a zasadowa (**zmydlanie**) jest **nieodwracalna** (daje sól kwasu karboksylowego + alkohol).
```
