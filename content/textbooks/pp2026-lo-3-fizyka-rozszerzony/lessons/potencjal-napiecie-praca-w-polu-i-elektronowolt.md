---
title: 'Energia potencjalna elektrostatyczna, potencjał, napięcie i elektronowolt'
requirements: ["VII.8", "VII.9"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz zachowawczy charakter pola elektrostatycznego i obliczysz energię potencjalną układu ładunków punktowych z uwzględnieniem znaków ładunków,
  - zdefiniujesz skalarny potencjał elektrostatyczny, zastosujesz algebraiczną zasadę superpozycji potencjałów i powiążesz powierzchnie ekwipotencjalne z liniami pola E,
  - obliczysz napięcie oraz pracę sił pola i siły zewnętrznej w polu centralnym i jednorodnym, korzystając ze związku U = E · d,
  - wyznaczysz prędkość i energię kinetyczną cząstek przyspieszanych lub hamowanych napięciem w dżulach i w elektronowoltach (eV).
keywords: [pole zachowawcze, energia potencjalna elektrostatyczna, potencjał elektrostatyczny, powierzchnie ekwipotencjalne, napięcie elektryczne, praca w polu elektrycznym, elektronowolt, przyspieszanie cząstek]
---

## Jak mapa wysokości ułatwia zrozumienie pola elektrycznego?

Wyobraź sobie wycieczkę górską. Możesz opisywać zbocze w każdym punkcie wektorem stromizny – wskazującym, w którą stronę i jak mocno ciągnie w dół siła grawitacji. Taki opis wektorowy wymaga jednak rysowania mnóstwa strzałek w przestrzeni trójwymiarowej! Znacznie wygodniej spojrzeć na mapę topograficzną z **poziomicami**: każdemu punktowi przypisana jest na niej pojedyncza liczba – wysokość nad poziomem morza. Tam, gdzie poziomice biegną gęsto, zbocze jest strome; a idąc dokładnie wzdłuż jednej poziomicy, nie zyskujesz ani nie tracisz wysokości.

W elektrostatyce rolę wektora stromizny pełni **natężenie pola $\vec{E}$**, natomiast rolę wysokości na mapie pełni **potencjał elektrostatyczny $V$** – wielkość skalarna (jedna liczba ze znakiem w każdym punkcie!). Dzięki potencjałowi i zasadzie zachowania energii obliczysz w kilku krokach prędkość elektronów w lampach rentgenowskich oraz minimalną odległość zbliżenia cząstki $\alpha$ do jądra złota – bez całkowania zmiennej siły Coulomba.

```recap
title: Zanim zaczniesz – przypomnij sobie energię mechaniczną, pole grawitacyjne i pole E
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć pojęcie pracy sił zachowawczych oraz pola centralnego i jednorodnego.
tabs:
  - label: Energia mechaniczna i praca
    text: 'Gdy na ciało działają wyłącznie siły zachowawcze (bez oporów ruchu), suma energii kinetycznej i potencjalnej pozostaje stała: $E_k + E_p = \text{const}$, a praca sił pola jest równa spadkowi energii potencjalnej: $W_{\text{pola}} = -\Delta E_p$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o energii mechanicznej i pracy
  - label: Pole grawitacyjne (analogia do pola E)
    text: 'Pole grawitacyjne wokół planety jest polem centralnym typu $\frac{1}{r^2}$ – jego energia potencjalna przyciągania ($E_p = -G\frac{M m}{r} < 0$) ma dokładnie taką samą postać jak energia potencjalna ładunków różnoimiennych.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne
    linkLabel: Otwórz lekcję o polu grawitacyjnym
  - label: Natężenie pola elektrycznego i superpozycja
    text: 'Wektor natężenia pola centralnego ma wartość $E = k_e\frac{|Q|}{r^2}$ i jest skierowany od ładunku dodatniego oraz ku ładunkowi ujemnemu. Wypadkowe pole kilku źródeł wyznaczamy wektorowo.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-coulomba-i-natezenie-pola-elektrycznego
    linkLabel: Otwórz lekcję o natężeniu pola elektrycznego
```

## Pole elektrostatyczne jako pole zachowawcze i energia potencjalna

Jeśli przesuwasz niewielki ładunek $q$ w polu elektrostatycznym z punktu $A$ do punktu $B$, to **praca wykonana przez siły pola elektrycznego zależy wyłącznie od położeń punktów $A$ i $B$, a w ogóle nie zależy od kształtu drogi**, po której ładunek się poruszał. Oznacza to również, że praca sił pola wzdłuż dowolnej drogi zamkniętej (z powrotem do punktu $A$) wynosi dokładnie zero. Takie pole nazywamy **polem zachowawczym**.

Dzięki zachowawczości pola każdemu układowi ładunków w określonym wzajemnym położeniu można jednoznacznie przypisać **energię potencjalną elektrostatyczną $E_p$**. Przyjmujemy powszechnie wygodny poziom zerowy: **w nieskończenie dużej odległości między ładunkami ($r \to \infty$) ich energia potencjalna wynosi zero ($E_p(\infty) = 0$)**.

```callout
kind: definicja
title: Energia potencjalna elektrostatyczna pary ładunków punktowych
text: |
  Energia potencjalna elektrostatyczna układu dwóch ładunków punktowych $q_1$ i $q_2$ znajdujących się w próżni w odległości $r$ od siebie (przy poziomie zerowym $E_p(\infty) = 0$) wynosi:

  $$
  E_p(r) = k_e \frac{q_1 q_2}{r} = \frac{1}{4\pi \varepsilon_0} \frac{q_1 q_2}{r} \qquad [\text{J}]
  $$

  **UWAGA NA ZNAKI!** W przeciwieństwie do wartości siły Coulomba tutaj **NIE** stawiamy wartości bezwzględnej – ładunki $q_1$ i $q_2$ podstawiamy **ze znakami**:
  - **Ładunki jednoimienne ($q_1 q_2 > 0$, odpychanie):** $E_p > 0$. Aby zbliżyć je do siebie z nieskończoności, trzeba wykonać dodatnią pracę zewnętrzną (jak przy ściskaniu sprężyny); gdy je puścimy, oddalają się, a $E_p$ maleje ku zeru, zamieniając się w energię kinetyczną.
  - **Ładunki różnoimienne ($q_1 q_2 < 0$, przyciąganie):** $E_p < 0$. Układ jest związany (jak Ziemia i Księżyc w grawitacji!): aby oddalić od siebie przyciągające się ładunki aż do nieskończoności ($E_p = 0$), siła zewnętrzna musi wykonać dodatnią pracę (dostarczyć energię).
```

## Potencjał elektrostatyczny – pole skalarne

Zanim zapiszemy wzór na potencjał, porównaj w interaktywnej scenie dwa fundamentalne typy pól w fizyce: **pole skalarne** (jak temperatura powietrza w pokoju – w każdym punkcie pojedyncza liczba bez strzałki) oraz **pole wektorowe** (jak natężenie pola elektrycznego $\vec{E}$ – w każdym punkcie strzałka o określonym kierunku i zwrocie).

```scene
experiment: 'Porównaj wartość w punkcie i różnicę wartości między dwoma punktami. Która wielkość decyduje o zmianie energii przy przeniesieniu ładunku?'
model: fizyka/temperatura-a-pole
title: 'Pole skalarne jak temperatura i pole wektorowe jak natężenie E'
caption: 'Przeciągaj próbnik po podłodze. Model jest uproszczony: pokazuje tylko temperaturę powietrza (w próżni kaloryfer nadal grzałby termometr promieniowaniem), a siła jest podana w jednostkach umownych.'
height: 470
controls:
  - id: widok
    label: Widok
    type: choice
    value: pokoj
    options:
      - { value: pokoj, label: pokój z kaloryferem }
      - { value: pole, label: ładunek Q }
  - { id: powietrze, label: Powietrze w pokoju, type: toggle, value: true }
steps:
  - title: Temperatura jest wszędzie
    text: 'Kaloryfer grzeje, okno chłodzi. Kolor podłogi pokazuje temperaturę powietrza **w każdym punkcie** pokoju – także tam, gdzie nie stoi żaden termometr. Taką wielkość, określoną w każdym punkcie przestrzeni, fizycy nazywają polem.'
    focus: temperatura
    state: { widok: pokoj, powietrze: true }
  - title: Termometr czyta to, co jest w jego miejscu
    text: 'Przeciągnij termometr. Odczyt zależy tylko od miejsca, w którym stoi. Termometr nie „rozmawia” z odległym kaloryferem – mierzy powietrze dokładnie tam, gdzie jest.'
    focus: termometr
    distance: 4.6
    state: { widok: pokoj, powietrze: true }
  - title: Ładunek Q zamiast kaloryfera
    text: 'W miejscu kaloryfera stoi ładunek źródłowy $Q$. Żółte strzałki pokazują, że w każdym punkcie wokół niego czeka gotowe pchnięcie – ma wartość i kierunek. To jest **pole elektrostatyczne**: stan przestrzeni zmieniony przez ładunek.'
    focus: ladunek
    distance: 5.5
    state: { widok: pole, powietrze: true }
  - title: Ładunek próbny czuje pole u siebie
    text: 'Próbnik jest teraz drugim ładunkiem w polu. Przeciągnij go: siła zmienia się z miejscem. Ładunek próbny nie musi nic „wiedzieć” o odległym ładunku $Q$. Reaguje na pole **w punkcie, w którym sam stoi**.'
    state: { widok: pole, powietrze: true }
  - title: Wypompowujemy powietrze
    text: 'Zabieramy powietrze z pokoju, tworząc próżnię. Temperatura powietrza znika razem z nim – była ruchem jego cząsteczek, a cząsteczek już nie ma.'
    state: { widok: pokoj, powietrze: false }
  - title: Pole zostaje
    text: 'Wokół ładunku też jest teraz próżnia, a strzałki i odczyt siły są takie same jak przedtem. Pole elektrostatyczne nie potrzebuje żadnego ośrodka – nie jest „zrobione” z powietrza. W tym miejscu porównanie z temperaturą się kończy.'
    state: { widok: pole, powietrze: false }
parts:
  - id: kaloryfer
    name: Kaloryfer
    text: 'Źródło „pola temperatury”: najcieplej jest tuż przy nim, dalej coraz chłodniej.'
  - id: okno
    name: Okno
    text: 'Zimna szyba chłodzi powietrze w pobliżu – drugie źródło, o przeciwnym działaniu.'
  - id: temperatura
    name: Mapa temperatury
    text: 'Kolor podłogi podaje temperaturę powietrza w każdym punkcie. To przykład pola skalarnego: w punkcie jest sama liczba, bez kierunku.'
  - id: powietrze
    name: Cząsteczki powietrza
    text: 'Temperatura powietrza to miara energii ruchu jego cząsteczek. Bez cząsteczek nie ma czego mierzyć.'
  - id: termometr
    name: Termometr
    text: 'Odczytuje temperaturę w miejscu, w którym stoi. Możesz go przeciągać.'
  - id: ladunek
    name: 'Ładunek źródłowy Q'
    text: 'Wytwarza wokół siebie pole elektrostatyczne – także w próżni.'
  - id: pole
    name: Pole elektrostatyczne
    text: 'Żółte strzałki: w każdym punkcie pole ma wartość i kierunek (jest polem wektorowym). Bliżej ładunku $Q$ pole jest silniejsze.'
  - id: probnik
    name: Ładunek w polu
    text: 'Mały ładunek dodatni. Siła, która na niego działa, zależy od pola w miejscu, w którym się znajduje. Możesz go przeciągać.'
```

Dokładnie tak jak wektor natężenia $\vec{E} = \frac{\vec{F}}{q_{\text{pr}}}$ uwalnia opis siłowy pola od wartości ładunku próbnego, tak **potencjał elektrostatyczny $V$** uwalnia opis energetyczny od wartości ładunku próbnego! Dzielimy energię potencjalną $E_p$ ładunku próbnego w danym punkcie przez ten ładunek $q_{\text{pr}}$ – otrzymujemy **pole skalarne** (w każdym punkcie jedną liczbę w woltach).

```callout
kind: definicja
title: Potencjał elektrostatyczny i zasada superpozycji potencjałów
text: |
  1. **Definicja potencjału:** potencjałem elektrostatycznym $V$ w danym punkcie pola nazywamy stosunek energii potencjalnej $E_p$ ładunku próbnego $q_{\text{pr}}$ umieszczonego w tym punkcie do tego ładunku (wraz z jego znakiem algebraicznym):

     $$
     V = \frac{E_p}{q_{\text{pr}}} \iff E_p = q_{\text{pr}} V \qquad \left[\text{V} = \frac{\text{J}}{\text{C}}\right]
     $$

     Innymi słowy: jeśli w punkcie panuje potencjał $V = +12\ \text{V}$, to ładunek $+1\ \text{C}$ umieszczony w tym punkcie ma energię potencjalną $+12\ \text{J}$, a ładunek $-1\ \text{C}$ ma energię potencjalną $-12\ \text{J}$ (względem poziomu odniesienia $V = 0$).
  2. **Potencjał pola centralnego** (od ładunku punktowego $Q$ w próżni w odległości $r$ przy $V(\infty) = 0$, oraz na zewnątrz odizolowanej, sferycznie symetrycznej naładowanej kuli dla $r \ge R$):

     $$
     V(r) = k_e \frac{Q}{r} = \frac{1}{4\pi \varepsilon_0} \frac{Q}{r}
     $$

     Podstawiamy **$Q$ ze znakiem**! Dodatni ładunek tworzy „górkę potencjału” ($V > 0$), a ujemny „dolinę potencjału” ($V < 0$). W całym wnętrzu przewodnika w równowadze elektrostatycznej potencjał jest stały (gdyż $\vec{E}_{\text{wew}} = \vec{0}$); w szczególności wewnątrz odizolowanej naładowanej kuli metalowej o promieniu $R$ w próżni potencjał jest wszędzie równy potencjałowi jej powierzchni: $V_{\text{wew}} = k_e \frac{Q}{R}$.
  3. **Zasada superpozycji dla potencjału:** ponieważ potencjał jest **skalarem**, wypadkowy potencjał od kilku ładunków jest zwykłą **sumą algebraiczną** (bez rysowania wektorów i bez trygonometrii!):

     $$
     V_{\text{wyp}} = V_1 + V_2 + \dots + V_n
     $$
```

### Powierzchnie ekwipotencjalne i ich związek z liniami pola E

Zbiór wszystkich punktów przestrzeni o tym samym potencjale ($V = \text{const}$) tworzy **powierzchnię ekwipotencjalną** (w przekroju 2D – linię ekwipotencjalną, dokładny odpowiednik poziomicy na mapie). Zapamiętaj trzy żelazne reguły łączące powierzchnie ekwipotencjalne z liniami pola elektrycznego:

1. **Zawsze prostopadłe do linii pola $\vec{E}$:** w każdym punkcie wektor $\vec{E}$ jest prostopadły do powierzchni ekwipotencjalnej. Dla ładunku punktowego powierzchniami ekwipotencjalnymi są współśrodkowe sfery (prostopadłe do promieniowych linii $\vec{E}$), a w polu jednorodnym – płaszczyzny równoległe do okładek.
2. **Zerowa praca na powierzchni ekwipotencjalnej:** przesunięcie ładunku między dowolnymi punktami leżącymi na tej samej powierzchni ekwipotencjalnej ($V_A = V_B$) daje pracę równą zero (ponieważ siła $\vec{F} = q\vec{E}$ jest wszędzie prostopadła do przemieszczenia!).
3. **Wektor $\vec{E}$ wskazuje kierunek najszybszego spadku potencjału:** idąc zgodnie ze zwrotem linii pola $\vec{E}$, potencjał $V$ zawsze **maleje**. Powierzchnia każdego przewodnika w równowadze elektrostatycznej jest powierzchnią ekwipotencjalną.

Sprawdźmy teraz w Przykładzie 1 niezwykle ważny fakt: czy zerowy potencjał oznacza zerowe natężenie pola (i odwrotnie)?

```derivation
title: 'Przykład 1 – potencjał i natężenie pola w połowie drogi między dwoma ładunkami'
intro: 'W próżni w odległości $d = 0{,}40\ \text{m}$ od siebie umieszczono dwa ładunki punktowe (przyjmujemy poziom odniesienia $V(\infty) = 0$). Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. Oblicz wypadkowy potencjał $V$ oraz wartość wypadkowego natężenia pola $E$ w punkcie $S$ leżącym dokładnie w połowie odległości między ładunkami ($r = \frac{d}{2} = 0{,}20\ \text{m}$) w dwóch przypadkach: a) dipol elektryczny $q_1 = +4{,}0\ \text{nC}$ oraz $q_2 = -4{,}0\ \text{nC}$, b) dwa ładunki jednoimienne $q_1 = +4{,}0\ \text{nC}$ oraz $q_2 = +4{,}0\ \text{nC}$.'
idea: 'Dla potencjału $V$ dodajemy liczby algebraicznie ze znakami ładunków ($V = V_1 + V_2$). Dla natężenia pola $\vec{E}$ musimy uwzględnić zwroty wektorów $\vec{E}_1$ i $\vec{E}_2$ w punkcie $S$! Oba przypadki dadzą dokładnie przeciwne wyniki jakościowe.'
parts:
  - label: 'a) Ładunki różnoimienne: +4,0 nC i −4,0 nC'
    task: 'V = \,?,\qquad E = \,?'
    steps:
      - text: 'Dodajemy skalarne potencjały obu ładunków w odległości $r = 0{,}20\ \text{m}$:'
        eq: 'V = V_1 + V_2 = k_e \frac{q_1}{r} + k_e \frac{q_2}{r} = \frac{k_e}{r}(q_1 + q_2)'
        op: 'Podstawiamy ze znakami $q_1 = +4{,}0\ \text{nC}$ oraz $q_2 = -4{,}0\ \text{nC}$'
        why: 'Suma algebraiczna przeciwnych ładunków wynosi zero – cały środek symetrii dipola ma potencjał $V = 0\ \text{V}$!'
      - eq: 'V = \frac{k_e}{r}\bigl(+4{,}0\ \text{nC} - 4{,}0\ \text{nC}\bigr) = 0\ \text{V}'
        op: 'Zapisujemy wzór na wartość wypadkowego natężenia pola w punkcie $S$ i kontrolujemy jednostkę SI'
        why: 'Wektor $\vec{E}_1$ (od $+q_1$) i wektor $\vec{E}_2$ (ku $-q_2$) mają **zgodne zwroty** (od $q_1$ ku $q_2$) oraz równe wartości, więc ich wartości się sumują.'
      - eq: 'E = E_1 + E_2 = 2 k_e \frac{|q_1|}{r^2}, \qquad [E] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}\cdot\frac{\text{C}}{\text{m}^2} = \frac{\text{N}}{\text{C}}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $|q_1| = 4{,}0 \cdot 10^{-9}\ \text{C}$ oraz $r = 0{,}20\ \text{m}$'
        why: 'Mimo że $V = 0\ \text{V}$, pole elektryczne w środku dipola jest niezerowe.'
      - eq: '\begin{gathered} E = 2 \cdot \frac{8{,}99 \cdot 10^9 \cdot 4{,}0 \cdot 10^{-9}}{(0{,}20)^2}\ \frac{\text{N}}{\text{C}} \\ = \frac{71{,}92}{0{,}04}\ \frac{\text{N}}{\text{C}} = 1798\ \frac{\text{N}}{\text{C}} \end{gathered}'
        op: 'Zaokrąglamy natężenie pola do dwóch cyfr znaczących i zestawiamy wyniki dla podpunktu a)'
    final: 'V = 0\ \text{V}, \qquad E \approx 1{,}8 \cdot 10^3\ \text{N/C}\ (\text{od } +q_1 \text{ ku } -q_2)'
  - label: 'b) Ładunki jednoimienne: +4,0 nC i +4,0 nC'
    task: 'V = \,?,\qquad E = \,?'
    steps:
      - text: 'Dla dwóch jednakowych ładunków dodatnich wektory $\vec{E}_1$ i $\vec{E}_2$ w środku odcinka mają równe wartości i **przeciwne zwroty**, więc znoszą się:'
        eq: '\vec{E}_{\text{wyp}} = \vec{E}_1 + \vec{E}_2 = \vec{0} \implies E = 0\ \text{N/C}'
        op: 'Zapisujemy wzór na sumę skalarnych potencjałów obu dodatnich ładunków i sprawdzamy jednostkę SI'
        why: 'Oba potencjały są dodatnie, więc dodają się algebraicznie do podwojonej wartości.'
      - eq: '\begin{gathered} V = V_1 + V_2 = 2 k_e \frac{q_1}{r} \\ [V] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}\cdot\frac{\text{C}}{\text{m}} = \frac{\text{N}\cdot\text{m}}{\text{C}} = \frac{\text{J}}{\text{C}} = \text{V} \end{gathered}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $q_1 = 4{,}0 \cdot 10^{-9}\ \text{C}$ oraz $r = 0{,}20\ \text{m}$'
        why: 'Iloczyn $10^9 \cdot 10^{-9} = 1$ upraszcza rachunek.'
      - eq: 'V = 2 \cdot \frac{8{,}99 \cdot 10^9 \cdot 4{,}0 \cdot 10^{-9}}{0{,}20}\ \text{V} = \frac{71{,}92}{0{,}20}\ \text{V} = 359{,}6\ \text{V}'
        op: 'Zaokrąglamy potencjał do dwóch cyfr znaczących i zestawiamy wyniki dla podpunktu b)'
    final: 'V \approx 3{,}6 \cdot 10^2\ \text{V}, \qquad E = 0\ \text{N/C}'
result: 'Porównanie obu układów odsłania fundamentalną różnicę między polem skalarnym a wektorowym: w danym punkcie przestrzeni może zachodzić $V = 0$ przy $E \neq 0$ (jak w środku dipola) oraz $E = 0$ przy $V \neq 0$ (jak między dwoma ładunkami jednoimiennymi albo wewnątrz naładowanej kuli metalowej)!'
```

## Napięcie elektryczne, praca w polu i związek U = E · d

W fizyce i technice znacznie częściej niż sam potencjał w jednym punkcie (który zależy od umownego wyboru poziomu zerowego) liczy się **różnica potencjałów** między dwoma punktami $A$ i $B$, nazywana **napięciem elektrycznym** $U_{AB}$.

```callout
kind: definicja
title: Napięcie elektryczne, praca sił pola i praca siły zewnętrznej
text: |
  1. **Napięcie między punktami $A$ i $B$** jest równe różnicy potencjałów tych punktów oraz stosunkowi pracy sił pola przy przeniesieniu ładunku $q$ z $A$ do $B$ do tego ładunku (wraz z jego znakiem algebraicznym):

     $$
     U_{AB} = V_A - V_B = \frac{W_{\text{pola},\, A\to B}}{q} \qquad \left[\text{V} = \frac{\text{J}}{\text{C}}\right]
     $$

  2. **Praca sił pola elektrycznego** przy przejściu ładunku $q$ z punktu $A$ do $B$:

     $$
     W_{\text{pola},\, A\to B} = -\Delta E_p = E_{p,A} - E_{p,B} = q(V_A - V_B) = q U_{AB}
     $$

  3. **Praca siły zewnętrznej** (wykonywana powoli, bez zmiany energii kinetycznej, np. przy zbliżaniu dwóch odpychających się ładunków):

     $$
     W_{\text{zewn},\, A\to B} = +\Delta E_p = E_{p,B} - E_{p,A} = q(V_B - V_A) = -W_{\text{pola},\, A\to B}
     $$
```

Jak napięcie wiąże się z natężeniem pola w **polu jednorodnym** (np. między dwiema dużymi, równoległymi płytami odległymi o $d$, przy pominięciu efektów brzegowych)? Jeśli przeniesiemy dodatni ładunek $q$ wzdłuż linii pola od płyty dodatniej (wyższy potencjał $V_A$) do ujemnej (niższy potencjał $V_B$), to stała siła pola $F = q E$ na drodze $d$ mierzonej równolegle do wektora $\vec{E}$ wykona pracę:

$$
W_{\text{pola}} = F \cdot d = q E d
$$

Z drugiej strony z definicji napięcia $W_{\text{pola}} = q U$, gdzie $U = V_A - V_B > 0$. Porównując oba wyrażenia i dzieląc przez $q$, otrzymujemy jeden z najczęściej używanych wzorów elektrotechniki (dla dowolnych dwóch punktów w polu jednorodnym $d$ oznacza rzut przesunięcia na kierunek linii pola $\vec{E}$):

$$
U = E \cdot d \iff E = \frac{U}{d}
$$

Ten wzór natychmiast wyjaśnia, dlaczego jednostka natężenia pola $\frac{\text{N}}{\text{C}}$ jest dokładnie równa $\frac{\text{V}}{\text{m}}$:

$$
1\ \frac{\text{V}}{\text{m}} = 1\ \frac{\text{J}/\text{C}}{\text{m}} = 1\ \frac{\text{N}\cdot\text{m}}{\text{C}\cdot\text{m}} = 1\ \frac{\text{N}}{\text{C}}
$$

```scene
experiment: 'Zmień tylko znak ładunku. Porównaj zmianę energii potencjalnej i pracę pola dla tej samej drogi.'
model: fizyka/praca-pola
title: 'Od potencjału do pracy pola'
caption: 'Ładunek źródłowy +10 nC w próżni, k ≈ 9 · 10⁹ N·m²/C². W punkcie A odległość od źródła wynosi 2 m. Zmieniaj punkt końcowy B i znak ładunku próbnego.'
height: 434
start: steps
controls:
  - { id: 'odleglosc', label: 'Odległość B od źródła', type: 'slider', min: 1, max: 6, step: 0.25, unit: 'm', value: 4 }
  - id: ladunek
    type: choice
    label: 'Przenoszony ładunek'
    value: 1
    options: [{ value: 1, label: '+1 μC' }, { value: -1, label: '−1 μC' }]
steps:
  - title: 'W dół potencjału'
    text: 'Porównaj potencjały w A i B. Czy pole wykonuje dodatnią pracę nad dodatnim ładunkiem?'
    state: { odleglosc: 4, ladunek: 1 }
  - title: 'Przeciwny znak'
    text: 'Droga i różnica potencjałów są te same. Dlaczego praca zmieniła znak?'
    state: { odleglosc: 4, ladunek: -1 }
  - title: 'Ta sama odległość'
    text: 'Punkty na tej samej sferze mają równy potencjał. Ich współrzędne na wykresie się pokrywają. Praca pola wynosi zero.'
    state: { odleglosc: 2, ladunek: -1 }
```

## Przyspieszanie cząstek napięciem i jednostka elektronowolt (eV)

Wyobraź sobie działo elektronowe w mikroskopie elektronowym, lampie rentgenowskiej albo akceleratorze cząstek: elektron (lub inny jon o ładunku $q$ i masie $m$) rusza ze spoczynku ($v_0 = 0$) w próżni z jednej elektrody i przelatuje w stronę drugiej elektrody, między którymi utrzymywane jest napięcie przyspieszające $U$.

```recap
title: Twierdzenie o pracy i energii kinetycznej
prompt: Otwórz kartę, jeśli chcesz przypomnieć sobie związek między pracą siły wypadkowej a przyrostem energii kinetycznej.
tabs:
  - label: Praca i energia kinetyczna
    text: 'Przyrost energii kinetycznej ciała jest równy pracy wykonanej nad nim przez siłę wypadkową: $\Delta E_k = E_{k,2} - E_{k,1} = W_{\text{wyp}}$. Dla ciała ruszającego ze spoczynku $\frac{1}{2} m v^2 = W_{\text{wyp}}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o twierdzeniu o pracy i energii
```

Sprawdźmy znaki: ładunek dodatni ($q > 0$) jest przyspieszany od elektrody o wyższym potencjale do elektrody o niższym potencjale ($V_A - V_B = U > 0$), natomiast ładunek ujemny (np. elektron, $q = -e < 0$) rusza z ujemnej katody ku dodatniej anodzie ($V_A - V_B = -U < 0$). W obu przypadkach iloczyn $W_{\text{pola}} = q(V_A - V_B) = +|q| U > 0$ jest dodatni i w całości zamienia się w energię kinetyczną cząstki (niezależnie od tego, czy pole między elektrodami jest jednorodne, czy niejednorodne!):

$$
\Delta E_k = |q| U \implies \frac{1}{2} m v^2 = |q| U \implies v = \sqrt{\frac{2 |q| U}{m}}
$$

(Zauważ: klasyczny wzór $E_k = \frac{1}{2} m v^2$ jest dokładny w zakresie nierelatywistycznym, czyli gdy prędkość cząstki jest znacznie mniejsza od prędkości światła $c = 3{,}00 \cdot 10^8\ \text{m/s}$.)

W fizyce atomowej, jądrowej i cząstek elementarnych dżul ($1\ \text{J}$) jest absurdalnie wielką jednostką – energia pojedynczego elektronu w atomie jest rzędu $10^{-18}\ \text{J}$. Dlatego wprowadzono niezwykle poręczną jednostkę energii – **elektronowolt ($1\ \text{eV}$)**.

```callout
kind: definicja
title: Elektronowolt (eV) – podstawowa jednostka energii w mikroświecie
text: |
  **Jeden elektronowolt ($1\ \text{eV}$)** to energia kinetyczna, jaką uzyskuje cząstka o wartości ładunku równej ładunkowi elementarnemu $e$ (np. elektron lub proton) po przejściu w próżni napięcia przyspieszającego równego dokładnie $1\ \text{V}$:

  $$
  1\ \text{eV} = e \cdot 1\ \text{V} = 1{,}602 \cdot 10^{-19}\ \text{C} \cdot 1\ \frac{\text{J}}{\text{C}} = 1{,}602 \cdot 10^{-19}\ \text{J}
  $$

  Częste wielokrotności w fizyce współczesnej:
  - $1\ \text{keV} = 10^3\ \text{eV} = 1{,}602 \cdot 10^{-16}\ \text{J}$ (np. elektrony w lampach rentgenowskich),
  - $1\ \text{MeV} = 10^6\ \text{eV} = 1{,}602 \cdot 10^{-13}\ \text{J}$ (np. cząstki $\alpha$ i reakcje jądrowe),
  - $1\ \text{GeV} = 10^9\ \text{eV} = 1{,}602 \cdot 10^{-10}\ \text{J}$ (akceleratory cząstek).

  **Uważaj na ładunki wielokrotne!** Jeśli cząstka $\alpha$ o ładunku $q = +2e$ przejdzie napięcie $U = 500\ \text{V}$, zyska energię $E_k = 2e \cdot 500\ \text{V} = 1000\ \text{eV} = 1\ \text{keV}$ (dwa razy więcej niż elektron!).
```

Przeliczmy teraz przyspieszanie elektronu w konkretnym przykładzie.

```derivation
prediction:
  question: 'Elektron leci do anody o wyższym potencjale. Jak zmienia się jego energia potencjalna?'
  choices:
    - label: 'Maleje'
      correct: true
      feedback: 'W iloczynie $\Delta E_p=q\Delta V$ pierwszy czynnik jest ujemny, drugi dodatni. Energia kinetyczna rośnie o $e\Delta V$.'
    - label: 'Rośnie'
      correct: false
      feedback: 'Dla ładunku dodatniego tak by było. Potencjał opisuje pole, a znak zmiany energii zależy jeszcze od znaku ładunku.'
title: 'Przykład 2 – elektron przyspieszony napięciem 500 V'
intro: 'Elektron ($m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $q = -e = -1{,}602 \cdot 10^{-19}\ \text{C}$) rusza w próżni ze spoczynku z katody i jest przyspieszany w kierunku anody napięciem $U = 500\ \text{V}$ (przyjmujemy trzy cyfry znaczące: $U = 5{,}00 \cdot 10^2\ \text{V}$). Pomijamy siłę grawitacji. Oblicz: a) energię kinetyczną $E_k$ elektronu po dotarciu do anody – w elektronowoltach ($\text{eV}$) oraz w dżulach ($\text{J}$), b) prędkość końcową $v$ elektronu i sprawdź, czy stosowanie wzoru nierelatywistycznego było uzasadnione (przyjmij $c = 3{,}00 \cdot 10^8\ \text{m/s}$).'
idea: 'Elektron o ładunku $-e$ przyspieszony napięciem $U = 500\ \text{V}$ uzyskuje z definicji elektronowolta energię $500\ \text{eV}$. Po przeliczeniu tej energii na dżule wyznaczamy prędkość z równania $E_k = \frac{1}{2} m_e v^2$ i porównujemy ją z prędkością światła $c$.'
parts:
  - label: 'a) Energia kinetyczna w eV i w J'
    task: 'E_k = \,?'
    steps:
      - text: 'Praca sił pola nad elektronem lecącym od katody do anody ($V_{\text{kat}} - V_{\text{an}} = -U$) wynosi $W_{\text{pola}} = (-e)(-U) = e U$:'
        eq: 'E_k = e \cdot U = 1\ e \cdot 500\ \text{V} = 500\ \text{eV}'
        op: 'Przeliczamy energię z elektronowoltów na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'W równaniu $E_k = \frac{1}{2} m_e v^2$ z masą w kilogramach energię musimy wstawić w jednostkach SI (dżulach).'
      - eq: '\begin{gathered} E_k = 500 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ = 801 \cdot 10^{-19}\ \text{J} = 8{,}01 \cdot 10^{-17}\ \text{J} \end{gathered}'
        op: 'Zapisujemy oba wyniki z trzema cyframi znaczącymi'
    final: 'E_k = 500\ \text{eV} = 8{,}01 \cdot 10^{-17}\ \text{J}'
  - label: 'b) Prędkość końcowa elektronu i kontrola zakresu nierelatywistycznego'
    task: 'v = \,?'
    steps:
      - text: 'Przyrównujemy nierelatywistyczną energię kinetyczną do pracy sił pola:'
        eq: '\frac{1}{2} m_e v^2 = e U'
        op: 'Mnożymy obie strony przez $\frac{2}{m_e}$ i wyciągamy pierwiastek kwadratowy ($v > 0$)'
        why: 'Wyprowadzamy wzór końcowy na literach przed podstawieniem wartości liczbowych.'
      - eq: 'v = \sqrt{\frac{2 e U}{m_e}}'
        op: 'Sprawdzamy jednostkę SI pod pierwiastkiem (pamiętając, że $1\ \text{J} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^2$)'
        why: 'Kontrola wymiaru upewnia nas, że we wzorze nie zabrakło żadnego czynnika.'
      - eq: '[v] = \sqrt{\frac{\text{C}\cdot(\text{J/C})}{\text{kg}}} = \sqrt{\frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{kg}}} = \text{m/s}'
        op: 'Podstawiamy $e U = 8{,}01 \cdot 10^{-17}\ \text{J}$ oraz $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$'
        why: 'Rozdzielamy część dziesiętną i parzystą potęgę $10^{14}$, z której pierwiastek wynosi dokładnie $10^7$.'
      - eq: '\begin{gathered} v = \sqrt{\frac{2 \cdot 8{,}01 \cdot 10^{-17}\ \text{J}}{9{,}11 \cdot 10^{-31}\ \text{kg}}} \\ = \sqrt{\frac{16{,}02 \cdot 10^{-17}}{9{,}11 \cdot 10^{-31}}}\ \frac{\text{m}}{\text{s}} = \sqrt{1{,}7585 \cdot 10^{14}}\ \frac{\text{m}}{\text{s}} \end{gathered}'
        op: 'Obliczamy $\sqrt{1{,}7585} \approx 1{,}326$ i porównujemy $v$ z prędkością światła $c = 3{,}00 \cdot 10^8\ \text{m/s}$'
        why: 'Stosunek $\frac{v}{c} = \frac{1{,}33 \cdot 10^7}{3{,}00 \cdot 10^8} \approx 0{,}044$ (zaledwie $4{,}4\%$ prędkości światła, czyli $v \ll c$), więc mechanika klasyczna opisuje ten ruch z błędem poniżej $0{,}2\%$!'
      - eq: 'v \approx 1{,}326 \cdot 10^7\ \text{m/s}'
        op: 'Zaokrąglamy prędkość końcową do trzech cyfr znaczących'
    final: 'v \approx 1{,}33 \cdot 10^7\ \text{m/s}\ (\text{ok. } 4{,}4\%\,c)'
result: 'Już skromne napięcie $500\ \text{V}$ rozpędza elektron do ponad $13$ milionów metrów na sekundę! Zwróć uwagę, że gdybyśmy to samo napięcie przyłożyli do znacznie cięższego protonu, uzyskałby on dokładnie tę samą energię ($500\ \text{eV}$), ale prędkość mniejszą o czynnik $\sqrt{\frac{m_p}{m_e}} \approx 43$.'
```

### Zasada zachowania energii w polu centralnym – most do doświadczenia Rutherforda

Jak wyznaczyć minimalną odległość, na jaką cząstka $\alpha$ (o ładunku $+2e$) może zbliżyć się do nieruchomego jądra złota (o ładunku $+79e$), lecąc centralnie w jego stronę? Ponieważ siła Coulomba rośnie tu gwałtownie wraz ze zmniejszaniem odległości ($F \propto \frac{1}{r^2}$), ruch **nie** jest jednostajnie opóźniony – nie wolno stosować wzoru $s = \frac{v_0^2}{2a}$! Właściwą i elementarną metodą rozwiązania jest **zasada zachowania energii mechanicznej**.

```recap
title: Potęgi, pierwiastki i przekształcanie wzorów ułamkowych
prompt: Rozwiń kartę, jeśli chcesz szybko odświeżyć działania na dużych i małych wykładnikach potęg dziesięciu w ułamkach.
tabs:
  - label: Potęgi i przekształcanie wzorów
    text: 'Gdy z równania $E_{k,0} = k_e\frac{q_1 q_2}{r_{\min}}$ wyznaczamy mianownik $r_{\min}$, zamieniamy miejscami $r_{\min}$ i $E_{k,0}$: $r_{\min} = k_e\frac{q_1 q_2}{E_{k,0}}$. Przy dzieleniu potęg dziesięciu wykładniki odejmujemy: $\frac{10^{-26}}{10^{-13}} = 10^{-13}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i przekształcaniu wzorów
```

```derivation
title: 'Przykład 3 – minimalna odległość zbliżenia cząstki α do jądra złota (doświadczenie Rutherforda)'
intro: 'Cząstka $\alpha$ (jądro helu o ładunku $q_\alpha = +2e$) o początkowej energii kinetycznej $E_{k,0} = 5{,}0\ \text{MeV}$ nadlatuje w próżni z bardzo dużej odległości ($r_0 \to \infty$) centralnie w stronę nieruchomego jądra złota ($Q_{\text{Au}} = +79e$; zakładamy, że znacznie cięższe jądro złota nie doznaje odrzutu). Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ oraz $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz minimalną odległość $r_{\min}$, na jaką cząstka $\alpha$ zbliży się do środka jądra złota przed zawróceniem.'
task: '\begin{gathered} E_{k,0} = 5{,}0\ \text{MeV},\quad q_\alpha = +2e, \\ Q_{\text{Au}} = +79e,\quad r_{\min} = \,? \end{gathered}'
idea: 'W punkcie najbliższego zbliżenia (punkcie zwrotu) cząstka $\alpha$ chwilowo zatrzymuje się ($E_k = 0$), więc cała jej początkowa energia kinetyczna $E_{k,0}$ zamienia się w dodatnią energię potencjalną odpychania elektrostatycznego $E_p(r_{\min}) = k_e \frac{q_\alpha Q_{\text{Au}}}{r_{\min}}$.'
steps:
  - text: 'Zapisujemy zasadę zachowania energii między punktem startowym ($r_0 \to \infty$, więc $E_{p,0} = 0$) a punktem chwilowego zatrzymania ($r = r_{\min}$, $E_{k,1} = 0$):'
    eq: 'E_{k,0} + 0 = 0 + k_e \frac{q_\alpha Q_{\text{Au}}}{r_{\min}}'
    op: 'Wyznaczamy $r_{\min}$ oraz podstawiamy $q_\alpha = 2e$ i $Q_{\text{Au}} = 79e$'
    why: 'Sprawdźmy jednostkę: $\frac{(\text{N}\cdot\text{m}^2/\text{C}^2)\cdot\text{C}^2}{\text{J}} = \frac{\text{N}\cdot\text{m}^2}{\text{N}\cdot\text{m}} = \text{m}$.'
  - eq: 'r_{\min} = k_e \frac{2e \cdot 79e}{E_{k,0}} = \frac{158\,k_e e^2}{E_{k,0}}'
    op: 'Przeliczamy początkową energię kinetyczną $E_{k,0} = 5{,}0\ \text{MeV}$ na dżule ($1\ \text{MeV} = 10^6\ \text{eV} = 10^6 \cdot e \cdot 1\ \text{V}$)'
    why: 'Zapisanie $E_{k,0} = 5{,}0 \cdot 10^6\ \text{V} \cdot e$ pozwala skrócić jeden czynnik $e$ w liczniku i mianowniku (albo podstawić wartość $E_{k,0} = 8{,}01 \cdot 10^{-13}\ \text{J}$).'
  - eq: '\begin{gathered} E_{k,0} = 5{,}0 \cdot 10^6 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ = 8{,}01 \cdot 10^{-13}\ \text{J} \end{gathered}'
    op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ oraz $E_{k,0} = 8{,}01 \cdot 10^{-13}\ \text{J}$'
    why: 'W liczniku mamy $158 \cdot 8{,}99 \cdot (1{,}602)^2 \cdot 10^{9 - 38} = 3645{,}4 \cdot 10^{-29} = 3{,}645 \cdot 10^{-26}\ \text{J}\cdot\text{m}$.'
  - eq: '\begin{gathered} r_{\min} = \frac{158 \cdot 8{,}99 \cdot 10^9 \cdot (1{,}602 \cdot 10^{-19})^2}{8{,}01 \cdot 10^{-13}}\ \text{m} \\ = \frac{3{,}645 \cdot 10^{-26}}{8{,}01 \cdot 10^{-13}}\ \text{m} \approx 4{,}55 \cdot 10^{-14}\ \text{m} \end{gathered}'
    op: 'Zaokrąglamy wynik do dwóch cyfr znaczących (zgodnie z dokładnością $E_{k,0} = 5{,}0\ \text{MeV}$)'
final: 'r_{\min} \approx 4{,}6 \cdot 10^{-14}\ \text{m}\ (46\ \text{fm})'
result: 'Promień całego atomu złota wynosi około $1{,}4 \cdot 10^{-10}\ \text{m}$, czyli aż $3000$ razy więcej niż $r_{\min}$ (a jednocześnie $r_{\min} \approx 46\ \text{fm}$ pozostaje kilkakrotnie większe od promienia samego jądra złota ok. $7\ \text{fm}$, więc opis ładunków punktowych bez sił jądrowych jest w pełni ścisły)! Ten właśnie rachunek pozwolił Ernestowi Rutherfordowi w 1911 roku udowodnić, że cały dodatni ładunek atomu musi być skupiony w maleńkim, niezwykle gęstym jądrze o promieniu mniejszym niż $4{,}6 \cdot 10^{-14}\ \text{m}$.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zwracając uwagę na różnicę między pracą sił pola a pracą siły zewnętrznej oraz na poprawne przeliczanie jednostek ($\text{cm} \to \text{m}$, $\text{eV} \to \text{J}$).

```reveal
title: 'Zadanie 1 – pole jednorodne między płytami i praca sił pola nad cząstką α'
prompt: 'Między dwiema dużymi równoległymi metalowymi płytami w próżni, odległymi od siebie o $d = 2{,}0\ \text{cm}$, przyłożono napięcie $U = 600\ \text{V}$ (pomijamy efekty brzegowe pola). Przyjmij $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz: a) wartość natężenia jednorodnego pola elektrycznego $E$ między płytami, b) pracę sił pola elektrycznego $W_{\text{pola}}$ wykonaną przy przeniesieniu cząstki $\alpha$ (ładunek $q = +2e$) od płyty dodatniej do ujemnej – wyraź wynik w elektronowoltach ($\text{eV}$) oraz w dżulach ($\text{J}$).'
hint: 'Najpierw zamień $d = 2{,}0\ \text{cm} = 0{,}020\ \text{m}$ i zastosuj $E = \frac{U}{d}$. W podpunkcie b) pamiętaj, że ładunek cząstki $\alpha$ to $+2e$, a nie $+1e$!'
idea: 'W polu jednorodnym napięcie i natężenie wiąże zależność $U = E d$, a praca sił pola przy przejściu między okładkami wynosi $W_{\text{pola}} = q U$.'
parts:
  - label: 'a) Natężenie pola między płytami'
    task: 'E = \,?'
    steps:
      - text: 'Zapisujemy związek między natężeniem pola jednorodnego a napięciem oraz sprawdzamy jednostkę SI:'
        eq: 'E = \frac{U}{d}, \qquad [E] = \frac{\text{V}}{\text{m}} = \frac{\text{N}}{\text{C}}'
        op: 'Podstawiamy $U = 600\ \text{V}$ oraz $d = 2{,}0\ \text{cm} = 0{,}020\ \text{m}$'
        why: 'Zamiana centymetrów na metry jest konieczna do uzyskania wyniku w układzie SI.'
      - eq: 'E = \frac{600\ \text{V}}{0{,}020\ \text{m}} = 3{,}0 \cdot 10^4\ \frac{\text{V}}{\text{m}}'
        op: 'Zapisujemy wynik w obu równoważnych jednostkach SI'
    final: 'E = 3{,}0 \cdot 10^4\ \text{V/m} = 3{,}0 \cdot 10^4\ \text{N/C}'
  - label: 'b) Praca sił pola nad cząstką α w eV i w J'
    task: 'W_{\text{pola}} = \,?'
    steps:
      - text: 'Dodatnia cząstka $\alpha$ ($q = +2e$) porusza się od płyty dodatniej (wyższy potencjał) do ujemnej (niższy potencjał), więc praca sił pola jest dodatnia:'
        eq: 'W_{\text{pola}} = q U'
        op: 'Podstawiamy $q = +2e$ oraz $U = 600\ \text{V}$, wyrażając najpierw pracę w elektronowoltach'
        why: 'Każdy z dwóch ładunków elementarnych w cząstce $\alpha$ uzyskuje po $600\ \text{eV}$.'
      - eq: 'W_{\text{pola}} = 2e \cdot 600\ \text{V} = 1200\ \text{eV} = 1{,}2\ \text{keV}'
        op: 'Przeliczamy $1200\ \text{eV}$ na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'Jednostka $\text{C}\cdot\text{V} = \text{J}$ odpowiada dżulowi w układzie SI.'
      - eq: '\begin{gathered} W_{\text{pola}} = 1200 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 1{,}922 \cdot 10^{-16}\ \text{J} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
    final: 'W_{\text{pola}} = 1{,}2\ \text{keV} \approx 1{,}9 \cdot 10^{-16}\ \text{J}'
```

```reveal
title: 'Zadanie 2 – praca siły zewnętrznej przy zbliżaniu dwóch dodatnich ładunków'
prompt: 'W próżni unieruchomiono ładunek źródłowy $q_1 = +2{,}0\ \mu\text{C}$ (przyjmujemy $V(\infty) = 0$). Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. Z punktu $A$ leżącego w odległości $r_A = 0{,}60\ \text{m}$ od $q_1$ przeniesiono bardzo powoli (bez nadawania energii kinetycznej) dodatni ładunek punktowy $q_2 = +3{,}0\ \text{nC}$ do punktu $B$ leżącego bliżej, w odległości $r_B = 0{,}20\ \text{m}$ od $q_1$. Oblicz: a) potencjały $V_A$ i $V_B$ wytwarzane przez ładunek $q_1$, b) pracę siły zewnętrznej $W_{\text{zewn}}$ wykonaną podczas tego przeniesienia.'
hint: 'Oblicz $V_A = k_e\frac{q_1}{r_A}$ oraz $V_B = k_e\frac{q_1}{r_B}$. Zbliżamy odpychające się ładunki jednoimienne, więc energia potencjalna rośnie i praca siły zewnętrznej musi być DODATNIA: $W_{\text{zewn}} = q_2(V_B - V_A)$!'
idea: 'Praca siły zewnętrznej przy powolnym przeniesieniu ładunku $q_2$ z $A$ do $B$ (bez zmiany energii kinetycznej) jest równa przyrostowi energii potencjalnej $\Delta E_p = q_2(V_B - V_A)$.'
parts:
  - label: 'a) Potencjały w punktach A i B'
    task: 'V_A = \,?,\qquad V_B = \,?'
    steps:
      - text: 'Zapisujemy wzory na potencjał ładunku punktowego w odległościach $r_A$ i $r_B$ oraz kontrolujemy jednostkę SI:'
        eq: 'V_A = k_e \frac{q_1}{r_A},\quad V_B = k_e \frac{q_1}{r_B}, \qquad [V] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}\cdot\frac{\text{C}}{\text{m}} = \text{V}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $q_1 = +2{,}0 \cdot 10^{-6}\ \text{C}$, $r_A = 0{,}60\ \text{m}$ oraz $r_B = 0{,}20\ \text{m}$'
        why: 'Bliżej dodatniego źródła potencjał jest dodatni i $3$ razy wyższy (ponieważ $r_B = \frac{1}{3} r_A$).'
      - eq: '\begin{gathered} V_A = \frac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-6}}{0{,}60}\ \text{V} \approx 2{,}997 \cdot 10^4\ \text{V} \\ V_B = \frac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-6}}{0{,}20}\ \text{V} = 8{,}99 \cdot 10^4\ \text{V} \end{gathered}'
        op: 'Zaokrąglamy obie wartości potencjałów do dwóch cyfr znaczących'
    final: 'V_A \approx 3{,}0 \cdot 10^4\ \text{V}, \qquad V_B \approx 9{,}0 \cdot 10^4\ \text{V}'
  - label: 'b) Praca siły zewnętrznej'
    task: 'W_{\text{zewn}} = \,?'
    steps:
      - text: 'Praca siły zewnętrznej przy ruchu bez zmiany energii kinetycznej jest równa przyrostowi energii potencjalnej:'
        eq: 'W_{\text{zewn}} = \Delta E_p = q_2 (V_B - V_A), \qquad [W_{\text{zewn}}] = \text{C}\cdot\text{V} = \text{J}'
        op: 'Podstawiamy $q_2 = +3{,}0 \cdot 10^{-9}\ \text{C}$ oraz niezaokrąglone wartości $V_B = 8{,}99 \cdot 10^4\ \text{V}$ i $V_A \approx 2{,}997 \cdot 10^4\ \text{V}$'
        why: 'Dodatni znak różnicy $V_B - V_A > 0$ i ładunku $q_2 > 0$ potwierdza, że siła zewnętrzna wykonuje dodatnią pracę przeciw sile odpychania.'
      - eq: '\begin{gathered} W_{\text{zewn}} = 3{,}0 \cdot 10^{-9}\ \text{C} \cdot (8{,}99 - 2{,}997) \cdot 10^4\ \text{V} \\ = 3{,}0 \cdot 10^{-9} \cdot 5{,}993 \cdot 10^4\ \text{J} \approx 1{,}798 \cdot 10^{-4}\ \text{J} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących i wyrażamy również w milidżulach'
    final: 'W_{\text{zewn}} \approx 1{,}8 \cdot 10^{-4}\ \text{J} = 0{,}18\ \text{mJ}'
```

```reveal
title: 'Zadanie 3 – napięcie hamujące rozpędzony proton'
prompt: 'Proton ($m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $q = +e = +1{,}602 \cdot 10^{-19}\ \text{C}$) porusza się w próżni z prędkością $v_0 = 4{,}0 \cdot 10^5\ \text{m/s}$ ($v_0 \ll c$) i wpada w obszar hamującego pola elektrycznego (pomijamy siłę grawitacji). Oblicz: a) początkową energię kinetyczną protonu $E_k$ w dżulach ($\text{J}$) oraz w elektronowoltach ($\text{eV}$), b) minimalne napięcie hamujące $U_h$, jakie musi przebyć proton, aby całkowicie się zatrzymać.'
hint: 'Policz najpierw $E_k = \frac{1}{2} m_p v_0^2$ w dżulach. Następnie podziel $E_k$ przez ładunek elementarny $e$: otrzymasz jednocześnie napięcie hamujące $U_h$ w woltach i wartość liczbową energii w elektronowoltach!'
idea: 'Aby zatrzymać cząstkę o ładunku $+e$, hamujące pole elektryczne musi wykonać nad nią ujemną pracę o wartości bezwzględnej równej całej jej energii kinetycznej: $e U_h = E_k$.'
parts:
  - label: 'a) Początkowa energia kinetyczna protonu w J i w eV'
    task: 'E_k = \,?'
    steps:
      - text: 'Zapisujemy wzór na nierelatywistyczną energię kinetyczną protonu ($v_0 \ll c$) oraz kontrolujemy jednostkę SI:'
        eq: 'E_k = \frac{1}{2} m_p v_0^2, \qquad [E_k] = \text{kg}\cdot\frac{\text{m}^2}{\text{s}^2} = \text{J}'
        op: 'Podstawiamy $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$ oraz $v_0 = 4{,}0 \cdot 10^5\ \text{m/s}$'
        why: 'Zapisujemy wynik pośredni z zapasem cyfr znaczących przed przeliczeniem na elektronowolty.'
      - eq: '\begin{gathered} E_k = \frac{1}{2} \cdot 1{,}67 \cdot 10^{-27}\ \text{kg} \cdot (4{,}0 \cdot 10^5\ \text{m/s})^2 \\ = 0{,}5 \cdot 1{,}67 \cdot 16 \cdot 10^{-17}\ \text{J} = 1{,}336 \cdot 10^{-16}\ \text{J} \end{gathered}'
        op: 'Dzielimy energię w dżulach przez $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$'
        why: 'Otrzymujemy energię kinetyczną wyrażoną bezpośrednio w elektronowoltach.'
      - eq: 'E_k = \frac{1{,}336 \cdot 10^{-16}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 834\ \text{eV}'
        op: 'Zaokrąglamy oba wyniki do dwóch cyfr znaczących'
    final: 'E_k \approx 1{,}3 \cdot 10^{-16}\ \text{J} \approx 8{,}3 \cdot 10^2\ \text{eV}'
  - label: 'b) Napięcie hamujące proton'
    task: 'U_h = \,?'
    steps:
      - text: 'Z twierdzenia o pracy i energii kinetycznej ($W_{\text{pola}} = -e U_h = 0 - E_k$) wyznaczamy napięcie hamujące na literach:'
        eq: 'U_h = \frac{E_k}{e}, \qquad [U_h] = \frac{\text{J}}{\text{C}} = \text{V}'
        op: 'Podstawiamy $E_k = 1{,}336 \cdot 10^{-16}\ \text{J}$ oraz $e = 1{,}602 \cdot 10^{-19}\ \text{C}$'
        why: 'Dla cząstki o ładunku $\pm e$ wartość napięcia hamującego w woltach jest liczbowo równa jej energii kinetycznej w elektronowoltach.'
      - eq: 'U_h = \frac{1{,}336 \cdot 10^{-16}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{C}} \approx 834\ \text{V}'
        op: 'Zaokrąglamy wynik do dwóch cyfr znaczących'
    final: 'U_h \approx 8{,}3 \cdot 10^2\ \text{V}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – energia potencjalna, potencjał, napięcie i elektronowolt'
questions:
  - question: 'Ładunek $q = +2\ \mu\text{C}$ przeniesiono z punktu $A$ do punktu $B$ leżących na tej samej powierzchni ekwipotencjalnej o potencjale $V = +50\ \text{V}$, najpierw po linii prostej, a potem po długiej drodze krętej. Ile wynosi praca sił pola elektrycznego?'
    options:
      - text: '$100\ \mu\text{J}$ po linii prostej i więcej po drodze krętej.'
        feedback: 'Pole elektrostatyczne jest polem zachowawczym (praca nie zależy od toru), a ponadto napięcie $V_A - V_B$ między punktami o tym samym potencjale wynosi zero!'
      - text: '$+100\ \mu\text{J}$ niezależnie od toru.'
        feedback: 'Wstawiono sam potencjał $V = 50\ \text{V}$ zamiast RÓŻNICY potencjałów $V_A - V_B = 50\ \text{V} - 50\ \text{V} = 0\ \text{V}$.'
      - text: '$-100\ \mu\text{J}$ niezależnie od toru.'
        feedback: 'Różnica potencjałów między punktami leżącymi na tej samej powierzchni ekwipotencjalnej wynosi zawsze zero.'
      - text: '$0\ \text{J}$ niezależnie od kształtu toru.'
        correct: true
    explanation: 'Praca sił pola wynosi $W_{\text{pola}} = q(V_A - V_B)$. Ponieważ $A$ i $B$ leżą na jednej powierzchni ekwipotencjalnej, $V_A = V_B$, więc $W_{\text{pola}} = 0\ \text{J}$ niezależnie od drogi.'
  - question: 'W którym kierunku zmienia się potencjał elektrostatyczny $V$, gdy poruszamy się w przestrzeni dokładnie zgodnie ze zwrotem linii pola elektrycznego $\vec{E}$?'
    options:
      - text: 'Potencjał zawsze rośnie.'
        feedback: 'Linie pola biegną od ładunków dodatnich (wyższy potencjał) do ujemnych (niższy potencjał), więc idąc zgodnie z nimi, „schodzimy w dół” potencjału!'
      - text: 'Potencjał zawsze maleje.'
        correct: true
      - text: 'Potencjał pozostaje stały, bo idziemy wzdłuż jednej linii pola.'
        feedback: 'Potencjał jest stały wzdłuż powierzchni ekwipotencjalnych, które są PROSTOPADŁE do linii pola, a nie wzdłuż linii pola!'
      - text: 'Zależy to od tego, czy w punkcie startu umieścimy elektron czy proton.'
        feedback: 'Zarówno potencjał $V$, jak i wektor $\vec{E}$ są cechami samego pola i nie zależą od tego, jaką cząstkę próbną w nim umieścimy.'
    explanation: 'Dla dodatniego ładunku przesuwanego zgodnie z wektorem $\vec{E}$ siła pola wykonuje dodatnią pracę ($W_{\text{pola}} = q(V_A - V_B) > 0$), skąd $V_A > V_B$ – potencjał maleje wzdłuż zwrotu linii pola.'
  - question: 'W wierzchołkach kwadratu umieszczono dwa ładunki $+q$ oraz dwa ładunki $-q$. Ile wynosi potencjał wypadkowy $V$ dokładnie w środku symetrii tego kwadratu (przyjmując $V(\infty) = 0$)?'
    options:
      - text: 'Zależy od tego, czy ładunki jednoimienne leżą na końcach przekątnej, czy przy wspólnym boku.'
        feedback: 'Wartość wypadkowego natężenia pola $\vec{E}$ rzeczywiście zależy od rozmieszczenia ładunków w wierzchołkach, ale potencjał $V$ jest SKALAREM – zależy wyłącznie od odległości od środka, a wszystkie cztery wierzchołki są od niego tak samo odległe!'
      - text: '$V = 4 k_e \frac{q}{r}$, bo wszystkie cztery ładunki dają dodatni wkład.'
        feedback: 'Ładunki ujemne $-q$ dają ujemny potencjał ($V_i = k_e\frac{-q}{r} < 0$), który znosi wkład ładunków dodatnich.'
      - text: '$V = 0\ \text{V}$ niezależnie od rozmieszczenia tych ładunków w wierzchołkach.'
        correct: true
      - text: 'Nie można tego określić bez podania długości boku kwadratu.'
        feedback: 'Odległość $r$ każdego wierzchołka od środka jest identyczna, więc $V = \frac{k_e}{r}(+q + q - q - q) = 0\ \text{V}$ dla dowolnego rozmiaru kwadratu.'
    explanation: 'Potencjał jest skalarem i podlega sumowaniu algebraicznemu: wszystkie cztery wierzchołki leżą w tej samej odległości $r$ od środka kwadratu, więc $V = \frac{k_e}{r}(q + q - q - q) = 0\ \text{V}$.'
  - question: 'Jaki jest stosunek energii kinetycznej $E_{k,\alpha}$ cząstki $\alpha$ ($q_\alpha = +2e$) do energii kinetycznej $E_{k,p}$ protonu ($q_p = +e$), jeśli obie cząstki ruszyły ze spoczynku i zostały przyspieszone w próżni tym samym napięciem $U = 1000\ \text{V}$?'
    options:
      - text: '$\frac{E_{k,\alpha}}{E_{k,p}} = 2$, ponieważ cząstka $\alpha$ ma dwukrotnie większy ładunek ($2000\ \text{eV}$ wobec $1000\ \text{eV}$).'
        correct: true
      - text: '$\frac{E_{k,\alpha}}{E_{k,p}} = 1$, ponieważ obie przeszły to samo napięcie $1000\ \text{V}$.'
        feedback: 'Napięcie to energia przypadająca na JEDNOSTKĘ ładunku ($U = \frac{W}{q}$). Dwa razy większy ładunek zyskuje dwa razy większą energię: $E_k = |q| U$!'
      - text: '$\frac{E_{k,\alpha}}{E_{k,p}} = \frac{1}{2}$, ponieważ cząstka $\alpha$ jest cztery razy cięższa od protonu.'
        feedback: 'Masa wpływa na prędkość końcową $v = \sqrt{\frac{2|q|U}{m}}$, ale NIE na samą energię kinetyczną $E_k = |q| U$!'
      - text: '$\frac{E_{k,\alpha}}{E_{k,p}} = 4$, ponieważ masa cząstki $\alpha$ jest cztery razy większa.'
        feedback: 'Praca sił pola $W = |q| U$ zależy wyłącznie od ładunku i napięcia, a nie od masy przyspieszanej cząstki.'
    explanation: 'Energia kinetyczna uzyskana przy starcie ze spoczynku wynosi $E_k = |q| U$. Przy tym samym napięciu $U$ mamy $\frac{E_{k,\alpha}}{E_{k,p}} = \frac{q_\alpha}{q_p} = \frac{2e}{e} = 2$.'
  - question: 'Dwa ładunki różnoimienne $+q$ oraz $-q$ oddalono od siebie z odległości $r_1$ do większej odległości $r_2 > r_1$. Jak zmieniła się energia potencjalna elektrostatyczna $E_p$ tego układu (przy $E_p(\infty) = 0$)?'
    options:
      - text: 'Zmalała, ponieważ odległość $r$ w mianowniku wzrosła.'
        feedback: 'Uwaga na znak minus! Energia przyciągających się ładunków jest UJEMNA ($E_p = -k_e\frac{q^2}{r} < 0$). Gdy $r$ rośnie, liczba ujemna zbliża się do zera (np. z $-10\ \text{J}$ do $-5\ \text{J}$), czyli ROŚNIE!'
      - text: 'Pozostała bez zmian, bo suma ładunków wynosi zero.'
        feedback: 'We wzorze na energię potencjalną stoi iloczyn $q_1 q_2 = -q^2$, a nie suma $q_1 + q_2$.'
      - text: 'Zmieniła znak z ujemnego na dodatni.'
        feedback: 'Dla ładunków różnoimiennych iloczyn $q_1 q_2$ jest ujemny w każdej skończonej odległości, więc $E_p$ pozostaje ujemna (dąży do $0$ od dołu).'
      - text: 'Wzrosła (stała się mniej ujemna, bliższa zeru), ponieważ trzeba było wykonać dodatnią pracę zewnętrzną przeciw sile przyciągania.'
        correct: true
    explanation: 'Dla ładunków różnoimiennych $E_p(r) = -k_e \frac{q^2}{r} < 0$. Oddalanie ich od siebie wymaga wykonania dodatniej pracy zewnętrznej, więc energia potencjalna rośnie (np. od $-8\ \text{J}$ do $-4\ \text{J}$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Pole zachowawcze i energia potencjalna:** praca sił pola elektrostatycznego nie zależy od kształtu toru. Energia potencjalna dwóch ładunków punktowych w próżni (przy $E_p(\infty) = 0$) wynosi $E_p = k_e\frac{q_1 q_2}{r}$ – dodatnia dla ładunków jednoimiennych (odpychanie) i ujemna dla różnoimiennych (przyciąganie).
  - **Skalarny potencjał i powierzchnie ekwipotencjalne:** $V = \frac{E_p}{q}\ [\text{V} = \text{J/C}]$; dla ładunku punktowego $V = k_e\frac{Q}{r}$ (ze znakiem $Q$), a potencjały wielu źródeł dodajemy algebraicznie ($V = V_1 + V_2 + \dots$). Powierzchnie ekwipotencjalne są zawsze prostopadłe do linii $\vec{E}$, wzdłuż nich praca wynosi zero, a wektor $\vec{E}$ wskazuje kierunek spadku potencjału.
  - **Napięcie, praca i pole jednorodne:** $U_{AB} = V_A - V_B$, praca sił pola $W_{\text{pola},\, A\to B} = q(V_A - V_B) = -\Delta E_p$, a praca siły zewnętrznej $W_{\text{zewn},\, A\to B} = q(V_B - V_A) = +\Delta E_p$. W polu jednorodnym $U = E \cdot d$, skąd $1\ \text{V/m} = 1\ \text{N/C}$.
  - **Przyspieszanie cząstek i elektronowolt:** cząstka ruszająca ze spoczynku zyskuje energię kinetyczną $E_k = |q| U = \frac{1}{2} m v^2$. Jednostka energii mikroświata to $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$ ($1\ \text{keV} = 10^3\ \text{eV}$, $1\ \text{MeV} = 10^6\ \text{eV}$).
```
