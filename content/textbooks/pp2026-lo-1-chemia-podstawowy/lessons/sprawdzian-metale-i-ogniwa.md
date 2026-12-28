---
title: "Sprawdzian: budowa metali i ogniwa jako źródła prądu"
requirements: ["II.3", "III.1", "VII.9", "VIII.1", "VIII.2", "VIII.3", "IX.1", "IX.2", "X.1", "X.2", "X.4"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie sprawdzisz opanowanie całego rozdziału o metalach, redoks i ogniwach w teście wyboru oraz zadaniach otwartych,'
  - 'zastosujesz wiedzę o trendach okresowych, wiązaniu metalicznym, jonach prostych, stopniach utlenienia, szeregu elektrochemicznym i ogniwie Volty w nowych sytuacjach problemowych,'
  - 'zdiagnozujesz na podstawie klucza odpowiedzi i tabeli zagadnień, które umiejętności są już w pełni opanowane, a co warto jeszcze utrwalić.'
keywords: [sprawdzian, metale, metaloidy, wiązanie metaliczne, jony proste, stopień utlenienia, redoks, szereg elektrochemiczny, ogniwo Volty]
---

## Instrukcja pracy i punktacja

Właściwości metali, reakcje utleniania-redukcji i ogniwa galwaniczne stoją za działaniem domowej instalacji elektrycznej, korozją konstrukcji oraz pracą każdej baterii i akumulatora. Ten sprawdzian trwa **45 minut** i pozwala sprawdzić opanowanie całego działu przed kolejnymi tematami o bilansie redoks, sile elektromotorycznej i ochronie przed korozją.

Zestaw składa się z dwóch części (łącznie **35 punktów**):
- **Część I – Test wyboru (9 pytań, 9 punktów):** sprawdza precyzję posługiwania się pojęciami, wzorami i regułami z natychmiastową informacją zwrotną.
- **Część II – Zadania otwarte z kluczem odpowiedzi (8 zadań, 26 punktów):** zapisz najpierw pełne rozwiązania (z równaniami i uzasadnieniami) na kartce lub w zeszycie. Dopiero potem odsłoń klucz i policz zdobyte punkty.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie przed sprawdzianem'
prompt: 'Jeśli przed startem lub po sprawdzeniu wyników chcesz odświeżyć konkretny temat, otwórz wybraną kartę.'
tabs:
  - label: 'Pełna powtórka rozdziału'
    text: 'Zestawienie trendów okresowych, wiązania metalicznego, stopni utlenienia, szeregu elektrochemicznego oraz zasady działania ogniw.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/powtorka-metale-i-ogniwa
    linkLabel: 'Wróć do powtórki rozdziału'
  - label: 'Wiązanie metaliczne i przewodnictwo'
    text: 'Sieć dodatnich kationów w morzu swobodnych elektronów wyjaśnia przewodnictwo elektryczne i cieplne, kowalność, ciągliwość i połysk metali.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-metaliczne-i-przewodnictwo
    linkLabel: 'Wróć do lekcji o wiązaniu metalicznym'
  - label: 'Jony proste i stopnie utlenienia'
    text: 'Pierwiastek w stanie wolnym ma stopień utlenienia $0$, a w jonie prostym równy jego ładunkowi. Reduktor oddaje elektrony i ulega utlenieniu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do lekcji o stopniach utlenienia'
  - label: 'Ogniwo Volty i przepływ ładunków'
    text: 'Anoda (`-`) to bardziej aktywny metal (utlenianie), katoda (`+`) to miejsce redukcji. Elektrony płyną drutem od anody do katody, a w roztworze wędrują jony.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: 'Wróć do laboratorium o ogniwie Volty'
```

```callout
kind: wskazowka
title: Pomoc naukowa podczas sprawdzianu
text: 'Podczas rozwiązywania zadań korzystaj z **układu okresowego pierwiastków** oraz **szeregu elektrochemicznego metali** ($\text{K}$, $\text{Na}$, $\text{Mg}$, $\text{Al}$, $\text{Zn}$, $\text{Fe}$, $\text{Pb}$, $(\text{H})$, $\text{Cu}$, $\text{Ag}$, $\text{Au}$) – dokładnie tak, jak na prawdziwym sprawdzianie i maturze z chemii! Zwracaj uwagę na precyzję zapisu ładunków jonów ($\text{Mg}^{2+}$) oraz stopni utlenienia ($+\text{II}$, $0$, $-\text{I}$).'
```

## Część I – Test wyboru (9 pkt)

```quiz
title: 'Sprawdzian – część I: pytania zamknięte'
questions:
  - question: '1. Który ciąg pierwiastków okresu 3 został uporządkowany w kolejności od metalu przez metaloid do niemetalu, a zarazem zgodnie z MALEJĄCYM promieniem atomowym?'
    options:
      - text: '$\text{Na}, \text{Mg}, \text{Si}, \text{S}, \text{Cl}$'
        correct: true
      - text: '$\text{Cl}, \text{S}, \text{Si}, \text{Mg}, \text{Na}$'
        feedback: 'Ta kolejność biegnie od niemetalu do metalu i odpowiada rosnącemu, a nie malejącemu promieniowi atomowemu.'
      - text: '$\text{Na}, \text{Al}, \text{P}, \text{Si}, \text{Cl}$'
        feedback: 'Fosfor ($\text{P}$, grupa 15) leży na prawo od krzemu ($\text{Si}$, grupa 14), więc ma mniejszy promień niż krzem i jest niemetalem.'
      - text: '$\text{Li}, \text{Na}, \text{K}, \text{Si}, \text{Cl}$'
        feedback: 'Lit i potas nie należą do okresu 3 ($\text{Li}$ – okres 2, $\text{K}$ – okres 4).'
    explanation: 'W okresie 3 od lewej do prawej rośnie ładunek jądra przy 3 powłokach, więc promień maleje, a charakter zmienia się od metali ($\text{Na, Mg, Al}$) przez metaloid ($\text{Si}$) do niemetali ($\text{P, S, Cl}$).'
  - question: '2. Które zdanie poprawnie opisuje zmiany aktywności chemicznej w dół grup układu okresowego?'
    options:
      - text: 'W grupie 1 aktywność metali rośnie ($\text{Li} < \text{Na} < \text{K}$), a w grupie 17 aktywność niemetali maleje ($\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$).'
        correct: true
      - text: 'W obu grupach aktywność rośnie w dół, ponieważ rośnie promień atomowy.'
        feedback: 'Większy promień ułatwia oddawanie elektronów (metale), ale utrudnia przyjmowanie elektronów (niemetale).'
      - text: 'W grupie 1 aktywność maleje w dół, a w grupie 17 rośnie.'
        feedback: 'Jest dokładnie odwrotnie – potas reaguje z wodą znacznie gwałtowniej niż lit, a fluor jest znacznie aktywniejszy od jodu.'
  - question: '3. Zaznacz WSZYSTKIE właściwości metali wynikające bezpośrednio z obecności zdelokalizowanych, swobodnych elektronów w wiązaniu metalicznym:'
    multiple: true
    options:
      - text: 'Dobre przewodnictwo elektryczne już w stanie stałym.'
        correct: true
      - text: 'Kowalność i ciągliwość (możliwość przesuwania warstw kationów bez pękania kryształu).'
        correct: true
      - text: 'Metaliczny połysk i wysokie przewodnictwo cieplne.'
        correct: true
      - text: 'Kruchość pod uderzeniem młotkiem i brak przewodnictwa prądu w stanie stałym.'
        feedback: 'To są cechy kryształów jonowych (np. $\text{NaCl}$), a nie metali.'
    explanation: 'Model „morza” swobodnych elektronów otaczającego sieć dodatnich kationów tłumaczy jednocześnie przewodnictwo elektryczne i cieplne, kowalność, ciągliwość oraz metaliczny połysk.'
  - question: '4. Które dwa jony proste mają identyczną konfigurację elektronową jak atom argonu ($\text{Ar}$, $Z = 18$)?'
    options:
      - text: '$\text{Ca}^{2+}$ oraz $\text{S}^{2-}$'
        correct: true
      - text: '$\text{Mg}^{2+}$ oraz $\text{O}^{2-}$'
        feedback: 'Oba te jony mają po $10$ elektronów – konfigurację neonu ($\text{Ne}$), nie argonu.'
      - text: '$\text{K}^+$ oraz $\text{F}^-$'
        feedback: '$\text{K}^+$ ma $18$ elektronów (jak $\text{Ar}$), ale $\text{F}^-$ ma tylko $10$ elektronów (jak $\text{Ne}$).'
      - text: '$\text{Na}^+$ oraz $\text{Cl}^-$'
        feedback: '$\text{Cl}^-$ ma konfigurację argonu ($18\text{e}^-$), ale $\text{Na}^+$ ma konfigurację neonu ($10\text{e}^-$).'
  - question: '5. Wskaż poprawny zestaw stopni utlenienia kolejno dla podkreślonych form: $\text{Zn}$, $\text{Br}_2$, $\text{K}^+$, $\text{O}^{2-}$:'
    options:
      - text: '$0$, $0$, $+\text{I}$, $-\text{II}$'
        correct: true
      - text: '$+\text{II}$, $-\text{I}$, $+\text{I}$, $-\text{II}$'
        feedback: '$\text{Zn}$ i $\text{Br}_2$ są pierwiastkami w stanie wolnym (formie elementarnej) – ich stopień utlenienia wynosi $0$.'
      - text: '$0$, $-\text{I}$, $+\text{I}$, $-\text{II}$'
        feedback: 'Cząsteczka $\text{Br}_2$ składa się z dwóch identycznych atomów bromu – ma stopień utlenienia $0$.'
  - question: '6. W reakcji $\text{Ca} + \text{Cl}_2 \to \text{CaCl}_2$ (jonowo: $\text{Ca} + \text{Cl}_2 \to \text{Ca}^{2+} + 2\text{Cl}^-$):'
    options:
      - text: '$\text{Ca}$ jest reduktorem i ulega utlenieniu, a $\text{Cl}_2$ jest utleniaczem i ulega redukcji.'
        correct: true
      - text: '$\text{Ca}$ jest utleniaczem i ulega utlenieniu, a $\text{Cl}_2$ jest reduktorem i ulega redukcji.'
        feedback: 'Substancja ulegająca utlenieniu (oddająca elektrony) jest zawsze **reduktorem**, a ulegająca redukcji – **utleniaczem**.'
      - text: 'stopień utlenienia chloru rośnie z $0$ do $-\text{I}$.'
        feedback: 'Przejście z $0$ na $-\text{I}$ to **spadek** stopnia utlenienia, czyli redukcja.'
  - question: '7. Do trzech probówek z rozcieńczonym $\text{HCl(aq)}$ wrzucono osobno równe kawałki $\text{Cu}$, $\text{Zn}$ i $\text{Mg}$. Który zapis poprawnie przedstawia obserwacje oraz równanie dla probówki z magnezem?'
    options:
      - text: 'Magnez reaguje najburzliwiej, cynk spokojniej, miedź nie reaguje; zapis jonowy skrócony: $\text{Mg} + 2\text{H}^+ \to \text{Mg}^{2+} + \text{H}_2\uparrow$.'
        correct: true
      - text: 'Cynk reaguje burzliwiej od magnezu, a miedź wydziela bąbelki bardzo powoli; $\text{Mg} + 2\text{Cl}^- \to \text{MgCl}_2$.'
        feedback: 'Magnez leży w szeregu elektrochemicznym przed cynkiem (jest aktywniejszy), a miedź leży za wodorem i w ogóle nie reaguje z $\text{HCl}$.'
      - text: 'Wszystkie trzy metale wydzielają wodór z jednakową szybkością; $\text{Mg} + \text{H}^+ \to \text{Mg}^+ + \text{H}$.'
        feedback: 'Magnez tworzy jon $\text{Mg}^{2+}$, wodór wydziela się jako cząsteczki $\text{H}_2$, a miedź w ogóle nie reaguje.'
  - question: '8. W klasycznym ogniwie Volty zbudowanym z elektrod $\text{Zn}$ i $\text{Cu}$ zanurzonych w rozcieńczonym kwasie siarkowym(VI):'
    options:
      - text: 'anodą (`-`) jest $\text{Zn}$ ($\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$), katodą (`+`) jest $\text{Cu}$ ($2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$), a elektrony płyną drutem od $\text{Zn}$ do $\text{Cu}$.'
        correct: true
      - text: 'anodą (`+`) jest $\text{Cu}$, a katodą (`-`) jest $\text{Zn}$.'
        feedback: 'W ogniwie galwanicznym anoda ma znak ujemny (`-`) i tworzy ją bardziej aktywny metal ($\text{Zn}$), a katoda ma znak dodatni (`+`, tutaj $\text{Cu}$).'
      - text: 'elektrony płyną drutem od $\text{Cu}$ do $\text{Zn}$, a kationy w roztworze płyną do anody.'
        feedback: 'Elektrony płyną od anody $\text{Zn}$ (`-`) do katody $\text{Cu}$ (`+`), a kationy w roztworze wędrują ku katodzie (`+`).'
  - question: '9. Co powoduje spadek napięcia w ogniwie Volty w trakcie jego pracy i jak wyeliminowano to zjawisko w ogniwie Daniella?'
    options:
      - text: 'Polaryzacja katody pęcherzykami $\text{H}_2$; w ogniwie Daniella na katodzie redukują się jony $\text{Cu}^{2+}$ do metalicznej miedzi zamiast jonów $\text{H}^+$ do gazu.'
        correct: true
      - text: 'Brak elektronów w blaszce cynkowej; w ogniwie Daniella dodano zewnętrzną ładowarkę.'
        feedback: 'Ogniwo Daniella nie potrzebuje ładowarki – usuwa bąbelki wodoru, zastępując redukcję $\text{H}^+$ redukcją $\text{Cu}^{2+}$.'
      - text: 'Roztwarzanie elektrody miedzianej w kwasie; w ogniwie Daniella zastąpiono miedź srebrem.'
        feedback: 'Miedź nie roztwarza się w ogniwie Volty, a w ogniwie Daniella nadal stosuje się parę $\text{Zn}$–$\text{Cu}$.'
```

## Część II – Zadania otwarte (26 pkt)

Rozwiąż każde zadanie samodzielnie na kartce, a następnie porównaj swoją odpowiedź z kluczem i przyznaj sobie punkty.

```reveal
title: 'Zadanie 1 (3 pkt) – Klasyfikacja pierwiastków i trendy okresowe'
prompt: |
  Przeanalizuj dane tablicowe dla czterech pierwiastków:
  - Pierwiastek A ($Z = 11$, okres 3, grupa 1): promień $186\ \text{pm}$, elektroujemność $0{,}93$.
  - Pierwiastek B ($Z = 14$, okres 3, grupa 14): promień $118\ \text{pm}$, elektroujemność $1{,}90$.
  - Pierwiastek C ($Z = 17$, okres 3, grupa 17): promień $99\ \text{pm}$, elektroujemność $3{,}16$.
  - Pierwiastek D ($Z = 19$, okres 4, grupa 1): promień $227\ \text{pm}$, elektroujemność $0{,}82$.

  a) Podaj symbole pierwiastków A, B, C, D i zaklasyfikuj każdy z nich jako metal, niemetal lub metaloid.
  b) Wyjaśnij, dlaczego promień atomowy maleje od A do C, mimo że rośnie liczba elektronów w atomie.
  c) Porównaj aktywność chemiczną metali A i D wobec wody i uzasadnij różnicę budową ich atomów.
hint: 'Skorzystaj z układu okresowego do odczytania symboli. Pamiętaj o liczbie powłok elektronowych i ładunku jądra.'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt):**
  - **a) (1 pkt):** A = $\text{Na}$ (metal), B = $\text{Si}$ (metaloid / półmetal), C = $\text{Cl}$ (niemetal), D = $\text{K}$ (metal).
  - **b) (1 pkt):** Pierwiastki A, B i C leżą w tym samym okresie 3, więc wszystkie mają dokładnie **3 powłoki elektronowe**. Jednocześnie w prawo rośnie ładunek dodatni jądra (od $+11$ do $+17$), który coraz silniej przyciąga powłokę walencyjną, zmniejszając promień atomowy.
  - **c) (1 pkt):** Aktywniejszy jest **potas D ($\text{K}$)** niż sód A ($\text{Na}$), ponieważ potas ma o jedną powłokę elektronową więcej (4 zamiast 3) i większy promień atomowy. Jego pojedynczy elektron walencyjny leży dalej od jądra, jest słabiej przyciągany (niższa elektroujemność) i łatwiej go oddać.
```

```reveal
title: 'Zadanie 2 (3 pkt) – Wiązanie metaliczne w porównaniu z wiązaniem jonowym'
prompt: 'Na stole leżą drut miedziany ($\text{Cu}$) oraz duży kryształ chlorku sodu ($\text{NaCl}$). Wyjaśnij, odwołując się wprost do budowy mikroskopowej obu substancji: (a) dlaczego miedź przewodzi prąd elektryczny w temperaturze pokojowej, a stały $\text{NaCl}$ nie; (b) dlaczego drut miedziany można rozklepać na płaską blaszkę, podczas gdy kryształ $\text{NaCl}$ pod uderzeniem młotkiem rozpada się na okruchy.'
hint: 'Opisz wyraźnie kationy metalu i „morze” swobodnych elektronów w $\text{Cu}$ oraz sztywną sieć naprzemiennych jonów $\text{Na}^+$ i $\text{Cl}^-$ w soli.'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt):**
  - **Budowa wiązania metalicznego (1 pkt):** W krysztale miedzi dodatnie kationy metalu tworzą sieć krystaliczną zanurzoną we wspólnym, ruchliwym „morzu” zdelokalizowanych, swobodnych elektronów.
  - **a) Przewodnictwo (1 pkt):** Po przyłożeniu napięcia swobodne elektrony w miedzi płyną uporządkowanie przez cały kryształ (prąd elektryczny). W stałym $\text{NaCl}$ jony $\text{Na}^+$ i $\text{Cl}^-$ są sztywno unieruchomione w węzłach sieci i nie mogą się przemieszczać, więc kryształ jest izolatorem.
  - **b) Kowalność vs kruchość (1 pkt):** Przy uderzeniu w miedź warstwy kationów przesuwają się względem siebie, a bezkierunkowe „morze” elektronów natychmiast dalej je spaja – metal odkształca się bez pękania. W krysztale jonowym $\text{NaCl}$ przesunięcie warstwy ustawia obok siebie jony jednoimienne ($\text{Na}^+$ przy $\text{Na}^+$, $\text{Cl}^-$ przy $\text{Cl}^-$), które gwałtownie się odpychają i rozrywają kryształ.
```

```reveal
title: 'Zadanie 3 (3 pkt) – Jony proste i konfiguracja gazu szlachetnego'
prompt: 'Uzupełnij poniższy opis dla atomów: litu ($\text{Li}$), wapnia ($\text{Ca}$), tlenu ($\text{O}$) oraz bromu ($\text{Br}$). Dla każdego z tych czterech pierwiastków: (a) określ, ile elektronów oddaje lub przyjmuje atom, aby utworzyć trwały jon prosty; (b) napisz poprawny wzór tego jonu prostego; (c) podaj symbol gazu szlachetnego o takiej samej liczbie i konfiguracji elektronów.'
hint: 'Sprawdź numer grupy każdego pierwiastka: $\text{Li}$ – gr. 1, $\text{Ca}$ – gr. 2, $\text{O}$ – gr. 16, $\text{Br}$ – gr. 17.'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt – 3 pkt za wszystkie 4 wiersze bezbłędne, 2 pkt za 3 poprawne, 1 pkt za 2 poprawne):**
  - **Lit ($\text{Li}$, gr. 1):** oddaje $1\text{e}^-$ $\to$ **$\text{Li}^+$** $\to$ konfiguracja **$\text{He}$** (dublet $K^2$).
  - **Wapń ($\text{Ca}$, gr. 2):** oddaje $2\text{e}^-$ $\to$ **$\text{Ca}^{2+}$** $\to$ konfiguracja **$\text{Ar}$** (oktet $K^2 L^8 M^8$).
  - **Tlen ($\text{O}$, gr. 16):** przyjmuje $2\text{e}^-$ $\to$ **$\text{O}^{2-}$** $\to$ konfiguracja **$\text{Ne}$** (oktet $K^2 L^8$).
  - **Brom ($\text{Br}$, gr. 17):** przyjmuje $1\text{e}^-$ $\to$ **$\text{Br}^-$** $\to$ konfiguracja **$\text{Kr}$** (oktet na powłoce $N$).
```

```reveal
title: 'Zadanie 4 (3 pkt) – Stopnie utlenienia, utleniacz i reduktor'
prompt: 'Podczas spalania sodu w parach siarki powstaje siarczek sodu $\text{Na}_2\text{S}$ zbudowany z jonów $\text{Na}^+$ i $\text{S}^{2-}$, co można zapisać jako: $2\text{Na} + \text{S} \to 2\text{Na}^+ + \text{S}^{2-}$. (a) Określ stopnie utlenienia sodu i siarki przed reakcją i po reakcji. (b) Zapisz oddzielnie równanie procesu utleniania i równanie procesu redukcji z uwzględnieniem elektronów. (c) Wskaż, który substrat jest reduktorem, a który utleniaczem.'
hint: 'Pamiętaj o zapisie stopni utlenienia znakiem i liczbą rzymską (lub $0$ dla formy elementarnej).'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt):**
  - **a) (1 pkt):** Przed reakcją (forma elementarna): $\text{Na}^0$ oraz $\text{S}^0$. Po reakcji (jony proste): $\text{Na}^{+\text{I}}$ (w $\text{Na}^+$) oraz $\text{S}^{-\text{II}}$ (w $\text{S}^{2-}$).
  - **b) (1 pkt):** Utlenianie: $\text{Na} \to \text{Na}^+ + \text{e}^-$ (lub $2\text{Na} \to 2\text{Na}^+ + 2\text{e}^-$); redukcja: $\text{S} + 2\text{e}^- \to \text{S}^{2-}$.
  - **c) (1 pkt):** **Reduktorem** jest sód ($\text{Na}$ – oddaje elektrony, sam się utlenia), a **utleniaczem** jest siarka ($\text{S}$ – przyjmuje elektrony, sama się redukuje).
```

```reveal
title: 'Zadanie 5 (4 pkt) – Aktywność Mg, Zn i Cu wobec kwasu solnego'
prompt: 'W trzech niepodpisanych probówkach umieszczono osobno blaszki magnezu ($\text{Mg}$), cynku ($\text{Zn}$) i miedzi ($\text{Cu}$), a następnie do każdej dolano po $3\ \text{cm}^3$ rozcieńczonego kwasu solnego ($\text{HCl(aq)}$). W probówce X nic się nie wydarzyło, w probówce Y wydzielały się spokojnie równomierne pęcherzyki gazu, a w probówce Z roztwór gwałtownie się spienił i silnie rozgrzał. (a) Zidentyfikuj metale w probówkach X, Y i Z, uzasadniając wybór szeregiem elektrochemicznym. (b) Zapisz równania obu zachodzących reakcji w formie jonowej skróconej. (c) Wskaż wspólny utleniacz obu reakcji i napisz, jaki gaz się wydziela oraz jak można go doświadczalnie zidentyfikować.'
hint: 'Użyj szeregu elektrochemicznego: $\text{Mg}$ leży dalej na lewo niż $\text{Zn}$, a $\text{Cu}$ leży za wodorem $(\text{H})$.'
answer: |
  **Klucz odpowiedzi i punktacja (4 pkt):**
  - **a) (1 pkt):** X = **$\text{Cu}$** (leży za wodorem, więc nie wypiera $\text{H}_2$ z $\text{HCl}$), Y = **$\text{Zn}$** (leży przed wodorem, średnia aktywność), Z = **$\text{Mg}$** (leży w szeregu znacznie dalej przed wodorem niż cynk, więc reaguje najgwałtowniej).
  - **b) (2 pkt – po 1 pkt za każde poprawne równanie jonowe skrócone):**
    - Probówka Y: $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$
    - Probówka Z: $\text{Mg} + 2\text{H}^+ \to \text{Mg}^{2+} + \text{H}_2\uparrow$
  - **c) (1 pkt):** Wspólnym utleniaczem są kationy wodoru **$\text{H}^+$** (redukują się z $+\text{I}$ do $0$). Wydzielającym się gazem jest **wodór ($\text{H}_2$)** – można go zidentyfikować przez zbliżenie płonącego łuczywka do wylotu probówki (słychać charakterystyczne „szczeknięcie” / cichy huk).
```

```reveal
title: 'Zadanie 6 (4 pkt) – Równania i elektrody ogniwa Volty'
prompt: 'Uczniowie zbudowali ogniwo Volty z oczyszczonej blaszki cynkowej ($\text{Zn}$) i miedzianej ($\text{Cu}$), zanurzonych w zlewce z rozcieńczonym kwasem siarkowym(VI) $\text{H}_2\text{SO}_4\text{(aq)}$ i połączonych woltomierzem. (a) Wskaż, która elektroda jest anodą, a która katodą, oraz podaj ich znaki (`-` / `+`). (b) Zapisz równanie reakcji zachodzącej na anodzie oraz równanie reakcji zachodzącej na katodzie. (c) Zapisz sumaryczne równanie reakcji w ogniwie w formie jonowej skróconej. (d) Wyjaśnij, czy masa blaszki cynkowej oraz blaszki miedzianej ulega zmianie w trakcie długiej pracy tego ogniwa.'
hint: 'W ogniwie Volty w roztworze nie ma jonów $\text{Cu}^{2+}$ – na katodzie redukują się jony $\text{H}^+$ z kwasu!'
answer: |
  **Klucz odpowiedzi i punktacja (4 pkt):**
  - **a) (1 pkt):** Anoda (`-`): elektroda cynkowa ($\text{Zn}$); katoda (`+`): elektroda miedziana ($\text{Cu}$).
  - **b) (1 pkt):** Anoda (`-`, utlenianie): $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$; katoda (`+`, redukcja): $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$.
  - **c) (1 pkt):** Sumarycznie (jonowo skrócone): $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$.
  - **d) (1 pkt):** Masa blaszki **cynkowej maleje** (cynk utlenia się i przechodzi do roztworu jako jony $\text{Zn}^{2+}$), natomiast masa blaszki **miedzianej nie zmienia się** (miedź jedynie przewodzi elektrony do jonów $\text{H}^+$, które ulatniają się jako gaz $\text{H}_2$).
```

```reveal
title: 'Zadanie 7 (3 pkt) – Przepływ ładunków i polaryzacja ogniwa'
prompt: 'Na schemacie ogniwa Volty z Zadania 6 musisz dorysować strzałki ruchu ładunków oraz wyjaśnić problem użytkowy ogniwa. (a) Opisz dokładnie, jakie cząstki i w jakim kierunku poruszają się w przewodzie zewnętrznym oraz w roztworze elektrolitu ($\text{H}_2\text{SO}_4\text{(aq)}$). (b) Wyjaśnij, na czym polega zjawisko polaryzacji elektrody miedzianej w ogniwie Volty i jaki ma wpływ na wskazanie woltomierza pod obciążeniem. (c) Podaj równanie procesu katodowego w ogniwie Daniella, który rozwiązał ten problem.'
hint: 'Pamiętaj o rozdzieleniu nośników w drucie (elektrony) i w elektrolicie (kationy vs aniony).'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt):**
  - **a) (1 pkt):** W przewodzie zewnętrznym płyną **elektrony** od anody ($\text{Zn}$, `-`) do katody ($\text{Cu}$, `+`). W elektrolicie płyną **jony**: kationy ($\text{H}^+, \text{Zn}^{2+}$) wędrują w stronę katody (`+`), a aniony ($\text{SO}_4^{2-}$) w stronę anody (`-`).
  - **b) (1 pkt):** Polaryzacja polega na oblepianiu powierzchni katody miedzianej przez izolujące pęcherzyki gazowego wodoru $\text{H}_2$, co utrudnia dostęp nowych jonów $\text{H}^+$ do elektrody i zwiększa opór wewnętrzny – w efekcie **napięcie ogniwa szybko spada**.
  - **c) (1 pkt):** W ogniwie Daniella na katodzie zachodzi redukcja jonów miedzi(II): $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$ (osadza się metaliczna miedź bez wydzielania gazu).
```

```reveal
title: 'Zadanie 8 (3 pkt) – Zadanie problemowe: wybór optymalnej pary elektrod'
prompt: 'Masz do dyspozycji zlewkę z rozcieńczonym kwasem siarkowym(VI), przewody z woltomierzem oraz trzy blaszki metalowe: magnezową ($\text{Mg}$), cynkową ($\text{Zn}$) i miedzianą ($\text{Cu}$). Z tych trzech blaszek możesz zmontować trzy różne ogniwa: (1) $\text{Mg}$–$\text{Zn}$, (2) $\text{Zn}$–$\text{Cu}$ oraz (3) $\text{Mg}$–$\text{Cu}$. (a) Która para da najwyższe napięcie na woltomierzu? Uzasadnij wybór na podstawie szeregu elektrochemicznego. (b) W ogniwie (1) $\text{Mg}$–$\text{Zn}$ wskaż anodę (`-`) oraz zapisz równanie zachodzącej na niej reakcji. (c) Wyjaśnij, dlaczego w ogniwie (1) cynk pełni rolę katody (`+`), mimo że w ogniwie (2) pełnił rolę anody (`-`).'
hint: 'O tym, który metal jest anodą, decyduje ZAWSZE porównanie aktywności obu użytych w danym ogniwie elektrod!'
answer: |
  **Klucz odpowiedzi i punktacja (3 pkt):**
  - **a) (1 pkt):** Najwyższe napięcie da para **(3) $\text{Mg}$–$\text{Cu}$**, ponieważ magnez i miedź leżą najdalej od siebie w szeregu elektrochemicznym – różnica ich tendencji do oddawania elektronów jest największa.
  - **b) (1 pkt):** W ogniwie $\text{Mg}$–$\text{Zn}$ anodą (`-`) jest **magnez ($\text{Mg}$)** (leży dalej na lewo w szeregu niż cynk). Równanie anodowe: $\text{Mg} \to \text{Mg}^{2+} + 2\text{e}^-$.
  - **c) (1 pkt):** Rola anody i katody jest **względna** i zależy od partnera w ogniwie. Wobec mniej aktywnej miedzi cynk oddaje elektrony (jest anodą `-`), natomiast w parze z jeszcze aktywniejszym magnezem to magnez silniej wypycha elektrony w przewód, więc cynk przejmuje rolę katody (`+`).
```

## Autodiagnoza – przelicznik punktów i mapa zagadnień

Zsumuj punkty z Części I (maks. 9 pkt) oraz Części II (maks. 26 pkt). Maksymalny wynik wynosi **35 punktów**:
- **32–35 pkt (91–100%):** poziom mistrzowski – pełne opanowanie rozdziału!
- **26–31 pkt (74–90%):** bardzo dobry wynik – sprawdź pojedyncze potknięcia w tabeli poniżej.
- **18–25 pkt (51–73%):** dobre podstawy – warto wrócić do 1–2 konkretnych lekcji wskazanych w tabeli.
- **poniżej 18 pkt (< 51%):** przerób ponownie powtórkę i zadania z odsłanianym rozwiązaniem z tego rozdziału, a następnie podejdź do sprawdzianu jeszcze raz.

| Zagadnienie | Zadania w sprawdzianie | Co powtórzyć w razie trudności? |
| :--- | :--- | :--- |
| **Pojęcia rozdziału** (utlenianie, redukcja, utleniacz, reduktor) | Test 6, 8; Otwarte 4, 6 | Fiszki w lekcji powtórkowej i ramki definicyjne w lekcjach 1–5 |
| **Metale, niemetale, metaloidy i trendy** | Test 1, 2; Otwarte 1, 8 | Lekcja 1: tabele grupy 1, grupy 17 i okresu 3 |
| **Wiązanie metaliczne i przewodnictwo** | Test 3; Otwarte 2 | Lekcja 2: model „morza” elektronów i porównanie 3 wiązań |
| **Jony proste i konfiguracja gazu szlachetnego** | Test 4; Otwarte 3 | Lekcja 3: tabela jonów grup 1, 2, 16 i 17 |
| **Stopnie utlenienia** | Test 5, 6; Otwarte 4, 5 | Lekcja 3: reguła $0$ dla pierwiastka wolnego i liczby rzymskie dla jonów |
| **Aktywność $\text{Cu, Zn, Mg}$, szereg i zapis jonowy** | Test 7; Otwarte 5, 8 | Lekcja 4: laboratorium z $\text{HCl}$ i zapis jonowy skrócony |
| **Ogniwo Volty: budowa, przepływ ładunków, równania** | Test 8, 9; Otwarte 6, 7, 8 | Lekcje 5 i 6: schemat ogniwa Volty, polaryzacja i ogniwo Daniella |

## Podsumowanie

- Sprawdzian zamyka **rozdział o metalach, reakcjach redoks i ogniwach** – łączysz już obserwacje makroskopowe, budowę mikroskopową atomów i wiązań (kowalencyjnych, jonowych i metalicznych) oraz zapis symboliczny reakcji strąceniowych i redoks.
- Jeśli w którymś zadaniu pojawił się błąd dotyczący kierunku ruchu elektronów, zapisu stopnia utlenienia lub znaku elektrody, zanotuj własną 1-zdaniową zasadę i sprawdź ją jeszcze raz na schemacie ogniwa Volty.
- Zrozumienie reakcji utleniania-redukcji i ogniw galwanicznych stanowi bezpośredni most do dalszej nauki chemii oraz fizyki elektryczności i współczesnych technologii energetycznych.
