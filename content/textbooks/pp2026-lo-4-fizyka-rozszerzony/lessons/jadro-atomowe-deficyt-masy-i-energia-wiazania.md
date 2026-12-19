---
title: 'Budowa jądra atomowego, reakcje jądrowe, deficyt masy i energia wiązania'
requirements: ["XII.5", "XII.6", "XII.7", "XII.8"]
minutes: 50
status: recenzja
goals:
  - opiszesz budowę jądra atomowego za pomocą liczb Z, A i N, wyjaśnisz pojęcie izotopów oraz rolę oddziaływania silnego jądrowego,
  - zbilansujesz dowolne równanie reakcji jądrowej na podstawie zasad zachowania liczby nukleonów i ładunku elektrycznego,
  - obliczysz energię spoczynkową jądra, deficyt masy, energię wiązania oraz energię wiązania na jeden nukleon w jednostkach u, MeV i J, unikając pułapki mas atomowych,
  - wyznaczysz bilans energetyczny reakcji jądrowej Q i rozróżnisz na podstawie krzywej energii wiązania reakcje egzoenergetyczne oraz endoenergetyczne.
keywords: [jądro atomowe, nukleony, liczba atomowa, liczba masowa, izotopy, oddziaływanie silne, reakcja jądrowa, jednostka masy atomowej, deficyt masy, energia wiązania, energia wiązania na nukleon, bilans energetyczny reakcji]
---

## Dlaczego zważone razem nukleony są lżejsze niż zważone osobno?

Wyobraź sobie pudełko z klockami. Jeśli zważysz osobno pięć klocków na precyzyjnej wadze, a następnie połączysz je w jedną budowlę i zważysz całość, wynik musi być dokładnie taki sam. W codziennym świecie makroskopowym masa całości jest równa sumie mas jej części. Tymczasem w świecie jąder atomowych ta szkolna intuicja załamuje się w spektakularny sposób: jądro helu zbudowane z dwóch protonów i dwóch neutronów ma masę **wyraźnie mniejszą** niż suma mas dwóch swobodnych protonów i dwóch swobodnych neutronów!

Gdzie „podziała się” brakująca masa? Nie zniknęła bez śladu – w momencie wiązania swobodnych nukleonów w stabilne jądro została wypromieniowana na zewnątrz jako ogromna porcja energii zgodnie ze słynnym wzorem Einsteina $E_0 = mc^2$. Ten właśnie **deficyt masy** jest fizycznym źródłem energii gwiazd, reaktorów jądrowych i wszystkich przemian zachodzących w sercu atomu.

```recap
title: Zanim zaczniesz – odśwież podstawy o jądrze i równoważność masy oraz energii
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie oznaczenia jąder, równoważność masy i energii, przeliczanie elektronowoltów albo zapis cyfr znaczących przed obliczeniami jądrowymi.
tabs:
  - label: Jądro atomowe i izotopy
    text: 'Jądro atomowe tworzą dodatnie protony (ich liczba to liczba atomowa $Z$) oraz obojętne neutrony (liczba $N$). Łączna liczba nukleonów to liczba masowa $A = Z + N$. Jądra o tym samym $Z$, ale różnym $N$, nazywamy izotopami tego samego pierwiastka.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-vi-3
    linkLabel: Otwórz lekcję o jądrze atomowym i izotopach
  - label: Równoważność masy i energii
    text: 'Każde ciało o masie spoczynkowej $m$ ma energię spoczynkową $E_0 = mc^2$. Zmianie energii wewnętrznej układu o $\Delta E$ towarzyszy zmiana jego masy spoczynkowej o $\Delta m = \frac{\Delta E}{c^2}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/szczegolna-teoria-wzglednosci-i-energia-relatywistyczna
    linkLabel: Otwórz lekcję o szczególnej teorii względności
  - label: Elektronowolt i megaelektronowolt
    text: 'Jeden elektronowolt to energia, jaką zyskuje ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ przy przejściu przez różnicę potencjałów $1\ \text{V}$: $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$. W fizyce jądrowej stosujemy milion razy większą jednostkę: $1\ \text{MeV} = 10^6\ \text{eV} = 1{,}602 \cdot 10^{-13}\ \text{J}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i elektronowolcie
  - label: Cyfry znaczące i notacja naukowa
    text: 'W obliczeniach deficytu masy odejmujemy dwie niemal równe liczby, dlatego masy jąder podaje się z dokładnością do pięciu cyfr po przecinku (np. $4{,}00151\ \text{u}$). Przedwczesne zaokrąglenie mas zniszczyłoby cały wynik!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach i cyfrach znaczących
```

## Budowa jądra atomowego i oddziaływanie silne jądrowe

Jądro atomowe ma rozmiary rzędu $10^{-15}\ \text{m}$ (femtometrów) – jest około sto tysięcy razy mniejsze od całego atomu, a mimo to skupia ponad $99{,}95\%$ jego masy. Składa się z dwóch rodzajów cząstek, które wspólnie nazywamy **nukleonami**:
- **protonów** (${}^1_1\text{p}$) o ładunku elektrycznym $+e = +1{,}602 \cdot 10^{-19}\ \text{C}$ i masie $m_p \approx 1{,}00728\ \text{u}$,
- **neutronów** (${}^1_0\text{n}$) pozbawionych ładunku elektrycznego ($q = 0$) i o minimalnie większej masie $m_n \approx 1{,}00866\ \text{u}$.

Skład każdego jądra pierwiastka $\text{X}$ zapisujemy jednoznacznie za pomocą symbolu ${}^A_Z\text{X}$:
- **liczba atomowa $Z$** (indeks dolny) – liczba protonów w jądrze; wyznacza ładunek elektryczny jądra $Q = +Ze$ i decyduje o tym, z jakim pierwiastkiem chemicznym mamy do czynienia,
- **liczba masowa $A$** (indeks górny) – łączna liczba wszystkich nukleonów w jądrze ($A = Z + N$),
- **liczba neutronów $N$** – różnica liczby masowej i liczby atomowej: $N = A - Z$.

Jądra o tej samej liczbie protonów $Z$, ale różnej liczbie neutronów $N$ (a więc różnej liczbie masowej $A$), nazywamy **izotopami**. Przykładowo wodór ma trzy izotopy: prot ${}^1_1\text{H}$ ($N = 0$), deuter ${}^2_1\text{H}$ ($N = 1$) oraz promieniotwórczy tryt ${}^3_1\text{H}$ ($N = 2$). Izotopy tego samego pierwiastka mają niemal identyczne własności chemiczne (decyduje o nich konfiguracja elektronów określona przez $Z$), lecz różnią się masą i własnościami jądrowymi (trwałością).

Tu pojawia się fundamentalne pytanie fizyczne: skoro protony mają jednakowy ładunek dodatni i znajdują się w odległości rzędu $10^{-15}\ \text{m}$, to odpychają się siłą elektrostatyczną Coulomba rzędu kilkudziesięciu niutonów – ogromną w skali mikroświata! Dlaczego więc żadne jądro cięższe od wodoru nie rozlatuje się natychmiast na kawałki?

```callout
kind: definicja
title: Oddziaływanie silne jądrowe – „klej” o krótkim zasięgu
text: |
  Nukleony w jądrze utrzymuje razem **oddziaływanie silne jądrowe**. Ma ono cztery kluczowe cechy odróżniające je od oddziaływania elektrostatycznego:
  1. **Jest przyciągające i znacznie silniejsze od odpychania Coulomba** na odległościach jądrowych (rzędu $1\text{–}2\ \text{fm}$).
  2. **Nie zależy od ładunku elektrycznego** – przyciąga równie mocno pary proton–proton, neutron–neutron oraz proton–neutron.
  3. **Ma bardzo krótki zasięg** (ok. $2\text{–}3\ \text{fm}$) – powyżej tej odległości gwałtownie spada praktycznie do zera, więc każdy nukleon przyciąga tylko swoich najbliższych sąsiadów.
  4. **Wykazuje nasycenie** – protony odpychają się elektrostatycznie przez całą średnicę jądra (oddziaływanie Coulomba ma nieskończony zasięg), podczas gdy oddziaływanie silne wiąże tylko sąsiadów. Dlatego w ciężkich jądrach potrzeba coraz większej nadwyżki neutronów ($N > Z$), aby „rozcieńczyć” odpychanie protonów i dołożyć przyciągającego kleju jądrowego.
```

## Zapis i bilansowanie reakcji jądrowych

Gdy dwie cząstki lub dwa jądra zderzają się ze sobą z odpowiednio dużą energią (albo jądro pochłania neutron), dochodzi do **reakcji jądrowej** – przegrupowania nukleonów prowadzącego do powstania nowych jąder i cząstek. Każde równanie reakcji jądrowej musi spełniać dwa żelazne prawa zachowania:

$$
\sum A_{\text{przed}} = \sum A_{\text{po}} \quad \text{(zachowanie liczby nukleonów)}
$$

$$
\sum Z_{\text{przed}} = \sum Z_{\text{po}} \quad \text{(zachowanie ładunku elektrycznego)}
$$

W bilansowaniu reakcji warto znać podstawowe symbole lekkich cząstek:
- proton: ${}^1_1\text{p}$ (lub jądro wodoru ${}^1_1\text{H}$),
- neutron: ${}^1_0\text{n}$,
- cząstka alfa (jądro helu-4): ${}^4_2\text{He}$ (lub ${}^4_2\alpha$),
- deuteron (jądro deuteru): ${}^2_1\text{H}$ (lub ${}^2_1\text{d}$),
- elektron: ${}^0_{-1}\text{e}$, pozyton (antyelektron): ${}^0_{+1}\text{e}$, foton gamma: ${}^0_0\gamma$.

Zwróć uwagę na bardzo ważne rozróżnienie: w reakcjach jądrowych zachowana jest **liczba nukleonów $A$**, ale **NIE jest zachowana suma mas spoczynkowych**! Suma mas produktów różni się minimalnie od sumy mas substratów, a ta różnica mas zamienia się w energię kinetyczną produktów lub jest pokrywana z energii kinetycznej substratów.

## Jednostka masy atomowej, deficyt masy i energia wiązania

Ponieważ masy pojedynczych jąder są rzędu $10^{-27}\text{–}10^{-25}\ \text{kg}$, w fizyce jądrowej posługujemy się **jednostką masy atomowej $\text{u}$** (zdefiniowaną jako $\frac{1}{12}$ masy spoczynkowej obojętnego atomu izotopu węgla ${}^{12}_{\ 6}\text{C}$):

$$
1\ \text{u} \approx 1{,}66054 \cdot 10^{-27}\ \text{kg}
$$

Sprawdźmy bezpośrednio z wzoru $E_0 = mc^2$, jakiej energii spoczynkowej odpowiada dokładnie $1\ \text{u}$. Używając dokładnych wartości stałych ($c = 2{,}99792 \cdot 10^8\ \text{m/s}$ oraz $e = 1{,}60218 \cdot 10^{-19}\ \text{C}$), dostajemy:

$$
\begin{gathered}
1\ \text{u} \cdot c^2 = 1{,}66054 \cdot 10^{-27}\ \text{kg} \cdot \left(2{,}99792 \cdot 10^8\ \text{m/s}\right)^2 \\
\approx 1{,}4924 \cdot 10^{-10}\ \text{J}
\end{gathered}
$$

Dzieląc ten wynik przez $1\ \text{MeV} = 1{,}60218 \cdot 10^{-13}\ \text{J}$, otrzymujemy najważniejszy przelicznik w całej fizyce jądrowej:

$$
1\ \text{u} \cdot c^2 \approx 931{,}5\ \text{MeV}
$$

```callout
kind: zapamietaj
title: 'Złoty przelicznik fizyki jądrowej: 1 u · c² = 931,5 MeV'
text: |
  Jeśli masa (lub deficyt masy $\Delta m$) jest podana w jednostkach masy atomowej $\text{u}$, to odpowiadającą jej energię w megaelektronowoltach obliczamy w jednym kroku:

  $$
  E\ [\text{MeV}] = \Delta m\ [\text{u}] \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}}
  $$

  Jeśli w zadaniu potrzebny jest wynik w dżulach, wystarczy pomnożyć wynik w $\text{MeV}$ przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$. Unikaj podstawiania zaokrąglonego $c = 3{,}00 \cdot 10^8\ \text{m/s}$ przy przeliczaniu z $\text{u}$ na $\text{MeV}$ (dałoby to zawyżoną wartość $932{,}8\ \text{MeV}$ zamiast tablicowego $931{,}5\ \text{MeV}$).
```

Zbadaj teraz na interaktywnej wadze, jak te same pięć nukleonów (dwa protony i trzy neutrony) mają mniejszą masę po połączeniu w jądro helu-4 i wolny neutron niż przed reakcją syntezy deuteru z trytem.

```scene
experiment: 'Podwój ubytek masy i porównaj wydzieloną energię. Dlaczego stosunek obu wielkości pozostaje stały?'
model: fizyka/synteza-jadrowa
title: Te same nukleony, a masa mniejsza
caption: 'Masy jąder podano w jednostkach masy atomowej u. Przechył wagi jest mocno przesadzony – prawdziwa różnica mas to mniej niż pół procenta.'
height: 440
params: { widok: bilans, ubytek: 1 }
controls:
  - { id: ubytek, label: Ubytek masy Δm, type: slider, min: 0.1, max: 1, step: 0.1, value: 1, unit: g }
steps:
  - title: Dwa lekkie jądra na wadze
    text: 'Na lewej szalce leżą dwa jądra wodoru: **deuter** (proton i neutron) oraz **tryt** (proton i dwa neutrony). Razem to $2$ protony i $3$ neutrony.'
    focus: substraty
    state: { ubytek: 1 }
  - title: Te same nukleony po reakcji
    text: 'Po połączeniu powstają jądro helu-4 i wolny neutron. Policz kulki na prawej szalce: znów $2$ protony i $3$ neutrony. Żaden nukleon nie zniknął.'
    focus: wynik
    state: { ubytek: 1 }
  - title: A jednak lżej
    text: 'Masy podano w jednostkach $\text{u}$, znanych z chemii. Lewa strona waży $5{,}0301\ \text{u}$, prawa $5{,}0113\ \text{u}$. Waga przechyla się w lewo.'
    state: { ubytek: 1 }
  - title: Deficyt masy
    text: 'Różnica $\Delta m = 0{,}0188\ \text{u}$ to **deficyt masy** – około $0{,}37\%$ masy paliwa. Ta masa nie przepadła: stała się energią ruchu helu i neutronu.'
    focus: ubytek
    state: { ubytek: 1 }
  - title: Przelicznik c²
    text: 'Gdy takich reakcji zajdzie tyle, że ubędzie $1\ \text{g}$ masy, wydzieli się $\Delta E = 0{,}001\ \text{kg} \cdot (3 \cdot 10^8\ \text{m/s})^2 = 9 \cdot 10^{13}\ \text{J}$.'
    focus: energia
    state: { ubytek: 1 }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $\Delta m = 0{,}5\ \text{g}$. Zanim spojrzysz na wynik, przewidź: ile razy mniej energii się wydzieli? Dla ilu mieszkań jej wystarczy?'
    state: { ubytek: 1 }
parts:
  - id: substraty
    name: Deuter i tryt
    text: 'Dwa izotopy wodoru przed reakcją: ${}^2_1\text{H}$ o masie $2{,}0141\ \text{u}$ i ${}^3_1\text{H}$ o masie $3{,}0160\ \text{u}$.'
  - id: wynik
    name: Hel-4 i neutron
    text: 'Produkty reakcji: ${}^4_2\text{He}$ o masie $4{,}0026\ \text{u}$ i neutron o masie $1{,}0087\ \text{u}$. Nukleony są te same, tylko inaczej połączone.'
  - id: waga
    name: Waga
    text: 'Porównuje łączną masę przed reakcją i po niej. Przechył narysowano z dużą przesadą.'
  - id: ubytek
    name: Deficyt masy
    text: 'Różnica mas $\Delta m$ między substratami a produktami. W reakcji deuteru z trytem to ok. $0{,}37\%$, a w Słońcu, gdzie z wodoru powstaje hel, ok. $0{,}7\%$.'
  - id: energia
    name: Energia z ubytku masy
    text: 'Wzór $\Delta E = \Delta m \cdot c^2$ z przeliczeniem na kilowatogodziny. Przyjęto, że mieszkanie zużywa $2500\ \text{kWh}$ rocznie.'
```

**Sprawdź na modelu.** Porównaj sumy liczb masowych i masy po obu stronach reakcji. Która z tych wielkości pozwala wyznaczyć energię uwolnioną w reakcji?

Rozróżnijmy teraz dwa bardzo bliskie, lecz różne pojęcia:
1. **Deficyt (niedobór) masy jądra** – porównanie masy jednego związanego jądra ${}^A_Z\text{X}$ z sumą mas jego wszystkich osobnych, swobodnych nukleonów ($Z$ protonów i $N = A - Z$ neutronów).
2. **Ubytek (różnica) masy w reakcji jądrowej** – porównanie łącznej masy wszystkich substratów z łączną masą wszystkich produktów reakcji.

```callout
kind: definicja
title: Deficyt masy jądra, energia wiązania i energia wiązania na nukleon
text: |
  **Deficytem (niedoborem) masy** $\Delta m$ jądra ${}^A_Z\text{X}$ nazywamy różnicę między sumą mas wszystkich tworzących je swobodnych nukleonów a masą spoczynkową związanego jądra $m_{\text{jądra}}$:

  $$
  \Delta m = Z m_p + (A - Z) m_n - m_{\text{jądra}} > 0
  $$

  **Energią wiązania jądra** $E_w$ nazywamy minimalną energię, jaką trzeba dostarczyć z zewnątrz, aby rozbić spoczywające jądro na całkowicie oddzielone, spoczywające swobodne nukleony (jest to zarazem energia, która wydzieliłaby się podczas składania tego jądra ze swobodnych nukleonów):

  $$
  E_w = \Delta m \cdot c^2
  $$

  Aby sprawiedliwie porównać trwałość jąder o różnej liczbie nukleonów (np. małego helu i ogromnego uranu), obliczamy **energię wiązania przypadającą na jeden nukleon**:

  $$
  \frac{E_w}{A} = \frac{\Delta m \cdot c^2}{A}
  $$

  Im większa jest wartość $\frac{E_w}{A}$, tym silniej przeciętny nukleon jest związany w jądrze – czyli tym bardziej stabilne (trwałe) jest to jądro.
```

```recap
title: Równoważność E₀ = mc² oraz precyzja odejmowania bliskich liczb
prompt: 'Zanim obliczysz deficyt masy z tablic, odśwież dwie kluczowe zasady: skąd w masie jądra bierze się ubytek energetyczny oraz dlaczego w obliczeniach jądrowych nie wolno przedwcześnie zaokrąglać.'
tabs:
  - label: Dlaczego energia wiązania zmniejsza masę?
    text: 'Układ związany (np. proton i neutron w deuteronie) ma niższą energię niż te same cząstki w nieskończoności – przy zbliżaniu siła przyciągania wykonuje pracę i uwalnia energię $E_w$ na zewnątrz. Skoro całkowita energia spoczynkowa układu spadła o $E_w$, to zgodnie z $E_0 = mc^2$ jego masa spoczynkowa musi być mniejsza o $\Delta m = \frac{E_w}{c^2}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/szczegolna-teoria-wzglednosci-i-energia-relatywistyczna
    linkLabel: Otwórz lekcję o energii relatywistycznej
  - label: Pułapka utraty cyfr znaczących
    text: 'Gdy odejmujesz $4{,}03188 - 4{,}00151 = 0{,}03037$, dwie pierwsze cyfry po przecinku znoszą się i z sześciu cyfr znaczących zostają tylko cztery! Zaokrąglenie mas do dwóch miejsc po przecinku ($4{,}03 - 4{,}00 = 0{,}03$) wprowadziłoby błąd rzędu kilku procent. Zawsze zachowuj wszystkie cyfry tablicowe aż do samego końca obliczeń.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o cyfrach znaczących
```

```callout
kind: uwaga
title: Najważniejsza pułapka tablicowa – masa jądra kontra masa atomu!
text: |
  W karcie wzorów CKE i w tablicach fizykochemicznych podaje się najczęściej **masy obojętnych atomów** $M_{\text{at}}({}^A_Z\text{X})$ (czyli masy jądra *wraz z $Z$ elektronami*), a nie masy samych nagich jąder!

  Jeżeli w zadaniu masz podaną masę **atomu** $M_{\text{at}}$, NIE wolno wstawiać jej wprost do wzoru $Z m_p + (A - Z) m_n - M_{\text{at}}$, ponieważ po lewej stronie nie ma mas $Z$ elektronów, a po prawej są – popełnisz błąd o $Z m_e$ (dla węgla to aż $6 m_e \approx 0{,}0033\ \text{u}$, co odpowiada energii ok. $3{,}1\ \text{MeV}$!).

  Rozwiązanie jest proste: zastępujemy masę protonu $m_p$ masą obojętnego **atomu wodoru** $m({}^1_1\text{H}) = m_p + m_e \approx 1{,}00783\ \text{u}$ (energia wiązania elektronu w atomie to zaledwie kilkanaście elektronowoltów, czyli sto tysięcy razy mniej niż w jądrze, więc jest całkowicie pomijalna):

  $$
  \Delta m = Z m({}^1_1\text{H}) + (A - Z) m_n - M_{\text{at}}({}^A_Z\text{X})
  $$

  Wtedy $Z$ elektronów dodanych w wyrazie $Z m({}^1_1\text{H})$ **dokładnie skraca się** z $Z$ elektronami zawartymi w masie atomu $M_{\text{at}}({}^A_Z\text{X})$!

  - **Masz w danych masy JĄDER?** Używaj $m_p = 1{,}00728\ \text{u}$ oraz $m_{\text{jądra}}$.
  - **Masz w danych masy ATOMÓW?** Używaj $m({}^1_1\text{H}) = 1{,}00783\ \text{u}$ oraz $M_{\text{at}}$.
  - **Liczysz bilans reakcji jądrowej bez swobodnych elektronów i pozytonów** (gdzie suma liczb atomowych samych jąder jest równa po obu stronach, $\sum Z_{\text{jąder, przed}} = \sum Z_{\text{jąder, po}}$)? Masy elektronów powłokowych po lewej i prawej stronie równania są równe i skracają się same – możesz bezpiecznie używać mas atomowych po obu stronach (w rozpadach $\beta^-$ i $\beta^+$, gdzie pojawia się swobodny elektron lub pozyton, bilans elektronów wymaga osobnego sprawdzenia).
```

## Krzywa energii wiązania i bilans energetyczny reakcji jądrowej

Jeśli obliczymy energię wiązania na jeden nukleon $\frac{E_w}{A}$ dla wszystkich znanych jąder i narysujemy ją w funkcji liczby masowej $A$, otrzymamy jedną z najważniejszych krzywych współczesnej fizyki:
- Dla najlżejszych jąder krzywa rośnie bardzo stromo: deuter ${}^2_1\text{H}$ ma zaledwie ok. $1{,}11\ \text{MeV/nukleon}$, ale już wyjątkowo ciasno upakowane jądro helu ${}^4_2\text{He}$ osiąga aż $7{,}07\ \text{MeV/nukleon}$ (wysoki lokalny szczyt!).
- Krzywa osiąga **maksimum w okolicach żelaza ${}^{56}_{26}\text{Fe}$ i niklu ${}^{62}_{28}\text{Ni}$**, gdzie energia wiązania wynosi około **$8{,}8\ \text{MeV/nukleon}$**. To najbardziej stabilne jądra we Wszechświecie.
- Dla jąder cięższych od żelaza energia wiązania na jeden nukleon **powoli maleje** (dla uranu ${}^{238}_{\ 92}\text{U}$ wynosi ok. $7{,}6\ \text{MeV/nukleon}$), ponieważ długozasięgowe odpychanie elektrostatyczne kilkudziesięciu protonów coraz mocniej osłabia spójność jądra.

Z kształtu tej krzywej natychmiast wynikają **dwa zupełnie różne sposoby uwalniania energii jądrowej**:
1. **Synteza termojądrowa (fuzja)** – łączenie dwóch bardzo lekkich jąder (po lewej stronie krzywej) w nieco cięższe jądro o znacznie większej wartości $\frac{E_w}{A}$.
2. **Rozszczepienie** – podzielenie bardzo ciężkiego jądra (np. uranu, po prawej stronie krzywej) na dwa jądra średniej masy, które leżą bliżej maksimum krzywej (mają większą wartość $\frac{E_w}{A}$).

W obu procesach przechodzimy od jąder słabiej związanych do jąder **silniej związanych**! Jak policzyć dokładną ilość energii wydzielonej lub pochłoniętej w dowolnej reakcji jądrowej?

```callout
kind: definicja
title: Bilans energetyczny reakcji jądrowej Q
text: |
  Energię reakcji jądrowej $Q$ (zwaną też ciepłem reakcji jądrowej) obliczamy na dwa w pełni równoważne sposoby:
  1. **Z mas spoczynkowych substratów i produktów:**

  $$
  Q = \left(m_{\text{sub}} - m_{\text{prod}}\right) c^2
  $$

  2. **Z energii wiązania produktów i substratów** (uwaga na ODWROTNĄ kolejność odejmowania!):

  $$
  Q = E_{w,\text{prod}} - E_{w,\text{sub}}
  $$

  Znak wielkości $Q$ decyduje o typie energetycznym reakcji:
  - **$Q > 0$ – reakcja egzoenergetyczna:** masa produktów jest mniejsza od masy substratów ($m_{\text{prod}} < m_{\text{sub}}$), a produkty są silniej związane niż substraty ($E_{w,\text{prod}} > E_{w,\text{sub}}$). Nadwyżka energii $Q$ uwalnia się jako energia kinetyczna produktów (lub fotonów $\gamma$).
  - **$Q < 0$ – reakcja endoenergetyczna:** masa produktów jest większa od masy substratów ($m_{\text{prod}} > m_{\text{sub}}$). Reakcja nie może zajść samorzutnie – aby doszła do skutku, zderzające się cząstki muszą wnieść z zewnątrz co najmniej energię kinetyczną równą $|Q|$ (w układzie środka masy).
```

Skąd bierze się odwrotna kolejność w drugim wzorze ($E_{w,\text{prod}} - E_{w,\text{sub}}$)? Ponieważ w reakcji liczba protonów i neutronów się nie zmienia, całkowita masa swobodnych nukleonów $M_{\text{nukl}}$ jest taka sama dla substratów i dla produktów. Z definicji $m_{\text{sub}} = M_{\text{nukl}} - \frac{E_{w,\text{sub}}}{c^2}$ oraz $m_{\text{prod}} = M_{\text{nukl}} - \frac{E_{w,\text{prod}}}{c^2}$. Po odjęciu stronami człon $M_{\text{nukl}}$ skraca się i dostajemy dokładnie $(m_{\text{sub}} - m_{\text{prod}})c^2 = E_{w,\text{prod}} - E_{w,\text{sub}}$!

## Przykłady rozwiązane krok po kroku

Zanim przejdziesz do obliczeń w megaelektronowoltach i dżulach, sprawdź dwie proste reguły rachunkowe, z których skorzystamy w każdym z poniższych przykładów.

```recap
title: Przeliczanie MeV na dżule oraz rozwiązywanie prostych równań z niewiadomą
prompt: 'Wybierz kartę, jeśli chcesz szybko odświeżyć przeliczanie jednostek energii lub przekształcanie równań bilansu przed zadaniami rachunkowymi.'
tabs:
  - label: Przeliczanie jednostek u, MeV i J
    text: 'Masę z jednostek $\text{u}$ na energię w $\text{MeV}$ zamieniamy przez mnożenie razy $931{,}5\ \text{MeV/u}$. Następnie megaelektronowolty zamieniamy na dżule, mnożąc przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$ (bo $1\ \text{MeV} = 10^6 \cdot 1{,}602 \cdot 10^{-19}\ \text{J}$).'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o elektronowolcie i pracy w polu
  - label: Równania liniowe w bilansie reakcji
    text: 'W bilansie indeksów $A$ i $Z$ zawsze rozwiązujemy proste równania pierwszego stopnia (np. $9 + 4 = 12 + A$ lub $7 + 1 = 2A$). Pamiętaj o mnożeniu indeksu przez współczynnik stechiometryczny stojący przed symbolem cząstki!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach liniowych
```

W poniższych przykładach przyjmujemy tablicowe wartości stałych: $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$, $m_p = 1{,}00728\ \text{u}$, $m_n = 1{,}00866\ \text{u}$, $m({}^1_1\text{H}) = 1{,}00783\ \text{u}$.

### Przykład 1: Energia spoczynkowa, deficyt masy i energia wiązania jądra helu-4

Obliczmy pełną charakterystykę energetyczną jądra helu ${}^4_2\text{He}$, znając masę samego jądra $m_{\text{He}} = 4{,}00151\ \text{u}$.

```derivation
prediction:
  question: 'Dane dotyczą masy samego jądra helu. Z sumą jakich mas ją porównasz?'
  choices:
    - label: 'Dwóch atomów wodoru i dwóch neutronów'
      correct: false
      feedback: 'Wprowadzasz dwa dodatkowe elektrony tylko po jednej stronie. Atomy wodoru stosuje się przy porównaniu z masą neutralnego atomu helu, z uwzględnieniem dokładności obliczeń.'
    - label: 'Dwóch protonów i dwóch neutronów'
      correct: true
      feedback: 'Po obu stronach są te same składniki. Dodatni deficyt masy $\Delta m=2m_p+2m_n-m_{\text{jądra}}$ pomnożony przez $c^2$ daje energię wiązania.'
title: 'Przykład 1: Deficyt masy i energia wiązania jądra helu-4'
intro: 'Dla jądra ${}^4_2\text{He}$ o masie $m_{\text{He}} = 4{,}00151\ \text{u}$ oblicz: a) energię spoczynkową jądra w $\text{MeV}$, b) deficyt masy $\Delta m$ w jednostkach $\text{u}$, energię wiązania $E_w$ w $\text{MeV}$ i w dżulach oraz energię wiązania na jeden nukleon $\frac{E_w}{A}$.'
parts:
  - label: 'a) Energia spoczynkowa jądra helu-4'
    task: '\begin{gathered}m_{\text{He}} = 4{,}00151\ \text{u}, \\ 1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV} \implies E_0 =\;?\end{gathered}'
    idea: 'Korzystamy bezpośrednio ze wzoru Einsteina $E_0 = m_{\text{He}} c^2$ i przelicznika $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$.'
    steps:
      - label: 'Wzór na energię spoczynkową jądra'
        eq: 'E_0 = m_{\text{He}} c^2'
        op: 'Podstawiamy masę jądra $m_{\text{He}} = 4{,}00151\ \text{u}$ oraz przelicznik $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$'
        why: 'Zamiast zamieniać $\text{u}$ na kilogramy, mnożyć przez $c^2$ i z powrotem dzielić przez $e$, używamy dokładnego równoważnika $931{,}5\ \text{MeV/u}$. Jednostki $\text{u}$ skracają się i otrzymujemy wynik bezpośrednio w $\text{MeV}$.'
      - eq: 'E_0 = 4{,}00151\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}}'
        op: 'Wykonujemy mnożenie ($4{,}00151 \cdot 931{,}5 = 3727{,}406565$) i zaokrąglamy wynik do czterech cyfr znaczących (tyle ma przelicznik $931{,}5$)'
        why: 'Wynik $3727\ \text{MeV}$ możemy również wyrazić w gigaelektronowoltach ($1\ \text{GeV} = 1000\ \text{MeV}$) jako $3{,}727\ \text{GeV}$.'
    final: 'E_0 \approx 3727\ \text{MeV} \approx 3{,}727\ \text{GeV}'
  - label: 'b) Deficyt masy, energia wiązania i energia na nukleon'
    task: '\begin{gathered}{}^4_2\text{He}:\; Z = 2,\; A = 4,\; N = 2, \\ m_p = 1{,}00728\ \text{u},\; m_n = 1{,}00866\ \text{u}, \\ m_{\text{He}} = 4{,}00151\ \text{u} \implies \Delta m,\; E_w,\; \frac{E_w}{A} =\;?\end{gathered}'
    idea: 'Ponieważ w danych mamy masę nagiego jądra $m_{\text{He}}$ (bez elektronów), używamy masy nagiego protonu $m_p$ i masy neutronu $m_n$. Wyznaczamy $\Delta m = 2m_p + 2m_n - m_{\text{He}}$, następnie $E_w = \Delta m \cdot c^2$ w $\text{MeV}$ i $\text{J}$, a na koniec dzielimy przez $A = 4$.'
    steps:
      - label: 'Definicja deficytu masy dla jądra'
        eq: '\Delta m = Z m_p + (A - Z) m_n - m_{\text{He}}'
        op: 'Podstawiamy $Z = 2$, $A - Z = 4 - 2 = 2$ oraz dokładne masy $m_p$, $m_n$ i $m_{\text{He}}$'
        why: 'Jądro helu-4 tworzą dokładnie $2$ protony i $2$ neutrony. Wszystkie składniki wyrażone są w tej samej jednostce $\text{u}$.'
      - eq: '\begin{gathered}\Delta m = 2 \cdot 1{,}00728\ \text{u} + 2 \cdot 1{,}00866\ \text{u} \\ - 4{,}00151\ \text{u}\end{gathered}'
        op: 'Obliczamy osobno sumę mas protonów ($2{,}01456\ \text{u}$) i neutronów ($2{,}01732\ \text{u}$), a potem ich łączną sumę ($4{,}03188\ \text{u}$)'
        why: 'Rozpisanie iloczynów krok po kroku eliminuje ryzyko pomyłki na czwartym lub piątym miejscu po przecinku.'
      - eq: '\begin{gathered}\Delta m = 4{,}03188\ \text{u} - 4{,}00151\ \text{u} \\ = 0{,}03037\ \text{u}\end{gathered}'
        op: 'Mnożymy deficyt masy $\Delta m = 0{,}03037\ \text{u}$ przez równoważnik $931{,}5\ \text{MeV/u}$, aby obliczyć energię wiązania $E_w$'
        why: 'Z definicji energia wiązania wynosi $E_w = \Delta m \cdot c^2$. Jednostki $\text{u}$ skracają się.'
      - eq: '\begin{gathered}E_w = 0{,}03037\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}} \\ \approx 28{,}290\ \text{MeV}\end{gathered}'
        op: 'Przeliczamy energię wiązania z $\text{MeV}$ na dżule, mnożąc niezaokrągloną wartość pośrednią $28{,}290\ \text{MeV}$ przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$'
        why: 'Ponieważ $1\ \text{MeV} = 10^6\ \text{eV} = 10^6 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} = 1{,}602 \cdot 10^{-13}\ \text{J}$, mnożenie daje wynik bezpośrednio w jednostce SI bez błędu podwójnego zaokrąglenia.'
      - eq: '\begin{gathered}E_w = 28{,}290 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \\ \approx 4{,}53 \cdot 10^{-12}\ \text{J}\end{gathered}'
        op: 'Dzielimy energię wiązania $E_w \approx 28{,}290\ \text{MeV}$ przez liczbę nukleonów $A = 4$'
        why: 'Otrzymujemy średnią energię potrzebną do oderwania jednego nukleonu od jądra helu-4.'
      - eq: '\frac{E_w}{A} = \frac{28{,}290\ \text{MeV}}{4}'
        op: 'Wykonujemy dzielenie ($28{,}290 : 4 \approx 7{,}072$) i zestawiamy wszystkie obliczone wielkości w odpowiedzi końcowej'
        why: 'Wszystkie wyniki są spójne wymiarowo i zaokrąglone zgodnie z dokładnością danych.'
    final: '\begin{gathered}\Delta m = 0{,}03037\ \text{u}, \\ E_w \approx 28{,}29\ \text{MeV} \approx 4{,}53 \cdot 10^{-12}\ \text{J}, \\ \frac{E_w}{A} \approx 7{,}07\ \text{MeV/nukleon}\end{gathered}'
result: 'Zauważ, że deficyt masy $0{,}03037\ \text{u}$ stanowi aż $0{,}75\%$ łącznej masy swobodnych nukleonów, a energia wiązania $7{,}07\ \text{MeV/nukleon}$ czyni cząstkę $\alpha$ nadzwyczaj trwałym „klockiem” fizyki jądrowej (dla porównania: wiązania chemiczne w cząsteczkach mają energie rzędu kilku elektronowoltów – milion razy mniejsze!). Sprawdź też, że użycie mas atomowych ($2 \cdot 1{,}00783\ \text{u} + 2 \cdot 1{,}00866\ \text{u} - 4{,}00260\ \text{u} = 0{,}03038\ \text{u}$) daje praktycznie ten sam wynik.'
```

### Przykład 2: Uzupełnianie równań słynnych historycznych reakcji jądrowych

W 1919 roku Ernest Rutherford zaobserwował pierwszą w historii sztuczną przemianę jednego pierwiastka w inny, a w 1932 roku James Chadwick odkrył neutron, bombardując beryl cząstkami $\alpha$. Zbilansujmy oba równania.

```derivation
title: 'Przykład 2: Bilansowanie dwóch przełomowych reakcji jądrowych'
intro: 'Uzupełnij brakujące jądro lub cząstkę ${}^A_Z\text{X}$ w równaniach: a) odkrycia neutronu przez Chadwicka oraz b) pierwszej sztucznej reakcji jądrowej Rutherforda.'
parts:
  - label: 'a) Odkrycie neutronu (Chadwick, 1932)'
    task: '{}^9_4\text{Be} + {}^4_2\text{He} \to {}^{12}_{\ 6}\text{C} + {}^A_Z\text{X}'
    idea: 'Zapisujemy osobno równanie zachowania liczby masowej $A$ (górne indeksy) i równanie zachowania liczby atomowej $Z$ (dolne indeksy), a potem identyfikujemy cząstkę po parze $(A, Z)$.'
    steps:
      - label: 'Bilans liczby nukleonów (indeksy górne) oraz ładunku (indeksy dolne)'
        eq: '\begin{gathered}9 + 4 = 12 + A \\ 4 + 2 = 6 + Z\end{gathered}'
        op: 'Obliczamy sumy po lewych stronach obu równań ($9 + 4 = 13$ oraz $4 + 2 = 6$)'
        why: 'Suma górnych indeksów substratów musi być równa sumie górnych indeksów produktów, i analogicznie dla dolnych indeksów.'
      - eq: '\begin{gathered}13 = 12 + A \\ 6 = 6 + Z\end{gathered}'
        op: 'Odejmujemy $12$ w pierwszym równaniu i $6$ w drugim równaniu, wyznaczając $A$ i $Z$'
        why: 'Izolujemy obie szukane liczby całkowite.'
      - eq: 'A = 1, \quad Z = 0'
        op: 'Identyfikujemy cząstkę o liczbie masowej $1$ i ładunku $0$ jako neutron ${}^1_0\text{n}$ i wpisujemy ją do pełnego równania'
        why: 'Jedynym nukleonem pozbawionym ładunku elektrycznego ($Z = 0$) jest neutron.'
    final: '{}^9_4\text{Be} + {}^4_2\text{He} \to {}^{12}_{\ 6}\text{C} + {}^1_0\text{n}'
  - label: 'b) Pierwsza sztuczna reakcja jądrowa (Rutherford, 1919)'
    task: '{}^{14}_{\ 7}\text{N} + {}^4_2\text{He} \to {}^A_Z\text{X} + {}^1_1\text{p}'
    idea: 'Analogicznie bilansujemy najpierw górne indeksy ($A$), potem dolne indeksy ($Z$), a pierwiastek rozpoznajemy z układu okresowego wyłącznie po liczbie atomowej $Z$.'
    steps:
      - label: 'Bilans liczby nukleonów oraz ładunku'
        eq: '\begin{gathered}14 + 4 = A + 1 \\ 7 + 2 = Z + 1\end{gathered}'
        op: 'Dodajemy liczby po lewych stronach ($18$ oraz $9$) i odejmujemy $1$ od obu stron każdego równania'
        why: 'Proton ${}^1_1\text{p}$ unosi $1$ jednostkę liczby masowej i $1$ jednostkę ładunku.'
      - eq: 'A = 17, \quad Z = 8'
        op: 'Odczytujemy pierwiastek o liczbie atomowej $Z = 8$ (tlen, $\text{O}$) i zapisujemy pełne równanie reakcji'
        why: 'O nazwie pierwiastka decyduje zawsze liczba protonów $Z$ – tlen ma numer $8$ w układzie okresowym, a tutaj powstał jego rzadki, stabilny izotop tlen-17.'
    final: '{}^{14}_{\ 7}\text{N} + {}^4_2\text{He} \to {}^{17}_{\ 8}\text{O} + {}^1_1\text{p}'
result: 'W reakcji a) nieznaną cząstką jest neutron ${}^1_0\text{n}$, a w reakcji b) jądro izotopu tlenu ${}^{17}_{\ 8}\text{O}$. Sprawdzenie na koniec zawsze trwa dwie sekundy: w a) $9+4 = 12+1$ i $4+2 = 6+0$; w b) $14+4 = 17+1$ i $7+2 = 8+1$.'
```

### Przykład 3: Bilans energetyczny syntezy deuteru z trytem

Reakcja syntezy deuteru z trytem (${}^2_1\text{H} + {}^3_1\text{H} \to {}^4_2\text{He} + {}^1_0\text{n}$) to główna reakcja planowana w przyszłych ziemskich reaktorach termojądrowych (takich jak międzynarodowy projekt ITER). Obliczmy z pięciocyfrowych mas atomowych dokładną energię wydzielaną w pojedynczym akcie takiej syntezy.

```derivation
title: 'Przykład 3: Energia wydzielana w reakcji syntezy deuteru z trytem'
intro: 'Dane są masy atomowe substratów i produktów: $M({}^2_1\text{H}) = 2{,}01410\ \text{u}$, $M({}^3_1\text{H}) = 3{,}01605\ \text{u}$, $M({}^4_2\text{He}) = 4{,}00260\ \text{u}$ oraz masa neutronu $m_n = 1{,}00866\ \text{u}$. Oblicz bilans energetyczny $Q$ tej reakcji w $\text{MeV}$ i w dżulach oraz określ, czy reakcja jest egzoenergetyczna, czy endoenergetyczna.'
task: '\begin{gathered}{}^2_1\text{H} + {}^3_1\text{H} \to {}^4_2\text{He} + {}^1_0\text{n}, \\ Q =\;?\end{gathered}'
idea: 'Sprawdzamy najpierw bilans elektronów: po lewej stronie mamy $1 + 1 = 2$ elektrony, a po prawej $2 + 0 = 2$ elektrony, więc masy elektronów skracają się idealnie i wolno używać mas atomowych bezpośrednio! Obliczamy różnicę mas $\Delta m = m_{\text{sub}} - m_{\text{prod}}$, a następnie mnożymy przez $931{,}5\ \text{MeV/u}$.'
steps:
  - label: 'Łączna masa substratów przed reakcją'
    eq: '\begin{gathered}m_{\text{sub}} = M({}^2_1\text{H}) + M({}^3_1\text{H}) \\ = 2{,}01410\ \text{u} + 3{,}01605\ \text{u} = 5{,}03015\ \text{u}\end{gathered}'
    op: 'Obliczamy w identyczny sposób łączną masę produktów po reakcji'
    why: 'Potrzebujemy obu sum z pełną pięciocyfrową precyzją przed ich odjęciem.'
  - eq: '\begin{gathered}m_{\text{prod}} = M({}^4_2\text{He}) + m_n \\ = 4{,}00260\ \text{u} + 1{,}00866\ \text{u} = 5{,}01126\ \text{u}\end{gathered}'
    op: 'Obliczamy ubytek masy w reakcji: $\Delta m = m_{\text{sub}} - m_{\text{prod}}$'
    why: 'Znak dodatni różnicy $m_{\text{sub}} - m_{\text{prod}}$ oznacza ubytek masy zamieniony na energię kinetyczną produktów.'
  - eq: '\begin{gathered}\Delta m = 5{,}03015\ \text{u} - 5{,}01126\ \text{u} \\ = 0{,}01889\ \text{u}\end{gathered}'
    op: 'Mnożymy ubytek masy $\Delta m$ przez przelicznik $931{,}5\ \text{MeV/u}$, aby otrzymać energię $Q$'
    why: 'Ze wzoru $Q = (m_{\text{sub}} - m_{\text{prod}})c^2 = \Delta m \cdot c^2$ jednostka $\text{u}$ skraca się i dostajemy energię w megaelektronowoltach.'
  - eq: '\begin{gathered}Q = 0{,}01889\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}} \\ \approx 17{,}596\ \text{MeV}\end{gathered}'
    op: 'Przeliczamy niezaokrągloną energię $Q \approx 17{,}596\ \text{MeV}$ na dżule, mnożąc przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$'
    why: 'Zachowując jedną cyfrę zapasu przed końcowym zaokrągleniem, unikamy błędu podwójnego zaokrąglenia i uzyskujemy wartość energii w jednostce SI.'
  - eq: 'Q = 17{,}596 \cdot 1{,}602 \cdot 10^{-13}\ \text{J}'
    op: 'Wykonujemy mnożenie ($17{,}596 \cdot 1{,}602 \approx 28{,}19$), zapisujemy wynik w notacji naukowej i oceniamy znak $Q > 0$'
    why: 'Ponieważ $Q > 0$ (masa produktów jest mniejsza od masy substratów), reakcja jest silnie egzoenergetyczna.'
final: 'Q \approx +17{,}60\ \text{MeV} \approx +2{,}82 \cdot 10^{-12}\ \text{J}'
result: 'Reakcja syntezy deuteru z trytem jest silnie **egzoenergetyczna** i w każdym pojedynczym akcie uwalnia $17{,}6\ \text{MeV}$ energii (w scenie powyżej masy zaokrąglono do czterech miejsc po przecinku, co dało $0{,}0188\ \text{u}$, czyli $17{,}5\ \text{MeV}$ – stąd w zadaniach obliczeniowych zawsze korzystamy z pełnej dokładności danych!). Z zasady zachowania pędu aż $80\%$ tej energii (ok. $14{,}1\ \text{MeV}$) zabiera lżejszy neutron, a $20\%$ (ok. $3{,}5\ \text{MeV}$) – cięższe jądro helu.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce – pilnuj odróżniania mas atomowych od mas jądrowych i zachowuj wszystkie cyfry tablicowe aż do ostatniego kroku!

```reveal
title: 'Zadanie 1: Bilansowanie dwóch reakcji jądrowych'
prompt: 'Uzupełnij brakujące jądro lub cząstkę ${}^A_Z\text{X}$ w dwóch reakcjach: a) rozszczepienie litu-7 przez szybki proton na dwa identyczne jądra: ${}^7_3\text{Li} + {}^1_1\text{p} \to 2\,{}^A_Z\text{X}$, b) powstawanie promieniotwórczego węgla-14 w górnych warstwach atmosfery pod wpływem neutronów z promieniowania kosmicznego: ${}^{14}_{\ 7}\text{N} + {}^1_0\text{n} \to {}^{14}_{\ 6}\text{C} + {}^A_Z\text{X}$.'
hint: 'W podpunkcie a) pamiętaj o współczynniku $2$ przed symbolem ${}^A_Z\text{X}$ – suma nukleonów po prawej stronie to $2A$, a ładunku $2Z$!'
parts:
  - label: 'a) Bombardowanie litu-7 protonem'
    task: '{}^7_3\text{Li} + {}^1_1\text{p} \to 2\,{}^A_Z\text{X}'
    idea: 'Bilansujemy liczbę nukleonów ($7 + 1 = 2A$) oraz ładunek elektryczny ($3 + 1 = 2Z$).'
    steps:
      - eq: '\begin{gathered}7 + 1 = 2A \\ 3 + 1 = 2Z\end{gathered}'
        op: 'Dodajemy liczby po lewych stronach i dzielimy oba równania przez $2$'
        why: 'Współczynnik $2$ oznacza, że powstają dwa identyczne jądra, więc łączna liczba nukleonów po prawej wynosi $2A$, a protonów $2Z$.'
      - eq: 'A = \frac{8}{2} = 4, \quad Z = \frac{4}{2} = 2'
        op: 'Rozpoznajemy pierwiastek o liczbie atomowej $Z = 2$ (hel) i zapisujemy pełne równanie'
        why: 'Jądro o $A = 4$ i $Z = 2$ to jądro helu-4 (cząstka $\alpha$).'
    final: '{}^7_3\text{Li} + {}^1_1\text{p} \to 2\,{}^4_2\text{He}'
  - label: 'b) Powstawanie węgla-14 w atmosferze'
    task: '{}^{14}_{\ 7}\text{N} + {}^1_0\text{n} \to {}^{14}_{\ 6}\text{C} + {}^A_Z\text{X}'
    idea: 'Zapisujemy zachowanie górnych indeksów ($A$) oraz dolnych indeksów ($Z$).'
    steps:
      - eq: '\begin{gathered}14 + 1 = 14 + A \\ 7 + 0 = 6 + Z\end{gathered}'
        op: 'Odejmujemy $14$ w pierwszym równaniu i $6$ w drugim równaniu'
        why: 'Izolujemy nieznane liczby $A$ i $Z$.'
      - eq: 'A = 1, \quad Z = 1'
        op: 'Identyfikujemy cząstkę o $A = 1$ i $Z = 1$ jako proton ${}^1_1\text{p}$ (lub jądro wodoru ${}^1_1\text{H}$)'
        why: 'Pojedynczy nukleon o ładunku $+e$ to proton.'
    final: '{}^{14}_{\ 7}\text{N} + {}^1_0\text{n} \to {}^{14}_{\ 6}\text{C} + {}^1_1\text{p}'
result: 'W podpunkcie a) powstają dwie cząstki $\alpha$ ($2\,{}^4_2\text{He}$ – była to w 1932 roku pierwsza reakcja jądrowa wywołana przez cząstki rozpędzone w akceleratorze Cockcrofta i Waltona!), a w podpunkcie b) emitowany jest proton ${}^1_1\text{p}$ (dokładnie ta reakcja stale odnawia zapas ${}^{14}\text{C}$ w atmosferze, co umożliwia datowanie radiowęglowe!).'
```

```reveal
title: 'Zadanie 2: Energia wiązania węgla-12 z mas atomowych'
prompt: 'Z definicji jednostki masy atomowej masa obojętnego atomu węgla ${}^{12}_{\ 6}\text{C}$ wynosi dokładnie $M_{\text{at}}({}^{12}_{\ 6}\text{C}) = 12{,}00000\ \text{u}$. Korzystając z masy atomu wodoru $m({}^1_1\text{H}) = 1{,}00783\ \text{u}$, masy neutronu $m_n = 1{,}00866\ \text{u}$ oraz przelicznika $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$, oblicz deficyt masy $\Delta m$, całkowitą energię wiązania $E_w$ oraz energię wiązania przypadającą na jeden nukleon $\frac{E_w}{A}$ dla jądra ${}^{12}_{\ 6}\text{C}$.'
hint: 'Masz podaną masę ATOMU węgla-12 (z sześcioma elektronami), więc w pierwszym składniku użyj sześciu mas atomu wodoru $m({}^1_1\text{H})$, a nie samego protonu $m_p$!'
idea: 'Dla ${}^{12}_{\ 6}\text{C}$ mamy $Z = 6$ i $N = 12 - 6 = 6$. Korzystamy ze wzoru na deficyt masy dla mas atomowych $\Delta m = Z m({}^1_1\text{H}) + N m_n - M_{\text{at}}$, gdzie masy $6$ elektronów skracają się automatycznie.'
steps:
  - eq: '\Delta m = 6\,m({}^1_1\text{H}) + 6\,m_n - M_{\text{at}}({}^{12}_{\ 6}\text{C})'
    op: 'Podstawiamy dane liczbowe z pełną dokładnością: $m({}^1_1\text{H}) = 1{,}00783\ \text{u}$, $m_n = 1{,}00866\ \text{u}$, $M_{\text{at}} = 12{,}00000\ \text{u}$'
    why: 'Wszystkie masy są wyrażone w jednostkach $\text{u}$, a liczba elektronów w $6\,m({}^1_1\text{H})$ i w $M_{\text{at}}({}^{12}_{\ 6}\text{C})$ wynosi po $6$.'
  - eq: '\begin{gathered}\Delta m = 6 \cdot 1{,}00783\ \text{u} + 6 \cdot 1{,}00866\ \text{u} \\ - 12{,}00000\ \text{u}\end{gathered}'
    op: 'Obliczamy oba iloczyny ($6{,}04698\ \text{u}$ oraz $6{,}05196\ \text{u}$), sumujemy je ($12{,}09894\ \text{u}$) i odejmujemy $12{,}00000\ \text{u}$'
    why: 'Dokładna suma mas osobnych składników atomu węgla-12 przewyższa $12{,}00000\ \text{u}$ o niemal $0{,}1\ \text{u}$.'
  - eq: '\begin{gathered}\Delta m = 12{,}09894\ \text{u} - 12{,}00000\ \text{u} \\ = 0{,}09894\ \text{u}\end{gathered}'
    op: 'Obliczamy energię wiązania $E_w = \Delta m \cdot c^2$, mnożąc $0{,}09894\ \text{u}$ przez $931{,}5\ \text{MeV/u}$'
    why: 'Jednostki $\text{u}$ skracają się, dając całkowitą energię wiązania jądra węgla-12 w $\text{MeV}$.'
  - eq: '\begin{gathered}E_w = 0{,}09894\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}} \\ \approx 92{,}163\ \text{MeV}\end{gathered}'
    op: 'Dzielimy niezaokrągloną energię wiązania $E_w \approx 92{,}163\ \text{MeV}$ przez liczbę nukleonów $A = 12$'
    why: 'Wyznaczamy średnią energię wiązania na jeden nukleon bez błędu podwójnego zaokrąglenia, aby porównać trwałość węgla-12 z helem-4.'
  - eq: '\frac{E_w}{A} = \frac{92{,}163\ \text{MeV}}{12}'
    op: 'Wykonujemy dzielenie ($92{,}163 : 12 \approx 7{,}680$) i zestawiamy wszystkie trzy wyniki końcowe'
    why: 'Zauważ, że $\frac{E_w}{A} \approx 7{,}68\ \text{MeV}$ jest wyższe niż dla helu-4 ($7{,}07\ \text{MeV}$), a więc z połączenia trzech jąder helu-4 w jedno jądro węgla-12 w gwiazdach wydziela się energia!'
final: '\begin{gathered}\Delta m = 0{,}09894\ \text{u}, \quad E_w \approx 92{,}16\ \text{MeV}, \\ \frac{E_w}{A} \approx 7{,}68\ \text{MeV/nukleon}\end{gathered}'
result: 'Jądro węgla-12 ma energię wiązania $92{,}16\ \text{MeV}$, czyli $7{,}68\ \text{MeV}$ na jeden nukleon. Gdyby przez pomyłkę wstawić masę samego protonu $m_p$ zamiast $m({}^1_1\text{H})$ przy atomowej masie $12{,}00000\ \text{u}$, wynik wyszedłby zaniżony o ponad $3\ \text{MeV}$!'
```

```reveal
title: 'Zadanie 3: Czy pierwsza reakcja Rutherforda wydziela, czy pochłania energię?'
prompt: 'Oblicz bilans energetyczny $Q$ reakcji ${}^{14}_{\ 7}\text{N} + {}^4_2\text{He} \to {}^{17}_{\ 8}\text{O} + {}^1_1\text{H}$ na podstawie mas atomowych: $M({}^{14}_{\ 7}\text{N}) = 14{,}00307\ \text{u}$, $M({}^4_2\text{He}) = 4{,}00260\ \text{u}$, $M({}^{17}_{\ 8}\text{O}) = 16{,}99913\ \text{u}$, $M({}^1_1\text{H}) = 1{,}00783\ \text{u}$ (przyjmij $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$). Zinterpretuj fizycznie znak otrzymanego wyniku.'
hint: 'Policz sumę mas substratów $m_{\text{sub}}$ oraz sumę mas produktów $m_{\text{prod}}$ z zachowaniem wszystkich pięciu miejsc po przecinku, a potem oblicz $Q = (m_{\text{sub}} - m_{\text{prod}})c^2$. Zwróć uwagę na znak!'
idea: 'Po obu stronach równania mamy $7 + 2 = 9$ i $8 + 1 = 9$ elektronów, więc masy elektronów skracają się w różnicy $m_{\text{sub}} - m_{\text{prod}}$. Ujemny wynik $Q < 0$ będzie oznaczał reakcję endoenergetyczną.'
steps:
  - eq: '\begin{gathered}m_{\text{sub}} = 14{,}00307\ \text{u} + 4{,}00260\ \text{u} \\ = 18{,}00567\ \text{u}\end{gathered}'
    op: 'Obliczamy łączną masę produktów po prawej stronie równania'
    why: 'Zestawiamy obie sumy z dokładnością do $10^{-5}\ \text{u}$, bo ich różnica jest rzędu tysięcznych części $\text{u}$.'
  - eq: '\begin{gathered}m_{\text{prod}} = 16{,}99913\ \text{u} + 1{,}00783\ \text{u} \\ = 18{,}00696\ \text{u}\end{gathered}'
    op: 'Odejmujemy masę produktów od masy substratów: $\Delta m = m_{\text{sub}} - m_{\text{prod}}$'
    why: 'Ponieważ $m_{\text{prod}} > m_{\text{sub}}$, różnica będzie ujemna – masa spoczynkowa układu w trakcie reakcji wzrosła.'
  - eq: '\begin{gathered}\Delta m = 18{,}00567\ \text{u} - 18{,}00696\ \text{u} \\ = -0{,}00129\ \text{u}\end{gathered}'
    op: 'Mnożymy $\Delta m = -0{,}00129\ \text{u}$ przez $931{,}5\ \text{MeV/u}$'
    why: 'Wyznaczamy bilans energetyczny $Q$ w megaelektronowoltach.'
  - eq: 'Q = -0{,}00129\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}}'
    op: 'Wykonujemy mnożenie ($-0{,}00129 \cdot 931{,}5 \approx -1{,}202$), zaokrąglamy do trzech cyfr znaczących (tyle ma $\Delta m = -0{,}00129\ \text{u}$) i interpretujemy znak minus'
    why: 'Ujemne $Q$ oznacza, że część energii kinetycznej cząstki $\alpha$ została zamieniona w dodatkową masę spoczynkową produktów.'
final: 'Q \approx -1{,}20\ \text{MeV} < 0'
result: 'Reakcja Rutherforda jest **endoenergetyczna** ($Q \approx -1{,}20\ \text{MeV}$). Oznacza to, że nie zajdzie przy powolnych zderzeniach – cząstki $\alpha$ z naturalnych źródeł promieniotwórczych (które mają energię kinetyczną ok. $5\text{–}7\ \text{MeV}$) musiały wnieść brakujące $1{,}20\ \text{MeV}$ (a dokładniej jeszcze trochę więcej ze względu na zachowanie pędu oraz pokonanie bariery elektrostatycznej jądra azotu).'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz skład jądra, deficyt masy i bilans reakcji
questions:
  - question: 'Ile protonów, ile neutronów i ile nukleonów zawiera jądro izotopu uranu ${}^{238}_{\ 92}\text{U}$?'
    options:
      - text: '$92$ protony, $238$ neutronów i $330$ nukleonów.'
        feedback: 'Liczba masowa $A = 238$ oznacza łączną liczbę wszystkich nukleonów, a nie samych neutronów.'
      - text: '$146$ protonów, $92$ neutrony i $238$ nukleonów.'
        feedback: 'Liczba protonów to dolny indeks $Z = 92$, a nie różnica $A - Z$.'
      - text: '$92$ protony, $146$ neutronów i $238$ nukleonów.'
        correct: true
      - text: '$92$ protony, $146$ neutronów i $146$ nukleonów.'
        feedback: 'Nukleonami nazywamy łącznie protony i neutrony, więc ich liczba wynosi $A = 92 + 146 = 238$.'
    explanation: 'Dolny indeks $Z = 92$ określa liczbę protonów, górny indeks $A = 238$ to liczba wszystkich nukleonów, a liczba neutronów wynosi $N = A - Z = 238 - 92 = 146$.'
  - question: 'Co fizycznie oznacza fakt, że każde stabilne jądro (cięższe od protu ${}^1_1\text{H}$) ma dodatni deficyt masy $\Delta m > 0$?'
    options:
      - text: 'Masa związanego jądra jest większa od sumy mas tworzących je swobodnych nukleonów, bo oddziaływanie silne dodaje masę.'
        feedback: 'Jest dokładnie odwrotnie: wiązanie układu przez siły przyciągania obniża jego energię, a więc zmniejsza masę spoczynkową jądra.'
      - text: 'Masa związanego jądra jest mniejsza od sumy mas jego swobodnych nukleonów, a różnica $\Delta m \cdot c^2$ równa się energii potrzebnej do rozbicia jądra na swobodne nukleony.'
        correct: true
      - text: 'W trakcie powstawania jądra część protonów znika, zamieniając się w czystą energię.'
        feedback: 'Żaden nukleon nie znika – liczba nukleonów $A$ pozostaje ściśle zachowana; maleje jedynie energia i masa spoczynkowa związanego układu.'
      - text: 'Deficyt masy jest błędem pomiarowym wynikającym z tego, że w jądrze nie da się zważyć elektronów.'
        feedback: 'Deficyt masy jest rzeczywistym efektem relatywistycznym rzędu kilku dziesiątych procenta masy jądra, zmierzonym z ogromną precyzją w spektrometrach mas.'
    explanation: 'Deficyt masy $\Delta m = Z m_p + (A - Z)m_n - m_{\text{jądra}} > 0$ pokazuje, że związane jądro jest lżejsze niż suma jego rozdzielonych składników. Aby rozbić je z powrotem na swobodne nukleony, trzeba dostarczyć energię wiązania $E_w = \Delta m \cdot c^2$.'
  - question: 'W tablicach masz podaną masę obojętnego atomu tlenu $M_{\text{at}}({}^{16}_{\ 8}\text{O})$ oraz masy $m_p$, $m_n$, $m_e$ i masę atomu wodoru $m({}^1_1\text{H})$. Który wzór poprawnie oblicza deficyt masy jądra ${}^{16}_{\ 8}\text{O}$ bez błędu związanego z masą elektronów?'
    options:
      - text: '$\Delta m = 8 m_p + 8 m_n - M_{\text{at}}({}^{16}_{\ 8}\text{O})$'
        feedback: 'W $M_{\text{at}}({}^{16}_{\ 8}\text{O})$ kryje się dodatkowo masa $8$ elektronów, której nie uwzględniono w $8 m_p$ – wynik byłby zaniżony o $8 m_e$.'
      - text: '$\Delta m = 16 m({}^1_1\text{H}) - M_{\text{at}}({}^{16}_{\ 8}\text{O})$'
        feedback: 'W jądrze tlenu-16 jest $8$ protonów i $8$ neutronów, a nie $16$ protonów – neutron ma inną masę niż atom wodoru.'
      - text: '$\Delta m = 8 m_p + 8 m_n + 8 m_e + M_{\text{at}}({}^{16}_{\ 8}\text{O})$'
        feedback: 'Deficyt masy to różnica, a nie suma – dodanie masy atomu dałoby wartość bliską $32\ \text{u}$.'
      - text: '$\Delta m = 8 m({}^1_1\text{H}) + 8 m_n - M_{\text{at}}({}^{16}_{\ 8}\text{O})$'
        correct: true
    explanation: 'Każdy atom wodoru ${}^1_1\text{H}$ zawiera $1$ proton i $1$ elektron, więc w wyrażeniu $8 m({}^1_1\text{H})$ jest dokładnie $8$ elektronów – tyle samo, ile zawiera obojętny atom ${}^{16}_{\ 8}\text{O}$. Masy elektronów skracają się idealnie.'
  - question: 'Krzywa zależności energii wiązania na jeden nukleon $\frac{E_w}{A}$ od liczby masowej $A$ osiąga maksimum w pobliżu żelaza ${}^{56}_{26}\text{Fe}$ (ok. $8{,}8\ \text{MeV/nukleon}$). Który wniosek wynika bezpośrednio z kształtu tej krzywej?'
    options:
      - text: 'Energia wydziela się zarówno podczas syntezy bardzo lekkich jąder, jak i podczas rozszczepienia bardzo ciężkich jąder, bo oba procesy prowadzą do jąder o większej wartości $\frac{E_w}{A}$.'
        correct: true
      - text: 'Synteza jąder cięższych od żelaza uwalnia najwięcej energii, bo żelazo ma najmniejszą energię wiązania.'
        feedback: 'Żelazo-56 leży blisko maksimum energii wiązania na nukleon. Najwyższą wartość ma nikiel-62. Dla znacznie cięższych jąder krzywa ogólnie opada.'
      - text: 'Rozszczepienie jądra helu ${}^4_2\text{He}$ na dwa jądra deuteru ${}^2_1\text{H}$ jest silnie egzoenergetyczne.'
        feedback: 'Hel-4 ma znacznie większą energię wiązania na nukleon ($7{,}07\ \text{MeV}$) niż deuter ($1{,}11\ \text{MeV}$), więc rozbicie helu wymaga dostarczenia ogromnej energii.'
      - text: 'Wszystkie reakcje jądrowe we Wszechświecie są egzoenergetyczne, bo zawsze maleje liczba nukleonów.'
        feedback: 'Liczba nukleonów nigdy nie maleje, a wiele reakcji (np. synteza pierwiastków cięższych od żelaza) jest endoenergetycznych ($Q < 0$).'
    explanation: 'Im wyżej leży jądro na krzywej $\frac{E_w}{A}$, tym silniej jest związane i tym mniejszą ma masę w przeliczeniu na jeden nukleon. Przejście z lewego zbocza w górę (synteza lekkich jąder) oraz z prawego zbocza w górę (rozszczepienie ciężkich jąder) powoduje ubytek masy i wydzielenie energii.'
  - question: 'W pewnej reakcji jądrowej suma energii wiązania substratów wynosi $E_{w,\text{sub}} = 10{,}7\ \text{MeV}$, a suma energii wiązania produktów wynosi $E_{w,\text{prod}} = 28{,}3\ \text{MeV}$. Ile wynosi bilans energetyczny $Q$ tej reakcji?'
    options:
      - text: '$Q = -17{,}6\ \text{MeV}$ (reakcja endoenergetyczna – pochłania energię).'
        feedback: 'Uwaga na kolejność odejmowania! Produkty są silniej związane niż substraty, więc mają MNIEJSZĄ masę spoczynkową i nadwyżka energii uwalnia się na zewnątrz ($Q > 0$).'
      - text: '$Q = +39{,}0\ \text{MeV}$ (reakcja egzoenergetyczna – sumujemy energie wiązania).'
        feedback: 'W bilansie energetycznym obliczamy różnicę energii wiązania produktów i substratów, a nie ich sumę.'
      - text: '$Q = +17{,}6\ \text{MeV}$ (reakcja egzoenergetyczna – uwalnia energię).'
        correct: true
      - text: '$Q = 0\ \text{MeV}$, bo energia w reakcji jądrowej jest zawsze zachowana.'
        feedback: 'Energia całkowita jest zachowana, ale energia wiązania (i masa spoczynkowa) zamienia się w energię kinetyczną produktów równą $Q = +17{,}6\ \text{MeV}$.'
    explanation: 'Bilans energetyczny wynosi $Q = E_{w,\text{prod}} - E_{w,\text{sub}} = 28{,}3\ \text{MeV} - 10{,}7\ \text{MeV} = +17{,}6\ \text{MeV}$. Ponieważ produkty są silniej związane niż substraty, ich łączna masa jest mniejsza i reakcja uwalnia $17{,}6\ \text{MeV}$ energii.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – jądro atomowe, deficyt masy i energia wiązania
text: |
  - **Skład jądra ${}^A_Z\text{X}$ i oddziaływanie silne:** $Z$ to liczba protonów (decydująca o pierwiastku), $A$ to łączna liczba nukleonów, a $N = A - Z$ to liczba neutronów. Jądra o tym samym $Z$ i różnym $N$ to izotopy. Jądro utrzymuje razem przyciągające, krótkodystansowe oddziaływanie silne jądrowe, które przewyższa odpychanie Coulomba między protonami.
  - **Bilansowanie reakcji jądrowych:** w każdej reakcji jądrowej zachowane są suma liczb masowych ($\sum A_{\text{przed}} = \sum A_{\text{po}}$) oraz suma ładunków ($\sum Z_{\text{przed}} = \sum Z_{\text{po}}$). Nie jest natomiast zachowana suma mas spoczynkowych.
  - **Deficyt masy i energia wiązania:** $\Delta m = Z m_p + (A - Z)m_n - m_{\text{jądra}} > 0$, a $E_w = \Delta m \cdot c^2$ przy przeliczniku $1\ \text{u}\cdot c^2 \approx 931{,}5\ \text{MeV}$. Gdy korzystamy z tablicowych mas atomowych $M_{\text{at}}$, zastępujemy $m_p$ masą atomu wodoru $m({}^1_1\text{H})$, aby masy $Z$ elektronów skróciły się dokładnie.
  - **Krzywa $\frac{E_w}{A}$ i bilans reakcji $Q$:** najtrwalsze jądra leżą w pobliżu ${}^{56}_{26}\text{Fe}$ ($\approx 8{,}8\ \text{MeV/nukleon}$). Energię reakcji liczymy jako $Q = (m_{\text{sub}} - m_{\text{prod}})c^2 = E_{w,\text{prod}} - E_{w,\text{sub}}$. Gdy $Q > 0$, reakcja jest egzoenergetyczna (synteza lekkich lub rozszczepienie ciężkich jąder); gdy $Q < 0$, jest endoenergetyczna.
```
