---
title: "Utlenianie alkoholi I-, II- i III-rzędowych: CuO, zakwaszony KMnO₄ i K₂Cr₂O₇"
requirements: ["XIV.4", "XIV.5"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz związek między rzędowością alkoholu (obecnością atomu wodoru przy węglu karbinolowym) a jego podatnością na utlenianie i rodzajem produktów,
  - zapiszesz równania łagodnego utleniania alkoholi I- i II-rzędowych tlenkiem miedzi(II) ($\text{CuO}$) oraz ostrego utleniania zakwaszonym $\text{KMnO}_4$ i $\text{K}_2\text{Cr}_2\text{O}_7$,
  - samodzielnie zbilansujesz metodą elektronowo-jonową reakcje redoks etanolu, propan-2-olu oraz etano-1,2-diolu z jonami $\text{MnO}_4^-$ i $\text{Cr}_2\text{O}_7^{2-}$ w środowisku kwasowym,
  - zaprojektujesz doświadczenie odróżniające alkohol III-rzędowy od alkoholu I- i II-rzędowego oraz wyjaśnisz chemiczną zasadę działania klasycznego alkomatu.
keywords: [utlenianie alkoholi, rzędowość alkoholi, tlenek miedzi(II), manganian(VII) potasu, dichromian(VI) potasu, bilans elektronowo-jonowy, aldehyd, keton, kwas karboksylowy, etano-1,2-diol, alkomat]
---

## Jeden atom wodoru, który decyduje o barwie probówki (i wyniku badania alkomatem)

Na stole laboratoryjnym stoją trzy zlewki z izomerycznymi alkoholami o tym samym wzorze sumarycznym $\text{C}_4\text{H}_{10}\text{O}$: **butan-1-ol** ($1^\circ$), **butan-2-ol** ($2^\circ$) i **2-metylopropan-2-ol** ($3^\circ$). Wszystkie trzy są bezbarwnymi cieczami, wszystkie trzy reagują z metalicznym sodem i żadna nie barwi $\text{Cu(OH)}_2$. Gdy jednak dodasz do nich zakwaszony pomarańczowy roztwór dichromianu(VI) potasu ($\text{K}_2\text{Cr}_2\text{O}_7/\text{H}_2\text{SO}_4$) i lekko ogrzejesz, dwie probówki natychmiast zazielenią się jak szmaragd, a trzecia pozostanie niewzruszenie pomarańczowa. Dlaczego ta sama reakcja od dziesięcioleci pozwala wykryć etanol w wydychanym powietrzu i dlaczego alkohol trzeciorzędowy okazuje się na nią odporny?

```recap
title: Zanim zaczniesz – odśwież stopnie utlenienia i reakcje redoks
prompt: Bilansowanie reakcji utleniania alkoholi wymaga sprawnego wyznaczania stopni utlenienia atomu węgla w związkach organicznych i znajomości redukcji $\text{MnO}_4^-$ oraz $\text{Cr}_2\text{O}_7^{2-}$.
tabs:
  - label: Stopień utlenienia
    text: 'W związkach organicznych stopień utlenienia atomu węgla liczymy lokalnie z jego czterech wiązań: wiązanie $\text{C}-\text{C}$ daje $0$, $\text{C}-\text{H}$ daje $-1$, a każde wiązanie $\text{C}-\text{O}$ daje $+1$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: Wróć do podstaw stopnia utlenienia
  - label: Reakcje redoks
    text: 'W środowisku kwasowym fioletowy $\text{MnO}_4^-$ redukuje się do bezbarwnego $\text{Mn}^{2+}$ ($+5e^-$), a pomarańczowy $\text{Cr}_2\text{O}_7^{2-}$ do zielonego $\text{Cr}^{3+}$ ($+6e^-$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/powtorka-metale-i-ogniwa
    linkLabel: Przypomnij sobie podstawy reakcji redoks
  - label: Metanol i etanol
    text: 'Utlenianie alkoholi jest podstawową metodą otrzymywania aldehydów, ketonów i kwasów karboksylowych – zachodzi również enzymatycznie w wątrobie.'
    link: /lekcja/pp2025-sp-8-chemia/alkohole-metanol-i-etanol
    linkLabel: Odśwież podstawy o metanolu i etanolu
```

## Dlaczego rzędowość decyduje o wyniku utleniania alkoholu?

Utlenianie alkoholu w łagodnych lub umiarkowanych warunkach (bez rozerwania szkieletu węglowego $\text{C}-\text{C}$) polega w pierwszym kroku na **odszczepieniu dwóch atomów wodoru**: jednego z grupy $-\text{OH}$, a drugiego **z atomu węgla karbinolowego** ($\text{C}-\text{OH}$), z jednoczesnym utworzeniem wiązania podwójnego $\text{C}=\text{O}$ (grupy karbonylowej).

Sprawdźmy liczbę atomów wodoru przy węglu karbinolowym oraz jego stopień utlenienia:

| Rzędowość alkoholu | Węgiel karbinolowy | Liczba H przy węglu $\text{C}-\text{OH}$ | Łagodne utlenianie (np. rozgrzany $\text{CuO}$) | Ostre utlenianie (zakwaszony $\text{KMnO}_4$ lub nadmiar $\text{K}_2\text{Cr}_2\text{O}_7/\text{H}^+$) |
|---|---|---|---|---|
| **I-rzędowy ($1^\circ$)** np. etanol ($\text{C}$ na st. utl. **$-1$**) | $-\text{CH}_2-\text{OH}$ | **$2$** (metanol: $3$) | **aldehyd** ($\text{C}$ na **$+1$**): $\text{CH}_3-\text{CHO}$ | **kwas karboksylowy** ($\text{C}$ na **$+3$**): $\text{CH}_3-\text{COOH}$ *(metanol utlenia się aż do $\text{CO}_2$ na $+4$!)* |
| **II-rzędowy ($2^\circ$)** np. propan-2-ol ($\text{C}$ na st. utl. **$0$**) | $>\text{CH}-\text{OH}$ | **$1$** | **keton** ($\text{C}$ na **$+2$**): $\text{CH}_3-\text{CO}-\text{CH}_3$ | **keton** ($\text{C}$ na **$+2$**): ketony nie utleniają się dalej w typowych warunkach (wymagałoby to rozerwania wiązania $\text{C}-\text{C}$) |
| **III-rzędowy ($3^\circ$)** np. 2-metylopropan-2-ol ($\text{C}$ na st. utl. **$+1$**) | $>\text{C}-\text{OH}$ | **$0$** | **brak reakcji!** | **brak reakcji!** (brak atomu H przy węglu karbinolowym uniemożliwia utworzenie grupy $\text{C}=\text{O}$ bez zniszczenia szkieletu) |

```callout
kind: zapamietaj
title: 'Jak w dwie sekundy policzyć stopień utlenienia atomu węgla w reakcji organicznej?'
text: |
  Zamiast średniego stopnia utlenienia dla całej cząsteczki, licz **lokalny stopień utlenienia wyłącznie tego atomu węgla, który bierze udział w reakcji**:
  - wiązanie $\text{C}-\text{C}$: wkład **$0$** (taka sama elektroujemność);
  - wiązanie $\text{C}-\text{H}$: wkład **$-1$** (węgiel jest bardziej elektroujemny od wodoru);
  - wiązanie $\text{C}-\text{O}$: wkład **$+1$** (tlen jest bardziej elektroujemny od węgla; wiązanie $\text{C}=\text{O}$ daje **$+2$**).

  Przykład dla węgla C-1 w etanolu ($\text{CH}_3-\text{CH}_2-\text{OH}$): jedno $\text{C}-\text{C}$ ($0$), dwa $\text{C}-\text{H}$ ($-2$), jedno $\text{C}-\text{O}$ ($+1$) $\implies$ suma $= \mathbf{-1}$.
  W etanalu ($\text{CH}_3-\text{CH}=\text{O}$): $0 + (-1) + (+2) = \mathbf{+1}$.
  W kwasie octowym ($\text{CH}_3-\text{COOH}$): $0 + (+2) + (+1) = \mathbf{+3}$.
```

## Odróżnianie alkoholi I-, II- i III-rzędowych w laboratorium (obowiązkowe doświadczenie nr 26)

Jak w praktyce rozpoznać rzędowość nieznanego alkoholu (np. propan-1-olu, propan-2-olu i 2-metylopropan-2-olu)? Zastosuj dwuetapowy schemat analityczny przedstawiony poniżej!

```scene
model: chemia/utlenianie-alkoholi-i-fenol
title: Trzy alkohole i trzy utleniacze
caption: 'Wybierz utleniacz i kliknij przycisk w scenie. Kliknij probówkę, żeby zobaczyć produkt, schemat przemiany i zmianę stopnia utlenienia atomu węgla z grupą –OH.'
height: 520
markers: false
params: { zestaw: rzedowosc, odczynnik: dichromian, dodano: false, probowka: 0 }
controls:
  - id: odczynnik
    label: Utleniacz
    type: choice
    options: [{ value: dichromian, label: 'K₂Cr₂O₇ / H⁺' }, { value: manganian, label: 'KMnO₄ / H⁺' }, { value: cuo, label: 'gorący CuO' }]
  - id: probowka
    label: Szczegóły
    type: choice
    value: 0
    options: [{ value: 1, label: propan-1-ol }, { value: 2, label: propan-2-ol }, { value: 3, label: 2-metylopropan-2-ol }]
steps:
  - title: Pomarańczowy dichromian
    text: 'Do trzech alkoholi dodajemy zakwaszony roztwór $\text{K}_2\text{Cr}_2\text{O}_7$. Przy atomie węgla z grupą $-\text{OH}$ propan-1-ol ma 2 atomy H, propan-2-ol – 1, a 2-metylopropan-2-ol – żadnego.'
    state: { odczynnik: dichromian, dodano: false, probowka: 0 }
    focus: probowki
  - title: Po ogrzaniu dwie probówki zielenieją
    text: 'Jony $\text{Cr}_2\text{O}_7^{2-}$ redukują się do zielonych jonów $\text{Cr}^{3+}$ tylko tam, gdzie alkohol się utlenia: w probówkach z alkoholem I- i II-rzędowym.'
    state: { odczynnik: dichromian, dodano: true, probowka: 0 }
    focus: obserwacje
  - title: Alkohol III-rzędowy nie reaguje
    text: 'Utlenienie polega na oderwaniu atomu H z grupy $-\text{OH}$ i atomu H od węgla z tą grupą – powstaje wtedy $\text{C}=\text{O}$. W 2-metylopropan-2-olu przy tym węglu nie ma atomu H, więc roztwór zostaje pomarańczowy.'
    state: { odczynnik: dichromian, dodano: true, probowka: 3 }
    focus: opis
  - title: KMnO₄ – kwas z alkoholu I-rzędowego
    text: 'Zakwaszony $\text{KMnO}_4$ odbarwia się z propan-1-olem i propan-2-olem. Silny utleniacz utlenia alkohol I-rzędowy aż do kwasu karboksylowego: atom C przechodzi ze stopnia $-1$ na $+3$.'
    state: { odczynnik: manganian, dodano: true, probowka: 1 }
    focus: opis
  - title: Drucik z CuO – łagodne utlenianie
    text: 'Czarny nalot $\text{CuO}$ na gorącym druciku w parach alkoholu I- i II-rzędowego zamienia się w ceglastoczerwoną miedź. Z alkoholu I-rzędowego powstaje aldehyd, z II-rzędowego – keton.'
    state: { odczynnik: cuo, dodano: true, probowka: 2 }
    focus: opis
  - title: Twoja kolej
    text: 'Wybierz drucik z $\text{CuO}$ i porównaj produkty propan-1-olu i propan-2-olu. Którym odczynnikiem rozpoznasz potem, który produkt jest aldehydem?'
    state: { odczynnik: cuo, dodano: false, probowka: 0 }
parts:
  - id: probowki
    name: Probówki
    text: 'Alkohol I-, II- i III-rzędowy z tym samym utleniaczem.'
  - id: obserwacje
    name: Obserwacje
    text: 'Zmiana barwy utleniacza (albo drucika) oznacza, że alkohol się utlenił.'
  - id: opis
    name: Produkt i schemat
    text: 'Dla klikniętej probówki: produkt, schemat przemiany i zmiana stopnia utlenienia atomu węgla z grupą $-\text{OH}$.'
```

```steps
title: Algorytm laboratoryjnego odróżniania alkoholi I-, II- i III-rzędowych
steps:
  - icon: '1'
    title: 'Próba 1: działanie utleniacza (K₂Cr₂O₇/H₂SO₄ lub KMnO₄/H₂SO₄ lub rozgrzany CuO)'
    text: 'Do trzech probówek z badanymi alkoholami dodajemy zakwaszony $\text{H}_2\text{SO}_4$ roztwór $\text{K}_2\text{Cr}_2\text{O}_7$ (pomarańczowy) i lekko ogrzewamy – albo zanurzamy w parach alkoholu rozżarzony drucik miedziany pokryty czarnym $\text{CuO}$.'
  - icon: '2'
    title: 'Identyfikacja alkoholu III-rzędowego (brak reakcji)'
    text: 'W probówce z **alkoholem III-rzędowym** (np. 2-metylopropan-2-olem) **brak jakichkolwiek zmian**: pomarańczowa barwa $\text{Cr}_2\text{O}_7^{2-}$ (lub fioletowa $\text{MnO}_4^-$ / czarny nalot $\text{CuO}$) pozostaje niezmieniona. Alkohol III-rzędowy został wyodrębniony!'
  - icon: '3'
    title: 'Pozytywny wynik dla alkoholi I- i II-rzędowych'
    text: 'W dwóch pozostałych probówkach roztwór zmienia barwę: pomarańczowy $\text{Cr}_2\text{O}_7^{2-}$ przechodzi w **zielony $\text{Cr}^{3+}$** (a fioletowy $\text{MnO}_4^-$ **odbarwia się** do $\text{Mn}^{2+}$; z kolei czarny $\text{CuO}$ redukuje się do **ceglastoczerwonej miedzi $\text{Cu}$**). Jak teraz rozróżnić alkohol I-rz. od II-rz.?'
  - icon: '4'
    title: 'Próba 2: identyfikacja produktu łagodnego utleniania (próba Tollensa lub Trommera)'
    text: 'Produkty łagodnego utleniania (np. z $\text{CuO}$) badamy odczynnikiem Tollensa ($\text{Ag}_2\text{O}$ w roztworze amoniakalnym) lub Trommera (świeżo strącony $\text{Cu(OH)}_2$ na gorąco). **Aldehyd** (powstały z alkoholu **I-rz.**) daje lustro srebrowe / ceglastoczerwony osad $\text{Cu}_2\text{O}$, natomiast **keton** (z alkoholu **II-rz.**) daje wynik negatywny!'
done: Potrafię odróżnić alkohol I-, II- i III-rzędowy!
```

### Równania łagodnego utleniania tlenkiem miedzi(II) (CuO)

Gdy rozżarzony drucik miedziany (pokryty w płomieniu palnika czarną warstwą $\text{CuO}$) włożymy do par alkoholu I- lub II-rzędowego, czarny nalot natychmiast znika i drucik znów staje się błyszczący, **ceglastoczerwony** (metaliczna miedź $\text{Cu}$), a jednocześnie wyczuwa się charakterystyczny zapach aldehydu (np. jabłkowy zapach etanalu) lub ketonu (zapach acetonu):

- **Alkohol I-rzędowy (etanol $\to$ etanal):**

$$
\text{CH}_3-\text{CH}_2-\text{OH} + \text{CuO} \xrightarrow{T} \text{CH}_3-\text{CHO} + \text{Cu} + \text{H}_2\text{O}
$$

- **Alkohol II-rzędowy (propan-2-ol $\to$ propanon / aceton):**

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3 + \text{CuO} \xrightarrow{T} \text{CH}_3-\text{CO}-\text{CH}_3 + \text{Cu} + \text{H}_2\text{O}
$$

- **Alkohol III-rzędowy (2-metylopropan-2-ol):**

$$
(\text{CH}_3)_3\text{C}-\text{OH} + \text{CuO} \xrightarrow{T} \text{reakcja nie zachodzi}
$$

## Pełne bilanse elektronowo-jonowe z MnO₄⁻ i Cr₂O₇²⁻ (wymaganie XIV.5)

Na maturze rozszerzonej CKE bilans reakcji alkoholu z zakwaszonym $\text{KMnO}_4$ albo $\text{K}_2\text{Cr}_2\text{O}_7$ pojawia się niezwykle regularnie. Zawsze zwracaj uwagę na treść polecenia: czy alkohol I-rzędowy utlenia się do **aldehydu** (warunki łagodniejsze / oddestylowywanie produktu), czy do **kwasu karboksylowego** (nadmiar silnego utleniacza, np. $\text{KMnO}_4/\text{H}_2\text{SO}_4$).

```derivation
title: Przykład 1 – Utlenianie etanolu zakwaszonym KMnO₄ do kwasu octowego (pełny bilans)
intro: 'Zapisz równania połówkowe, równanie jonowe skrócone oraz równanie cząsteczkowe utleniania etanolu roztworem $\text{KMnO}_4$ zakwaszonym $\text{H}_2\text{SO}_4$ do kwasu etanowego (octowego).'
steps:
  - label: Krok 1 – Zmiana stopni utlenienia i liczby elektronów
    text: 'Atom węgla C-1 etanolu zmienia stopień utlenienia z $-1$ na $+3$ (oddaje $4e^-$), a mangan w $\text{MnO}_4^-$ z $+7$ na $+2$ (pobiera $5e^-$).'
    eq: '\text{CH}_3\overset{-1}{\text{C}}\text{H}_2\text{OH} \longrightarrow \text{CH}_3\overset{+3}{\text{C}}\text{OOH}\ (-4e^-), \qquad \overset{+7}{\text{Mn}}\text{O}_4^- \longrightarrow \overset{+2}{\text{Mn}}^{2+}\ (+5e^-)'
    op: 'Dopisujemy $\text{H}_2\text{O}$ i $\text{H}^+$ w obu półreakcjach (środowisko kwasowe)'
  - eq: '\text{C}_2\text{H}_5\text{OH} + \text{H}_2\text{O} \longrightarrow \text{CH}_3\text{COOH} + 4\,\text{H}^+ + 4e^- \qquad |\cdot 5'
    op: 'Zapisujemy półreakcję redukcji jonu $\text{MnO}_4^-$ i wyrównujemy elektrony ($\text{NWW}(4,5) = 20$)'
  - eq: '\text{MnO}_4^- + 8\,\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O} \qquad |\cdot 4'
    op: 'Sumujemy półreakcje i skracamy $20\,\text{H}^+$ oraz $5\,\text{H}_2\text{O}$'
    why: 'Po lewej stronie mamy $32\,\text{H}^+$ i $5\,\text{H}_2\text{O}$, po prawej $20\,\text{H}^+$ i $16\,\text{H}_2\text{O}$ – zostaje $12\,\text{H}^+$ po lewej i $11\,\text{H}_2\text{O}$ po prawej.'
  - eq: '5\,\text{C}_2\text{H}_5\text{OH} + 4\,\text{MnO}_4^- + 12\,\text{H}^+ \longrightarrow 5\,\text{CH}_3\text{COOH} + 4\,\text{Mn}^{2+} + 11\,\text{H}_2\text{O}'
    op: 'Zapisujemy postać cząsteczkową (dopisujemy jony towarzyszące $4\,\text{K}^+$ i $6\,\text{SO}_4^{2-}$)'
  - eq: '5\,\text{C}_2\text{H}_5\text{OH} + 4\,\text{KMnO}_4 + 6\,\text{H}_2\text{SO}_4 \longrightarrow 5\,\text{CH}_3\text{COOH} + 4\,\text{MnSO}_4 + 2\,\text{K}_2\text{SO}_4 + 11\,\text{H}_2\text{O}'
final: '5\,\text{C}_2\text{H}_5\text{OH} + 4\,\text{MnO}_4^- + 12\,\text{H}^+ \longrightarrow 5\,\text{CH}_3\text{COOH} + 4\,\text{Mn}^{2+} + 11\,\text{H}_2\text{O}'
result: 'Obserwacja: fioletowy roztwór $\text{KMnO}_4$ odbarwia się (powstają praktycznie bezbarwne jony $\text{Mn}^{2+}$) i pojawia się charakterystyczny zapach octu. Bilans ładunku: $-4 + 12 = +8$ oraz $4 \cdot (+2) = +8$.'
```

```derivation
title: Przykład 2 – Utlenianie propan-2-olu zakwaszonym KMnO₄ oraz K₂Cr₂O₇
intro: 'Zapisz zbilansowane równania jonowe skrócone utleniania propan-2-olu do propanonu (acetonu) w środowisku kwasowym: a) za pomocą $\text{MnO}_4^-$, b) za pomocą $\text{Cr}_2\text{O}_7^{2-}$.'
parts:
  - label: 'a) Propan-2-ol + MnO₄⁻ / H⁺'
    task: '\text{CH}_3\text{CH(OH)CH}_3 + \text{MnO}_4^- + \text{H}^+ \longrightarrow \text{CH}_3\text{COCH}_3 + \text{Mn}^{2+} + \text{H}_2\text{O}'
    idea: 'Węgiel karbinolowy C-2 utlenia się ze stopnia $0$ do $+2$ (oddaje $2e^-$), a mangan redukuje się z $+7$ do $+2$ (pobiera $5e^-$), więc stosunek molowy wynosi $5:2$.'
    steps:
      - eq: '\text{CH}_3\text{CH(OH)CH}_3 \longrightarrow \text{CH}_3\text{COCH}_3 + 2\,\text{H}^+ + 2e^- \qquad |\cdot 5'
        op: 'Zestawiamy z redukcją manganu(VII)'
      - eq: '\text{MnO}_4^- + 8\,\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O} \qquad |\cdot 2'
        op: 'Sumujemy i skracamy $10\,\text{H}^+$'
      - eq: '5\,\text{CH}_3\text{CH(OH)CH}_3 + 2\,\text{MnO}_4^- + 6\,\text{H}^+ \longrightarrow 5\,\text{CH}_3\text{COCH}_3 + 2\,\text{Mn}^{2+} + 8\,\text{H}_2\text{O}'
    final: '5\,\text{CH}_3\text{CH(OH)CH}_3 + 2\,\text{MnO}_4^- + 6\,\text{H}^+ \longrightarrow 5\,\text{CH}_3\text{COCH}_3 + 2\,\text{Mn}^{2+} + 8\,\text{H}_2\text{O}'
  - label: 'b) Propan-2-ol + Cr₂O₇²⁻ / H⁺'
    task: '\text{CH}_3\text{CH(OH)CH}_3 + \text{Cr}_2\text{O}_7^{2-} + \text{H}^+ \longrightarrow \text{CH}_3\text{COCH}_3 + \text{Cr}^{3+} + \text{H}_2\text{O}'
    idea: 'Jon $\text{Cr}_2\text{O}_7^{2-}$ zawiera dwa atomy chromu(VI), więc redukcja do $2\,\text{Cr}^{3+}$ pochłania $6e^-$ – dokładnie tyle, ile oddają $3$ cząsteczki propan-2-olu ($3 \cdot 2e^-$).'
    steps:
      - eq: '\text{CH}_3\text{CH(OH)CH}_3 \longrightarrow \text{CH}_3\text{COCH}_3 + 2\,\text{H}^+ + 2e^- \qquad |\cdot 3'
        op: 'Łączymy z redukcją dichromianu(VI)'
      - eq: '\text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^+ + 6e^- \longrightarrow 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O} \qquad |\cdot 1'
        op: 'Sumujemy i skracamy $6\,\text{H}^+$'
      - eq: '3\,\text{CH}_3\text{CH(OH)CH}_3 + \text{Cr}_2\text{O}_7^{2-} + 8\,\text{H}^+ \longrightarrow 3\,\text{CH}_3\text{COCH}_3 + 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}'
    final: '3\,\text{CH}_3\text{CH(OH)CH}_3 + \text{Cr}_2\text{O}_7^{2-} + 8\,\text{H}^+ \longrightarrow 3\,\text{CH}_3\text{COCH}_3 + 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}'
```

## Jak działa chemiczny alkomat?

Klasyczny jednorazowy **alkomat probówkowy** (oraz pierwsze policyjne alkomaty analizatorowe) wykorzystywał bezpośrednio reakcję utleniania etanolu z wydychanego powietrza przez **pomarańczowe kryształki dichromianu(VI) potasu ($\text{K}_2\text{Cr}_2\text{O}_7$) nasączone kwasem siarkowym(VI)** na porowatym nośniku (żelu krzemionkowym):

$$
3\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{Cr}_2\text{O}_7^{2-} + 16\,\text{H}^+ \longrightarrow 3\,\text{CH}_3\text{COOH} + 4\,\text{Cr}^{3+} + 11\,\text{H}_2\text{O}
$$

(W wersji cząsteczkowej: $3\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{K}_2\text{Cr}_2\text{O}_7 + 8\,\text{H}_2\text{SO}_4 \to 3\,\text{CH}_3\text{COOH} + 2\,\text{Cr}_2(\text{SO}_4)_3 + 2\,\text{K}_2\text{SO}_4 + 11\,\text{H}_2\text{O}$.)

Gdy badana osoba wdmuchuje powietrze zawierające pary etanolu przez szklaną rurkę, pomarańczowa strefa $\text{Cr}_2\text{O}_7^{2-}$ zamienia się w **zieloną strefę soli chromu(III), $\text{Cr}^{3+}$**. Im wyższe stężenie etanolu w wydychanym powietrzu, tym dłuższy odcinek kryształków zmienia barwę na zieloną (w nowocześniejszych alkomatach policyjnych stosuje się ogniwa paliwowe utleniające etanol elektrochemicznie na elektrodzie platynowej, co mierzy natężenie prądu proporcjonalne do stężenia alkoholu – unikając rakotwórczych związków chromu(VI)).

```derivation
title: 'Przykład 3 – Obliczenie stechiometryczne: utlenianie etanolu dichromianem(VI)'
intro: 'Próbkę roztworu zawierającego etanol poddano całkowitemu utlenieniu do kwasu octowego za pomocą zakwaszonego $\text{H}_2\text{SO}_4$ roztworu $\text{K}_2\text{Cr}_2\text{O}_7$ o stężeniu $0{,}10\ \text{mol/dm}^3$. Na całkowite utlenienie zużyto dokładnie $20{,}0\ \text{cm}^3$ tego roztworu. Oblicz masę etanolu ($M_{\text{C}_2\text{H}_5\text{OH}} = 46{,}0\ \text{g/mol}$) zawartą w badanej próbce.'
task: 'c(\text{K}_2\text{Cr}_2\text{O}_7) = 0{,}10\ \text{mol/dm}^3,\ V = 20{,}0\ \text{cm}^3 \implies m(\text{C}_2\text{H}_5\text{OH})'
idea: 'Z równania $3\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{Cr}_2\text{O}_7^{2-} + 16\,\text{H}^+ \to 3\,\text{CH}_3\text{COOH} + 4\,\text{Cr}^{3+} + 11\,\text{H}_2\text{O}$ odczytaj stosunek molowy etanolu do dichromianu(VI) równy $3:2$.'
steps:
  - eq: 'n(\text{Cr}_2\text{O}_7^{2-}) = c \cdot V = 0{,}10\ \text{mol/dm}^3 \cdot 0{,}0200\ \text{dm}^3 = 0{,}0020\ \text{mol}'
    op: 'Obliczamy liczbę moli utlenionego etanolu ze stechiometrii $3:2$'
    why: '$2\ \text{mole}$ $\text{Cr}_2\text{O}_7^{2-}$ przyjmują $12\ \text{moli}$ elektronów, co utlenia $3\ \text{mole}$ etanolu do kwasu octowego (każdy mol oddaje $4\ \text{mole}$ elektronów).'
  - eq: 'n(\text{C}_2\text{H}_5\text{OH}) = \frac{3}{2} \cdot 0{,}0020\ \text{mol} = 0{,}0030\ \text{mol}'
    op: 'Przeliczamy mole etanolu na masę w gramach i miligramach'
  - eq: 'm(\text{C}_2\text{H}_5\text{OH}) = 0{,}0030\ \text{mol} \cdot 46{,}0\ \text{g/mol} = 0{,}138\ \text{g} = 138\ \text{mg}'
final: 'm(\text{C}_2\text{H}_5\text{OH}) = 0{,}138\ \text{g}\ (138\ \text{mg})'
```

## Zadania maturalne i ćwiczenia utrwalające

```match
title: Połącz badany układ z oczekiwaną obserwacją i produktem organicznym
pairs:
  - { left: 'Propan-1-ol + gorący czarny $\text{CuO}$', right: 'Ceglastoczerwony nalot $\text{Cu}$; powstaje **propanal**' }
  - { left: 'Butan-2-ol + zakwaszony $\text{K}_2\text{Cr}_2\text{O}_7$', right: 'Zmiana barwy z pomarańczowej na **zieloną**; powstaje **butanon**' }
  - { left: '2-metylopropan-2-ol + zakwaszony $\text{KMnO}_4$', right: '**Brak odbarwienia** (roztwór pozostaje fioletowy) – reakcja nie zachodzi' }
  - { left: 'Etanol + nadmiar $\text{KMnO}_4/\text{H}_2\text{SO}_4$', right: '**Odbarwienie** fioletowego roztworu; powstaje **kwas etanowy**' }
  - { left: 'Cykloheksanol + gorący $\text{CuO}$', right: 'Ceglastoczerwony nalot $\text{Cu}$; powstaje **cykloheksanon**' }
```

```reveal
title: Ćwiczenie 1 – Utlenianie etano-1,2-diolu (glikolu etylenowego) zakwaszonym KMnO₄ (wymaganie XIV.5)
prompt: 'Glikol etylenowy (etano-1,2-diol, $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$) reaguje z zakwaszonym roztworem $\text{KMnO}_4$, tworząc jako produkt pośredni kwas etanodiowy (szczawiowy, $\text{HOOC}-\text{COOH}$). Dobierz współczynniki stechiometryczne metodą bilansu elektronowo-jonowego i zapisz równanie jonowe skrócone tej reakcji.'
hint: 'W etano-1,2-diolu OBA atomy węgla są na stopniu utlenienia $-1$, a w kwasie szczawiowym OBA są na $+3$. Ile łącznie elektronów oddaje JEDNA cząsteczka etano-1,2-diolu?'
idea: 'Każdy z dwóch atomów węgla przechodzi z $-1$ na $+3$ (oddaje $4e^-$), więc jedna cząsteczka diolu oddaje łącznie aż $2 \cdot 4 = 8$ elektronów! Wyrównaj $8e^-$ z $5e^-$ pobieranymi przez $\text{MnO}_4^-$ ($\text{NWW}(8, 5) = 40$).'
steps:
  - eq: '\text{HOCH}_2\text{CH}_2\text{OH} + 2\,\text{H}_2\text{O} \longrightarrow \text{HOOC}-\text{COOH} + 8\,\text{H}^+ + 8e^- \qquad |\cdot 5'
    op: 'Zestawiamy z półreakcją redukcji jonu $\text{MnO}_4^-$'
    why: 'W $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$ każdy atom C ma: $1 \times (\text{C}-\text{C}) = 0$, $2 \times (\text{C}-\text{H}) = -2$, $1 \times (\text{C}-\text{O}) = +1 \implies -1$; w $(\text{COOH})_2$ każdy C ma $0 + (+2) + (+1) = +3$. Razem $2 \cdot 4 = 8e^-$.'
  - eq: '\text{MnO}_4^- + 8\,\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O} \qquad |\cdot 8'
    op: 'Sumujemy półreakcje i skracamy $40\,\text{H}^+$ oraz $10\,\text{H}_2\text{O}$'
  - eq: '5\,\text{HOCH}_2\text{CH}_2\text{OH} + 8\,\text{MnO}_4^- + 24\,\text{H}^+ \longrightarrow 5\,\text{HOOC}-\text{COOH} + 8\,\text{Mn}^{2+} + 22\,\text{H}_2\text{O}'
final: '5\,\text{HOCH}_2\text{CH}_2\text{OH} + 8\,\text{MnO}_4^- + 24\,\text{H}^+ \longrightarrow 5\,\text{HOOC}-\text{COOH} + 8\,\text{Mn}^{2+} + 22\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu: atomy H: $5 \cdot 6 + 24 = 54$ vs $5 \cdot 2 + 22 \cdot 2 = 54$; atomy O: $5 \cdot 2 + 8 \cdot 4 = 42$ vs $5 \cdot 4 + 22 = 42$; ładunek: $-8 + 24 = +16$ vs $8 \cdot (+2) = +16$. (Uwaga: w nadmiarze gorącego $\text{KMnO}_4$ kwas szczawiowy utlenia się dalej aż do $\text{CO}_2$: wtedy $\text{C}_2\text{H}_6\text{O}_2 + 2\,\text{MnO}_4^- + 6\,\text{H}^+ \to 2\,\text{CO}_2 + 2\,\text{Mn}^{2+} + 6\,\text{H}_2\text{O}$.)'
```

```reveal
title: Ćwiczenie 2 – Łagodne utlenianie etanolu do etanalu za pomocą K₂Cr₂O₇/H⁺
prompt: 'Jeśli podczas powolnego wkraplania zakwaszonego roztworu $\text{K}_2\text{Cr}_2\text{O}_7$ do ogrzanego etanolu na bieżąco oddestylowuje się bardzo lotny produkt ($T_w = 20\ ^\circ\text{C}$), to głównym produktem jest **etanal** ($\text{CH}_3\text{CHO}$), a nie kwas octowy. Zapisz równanie jonowe skrócone oraz cząsteczkowe (z $\text{H}_2\text{SO}_4$) tej reakcji.'
hint: 'W przejściu etanol $\to$ etanal węgiel C-1 zmienia stopień utlenienia z $-1$ tylko na $+1$ (oddaje $2e^-$).'
steps:
  - eq: '\text{C}_2\text{H}_5\text{OH} \longrightarrow \text{CH}_3\text{CHO} + 2\,\text{H}^+ + 2e^- \qquad |\cdot 3'
    op: 'Zestawiamy z redukcją jonu $\text{Cr}_2\text{O}_7^{2-}$ ($6e^-$)'
  - eq: '\text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^+ + 6e^- \longrightarrow 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O} \qquad |\cdot 1'
    op: 'Sumujemy i skracamy $6\,\text{H}^+$'
  - eq: '3\,\text{C}_2\text{H}_5\text{OH} + \text{Cr}_2\text{O}_7^{2-} + 8\,\text{H}^+ \longrightarrow 3\,\text{CH}_3\text{CHO} + 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}'
    op: 'Zapisujemy równanie w formie cząsteczkowej z $\text{H}_2\text{SO}_4$'
  - eq: '3\,\text{C}_2\text{H}_5\text{OH} + \text{K}_2\text{Cr}_2\text{O}_7 + 4\,\text{H}_2\text{SO}_4 \longrightarrow 3\,\text{CH}_3\text{CHO} + \text{Cr}_2(\text{SO}_4)_3 + \text{K}_2\text{SO}_4 + 7\,\text{H}_2\text{O}'
final: '3\,\text{C}_2\text{H}_5\text{OH} + \text{Cr}_2\text{O}_7^{2-} + 8\,\text{H}^+ \longrightarrow 3\,\text{CH}_3\text{CHO} + 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}'
```

```reveal
title: Ćwiczenie 3 – Identyfikacja izomeru C₅H₁₂O na podstawie danych z utleniania
prompt: 'Pewien alkohol o wzorze sumarycznym $\text{C}_5\text{H}_{12}\text{O}$ reaguje z metalicznym sodem z wydzieleniem wodoru, ale **nie zmienia barwy** zakwaszonego roztworu $\text{K}_2\text{Cr}_2\text{O}_7$ ani nie reaguje z rozgrzanym $\text{CuO}$. Narysuj jego wzór półstrukturalny i podaj nazwę systematyczną IUPAC.'
hint: 'Skoro związek jest alkoholem (reaguje z Na), ale jest odporny na utlenianie, musi być alkoholem III-rzędowym! Dla pięciu atomów węgla istnieje dokładnie jeden alkohol III-rzędowy.'
steps:
  - eq: '\text{Brak utleniania z }\text{Cr}_2\text{O}_7^{2-}/\text{H}^+\text{ i }\text{CuO} \implies \text{alkohol III-rzędowy}'
    op: 'Budujemy szkielet $\text{C}_5$ tak, aby atom węgla z grupą $-\text{OH}$ łączył się z trzema innymi atomami C'
  - eq: '\text{CH}_3-\text{C}(\text{OH})(\text{CH}_3)-\text{CH}_2-\text{CH}_3'
final: '\text{2-metylobutan-2-ol}'
```

## Sprawdź się

```quiz
title: Sprawdź się – utlenianie alkoholi i bilanse redoks
questions:
  - question: 'Dlaczego **2-metylopropan-2-ol** nie ulega łagodnemu utlenianiu za pomocą $\text{CuO}$ ani zakwaszonego roztworu $\text{K}_2\text{Cr}_2\text{O}_7$?'
    options:
      - text: 'Ponieważ atom węgla połączony z grupą $-\text{OH}$ jest III-rzędowy i nie ma przy sobie żadnego atomu wodoru.'
        correct: true
      - text: 'Ponieważ 2-metylopropan-2-ol nie rozpuszcza się w wodzie.'
        feedback: '2-metylopropan-2-ol (alkohol *tert*-butylowy) miesza się z wodą w każdym stosunku!'
      - text: 'Ponieważ jest mocnym kwasem i zobojętnia kwas siarkowy(VI).'
        feedback: 'Alkohole mają w wodzie odczyn obojętny i nie reagują z zasadami ani nie zobojętniają kwasów.'
      - text: 'Ponieważ wiązanie $\text{O}-\text{H}$ w alkoholach III-rzędowych jest niepolarne.'
        feedback: 'Wiązanie $\text{O}-\text{H}$ jest tak samo polarne jak w innych alkoholach (stąd reakcja z sodem); barierą dla utleniania jest brak wodoru przy węglu karbinolowym.'
    explanation: 'Utworzenie wiązania podwójnego $\text{C}=\text{O}$ bez rozerwania wiązania $\text{C}-\text{C}$ wymaga oderwania atomu wodoru od węgla karbinolowego – alkohol III-rzędowy go nie posiada.'
  - question: 'Jaki jest stopień utlenienia atomu węgla karbinolowego w **propan-2-olu** ($\text{CH}_3-\text{CH(OH)}-\text{CH}_3$) oraz w produkcie jego utleniania – **propanonie**?'
    options:
      - text: '$0$ w propan-2-olu oraz $+2$ w propanonie'
        correct: true
      - text: '$-1$ w propan-2-olu oraz $+1$ w propanonie'
        feedback: 'Te wartości ($-1 \to +1$) dotyczą alkoholu I-rzędowego przechodzącego w aldehyd (np. etanol $\to$ etanal).'
      - text: '$-2$ w propan-2-olu oraz $+2$ w propanonie'
        feedback: 'W propan-2-olu węgiel C-2 ma jedno wiązanie $\text{C}-\text{H}$ ($-1$), jedno $\text{C}-\text{O}$ ($+1$) i dwa $\text{C}-\text{C}$ ($0$), więc jego stopień utlenienia wynosi $0$.'
      - text: '$+1$ w propan-2-olu oraz $+3$ w propanonie'
        feedback: 'W propanonie węgiel grupy $\text{C}=\text{O}$ tworzy dwa wiązania z tlenem ($+2$) i dwa z węglem ($0$), czyli ma stopień utlenienia $+2$.'
    explanation: 'W propan-2-olu suma wkładów dla C-2 to $0 + 0 + (-1) + (+1) = 0$, a w propanonie $0 + 0 + (+2) = +2$ (oddaje $2e^-$).'
  - question: 'Jakie zmiany barw obserwujemy podczas utleniania etanolu zakwaszonym $\text{K}_2\text{Cr}_2\text{O}_7$ (np. w klasycznym alkomacie) oraz zakwaszonym $\text{KMnO}_4$?'
    options:
      - text: '$\text{Cr}_2\text{O}_7^{2-}$: pomarańczowa $\to$ zielona ($\text{Cr}^{3+}$); $\text{MnO}_4^-$: fioletowa $\to$ bezbarwna ($\text{Mn}^{2+}$)'
        correct: true
      - text: '$\text{Cr}_2\text{O}_7^{2-}$: żółta $\to$ niebieska; $\text{MnO}_4^-$: fioletowa $\to$ brunatny osad'
        feedback: 'W środowisku kwasowym chrom redukuje się do zielonych jonów $\text{Cr}^{3+}$, a manganian(VII) do bezbarwnych jonów $\text{Mn}^{2+}$ (brunatny osad $\text{MnO}_2$ powstaje w środowisku obojętnym!).'
      - text: '$\text{Cr}_2\text{O}_7^{2-}$: zielona $\to$ pomarańczowa; $\text{MnO}_4^-$: bezbarwna $\to$ fioletowa'
        feedback: 'Kolejność barw została odwrócona: utleniacze ulegają redukcji, nie odwrotnie.'
      - text: 'W obu przypadkach wytrąca się ceglastoczerwony osad.'
        feedback: 'Ceglastoczerwona miedź powstaje przy redukcji $\text{CuO}$, a $\text{Cu}_2\text{O}$ w próbie Trommera.'
    explanation: 'Redukcja w środowisku kwasowym: pomarańczowy $\text{Cr}_2\text{O}_7^{2-} \to$ zielony $\text{Cr}^{3+}$ oraz fioletowy $\text{MnO}_4^- \to$ bezbarwny $\text{Mn}^{2+}$.'
  - question: 'Ile moli jonów $\text{MnO}_4^-$ w środowisku kwasowym potrzeba do utlenienia $5\ \text{moli}$ etanolu do kwasu octowego?'
    options:
      - text: '$4\ \text{mole}$'
        correct: true
      - text: '$2\ \text{mole}$'
        feedback: '$2\ \text{mole}$ $\text{MnO}_4^-$ wystarczyłyby do utlenienia $5\ \text{moli}$ alkoholu tylko o $2$ stopnie utlenienia (np. etanolu do etanalu albo propan-2-olu do propanonu), a do kwasu octowego etanol oddaje aż $4e^-$.'
      - text: '$5\ \text{moli}$'
        feedback: 'Sprawdź bilans elektronowy: $5\ \text{moli}$ etanolu oddaje $5 \cdot 4 = 20\ \text{moli}$ elektronów, a $1\ \text{mol}$ $\text{MnO}_4^-$ pobiera $5\ \text{moli}$ elektronów.'
      - text: '$6\ \text{moli}$'
        feedback: '$6\ \text{moli}$ $\text{MnO}_4^-$ pobiera $30\ \text{moli}$ elektronów (tyle potrzeba dla $5\ \text{moli}$ toluenu, nie etanolu).'
    explanation: 'Z równania $5\,\text{C}_2\text{H}_5\text{OH} + 4\,\text{MnO}_4^- + 12\,\text{H}^+ \to 5\,\text{CH}_3\text{COOH} + 4\,\text{Mn}^{2+} + 11\,\text{H}_2\text{O}$ stosunek wynosi $5:4$.'
  - question: 'Który produkt organiczny powstanie w reakcji **butan-2-olu** z rozgrzanym czarnym tlenkiem miedzi(II)?'
    options:
      - text: 'butanon ($\text{CH}_3-\text{CO}-\text{CH}_2-\text{CH}_3$)'
        correct: true
      - text: 'butanal ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CHO}$)'
        feedback: 'Butanal powstałby z pierwszorzędowego butan-1-olu, nie z drugorzędowego butan-2-olu.'
      - text: 'kwas butanowy'
        feedback: 'Kwas karboksylowy powstaje z ostrego utleniania alkoholu I-rzędowego.'
      - text: 'reakcja nie zachodzi'
        feedback: 'Butan-2-ol jest alkoholem II-rzędowym (ma atom H przy C-2), więc bez problemu utlenia się do ketonu.'
    explanation: 'Alkohole II-rzędowe utleniają się z $\text{CuO}$ do ketonów o takim samym szkielecie węglowym: $\text{CH}_3\text{CH(OH)C}_2\text{H}_5 + \text{CuO} \xrightarrow{T} \text{CH}_3\text{COC}_2\text{H}_5 + \text{Cu} + \text{H}_2\text{O}$.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Podatność na utlenianie zależy od rzędowości alkoholu (obecności atomu H przy węglu karbinolowym): **I-rz.** $\to$ aldehyd (łagodnie z $\text{CuO}$) lub kwas karboksylowy (ostro z $\text{MnO}_4^-/\text{H}^+$, nadmiarem $\text{Cr}_2\text{O}_7^{2-}/\text{H}^+$); **II-rz.** $\to$ keton; **III-rz.** $\to$ **brak reakcji**.
  - W środowisku kwasowym fioletowy $\text{MnO}_4^-$ redukuje się do **bezbarwnego $\text{Mn}^{2+}$** ($+5e^-$), pomarańczowy $\text{Cr}_2\text{O}_7^{2-}$ do **zielonego $\text{Cr}^{3+}$** ($+6e^-$), a czarny stały $\text{CuO}$ do **ceglastoczerwonej $\text{Cu}$**.
  - Kluczowe bilanse maturalne: $5\,\text{C}_2\text{H}_5\text{OH} + 4\,\text{MnO}_4^- + 12\,\text{H}^+ \to 5\,\text{CH}_3\text{COOH} + 4\,\text{Mn}^{2+} + 11\,\text{H}_2\text{O}$ oraz $5\,\text{CH}_3\text{CH(OH)CH}_3 + 2\,\text{MnO}_4^- + 6\,\text{H}^+ \to 5\,\text{CH}_3\text{COCH}_3 + 2\,\text{Mn}^{2+} + 8\,\text{H}_2\text{O}$.
  - Alkohol III-rzędowy odróżnisz od I- i II-rzędowych brakiem zmiany barwy zakwaszonego $\text{K}_2\text{Cr}_2\text{O}_7$ lub $\text{KMnO}_4$; rozróżnienie I-rz. od II-rz. wymaga identyfikacji produktu łagodnego utleniania (aldehyd vs keton).
  - Utlenianie par etanolu przez zakwaszony $\text{K}_2\text{Cr}_2\text{O}_7$ (pomarańczowy $\to$ zielony) stanowiło chemiczną podstawę działania klasycznych alkomatów probówkowych.
```
