---
title: "Alkany i cykloalkany: rzędowość atomów węgla, spalanie i mechanizm substytucji rodnikowej"
requirements: ["XIII.1", "XIII.2"]
minutes: 45
status: recenzja
goals:
  - nazwiesz zgodnie z zasadami IUPAC rozgałęzione alkany oraz cykloalkany i narysujesz ich wzory półstrukturalne oraz szkieletowe,
  - wyznaczysz rzędowość (I-, II-, III- i IV-rzędowość) każdego atomu węgla w cząsteczce węglowodoru,
  - zapiszesz ogólne i szczegółowe równania spalania całkowitego oraz niecałkowitego alkanów i cykloalkanów oraz wykonasz na ich podstawie obliczenia stechiometryczne,
  - wyjaśnisz trójstopniowy mechanizm substytucji rodnikowej ($S_R$) i przewidzisz główny produkt monobromowania lub monochlorowania na podstawie trwałości rodników.
keywords: [alkany, cykloalkany, rzędowość atomów węgla, spalanie całkowite, spalanie niecałkowite, substytucja rodnikowa, inicjacja, propagacja, terminacja, trwałość rodników, selektywność bromowania]
---

## Dlaczego „parafiny” reagują dopiero pod wpływem światła?

Dawni chemicy nazywali alkany **parafinami** (od łac. *parum affinis* – „o małym powinowactwie”), ponieważ w temperaturze pokojowej i w ciemności pozostają obojętne wobec mocnych kwasów, stężonych zasad, wody bromowej, a nawet silnych utleniaczy, takich jak zakwaszony $\text{KMnO}_4$. Wystarczy jednak wpuścić mieszaninę metanu i chloru do oświetlonej promieniowaniem UV probówki, aby reakcja ruszyła z siłą wybuchu. Co sprawia, że tak „leniwe” cząsteczki nagle ulegają gwałtownej przemianie i dlaczego bromowanie izobutanu daje prawie jeden produkt, choć w cząsteczce znajduje się aż dziewięć równoważnych atomów wodoru przy końcowych atomach węgla?

```recap
title: Zanim zaczniesz – odśwież fundamenty
prompt: Jeśli potrzebujesz powtórzyć zasady nazewnictwa IUPAC, izomerię konstytucyjną lub budowę najprostszych alkanów, zajrzyj do poniższych kart.
tabs:
  - label: Podstawy alkanów
    text: 'Alkany to węglowodory nasycone o wzorze ogólnym $\text{C}_n\text{H}_{2n+2}$, w których między atomami węgla występują wyłącznie wiązania pojedyncze $\sigma$.'
    link: /lekcja/pp2025-sp-8-chemia/alkany-budowa-i-modele
    linkLabel: Wróć do lekcji o budowie i modelach alkanów
  - label: Nazewnictwo IUPAC
    text: 'Nazwę tworzymy od najdłuższego łańcucha głównego, numerując atomy węgla tak, aby zbiór lokantów podstawników był jak najmniejszy, a podstawniki wymieniamy alfabetycznie.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/nazewnictwo-systematyczne-i-zwyczajowe
    linkLabel: Odśwież reguły nazewnictwa systematycznego
  - label: Izomeria konstytucyjna
    text: 'Począwszy od butanu ($\text{C}_4\text{H}_{10}$), ten sam wzór sumaryczny odpowiada różnym izomerom szkieletowym – o odmiennych temperaturach wrzenia i innej rzędowości atomów węgla.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: Przypomnij sobie izomerię konstytucyjną
  - label: Spalanie alkanów
    text: 'Zależnie od dostępu tlenu alkany spalają się do $\text{CO}_2$ i $\text{H}_2\text{O}$ (spalanie całkowite) albo do $\text{CO}$ lub sadzy $\text{C}$ (spalanie niecałkowite).'
    link: /lekcja/pp2025-sp-8-chemia/spalanie-alkanow
    linkLabel: Przypomnij sobie podstawy spalania alkanów
```

## Budowa i nazewnictwo alkanów oraz cykloalkanów

W cząsteczkach alkanów (łańcuchowych węglowodorów nasyconych o wzorze ogólnym $\text{C}_n\text{H}_{2n+2}$) wszystkie atomy węgla przyjmują **hybrydyzację $sp^3$**. Cztery orbitale zhybrydyzowane tworzą wiązania pojedyncze typu $\sigma$ skierowane ku narożom czworościanu foremnego, więc kąty między wiązaniami wynoszą około $109{,}5^\circ$. Dzięki swobodnemu obrotowi wokół wiązań pojedynczych $\text{C}-\text{C}$ łańcuch nie jest sztywną prostą linią, lecz układa się w przestrzenny zygzak.

**Cykloalkany** są węglowodorami nasyconymi o łańcuchu zamkniętym w pierścień (monocykliczne mają wzór ogólny $\text{C}_n\text{H}_{2n}$, dla $n \ge 3$ – taki sam jak izomeryczne z nimi alkeny!). W cyklopropanie ($\text{C}_3\text{H}_6$) i cyklobutanie ($\text{C}_4\text{H}_8$) kąty w pierścieniu odbiegają znacznie od idealnych $109{,}5^\circ$, co wywołuje naprężenia kątowe. Dopiero pięcio- i sześcioczłonowe pierścienie (cyklopentan i cykloheksan w pofałdowanej konformacji krzesłowej) są niemal wolne od naprężeń.

```scene
model: chemia/alkany-i-alkohole
title: Od metanu do butanu – wzór i model przestrzenny
caption: 'Suwak dokłada kolejne grupy –CH₂–. Przełącz zapis, żeby porównać płaski wzór strukturalny z modelem kulkowo-pręcikowym (kąty ok. 109,5°).'
height: 460
controls:
  - { id: n, label: Liczba atomów węgla (n), type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: widok
    label: Zapis
    type: choice
    options: [{ value: wzor, label: wzór strukturalny }, { value: model, label: model kulkowo-pręcikowy }]
steps:
  - title: Metan – czworościan
    text: 'W modelu kulkowo-pręcikowym metan to czworościan foremny: atom węgla $sp^3$ tworzy cztery wiązania $\sigma$, a kąty $\text{H}-\text{C}-\text{H}$ wynoszą $109{,}5^\circ$.'
    state: { n: 1, widok: model, liczenie: false }
  - title: Propan – atomy węgla różnej rzędowości
    text: 'Środkowy atom węgla łączy się z dwoma atomami węgla (jest II-rzędowy), a dwa skrajne – z jednym (są I-rzędowe).'
    state: { n: 3, widok: wzor, liczenie: false }
    focus: atom-c
  - title: Zygzak łańcucha
    text: 'W butanie wiązania $\text{C}-\text{C}$ układają się w przestrzenny zygzak – stąd wzór szkieletowy w postaci łamanej. Płaski wzór strukturalny z kątami prostymi to tylko umowa zapisu.'
    state: { n: 4, widok: model, liczenie: false }
  - title: Twoja kolej
    text: 'Przełącz butan na wzór strukturalny i wskaż atomy węgla I- i II-rzędowe. Ile atomów wodoru jest przy każdym z nich?'
    state: { n: 4, widok: wzor, liczenie: false }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Atomy o hybrydyzacji $sp^3$ – każdy tworzy dokładnie cztery wiązania pojedyncze $\sigma$.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Tworzą słabo spolaryzowane wiązania $\text{C}-\text{H}$, które w reakcji $S_R$ ulegają homolitycznemu rozrywaniu.'
  - id: wiazania
    name: Wiązania pojedyncze
    text: 'Silne wiązania $\sigma$ ($\text{C}-\text{C}$ oraz $\text{C}-\text{H}$) – stąd mała reaktywność alkanów w temperaturze pokojowej.'
  - id: wzor-polstrukturalny
    name: Wzór półstrukturalny
    text: 'Grupy $-\text{CH}_3$, $-\text{CH}_2-$, $>\text{CH}-$ i $>\text{C}<$ od razu zdradzają rzędowość atomów węgla.'
```

### Zasady nazewnictwa rozgałęzionych alkanów i cykloalkanów (IUPAC)

1. **Wybór łańcucha głównego:** znajdź najdłuższy ciągły łańcuch atomów węgla. Jeśli istnieją dwa lub więcej łańcuchy tej samej maksymalnej długości, wybierz ten, który ma **więcej podstawników** (rozgałęzień).
2. **Numeracja łańcucha:** ponumeruj łańcuch główny od tego końca, od którego lokant pierwszego napotkanego podstawnika jest mniejszy. Przy remisie porównuj kolejne lokanty w pierwszym punkcie różnicy (np. zbiór `2,3,5` wygrywa z `2,4,5`), a gdy zbiory lokantów z obu końców są identyczne, niższy numer dostaje podstawnik wcześniejszy **alfabetycznie** (np. *etyl* przed *metylem*).
3. **Kolejność alfabetyczna i przedrostki krotności:** podstawniki wymieniamy alfabetycznie, **pomijając** przedrostki krotności (*di-*, *tri-*, *tetra-*), więc np. **etylo** stoi przed **dimetylo** (bo porównujemy *e* z *m*!).
4. **Cykloalkany:** przed nazwą alkanu dodajemy przedrostek **cyklo-** (np. cyklopentan, cykloheksan). Jeśli w pierścieniu jest jeden podstawnik, lokantu `1` nie podajemy (np. *metylocykloheksan*). Przy dwóch lub więcej podstawnikach numerujemy pierścień tak, aby uzyskać najniższy zbiór lokantów (np. *1-etylo-3-metylocyklopentan*). Gdy łańcuch boczny ma więcej atomów węgla niż pierścień, pierścień traktujemy jako podstawnik (*cykloalkilowy*, np. *1-cyklobutylopentan*).

## Rzędowość atomów węgla

Jednym z najważniejszych pojęć, które wraca na każdym kroku chemii organicznej (zarówno przy substytucji rodnikowej, jak i później przy alkoholach), jest **rzędowość atomu węgla**.

```callout
kind: definicja
title: Rzędowość atomu węgla w węglowodorach
text: |
  **Rzędowość atomu węgla** oznacza liczbę **innych atomów węgla**, z którymi dany atom węgla jest bezpośrednio połączony wiązaniem chemicznym. Wyróżniamy atomy węgla:
  - **pierwszorzędowe ($1^\circ$, I-rz.)** – połączone z **1** atomem węgla (w alkanach: grupy $-\text{CH}_3$);
  - **drugorzędowe ($2^\circ$, II-rz.)** – połączone z **2** atomami węgla (w alkanach: grupy $-\text{CH}_2-$);
  - **trzeciorzędowe ($3^\circ$, III-rz.)** – połączone z **3** atomami węgla (w alkanach: grupy $>\text{CH}-$);
  - **czwartorzędowe ($4^\circ$, IV-rz.)** – połączone z **4** atomami węgla (w alkanach: grupy $>\text{C}<$, brak atomów H!).
```

```callout
kind: uwaga
title: 'Pułapka maturalna: rzędowość w metanie i atomy wodoru przy węglu IV-rz.'
text: 'Atom węgla w metanie ($\text{CH}_4$) nie łączy się z żadnym innym atomem węgla – określa się go jako **zerorzędowy** (w zadaniach CKE czasem umownie zaliczany do I-rzędowych, choć precyzyjnie ma rzędowość $0$). Pamiętaj też, że **czwartorzędowy atom węgla ($4^\circ$) nie ma ani jednego atomu wodoru**, więc nigdy nie ulega substytucji rodnikowej wodoru!'
```

| Typ atomu węgla w alkanie | Grupa strukturalna | Liczba sąsiadów C | Liczba atomów H | Przykład obecności |
|---|---|---|---|---|
| **I-rzędowy ($1^\circ$)** | $-\text{CH}_3$ | $1$ | $3$ | końce każdego łańcucha (np. oba C w etanie) |
| **II-rzędowy ($2^\circ$)** | $-\text{CH}_2-$ | $2$ | $2$ | środkowy C w propanie, wszystkie 6 atomów C w cykloheksanie |
| **III-rzędowy ($3^\circ$)** | $>\text{CH}-$ | $3$ | $1$ | C-2 w 2-metylopropanie (izobutanie) |
| **IV-rzędowy ($4^\circ$)** | $>\text{C}<$ | $4$ | $0$ | C-2 w 2,2-dimetylopropanie (neopentanie) |

```derivation
title: Przykład 1 – Nazwa IUPAC i analiza rzędowości atomów węgla w izooktanie
intro: 'Wyznacz nazwę systematyczną oraz liczbę atomów węgla poszczególnych rzędowości w cząsteczce izooktanu o wzorze półstrukturalnym $\text{CH}_3-\text{C}(\text{CH}_3)_2-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_3$.'
steps:
  - label: Krok 1 – Wybór najdłuższego łańcucha i numeracja
    text: 'Najdłuższy łańcuch główny ma $5$ atomów węgla (rdzeń: *pentan*). Numerujemy od lewej, aby otrzymać zbiór lokantów `2,2,4` zamiast `2,4,4`.'
    eq: '\overset{1}{\text{CH}}_3-\overset{2}{\text{C}}(\text{CH}_3)_2-\overset{3}{\text{CH}}_2-\overset{4}{\text{CH}}(\text{CH}_3)-\overset{5}{\text{CH}}_3'
    op: 'Zapisujemy nazwę systematyczną z trzema podstawnikami metylowymi'
    why: 'Zbiór lokantów `2,2,4` jest mniejszy w drugim punkcie różnicy niż `2,4,4` ($2 < 4$).'
  - label: Krok 2 – Zliczenie atomów węgla każdej rzędowości
    text: 'Sprawdzamy, z iloma innymi atomami węgla łączy się każdy z $8$ atomów C w cząsteczce.'
    eq: '\text{I-rz.: } 5\ (\text{grupy } -\text{CH}_3), \quad \text{II-rz.: } 1\ (\text{C-3}), \quad \text{III-rz.: } 1\ (\text{C-4}), \quad \text{IV-rz.: } 1\ (\text{C-2})'
    op: 'Sprawdzamy bilans liczby atomów węgla i wodoru'
  - eq: 'n(\text{C}) = 5 + 1 + 1 + 1 = 8, \quad n(\text{H}) = 5 \cdot 3 + 1 \cdot 2 + 1 \cdot 1 + 1 \cdot 0 = 18 \implies \text{C}_8\text{H}_{18}'
final: '\text{2,2,4-trimetylopentan: } 5 \times \text{I-rz.},\ 1 \times \text{II-rz.},\ 1 \times \text{III-rz.},\ 1 \times \text{IV-rz.}'
```

## Reakcje spalania alkanów i cykloalkanów

Alkany są bardzo dobrymi paliwami, ponieważ ich spalanie jest silnie **egzoenergetyczne** ($\Delta H < 0$). Na maturze rozszerzonej musisz biegle zapisywać zarówno równania dla konkretnych węglowodorów, jak i **równania ogólne** (niezastąpione przy wyznaczaniu wzoru nieznanego alkanu z objętości produktów spalania!).

Dla dowolnego alkanu $\text{C}_n\text{H}_{2n+2}$:

1. **Spalanie całkowite** (nadmiar tlenu; produkty: $\text{CO}_2$ i $\text{H}_2\text{O}$):

$$
\text{C}_n\text{H}_{2n+2} + \frac{3n + 1}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + (n + 1)\,\text{H}_2\text{O}
$$

(Aby uniknąć współczynnika ułamkowego dla parzystych $n$, mnożymy całe równanie przez $2$: $2\,\text{C}_n\text{H}_{2n+2} + (3n + 1)\,\text{O}_2 \to 2n\,\text{CO}_2 + (2n + 2)\,\text{H}_2\text{O}$.)

2. **Spalanie niecałkowite do tlenku węgla(II)** (ograniczony dostęp tlenu; produkty: $\text{CO}$ i $\text{H}_2\text{O}$):

$$
\text{C}_n\text{H}_{2n+2} + \frac{2n + 1}{2}\,\text{O}_2 \longrightarrow n\,\text{CO} + (n + 1)\,\text{H}_2\text{O}
$$

3. **Spalanie niecałkowite do węgla (sadzy)** (bardzo mały dostęp tlenu; produkty: $\text{C}$ i $\text{H}_2\text{O}$):

$$
\text{C}_n\text{H}_{2n+2} + \frac{n + 1}{2}\,\text{O}_2 \longrightarrow n\,\text{C} + (n + 1)\,\text{H}_2\text{O}
$$

Zwróć uwagę na bardzo przydatną zależność dla spalania całkowitego: w alkanach zawsze powstaje **więcej moli wody niż dwutlenku węgla** ($n(\text{H}_2\text{O}) - n(\text{CO}_2) = n(\text{alkanu})$)! Natomiast dla cykloalkanów ($\text{C}_n\text{H}_{2n}$) stosunek molowy $\frac{n(\text{CO}_2)}{n(\text{H}_2\text{O})}$ wynosi dokładnie $1:1$, a spalanie całkowite opisuje wzór:

$$
\text{C}_n\text{H}_{2n} + \frac{3n}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + n\,\text{H}_2\text{O}
$$

```derivation
title: Przykład 2 – Wyznaczanie wzoru alkanu ze spalania całkowitego
intro: 'W wyniku całkowitego spalania $2{,}24\ \text{dm}^3$ (warunki normalne) gazowego alkanu otrzymano $17{,}6\ \text{g}$ tlenku węgla(IV). Wyznacz wzór sumaryczny tego alkanu i oblicz objętość tlenu (w warunkach normalnych) zużytą w tej reakcji.'
task: 'V(\text{C}_n\text{H}_{2n+2}) = 2{,}24\ \text{dm}^3,\ m(\text{CO}_2) = 17{,}6\ \text{g} \implies \text{wzór alkanu i } V(\text{O}_2)'
idea: 'Przelicz objętość alkanu i masę $\text{CO}_2$ na liczbę moli; stosunek $n(\text{CO}_2)/n(\text{alkanu})$ daje wprost indeks $n$, z którego odczytasz współczynnik przy $\text{O}_2$.'
steps:
  - eq: 'n(\text{alkanu}) = \frac{2{,}24\ \text{dm}^3}{22{,}4\ \text{dm}^3/\text{mol}} = 0{,}10\ \text{mol}'
    op: 'Obliczamy liczbę moli powstałego $\text{CO}_2$ ($M_{\text{CO}_2} = 44{,}0\ \text{g/mol}$)'
  - eq: 'n(\text{CO}_2) = \frac{17{,}6\ \text{g}}{44{,}0\ \text{g/mol}} = 0{,}40\ \text{mol}'
    op: 'Wyznaczamy liczbę atomów węgla $n$ w cząsteczce alkanu z równania ogólnego'
    why: 'Z równania $\text{C}_n\text{H}_{2n+2} + \frac{3n+1}{2}\,\text{O}_2 \to n\,\text{CO}_2 + (n+1)\,\text{H}_2\text{O}$ wynika, że $1\ \text{mol}$ alkanu daje dokładnie $n\ \text{moli}$ $\text{CO}_2$.'
  - eq: 'n = \frac{n(\text{CO}_2)}{n(\text{alkanu})} = \frac{0{,}40\ \text{mol}}{0{,}10\ \text{mol}} = 4 \implies \text{C}_4\text{H}_{10}'
    op: 'Zapisujemy zbilansowane równanie spalania butanu (lub izobutanu)'
  - eq: '2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \longrightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}'
    op: 'Obliczamy liczbę moli i objętość zużytego tlenu'
  - eq: 'n(\text{O}_2) = \frac{13}{2} \cdot 0{,}10\ \text{mol} = 0{,}65\ \text{mol}'
    op: 'Mnożymy przez objętość molową gazu w warunkach normalnych'
  - eq: 'V(\text{O}_2) = 0{,}65\ \text{mol} \cdot 22{,}4\ \text{dm}^3/\text{mol} = 14{,}56\ \text{dm}^3'
final: '\text{C}_4\text{H}_{10}, \quad V(\text{O}_2) = 14{,}56\ \text{dm}^3'
result: 'Szukany alkan to butan lub 2-metylopropan ($\text{C}_4\text{H}_{10}$), a do jego spalenia zużyto $14{,}56\ \text{dm}^3$ tlenu.'
```

## Substytucja rodnikowa (SR) – mechanizm łańcuchowy krok po kroku

Charakterystyczną reakcją alkanów i cykloalkanów (oprócz spalania) jest **substytucja rodnikowa ($S_R$)**, czyli podstawienie atomu (lub atomów) wodoru atomami chloru albo bromu pod wpływem światła ($h\nu$, promieniowania UV) lub wysokiej temperatury ($T > 300\ ^\circ\text{C}$).

Na przykład sumaryczne równanie monochlorowania metanu zapisujemy:

$$
\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} + \text{HCl}
$$

(Z nadmiarem chloru substytucja biegnie dalej aż do $\text{CH}_2\text{Cl}_2$, $\text{CHCl}_3$ i $\text{CCl}_4$; w warunkach laboratoryjnych powstaje więc mieszanina pochodnych, a dominację monopodstawienia uzyskuje się przy dużym nadmiarze alkanu.)

Dlaczego potrzebne jest światło? Cząsteczka alkanu jest niepolarna, nie ma wiązań $\pi$ ani wolnych par elektronowych. Aby ruszyć reakcję, trzeba najpierw rozerwać **homolitycznie** (po jednym elektronie dla każdego atomu) stosunkowo słabe wiązanie $\text{Cl}-\text{Cl}$ lub $\text{Br}-\text{Br}$, tworząc niezwykle reaktywne **wolne rodniki** – drobiny z niesparowanym elektronem walencyjnym (oznaczanym kropką: $\text{Cl}^\bullet$).

Najpierw zobacz, co dzieje się z elektronami w każdym etapie – kropki na rysunku to elektrony.

```scene
model: chemia/substytucja-rodnikowa
title: Chlorowanie metanu – łańcuch rodnikowy
caption: 'Model drobinowy (płasko, umownie): niebieskie kropki to elektrony – dwie między atomami to para wiążąca, jedna przy atomie to niesparowany elektron rodnika. Na dole schemat cyklu propagacji.'
height: 500
markers: false
params: { widok: mechanizm, etap: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: inicjacja }, { value: 1, label: propagacja 2a }, { value: 2, label: propagacja 2b }, { value: 3, label: terminacja }]
steps:
  - title: Inicjacja – światło rozrywa Cl–Cl
    text: 'Foton $h\nu$ rozrywa wiązanie $\text{Cl}-\text{Cl}$ tak, że każdy atom zabiera po jednym elektronie wspólnej pary. Powstają dwa rodniki $\text{Cl}^\bullet$ – atomy z niesparowanym elektronem.'
    state: { etap: 0 }
    focus: rodnik
  - title: Propagacja 2a – oderwanie atomu H
    text: 'Rodnik $\text{Cl}^\bullet$ odrywa od metanu atom wodoru razem z jednym elektronem wiązania $\text{C}-\text{H}$. Powstaje $\text{HCl}$, a drugi elektron zostaje przy węglu: to rodnik $\text{CH}_3^\bullet$. Rodnik $\text{H}^\bullet$ nie powstaje.'
    state: { etap: 1 }
    focus: elektrony
  - title: Propagacja 2b – odtworzenie Cl•
    text: 'Rodnik $\text{CH}_3^\bullet$ odrywa jeden atom z cząsteczki $\text{Cl}_2$. Powstaje chlorometan i nowy rodnik $\text{Cl}^\bullet$, który wraca do etapu 2a.'
    state: { etap: 2 }
    focus: cykl
  - title: Łańcuch
    text: 'Etapy 2a i 2b zamykają się w cykl: każdy obieg daje cząsteczkę $\text{CH}_3\text{Cl}$ i oddaje rodnik do następnego obiegu. Dlatego jeden foton może zapoczątkować tysiące obiegów.'
    state: { etap: 2 }
    focus: cykl
  - title: Terminacja
    text: 'Gdy spotkają się dwa rodniki, ich niesparowane elektrony tworzą wspólną parę – powstaje trwała cząsteczka i łańcuch gaśnie.'
    state: { etap: 3 }
    focus: rodnik
  - title: Twoja kolej
    text: 'Przełącz etap 2a i policz elektrony przy atomie węgla przed reakcją i po niej. Ile jest par wiążących, a ile niesparowanych elektronów?'
    state: { etap: 1 }
parts:
  - id: elektrony
    name: Elektrony
    text: 'Para wiążąca to dwie kropki między atomami. W rozpadzie homolitycznym każdy atom zabiera jedną z nich.'
  - id: rodnik
    name: Rodnik
    text: 'Atom albo grupa atomów z niesparowanym elektronem – bardzo reaktywna, elektrycznie obojętna.'
  - id: rownanie
    name: Równanie etapu
    text: 'Kropka przy symbolu oznacza niesparowany elektron, np. $\text{Cl}^\bullet$, $\text{CH}_3^\bullet$.'
  - id: cykl
    name: Cykl propagacji
    text: 'Rodnik zużyty w jednym etapie odtwarza się w drugim – stąd reakcja łańcuchowa.'
```

```steps
title: Trzy etapy mechanizmu substytucji rodnikowej (na przykładzie chlorowania metanu)
steps:
  - icon: '1'
    title: 'Inicjacja (zapoczątkowanie łańcucha)'
    text: 'Kwant światła UV ($h\nu$) rozrywa homolitycznie wiązanie $\text{Cl}-\text{Cl}$ (najsłabsze w układzie: $243\ \text{kJ/mol}$ wobec $439\ \text{kJ/mol}$ dla $\text{C}-\text{H}$): $\text{Cl}-\text{Cl} \xrightarrow{h\nu} 2\,\text{Cl}^\bullet$. Powstają dwa bardzo reaktywne rodniki chlorowe.'
  - icon: '2'
    title: 'Propagacja (rozwijanie łańcucha) – krok 2a'
    text: 'Rodnik chlorowy zderza się z cząsteczką metanu i odrywa atom wodoru (razem z jednym elektronem), tworząc cząsteczkę $\text{HCl}$ oraz rodnik metylowy: $\text{CH}_4 + \text{Cl}^\bullet \longrightarrow \text{CH}_3^\bullet + \text{HCl}$. Uwaga: tu NIE powstaje rodnik $\text{H}^\bullet$!'
  - icon: '3'
    title: 'Propagacja – krok 2b (zamknięcie cyklu)'
    text: 'Rodnik metylowy atakuje kolejną cząsteczkę $\text{Cl}_2$, tworząc chlorometan i odtwarzając nowy rodnik chlorowy: $\text{CH}_3^\bullet + \text{Cl}_2 \longrightarrow \text{CH}_3\text{Cl} + \text{Cl}^\bullet$. Odtworzony $\text{Cl}^\bullet$ wraca do kroku 2a – pojedynczy foton potrafi wywołać tysiące takich cykli!'
  - icon: '4'
    title: 'Terminacja (zakończenie łańcucha)'
    text: 'Łańcuch gaśnie, gdy dwa wolne rodniki zderzą się i połączą w trwałą cząsteczkę (bez tworzenia nowych rodników): $\text{Cl}^\bullet + \text{Cl}^\bullet \to \text{Cl}_2$, $\text{CH}_3^\bullet + \text{Cl}^\bullet \to \text{CH}_3\text{Cl}$ oraz $\text{CH}_3^\bullet + \text{CH}_3^\bullet \to \text{CH}_3-\text{CH}_3$ (śladowe ilości etanu są doświadczalnym dowodem na mechanizm rodnikowy!).'
done: Znam wszystkie trzy etapy mechanizmu SR!
```

```callout
kind: zapamietaj
title: Kluczowa zasada zapisu propagacji na maturze!
text: 'W etapie propagacji **nigdy nie pisz wolnego rodnika wodorowego $\text{H}^\bullet$**! Równanie $\text{CH}_4 + \text{Cl}^\bullet \to \text{CH}_3\text{Cl} + \text{H}^\bullet$ jest energetycznie niemożliwe i dyskwalifikowane w kluczu CKE. Rodnik chlorowca ZAWSZE odrywa atom wodoru do cząsteczki $\text{HX}$, pozostawiając rodnik alkilowy $\text{R}^\bullet$.'
```

## Trwałość rodników i selektywność bromowania oraz chlorowania

Co się dzieje, gdy chlorujemy lub bromujemy alkan zawierający atomy węgla o różnej rzędowości – na przykład propan ($\text{CH}_3-\text{CH}_2-\text{CH}_3$) albo 2-metylopropan? Teoretycznie podstawieniu może ulec atom wodoru przy węglu I-rz., II-rz. lub III-rz. O tym, który produkt powstanie w przewadze (jako **produkt główny**), decyduje **trwałość przejściowego rodnika alkilowego**:

$$
\text{rodnik } 3^\circ \ (\text{R}_3\text{C}^\bullet) \ > \ \text{rodnik } 2^\circ \ (\text{R}_2\text{CH}^\bullet) \ > \ \text{rodnik } 1^\circ \ (\text{RCH}_2^\bullet) \ > \ \text{rodnik metylowy } (\text{CH}_3^\bullet)
$$

Dlaczego rodnik trzeciorzędowy jest najtrwalszy? Grupy alkilowe wywierają efekt elektronodonorowy (indukcyjny $+I$ i hiperkoniugację), rozpraszając niedobór elektronowy atomu węgla z niesparowanym elektronem. Oznacza to, że najłatwiej (najmniejszym kosztem energii) odrywa się atom wodoru od **trzeciorzędowego**, trudniej od **drugorzędowego**, a najtrudniej od **pierwszorzędowego** atomu węgla!

```scene
model: chemia/substytucja-rodnikowa
title: Ile którego produktu – chlor kontra brom
caption: 'Kolor atomów H odpowiada rzędowości atomu węgla, przy którym siedzą. Udział produktu = liczba atomów H danego typu × reaktywność jednego atomu H (wartości z tabeli poniżej), podzielone przez sumę.'
height: 520
markers: false
params: { widok: selektywnosc, alkan: propan, halogen: Cl }
controls:
  - id: alkan
    label: Alkan
    type: choice
    options: [{ value: propan, label: propan }, { value: 2-metylopropan, label: 2-metylopropan }]
  - id: halogen
    label: Halogen
    type: choice
    options: [{ value: Cl, label: 'Cl₂' }, { value: Br, label: 'Br₂' }]
steps:
  - title: Propan – dwa rodzaje atomów H
    text: 'Przy dwóch atomach węgla I-rzędowych jest 6 atomów H, przy jednym II-rzędowym – tylko 2. Gdyby każdy atom H reagował tak samo, przeważałby 1-chloropropan.'
    state: { alkan: propan, halogen: Cl, wyniki: false }
    focus: atomy-h
  - title: Chlorowanie – statystyka kontra trwałość rodnika
    text: 'Atom H przy węglu II-rzędowym jest ok. 3,8 raza bardziej reaktywny, ale jest ich 3 razy mniej. Wynik: mieszanina z niewielką przewagą 2-chloropropanu.'
    state: { alkan: propan, halogen: Cl }
    focus: udzialy
  - title: Bromowanie – prawie jeden produkt
    text: 'Rodnik $\text{Br}^\bullet$ jest dużo bardziej wybiórczy: atom H przy węglu II-rzędowym reaguje ok. 82 razy chętniej. Mimo przewagi liczebnej atomów H przy węglach I-rzędowych powstaje prawie wyłącznie 2-bromopropan.'
    state: { alkan: propan, halogen: Br }
    focus: udzialy
  - title: 2-metylopropan i chlor
    text: 'Dziewięć atomów H przy węglach I-rzędowych i jeden przy węglu III-rzędowym. Przy chlorowaniu liczba atomów H wygrywa: przeważa 1-chloro-2-metylopropan.'
    state: { alkan: 2-metylopropan, halogen: Cl }
    focus: produkt-glowny
  - title: Twoja kolej
    text: 'Przełącz na brom. Przewidź, który produkt przeważy przy bromowaniu 2-metylopropanu, a potem porównaj z przykładem 3.'
    state: { alkan: 2-metylopropan, halogen: Br, wyniki: false }
parts:
  - id: czasteczka
    name: Szkielet węglowy
    text: 'Rzędowość atomu węgla: liczba atomów węgla, z którymi jest bezpośrednio połączony.'
  - id: atomy-h
    name: Atomy wodoru
    text: 'Każdy może zostać oderwany przez rodnik halogenu. Liczy się, ile ich jest i przy jakim atomie węgla siedzą.'
  - id: udzialy
    name: Udział produktów
    text: 'Liczba atomów H × reaktywność jednego atomu H, przeliczone na procenty.'
  - id: produkt-glowny
    name: Produkt główny
    text: 'Produkt o największym udziale w mieszaninie.'
```

| Reakcja $S_R$ | Reaktywność | Selektywność ($3^\circ : 2^\circ : 1^\circ$ na 1 atom H) | Skutek syntetyczny (na maturze!) |
|---|---|---|---|
| **Chlorowanie ($\text{Cl}_2, h\nu$)** | bardzo duża (szybka, egzoenergetyczna) | niska (ok. $5 : 3{,}8 : 1$) | Powstaje wyraźna mieszanina izomerów; produkt podstawienia przy węglu wyższej rzędowości często przeważa, ale czynnik statystyczny (liczba atomów H) ma duże znaczenie! |
| **Bromowanie ($\text{Br}_2, h\nu$)** | mniejsza (wolniejsza) | bardzo wysoka (ok. $1600 : 82 : 1$) | Reakcja niemal **regioselektywna**: praktycznie wyłącznie ($> 90\%$–$99\%$) podstawienie przy atomie węgla **najwyższej rzędowości** (III-rz., a przy jego braku II-rz.)! |

```callout
kind: wskazowka
title: 'Dlaczego w ciągach przemian wybieramy bromowanie zamiast chlorowania?'
text: 'Jeśli w zadaniu maturalnym musisz przekształcić alkan (np. propan albo 2-metylopropan) w jedną konkretną halogenopochodną (np. 2-bromopropan lub 2-bromo-2-metylopropan), **wybierz reakcję z $\text{Br}_2$ wobec światła ($h\nu$)**! Dzięki ogromnej selektywności bromu produkt podstawienia przy węglu najwyższej rzędowości powstaje z niemal 100-procentową przewagą. Z kolei przy symetrycznych cząsteczkach (np. etan, cyklopentan, cykloheksan, 2,2-dimetylopropan) wszystkie atomy H są równocenne i powstaje tylko jedna monopodstawiona pochodna.'
```

```derivation
title: Przykład 3 – Monobromowanie 2-metylopropanu (izobutanu)
intro: 'Przewidź produkt główny i produkt uboczny monobromowania 2-metylopropanu pod wpływem światła oraz zapisz oba etapy propagacji prowadzące do produktu głównego.'
steps:
  - label: Krok 1 – Analiza rzędowości atomów węgla z wodorem
    text: 'W 2-metylopropanie mamy trzy równoważne grupy $-\text{CH}_3$ (razem $9$ atomów H przy węglach I-rz.) oraz jeden atom H przy węglu III-rz. (C-2).'
    eq: '(\text{CH}_3)_3\text{CH} \quad \text{ma } 9\text{ atomów H } (1^\circ)\ \text{i } 1\text{ atom H } (3^\circ)'
    op: 'Porównujemy trwałość możliwych rodników przejściowych'
    why: 'Rodnik trzeciorzędowy $(\text{CH}_3)_3\text{C}^\bullet$ jest znacznie trwalszy niż rodnik pierwszorzędowy $(\text{CH}_3)_2\text{CH}-\text{CH}_2^\bullet$, a bromowanie jest wysoce selektywne.'
  - label: Krok 2 – Etapy propagacji dla produktu głównego
    text: 'Rodnik bromowy niemal wyłącznie odrywa jedyny atom wodoru przy węglu trzeciorzędowym.'
    eq: '(\text{CH}_3)_3\text{CH} + \text{Br}^\bullet \longrightarrow (\text{CH}_3)_3\text{C}^\bullet + \text{HBr}'
    op: 'Rodnik tert-butylowy reaguje z cząsteczką bromu'
  - eq: '(\text{CH}_3)_3\text{C}^\bullet + \text{Br}_2 \longrightarrow (\text{CH}_3)_3\text{C}-\text{Br} + \text{Br}^\bullet'
    op: 'Zapisujemy sumaryczne równanie z produktem głównym (ok. 99%)'
  - eq: '(\text{CH}_3)_3\text{CH} + \text{Br}_2 \xrightarrow{h\nu} (\text{CH}_3)_3\text{C}-\text{Br} + \text{HBr}'
final: '\text{Produkt główny: 2-bromo-2-metylopropan (ok. 99\%); produkt uboczny: 1-bromo-2-metylopropan (ok. 1\%)}'
```

## Zadania maturalne i ćwiczenia utrwalające

```order
title: Kolejność trwałości wolnych rodników
task: 'Ułóż podane rodniki węglowodorowe w kolejności ROSNĄCEJ trwałości (od najmniej trwałego do najtrwalszego).'
items:
  - 'rodnik metylowy $\text{CH}_3^\bullet$'
  - 'rodnik etylowy (I-rzędowy) $\text{CH}_3-\text{CH}_2^\bullet$'
  - 'rodnik izopropylowy (II-rzędowy) $(\text{CH}_3)_2\text{CH}^\bullet$'
  - 'rodnik *tert*-butylowy (III-rzędowy) $(\text{CH}_3)_3\text{C}^\bullet$'
```

```match
title: Połącz pojęcie lub reakcję z właściwym opisem
pairs:
  - { left: 'Inicjacja $S_R$', right: 'Homolityczny rozpad wiązania $\text{Cl}-\text{Cl}$ pod wpływem fotonu $h\nu$' }
  - { left: 'Propagacja $S_R$', right: 'Cykl reakcji, w którym z jednego rodnika powstaje cząsteczka produktu i kolejny rodnik' }
  - { left: 'Terminacja $S_R$', right: 'Zderzenie i połączenie dwóch rodników (np. $2\,\text{CH}_3^\bullet \to \text{C}_2\text{H}_6$), wygaszające łańcuch' }
  - { left: 'Węgiel IV-rzędowy', right: 'Atom węgla połączony z czterema innymi atomami węgla – nie posiada żadnego atomu wodoru' }
  - { left: 'Cykloheksan ($\text{C}_6\text{H}_{12}$)', right: 'Wszystkie $6$ atomów węgla jest II-rzędowych; monobromowanie daje tylko jedną monobromopochodną' }
```

```reveal
title: Ćwiczenie 1 – Izomer dający tylko jedną monochloropochodną
prompt: 'Pewien alkan o masie molowej $M = 72\ \text{g/mol}$ w reakcji monochlorowania pod wpływem światła tworzy wyłącznie **jedną** monochloropochodną (bez mieszaniny izomerów). Wyznacz wzór sumaryczny, narysuj wzór półstrukturalny, podaj nazwę systematyczną tego alkanu, określ rzędowość wszystkich jego atomów węgla oraz zapisz równanie jego monochlorowania.'
hint: 'Z masy molowej $12n + (2n + 2) = 72$ wyznacz $n$, a potem sprawdź wszystkie izomery szkieletowe tego alkanu – szukaj cząsteczki o pełnej symetrii, w której wszystkie atomy H są chemicznie równocenne.'
parts:
  - label: 'a) Wyznaczenie wzoru sumarycznego i izomeru'
    task: '14n + 2 = 72'
    idea: 'Oblicz $n$ ze wzoru ogólnego $\text{C}_n\text{H}_{2n+2}$, a następnie sprawdź liczbę różnych chemicznie typów atomów wodoru w izomerach pentanu.'
    steps:
      - eq: '14n = 70 \implies n = 5 \implies \text{C}_5\text{H}_{12}'
        op: 'Rozpatrujemy trzy izomery pentanu: pentan (3 monochloropochodne), 2-metylobutan (4) i 2,2-dimetylopropan (1)'
      - eq: '\text{C}(\text{CH}_3)_4 \quad (\text{2,2-dimetylopropan, neopentan})'
        op: 'Sprawdzamy rzędowość atomów węgla'
        why: 'Centralny węgiel jest IV-rzędowy (ma $0$ atomów H), a wszystkie $4$ zewnętrzne grupy $-\text{CH}_3$ są I-rzędowe i całkowicie równocenne.'
    final: '\text{2,2-dimetylopropan: } 4 \times \text{I-rz.},\ 1 \times \text{IV-rz.}'
  - label: 'b) Równanie monochlorowania'
    task: '\text{C}(\text{CH}_3)_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{?}'
    idea: 'Podstaw jeden atom H z dowolnej grupy metylowej atomem chloru i dopisz produkt uboczny $\text{HCl}$.'
    steps:
      - eq: '\text{C}(\text{CH}_3)_4 + \text{Cl}_2 \xrightarrow{h\nu} (\text{CH}_3)_3\text{C}-\text{CH}_2\text{Cl} + \text{HCl}'
    final: '\text{Produkt: 1-chloro-2,2-dimetylopropan}'
```

```reveal
title: Ćwiczenie 2 – Monobromowanie 2-metylobutanu i analiza izomerów
prompt: 'Zapisz wzór półstrukturalny 2-metylobutanu, określ rzędowość wszystkich jego atomów węgla, podaj ile teoretycznie różnych izomerów konstytucyjnych monobromopochodnych może powstać oraz wskaż wzór i nazwę systematyczną **produktu głównego** reakcji z $\text{Br}_2$ w obecności światła.'
hint: 'Zauważ, że dwie grupy metylowe przy węglu C-2 są równocenne, ale grupa metylowa C-4 na drugim końcu łańcucha NIE jest z nimi równocenna!'
steps:
  - eq: '\overset{1}{\text{CH}}_3-\overset{2}{\text{CH}}(\text{CH}_3)-\overset{3}{\text{CH}}_2-\overset{4}{\text{CH}}_3'
    op: 'Określamy rzędowość każdego z 5 atomów C'
  - eq: '\text{I-rz.: } 3\ (\text{C-1, C-4 i podstawnik } -\text{CH}_3),\quad \text{II-rz.: } 1\ (\text{C-3}),\quad \text{III-rz.: } 1\ (\text{C-2})'
    op: 'Zliczamy nierównocenne pozycje podstawienia atomu H'
    why: 'Podstawienie w C-1 daje ten sam związek co w grupie metylowej przy C-2 (1-bromo-2-metylobutan), ale podstawienie w C-2, C-3 i C-4 daje trzy kolejne różne izomery – łącznie $4$ izomery konstytucyjne.'
  - eq: '\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{CH}_3-\text{CBr}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 + \text{HBr}'
    op: 'Wybieramy podstawienie przy węglu III-rzędowym (C-2) z uwagi na najwyższą trwałość rodnika $3^\circ$'
final: '\text{4 izomery konstytucyjne; produkt główny: 2-bromo-2-metylobutan}'
```

```reveal
title: Ćwiczenie 3 – Obliczenia stechiometryczne ze spalania mieszaniny lub cykloalkanu
prompt: 'Podczas całkowitego spalania $5{,}6\ \text{g}$ pewnego cykloalkanu otrzymano dokładnie $0{,}40\ \text{mol}$ pary wodnej. Wyznacz wzór sumaryczny tego cykloalkanu i oblicz objętość powietrza (w warunkach normalnych, przyjmując $21\%$ objętościowych $\text{O}_2$ w powietrzu) potrzebną do jego całkowitego spalenia.'
hint: 'Cykloalkan ma wzór ogólny $\text{C}_n\text{H}_{2n}$, więc z każdego mola cykloalkanu powstaje $n$ moli $\text{H}_2\text{O}$, a masa molowa wynosi $14n\ \text{g/mol}$ – zauważ, czy $n$ w ogóle da się wyznaczyć z samego stosunku masy do moli wody, a następnie sprawdź masę $1\ \text{mola}$ grup $\text{CH}_2$!'
idea: 'Każdy cykloalkan ma taki sam skład procentowy jak grupa $\text{CH}_2$ ($M = 14\ \text{g/mol}$), więc $5{,}6\ \text{g}$ dowolnego cykloalkanu zawiera $\frac{5{,}6}{14} = 0{,}40\ \text{mol}$ jednostek $\text{CH}_2$! Dlatego objętość tlenu da się wyznaczyć jednoznacznie, ale bez podania masy molowej (np. gęstości par) nie rozróżnisz cyklobutanu od cykloheksanu.'
steps:
  - eq: '\text{C}_n\text{H}_{2n} + \frac{3n}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + n\,\text{H}_2\text{O}'
    op: 'Zauważamy, że stosunek $n(\text{O}_2) : n(\text{H}_2\text{O}) = \frac{3n}{2} : n = 1{,}5 : 1$ jest niezależny od $n$'
    why: 'Masa $1\ \text{mola}$ grup $-\text{CH}_2-$ to $14\ \text{g}$, więc $5{,}6\ \text{g}$ dowolnego cykloalkanu (np. $\text{C}_4\text{H}_8$, $\text{C}_5\text{H}_{10}$, $\text{C}_6\text{H}_{12}$) zawsze da $0{,}40\ \text{mol}$ $\text{H}_2\text{O}$ i $0{,}40\ \text{mol}$ $\text{CO}_2$!'
  - eq: 'n(\text{O}_2) = 1{,}5 \cdot n(\text{H}_2\text{O}) = 1{,}5 \cdot 0{,}40\ \text{mol} = 0{,}60\ \text{mol}'
    op: 'Obliczamy objętość tlenu w warunkach normalnych'
  - eq: 'V(\text{O}_2) = 0{,}60\ \text{mol} \cdot 22{,}4\ \text{dm}^3/\text{mol} = 13{,}44\ \text{dm}^3'
    op: 'Przeliczamy objętość tlenu na objętość powietrza ($21\%\ \text{obj. O}_2$)'
  - eq: 'V_{\text{pow}} = \frac{13{,}44\ \text{dm}^3}{0{,}21} = 64{,}0\ \text{dm}^3'
final: 'V_{\text{pow}} = 64{,}0\ \text{dm}^3'
result: 'To klasyczna pułapka maturalna: dane wystarczają do wyznaczenia objętości powietrza ($64{,}0\ \text{dm}^3$), ale **nie pozwalają na jednoznaczne ustalenie wzoru rzeczywistego** cykloalkanu – wyznaczają jedynie wzór empiryczny $\text{CH}_2$ (do wzoru rzeczywistego potrzebna jest jeszcze np. gęstość pary lub masa molowa).'
```

## Sprawdź się

```quiz
title: Sprawdź się – alkany, cykloalkany i substytucja rodnikowa
questions:
  - question: 'Ile atomów węgla I-, II-, III- i IV-rzędowych znajduje się w cząsteczce 2,2,3-trimetylopentanu?'
    options:
      - text: 'I-rz.: 5, II-rz.: 1, III-rz.: 1, IV-rz.: 1'
        correct: true
      - text: 'I-rz.: 4, II-rz.: 2, III-rz.: 1, IV-rz.: 1'
        feedback: 'Policz grupy $-\text{CH}_3$: dwie na końcach łańcucha pentanu (C-1 i C-5) oraz trzy jako podstawniki metylowe – razem pięć atomów I-rz.'
      - text: 'I-rz.: 5, II-rz.: 2, III-rz.: 0, IV-rz.: 1'
        feedback: 'Atom C-3 łączy się z C-2, C-4 i grupą metylową – ma trzech sąsiadów węglowych, więc jest III-rzędowy.'
      - text: 'I-rz.: 5, II-rz.: 1, III-rz.: 2, IV-rz.: 0'
        feedback: 'Atom C-2 łączy się z C-1, C-3 oraz dwoma podstawnikami metylowymi – jest IV-rzędowy.'
    explanation: 'Wzór 2,2,3-trimetylopentanu to $\text{CH}_3-\text{C}(\text{CH}_3)_2-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3$: $5$ grup $-\text{CH}_3$ ($1^\circ$), jedna grupa $-\text{CH}_2-$ przy C-4 ($2^\circ$), jedna grupa $>\text{CH}-$ przy C-3 ($3^\circ$) i jeden węgiel $>\text{C}<$ przy C-2 ($4^\circ$).'
  - question: 'Która nazwa systematyczna IUPAC jest w pełni poprawna dla cząsteczki $\text{CH}_3-\text{CH}(\text{C}_2\text{H}_5)-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_3$?'
    options:
      - text: '2,4-dimetyloheksan'
        correct: true
      - text: '2-etylo-4-metylopentan'
        feedback: 'Wybrano zbyt krótki łańcuch główny! Grupa etylowa przedłuża łańcuch do $6$ atomów węgla (heksan).'
      - text: '3,5-dimetyloheksan'
        feedback: 'Numerację poprowadzono od złego końca: zbiór lokantów `2,4` jest mniejszy niż `3,5`.'
      - text: '4-etylo-2-metylopentan'
        feedback: 'Podstawnik etylowy przy węglu C-2 pentanu wchodzi w skład dłuższego łańcucha głównego (heksanu).'
    explanation: 'Najdłuższy ciągły łańcuch węglowy obejmuje grupę etylową i liczy $6$ atomów węgla (heksan), a numeracja od prawego końca daje lokanty `2,4`.'
  - question: 'Które z poniższych równań poprawnie opisuje jeden z etapów **propagacji** w mechanizmie chlorowania etanu?'
    options:
      - text: '$\text{CH}_3-\text{CH}_3 + \text{Cl}^\bullet \longrightarrow \text{CH}_3-\text{CH}_2^\bullet + \text{HCl}$'
        correct: true
      - text: '$\text{Cl}_2 \xrightarrow{h\nu} 2\,\text{Cl}^\bullet$'
        feedback: 'To jest równanie etapu inicjacji, a nie propagacji.'
      - text: '$\text{CH}_3-\text{CH}_3 + \text{Cl}^\bullet \longrightarrow \text{CH}_3-\text{CH}_2\text{Cl} + \text{H}^\bullet$'
        feedback: 'W propagacji nigdy nie powstaje wolny rodnik wodorowy $\text{H}^\bullet$ – rodnik chloru odrywa atom H do cząsteczki $\text{HCl}$.'
      - text: '$\text{CH}_3-\text{CH}_2^\bullet + \text{Cl}^\bullet \longrightarrow \text{CH}_3-\text{CH}_2\text{Cl}$'
        feedback: 'Połączenie dwóch rodników bez odtworzenia nowego rodnika to etap terminacji (zakończenia łańcucha).'
    explanation: 'W propagacji rodnik reaguje z obojętną cząsteczką, tworząc obojętną cząsteczkę i nowy rodnik. Pierwszy krok to oderwanie wodoru: $\text{C}_2\text{H}_6 + \text{Cl}^\bullet \to \text{C}_2\text{H}_5^\bullet + \text{HCl}$.'
  - question: 'Dlaczego w reakcji monobromowania propanu wobec światła głównym produktem jest 2-bromopropan (ok. 97%), a nie 1-bromopropan?'
    options:
      - text: 'Ponieważ przejściowy rodnik II-rzędowy $\text{CH}_3-\text{CH}^\bullet-\text{CH}_3$ jest znacznie trwalszy od rodnika I-rzędowego, a bromowanie jest bardzo selektywne.'
        correct: true
      - text: 'Ponieważ w cząsteczce propanu jest więcej atomów wodoru przy węglu C-2 niż przy węglach C-1 i C-3.'
        feedback: 'Jest odwrotnie: przy węglu C-2 są tylko $2$ atomy H, a przy końcowych węglach C-1 i C-3 aż $6$ atomów H.'
      - text: 'Ponieważ brom reaguje z propanem w mechanizmie addycji elektrofilowej zgodnie z regułą Markownikowa.'
        feedback: 'Propan jest alkanem (nie ma wiązania wielokrotnego) i ulega substytucji rodnikowej $S_R$, nie addycji elektrofilowej.'
      - text: 'Ponieważ węgiel C-2 w propanie ma hybrydyzację $sp^2$ i łatwiej przyciąga brom.'
        feedback: 'Wszystkie atomy węgla w propanie mają hybrydyzację $sp^3$.'
    explanation: 'Mimo przewagi statystycznej atomów H przy węglach $1^\circ$ ($6:2$), wyższa trwałość rodnika II-rzędowego oraz duża selektywność rodników $\text{Br}^\bullet$ sprawiają, że dominującym produktem jest 2-bromopropan.'
  - question: 'Podczas całkowitego spalania $1\ \text{mola}$ pewnego gazowego alkanu zużyto dokładnie $5\ \text{moli}$ tlenu. Jaki to alkan?'
    options:
      - text: 'propan ($\text{C}_3\text{H}_8$)'
        correct: true
      - text: 'etan ($\text{C}_2\text{H}_6$)'
        feedback: 'Dla etanu $\frac{3 \cdot 2 + 1}{2} = 3{,}5\ \text{mola}\ \text{O}_2$ na $1\ \text{mol}$ alkanu.'
      - text: 'butan ($\text{C}_4\text{H}_{10}$)'
        feedback: 'Dla butanu $\frac{3 \cdot 4 + 1}{2} = 6{,}5\ \text{mola}\ \text{O}_2$ na $1\ \text{mol}$ alkanu.'
      - text: 'pentan ($\text{C}_5\text{H}_{12}$)'
        feedback: 'Dla pentanu potrzeba $8\ \text{moli}\ \text{O}_2$ na $1\ \text{mol}$ alkanu.'
    explanation: 'Ze wzoru ogólnego $\frac{3n + 1}{2} = 5 \implies 3n + 1 = 10 \implies n = 3$, czyli propan ($\text{C}_3\text{H}_8 + 5\,\text{O}_2 \to 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$).'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Alkany ($\text{C}_n\text{H}_{2n+2}$) i cykloalkany ($\text{C}_n\text{H}_{2n}$)** to węglowodory nasycone o hybrydyzacji $sp^3$ wszystkich atomów węgla; w nazewnictwie IUPAC wybieramy najdłuższy łańcuch (przy remisie – bardziej rozgałęziony) i najniższy zbiór lokantów.
  - **Rzędowość atomu węgla** ($1^\circ, 2^\circ, 3^\circ, 4^\circ$) określa liczbę sąsiednich atomów węgla; atom IV-rzędowy nie ma żadnych atomów wodoru i nie ulega substytucji.
  - W **spalaniu całkowitym** $1\ \text{mol}$ alkanu zużywa $\frac{3n+1}{2}\ \text{mola}\ \text{O}_2$ i daje $n\ \text{moli}\ \text{CO}_2$ oraz $(n+1)\ \text{moli}\ \text{H}_2\text{O}$ (dla cykloalkanów stosunek $n(\text{CO}_2):n(\text{H}_2\text{O}) = 1:1$).
  - **Substytucja rodnikowa ($S_R$)** z $\text{Cl}_2$ lub $\text{Br}_2$ wobec światła ($h\nu$) przebiega w trzech etapach: **inicjacja** (homoliza $\text{X}_2$), **propagacja** (oderwanie H do $\text{HX}$ z utworzeniem $\text{R}^\bullet$, a potem reakcja $\text{R}^\bullet$ z $\text{X}_2$) i **terminacja** (rekombinacja rodników).
  - O kierunku podstawienia decyduje **trwałość rodników ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^\bullet$)**; **bromowanie** jest wysoce selektywne i daje niemal wyłącznie produkt podstawienia przy atomie węgla najwyższej rzędowości.
```
