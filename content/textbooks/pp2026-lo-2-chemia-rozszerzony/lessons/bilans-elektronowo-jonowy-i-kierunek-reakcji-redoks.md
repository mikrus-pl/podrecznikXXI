---
title: 'Bilans elektronowo-jonowy w każdym środowisku oraz przewidywanie kierunku reakcji redoks'
requirements: ["VIII.5", "VIII.6"]
minutes: 55
status: recenzja
goals:
  - zbilansujesz dowolne równanie reakcji utleniania-redukcji w formie jonowej i cząsteczkowej metodą bilansu elektronowo-jonowego w środowisku kwasowym, zasadowym i obojętnym,
  - poprawnie dobierzesz jony $\text{H}^+$, $\text{OH}^-$ oraz cząsteczki $\text{H}_2\text{O}$ w równaniach połówkowych i zweryfikujesz bilans masy oraz bilans ładunku,
  - przewidzisz kierunek samorzutnego przebiegu reakcji redoks na podstawie tablicowych wartości standardowych potencjałów redukcyjnych $E^\circ$ ($\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}} > 0$),
  - zaprojektujesz doświadczenie ilustrujące wpływ odczynu środowiska na produkty redukcji jonów $\text{MnO}_4^-$.
keywords:
  - bilans elektronowo-jonowy
  - równania połówkowe
  - środowisko kwasowe
  - środowisko zasadowe
  - środowisko obojętne
  - potencjał standardowy
  - szereg elektrochemiczny
  - przewidywanie kierunku redoks
  - redukcja KMnO4
---

## Znikający fiolet, brązowy osad czy zielony roztwór? Ten sam utleniacz, trzy zupełnie różne równania

Wlej do trzech probówek fioletowy roztwór manganianu(VII) potasu $\text{KMnO}_4$: pierwszą zakwaś kwasem siarkowym(VI), drugą pozostaw obojętną, a do trzeciej dodaj stężonego roztworu $\text{NaOH}$. Następnie do każdej probówki dodaj ten sam reduktor – bezbarwny roztwór siarczanu(IV) sodu $\text{Na}_2\text{SO}_3$. Efekt zaskakuje: pierwsza probówka staje się zupełnie **bezbarwna** ($\text{Mn}^{2+}$), w drugiej wytrąca się **brunatny osad** ($\text{MnO}_2$), a trzecia barwi się na **intensywnie zielony** kolor ($\text{MnO}_4^{2-}$)!

Jak bezbłędnie dobierać współczynniki w takich równaniach, gdy woda i jony $\text{H}^+$ lub $\text{OH}^-$ są pełnoprawnymi uczestnikami reakcji? Niezastąpionym narzędziem maturalnym jest **metoda bilansu elektronowo-jonowego** (równań połówkowych) – jedyny algorytm, który jednocześnie pilnuje liczby elektronów, atomów i ładunku.

```recap
title: Zanim zaczniesz – odśwież bilansowanie i aktywność metali
prompt: Metoda połówkowa łączy wyznaczanie stopni utlenienia z zapisem jonowym i szeregiem elektrochemicznym.
tabs:
  - label: Stopień utlenienia
    text: 'Utlenianie to wzrost stopnia utlenienia (oddawanie $e^-$), a redukcja to spadek stopnia utlenienia (pobieranie $e^-$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: Wróć do stopni utlenienia (klasa I)
  - label: Szereg elektrochemiczny metali
    text: 'Metal bardziej aktywny (o niższym $E^\circ$) jest silniejszym reduktorem i wypiera z roztworu soli jony metalu mniej aktywnego.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-aktywnosc-metali-i-szereg
    linkLabel: Wróć do szeregu elektrochemicznego (klasa I)
  - label: Podstawy bilansu atomów
    text: 'W każdym poprawnym równaniu liczba atomów każdego pierwiastka (a w równaniu jonowym także suma ładunków!) musi być identyczna po obu stronach.'
    link: /lekcja/pp2025-sp-7-chemia/bilansowanie-rownan-chemicznych
    linkLabel: Wróć do bilansowania równań (klasa VII)
```

## Złota zasada zapisu jonowego w reakcjach redoks

Zanim rozpiszesz równania połówkowe, pamiętaj, które drobiny wolno rozbić na jony:
- **Rozbijamy na jony**: mocne elektrolity rozpuszczalne w wodzie (sole rozpuszczalne, mocne kwasy jak $\text{HCl}, \text{HNO}_3, \text{H}_2\text{SO}_4$, mocne zasady jak $\text{NaOH}, \text{KOH}$).
- **Zostawiamy w formie cząsteczkowej (nierozbitej)**: osady ($\text{MnO}_2$, $\text{CuS}$, $\text{Al}(\text{OH})_3$), gazy ($\text{Cl}_2$, $\text{SO}_2$, $\text{NO}$, $\text{NH}_3$, $\text{H}_2\text{S}$), ciecze nieelektrolity ($\text{H}_2\text{O}$), metale ($\text{Al}$, $\text{Cu}$, $\text{Zn}$) oraz **słabe elektrolity** ($\text{H}_2\text{O}_2$, $\text{HNO}_2$, $\text{H}_2\text{S}$, $\text{CH}_3\text{COOH}$, $\text{NH}_3 \cdot \text{H}_2\text{O}$).

## 6-krokowy algorytm bilansu elektronowo-jonowego

Ten sam sześciokrokowy schemat działa niezawodnie dla **każdego** środowiska – kwasowego, zasadowego i obojętnego.

```steps
title: 'Sześciokrokowy algorytm bilansu elektronowo-jonowego'
steps:
  - title: 'Krok 1 – Wyznacz stopnie utlenienia i wybierz pary redoks'
    text: 'Odszukaj pierwiastek, którego stopień utlenienia rośnie (**utlenianie**), oraz pierwiastek, którego stopień utlenienia maleje (**redukcja**). Pomiń jony obserwatory (np. $\text{K}^+$, $\text{Na}^+$).'
  - title: 'Krok 2 – Zapisz osobne schematy równań połówkowych'
    text: 'Wypisz w jednym wierszu schemat procesu utleniania, a w drugim – schemat procesu redukcji, zachowując właściwą formę (jonową lub cząsteczkową) każdej drobiny.'
  - title: 'Krok 3 – Zbilansuj atomy pierwiastka zmieniającego stopień utlenienia'
    text: 'Zanim policzysz elektrony, wyrównaj liczbę atomów pierwiastka redoks po obu stronach! Klasyczny przykład: w $\text{Cr}_2\text{O}_7^{2-} \to 2\text{Cr}^{3+}$ po prawej musisz od razu wpisać **$2$** przed $\text{Cr}^{3+}$ (a w $\text{I}^- \to \text{I}_2$ wpisać **$2$** przed $\text{I}^-$).'
  - title: 'Krok 4 – Dopisz elektrony (e⁻)'
    text: 'Policz łączną zmianę stopnia utlenienia wszystkich atomów pierwiastka redoks w równaniu połówkowym. W procesie **utleniania** dopisz elektrony po stronie **prawej**, a w procesie **redukcji** – po stronie **lewej**.'
  - title: 'Krok 5 – Wyrównaj ładunek i atomy O oraz H zgodnie ze środowiskiem'
    text: 'Sprawdź sumę ładunków po lewej i po prawej (pamiętając, że każdy elektron wnosi ładunek $-1$!). Następnie: **w środowisku kwasowym** wyrównaj ładunek jonami **$\text{H}^+$**, a atomy tlenu i wodoru cząsteczkami **$\text{H}_2\text{O}$**; **w środowisku zasadowym** wyrównaj ładunek jonami **$\text{OH}^-$**, a atomy tlenu i wodoru cząsteczkami **$\text{H}_2\text{O}$**; **w środowisku obojętnym** po stronie substratów może pojawić się tylko **$\text{H}_2\text{O}$** (a po stronie produktów $\text{H}^+$ lub $\text{OH}^-$).'
  - title: 'Krok 6 – Wyrównaj liczbę elektronów, dodaj stronami i skróć'
    text: 'Pomnóż oba równania połówkowe przez najmniejsze liczby całkowite tak, aby liczba oddanych elektronów równała się liczbie pobranych. Dodaj równania stronami, skróć identyczne drobiny po obu stronach ($\text{H}_2\text{O}$, $\text{H}^+$, $\text{OH}^-$) i wykonaj **podwójną kontrolę**: bilans atomów (zwłaszcza tlenu!) oraz bilans ładunku.'
done: 'Algorytm 6 kroków opanowany!'
```

```callout
kind: wskazowka
title: 'Szybki trik dla tlenu w kroku 5 (dla tych, którzy wolą zaczynać od atomów O)'
text: |
  - **Środowisko kwasowe**: za każdy brakujący atom tlenu dodaj $1\ \text{H}_2\text{O}$ po stronie uboższej w tlen i $2\ \text{H}^+$ po stronie przeciwnej.
  - **Środowisko zasadowe**: za każdy nadmiarowy atom tlenu dodaj $1\ \text{H}_2\text{O}$ po stronie bogatszej w tlen i $2\ \text{OH}^-$ po stronie przeciwnej (albo najpierw wyrównaj ładunek za pomocą $\text{OH}^-$, a potem dołóż $\text{H}_2\text{O}$ – obie drogi prowadzą zawsze do tego samego wyniku!).
```

## Cztery wzorcowe bilanse elektronowo-jonowe krok po kroku

### 1. Środowisko kwasowe – redukcja MnO₄⁻ i Cr₂O₇²⁻

```derivation
title: 'Przykład 1 – Środowisko kwasowe: MnO₄⁻ + Fe²⁺ + H⁺ → Mn²⁺ + Fe³⁺ + H₂O'
intro: 'Zbilansuj równanie jonowe skrócone, a następnie zapisz pełną postać cząsteczkową dla substratów $\text{KMnO}_4$, $\text{FeSO}_4$ i $\text{H}_2\text{SO}_4$.'
steps:
  - label: 'Utlenianie ($\text{Fe}^{+\text{II}} \to \text{Fe}^{+\text{III}}$)'
    eq: '\text{Fe}^{2+} \longrightarrow \text{Fe}^{3+} + e^- \qquad |\cdot 5'
    op: 'Żelazo oddaje $1$ elektron; ładunek po obu stronach wynosi $+2$'
  - label: 'Redukcja ($\text{Mn}^{+\text{VII}} \to \text{Mn}^{+\text{II}}$)'
    eq: '\text{MnO}_4^- + 5e^- + 8\text{H}^+ \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O} \qquad |\cdot 1'
    op: 'Mangan pobiera $5e^-$; po lewej ładunek $(-1)+(-5)=-6$, po prawej $+2$, więc dodajemy $8\text{H}^+$ po lewej i $4\text{H}_2\text{O}$ po prawej'
    why: 'Kontrola tlenu: $4\text{ O}$ po lewej i $4\text{ O}$ po prawej; wodór: $8\text{ H} = 4 \cdot 2\text{ H}$; ładunek: $-1 - 5 + 8 = +2$.'
  - label: 'Dodanie stronami (jonowo skrócone)'
    eq: '\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \longrightarrow \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}'
    op: 'Kontrola ładunku: $-1 + 10 + 8 = +17$ po lewej oraz $+2 + 15 = +17$ po prawej'
  - label: 'Przejście do postaci cząsteczkowej (uwaga na Fe₂(SO₄)₃!)'
    eq: '2\text{KMnO}_4 + 10\text{FeSO}_4 + 8\text{H}_2\text{SO}_4 \longrightarrow \text{K}_2\text{SO}_4 + 2\text{MnSO}_4 + 5\text{Fe}_2(\text{SO}_4)_3 + 8\text{H}_2\text{O}'
    op: 'Mnożymy równanie jonowe przez $2$, aby uzyskać parzystą liczbę atomów $\text{Fe}$ dla $\text{Fe}_2(\text{SO}_4)_3$ i parzystą liczbę $\text{K}^+$ dla $\text{K}_2\text{SO}_4$'
final: '\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \longrightarrow \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}'
```

```derivation
title: 'Przykład 2 – Środowisko kwasowe z dwoma atomami chromu: Cr₂O₇²⁻ + SO₃²⁻ + H⁺'
intro: 'Zbilansuj równanie reakcji jonów dichromianowych(VI) z jonami siarczanowymi(IV) w środowisku kwasowym (pomarańczowy roztwór zmienia barwę na zieloną).'
steps:
  - label: 'Utlenianie ($\text{S}^{+\text{IV}} \to \text{S}^{+\text{VI}}$)'
    eq: '\text{SO}_3^{2-} + \text{H}_2\text{O} \longrightarrow \text{SO}_4^{2-} + 2e^- + 2\text{H}^+ \qquad |\cdot 3'
    op: 'Siarka oddaje $2e^-$; wyrównujemy ładunek ($-2$ vs $-4$) dodając $2\text{H}^+$ po prawej oraz $1\text{H}_2\text{O}$ po lewej'
  - label: 'Redukcja ($2\,\text{Cr}^{+\text{VI}} \to 2\,\text{Cr}^{+\text{III}}$)'
    eq: '\text{Cr}_2\text{O}_7^{2-} + 6e^- + 14\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O} \qquad |\cdot 1'
    op: 'Każdy z **dwóch** atomów $\text{Cr}$ pobiera $3e^-$ (razem $6e^-$!); ładunek: $-2 - 6 + 14 = +6 = 2 \cdot (+3)$'
    why: 'Najczęstszy błąd maturalny to wpisanie $3e^-$ zamiast $6e^-$ – zawsze najpierw postaw $2$ przed $\text{Cr}^{3+}$!'
  - label: 'Dodanie stronami przed skróceniem'
    eq: '\text{Cr}_2\text{O}_7^{2-} + 3\text{SO}_3^{2-} + 14\text{H}^+ + 3\text{H}_2\text{O} \longrightarrow 2\text{Cr}^{3+} + 3\text{SO}_4^{2-} + 6\text{H}^+ + 7\text{H}_2\text{O}'
    op: 'Skracamy $6\text{H}^+$ oraz $3\text{H}_2\text{O}$ po obu stronach'
  - label: 'Końcowe równanie jonowe skrócone'
    eq: '\text{Cr}_2\text{O}_7^{2-} + 3\text{SO}_3^{2-} + 8\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 3\text{SO}_4^{2-} + 4\text{H}_2\text{O}'
    op: 'Sprawdzenie: tlen $7+9=16$ vs $12+4=16$; ładunek $-2-6+8=0$ vs $+6-6=0$'
final: '\text{Cr}_2\text{O}_7^{2-} + 3\text{SO}_3^{2-} + 8\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 3\text{SO}_4^{2-} + 4\text{H}_2\text{O}'
```

### 2. Środowisko obojętne i silnie zasadowe

```derivation
title: 'Przykład 3 – Środowisko obojętne: MnO₄⁻ + I⁻ + H₂O → MnO₂↓ + I₂ + OH⁻'
intro: 'Zbilansuj równanie reakcji manganianu(VII) potasu z jodkiem potasu w środowisku obojętnym (powstaje brunatny osad $\text{MnO}_2$ i brązowy jod, a roztwór staje się zasadowy!).'
steps:
  - label: 'Utlenianie ($2\,\text{I}^{-\text{I}} \to \text{I}_2^0$)'
    eq: '2\text{I}^- \longrightarrow \text{I}_2 + 2e^- \qquad |\cdot 3'
    op: 'Dwa jony jodkowe oddają razem $2$ elektrony'
  - label: 'Redukcja ($\text{Mn}^{+\text{VII}} \to \text{Mn}^{+\text{IV}}$ w środowisku obojętnym)'
    eq: '\text{MnO}_4^- + 3e^- + 2\text{H}_2\text{O} \longrightarrow \text{MnO}_2\downarrow + 4\text{OH}^- \qquad |\cdot 2'
    op: 'Po lewej ładunek wynosi $-1 - 3 = -4$, więc po prawej dopisujemy $4\text{OH}^-$, a atomy wodoru i tlenu wyrównujemy $2\text{H}_2\text{O}$ po lewej'
    why: 'W środowisku obojętnym jako substrat może wystąpić wyłącznie $\text{H}_2\text{O}$; jony $\text{OH}^-$ pojawiają się dopiero jako produkt po prawej stronie.'
  - label: 'Dodanie stronami'
    eq: '2\text{MnO}_4^- + 6\text{I}^- + 4\text{H}_2\text{O} \longrightarrow 2\text{MnO}_2\downarrow + 3\text{I}_2 + 8\text{OH}^-'
    op: 'Kontrola: $\text{O}: 8 + 4 = 12$ vs $4 + 8 = 12$; ładunek: $-2 - 6 = -8$ vs $-8$'
final: '2\text{MnO}_4^- + 6\text{I}^- + 4\text{H}_2\text{O} \longrightarrow 2\text{MnO}_2\downarrow + 3\text{I}_2 + 8\text{OH}^-'
```

```derivation
title: 'Przykład 4 – Środowisko zasadowe (poziom mistrzowski): Al + NO₃⁻ + OH⁻ + H₂O → [Al(OH)₄]⁻ + NH₃↑'
intro: 'Glin w gorącym roztworze mocnej zasady redukuje jony azotanowe(V) aż do amoniaku (klasyczna reakcja wykrywania azotanów(V)!). Zbilansuj to równanie metodą elektronowo-jonową.'
steps:
  - label: 'Utlenianie ($\text{Al}^0 \to \text{Al}^{+\text{III}}$ jako hydroksokompleks)'
    eq: '\text{Al} + 4\text{OH}^- \longrightarrow [\text{Al}(\text{OH})_4]^- + 3e^- \qquad |\cdot 8'
    op: 'Glin oddaje $3e^-$; po prawej ładunek $-1 - 3 = -4$, więc po lewej wpisujemy $4\text{OH}^-$ (atomy $\text{O}$ i $\text{H}$ zgadzają się od razu!)'
  - label: 'Redukcja ($\text{N}^{+\text{V}} \to \text{N}^{-\text{III}}$ w środowisku zasadowym)'
    eq: '\text{NO}_3^- + 8e^- + 6\text{H}_2\text{O} \longrightarrow \text{NH}_3 + 9\text{OH}^- \qquad |\cdot 3'
    op: 'Zmiana z $+5$ na $-3$ to aż $8e^-$! Ładunek po lewej wynosi $-1 - 8 = -9$, więc po prawej dopisujemy $9\text{OH}^-$, a $12$ atomów $\text{H}$ po prawej ($3 + 9$) wymaga $6\text{H}_2\text{O}$ po lewej'
    why: 'Kontrola tlenu w redukcji: po lewej $3 + 6 = 9$, po prawej $9$ – perfekcyjny bilans!'
  - label: 'Dodanie stronami przed skróceniem OH⁻'
    eq: '8\text{Al} + 32\text{OH}^- + 3\text{NO}_3^- + 18\text{H}_2\text{O} \longrightarrow 8[\text{Al}(\text{OH})_4]^- + 3\text{NH}_3 + 27\text{OH}^-'
    op: '$\text{NWW}(3, 8) = 24$ elektrony; skracamy $27\text{OH}^-$ po obu stronach'
  - label: 'Końcowe równanie jonowe skrócone'
    eq: '8\text{Al} + 3\text{NO}_3^- + 5\text{OH}^- + 18\text{H}_2\text{O} \longrightarrow 8[\text{Al}(\text{OH})_4]^- + 3\text{NH}_3\uparrow'
    op: 'Kontrola: $\text{O}: 9 + 5 + 18 = 32$ vs $8 \cdot 4 = 32$; $\text{H}: 5 + 36 = 41$ vs $32 + 9 = 41$; ładunek: $-3 - 5 = -8$ vs $-8$'
final: '8\text{Al} + 3\text{NO}_3^- + 5\text{OH}^- + 18\text{H}_2\text{O} \longrightarrow 8[\text{Al}(\text{OH})_4]^- + 3\text{NH}_3\uparrow'
```

## Obowiązkowe doświadczenie: wpływ odczynu środowiska na redukcję KMnO₄

```scene
model: chemia/stopnie-utlenienia-drabina
title: 'Jak nisko schodzi mangan? Manganian(VII) w trzech środowiskach'
caption: 'Ten sam utleniacz (MnO₄⁻) i ten sam reduktor (SO₃²⁻), ale inne środowisko. Wybierz środowisko pod rysunkiem: strzałka pokazuje, na który szczebel schodzi mangan i ile elektronów przyjmuje. Obok barwa w probówce po reakcji (przybliżona).'
height: 520
markers: false
params: { tryb: reakcja, reakcja: mno4, srodowisko: kwasowe }
controls:
  - id: srodowisko
    label: Środowisko
    type: choice
    options: [{ value: kwasowe, label: 'kwasowe (H₂SO₄)' }, { value: obojetne, label: 'obojętne (H₂O)' }, { value: zasadowe, label: 'silnie zasadowe (NaOH)' }]
steps:
  - title: 'Kwasowe: aż do +II'
    text: 'W środowisku kwasowym mangan schodzi z $+\text{VII}$ aż do $+\text{II}$ i przyjmuje $5$ elektronów. Fiolet znika – roztwór jonów $\text{Mn}^{2+}$ jest bladoróżowy, prawie bezbarwny.'
    state: { srodowisko: kwasowe }
  - title: 'Obojętne: do +IV'
    text: 'Bez dodatku kwasu mangan zatrzymuje się na $+\text{IV}$ i przyjmuje $3$ elektrony – wytrąca się brunatny osad $\text{MnO}_2$. Jony $\text{OH}^-$ pojawiają się po stronie produktów.'
    state: { srodowisko: obojetne }
  - title: 'Silnie zasadowe: o jeden szczebel'
    text: 'W stężonym roztworze $\text{NaOH}$ mangan przyjmuje tylko $1$ elektron i przechodzi w zielony jon $\text{MnO}_4^{2-}$ (stopień $+\text{VI}$).'
    state: { srodowisko: zasadowe }
  - title: 'Wniosek: im więcej H⁺, tym niżej'
    text: 'Im więcej jonów $\text{H}^+$, tym niżej schodzi mangan i tym silniejszym utleniaczem jest $\text{MnO}_4^-$. Liczba przyjętych elektronów ($5$, $3$ albo $1$) decyduje o współczynnikach w bilansie.'
    state: { srodowisko: kwasowe }
  - title: 'Twoja kolej'
    text: 'Jon $\text{SO}_3^{2-}$ oddaje $2$ elektrony (siarka z $+\text{IV}$ na $+\text{VI}$). Przełączaj środowiska i ustal, ile jonów $\text{SO}_3^{2-}$ przypada na $2$ jony $\text{MnO}_4^-$ w każdym z nich.'
    state: { srodowisko: obojetne }
parts:
  - id: drabina
    name: Szczeble manganu
    text: 'Stopnie utlenienia manganu z barwami drobin: $\text{MnO}_4^-$ fioletowy, $\text{MnO}_4^{2-}$ zielony, $\text{MnO}_2$ brunatny, $\text{Mn}^{2+}$ bladoróżowy.'
  - id: strzalki
    name: Strzałka redukcji
    text: 'Pokazuje, o ile szczebli schodzi mangan – tyle elektronów przyjmuje jeden jon $\text{MnO}_4^-$.'
  - id: opis
    name: Równanie połówkowe
    text: 'Równanie redukcji $\text{MnO}_4^-$ w wybranym środowisku: $\text{H}^+$ i $\text{H}_2\text{O}$ w kwasowym, $\text{H}_2\text{O}$ i $\text{OH}^-$ w obojętnym.'
```

| Probówka | Środowisko | Dodany reduktor | Obserwacje (zmiana barwy) | Równanie połówkowe redukcji $\text{MnO}_4^-$ |
|---|---|---|---|---|
| **I** | Kwasowe ($\text{H}_2\text{SO}_4$) | $\text{Na}_2\text{SO}_3$ | Fioletowy roztwór **odbarwia się** (bezbarwny/bladoróżowy $\text{Mn}^{2+}$) | $\text{MnO}_4^- + 5e^- + 8\text{H}^+ \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$ |
| **II** | Obojętne ($\text{H}_2\text{O}$) | $\text{Na}_2\text{SO}_3$ | Fioletowy roztwór odbarwia się i wytrąca się **brunatny osad** ($\text{MnO}_2$) | $\text{MnO}_4^- + 3e^- + 2\text{H}_2\text{O} \to \text{MnO}_2\downarrow + 4\text{OH}^-$ |
| **III** | Silnie zasadowe (stęż. $\text{NaOH}$) | $\text{Na}_2\text{SO}_3$ | Fioletowy roztwór zmienia barwę na **intensywnie zieloną** ($\text{MnO}_4^{2-}$) | $\text{MnO}_4^- + e^- \to \text{MnO}_4^{2-}$ |

> **Wniosek laboratoryjny:** Im niższe pH roztworu (wyższe stężenie jonów $\text{H}^+$), tym silniejsze właściwości utleniające wykazuje jon $\text{MnO}_4^-$ i tym głębiej ulega redukcji (aż o $5$ stopni utlenienia w środowisku kwasowym, o $3$ w obojętnym i tylko o $1$ w silnie zasadowym).

## Przewidywanie kierunku reakcji redoks na podstawie potencjałów standardowych E°

Skąd wiemy, czy po wrzuceniu drutu miedzianego do roztworu $\text{FeCl}_3$ zajdzie reakcja, czy też nie? Odpowiedź daje **tablica standardowych potencjałów redukcyjnych $E^\circ$** (mierzonych w $298\text{ K}$, dla stężeń $1\ \text{mol/dm}^3$ i ciśnienia $1013\ \text{hPa}$, względem elektrody wodorowej $E^\circ = 0{,}00\text{ V}$).

```scene
model: chemia/redoks-potencjaly
title: 'Kto komu odda elektrony? Szereg potencjałów E°'
caption: 'Wybierz pod rysunkiem utleniacz i reduktor. Na osi E° (w skali) niebieska jest para, która przyjmuje elektrony, różowa – ta, która je oddaje; świecący odcinek to ΔE°. Z prawej bilans elektronów, pod spodem równania połówkowe z mnożnikami, równanie sumaryczne i ΔE°.'
height: 540
markers: false
params: { tryb: kierunek, utl: fe3, red: cu }
controls:
  - id: utl
    label: Utleniacz
    type: choice
    options: [{ value: zn, label: 'Zn²⁺' }, { value: h, label: 'H⁺' }, { value: cu, label: 'Cu²⁺' }, { value: i, label: 'I₂' }, { value: fe3, label: 'Fe³⁺' }, { value: br, label: 'Br₂' }, { value: cl, label: 'Cl₂' }, { value: mno4, label: 'MnO₄⁻ (H⁺)' }]
  - id: red
    label: Reduktor
    type: choice
    options: [{ value: mg, label: 'Mg' }, { value: al, label: 'Al' }, { value: zn, label: 'Zn' }, { value: fe, label: 'Fe' }, { value: h, label: 'H₂' }, { value: cu, label: 'Cu' }, { value: i, label: 'I⁻' }, { value: fe3, label: 'Fe²⁺' }, { value: br, label: 'Br⁻' }]
steps:
  - title: 'Miedź i jony Fe³⁺: trawienie płytek'
    text: 'Para $\text{Fe}^{3+}/\text{Fe}^{2+}$ ($+0{,}77\ \text{V}$) leży wyżej niż $\text{Cu}^{2+}/\text{Cu}$ ($+0{,}34\ \text{V}$). Elektrony przechodzą od dolnej pary do górnej: miedź je oddaje, jony $\text{Fe}^{3+}$ przyjmują. $\Delta E^\circ = +0{,}43\ \text{V} > 0$, więc reakcja zachodzi.'
    state: { utl: fe3, red: cu }
  - title: 'Ile drobin? Elektronów musi się zgadzać'
    text: 'Atom miedzi oddaje $2$ elektrony, a jon $\text{Fe}^{3+}$ przyjmuje tylko $1$. Liczba oddanych i przyjętych elektronów musi być równa, więc na jeden atom $\text{Cu}$ przypadają dwa jony $\text{Fe}^{3+}$. Mnożymy równania połówkowe – potencjału $E^\circ$ nie mnożymy.'
    state: { utl: fe3, red: cu }
    focus: elektrony
  - title: 'MnO₄⁻ i Fe²⁺: pięć na jeden'
    text: 'Mangan przyjmuje $5$ elektronów, jon $\text{Fe}^{2+}$ oddaje $1$ – stąd $5\text{Fe}^{2+}$ na jeden $\text{MnO}_4^-$, jak w przykładzie 1. Jony $\text{H}^+$ i cząsteczki wody pochodzą z równania połówkowego redukcji.'
    state: { utl: mno4, red: fe3 }
  - title: 'Zapis odwrotny: ΔE° < 0'
    text: 'Czy miedź wyprze cynk z roztworu soli cynku? Para $\text{Zn}^{2+}/\text{Zn}$ leży niżej niż $\text{Cu}^{2+}/\text{Cu}$, więc $\Delta E^\circ = -1{,}10\ \text{V} < 0$. Samorzutnie biegnie reakcja odwrotna: to cynk oddaje elektrony jonom $\text{Cu}^{2+}$.'
    state: { utl: zn, red: cu }
  - title: 'Twoja kolej: chlor i bromki'
    text: 'Czy chlor utleni jony bromkowe? Odczytaj położenie obu par na osi i sprawdź znak $\Delta E^\circ$. Potem wybierz inne pary utleniacza i reduktora.'
    state: { utl: cl, red: br }
parts:
  - id: os
    name: Oś potencjałów E°
    text: 'Pary z tablicy w skali: im wyżej, tym silniejszy utleniacz (forma utleniona), im niżej, tym silniejszy reduktor (forma zredukowana). Odcinek między wybranymi parami to $\Delta E^\circ$.'
  - id: elektrony
    name: Bilans elektronów
    text: 'Ile drobin utleniacza i reduktora potrzeba, żeby liczba przyjętych elektronów była równa liczbie oddanych (najmniejsza wspólna wielokrotność).'
  - id: rownania
    name: Równania i ΔE°
    text: 'Równania połówkowe z mnożnikami, równanie sumaryczne po skróceniu $\text{H}^+$ i $\text{H}_2\text{O}$ oraz $\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}}$.'
```

| Półogniwo (forma utleniona / forma zredukowana) | Równanie redukcji | $E^\circ\ [\text{V}]$ | Tendencja |
|---|---|---|---|
| $\text{Mg}^{2+} / \text{Mg}$ | $\text{Mg}^{2+} + 2e^- \rightleftharpoons \text{Mg}$ | $-2{,}37$ | Bardzo silny reduktor ($\text{Mg}$) |
| $\text{Al}^{3+} / \text{Al}$ | $\text{Al}^{3+} + 3e^- \rightleftharpoons \text{Al}$ | $-1{,}66$ | Silny reduktor ($\text{Al}$) |
| $\text{Zn}^{2+} / \text{Zn}$ | $\text{Zn}^{2+} + 2e^- \rightleftharpoons \text{Zn}$ | $-0{,}76$ | Silny reduktor ($\text{Zn}$) |
| $\text{Fe}^{2+} / \text{Fe}$ | $\text{Fe}^{2+} + 2e^- \rightleftharpoons \text{Fe}$ | $-0{,}44$ | Reduktor ($\text{Fe}$) |
| $2\text{H}^+ / \text{H}_2$ | $2\text{H}^+ + 2e^- \rightleftharpoons \text{H}_2$ | $0{,}00$ | **Poziom odniesienia (SHE)** |
| $\text{Cu}^{2+} / \text{Cu}$ | $\text{Cu}^{2+} + 2e^- \rightleftharpoons \text{Cu}$ | $+0{,}34$ | Metal półszlachetny |
| $\text{I}_2 / 2\text{I}^-$ | $\text{I}_2 + 2e^- \rightleftharpoons 2\text{I}^-$ | $+0{,}54$ | Słaby utleniacz ($\text{I}_2$) |
| $\text{Fe}^{3+} / \text{Fe}^{2+}$ | $\text{Fe}^{3+} + e^- \rightleftharpoons \text{Fe}^{2+}$ | $+0{,}77$ | Utleniacz ($\text{Fe}^{3+}$) |
| $\text{Ag}^+ / \text{Ag}$ | $\text{Ag}^+ + e^- \rightleftharpoons \text{Ag}$ | $+0{,}80$ | Silniejszy utleniacz ($\text{Ag}^+$) |
| $\text{Br}_2 / 2\text{Br}^-$ | $\text{Br}_2 + 2e^- \rightleftharpoons 2\text{Br}^-$ | $+1{,}07$ | Silny utleniacz ($\text{Br}_2$) |
| $\text{Cl}_2 / 2\text{Cl}^-$ | $\text{Cl}_2 + 2e^- \rightleftharpoons 2\text{Cl}^-$ | $+1{,}36$ | Bardzo silny utleniacz ($\text{Cl}_2$) |
| $\text{MnO}_4^-, \text{H}^+ / \text{Mn}^{2+}$ | $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \rightleftharpoons \text{Mn}^{2+} + 4\text{H}_2\text{O}$ | $+1{,}51$ | Jeden z najsilniejszych utleniaczy |

```callout
kind: definicja
title: 'Kryterium samorzutności reakcji redoks w warunkach standardowych'
text: |
  - Im **wyższy** potencjał standardowy $E^\circ$, tym **silniejszym utleniaczem** jest forma utleniona (po lewej stronie równania redukcji).
  - Im **niższy** (bardziej ujemny) potencjał standardowy $E^\circ$, tym **silniejszym reduktorem** jest forma zredukowana (po prawej stronie).
  - Reakcja redoks przebiega **samorzutnie** w zapisanym kierunku (w warunkach standardowych) wtedy i tylko wtedy, gdy potencjał układu redukującego się (utleniacza) jest wyższy niż potencjał układu utleniającego się (reduktora):

    $$
    \Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}} > 0
    $$
  - **UWAGA KRYTYCZNA:** Potencjał $E^\circ$ jest wielkością intensywną (zależy od rodzaju pary, nie od liczby moli)! **NIGDY nie mnożymy $E^\circ$ przez współczynniki stechiometryczne** równania!
```

Sprawdźmy słynne pytanie ze wstępu: czy miedź $\text{Cu}$ roztworzy się w wodnym roztworze $\text{FeCl}_3$ (np. podczas trawienia płytek drukowanych PCB)?
- Mamy pary: $\text{Fe}^{3+}/\text{Fe}^{2+}$ ($E^\circ = +0{,}77\text{ V}$) oraz $\text{Cu}^{2+}/\text{Cu}$ ($E^\circ = +0{,}34\text{ V}$).
- Dla reakcji $\text{Cu} + 2\text{Fe}^{3+} \longrightarrow \text{Cu}^{2+} + 2\text{Fe}^{2+}$:
  $$
  \Delta E^\circ = E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) - E^\circ(\text{Cu}^{2+}/\text{Cu}) = 0{,}77\text{ V} - 0{,}34\text{ V} = +0{,}43\text{ V} > 0
  $$
- **Tak!** Reakcja przebiega samorzutnie – dokładnie tak elektronicy wytrawiają miedziane ścieżki na płytkach PCB!

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Bilans w środowisku zasadowym (utlenianie Cr(III) nadtlenkiem wodoru)'
prompt: 'Zbilansuj metodą elektronowo-jonową równanie utleniania zielonych jonów $[\text{Cr}(\text{OH})_4]^-$ za pomocą $\text{H}_2\text{O}_2$ w środowisku zasadowym do żółtych jonów chromianowych(VI) $\text{CrO}_4^{2-}$ (zapisz równania połówkowe i równanie końcowe).'
hint: 'Chrom przechodzi z $+\text{III}$ na $+\text{VI}$ (oddaje $3e^-$), a oba atomy tlenu w $\text{H}_2\text{O}_2$ redukują się z $-\text{I}$ na $-\text{II}$ w jonach $\text{OH}^-$ (pobierają razem $2e^-$).'
idea: 'W obu równaniach połówkowych używaj wyłącznie $\text{OH}^-$ i $\text{H}_2\text{O}$; $\text{NWW}(3, 2) = 6$.'
steps:
  - eq: '[\text{Cr}(\text{OH})_4]^- + 4\text{OH}^- \longrightarrow \text{CrO}_4^{2-} + 3e^- + 4\text{H}_2\text{O} \qquad |\cdot 2'
    op: 'Utlenianie: ładunek po prawej $-2-3=-5$, więc po lewej dodajemy $4\text{OH}^-$; $8$ atomów $\text{H}$ daje $4\text{H}_2\text{O}$'
  - eq: '\text{H}_2\text{O}_2 + 2e^- \longrightarrow 2\text{OH}^- \qquad |\cdot 3'
    op: 'Redukcja: oba atomy tlenu z $\text{H}_2\text{O}_2$ redukują się z $-\text{I}$ do $-\text{II}$'
  - eq: '2[\text{Cr}(\text{OH})_4]^- + 8\text{OH}^- + 3\text{H}_2\text{O}_2 \longrightarrow 2\text{CrO}_4^{2-} + 8\text{H}_2\text{O} + 6\text{OH}^-'
    op: 'Dodajemy stronami i skracamy $6\text{OH}^-$'
  - eq: '2[\text{Cr}(\text{OH})_4]^- + 3\text{H}_2\text{O}_2 + 2\text{OH}^- \longrightarrow 2\text{CrO}_4^{2-} + 8\text{H}_2\text{O}'
    op: 'Kontrola: $\text{O}: 8 + 6 + 2 = 16$ vs $8 + 8 = 16$; ładunek: $-2 - 2 = -4$ vs $-4$'
final: '2[\text{Cr}(\text{OH})_4]^- + 3\text{H}_2\text{O}_2 + 2\text{OH}^- \longrightarrow 2\text{CrO}_4^{2-} + 8\text{H}_2\text{O}'
```

```reveal
title: 'Ćwiczenie 2 – Bilans w środowisku kwasowym z nadtlenkiem wodoru jako reduktorem'
prompt: 'Zbilansuj równanie odbarwiania zakwaszonego roztworu $\text{KMnO}_4$ przez wodę utlenioną: $\text{MnO}_4^- + \text{H}_2\text{O}_2 + \text{H}^+ \to \text{Mn}^{2+} + \text{O}_2\uparrow + \text{H}_2\text{O}$.'
hint: 'Tym razem $\text{H}_2\text{O}_2$ jest reduktorem: oba atomy tlenu utleniają się z $-\text{I}$ do $0$ w $\text{O}_2$ (oddają razem $2e^-$).'
idea: 'Połącz redukcję $\text{MnO}_4^-$ ($5e^-$) z utlenianiem $\text{H}_2\text{O}_2$ ($2e^-$); $\text{NWW}(5, 2) = 10$.'
steps:
  - eq: '\text{H}_2\text{O}_2 \longrightarrow \text{O}_2\uparrow + 2e^- + 2\text{H}^+ \qquad |\cdot 5'
    op: 'Utlenianie nadtlenku wodoru do tlenu'
  - eq: '\text{MnO}_4^- + 5e^- + 8\text{H}^+ \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O} \qquad |\cdot 2'
    op: 'Redukcja jonów manganianowych(VII) w środowisku kwasowym'
  - eq: '2\text{MnO}_4^- + 5\text{H}_2\text{O}_2 + 16\text{H}^+ \longrightarrow 2\text{Mn}^{2+} + 5\text{O}_2\uparrow + 10\text{H}^+ + 8\text{H}_2\text{O}'
    op: 'Dodajemy stronami i skracamy $10\text{H}^+$'
  - eq: '2\text{MnO}_4^- + 5\text{H}_2\text{O}_2 + 6\text{H}^+ \longrightarrow 2\text{Mn}^{2+} + 5\text{O}_2\uparrow + 8\text{H}_2\text{O}'
    op: 'Kontrola: $\text{O}: 8 + 10 = 18$ vs $10 + 8 = 18$; ładunek: $-2 + 6 = +4$ vs $+4$'
final: '2\text{MnO}_4^- + 5\text{H}_2\text{O}_2 + 6\text{H}^+ \longrightarrow 2\text{Mn}^{2+} + 5\text{O}_2\uparrow + 8\text{H}_2\text{O}'
```

```reveal
title: 'Ćwiczenie 3 – Przewidywanie samorzutności reakcji z tablicy potencjałów E°'
prompt: 'Korzystając z potencjałów standardowych ($E^\circ(\text{I}_2/2\text{I}^-) = +0{,}54\text{ V}$, $E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) = +0{,}77\text{ V}$, $E^\circ(\text{Br}_2/2\text{Br}^-) = +1{,}07\text{ V}$, $E^\circ(\text{Cl}_2/2\text{Cl}^-) = +1{,}36\text{ V}$), sprawdź, które z reakcji zajdą samorzutnie, oblicz $\Delta E^\circ$ i zapisz równania zachodzących przemian: a) $\text{FeCl}_3 + \text{KI}$, b) $\text{FeCl}_3 + \text{KBr}$, c) $\text{Br}_2 + \text{KI}$.'
hint: 'Oblicz $\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}}$ dla każdego przypadku (bez mnożenia przez współczynniki!).'
parts:
  - label: 'a) Fe³⁺ + I⁻'
    steps:
      - eq: '\Delta E^\circ = E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) - E^\circ(\text{I}_2/2\text{I}^-) = 0{,}77\text{ V} - 0{,}54\text{ V} = +0{,}23\text{ V} > 0'
        op: '$\Delta E^\circ > 0$ – reakcja ZACHODZI samorzutnie'
      - eq: '2\text{Fe}^{3+} + 2\text{I}^- \longrightarrow 2\text{Fe}^{2+} + \text{I}_2'
        op: 'Zbilansowane równanie jonowe'
    final: '\text{Zachodzi: } 2\text{Fe}^{3+} + 2\text{I}^- \to 2\text{Fe}^{2+} + \text{I}_2 \quad (\Delta E^\circ = +0{,}23\text{ V})'
  - label: 'b) Fe³⁺ + Br⁻'
    steps:
      - eq: '\Delta E^\circ = E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) - E^\circ(\text{Br}_2/2\text{Br}^-) = 0{,}77\text{ V} - 1{,}07\text{ V} = -0{,}30\text{ V} < 0'
        op: '$\Delta E^\circ < 0$ – reakcja NIE ZACHODZI (to brom utlenia $\text{Fe}^{2+}$ do $\text{Fe}^{3+}$, a nie odwrotnie!)'
    final: '\text{Nie zachodzi } (\Delta E^\circ = -0{,}30\text{ V})'
  - label: 'c) Br₂ + I⁻'
    steps:
      - eq: '\Delta E^\circ = E^\circ(\text{Br}_2/2\text{Br}^-) - E^\circ(\text{I}_2/2\text{I}^-) = 1{,}07\text{ V} - 0{,}54\text{ V} = +0{,}53\text{ V} > 0'
        op: '$\Delta E^\circ > 0$ – brom wypiera jod z jodku potasu'
      - eq: '\text{Br}_2 + 2\text{I}^- \longrightarrow 2\text{Br}^- + \text{I}_2'
        op: 'Zbilansowane równanie jonowe'
    final: '\text{Zachodzi: } \text{Br}_2 + 2\text{I}^- \to 2\text{Br}^- + \text{I}_2 \quad (\Delta E^\circ = +0{,}53\text{ V})'
```

## Utrwalenie: kolejność algorytmu i dobór środowiska

```order
title: 'Ułóż etapy metody bilansu elektronowo-jonowego we właściwej kolejności'
items:
  - 'Wyznacz stopnie utlenienia i zidentyfikuj parę utlenianą oraz redukowaną.'
  - 'Zapisz osobne schematy równań połówkowych utleniania i redukcji.'
  - 'Zbilansuj liczbę atomów pierwiastka zmieniającego stopień utlenienia (np. $2\text{Cr}^{3+}$).'
  - 'Dopisz odpowiednią liczbę elektronów $e^-$ (po prawej w utlenianiu, po lewej w redukcji).'
  - 'Wyrównaj ładunek oraz atomy $\text{O}$ i $\text{H}$ za pomocą $\text{H}^+/\text{H}_2\text{O}$ albo $\text{OH}^-/\text{H}_2\text{O}$.'
  - 'Pomnóż równania połówkowe, dodaj stronami, skróć wspólne składniki i sprawdź bilans ładunku.'
```

```match
title: 'Dopasuj środowisko redukcji KMnO₄ do produktu i barwy'
pairs:
  - left: 'środowisko kwasowe ($\text{H}_2\text{SO}_4$)'
    right: '$\text{Mn}^{2+}$ (roztwór bezbarwny, zmiana o $5e^-$)'
  - left: 'środowisko obojętne ($\text{H}_2\text{O}$)'
    right: '$\text{MnO}_2\downarrow$ (brunatny osad, zmiana o $3e^-$)'
  - left: 'środowisko silnie zasadowe (stęż. $\text{NaOH}$)'
    right: '$\text{MnO}_4^{2-}$ (roztwór zielony, zmiana o $1e^-$)'
  - left: 'redukcja $\text{Cr}_2\text{O}_7^{2-}$ w środowisku kwasowym'
    right: '$2\text{Cr}^{3+}$ (roztwór zmienia barwę z pomarańczowej na zieloną, $6e^-$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – bilans elektronowo-jonowy i potencjały standardowe'
questions:
  - question: 'Ile moli elektronów pobiera $1\text{ mol}$ jonów dichromianowych(VI) $\text{Cr}_2\text{O}_7^{2-}$ podczas redukcji do $\text{Cr}^{3+}$ w środowisku kwasowym?'
    options:
      - text: '$3\text{ mole } e^-$'
        feedback: '$3$ elektrony przypadają na **jeden** atom chromu, a w jonie $\text{Cr}_2\text{O}_7^{2-}$ są **dwa** atomy chromu!'
      - text: '$6\text{ moli } e^-$'
        correct: true
      - text: '$5\text{ moli } e^-$'
        feedback: '$5$ elektronów pobiera $1\text{ mol}$ jonów $\text{MnO}_4^-$ w środowisku kwasowym.'
      - text: '$14\text{ moli } e^-$'
        feedback: '$14$ to liczba moli jonów $\text{H}^+$, a nie elektronów.'
    explanation: 'Równanie połówkowe ma postać $\text{Cr}_2\text{O}_7^{2-} + 6e^- + 14\text{H}^+ \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$: dwa atomy chromu zmieniają stopień z $+\text{VI}$ na $+\text{III}$ ($2 \cdot 3 = 6$ elektronów).'
  - question: 'W zbilansowanym równaniu jonowym $a\,\text{MnO}_4^- + b\,\text{I}^- + c\,\text{H}_2\text{O} \to d\,\text{MnO}_2 + e\,\text{I}_2 + f\,\text{OH}^-$ współczynnik przy jonach $\text{OH}^-$ (najmniejsze liczby całkowite) wynosi:'
    options:
      - text: '$4$'
        feedback: '$4\text{OH}^-$ występuje w jednym równaniu połówkowym, które trzeba pomnożyć przez $2$, aby wyrównać $3e^-$ i $2e^-$.'
      - text: '$6$'
        feedback: '$6$ to współczynnik przy jonach $\text{I}^-$.'
      - text: '$8$'
        correct: true
      - text: '$2$'
        feedback: 'Z takim współczynnikiem nie zgadza się ani bilans ładunku, ani bilans wodoru.'
    explanation: 'Pełne równanie to $2\text{MnO}_4^- + 6\text{I}^- + 4\text{H}_2\text{O} \to 2\text{MnO}_2\downarrow + 3\text{I}_2 + 8\text{OH}^-$ (bilans ładunku: $-8 = -8$).'
  - question: 'Dane są potencjały standardowe: $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V}$, $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}$, $E^\circ(\text{Ag}^+/\text{Ag}) = +0{,}80\text{ V}$. Która z poniższych substancji jest najsilniejszym utleniaczem, a która najsilniejszym reduktorem?'
    options:
      - text: 'Najsilniejszy utleniacz: $\text{Ag}^+$; najsilniejszy reduktor: $\text{Zn}$.'
        correct: true
      - text: 'Najsilniejszy utleniacz: $\text{Ag}$; najsilniejszy reduktor: $\text{Zn}^{2+}$.'
        feedback: 'Mylisz formy! $\text{Ag}$ jest formą już zredukowaną (nie może przyjąć elektronu), a $\text{Zn}^{2+}$ jest już utleniony.'
      - text: 'Najsilniejszy utleniacz: $\text{Zn}$; najsilniejszy reduktor: $\text{Ag}^+$.'
        feedback: 'Odwrotnie: im wyższy $E^\circ$, tym silniejszy utleniacz (forma utleniona).'
      - text: 'Najsilniejszy utleniacz: $\text{Cu}^{2+}$; najsilniejszy reduktor: $\text{Cu}$.'
        feedback: 'Miedź leży pośrodku tego zestawienia.'
    explanation: 'Najwyższy $E^\circ$ ($+0{,}80\text{ V}$) oznacza najsilniejszy utleniacz wśród form utlenionych ($\text{Ag}^+$); najniższy $E^\circ$ ($-0{,}76\text{ V}$) oznacza najsilniejszy reduktor wśród form zredukowanych ($\text{Zn}$).'
  - question: 'Dla reakcji $\text{Cu} + 2\text{Ag}^+ \to \text{Cu}^{2+} + 2\text{Ag}$ (gdzie $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}$ i $E^\circ(\text{Ag}^+/\text{Ag}) = +0{,}80\text{ V}$) wartość $\Delta E^\circ$ wynosi:'
    options:
      - text: '$2 \cdot 0{,}80 - 0{,}34 = +1{,}26\text{ V}$'
        feedback: 'Błąd krytyczny! Potencjałów standardowych $E^\circ$ NIGDY nie mnożymy przez współczynniki stechiometryczne!'
      - text: '$0{,}80 - 0{,}34 = +0{,}46\text{ V}$'
        correct: true
      - text: '$0{,}34 - 0{,}80 = -0{,}46\text{ V}$'
        feedback: 'Odejmujesz w odwrotnej kolejności: $\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}}$, a tu utleniaczem jest $\text{Ag}^+$.'
      - text: '$0{,}80 + 0{,}34 = +1{,}14\text{ V}$'
        feedback: 'Wzór to różnica $E^\circ_{\text{utl}} - E^\circ_{\text{red}}$, a nie suma.'
    explanation: 'Potencjał standardowy jest wielkością intensywną, dlatego $\Delta E^\circ = E^\circ(\text{Ag}^+/\text{Ag}) - E^\circ(\text{Cu}^{2+}/\text{Cu}) = 0{,}80\text{ V} - 0{,}34\text{ V} = +0{,}46\text{ V} > 0$.'
  - question: 'Do zakwaszonego $\text{H}_2\text{SO}_4$ roztworu $\text{KMnO}_4$ dodano roztwór $\text{FeSO}_4$. Jakie obserwacje i jaki stosunek molowy $n_{\text{MnO}_4^-} : n_{\text{Fe}^{2+}}$ odpowiadają pełnemu przereagowaniu?'
    options:
      - text: 'Pojawia się brunatny osad; stosunek $1 : 3$.'
        feedback: 'Brunatny osad $\text{MnO}_2$ powstaje w środowisku obojętnym, a nie kwasowym!'
      - text: 'Fioletowy roztwór odbarwia się (przechodzi w jasnożółty od $\text{Fe}^{3+}$); stosunek $1 : 5$.'
        correct: true
      - text: 'Roztwór staje się zielony; stosunek $1 : 1$.'
        feedback: 'Zielony $\text{MnO}_4^{2-}$ powstaje w środowisku silnie zasadowym.'
      - text: 'Fioletowy roztwór odbarwia się; stosunek $2 : 5$.'
        feedback: '$1\text{ mol}$ $\text{MnO}_4^-$ pobiera $5e^-$, a $1\text{ mol}$ $\text{Fe}^{2+}$ oddaje $1e^-$, więc stosunek wynosi $1 : 5$.'
    explanation: 'Z równania $\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \to \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$ wynika stosunek molowy $1 : 5$ oraz zanik fioletowej barwy jonów $\text{MnO}_4^-$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Bilans elektronowo-jonowy i kierunek redoks – najważniejsze wnioski'
text: |
  - **Metoda połówkowa (6 kroków)** gwarantuje pełny bilans atomów i ładunku: najpierw wyrównaj liczbę atomów pierwiastka redoks (np. $2\text{Cr}^{3+}$), potem dopisz $e^-$, następnie dobierz środowisko ($\text{H}^+/\text{H}_2\text{O}$ w kwasowym, $\text{OH}^-/\text{H}_2\text{O}$ w zasadowym, $\text{H}_2\text{O}$ po lewej w obojętnym), a na końcu pomnóż równania połówkowe i skróć.
  - **Środowisko decyduje o produkcie redukcji $\text{MnO}_4^-$**: kwasowe $\to \text{Mn}^{2+}$ (bezbarwny, $5e^-$), obojętne $\to \text{MnO}_2\downarrow$ (brunatny osad, $3e^-$), silnie zasadowe $\to \text{MnO}_4^{2-}$ (zielony, $1e^-$).
  - **Kierunek reakcji redoks** przewidujesz z warunku $\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}} > 0$ – silniejszy utleniacz (wyższe $E^\circ$) reaguje z silniejszym reduktorem (niższe $E^\circ$).
  - **Nigdy nie mnożysz $E^\circ$** przez współczynniki stechiometryczne równania!
```
