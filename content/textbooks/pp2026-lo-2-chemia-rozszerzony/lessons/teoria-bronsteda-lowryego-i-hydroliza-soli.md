---
title: "Teoria kwasów i zasad Brønsteda-Lowry'ego, sprzężone pary i hydroliza soli"
requirements: ["VI.7", "VI.8", "VI.9"]
minutes: 50
status: recenzja
goals:
  - sklasyfikujesz drobiny jako kwasy, zasady lub substancje amfiprotyczne zgodnie z teorią Brønsteda-Lowry'ego i wskażesz sprzężone pary kwas–zasada,
  - wyjaśnisz odczyn wodnych roztworów kwasów, zasad, amoniaku i soli na podstawie reakcji protolizy z wodą,
  - zapiszesz równania hydrolizy anionowej, kationowej (w tym uwodnionych jonów Al³⁺ i Fe³⁺) oraz kationowo-anionowej w formie jonowej skróconej,
  - zaprojektujesz doświadczenie pozwalające zbadać i odróżnić odczyn wodnych roztworów wybranych soli.
keywords: [teoria Brønsteda-Lowry'ego, protoliza, sprzężona para kwas-zasada, amfolit, substancja amfiprotyczna, hydroliza soli, odczyn soli]
---

## Soda zasadowa bez grupy –OH, sól kwaśna bez wodoru kwasowego?

Rozpuść w wodzie szczyptę zwykłej sody oczyszczonej ($\text{NaHCO}_3$) lub sody kalcynowanej ($\text{Na}_2\text{CO}_3$) i zanurz papierek wskaźnikowy – zmieni barwę na niebieskozieloną (odczyn zasadowy!), mimo że w żadnym z tych wzorów nie widać grupy wodorotlenkowej $-\text{OH}$. Z kolei wodny roztwór chlorku amonu ($\text{NH}_4\text{Cl}$) albo chlorku żelaza(III) ($\text{FeCl}_3$) barwi papierek na czerwono (odczyn kwasowy!), chociaż to sole, a nie kwasy.

Klasyczna teoria Arrheniusa z podstawówki tutaj nie wystarcza. Dopiero **protonowa teoria kwasów i zasad Brønsteda-Lowry'ego** (1923) elegancko tłumaczy i zasadowość amoniaku, i odczyn każdej soli – a także reakcje zachodzące w ogóle bez udziału wody.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz przypomnienia dysocjacji soli lub wolnych par elektronowych, otwórz odpowiednią kartę.
tabs:
  - label: Dysocjacja elektrolityczna soli
    text: 'Dobrze rozpuszczalne sole rozpadają się w wodzie praktycznie całkowicie na kationy (metalu lub $\text{NH}_4^+$) i aniony reszt kwasowych.'
    link: /lekcja/pp2025-sp-8-chemia/dysocjacja-soli
    linkLabel: Wróć do dysocjacji soli
  - label: Reakcja zobojętniania
    text: 'Reakcja kwasu z zasadą prowadzi do powstania soli i wody – ale odczyn otrzymanego roztworu soli wcale nie musi być obojętny!'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-reakcja-zobojetniania
    linkLabel: Przypomnij sobie reakcję zobojętniania
  - label: Wolne pary elektronowe i wiązanie koordynacyjne
    text: 'Aby drobina mogła przyłączyć proton $\text{H}^+$ (który nie ma elektronów), musi dysponować **wolną parą elektronową** (np. na atomie azotu w $\text{NH}_3$ lub tlenu w $\text{H}_2\text{O}$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: Wróć do wzorów elektronowych
```

## Teoria kwasów i zasad Brønsteda-Lowry'ego

Johannes Brønsted i Thomas Lowry zdefiniowali kwasowość i zasadowość przez sam akt **przeniesienia protonu ($\text{H}^+$)**, czyli reakcję **protolizy**.

```callout
kind: definicja
title: 'Kwas i zasada według teorii Brønsteda-Lowry''ego'
text: |
  - **Kwas Brønsteda** to drobina (cząsteczka lub jon), która w danej reakcji jest **donorem protonu ($\text{H}^+$)** (oddaje $\text{H}^+$).
  - **Zasada Brønsteda** to drobina (cząsteczka lub jon), która w danej reakcji jest **akceptorem protonu ($\text{H}^+$)** (przyjmuje $\text{H}^+$ za pomocą wolnej pary elektronowej, tworząc wiązanie koordynacyjne).
```

W każdej reakcji protolizy uczestniczą dwie **sprzężone pary kwas–zasada** (członkowie jednej pary różnią się **dokładnie jednym protonem $\text{H}^+$**):

$$
\underbrace{\text{kwas}_1}_{\text{oddaje H}^+} + \underbrace{\text{zasada}_2}_{\text{przyjmuje H}^+} \rightleftharpoons \underbrace{\text{zasada}_1}_{\text{sprzężona z kwas}_1} + \underbrace{\text{kwas}_2}_{\text{sprzężony z zasada}_2}
$$

```scene
model: chemia/bronsted-hydroliza-soli
title: Proton przechodzi z kwasu na zasadę
caption: 'Przycisk w scenie przenosi proton $\text{H}^+$ od donora do akceptora. Kolor ramki łączy drobiny jednej sprzężonej pary: błękit – para 1, fiolet – para 2. Skala pH na dole – dla roztworu $0{,}10\ \text{mol/dm}^3$ w $25\ ^\circ\text{C}$ (liczone z modelu).'
height: 480
controls:
  - id: uklad
    label: Substancja w wodzie
    type: choice
    value: hcl
    options: [{ value: hcl, label: HCl }, { value: nh3, label: NH₃ }]
steps:
  - title: Kwas oddaje proton
    text: 'Z lewej cząsteczka $\text{HCl}$ (kwas₁), z prawej cząsteczka wody (zasada₂). Naciśnij **Przenieś proton**: $\text{H}^+$ przechodzi z $\text{HCl}$ na wolną parę elektronową atomu tlenu w $\text{H}_2\text{O}$.'
    state: { uklad: hcl, gotowe: false }
  - title: Dwie sprzężone pary
    text: 'Powstają $\text{Cl}^-$ (zasada₁, sprzężona z $\text{HCl}$) i $\text{H}_3\text{O}^+$ (kwas₂, sprzężony z wodą). Drobiny w ramkach tego samego koloru różnią się dokładnie jednym protonem. $\text{HCl}$ to mocny kwas – przeniesienie jest praktycznie całkowite (strzałka →).'
    state: { uklad: hcl, gotowe: true }
    focus: rownanie
  - title: Woda oddaje proton amoniakowi
    text: 'Teraz kwasem₁ jest woda, a zasadą₂ – amoniak z wolną parą elektronową na atomie azotu. Ta sama drobina $\text{H}_2\text{O}$ raz przyjmuje, raz oddaje proton – zależnie od partnera.'
    state: { uklad: nh3, gotowe: false }
  - title: Skąd zasadowość amoniaku
    text: 'Powstają $\text{NH}_4^+$ i $\text{OH}^-$ – to one dają odczyn zasadowy, bez żadnego „$\text{NH}_4\text{OH}$”. Reakcja jest odwracalna ($\rightleftharpoons$), więc jonów jest niewiele, ale wystarczy, by roztwór $0{,}10\ \text{mol/dm}^3$ miał pH ok. $11$.'
    state: { uklad: nh3, gotowe: true }
  - title: Twoja kolej
    text: 'Przełączaj $\text{HCl}$ i $\text{NH}_3$ i za każdym razem, zanim klikniesz, wskaż: kto jest donorem, a kto akceptorem protonu? Która drobina jest kwasem₂ po reakcji?'
    state: { uklad: hcl, gotowe: false }
parts:
  - id: donor
    name: Donor protonu
    text: 'Kwas Brønsteda – drobina, która oddaje $\text{H}^+$. Po reakcji staje się sprzężoną z nim zasadą.'
  - id: akceptor
    name: Akceptor protonu
    text: 'Zasada Brønsteda – przyjmuje $\text{H}^+$ wolną parą elektronową. Po reakcji staje się sprzężonym z nią kwasem.'
  - id: proton
    name: Proton H⁺
    text: 'Przenoszony jest sam proton (jądro atomu wodoru) – bez elektronu.'
  - id: rownanie
    name: Równanie z parami
    text: 'Kolory wzorów odpowiadają kolorom ramek: członkowie jednej pary różnią się jednym protonem.'
  - id: skala
    name: Odczyn roztworu
    text: 'pH roztworu $0{,}10\ \text{mol/dm}^3$ obliczone ze stałej dysocjacji (dla $\text{HCl}$ – dysocjacja całkowita).'
```

Przeanalizuj kluczowe przykłady:
1. **Kwas solny w wodzie (odczyn kwasowy):**
   $$
   \underset{\text{kwas}_1}{\text{HCl}} + \underset{\text{zasada}_2}{\text{H}_2\text{O}} \longrightarrow \underset{\text{zasada}_1}{\text{Cl}^-} + \underset{\text{kwas}_2}{\text{H}_3\text{O}^+}
   $$
   Sprzężone pary: $\text{HCl}/\text{Cl}^-$ oraz $\text{H}_3\text{O}^+/\text{H}_2\text{O}$.
2. **Amoniak w wodzie (odczyn zasadowy bez fikcyjnego wzoru $\text{NH}_4\text{OH}$!):**
   $$
   \underset{\text{zasada}_1}{\text{NH}_3} + \underset{\text{kwas}_2}{\text{H}_2\text{O}} \rightleftharpoons \underset{\text{kwas}_1}{\text{NH}_4^+} + \underset{\text{zasada}_2}{\text{OH}^-}
   $$
   Sprzężone pary: $\text{NH}_4^+/\text{NH}_3$ oraz $\text{H}_2\text{O}/\text{OH}^-$.
3. **Środowisko bezwodne (mieszanina nitrująca):**
   $$
   \underset{\text{kwas}_1}{\text{H}_2\text{SO}_4} + \underset{\text{zasada}_2}{\text{HNO}_3} \rightleftharpoons \underset{\text{zasada}_1}{\text{HSO}_4^-} + \underset{\text{kwas}_2}{\text{H}_2\text{NO}_3^+}
   $$
   Wobec jeszcze mocniejszego kwasu siarkowego(VI), kwas azotowy(V) zachowuje się jak **zasada Brønsteda**!

### Związek mocy w sprzężonej parze

Dla każdej sprzężonej pary kwas–zasada w roztworze wodnym (w $25\ ^\circ\text{C}$) zachodzi ścisły związek:

$$
K_a(\text{kwasu}) \cdot K_b(\text{sprzężonej zasady}) = K_w = 1{,}0 \cdot 10^{-14}
$$

Wynika z niego fundamentalna reguła:
- **Im mocniejszy kwas, tym słabsza sprzężona z nim zasada** (np. $\text{HCl}$ jest mocnym kwasem $\Rightarrow$ anion $\text{Cl}^-$ jest skrajnie słabą zasadą i praktycznie nie odbiera protonów wodzie).
- **Im słabszy kwas, tym mocniejsza sprzężona z nim zasada** (np. $\text{CH}_3\text{COOH}$ czy $\text{HCN}$ są słabymi kwasami $\Rightarrow$ aniony $\text{CH}_3\text{COO}^-$ i $\text{CN}^-$ są wyraźnymi zasadami Brønsteda i potrafią odebrać proton cząsteczce wody!).

### Drobiny amfiprotyczne (amfolity)

**Substancja amfiprotyczna (amfolit)** to drobina, która – w zależności od partnera reakcji – może być zarówno **donorem $\text{H}^+$ (kwasem)**, jak i **akceptorem $\text{H}^+$ (zasadą)**. Musi mieć jednocześnie atom wodoru zdolny do odszczepienia oraz wolną parę elektronową.

| Drobina amfiprotyczna | Jako zasada ($+\text{H}^+$) $\rightarrow$ sprzężony kwas | Jako kwas ($-\text{H}^+$) $\rightarrow$ sprzężona zasada |
| --- | --- | --- |
| $\text{H}_2\text{O}$ | $\text{H}_3\text{O}^+$ | $\text{OH}^-$ |
| $\text{HCO}_3^-$ | $\text{H}_2\text{CO}_3$ | $\text{CO}_3^{2-}$ |
| $\text{HSO}_3^-$ | $\text{H}_2\text{SO}_3$ | $\text{SO}_3^{2-}$ |
| $\text{H}_2\text{PO}_4^-$ | $\text{H}_3\text{PO}_4$ | $\text{HPO}_4^{2-}$ |
| $\text{HPO}_4^{2-}$ | $\text{H}_2\text{PO}_4^-$ | $\text{PO}_4^{3-}$ |
| $\text{HS}^-$ | $\text{H}_2\text{S}$ | $\text{S}^{2-}$ |

## Od dysocjacji soli do hydrolizy

Zanim określisz odczyn roztworu dowolnej soli, zawsze wykonaj **krok zerowy**: sprawdź w tabeli rozpuszczalności, czy sól się rozpuszcza, i zapisz jej **dysocjację elektrolityczną** na kationy i aniony. Przypomnij sobie ten etap w poniższej scenie (zwróć uwagę m.in. na $\text{NaCl}$, $\text{Al}_2(\text{SO}_4)_3$, $\text{CuSO}_4$ i $\text{CH}_3\text{COONa}$!).

```scene
model: chemia/dysocjacja-soli
title: 'Krok zerowy przed hydrolizą: jakie jony trafiają do wody?'
caption: 'Wybierz sól i włącz „Wrzuć do wody”. Dopiero uwolnione w ten sposób kationy i aniony oceniamy pod kątem zdolności do reakcji protolizy z wodą.'
height: 470
params: { sol: nacl, rozpad: false }
controls:
  - id: sol
    label: Sól
    type: choice
    options: [{ value: nacl, label: NaCl }, { value: kno3, label: KNO₃ }, { value: cacl2, label: CaCl₂ }, { value: na2so4, label: Na₂SO₄ }, { value: k3po4, label: K₃PO₄ }, { value: alno33, label: 'Al(NO₃)₃' }, { value: al2so43, label: 'Al₂(SO₄)₃' }, { value: cuso4, label: CuSO₄ }, { value: ch3coona, label: CH₃COONa }, { value: caco3, label: CaCO₃ }]
  - { id: rozpad, label: Wrzuć do wody, type: toggle, value: false }
steps:
  - title: Chlorek sodu – oba jony „obojętne”
    text: '$\text{NaCl}$ dysocjuje na $\text{Na}^+$ (od mocnej zasady $\text{NaOH}$) i $\text{Cl}^-$ (od mocnego kwasu $\text{HCl}$). Żaden z tych jonów nie reaguje z wodą.'
    state: { sol: nacl, rozpad: true, zagadka: false }
    focus: rownanie
  - title: Chlorek wapnia
    text: '$\text{CaCl}_2$ daje $\text{Ca}^{2+}$ i $2\,\text{Cl}^-$ – oba pochodzą od mocnych elektrolitów, więc roztwór pozostaje obojętny.'
    state: { sol: cacl2, rozpad: true, zagadka: false }
    focus: liczby
  - title: Siarczan(VI) sodu
    text: '$\text{Na}_2\text{SO}_4$ uwalnia $2\,\text{Na}^+$ i $\text{SO}_4^{2-}$ – sól mocnej zasady i mocnego kwasu (na poziomie LO uznawana za nieulegającą hydrolizie, odczyn obojętny).'
    state: { sol: na2so4, rozpad: true, zagadka: false }
    focus: anion
  - title: Siarczan(VI) glinu – kation do sprawdzenia
    text: 'W wodzie $\text{Al}_2(\text{SO}_4)_3$ daje $2\,\text{Al}^{3+}$ i $3\,\text{SO}_4^{2-}$. Kation $\text{Al}^{3+}$ pochodzi od słabej zasady $\text{Al(OH)}_3$ – to on w następnym kroku zareaguje z wodą (hydroliza kationowa).'
    state: { sol: al2so43, rozpad: true, zagadka: false }
    focus: liczby
  - title: Bilans ładunków zawsze równy zero
    text: 'W równaniu dysocjacji suma ładunków jonów musi wynosić zero, jak w obojętnej soli: $2 \cdot (+3) + 3 \cdot (-2) = 0$. Ten sam bilans sprawdzaj potem w równaniach hydrolizy.'
    state: { sol: al2so43, rozpad: true, zagadka: false }
    focus: liczby
  - title: Sól trudno rozpuszczalna
    text: '$\text{CaCO}_3$ ma w tabeli rozpuszczalności literę **N** – pozostaje osadem na dnie.'
    state: { sol: caco3, rozpad: true, zagadka: false }
    focus: rozpuszczalnosc
  - title: 'Twoja kolej: fosforan(V) potasu K₃PO₄'
    text: 'Wybierz $\text{K}_3\text{PO}_4$ albo $\text{CH}_3\text{COONa}$ i wrzuć do wody. Który z powstałych jonów pochodzi od słabego kwasu i będzie reagował z wodą?'
    state: { sol: k3po4, rozpad: false, zagadka: true }
parts:
  - id: kation
    name: Kation soli
    text: 'Jeśli pochodzi od słabej zasady (np. $\text{NH}_4^+$, $\text{Al}^{3+}$, $\text{Fe}^{3+}$, $\text{Cu}^{2+}$), będzie donorem protonu (hydroliza kationowa).'
  - id: anion
    name: Anion reszty kwasowej
    text: 'Jeśli pochodzi od słabego kwasu (np. $\text{CH}_3\text{COO}^-$, $\text{CO}_3^{2-}$, $\text{PO}_4^{3-}$, $\text{S}^{2-}$), będzie akceptorem protonu (hydroliza anionowa).'
  - id: woda
    name: Woda
    text: 'W hydrolizie jest nie tylko rozpuszczalnikiem, ale i aktywnym reagentem (kwasem lub zasadą Brønsteda).'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Krok wyjściowy: rozbicie dobrze rozpuszczalnej soli na jony.'
  - id: liczby
    name: Współczynniki i ładunki
    text: 'Indeksy ze wzoru soli stają się współczynnikami przed jonami.'
  - id: rozpuszczalnosc
    name: Tabela rozpuszczalności
    text: 'Pozwala sprawdzić, czy sól tworzy roztwór (R), czy pozostaje osadem (N).'
```

## Hydroliza soli – cztery przypadki i zapis jonowy

**Hydroliza soli** w ujęciu Brønsteda-Lowry'ego to reakcja protolizy między jonami pochodzącymi od **słabego kwasu i/lub słabej zasady** a cząsteczkami wody. Na maturze równania hydrolizy zapisujemy zawsze w formie **jonowej skróconej** ze strzałką odwracalności **$\rightleftharpoons$**!

Zobacz, który jon soli wymienia proton z wodą i co z tego wynika dla odczynu.

```scene
model: chemia/bronsted-hydroliza-soli
title: Który jon soli reaguje z wodą?
caption: 'Nad drobinami równanie dysocjacji soli (krok zerowy), pod nimi równanie protolizy ze sprzężonymi parami w kolorach ramek. Skala pH – dla roztworu $0{,}10\ \text{mol/dm}^3$ w $25\ ^\circ\text{C}$, liczona z modelu ($K_b = K_w/K_a$, dla akwakompleksu żelaza $K_a \approx 6{,}3 \cdot 10^{-3}$).'
height: 480
controls:
  - id: uklad
    label: Sól
    type: choice
    value: ch3coona
    options: [{ value: nacl, label: NaCl }, { value: ch3coona, label: CH₃COONa }, { value: na2co3, label: Na₂CO₃ }, { value: nh4cl, label: NH₄Cl }, { value: fecl3, label: FeCl₃ }]
  - { id: ph, label: Skala pH, type: toggle, value: true }
steps:
  - title: Chlorek sodu – nikt nie wymienia protonu
    text: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ pochodzą od mocnej zasady i mocnego kwasu. Żaden nie oddaje ani nie przyjmuje protonu od wody, więc $[\text{H}_3\text{O}^+] = [\text{OH}^-]$ jak w czystej wodzie: $\text{pH} = 7$.'
    state: { uklad: nacl, gotowe: false, ph: true }
  - title: Octan sodu – anion przyjmuje proton
    text: 'Anion $\text{CH}_3\text{COO}^-$ pochodzi od słabego kwasu, więc jest wyraźną zasadą Brønsteda. Naciśnij **Przenieś proton**: odbiera $\text{H}^+$ cząsteczce wody.'
    state: { uklad: ch3coona, gotowe: false, ph: false }
  - title: Zostają jony OH⁻ – odczyn zasadowy
    text: 'Powstają $\text{CH}_3\text{COOH}$ i $\text{OH}^-$: to hydroliza anionowa. Przybywa jonów $\text{OH}^-$, więc roztwór $0{,}10\ \text{mol/dm}^3$ ma $\text{pH} \approx 8{,}9$. Jon $\text{Na}^+$ nie bierze udziału w reakcji.'
    state: { uklad: ch3coona, gotowe: true, ph: true }
  - title: Chlorek amonu – kation oddaje proton
    text: 'Kation $\text{NH}_4^+$ jest kwasem Brønsteda: oddaje proton wodzie i powstaje $\text{H}_3\text{O}^+$. To hydroliza kationowa – $\text{pH} \approx 5{,}1$, odczyn słabo kwasowy.'
    state: { uklad: nh4cl, gotowe: true, ph: true }
  - title: Chlorek żelaza(III) – akwakompleks
    text: 'Jon $\text{Fe}^{3+}$ otaczają w wodzie cząsteczki $\text{H}_2\text{O}$. Mały, silnie dodatni kation przyciąga elektrony wiązań $\text{O–H}$ tych cząsteczek, więc jedna z nich łatwo oddaje proton wodzie z roztworu. Odczyn jest wyraźnie kwasowy: $\text{pH} \approx 1{,}7$.'
    state: { uklad: fecl3, gotowe: true, ph: true }
  - title: Twoja kolej
    text: 'Wybierz $\text{Na}_2\text{CO}_3$. Zanim klikniesz, przewidź: który jon przyjmie proton i jaki będzie odczyn? Potem włącz **Skalę pH** i sprawdź.'
    state: { uklad: na2co3, gotowe: false, ph: false }
parts:
  - id: donor
    name: Donor protonu (kwas₁)
    text: 'Przed reakcją – drobina, która odda $\text{H}^+$; po reakcji – sprzężona z nią zasada.'
  - id: akceptor
    name: Akceptor protonu (zasada₂)
    text: 'Przed reakcją – drobina, która przyjmie $\text{H}^+$; po reakcji – sprzężony z nią kwas.'
  - id: proton
    name: Proton H⁺
    text: 'W hydrolizie proton wymieniają jony soli i cząsteczki wody.'
  - id: rownanie
    name: Równanie hydrolizy
    text: 'Zapis jonowy skrócony z $\rightleftharpoons$; kolory łączą sprzężone pary.'
  - id: widz
    name: Jon bez reakcji
    text: 'Jon pochodzący od mocnego kwasu albo mocnej zasady – z wodą nie reaguje.'
  - id: skala
    name: Odczyn roztworu
    text: 'pH roztworu soli $0{,}10\ \text{mol/dm}^3$: zasadowy, gdy powstają $\text{OH}^-$, kwasowy, gdy powstają $\text{H}_3\text{O}^+$.'
```

### 1. Sole mocnych kwasów i mocnych zasad – brak hydrolizy

Przykłady: $\text{NaCl}$, $\text{KBr}$, $\text{KNO}_3$, $\text{BaCl}_2$, $\text{Na}_2\text{SO}_4$, $\text{NaClO}_4$.
- Ani kationy metali 1. i 2. grupy ($\text{Li}^+, \text{Na}^+, \text{K}^+, \text{Ca}^{2+}, \text{Ba}^{2+}$), ani aniony mocnych kwasów ($\text{Cl}^-, \text{Br}^-, \text{I}^-, \text{NO}_3^-, \text{ClO}_4^-, \text{SO}_4^{2-}$) nie reagują w zauważalnym stopniu z wodą.
- **Odczyn:** **obojętny** ($\text{pH} = 7$ w $25\ ^\circ\text{C}$).

### 2. Hydroliza anionowa – sole słabych kwasów i mocnych zasad

Przykłady: $\text{CH}_3\text{COONa}$, $\text{HCOONa}$, $\text{Na}_2\text{CO}_3$, $\text{K}_2\text{S}$, $\text{NaNO}_2$, $\text{NaF}$, $\text{K}_3\text{PO}_4$, $\text{KCN}$.
- Anion reszty słabego kwasu jest zasadą Brønsteda – **przyjmuje proton $\text{H}^+$ od wody**, uwalniając jony $\text{OH}^-$:

$$
\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-
$$

- Aniony wieloujemne (np. $\text{CO}_3^{2-}$, $\text{S}^{2-}$, $\text{PO}_4^{3-}$) hydrolizują **stopniowo** – o odczynie decyduje praktycznie pierwszy etap:

$$
\begin{aligned}
\text{I stopień (główny):} &\quad \text{CO}_3^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{HCO}_3^- + \text{OH}^- \\
\text{II stopień (śladowy):} &\quad \text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 + \text{OH}^-
\end{aligned}
$$

- **Odczyn:** **zasadowy** ($[\text{OH}^-] > [\text{H}_3\text{O}^+]$, $\text{pH} > 7$).

### 3. Hydroliza kationowa – sole mocnych kwasów i słabych zasad

Przykłady: $\text{NH}_4\text{Cl}$, $\text{NH}_4\text{NO}_3$, $(\text{NH}_4)_2\text{SO}_4$, $\text{AlCl}_3$, $\text{Al}_2(\text{SO}_4)_3$, $\text{FeCl}_3$, $\text{Fe(NO}_3)_3$, $\text{CuSO}_4$, $\text{ZnCl}_2$, $\text{Cr(NO}_3)_3$.
- Dla soli amonowych kation $\text{NH}_4^+$ jest kwasem Brønsteda – **oddaje proton $\text{H}^+$ wodzie**, tworząc jony $\text{H}_3\text{O}^+$:

$$
\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+ \qquad (\text{lub: } \text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 \cdot \text{H}_2\text{O} + \text{H}^+)
$$

- **Kationy wielowartościowych metali ($\text{Al}^{3+}$, $\text{Fe}^{3+}$, $\text{Cr}^{3+}$, $\text{Cu}^{2+}$, $\text{Zn}^{2+}$)** w wodzie tworzą uwodnione **akwakompleksy**, np. $[\text{Al}(\text{H}_2\text{O})_6]^{3+}$ lub $[\text{Fe}(\text{H}_2\text{O})_6]^{3+}$. Silnie dodatni kation metalu przyciąga gęstość elektronową z wiązań $\text{O}-\text{H}$ skoordynowanych cząsteczek wody, ułatwiając oderwanie protonu:

$$
[\text{Al}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Al(OH)}(\text{H}_2\text{O})_5]^{2+} + \text{H}_3\text{O}^+
$$

$$
[\text{Fe}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Fe(OH)}(\text{H}_2\text{O})_5]^{2+} + \text{H}_3\text{O}^+
$$

(W zapisie uproszczonym, dopuszczanym gdy zadanie nie wymaga akwakompleksu: $\text{Al}^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Al(OH)}]^{2+} + \text{H}^+$.)

- **Odczyn:** **kwasowy** ($[\text{H}_3\text{O}^+] > [\text{OH}^-]$, $\text{pH} < 7$).

### 4. Hydroliza kationowo-anionowa – sole słabych kwasów i słabych zasad

Przykłady: $\text{CH}_3\text{COONH}_4$, $\text{NH}_4\text{CN}$, $\text{NH}_4\text{F}$, $(\text{NH}_4)_2\text{CO}_3$, $\text{Al}_2\text{S}_3$.
- Oba jony reagują z wodą: kation zakwasza, anion alkalizuje. O ostatecznym odczynie decyduje porównanie stałych dysocjacji kwasu i zasady macierzystych ($K_a$ vs $K_b$):
  - jeśli $K_a(\text{kwasu}) \approx K_b(\text{zasady})$ (np. $\text{CH}_3\text{COONH}_4$: $K_a = 1{,}8 \cdot 10^{-5} = K_b$) $\Rightarrow$ odczyn **obojętny** (mimo intensywnie zachodzącej hydrolizy!);
  - jeśli $K_a(\text{kwasu}) > K_b(\text{zasady})$ (np. $\text{NH}_4\text{F}$: $K_a(\text{HF}) = 6{,}3 \cdot 10^{-4} > K_b(\text{NH}_3) = 1{,}8 \cdot 10^{-5}$) $\Rightarrow$ odczyn **kwasowy**;
  - jeśli $K_a(\text{kwasu}) < K_b(\text{zasady})$ (np. $\text{NH}_4\text{CN}$: $K_a(\text{HCN}) = 6{,}2 \cdot 10^{-10} < K_b(\text{NH}_3)$) $\Rightarrow$ odczyn **zasadowy**.
- Niektóre sole (np. $\text{Al}_2\text{S}_3$, $\text{Cr}_2\text{S}_3$) ulegają **hydrolizie całkowitej (nieodwracalnej)** z wydzieleniem osadu i gazu:

$$
\text{Al}_2\text{S}_3\text{(s)} + 6\text{H}_2\text{O(c)} \longrightarrow 2\text{Al(OH)}_3\text{(s)}\downarrow + 3\text{H}_2\text{S(g)}\uparrow
$$

```callout
kind: wskazowka
title: 'A co z wodorosolami (np. NaHCO₃, NaH₂PO₄, NaHSO₄)?'
text: |
  Anion wodorosoli jest **amfolitem** – jednocześnie dysocjuje (daje $\text{H}_3\text{O}^+$, stała $K_{a2}$) i hydrolizuje (daje $\text{OH}^-$, stała $K_b = \frac{K_w}{K_{a1}}$):
  - **$\text{NaHCO}_3$** i **$\text{Na}_2\text{HPO}_4$** mają odczyn **zasadowy**, bo przeważa hydroliza ($K_b > K_a$).
  - **$\text{NaH}_2\text{PO}_4$**, **$\text{NaHSO}_3$** oraz **$\text{NaHSO}_4$** mają odczyn **kwasowy**, bo przeważa dysocjacja kwasowa ($K_a > K_b$).
```

## Doświadczalne badanie odczynu wodnych roztworów soli

W ramach obowiązkowego doświadczenia uczniowskiego badamy odczyn wodnych roztworów wybranych soli (o zbliżonym stężeniu, np. $0{,}1\ \text{mol/dm}^3$) za pomocą papierka wskaźnikowego uniwersalnego oraz wskaźników płynnych (oranżu metylowego i fenoloftaleiny):

| Sól | Papierek uniwersalny | Fenoloftaleina | Oranż metylowy | Odczyn i przyczyna |
| --- | --- | --- | --- | --- |
| $\text{NaCl}$ | żółty ($\text{pH} \approx 7$) | bezbarwna | żółty | **obojętny** – brak hydrolizy |
| $\text{Na}_2\text{CO}_3$ | ciemnoniebieski ($\text{pH} > 10$) | malinowa | żółty | **zasadowy** – hydroliza anionowa ($\text{CO}_3^{2-}$) |
| $\text{CH}_3\text{COONa}$ | zielononiebieski ($\text{pH} \approx 8{,}8$) | bladoróżowa / malinowa | żółty | **zasadowy** – hydroliza anionowa ($\text{CH}_3\text{COO}^-$) |
| $\text{NH}_4\text{Cl}$ | pomarańczowy ($\text{pH} \approx 5{,}1$) | bezbarwna | żółty / lekko pomarańczowy* | **kwasowy** – hydroliza kationowa ($\text{NH}_4^+$) |
| $\text{FeCl}_3$ / $\text{AlCl}_3$ | czerwony ($\text{pH} \approx 2$–$3$) | bezbarwna | czerwony | **silnie kwasowy** – hydroliza kationowa akwakompleksu |

*\*Uwaga laboratoryjna: roztwór $\text{NH}_4\text{Cl}$ jest słabo kwasowy ($\text{pH} \approx 5$), a oranż metylowy zmienia barwę na czerwoną dopiero poniżej $\text{pH} \approx 3{,}1$ – dlatego do wykrywania słabo kwasowego odczynu $\text{NH}_4\text{Cl}$ najpewniejszy jest papierek uniwersalny lub pehametr!*

## Przykłady problemowe i obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – identyfikacja sprzężonych par kwas–zasada (amfiprotyczność H₂PO₄⁻)'
intro: 'Zapisz równania dwóch reakcji protolizy jonu $\text{H}_2\text{PO}_4^-$ z wodą (raz w roli kwasu, raz w roli zasady Brønsteda) i wskaż wszystkie sprzężone pary kwas–zasada.'
steps:
  - label: 'Reakcja 1 – Jon H₂PO₄⁻ jako kwas (donor H⁺)'
    eq: '\underbrace{\text{H}_2\text{PO}_4^-}_{\text{kwas}_1} + \underbrace{\text{H}_2\text{O}}_{\text{zasada}_2} \rightleftharpoons \underbrace{\text{HPO}_4^{2-}}_{\text{zasada}_1} + \underbrace{\text{H}_3\text{O}^+}_{\text{kwas}_2}'
    op: 'Wypisujemy pary sprzężone (zawsze zapisujemy: kwas / zasada)'
    why: 'W tej reakcji woda przyjmuje proton, więc pełni funkcję zasady Brønsteda.'
  - eq: '\text{Pary sprzężone: } \text{H}_2\text{PO}_4^- / \text{HPO}_4^{2-} \quad \text{oraz} \quad \text{H}_3\text{O}^+ / \text{H}_2\text{O}'
    op: 'Zapisujemy drugą reakcję – jon $\text{H}_2\text{PO}_4^-$ jako zasada (akceptor $\text{H}^+$)'
  - label: 'Reakcja 2 – Jon H₂PO₄⁻ jako zasada (akceptor H⁺)'
    eq: '\underbrace{\text{H}_2\text{PO}_4^-}_{\text{zasada}_1} + \underbrace{\text{H}_2\text{O}}_{\text{kwas}_2} \rightleftharpoons \underbrace{\text{H}_3\text{PO}_4}_{\text{kwas}_1} + \underbrace{\text{OH}^-}_{\text{zasada}_2}'
    op: 'Wypisujemy pary sprzężone dla drugiej reakcji'
  - eq: '\text{Pary sprzężone: } \text{H}_3\text{PO}_4 / \text{H}_2\text{PO}_4^- \quad \text{oraz} \quad \text{H}_2\text{O} / \text{OH}^-'
final: '\text{H}_2\text{PO}_4^- \text{ jest drobiną amfiprotyczną (amfolitem).}'
```

```derivation
title: 'Przykład 2 – pełne maturalne uzasadnienie odczynu soli (Na₂CO₃ i FeCl₃)'
intro: 'Wyjaśnij i uzasadnij za pomocą odpowiednich równań jonowych odczyn wodnych roztworów: a) węglanu sodu $\text{Na}_2\text{CO}_3$, b) chlorku żelaza(III) $\text{FeCl}_3$.'
parts:
  - label: 'a) Wodny roztwór Na₂CO₃'
    task: '\text{Na}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\text{Na}^+ + \text{CO}_3^{2-}'
    idea: 'Kation $\text{Na}^+$ pochodzi od mocnej zasady (nie hydrolizuje), a anion $\text{CO}_3^{2-}$ pochodzi od słabego kwasu $\text{H}_2\text{CO}_3$ (ulega hydrolizie anionowej).'
    steps:
      - eq: '\text{CO}_3^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{HCO}_3^- + \text{OH}^-'
        op: 'Wskazujemy sprzężone pary i dominujący jon w roztworze'
        why: 'Anion $\text{CO}_3^{2-}$ działa jako zasada Brønsteda i odbiera proton cząsteczce wody; drugi etap hydrolizy ($\text{HCO}_3^-$) przebiega w śladowym stopniu.'
      - eq: '[\text{OH}^-] > [\text{H}_3\text{O}^+] \implies \text{pH} > 7'
    final: '\text{Odczyn zasadowy (hydroliza anionowa)}'
  - label: 'b) Wodny roztwór FeCl₃'
    task: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\text{Cl}^-'
    idea: 'Anion $\text{Cl}^-$ pochodzi od mocnego kwasu (nie hydrolizuje), natomiast uwodniony kation $[\text{Fe}(\text{H}_2\text{O})_6]^{3+}$ oddaje proton wodzie (hydroliza kationowa).'
    steps:
      - eq: '[\text{Fe}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Fe(OH)}(\text{H}_2\text{O})_5]^{2+} + \text{H}_3\text{O}^+'
        op: 'Porównujemy stężenia jonów oksoniowych i wodorotlenkowych'
      - eq: '[\text{H}_3\text{O}^+] > [\text{OH}^-] \implies \text{pH} < 7'
    final: '\text{Odczyn kwasowy (hydroliza kationowa)}'
```

```derivation
title: 'Przykład 3 – obliczanie stałej hydrolizy Kb anionu i rozstrzyganie odczynu NaHCO₃'
intro: 'Korzystając z $K_w = 1{,}0 \cdot 10^{-14}$ oraz tablicowych wartości dla kwasu węglowego ($K_{a1} = 4{,}5 \cdot 10^{-7}$, $K_{a2} = 4{,}7 \cdot 10^{-11}$), uzasadnij obliczeniowo, dlaczego wodny roztwór $\text{NaHCO}_3$ ma odczyn zasadowy.'
steps:
  - label: 'Krok 1 – Dwie konkurujące reakcje jonu HCO₃⁻ z wodą'
    eq: '\text{Dysocjacja: } \text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{CO}_3^{2-} + \text{H}_3\text{O}^+ \quad (K_{a2} = 4{,}7 \cdot 10^{-11})'
    op: 'Zapisujemy reakcję hydrolizy (jako zasady Brønsteda) i wyznaczamy jej stałą $K_b$'
  - eq: '\text{Hydroliza: } \text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 + \text{OH}^- \quad \left(K_b = \frac{K_w}{K_{a1}}\right)'
    op: 'Obliczamy wartość liczbową stałej zasadowej $K_b(\text{HCO}_3^-)$'
    why: 'Ponieważ $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$ tworzy sprzężoną parę kwas–zasada, zachodzi $K_{a1}(\text{H}_2\text{CO}_3) \cdot K_b(\text{HCO}_3^-) = K_w$.'
  - label: 'Krok 2 – Obliczenie Kb(HCO₃⁻) i porównanie z Ka2'
    eq: 'K_b(\text{HCO}_3^-) = \frac{1{,}0 \cdot 10^{-14}}{4{,}5 \cdot 10^{-7}} \approx 2{,}2 \cdot 10^{-8}'
    op: 'Porównujemy obie stałe'
  - eq: 'K_b(\text{HCO}_3^-) = 2{,}2 \cdot 10^{-8} \gg K_{a2}(\text{HCO}_3^-) = 4{,}7 \cdot 10^{-11}'
final: 'K_b(\text{HCO}_3^-) > K_{a2}(\text{HCO}_3^-) \implies \text{odczyn zasadowy}'
result: 'Stała hydrolizy jest niemal $500$ razy większa od stałej dysocjacji – dlatego w roztworze $\text{NaHCO}_3$ przeważają jony $\text{OH}^-$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – wskazywanie sprzężonych par kwas–zasada'
prompt: 'Wskaż kwas, zasadę oraz obie sprzężone pary kwas–zasada w reakcjach: a) $\text{HCO}_3^- + \text{OH}^- \rightleftharpoons \text{CO}_3^{2-} + \text{H}_2\text{O}$, b) $\text{H}_2\text{S} + \text{NH}_3 \rightleftharpoons \text{HS}^- + \text{NH}_4^+$.'
hint: 'Sprawdź, która drobina po lewej stronie straciła proton $\text{H}^+$ (to kwas), a która go przyjęła (to zasada).'
answer: |
  - **a)** $\text{HCO}_3^-$ oddaje proton $\Rightarrow$ **kwas₁** (sprzężona zasada₁: $\text{CO}_3^{2-}$); $\text{OH}^-$ przyjmuje proton $\Rightarrow$ **zasada₂** (sprzężony kwas₂: $\text{H}_2\text{O}$).
    Sprzężone pary: **$\text{HCO}_3^- / \text{CO}_3^{2-}$** oraz **$\text{H}_2\text{O} / \text{OH}^-$**.
  - **b)** $\text{H}_2\text{S}$ oddaje proton $\Rightarrow$ **kwas₁** (sprzężona zasada₁: $\text{HS}^-$); $\text{NH}_3$ przyjmuje proton $\Rightarrow$ **zasada₂** (sprzężony kwas₂: $\text{NH}_4^+$).
    Sprzężone pary: **$\text{H}_2\text{S} / \text{HS}^-$** oraz **$\text{NH}_4^+ / \text{NH}_3$**.
```

```reveal
title: 'Zadanie 2 – uzasadnianie odczynu wybranych soli'
prompt: 'Określ odczyn wodnych roztworów poniższych soli i napisz skrócone równania jonowe hydrolizy (tam, gdzie zachodzi): a) $\text{KNO}_2$, b) $\text{NH}_4\text{NO}_3$, c) $\text{K}_2\text{SO}_4$, d) $\text{Al(NO}_3)_3$ (w formie akwakompleksu).'
hint: 'Rozpoznaj najpierw moc kwasu i zasady, z których formalnie wywodzi się każda sól.'
answer: |
  - **a) $\text{KNO}_2$:** sól mocnej zasady ($\text{KOH}$) i słabego kwasu ($\text{HNO}_2$) $\Rightarrow$ hydroliza anionowa, **odczyn zasadowy**: $\text{NO}_2^- + \text{H}_2\text{O} \rightleftharpoons \text{HNO}_2 + \text{OH}^-$.
  - **b) $\text{NH}_4\text{NO}_3$:** sól słabej zasady ($\text{NH}_3\cdot\text{H}_2\text{O}$) i mocnego kwasu ($\text{HNO}_3$) $\Rightarrow$ hydroliza kationowa, **odczyn kwasowy**: $\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$.
  - **c) $\text{K}_2\text{SO}_4$:** sól mocnej zasady ($\text{KOH}$) i mocnego kwasu ($\text{H}_2\text{SO}_4$) $\Rightarrow$ **nie ulega hydrolizie**, **odczyn obojętny**.
  - **d) $\text{Al(NO}_3)_3$:** sól słabego wodorotlenku ($\text{Al(OH)}_3$) i mocnego kwasu ($\text{HNO}_3$) $\Rightarrow$ hydroliza kationowa, **odczyn kwasowy**: $[\text{Al}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Al(OH)}(\text{H}_2\text{O})_5]^{2+} + \text{H}_3\text{O}^+$.
```

```reveal
title: 'Zadanie 3 – identyfikacja trzech nieopisanych roztworów soli'
prompt: 'Masz trzy nieopisane probówki z wodnymi roztworami o stężeniu $0{,}1\ \text{mol/dm}^3$: $\text{Na}_2\text{CO}_3$, $\text{NaCl}$ oraz $\text{AlCl}_3$. Zaproponuj sposób odróżnienia wszystkich trzech roztworów za pomocą **jednego** wybranego wskaźnika (np. papierka wskaźnikowego uniwersalnego). Podaj obserwacje i wniosek.'
hint: 'Każda z trzech soli ma inny odczyn roztworu wodnego!'
answer: |
  - **Wybór wskaźnika:** papierek wskaźnikowy uniwersalny (w trzech osobnych paskach; alternatywnie roztwór błękitu bromotymolowego).
  - **Czynność:** Za pomocą czystych bagietek nanosimy po kropli roztworu z każdej probówki na osobny pasek papierka uniwersalnego i porównujemy barwę ze skalą pH.
  - **Obserwacje i wniosek:**
    - barwa **czerwona/pomarańczowa** (odczyn kwasowy) $\Rightarrow$ roztwór $\text{AlCl}_3$ (hydroliza kationowa);
    - barwa **żółta** (odczyn obojętny, $\text{pH} = 7$) $\Rightarrow$ roztwór $\text{NaCl}$ (brak hydrolizy);
    - barwa **ciemnoniebieska** (odczyn zasadowy) $\Rightarrow$ roztwór $\text{Na}_2\text{CO}_3$ (hydroliza anionowa).
```

```match
title: Dopasuj sól do typu hydrolizy i odczynu jej wodnego roztworu
task: Połącz wzór soli z lewej strony z poprawną charakterystyką po prawej.
pairs:
  - left: '$\text{CH}_3\text{COONa}$'
    right: 'Hydroliza anionowa – odczyn zasadowy'
  - left: '$\text{NH}_4\text{Cl}$'
    right: 'Hydroliza kationowa – odczyn kwasowy'
  - left: '$\text{KNO}_3$'
    right: 'Brak hydrolizy – odczyn obojętny'
  - left: '$\text{CH}_3\text{COONH}_4$'
    right: 'Hydroliza kationowo-anionowa – odczyn obojętny ($K_a \approx K_b$)'
  - left: '$\text{Al}_2\text{S}_3$'
    right: 'Hydroliza całkowita nieodwracalna ($\text{Al(OH)}_3\downarrow + \text{H}_2\text{S}\uparrow$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – teoria Brønsteda-Lowry''ego i hydroliza soli'
questions:
  - question: 'Która z poniższych par **nie jest** sprzężoną parą kwas–zasada w sensie teorii Brønsteda-Lowry''ego?'
    options:
      - text: '$\text{H}_2\text{CO}_3 / \text{CO}_3^{2-}$'
        correct: true
      - text: '$\text{H}_2\text{CO}_3 / \text{HCO}_3^-$'
        feedback: 'Te dwie drobiny różnią się dokładnie jednym protonem $\text{H}^+$, więc tworzą parę sprzężoną.'
      - text: '$\text{NH}_4^+ / \text{NH}_3$'
        feedback: '$\text{NH}_4^+$ oddaje jeden proton i przechodzi w $\text{NH}_3$ – to wzorcowa para sprzężona.'
      - text: '$\text{H}_3\text{O}^+ / \text{H}_2\text{O}$'
        feedback: '$\text{H}_3\text{O}^+$ i $\text{H}_2\text{O}$ różnią się dokładnie jednym protonem $\text{H}^+$.'
    explanation: 'Członkowie sprzężonej pary kwas–zasada muszą różnić się **dokładnie jednym** protonem $\text{H}^+$. Między $\text{H}_2\text{CO}_3$ a $\text{CO}_3^{2-}$ jest różnica aż dwóch protonów.'

  - question: 'Który zestaw zawiera **wyłącznie** drobiny amfiprotyczne (mogące działać zarówno jako kwas, jak i jako zasada Brønsteda)?'
    options:
      - text: '$\text{H}_2\text{O}$, $\text{HCO}_3^-$, $\text{H}_2\text{PO}_4^-$, $\text{HSO}_3^-$'
        correct: true
      - text: '$\text{H}_2\text{O}$, $\text{NH}_4^+$, $\text{HCO}_3^-$, $\text{CO}_3^{2-}$'
        feedback: '$\text{NH}_4^+$ nie ma wolnej pary elektronowej (nie przyjmie już $\text{H}^+$), a $\text{CO}_3^{2-}$ nie ma atomu wodoru do oddania.'
      - text: '$\text{HCl}$, $\text{H}_2\text{O}$, $\text{OH}^-$, $\text{SO}_4^{2-}$'
        feedback: '$\text{SO}_4^{2-}$ nie ma atomu wodoru, więc nie może być donorem protonu.'
      - text: '$\text{NH}_3$, $\text{CH}_4$, $\text{H}_2\text{O}$, $\text{H}_2\text{S}$'
        feedback: '$\text{CH}_4$ nie ma ani kwaśnego wodoru, ani wolnej pary elektronowej.'
    explanation: 'Każda z drobin $\text{H}_2\text{O}$, $\text{HCO}_3^-$, $\text{H}_2\text{PO}_4^-$ i $\text{HSO}_3^-$ ma jednocześnie proton możliwy do oddania i wolną parę elektronową zdolną przyłączyć $\text{H}^+$.'

  - question: 'W którym szeregu znajdują się wyłącznie sole, których wodne roztwory barwią fenoloftaleinę na malinowo?'
    options:
      - text: '$\text{Na}_2\text{CO}_3$, $\text{K}_3\text{PO}_4$, $\text{CH}_3\text{COONa}$, $\text{K}_2\text{S}$'
        correct: true
      - text: '$\text{Na}_2\text{CO}_3$, $\text{NaCl}$, $\text{KNO}_2$, $\text{CH}_3\text{COONa}$'
        feedback: '$\text{NaCl}$ ma odczyn obojętny – fenoloftaleina pozostaje bezbarwna.'
      - text: '$\text{NH}_4\text{Cl}$, $\text{FeCl}_3$, $\text{CuSO}_4$, $\text{Al(NO}_3)_3$'
        feedback: 'Wszystkie te sole ulegają hydrolizie kationowej i mają odczyn kwasowy (fenoloftaleina jest bezbarwna).'
      - text: '$\text{Na}_2\text{SO}_4$, $\text{KNO}_3$, $\text{BaCl}_2$, $\text{NaBr}$'
        feedback: 'To sole mocnych kwasów i mocnych zasad – żadna nie ulega hydrolizie.'
    explanation: 'Fenoloftaleina barwi się na malinowo w środowisku zasadowym; wszystkie sole w pierwszej grupie pochodzą od mocnych zasad i słabych kwasów (hydroliza anionowa).'

  - question: 'Jak prawidłowo zapisać jonowe równanie wyjaśniające kwasowy odczyn wodnego roztworu chlorku glinu $\text{AlCl}_3$ w teorii Brønsteda-Lowry''ego?'
    options:
      - text: '$[\text{Al}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Al(OH)}(\text{H}_2\text{O})_5]^{2+} + \text{H}_3\text{O}^+$'
        correct: true
      - text: '$\text{Cl}^- + \text{H}_2\text{O} \rightleftharpoons \text{HCl} + \text{OH}^-$'
        feedback: 'Anion $\text{Cl}^-$ pochodzi od mocnego kwasu $\text{HCl}$ i nie ulega hydrolizie (a taka reakcja dawałaby odczyn zasadowy).'
      - text: '$\text{AlCl}_3 + 3\text{H}_2\text{O} \rightarrow \text{Al(OH)}_3\downarrow + 3\text{HCl}$'
        feedback: 'Hydroliza $\text{AlCl}_3$ w rozcieńczonym roztworze jest odwracalnym procesem jonowym i nie wytrąca ilościowo osadu $\text{Al(OH)}_3$ z równoczesnym powstaniem niezdysocjowanego $\text{HCl}$.'
      - text: '$[\text{Al}(\text{H}_2\text{O})_6]^{3+} + \text{H}_2\text{O} \rightleftharpoons [\text{Al}(\text{H}_2\text{O})_7]^{4+} + \text{OH}^-$'
        feedback: 'Takie równanie łamie zarówno bilans ładunku, jak i chemię jonu glinu.'
    explanation: 'Akwakompleks $[\text{Al}(\text{H}_2\text{O})_6]^{3+}$ przekazuje proton cząsteczce wody, tworząc jon oksoniowy $\text{H}_3\text{O}^+$ (odczyn kwasowy) przy zachowaniu bilansu masy i ładunku ($+3 = +2 + 1$).'

  - question: 'Która z podanych soli ulega hydrolizie w roztworze wodnym, mimo że jej roztwór ma odczyn obojętny ($\text{pH} \approx 7$)?'
    options:
      - text: '$\text{CH}_3\text{COONH}_4$'
        correct: true
      - text: '$\text{NaCl}$'
        feedback: '$\text{NaCl}$ ma odczyn obojętny, ale w ogóle nie ulega hydrolizie.'
      - text: '$\text{K}_2\text{SO}_4$'
        feedback: '$\text{K}_2\text{SO}_4$ jest solą mocnego kwasu i mocnej zasady – nie ulega hydrolizie.'
      - text: '$\text{Na}_2\text{CO}_3$'
        feedback: '$\text{Na}_2\text{CO}_3$ ulega hydrolizie anionowej i ma wyraźnie zasadowy odczyn.'
    explanation: 'W roztworze octanu amonu $\text{CH}_3\text{COONH}_4$ hydrolizują oba jony ($\text{NH}_4^+$ i $\text{CH}_3\text{COO}^-$), a ponieważ $K_a(\text{CH}_3\text{COOH}) = 1{,}8 \cdot 10^{-5} = K_b(\text{NH}_3)$, oba procesy równoważą się i roztwór ma odczyn obojętny.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - Według **teorii Brønsteda-Lowry'ego** kwas jest **donorem protonu ($\text{H}^+$)**, a zasada **akceptorem protonu ($\text{H}^+$)**; w każdej reakcji protolizy powstają dwie **sprzężone pary kwas–zasada** (różniące się dokładnie jednym $\text{H}^+$), a dla każdej pary w wodzie $K_a \cdot K_b = K_w$.
  - **Drobiny amfiprotyczne (amfolity)**, takie jak $\text{H}_2\text{O}$, $\text{HCO}_3^-$, $\text{HSO}_3^-$ i $\text{H}_2\text{PO}_4^-$, mogą reagować zarówno jako kwas, jak i jako zasada.
  - **Hydroliza soli** to reakcja protolizy jonów pochodzących od słabych elektrolitów z wodą: **anionowa** daje odczyn zasadowy ($\text{CH}_3\text{COO}^-$, $\text{CO}_3^{2-}$), **kationowa** – kwasowy ($\text{NH}_4^+$, $[\text{Al}(\text{H}_2\text{O})_6]^{3+}$, $[\text{Fe}(\text{H}_2\text{O})_6]^{3+}$), **kationowo-anionowa** zależy od relacji $K_a$ i $K_b$, a sole mocnych kwasów i mocnych zasad **nie ulegają hydrolizie** (odczyn obojętny).
  - Równania hydrolizy zapisujemy zawsze w formie **jonowej skróconej** ze strzałką równowagi $\rightleftharpoons$ i zachowanym bilansem masy oraz ładunku.
```
