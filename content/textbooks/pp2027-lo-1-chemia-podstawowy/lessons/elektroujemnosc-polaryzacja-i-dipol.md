---
title: "Elektroujemność, polaryzacja wiązań i woda jako dipol"
requirements: ["I.1", "I.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz pojęcie elektroujemności oraz ocenisz polaryzację wiązań kowalencyjnych na podstawie różnicy elektroujemności w skali Paulinga,'
  - 'wskażesz kierunek przesunięcia wspólnej pary elektronowej i zapiszesz ładunki cząstkowe δ⁺ oraz δ⁻ w wiązaniach spolaryzowanych,'
  - 'wyjaśnisz, dlaczego cząsteczka wody (H₂O) jest dipolem elektrycznym, a cząsteczka dwutlenku węgla (CO₂) jest niepolarna mimo spolaryzowanych wiązań C=O.'
keywords: [elektroujemność, skala Paulinga, polaryzacja wiązania, ładunek cząstkowy, wiązanie kowalencyjne spolaryzowane, wiązanie kowalencyjne niespolaryzowane, dipol elektryczny, polarność cząsteczki]
---

## Zagadka wygiętego strumienia wody

Odkręć kran tak, aby leciała z niego bardzo cienka, spokojna nitka wody. Następnie potrzyj plastikowy grzebień albo napompowany balonik o sweter lub suche włosy i powoli zbliż go do strumyczka (bez dotykania). Dzieje się coś zaskakującego: woda wyraźnie **wykrzywia swój tor** i ucieka w stronę naelektryzowanego grzebienia!

Zatrzymajmy się na chwilę. Cząsteczka wody ($\text{H}_2\text{O}$) jako całość jest **elektrycznie obojętna** – ma dokładnie $10$ protonów i $10$ elektronów. Dlaczego więc zachowuje się tak, jakby miała dwa przeciwne bieguny elektryczne przyciągane przez naładowany grzebień?

Co jeszcze ciekawsze: gdyby zamiast wody użyć cienkiego strumyczka niepolarnej cieczy, np. oleju, naelektryzowany grzebień prawie by go nie odchylił. Aby zrozumieć, skąd bierze się ten niezwykły sekret wody, musimy przyjrzeć się temu, jak sprawiedliwie (lub niesprawiedliwie!) atomy dzielą się wspólną parą elektronów.

## Elektroujemność: przeciąganie liny o wspólne elektrony

W poprzedniej lekcji mówiliśmy, że w wiązaniu kowalencyjnym dwa atomy uwspólniają parę elektronów. Jeśli jednak spotykają się atomy dwóch **różnych** pierwiastków, rzadko dzielą się tą parą dokładnie po połowie. Zazwyczaj jeden z atomów ma silniejsze przyciąganie ze strony jądra i mocniej ciągnie wspólne elektrony ku sobie – dokładnie jak silniejszy zawodnik w przeciąganiu liny.

```callout
kind: definicja
title: Elektroujemność i skala Paulinga
text: '**Elektroujemność ($E$)** to miara zdolności atomu danego pierwiastka do przyciągania uwspólnionej pary elektronowej w wiązaniu chemicznym. Najczęściej wyraża się ją bezwymiarową liczbą w **skali Paulinga**, opracowanej przez amerykańskiego chemika Linusa Paulinga.'
```

W skali Paulinga najmniejsze wartości mają bardzo aktywne metale na dole po lewej stronie układu okresowego (ok. $0{,}7$), a absolutnym rekordzistą w przyciąganiu elektronów jest **fluor** w prawym górnym rogu ($E_{\text{F}} = 4{,}0$). Ogólny trend jest łatwy do zapamiętania: w układzie okresowym elektroujemność zazwyczaj **rośnie w okresie** od lewej do prawej i **maleje w grupie** z góry na dół (gazy szlachetne $\text{He, Ne, Ar}$ zazwyczaj nie mają podanych wartości, ponieważ niemal nie tworzą wiązań).

Oto wartości elektroujemności w skali Paulinga dla najważniejszych niemetali, z którymi będziesz pracować najczęściej:

| Pierwiastek | Wodór ($\text{H}$) | Węgiel ($\text{C}$) | Siarka ($\text{S}$) | Azot ($\text{N}$) | Chlor ($\text{Cl}$) | Tlen ($\text{O}$) | Fluor ($\text{F}$) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Elektroujemność $E$ (skala Paulinga) | $2{,}2$ | $2{,}5$ | $2{,}6$ | $3{,}0$ | $3{,}2$ | $3{,}4$ | $4{,}0$ |

*(Uwaga praktyczna: w zależności od wydania tablic chemicznych wartości w skali Paulinga mogą różnić się o $0{,}1$ – np. $E_{\text{H}} = 2{,}1$ lub $2{,}2$, $E_{\text{O}} = 3{,}4$ lub $3{,}5$. Zawsze korzystaj z tabeli podanej w zadaniu lub tablicach maturalnych – wnioski dotyczące polaryzacji pozostają identyczne!)*

## Polaryzacja wiązania: liczymy ΔE i stawiamy δ⁺ oraz δ⁻

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Przeciąganie wspólnej pary – suwak ΔE
caption: 'Niebieska chmura to wspólna para elektronów. Rysunek jest umowny: pokazuje kierunek i stopień przesunięcia, nie prawdziwe rozmiary atomów.'
height: 460
params: { tryb: polaryzacja }
controls:
  - id: para
    label: Wiązanie
    type: choice
    value: HH
    options: [{ value: HH, label: H–H }, { value: CH, label: C–H }, { value: CO, label: C=O }, { value: HCl, label: H–Cl }, { value: OH, label: O–H }, { value: NaCl, label: Na i Cl }]
  - { id: de, label: ΔE, type: slider, min: 0, max: 3.3, step: 0.1, value: 0 }
steps:
  - title: Dwa jednakowe atomy
    text: 'W cząsteczce $\text{H}_2$ oba atomy ciągną wspólną parę z tą samą siłą: $\Delta E = 0$. Chmura elektronowa leży dokładnie pośrodku – wiązanie **niespolaryzowane**.'
    state: { para: HH, de: 0 }
  - title: Prawie remis
    text: 'Węgiel ciągnie odrobinę mocniej niż wodór: $\Delta E = 2{,}5 - 2{,}2 = 0{,}3$. Przesunięcie jest tak małe, że wiązanie $\text{C}-\text{H}$ uznajemy za praktycznie niespolaryzowane.'
    state: { para: CH, de: 0.3 }
  - title: Chmura się przesuwa
    text: 'Tlen jest wyraźnie bardziej elektroujemny od węgla: $\Delta E = 0{,}9$. Wspólna para przebywa bliżej tlenu, więc przy tlenie pojawia się $\delta^-$, a przy węglu $\delta^+$. To wiązanie **spolaryzowane**.'
    state: { para: CO, de: 0.9 }
  - title: Im większa różnica, tym silniej
    text: 'W wiązaniu $\text{O}-\text{H}$ różnica wynosi już $1{,}2$. Chmura jest mocno przesunięta ku tlenowi, ale para nadal jest **wspólna** – ładunki $\delta^+$ i $\delta^-$ to tylko ułamki ładunku elektronu.'
    state: { para: OH, de: 1.2 }
  - title: Za progiem 1,7
    text: 'Sód i chlor różnią się elektroujemnością aż o ponad $2$. Chlor zabiera elektron w całości: zamiast $\delta^+$ i $\delta^-$ mamy pełne ładunki – **kation** i **anion**. To już wiązanie jonowe, które poznasz w kolejnym rozdziale.'
    state: { para: NaCl, de: 2.2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $\Delta E$ powoli od zera. Przy jakiej wartości pojawiają się ładunki cząstkowe? Przy jakiej para przechodzi w całości do jednego atomu?'
    state: { para: HH, de: 0 }
parts:
  - id: chmura
    name: Wspólna para (chmura elektronowa)
    text: 'Obszar, w którym przebywają elektrony wiązania. Im większa różnica elektroujemności, tym bardziej przesuwa się ku atomowi, który ciągnie mocniej.'
  - id: atom-slabszy
    name: Atom o mniejszej elektroujemności
    text: 'Słabiej przyciąga wspólną parę. Elektrony częściowo się od niego odsuwają, więc zyskuje dodatni ładunek cząstkowy $\delta^+$.'
  - id: atom-silniejszy
    name: Atom o większej elektroujemności
    text: 'Mocniej przyciąga wspólną parę. Po jego stronie gromadzi się nadmiar ładunku ujemnego: $\delta^-$.'
  - id: ladunki
    name: Ładunki cząstkowe
    text: '$\delta^+$ i $\delta^-$ oznaczają tylko **ułamek** ładunku elementarnego – elektron nie został oddany. Dopiero przy $\Delta E \ge 1{,}7$ powstają jony z pełnymi ładunkami.'
  - id: skala
    name: Skala ΔE
    text: 'Progi z lekcji: do $0{,}4$ wiązanie niespolaryzowane, między $0{,}4$ a $1{,}7$ spolaryzowane, od $1{,}7$ jonowe. To wskazówka, nie ostra granica.'
```

Aby sprawdzić, czy wspólna para elektronowa jest rozłożona symetrycznie, czy przesunięta ku jednemu z atomów, obliczamy **różnicę elektroujemności** obu związanych atomów:

$$
\Delta E = \lvert E_1 - E_2 \rvert
$$

Na podstawie wartości $\Delta E$ rozróżniamy dwa przypadki wiązania kowalencyjnego:

1. **Wiązanie kowalencyjne niespolaryzowane** ($\Delta E = 0$, a w praktyce także bardzo małe różnice $\Delta E \le 0{,}4$):
   - Gdy łączą się dwa jednakowe atomy (jak w $\text{H}_2$, $\text{O}_2$, $\text{N}_2$), mamy dokładnie $\Delta E = 0$. Oba atomy ciągną elektrony z identyczną siłą, więc chmura elektronowa jest rozłożona idealnie symetrycznie.
   - Gdy różnica jest minimalna – jak w wiązaniu $\text{C}-\text{H}$ w metanie ($\Delta E = 0{,}3$, bo $E_{\text{C}} = 2{,}5$ i $E_{\text{H}} = 2{,}2$) – przesunięcie pary elektronowej jest tak niewielkie, że wiązanie uznaje się za praktycznie niespolaryzowane.

2. **Wiązanie kowalencyjne spolaryzowane** ($0{,}4 < \Delta E < 1{,}7$):
   - Atom o **większej elektroujemności** przyciąga wspólną parę elektronową wyraźnie bliżej siebie. Ponieważ elektrony mają ładunek ujemny, po tej stronie wiązania tworzy się niewielki nadmiar ładunku ujemnego – nazywamy go **ujemnym ładunkiem cząstkowym** i oznaczamy małą grecką literą delta z minusem: **$\delta^-$**.
   - Po stronie atomu o **mniejszej elektroujemności** (skąd elektrony lekko „uciekły”) pojawia się równoważący go **dodatni ładunek cząstkowy**, który oznaczamy **$\delta^+$**.
   - Zjawisko takiego niesymetrycznego rozłożenia gęstości elektronowej w wiązaniu nazywamy **polaryzacją wiązania**.

```callout
kind: uwaga
title: 'Czym δ⁺ i δ⁻ różnią się od ładunków jonów + i −?'
text: 'Ładunki cząstkowe $\delta^+$ i $\delta^-$ oznaczają **tylko ułamek** ładunku elementarnego – elektron nie został oderwany ani oddany na stałe! Wspólna para nadal należy do obu atomów, ale statystycznie częściej przebywa bliżej atomu bardziej elektroujemnego. Dopiero gdy różnica elektroujemności jest bardzo duża ($\Delta E \ge 1{,}7$, zwykle między metalem a niemetalem), elektrony przechodzą całkowicie do jednego atomu i powstają jony – to **wiązanie jonowe**, które poznasz w kolejnym rozdziale.'
```

Sprawdźmy polaryzację wiązań w cząsteczkach, których wzory elektronowe już znamy:

| Cząsteczka | Analizowane wiązanie | Obliczenie $\Delta E$ | Rodzaj wiązania kowalencyjnego | Rozkład ładunków cząstkowych |
| :--- | :---: | :--- | :--- | :---: |
| $\text{H}_2$ | $\text{H}-\text{H}$ | $\lvert 2{,}2 - 2{,}2 \rvert = 0{,}0$ | niespolaryzowane | brak polaryzacji |
| $\text{O}_2$ | $\text{O}=\text{O}$ | $\lvert 3{,}4 - 3{,}4 \rvert = 0{,}0$ | niespolaryzowane | brak polaryzacji |
| $\text{N}_2$ | $\text{N}\equiv\text{N}$ | $\lvert 3{,}0 - 3{,}0 \rvert = 0{,}0$ | niespolaryzowane | brak polaryzacji |
| $\text{CH}_4$ | $\text{C}-\text{H}$ | $\lvert 2{,}5 - 2{,}2 \rvert = 0{,}3$ | praktycznie niespolaryzowane | zaniedbywalnie małe |
| $\text{CO}_2$ | $\text{C}=\text{O}$ | $\lvert 3{,}4 - 2{,}5 \rvert = 0{,}9$ | spolaryzowane | $\text{C}^{\delta+}=\text{O}^{\delta-}$ |
| $\text{HCl}$ | $\text{H}-\text{Cl}$ | $\lvert 3{,}2 - 2{,}2 \rvert = 1{,}0$ | spolaryzowane | $\text{H}^{\delta+}-\text{Cl}^{\delta-}$ |
| $\text{H}_2\text{O}$ | $\text{O}-\text{H}$ | $\lvert 3{,}4 - 2{,}2 \rvert = 1{,}2$ | silnie spolaryzowane | $\text{O}^{\delta-}-\text{H}^{\delta+}$ |

## Wielka zagadka: dlaczego H₂O jest dipolem, a CO₂ nie?

Spójrz uważnie na dwa wiersze z powyższej tabeli: w wodzie wiązania $\text{O}-\text{H}$ są spolaryzowane ($\Delta E = 1{,}2$), a w dwutlenku węgla wiązania $\text{C}=\text{O}$ również są spolaryzowane ($\Delta E = 0{,}9$). Wydawałoby się więc, że obie cząsteczki powinny być polarne! A jednak w przyrodzie **woda jest silnym dipolem elektrycznym, natomiast dwutlenek węgla jest cząsteczką niepolarną**.

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Woda i dwutlenek węgla – dodajemy przesunięcia ładunku
caption: 'Żółte strzałki pokazują przesunięcie ładunku w każdym wiązaniu (od δ⁺ do δ⁻), limonkowa – ich sumę. Długości strzałek są umowne, proporcjonalne do ΔE.'
height: 460
params: { tryb: dipol }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: H2O
    options: [{ value: H2O, label: H₂O }, { value: CO2, label: CO₂ }]
  - { id: kat, label: Kąt między wiązaniami, type: slider, min: 100, max: 180, step: 0.5, value: 104.5, unit: "°" }
  - { id: wektory, label: Przesunięcia w wiązaniach, type: toggle, value: true }
  - { id: suma, label: Suma przesunięć, type: toggle, value: true }
steps:
  - title: Cząsteczka wody
    text: 'Dwie wolne pary na tlenie odpychają pary wiążące i zginają cząsteczkę: kąt między wiązaniami $\text{O}-\text{H}$ to około $104{,}5^\circ$.'
    state: { czasteczka: H2O, kat: 104.5, wektory: false, suma: false }
    focus: wolne-pary
  - title: Dwa przesunięcia ku tlenowi
    text: 'Każde wiązanie $\text{O}-\text{H}$ jest spolaryzowane ($\Delta E = 1{,}2$): elektrony przesuwają się od wodoru do tlenu. Obie żółte strzałki celują w tę samą, „górną” stronę.'
    state: { czasteczka: H2O, kat: 104.5, wektory: true, suma: false }
  - title: Suma nie jest zerem
    text: 'Strzałki ustawione pod kątem **dodają się**. Po stronie tlenu powstaje biegun $\delta^-$, po stronie wodorów – biegun $\delta^+$. Cząsteczka wody jest **dipolem**.'
    state: { czasteczka: H2O, kat: 104.5, wektory: true, suma: true }
    focus: wypadkowa
  - title: Dwutlenek węgla
    text: 'Tu też oba wiązania są spolaryzowane ($\Delta E = 0{,}9$) – każdy tlen ciągnie elektrony ku sobie. Ale na węglu nie ma wolnych par, więc cząsteczka jest **liniowa**: $180^\circ$.'
    state: { czasteczka: CO2, kat: 180, wektory: true, suma: false }
  - title: Remis w przeciąganiu liny
    text: 'Dwa jednakowe przesunięcia w dokładnie przeciwne strony **znoszą się**. Cząsteczka $\text{CO}_2$ nie ma biegunów – jest **niepolarna**, choć jej wiązania są spolaryzowane.'
    state: { czasteczka: CO2, kat: 180, wektory: true, suma: true }
  - title: 'Twoja kolej: wyprostuj wodę'
    text: 'To eksperyment myślowy. Przesuwaj suwak kąta od $104{,}5^\circ$ do $180^\circ$ i obserwuj limonkową strzałkę. Co by się stało z dipolem, gdyby woda była liniowa?'
    state: { czasteczka: H2O, kat: 104.5, wektory: true, suma: true }
parts:
  - id: atom-centralny
    name: Atom centralny
    text: 'W wodzie to tlen (ma dwie wolne pary), w dwutlenku węgla – węgiel (nie ma żadnej). Od wolnych par atomu centralnego zależy kształt cząsteczki.'
  - id: wolne-pary
    name: Wolne pary tlenu
    text: 'Dwie pary elektronów, które nie tworzą wiązań. Odpychają pary wiążące i wyginają cząsteczkę wody w kształt litery V.'
  - id: wektory-wiazan
    name: Przesunięcie ładunku w wiązaniu
    text: 'Strzałka od $\delta^+$ do $\delta^-$, czyli ku atomowi bardziej elektroujemnemu. Im większe $\Delta E$, tym dłuższa.'
  - id: wypadkowa
    name: Suma przesunięć
    text: 'Wynik dodania strzałek obu wiązań. Gdy nie jest zerem, cząsteczka ma dwa bieguny – jest dipolem. Przy $180^\circ$ jednakowe strzałki znoszą się.'
  - id: kat-wiazan
    name: Kąt między wiązaniami
    text: 'W wodzie około $104{,}5^\circ$ (kształt kątowy), w dwutlenku węgla $180^\circ$ (kształt liniowy).'
```

Dlaczego? Ponieważ o **polarności całej cząsteczki** decydują zawsze **dwa czynniki naraz**:
1. obecność wiązań spolaryzowanych,
2. **kształt przestrzenny (symetria)** cząsteczki!

### Cząsteczka wody (H₂O): kształt kątowy buduje dipol

Atom tlenu w cząsteczce wody ma **dwa wiązania $\text{O}-\text{H}$** oraz **dwie wolne pary elektronowe**. Pary elektronów mają ładunek ujemny, więc wzajemnie się odpychają i chcą zająć w przestrzeni jak najwięcej miejsca. Dwie „rozpychające się” wolne pary na atomie tlenu zmuszają dwa wiązania $\text{O}-\text{H}$ do zgięcia się pod kątem około **$104{,}5^\circ$**.

Cząsteczka wody ma zatem **kształt kątowy** (jak otwarty bumerang lub litera V):

```text
          .. (delta -)
          O
         / \
   104,5°   \
       /     \
  (delta +)   (delta +)
     H           H
```

Co z tego wynika dla rozkładu ładunków? W obu ramionach cząsteczki elektrony są ściągane w tę samą „górną” stronę – ku atomowi tlenu. Przesunięcia ładunków w obu wiązaniach **nie znoszą się, lecz sumują**! W rezultacie po stronie tlenu powstaje wyraźny **biegun ujemny ($\delta^-$)**, a po stronie obu atomów wodoru **biegun dodatni ($\delta^+$)**.

```callout
kind: definicja
title: Dipol elektryczny (cząsteczka polarna)
text: '**Dipol elektryczny** to układ elektrycznie obojętny jako całość, w którym środek ładunku dodatniego nie pokrywa się ze środkiem ładunku ujemnego – ma więc dwa wyraźne bieguny: dodatni ($\delta^+$) i ujemny ($\delta^-$). Przykładem silnego dipola jest cząsteczka wody ($\text{H}_2\text{O}$).'
```

### Cząsteczka dwutlenku węgla (CO₂): symetria liniowa znosi polaryzację

Spójrzmy teraz na dwutlenek węgla ($\text{CO}_2$). W jego wzorze elektronowym widzieliśmy, że na środkowym atomie węgla jest **$0$ wolnych par elektronowych**. Nic nie „spycha” wiązań w dół – dwa wiązania podwójne $\text{C}=\text{O}$ odpychają się jak najdalej od siebie, ustawiając wszystkie trzy atomy idealnie w jednej linii pod kątem **$180^\circ$**:

```text
           <------         ------>
  (delta -) O === C (delta +) === O (delta -)
            <------- 180° ------->
```

Każdy atom tlenu silnie przyciąga elektrony od węgla ($\Delta E = 0{,}9$). Ale spójrz na kierunki: lewy tlen ciągnie w lewo, a prawy tlen z dokładnie taką samą siłą ciągnie w prawo! Dwa identyczne „ciągnięcia” w przeciwnych kierunkach **znoszą się nawzajem** – dokładnie jak dwie równie silne drużyny w przeciąganiu liny, w którym chorągiewka na środku ani drgnie. Środek ładunku ujemnego wypada w samym środku cząsteczki, na atomie węgla, dokładnie tam, gdzie środek ładunku dodatniego. Cząsteczka $\text{CO}_2$ jako całość **nie ma biegunów** – jest **niepolarna**.

```steps
title: Jak w 3 krokach ocenić, czy cząsteczka jest polarna?
steps:
  - icon: 1️⃣
    title: Sprawdź polaryzację wiązań (ΔE)
    text: 'Jeśli wszystkie wiązania są niespolaryzowane ($\Delta E \le 0{,}4$, jak w $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{CH}_4$), cząsteczka od razu jest **niepolarna**.'
  - icon: 2️⃣
    title: Określ kształt cząsteczki (zwróć uwagę na wolne pary!)
    text: 'Jeśli wiązania są spolaryzowane ($\Delta E > 0{,}4$), sprawdź układ atomów w przestrzeni. Wolne pary na atomie centralnym (jak w $\text{H}_2\text{O}$) zwykle łamią symetrię i wyginają cząsteczkę.'
  - icon: 3️⃣
    title: Sprawdź, czy przesunięcia ładunku się znoszą
    text: 'Gdy układ jest w pełni symetryczny (liniowy $\text{CO}_2$ pod kątem $180^\circ$), polaryzacje wiązań znoszą się i cząsteczka jest **niepolarna**. Gdy się dodają (kątowa $\text{H}_2\text{O}$ pod kątem $104{,}5^\circ$), cząsteczka jest **polarna (jest dipolem)**.'
done: Gotowe – możesz klasyfikować cząsteczki!
```

## Powrót do kranu i zapowiedź niezwykłej mocy wody

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Strużka wody i naelektryzowana pałeczka
caption: 'Schemat doświadczenia z początku lekcji. Odchylenie strużki i rozmiary drobin są umowne.'
height: 460
params: { tryb: strumien }
controls:
  - { id: zblizenie, label: Zbliż pałeczkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - id: ciecz
    label: Ciecz
    type: choice
    value: woda
    options: [{ value: woda, label: woda }, { value: olej, label: ciecz niepolarna }]
  - { id: lupa, label: Pokaż drobiny, type: toggle, value: false }
steps:
  - title: Cienka strużka
    text: 'Z kranu leci spokojna, cienka nitka wody. Naelektryzowana (ujemnie) pałeczka jest daleko – strużka spada pionowo.'
    state: { zblizenie: 0, ciecz: woda, lupa: false }
  - title: Zbliżamy pałeczkę
    text: 'Pałeczka nie dotyka wody, a strużka wyraźnie **skręca w jej stronę**. Dlaczego, skoro cząsteczka wody jest elektrycznie obojętna?'
    state: { zblizenie: 100, ciecz: woda, lupa: false }
    focus: strumien
  - title: Zajrzyjmy między drobiny
    text: 'Każda cząsteczka wody to dipol. Przy ujemnej pałeczce dipole obracają się **biegunem $\delta^+$ (wodorami) w jej stronę**. Dodatni biegun jest bliżej pałeczki niż ujemny, więc przyciąganie wygrywa z odpychaniem.'
    state: { zblizenie: 100, ciecz: woda, lupa: true }
  - title: Ciecz niepolarna
    text: 'Drobiny cieczy niepolarnej (np. oleju) nie mają biegunów – nie mają czym „złapać” pałeczki. Strużka leci prosto.'
    state: { zblizenie: 100, ciecz: olej, lupa: true }
  - title: Twoja kolej
    text: 'Przesuwaj pałeczkę i patrz na drobiny wody. Kiedy ustawiają się równo, a kiedy bezładnie?'
    state: { zblizenie: 40, ciecz: woda, lupa: true }
parts:
  - id: kran
    name: Kran
    text: 'Woda ma lecieć bardzo cienką, spokojną nitką – wtedy odchylenie widać najlepiej.'
  - id: strumien
    name: Strużka cieczy
    text: 'Przerywana linia pokazuje tor bez pałeczki. Strużka wody odchyla się ku pałeczce, strużka cieczy niepolarnej – nie.'
  - id: paleczka
    name: Naelektryzowana pałeczka
    text: 'Potarty grzebień, balonik albo pałeczka – tutaj z ładunkiem **ujemnym**. Nie dotyka wody.'
  - id: lupa
    name: Drobiny w powiększeniu
    text: 'Cząsteczki wody: czerwony tlen to biegun $\delta^-$, jasne wodory – biegun $\delta^+$. Przy pałeczce obracają się wodorami w jej stronę.'
```

Teraz zagadka ze strumieniem wody staje się oczywista! Kiedy zbliżasz naelektryzowany (np. ujemnie) grzebień do strumyczka wody, miliardy maleńkich dipoli $\text{H}_2\text{O}$ natychmiast obracają się swoimi dodatnimi biegunami ($\delta^+$, czyli atomami wodoru) w stronę grzebienia. Ponieważ dodatni biegun jest nieco bliżej grzebienia niż ujemny biegun tlenu, przyciąganie przeważa nad odpychaniem i cały strumień zakrzywia się ku grzebieniowi!

Co więcej, dipole wody przyciągają się również nawzajem (ujemny tlen jednej cząsteczki przyciąga dodatni wodór sąsiedniej). To właśnie dlatego woda jest w temperaturze pokojowej cieczą (a nie gazem jak podobny masą metan $\text{CH}_4$) i potrafi rozpuszczać tak wiele substancji – w tym kryształy soli kuchennej, co szczegółowo zbadasz już w następnym rozdziale!

## Sprawdź swoje wyczucie polarności

```match
title: Dopasuj cząsteczkę do właściwego opisu wiązań i polarności
pairs:
  - { left: '$\text{H}_2\text{O}$', right: 'wiązania spolaryzowane ($\Delta E = 1{,}2$), kształt kątowy ($104{,}5^\circ$), dipol elektryczny' }
  - { left: '$\text{CO}_2$', right: 'wiązania spolaryzowane ($\Delta E = 0{,}9$), kształt liniowy ($180^\circ$), cząsteczka niepolarna' }
  - { left: '$\text{HCl}$', right: 'jedno wiązanie spolaryzowane ($\Delta E = 1{,}0$), cząsteczka dwuatomowa – dipol' }
  - { left: '$\text{N}_2$', right: 'wiązanie potrójne niespolaryzowane ($\Delta E = 0$), cząsteczka niepolarna' }
  - { left: '$\text{CH}_4$', right: 'wiązania praktycznie niespolaryzowane ($\Delta E = 0{,}3$) i pełna symetria – niepolarna' }
```

```reveal
title: 'Zadanie 1: Dlaczego woda wrze w 100 °C, a metan w −162 °C?'
prompt: 'Cząsteczka metanu ($\text{CH}_4$, masa $16\ \text{u}$) i cząsteczka wody ($\text{H}_2\text{O}$, masa $18\ \text{u}$) ważą niemal tyle samo. Mimo to metan w temperaturze pokojowej jest gazem, a woda cieczą wrzącą dopiero w $100^\circ\text{C}$. Wyjaśnij tę różnicę, odwołując się do polarności obu cząsteczek.'
hint: 'Porównaj $\Delta E$ w wiązaniach $\text{C}-\text{H}$ i $\text{O}-\text{H}$ oraz zastanów się, jak silnie przyciągają się dwie sąsiednie cząsteczki $\text{H}_2\text{O}$ w porównaniu z dwiema cząsteczkami $\text{CH}_4$.'
answer: 'Cząsteczka $\text{CH}_4$ jest **niepolarna** ($\Delta E = 0{,}3$ i symetryczna budowa), więc sąsiednie cząsteczki metanu przyciągają się bardzo słabo i łatwo odrywają się od siebie jako gaz. Cząsteczka $\text{H}_2\text{O}$ jest silnym **dipolem elektrycznym** ($\Delta E = 1{,}2$, kształt kątowy) – przeciwne bieguny ($\delta^-$ przy tlenie i $\delta^+$ przy wodorze) silnie się przyciągają (tworzą mocne oddziaływania międzycząsteczkowe, tzw. wiązania wodorowe). Rozerwanie tych przyciągań podczas wrzenia wymaga znacznie wyższej temperatury.'
```

```reveal
title: 'Zadanie 2: Sprawdź polarność chlorowodoru (HCl) i fluorowodoru (HF)'
prompt: 'Korzystając z tabeli Paulinga ($\text{H} = 2{,}2$, $\text{Cl} = 3{,}2$, $\text{F} = 4{,}0$), oblicz $\Delta E$ dla wiązań $\text{H}-\text{Cl}$ i $\text{H}-\text{F}$. Które z tych dwóch wiązań jest silniej spolaryzowane? Gdzie w każdej cząsteczce znajduje się biegun ujemny $\delta^-$?'
hint: 'Im większa różnica $\Delta E$, tym silniejsza polaryzacja wiązania; $\delta^-$ zawsze leży po stronie pierwiastka o wyższej elektroujemności.'
steps:
  - label: 'Krok 1 – Wzór na różnicę elektroujemności'
    text: 'Odczytujemy elektroujemności w skali Paulinga: $E_{\text{H}} = 2{,}2$, $E_{\text{Cl}} = 3{,}2$ oraz $E_{\text{F}} = 4{,}0$.'
    eq: '\Delta E = \lvert E_1 - E_2 \rvert'
    op: 'Podstawiamy wartości dla wiązania $\text{H}-\text{Cl}$'
    why: 'Wartość bezwzględna gwarantuje, że różnica elektroujemności jest zawsze nieujemna, niezależnie od kolejności zapisania atomów.'
  - label: 'Krok 2 – Polaryzacja wiązania H–Cl'
    eq: '\Delta E_{\text{H}-\text{Cl}} = \lvert 3{,}2 - 2{,}2 \rvert = 1{,}0'
    note: 'Chlor ma wyższą elektroujemność niż wodór ($3{,}2 > 2{,}2$), więc biegun $\delta^-$ leży przy **chlorze**: $\text{H}^{\delta+}-\text{Cl}^{\delta-}$.'
    op: 'Analogicznie obliczamy $\Delta E$ dla wiązania $\text{H}-\text{F}$'
    why: 'Wyznaczenie obu różnic w tej samej skali Paulinga pozwala bezpośrednio porównać stopień przesunięcia wspólnej pary elektronowej.'
  - label: 'Krok 3 – Polaryzacja wiązania H–F'
    eq: '\Delta E_{\text{H}-\text{F}} = \lvert 4{,}0 - 2{,}2 \rvert = 1{,}8'
    note: 'Fluor jest bardziej elektroujemny od wodoru ($4{,}0 > 2{,}2$), więc biegun $\delta^-$ leży przy **fluorze**: $\text{H}^{\delta+}-\text{F}^{\delta-}$.'
    op: 'Porównujemy obliczone różnice elektroujemności'
    why: 'Im większa wartość $\Delta E$, tym silniej wspólna para elektronowa przesuwa się ku atomowi bardziej elektroujemnemu.'
  - label: 'Krok 4 – Porównanie obu wiązań'
    eq: '\Delta E_{\text{H}-\text{F}} > \Delta E_{\text{H}-\text{Cl}}'
    note: 'Ponieważ $1{,}8 > 1{,}0$, silniej spolaryzowane jest wiązanie $\text{H}-\text{F}$ (mimo $\Delta E = 1{,}8$, gazowy fluorowodór tworzy cząsteczki kowalencyjne bardzo silnie spolaryzowane).'
result: 'Dla $\text{H}-\text{Cl}$ mamy $\Delta E = 1{,}0$ ($\delta^-$ przy chlorze), a dla $\text{H}-\text{F}$ mamy $\Delta E = 1{,}8$ ($\delta^-$ przy fluorze). Silniej spolaryzowane jest wiązanie **$\text{H}-\text{F}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Czym jest elektroujemność pierwiastka?'
    options:
      - text: 'Miarą zdolności atomu danego pierwiastka do przyciągania uwspólnionej pary elektronowej w wiązaniu chemicznym.'
        correct: true
      - text: 'Liczbą ujemnych elektronów na powłoce walencyjnej atomu.'
        feedback: 'Liczba elektronów walencyjnych to nie to samo co elektroujemność – na przykład tlen ($6$ el. wal., $E = 3{,}4$) jest bardziej elektroujemny niż chlor ($7$ el. wal., $E = 3{,}2$).'
      - text: 'Ładunkiem jonu, jaki atom zawsze przyjmuje w roztworze wodnym.'
        feedback: 'Elektroujemność to bezwymiarowa liczba opisująca przyciąganie elektronów w wiązaniu, a nie ładunek jonu.'
  - question: 'Korzystając ze skali Paulinga ($E_{\text{H}} = 2{,}2$, $E_{\text{C}} = 2{,}5$, $E_{\text{N}} = 3{,}0$, $E_{\text{O}} = 3{,}4$), wskaż wiązanie o najsilniejszej polaryzacji.'
    options:
      - text: '$\text{O}-\text{H}$'
        correct: true
      - text: '$\text{C}=\text{O}$'
        feedback: 'Dla $\text{C}=\text{O}$ różnica elektroujemności wynosi $0{,}9$, a dla $\text{O}-\text{H}$ aż $1{,}2$.'
      - text: '$\text{N}-\text{H}$'
        feedback: 'Dla $\text{N}-\text{H}$ różnica elektroujemności wynosi $0{,}8$, czyli mniej niż dla $\text{O}-\text{H}$ ($1{,}2$).'
      - text: '$\text{C}-\text{H}$'
        feedback: 'Dla $\text{C}-\text{H}$ różnica wynosi zaledwie $0{,}3$ – to wiązanie praktycznie niespolaryzowane.'
  - question: 'Dlaczego cząsteczka $\text{CO}_2$ jest niepolarna, mimo że oba jej wiązania $\text{C}=\text{O}$ są wyraźnie spolaryzowane?'
    options:
      - text: 'Ponieważ ma kształt liniowy ($180^\circ$), więc dwa jednakowe przesunięcia ładunku ku atomom tlenu działają w przeciwnych kierunkach i wzajemnie się znoszą.'
        correct: true
      - text: 'Ponieważ atom węgla ma dwie wolne pary elektronowe, które blokują działanie tlenu.'
        feedback: 'Atom węgla w $\text{CO}_2$ ma $0$ wolnych par elektronowych – to właśnie brak wolnych par odpowiada za liniowy kształt cząsteczki!'
      - text: 'Ponieważ wiązanie podwójne nigdy nie może być spolaryzowane.'
        feedback: 'Krotność wiązania nie wyklucza jego polaryzacji – wiązanie $\text{C}=\text{O}$ jest wyraźnie spolaryzowane ($\Delta E = 0{,}9$).'
  - question: 'Co wymusza kątowy kształt cząsteczki wody (ok. $104{,}5^\circ$) i w którą stronę skierowany jest jej biegun ujemny?'
    options:
      - text: 'Odpychanie m.in. dwóch wolnych par elektronowych na atomie tlenu; biegun ujemny ($\delta^-$) znajduje się przy atomie tlenu.'
        correct: true
      - text: 'Wolne pary na atomach wodoru; biegun ujemny ($\delta^-$) znajduje się przy atomach wodoru.'
        feedback: 'Atomy wodoru nie mają wolnych par, a tlen ma wyższą elektroujemność niż wodór ($3{,}4 > 2{,}2$), więc to przy tlenie jest $\delta^-$.'
      - text: 'Różnica mas atomowych wodoru i tlenu; woda nie ma biegunów elektrycznych.'
        feedback: 'O kształcie decyduje odpychanie par elektronowych, a woda jest klasycznym dipolem elektrycznym.'
  - question: 'Wskaż wszystkie cząsteczki, które NIE są dipolami elektrycznymi (są niepolarne).'
    multiple: true
    options:
      - { text: '$\text{O}_2$', correct: true }
      - { text: '$\text{CO}_2$', correct: true }
      - { text: '$\text{CH}_4$', correct: true }
      - { text: '$\text{H}_2\text{O}$' }
      - { text: '$\text{HCl}$' }
    explanation: 'Niepolarne są: $\text{O}_2$ ($\Delta E = 0$), $\text{CH}_4$ ($\Delta E = 0{,}3$ i budowa symetryczna) oraz $\text{CO}_2$ (symetria liniowa znosi polaryzację wiązań $\text{C}=\text{O}$). Zarówno $\text{H}_2\text{O}$, jak i $\text{HCl}$ są dipolami elektrycznymi.'
```

## Podsumowanie

- **Elektroujemność** (w skali Paulinga) określa siłę, z jaką atom w wiązaniu przyciąga uwspólnioną parę elektronową (np. $\text{H} = 2{,}2$, $\text{C} = 2{,}5$, $\text{N} = 3{,}0$, $\text{O} = 3{,}4$, $\text{Cl} = 3{,}2$, $\text{F} = 4{,}0$).
- O **polaryzacji wiązania kowalencyjnego** informuje różnica elektroujemności $\Delta E$: dla $\Delta E = 0$ (oraz praktycznie dla $\Delta E \le 0{,}4$) wiązanie jest **niespolaryzowane**, a dla $0{,}4 < \Delta E < 1{,}7$ jest **spolaryzowane** z ładunkiem cząstkowym $\delta^-$ przy atomie bardziej elektroujemnym i $\delta^+$ przy słabszym.
- O **polarności całej cząsteczki** decydują jednocześnie polaryzacja wiązań oraz kształt przestrzenny.
- Cząsteczka **wody ($\text{H}_2\text{O}$)** ma silnie spolaryzowane wiązania $\text{O}-\text{H}$ ($\Delta E = 1{,}2$) i **kształt kątowy** (ok. $104{,}5^\circ$, wymuszony m.in. przez $2$ wolne pary elektronowe na tlenie), dzięki czemu jest **dipolem elektrycznym**.
- Cząsteczka **dwutlenku węgla ($\text{CO}_2$)** ma spolaryzowane wiązania $\text{C}=\text{O}$ ($\Delta E = 0{,}9$), ale przez brak wolnych par na węglu przyjmuje **kształt liniowy** ($180^\circ$), w którym przeciwne polaryzacje się znoszą – dlatego jest **niepolarna**.
