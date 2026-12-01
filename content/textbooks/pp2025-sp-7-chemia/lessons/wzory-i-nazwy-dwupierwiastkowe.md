---
title: "Wzory i nazwy związków dwupierwiastkowych"
requirements: ["II.13", "II.12"]
minutes: 45
status: szkic
goals:
  - 'ustalisz wzór sumaryczny związku dwupierwiastkowego na podstawie wartościowości (metodą „rąk” i metodą krzyżową ze skracaniem),'
  - 'utworzysz poprawną nazwę związku dwupierwiastkowego, rozróżniając przypadki wymagające podania wartościowości w nawiasie,'
  - 'wyznaczysz nieznaną wartościowość pierwiastka na podstawie wzoru sumarycznego (znając wartościowość tlenu i wodoru) oraz z modelu lub wzoru strukturalnego.'
keywords: [związek dwupierwiastkowy, metoda krzyżowa, nazewnictwo tlenków, chlorek, siarczek, wzór strukturalny]
---

## Z instrukcji wartościowości do gotowego wzoru i nazwy

Wyobraź sobie, że dostajesz z pracowni krótką etykietę: **„tlenek glinu”** albo **„tlenek węgla(IV)”**. Albo odwrotnie – na butelce widzisz sam tajemniczy wzór $\text{SO}_3$ lub rysunek cząsteczki kwasu $\text{H}_2\text{SO}_4$ i musisz błyskawicznie podać nazwę oraz wartościowość każdego pierwiastka.

W poprzedniej lekcji każdy atom dostał swoją „liczbę rąk” (wartościowość). Teraz zobaczysz, jak ta jedna prosta idea zamienia się w uniwersalne narzędzie chemika: pozwala układać wzory, tworzyć bezbłędne nazwy i rozszyfrowywać nawet rozbudowane cząsteczki kwasów.

## Jak ułożyć wzór związku dwupierwiastkowego? Dwie metody

W każdym związku dwupierwiastkowym obowiązuje prosta zasada równowagi: **wszystkie „ręce” (połączenia) atomów pierwszego pierwiastka muszą chwycić wszystkie „ręce” atomów drugiego pierwiastka** – żadne połączenie nie może zostać wolne.

```scene
model: chemia/ukladanka-wartosciowosci
title: Metoda rąk i metoda krzyżowa
caption: 'Kreski przy kulkach to ręce atomów – tyle, ile wynosi wartościowość. Dobierz liczby atomów (− i +), aż żadna ręka nie zostanie wolna: scena poda wzór, skróci go, jeśli trzeba, i nazwie związek. Gdy pierwszy pierwiastek to metal, związek jest jonowy, a kreski to tylko rachunek rąk.'
height: 460
params: { tryb: rece, para: C(IV)-O, na: 1, nb: 1 }
controls:
  - id: para
    label: Pierwiastki
    type: choice
    value: C(IV)-O
    options:
      - { value: C(IV)-O, label: 'węgiel (IV) i tlen' }
      - { value: C(II)-O, label: 'węgiel (II) i tlen' }
      - { value: S(IV)-O, label: 'siarka (IV) i tlen' }
      - { value: S(VI)-O, label: 'siarka (VI) i tlen' }
      - { value: N(III)-O, label: 'azot (III) i tlen' }
      - { value: N(V)-O, label: 'azot (V) i tlen' }
      - { value: P(V)-O, label: 'fosfor (V) i tlen' }
      - { value: Na-O, label: 'sód i tlen' }
      - { value: Mg-O, label: 'magnez i tlen' }
      - { value: Al-O, label: 'glin i tlen' }
      - { value: Fe(III)-O, label: 'żelazo (III) i tlen' }
      - { value: Ca-Cl, label: 'wapń i chlor' }
      - { value: Al-Cl, label: 'glin i chlor' }
  - { id: krzyz, label: Pokaż metodę krzyżową, type: toggle, value: false }
steps:
  - title: 'Węgiel(IV) i jeden tlen'
    text: 'Węgiel ma $4$ ręce, tlen $2$. Jeden tlen zajmuje tylko dwie ręce węgla – dwie zostają wolne.'
    state: { para: C(IV)-O, na: 1, nb: 1, krzyz: false }
  - title: 'CO₂'
    text: 'Dwa atomy tlenu zajmują wszystkie $4$ ręce węgla: $2 \cdot 2 = 4$. Wzór $\text{CO}_2$, nazwa – **tlenek węgla(IV)** (węgiel ma zmienną wartościowość, więc nawias).'
    state: { para: C(IV)-O, na: 1, nb: 2, krzyz: false }
  - title: 'Glin i tlen: 3 ≠ 2'
    text: 'Jeden glin ($3$ ręce) i jeden tlen ($2$ ręce) do siebie nie pasują – jedna ręka glinu zostaje wolna.'
    state: { para: Al-O, na: 1, nb: 1, krzyz: false }
  - title: 'Al₂O₃'
    text: 'Najmniejsza wspólna wielokrotność $3$ i $2$ to $6$: dwa atomy glinu ($2 \cdot 3$) i trzy atomy tlenu ($3 \cdot 2$). Nazwa – **tlenek glinu**, bez nawiasu: glin ma stałą wartościowość.'
    state: { para: Al-O, na: 2, nb: 3, krzyz: false }
  - title: Metoda krzyżowa
    text: 'Skrót rachunkowy: wartościowość węgla (IV) idzie do indeksu tlenu, wartościowość tlenu (II) – do indeksu węgla. Wychodzi $\text{C}_2\text{O}_4$, a po skróceniu przez $2$ – $\text{CO}_2$.'
    state: { para: C(IV)-O, na: 1, nb: 2, krzyz: true }
  - title: Dlaczego trzeba skracać?
    text: 'Ułóż $2$ atomy węgla i $4$ tlenu: ręce też się zgadzają, ale powstają **dwie takie same** cząsteczki $\text{CO}_2$. Wzór podaje najprostszy stosunek.'
    state: { para: C(IV)-O, na: 2, nb: 4, krzyz: false }
  - title: 'N₂O₅ – bez skracania'
    text: 'Azot(V) i tlen(II): na krzyż $\text{N}_2\text{O}_5$. Liczby $2$ i $5$ nie mają wspólnego dzielnika, więc wzór zostaje. Nazwa: **tlenek azotu(V)**.'
    state: { para: N(V)-O, na: 2, nb: 5, krzyz: true }
  - title: Twoja kolej
    text: 'Wapń i chlor. Dobierz liczby atomów, potem włącz metodę krzyżową i sprawdź, czy daje ten sam wzór. Czy w nazwie będzie nawias?'
    state: { para: Ca-Cl, na: 1, nb: 1, krzyz: false }
parts:
  - id: rysunek
    name: Atomy i ich ręce
    text: 'Kulki to atomy, kreski – ich ręce: tyle, ile wynosi wartościowość. Dwie kreski między tymi samymi atomami to wiązanie podwójne. Wolna ręka ma kółeczko na końcu.'
  - id: bilans
    name: Rachunek rąk
    text: 'Liczba atomów razy wartościowość – osobno dla każdego pierwiastka. Wzór jest dobry, gdy obie liczby są równe.'
  - id: wzor
    name: Wzór i nazwa
    text: 'Pojawia się dopiero wtedy, gdy żadna ręka nie jest wolna. Wzór podaje najprostszy stosunek atomów.'
  - id: licznik-a
    name: Atomy pierwszego pierwiastka
    text: 'Przyciski − i + odejmują albo dodają jeden atom pierwiastka zapisanego we wzorze na pierwszym miejscu.'
  - id: licznik-b
    name: Atomy drugiego pierwiastka
    text: 'Tak samo dla pierwiastka zapisanego na drugim miejscu.'
```

### Metoda „rąk” (intuicyjna)

Sprawdźmy ją na dwóch przykładach:
- **Węgiel(IV) i tlen(II):** jeden atom węgla ma $4$ ręce, a każdy atom tlenu ma $2$ ręce. Wszystkie $4$ ręce węgla zajmują dokładnie dwa atomy tlenu ($2 \cdot 2 = 4$), stąd wzór **$\text{CO}_2$**.

Gdy jedna liczba nie dzieli się przez drugą (jak dla glinu i tlenu), dobieramy liczbę atomów w kilku prostych krokach:

```derivation
title: 'Metoda „rąk” – glin(III) i tlen(II)'
intro: 'Dane: atom glinu ma $3$ ręce (wartościowość III), atom tlenu – $2$ ręce (wartościowość II). Szukane: wzór tlenku glinu.'
idea: 'W cząsteczce żadna ręka nie może zostać wolna: ręce atomów glinu muszą chwycić wszystkie ręce atomów tlenu, więc po obu stronach rąk musi być tyle samo. Jedna para nie pasuje ($3 \neq 2$), dlatego szukamy najmniejszej liczby rąk, którą da się złożyć i z trójek, i z dwójek – to najmniejsza wspólna wielokrotność.'
steps:
  - eq: '\text{NWW}(3, 2) = 6'
    op: 'Dzielimy $6$ rąk na porcje po $3$ (glin) i po $2$ (tlen)'
    why: 'Każdy atom glinu wnosi $3$ ręce, a każdy atom tlenu $2$. Ile takich porcji mieści się w $6$, tyle atomów potrzeba.'
  - eq: |
      \begin{aligned}
      \text{Al}: &\; 6 : 3 = 2 \\
      \text{O}: &\; 6 : 2 = 3
      \end{aligned}
    op: 'Sprawdzamy bilans rąk'
    why: 'Dwa atomy glinu po $3$ ręce i trzy atomy tlenu po $2$ ręce – po obu stronach $6$, więc żadna ręka nie zostaje wolna.'
  - eq: '2 \cdot 3 = 3 \cdot 2'
final: '\text{Al}_2\text{O}_3'
```

### Metoda krzyżowa (szybki skrót rachunkowy)

Kiedy wartościowości są znane, wynik można uzyskać błyskawicznie za pomocą **metody krzyżowej** – pod warunkiem, że nigdy nie pominiesz kroku **skracania**!

```steps
title: Metoda krzyżowa krok po kroku
steps:
  - icon: '1️⃣'
    title: Zapisz symbole pierwiastków i ich wartościowości nad nimi
    text: 'Najpierw wpisz symbol pierwszego pierwiastka (np. metalu lub niemetalu występującego w nazwie na drugim miejscu), a potem tlenu, chloru lub siarki. Nad symbolami wpisz wartościowości liczbami rzymskimi: np. $\overset{\text{IV}}{\text{C}}\overset{\text{II}}{\text{O}}$ albo $\overset{\text{III}}{\text{Al}}\overset{\text{II}}{\text{O}}$.'
  - icon: '2️⃣'
    title: Przenieś liczby „na krzyż” jako indeksy dolne
    text: 'Wartościowość pierwszego pierwiastka wpisz (już cyfrą arabską!) w prawym dolnym rogu drugiego pierwiastka, a wartościowość drugiego – w dolnym rogu pierwszego: $\overset{\text{IV}}{\text{C}}\overset{\text{II}}{\text{O}} \to \text{C}_2\text{O}_4$ oraz $\overset{\text{III}}{\text{Al}}\overset{\text{II}}{\text{O}} \to \text{Al}_2\text{O}_3$.'
  - icon: '3️⃣'
    title: OBOWIĄZKOWO skróć indeksy, jeśli mają wspólny dzielnik!
    text: 'W $\text{C}_2\text{O}_4$ obie liczby dzielą się przez $2$, więc dzielimy je: $\text{C}_1\text{O}_2$. W $\text{Al}_2\text{O}_3$ liczby $2$ i $3$ nie mają wspólnego dzielnika większego od $1$, więc zostają bez zmian.'
  - icon: '4️⃣'
    title: Pomiń jedynki i sprawdź bilans rąk
    text: 'Jedynki w indeksach nie piszemy, otrzymujemy więc $\text{CO}_2$ oraz $\text{Al}_2\text{O}_3$. Szybki test dla $\text{CO}_2$: $1 \cdot 4 = 2 \cdot 2$ – zgadza się!'
done: Metoda krzyżowa ze skracaniem nie ma przede mną tajemnic!
```

Przyjrzyj się kilku gotowym przykładom – zwróć szczególną uwagę na to, kiedy trzeba skrócić:

| Pierwiastki i wartościowości | Zapis „na krzyż” | Czy da się skrócić? | Ostateczny wzór |
|---|---|---|---|
| $\overset{\text{I}}{\text{Na}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{Na}_2\text{O}_1$ | nie | $\text{Na}_2\text{O}$ |
| $\overset{\text{II}}{\text{Mg}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{Mg}_2\text{O}_2$ | tak (przez $2$) | $\text{MgO}$ |
| $\overset{\text{III}}{\text{Al}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{Al}_2\text{O}_3$ | nie | $\text{Al}_2\text{O}_3$ |
| $\overset{\text{IV}}{\text{S}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{S}_2\text{O}_4$ | tak (przez $2$) | $\text{SO}_2$ |
| $\overset{\text{VI}}{\text{S}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{S}_2\text{O}_6$ | tak (przez $2$) | $\text{SO}_3$ |
| $\overset{\text{V}}{\text{N}}$ i $\overset{\text{II}}{\text{O}}$ | $\text{N}_2\text{O}_5$ | nie | $\text{N}_2\text{O}_5$ |

```callout
kind: ciekawostka
title: 'Tlenek fosforu(V): $\text{P}_2\text{O}_5$ czy $\text{P}_4\text{O}_{10}$?'
text: 'Stosując metodę krzyżową dla fosforu(V) i tlenu(II), otrzymujesz najprostszy wzór empiryczny **$\text{P}_2\text{O}_5$**. Badania laboratoryjne pokazały jednak, że w rzeczywistości dwie takie jednostki łączą się ze sobą i prawdziwa cząsteczka tlenku fosforu(V) ma wzór **$\text{P}_4\text{O}_{10}$** (stosunek $\text{P} : \text{O}$ jest taki sam: $4 : 10 = 2 : 5$, a fosfor nadal ma wartościowość V!). W zadaniach szkolnych można spotkać oba te zapisy.'
```

## Jak tworzyć nazwy związków dwupierwiastkowych?

Nazwę związku dwupierwiastkowego budujemy **od tyłu wzoru do przodu**!
1. **Drugi pierwiastek** we wzorze daje początek nazwy z końcówką **-ek**:
   - tlen ($\text{O}$) $\to$ **tlenek**,
   - chlor ($\text{Cl}$) $\to$ **chlorek** (podobnie fluor $\to$ **fluorek**, brom $\to$ **bromek**, jod $\to$ **jodek**),
   - siarka ($\text{S}$) $\to$ **siarczek**,
   - wodór ($\text{H}$) po metalu $\to$ **wodorek** (np. $\text{NaH}$ – wodorek sodu).
2. **Pierwszy pierwiastek** we wzorze dopisujemy na końcu w dopełniaczu (kogo? czego?): sodu, magnezu, glinu, węgla, siarki, azotu.
3. **Kiedy dodajemy wartościowość w nawiasie, a kiedy NIE?** To absolutnie kluczowa reguła nazewnictwa!
   - Jeśli pierwszy pierwiastek ma **zmienną wartościowość** (np. węgiel, siarka, azot, a także żelazo, miedź czy fosfor w tlenkach) – **MUSIMY** wpisać jego wartościowość liczbą rzymską w nawiasie **bez spacji** po nazwie pierwiastka:
     - $\text{CO}$ – **tlenek węgla(II)**, $\text{CO}_2$ – **tlenek węgla(IV)**,
     - $\text{SO}_2$ – **tlenek siarki(IV)**, $\text{SO}_3$ – **tlenek siarki(VI)**,
     - $\text{N}_2\text{O}_3$ – **tlenek azotu(III)**, $\text{N}_2\text{O}_5$ – **tlenek azotu(V)**,
     - $\text{P}_4\text{O}_{10}$ (lub $\text{P}_2\text{O}_5$) – **tlenek fosforu(V)**.
   - Jeśli pierwszy pierwiastek ma **stałą wartościowość** (grupa 1, grupa 2 oraz glin z grupy 13) – **NIE piszemy nawiasu**, bo nie ma tu żadnej dwuznaczności:
     - $\text{NaCl}$ – **chlorek sodu** (nigdy „chlorek sodu(I)”!),
     - $\text{MgCl}_2$ – **chlorek magnezu**,
     - $\text{CaS}$ – **siarczek wapnia**,
     - $\text{Al}_2\text{O}_3$ – **tlenek glinu** (nigdy „tlenek glinu(III)”!).

```callout
kind: zapamietaj
title: Znane wodorki niemetali mają własne nazwy
text: 'Kilka bardzo ważnych związków wodoru z niemetalami ma nazwy, które trzeba po prostu znać: $\text{H}_2\text{O}$ – **woda**, $\text{NH}_3$ – **amoniak**, $\text{CH}_4$ – **metan**, $\text{HCl}$ – **chlorowodór**, $\text{H}_2\text{S}$ – **siarkowodór**.'
```

## Wyznaczanie nieznanej wartościowości – dwa niezawodne sposoby

### Sposób A: Ze wzoru sumarycznego (znając wartościowość tlenu i wodoru)

W prostym związku dwupierwiastkowym łączna liczba „rąk” pierwszego pierwiastka zawsze równa się łącznej liczbie „rąk” drugiego pierwiastka:

$$
(\text{liczba atomów A}) \cdot (\text{wartościowość A}) = (\text{liczba atomów B}) \cdot (\text{wartościowość B})
$$

Wystarczy podstawić znaną wartościowość tlenu ($\text{II}$) albo wodoru ($\text{I}$) i wyliczyć niewiadomą $x$ krok po kroku. Zobacz dwa najważniejsze przykłady:

```derivation
title: 'Wartościowość glinu ze wzoru'
intro: 'Dane: wzór $\text{Al}_2\text{O}_3$, tlen ma wartościowość II. Szukane: wartościowość glinu $x$.'
idea: 'Każda ręka glinu trzyma rękę tlenu, więc rąk obu pierwiastków jest tyle samo. Ręce glinu to $2$ atomy po $x$ rąk, ręce tlenu – $3$ atomy po $2$ ręce. Zapisujemy to jako równanie i rozwiązujemy je jak na wadze szalkowej.'
steps:
  - eq: '2 \cdot x = 3 \cdot 2'
    op: 'Liczymy ręce tlenu'
  - eq: '2 \cdot x = 6'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa jednakowe atomy glinu mają razem $6$ rąk, więc jeden ma połowę. Dzielimy obie strony przez tę samą liczbę – równość zostaje.'
  - eq: 'x = 3'
final: '\text{wartościowość glinu} = \text{III}'
```

```derivation
title: 'Wartościowość fosforu z dwóch wzorów'
intro: 'Dane: wzór cząsteczkowy $\text{P}_4\text{O}_{10}$ i prostszy wzór $\text{P}_2\text{O}_5$; tlen ma wartościowość II. Szukane: wartościowość fosforu $x$ z każdego wzoru.'
idea: 'Ręce wszystkich atomów fosforu muszą się zgadzać z rękami wszystkich atomów tlenu: (liczba atomów P) $\cdot\, x$ = (liczba atomów O) $\cdot\, 2$. Takie równanie rozwiązujemy jak na wadze szalkowej.'
parts:
  - label: '$\text{P}_4\text{O}_{10}$'
    steps:
      - eq: '4 \cdot x = 10 \cdot 2'
        op: 'Liczymy ręce tlenu'
      - eq: '4 \cdot x = 20'
        op: 'Dzielimy obie strony przez $4$'
        why: 'Cztery jednakowe atomy fosforu mają razem $20$ rąk, więc każdy ma ich czwartą część.'
    final: 'x = 5 \text{ – wartościowość V}'
  - label: '$\text{P}_2\text{O}_5$'
    steps:
      - eq: '2 \cdot x = 5 \cdot 2'
        op: 'Liczymy ręce tlenu'
      - eq: '2 \cdot x = 10'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa atomy fosforu dzielą się $10$ rękami po równo.'
    final: 'x = 5 \text{ – wartościowość V}'
result: 'W obu zapisach fosfor ma wartościowość **V** – i tak musi być: $\text{P}_2\text{O}_5$ to $\text{P}_4\text{O}_{10}$ z oboma indeksami podzielonymi przez $2$, a takie skrócenie nie zmienia stosunku atomów.'
```

Według tego samego schematu błyskawicznie obliczysz wartościowość w innych związkach z tlenem lub wodorem:

| Wzór | Połączenia znanego pierwiastka | Równanie bilansu | Rozwiązanie i wartościowość |
|---|---|---|---|
| $\text{Na}_2\text{O}$ | $1$ atom $\text{O}$ (II): $1 \cdot 2 = 2$ | $2 \cdot x = 2$ | $x = 1$ – sód: **I** |
| $\text{CO}_2$ | $2$ atomy $\text{O}$ (II): $2 \cdot 2 = 4$ | $1 \cdot x = 4$ | $x = 4$ – węgiel: **IV** |
| $\text{SO}_3$ | $3$ atomy $\text{O}$ (II): $3 \cdot 2 = 6$ | $1 \cdot x = 6$ | $x = 6$ – siarka: **VI** |
| $\text{NH}_3$ | $3$ atomy $\text{H}$ (I): $3 \cdot 1 = 3$ | $1 \cdot x = 3$ | $x = 3$ – azot: **III** |

### Sposób B: Z modelu cząsteczki albo ze wzoru strukturalnego (liczenie kresek!)

A co zrobić, gdy związek składa się z **trzech pierwiastków** – jak kwasy $\text{HNO}_3$, $\text{H}_2\text{SO}_4$ czy $\text{CH}_3\text{COOH}$? Wtedy nie stosujemy metody krzyżowej, lecz patrzymy na **wzór strukturalny** (albo model kulkowo-pręcikowy) i po prostu **liczymy wszystkie kreski wychodzące bezpośrednio z badanego atomu**!

```scene
model: chemia/ukladanka-wartosciowosci
title: Wartościowość policzona z kresek
caption: 'Liczymy wszystkie kreski wychodzące z badanego atomu – wiązanie podwójne to 2 kreski. Przyciski ◀ i „dalej” budują wzór etapami; ostatni etap podpisuje liczbę kresek przy atomach (wodór ma zawsze 1). Wzór strukturalny to płaski schemat – nie pokazuje kształtu cząsteczki.'
height: 460
params: { tryb: struktura, czasteczka: hno3, etap: 3 }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: hno3
    options:
      - { value: hno3, label: HNO₃ }
      - { value: h2so4, label: H₂SO₄ }
      - { value: ch3cooh, label: CH₃COOH }
steps:
  - title: Ile rąk ma każdy atom?
    text: 'W kwasie azotowym(V) azot ma $5$ rąk, każdy tlen $2$, wodór $1$. Ręce wyciągają się do sąsiadów.'
    state: { czasteczka: hno3, etap: 0 }
  - title: 'Azot w HNO₃'
    text: 'Gotowy wzór. Przy azocie: $1$ kreska do grupy $-\text{O}-\text{H}$ i po $2$ do dwóch pozostałych tlenów: $1 + 2 + 2 = 5$ – wartościowość **V**.'
    state: { czasteczka: hno3, etap: 3 }
  - title: 'Siarka w H₂SO₄'
    text: 'Przy siarce: $1 + 1 + 2 + 2 = 6$ kresek – wartościowość **VI**. Każdy tlen ma $2$ kreski, każdy wodór $1$.'
    state: { czasteczka: h2so4, etap: 3 }
  - title: Dwa węgle w kwasie octowym
    text: 'Lewy węgiel: $3$ kreski do wodorów i $1$ do drugiego węgla. Prawy: $1 + 2 + 1$. Oba mają po $4$ kreski – wartościowość **IV**.'
    state: { czasteczka: ch3cooh, etap: 3 }
parts:
  - id: rysunek
    name: Wzór strukturalny
    text: 'Kulki to atomy, kreski – wiązania. Półkreski z kółeczkiem to ręce, które czekają jeszcze na partnera. W ostatnim etapie przy każdym atomie (bez wodorów) stoi liczba jego kresek.'
  - id: wzor
    name: Wzór sumaryczny i nazwa
    text: 'Jaki to związek – zapis z indeksami i nazwa z lekcji.'
  - id: opis
    name: Co dzieje się w tym etapie
    text: 'Opis bieżącego etapu: ile rąk ma każdy atom, które ręce są jeszcze wolne, ile kresek jest przy atomie centralnym.'
  - id: etapy
    name: Etapy budowy
    text: 'Przycisk ◀ cofa o jeden etap, „dalej” przechodzi do następnego, a po kontroli – „od nowa”.'
```

Spójrz na trzy najważniejsze przykłady:

**1. Kwas azotowy(V) – $\text{HNO}_3$:**

$$
\begin{array}{ccccc}
 & & \text{O} & & \\
 & & \parallel & & \\
\text{H}-\text{O} & - & \text{N} & = & \text{O}
\end{array}
$$

Liczymy kreski przy atomie azotu ($\text{N}$): jedna z lewej strony (do $-\text{O}-\text{H}$), dwie do górnego tlenu oraz dwie do prawego tlenu: $1 + 2 + 2 = 5$. Azot ma tu wartościowość **V**! Sprawdź też pozostałe atomy: wodór ma $1$ kreskę (**I**), a każdy z trzech atomów tlenu ma dokładnie $2$ kreski (**II**).

**2. Kwas siarkowy(VI) – $\text{H}_2\text{SO}_4$:**

$$
\begin{array}{ccccc}
 & & \text{O} & & \\
 & & \parallel & & \\
\text{H}-\text{O} & - & \text{S} & - & \text{O}-\text{H} \\
 & & \parallel & & \\
 & & \text{O} & &
\end{array}
$$

Liczymy kreski przy środkowym atomie siarki ($\text{S}$): po $1$ z lewej i z prawej strony oraz po $2$ do górnego i dolnego tlenu: $1 + 1 + 2 + 2 = 6$. Siarka ma tu wartościowość **VI**!

**3. Kwas octowy – $\text{CH}_3\text{COOH}$:**

$$
\begin{array}{ccccccc}
 & & \text{H} & & \text{O} & & \\
 & & \vert & & \parallel & & \\
\text{H} & - & \text{C} & - & \text{C} & - & \text{O}-\text{H} \\
 & & \vert & & & & \\
 & & \text{H} & & & &
\end{array}
$$

W kwasie octowym mamy aż **dwa atomy węgla** – policzmy kreski przy obu:
- lewy atom węgla ($\text{C}$) tworzy $3$ wiązania pojedyncze z wodorami i $1$ wiązanie pojedyncze z drugim węglem: $3 + 1 = 4$, więc ma wartościowość **IV**,
- prawy atom węgla ($\text{C}$) tworzy $1$ wiązanie z lewym węglem, $2$ (wiązanie podwójne) z górnym tlenem i $1$ z tlenem po prawej: $1 + 2 + 1 = 4$, więc również ma wartościowość **IV**!

```callout
kind: uwaga
title: Najprostszy test kontrolny wzoru strukturalnego
text: 'Gdy odczytujesz wartościowość ze wzoru strukturalnego albo modelu kulkowo-pręcikowego, zawsze rzuć okiem także na wodory i tleny: przy każdym atomie wodoru powinna być **1 kreska**, a przy każdym atomie tlenu **2 kreski** (dwie pojedyncze albo jedna podwójna).'
```

## Ćwiczenia i zadania

```match
title: Połącz wzór związku dwupierwiastkowego z jego poprawną nazwą
pairs:
  - { left: '$\text{CO}_2$', right: 'tlenek węgla(IV)' }
  - { left: '$\text{SO}_2$', right: 'tlenek siarki(IV)' }
  - { left: '$\text{Al}_2\text{O}_3$', right: 'tlenek glinu' }
  - { left: '$\text{NaCl}$', right: 'chlorek sodu' }
  - { left: '$\text{N}_2\text{O}_5$', right: 'tlenek azotu(V)' }
  - { left: '$\text{CaS}$', right: 'siarczek wapnia' }
```

```reveal
title: 'Zadanie 1 – od nazwy do wzoru'
prompt: 'Zapisz wzory sumaryczne następujących związków dwupierwiastkowych: (a) tlenek potasu, (b) chlorek glinu, (c) tlenek węgla(II), (d) tlenek azotu(III), (e) siarczek magnezu.'
hint: 'Dla pierwiastków o stałej wartościowości odczytaj ją z układu okresowego (K – I, Mg – II, Al – III, Cl – I, O – II, S w siarczkach – II). Pamiętaj o skracaniu!'
idea: 'Metoda krzyżowa: wartościowość jednego pierwiastka staje się indeksem drugiego. Dzięki temu rąk po obu stronach jest tyle samo – np. w $\text{N}_2\text{O}_3$ dwa atomy azotu po $3$ ręce i trzy atomy tlenu po $2$ ręce, czyli po $6$. Na koniec skracamy indeksy, jeśli mają wspólny dzielnik, i nie piszemy jedynek.'
parts:
  - label: '(a) tlenek potasu'
    steps:
      - eq: '\overset{\text{I}}{\text{K}}\overset{\text{II}}{\text{O}}'
        op: 'Na krzyż: $2$ przy potasie, $1$ przy tlenie'
        why: 'Potas (grupa 1) ma $1$ rękę, tlen – $2$. Dwa atomy potasu trzymają obie ręce jednego tlenu. Jedynki przy tlenie nie piszemy, a $2$ i $1$ nie da się skrócić.'
    final: '\text{K}_2\text{O}'
  - label: '(b) chlorek glinu'
    steps:
      - eq: '\overset{\text{III}}{\text{Al}}\overset{\text{I}}{\text{Cl}}'
        op: 'Na krzyż: $1$ przy glinie, $3$ przy chlorze'
        why: 'Glin (grupa 13) ma $3$ ręce, chlor w chlorkach – $1$. Jeden atom glinu trzyma trzy atomy chloru; jedynki przy glinie nie piszemy.'
    final: '\text{AlCl}_3'
  - label: '(c) tlenek węgla(II)'
    steps:
      - eq: '\overset{\text{II}}{\text{C}}\overset{\text{II}}{\text{O}}'
        op: 'Na krzyż: $2$ przy węglu, $2$ przy tlenie'
        why: 'Liczba w nawiasie w nazwie to wartościowość węgla – II. Tlen ma zawsze II.'
      - eq: '\text{C}_2\text{O}_2'
        op: 'Skracamy oba indeksy przez $2$'
        why: 'Wzór podaje najprostszy stosunek atomów. Na $2$ atomy węgla przypadają $2$ atomy tlenu – czyli na jeden atom węgla jeden atom tlenu, a jedynek nie piszemy.'
    final: '\text{CO}'
  - label: '(d) tlenek azotu(III)'
    steps:
      - eq: '\overset{\text{III}}{\text{N}}\overset{\text{II}}{\text{O}}'
        op: 'Na krzyż: $2$ przy azocie, $3$ przy tlenie'
        why: 'Azot ma tu wartościowość III (z nazwy), tlen – II. Liczby $2$ i $3$ nie mają wspólnego dzielnika większego od $1$, więc wzoru nie skracamy.'
    final: '\text{N}_2\text{O}_3'
  - label: '(e) siarczek magnezu'
    steps:
      - eq: '\overset{\text{II}}{\text{Mg}}\overset{\text{II}}{\text{S}}'
        op: 'Na krzyż: $2$ przy magnezie, $2$ przy siarce'
        why: 'Magnez (grupa 2) ma wartościowość II i siarka w siarczkach też II.'
      - eq: '\text{Mg}_2\text{S}_2'
        op: 'Skracamy oba indeksy przez $2$'
    final: '\text{MgS}'
```

```reveal
title: 'Zadanie 2 – oblicz wartościowość i nazwij związek'
prompt: 'Wyznacz wartościowość pierwiastka połączonego z tlenem lub wodorem i podaj poprawne nazwy związków: (a) $\text{SO}_2$, (b) $\text{Fe}_2\text{O}_3$, (c) $\text{CuO}$, (d) $\text{CaO}$, (e) $\text{H}_2\text{S}$.'
hint: 'Uważaj, w których nazwach trzeba podać wartościowość w nawiasie, a w których absolutnie nie! Żelazo i miedź mają zmienną wartościowość, wapń ma stałą.'
idea: 'Ręce pierwiastka muszą się zgadzać z rękami tlenu (po $2$ na atom) albo wodoru (po $1$ na atom): (liczba atomów) $\cdot\, x$ = (liczba atomów O) $\cdot\, 2$. Wartościowość w nawiasie dopisujemy w nazwie tylko wtedy, gdy pierwiastek ma wartościowość zmienną – inaczej nie wiadomo by było, o który tlenek chodzi.'
parts:
  - label: '(a) $\text{SO}_2$'
    steps:
      - eq: '1 \cdot x = 2 \cdot 2'
        op: 'Liczymy ręce tlenu'
        why: 'Jeden atom siarki trzyma wszystkie ręce dwóch atomów tlenu.'
      - eq: 'x = 4'
        op: 'Siarka ma zmienną wartościowość – dopisujemy nawias'
    final: '\text{IV – tlenek siarki(IV)}'
  - label: '(b) $\text{Fe}_2\text{O}_3$'
    steps:
      - eq: '2 \cdot x = 3 \cdot 2'
        op: 'Liczymy ręce tlenu'
      - eq: '2 \cdot x = 6'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa jednakowe atomy żelaza mają razem $6$ rąk, więc każdy ma połowę.'
      - eq: 'x = 3'
        op: 'Żelazo ma zmienną wartościowość – dopisujemy nawias'
    final: '\text{III – tlenek żelaza(III)}'
  - label: '(c) $\text{CuO}$'
    steps:
      - eq: '1 \cdot x = 1 \cdot 2'
        op: 'Jeden tlen ma $2$ ręce'
      - eq: 'x = 2'
        op: 'Miedź ma zmienną wartościowość – dopisujemy nawias'
    final: '\text{II – tlenek miedzi(II)}'
  - label: '(d) $\text{CaO}$'
    steps:
      - eq: '1 \cdot x = 1 \cdot 2'
        op: 'Jeden tlen ma $2$ ręce'
      - eq: 'x = 2'
        op: 'Wapń ma stałą wartościowość – bez nawiasu'
        why: 'Wapń (grupa 2) ma zawsze wartościowość II, więc nazwa „tlenek wapnia” jest jednoznaczna.'
    final: '\text{II – tlenek wapnia}'
  - label: '(e) $\text{H}_2\text{S}$'
    steps:
      - eq: '1 \cdot x = 2 \cdot 1'
        op: 'Liczymy ręce wodoru'
        why: 'Wodór ma zawsze $1$ rękę. Dwa atomy wodoru to dwie ręce – trzyma je jeden atom siarki.'
      - eq: 'x = 2'
        op: 'Ten związek ma nazwę zwyczajową'
    final: '\text{II – siarkowodór}'
```

```reveal
title: 'Zadanie 3 – wartościowość ze wzoru strukturalnego kwasu węglowego'
prompt: 'W cząsteczce kwasu węglowego ($\text{H}_2\text{CO}_3$) środkowy atom węgla $\text{C}$ łączy się pojedynczymi wiązaniami z dwiema grupami $-\text{O}-\text{H}$ oraz jednym wiązaniem podwójnym z trzecim atomem tlenu ($=\text{O}$). Jaką wartościowość ma każdy pierwiastek w tej cząsteczce?'
hint: 'Narysuj ten układ na brudno i policz kreski wokół atomu $\text{C}$, każdego atomu $\text{O}$ i każdego atomu $\text{H}$.'
idea: 'Wartościowość to liczba kresek (rąk) wychodzących z atomu: wiązanie pojedyncze to $1$ kreska, podwójne – $2$. Rysujemy wzór strukturalny i liczymy kreski osobno przy węglu, przy tlenie i przy wodorze.'
parts:
  - label: 'Węgiel'
    steps:
      - eq: '\begin{array}{ccccc} & & \text{O} & & \\ & & \parallel & & \\ \text{H}-\text{O} & - & \text{C} & - & \text{O}-\text{H} \end{array}'
        op: 'Liczymy kreski przy środkowym atomie węgla'
        why: 'Do każdego bocznego tlenu prowadzi jedna kreska, a do górnego – wiązanie podwójne, czyli dwie kreski.'
      - eq: '1 + 1 + 2 = 4'
    final: '\text{wartościowość węgla} = \text{IV}'
  - label: 'Tlen i wodór'
    steps:
      - eq: |
          \begin{aligned}
          \text{O (boczny)}: &\; 1 + 1 = 2 \\
          \text{O (górny)}: &\; 2 \\
          \text{H}: &\; 1
          \end{aligned}
        op: 'Każdy tlen ma $2$ kreski, każdy wodór $1$'
        why: 'Boczny tlen trzyma jedną kreskę od węgla i jedną od wodoru; górny – jedną kreskę podwójną. Wodór łączy się tylko z jednym tlenem.'
    final: '\text{tlen} = \text{II},\quad \text{wodór} = \text{I}'
result: 'Każdy atom ma dokładnie tyle kresek, ile wynosi jego wartościowość, i żadna ręka nie jest wolna – wzór kwasu węglowego jest poprawny.'
```

## Sprawdź się

```quiz
title: Sprawdź się – wzory i nazwy związków dwupierwiastkowych
questions:
  - question: 'Który wzór jest poprawnym zapisem tlenku siarki(VI)?'
    options:
      - text: 'SO₃'
        correct: true
      - text: 'S₂O₆'
        feedback: 'Zastosowano metodę krzyżową, ale zapomniano o skróceniu! Indeksy 2 i 6 dzielą się przez 2.'
      - text: 'SO₆'
        feedback: 'Każdy tlen ma 2 połączenia, więc na 6 rąk siarki wystarczą tylko 3 atomy tlenu (3 · 2 = 6), nie 6!'
    explanation: |
      Stosujemy metodę krzyżową dla siarki(VI) i tlenu(II):

      $$
      \overset{\text{VI}}{\text{S}}\overset{\text{II}}{\text{O}} \to \text{S}_2\text{O}_6
      $$

      Oba indeksy dzielą się przez $2$, więc obowiązkowo skracamy wzór i pomijamy jedynkę:

      $$
      \text{S}_2\text{O}_6 \xrightarrow{:2} \text{SO}_3
      $$
  - question: 'Która nazwa związku chemicznego jest zapisana W PEŁNI POPRAWNIE?'
    options:
      - text: 'tlenek glinu (Al₂O₃)'
        correct: true
      - text: 'chlorek sodu(I) (NaCl)'
        feedback: 'Sód leży w grupie 1 i ma stałą wartościowość I – w nazwie nie dopisujemy nawiasu!'
      - text: 'tlenek siarki (SO₂)'
        feedback: 'Siarka ma zmienną wartościowość (tworzy zarówno SO₂, jak i SO₃) – tutaj nawias z liczbą rzymską jest obowiązkowy: tlenek siarki(IV).'
    explanation: 'Glin ma stałą wartościowość III, więc w nazwie „tlenek glinu” nie podajemy wartościowości w nawiasie.'
  - question: 'Jaką wartościowość ma fosfor w tlenku o wzorze P₄O₁₀?'
    options:
      - text: 'V'
        correct: true
      - text: 'X'
        feedback: 'Nie przenoś samej dziesiątki! 10 atomów tlenu daje 20 połączeń, które dzielimy równo na 4 atomy fosforu: 20 : 4 = 5.'
      - text: 'IV'
        feedback: '4 to liczba atomów fosforu we wzorze, a nie jego wartościowość. Oblicz z bilansu: 4 · x = 10 · 2.'
    explanation: |
      Układamy bilans połączeń dla $4$ atomów fosforu i $10$ atomów tlenu (wartościowość II):

      $$
      4 \cdot x = 10 \cdot 2
      $$

      $$
      4 \cdot x = 20
      $$

      Dzielimy obie strony przez $4$:

      $$
      x = 5
      $$

      Fosfor ma więc wartościowość **V**.
  - question: 'Ile kresek (połączeń) wychodzi z atomu siarki we wzorze strukturalnym kwasu siarkowego(VI) H₂SO₄ i jaka jest tam jej wartościowość?'
    options:
      - text: '6 połączeń – wartościowość VI'
        correct: true
      - text: '4 połączenia – wartościowość IV'
        feedback: 'Siarka łączy się z 4 atomami tlenu, ale z dwoma z nich wiązaniami podwójnymi! Policz wszystkie kreski: 1 + 1 + 2 + 2 = 6.'
      - text: '2 połączenia – wartościowość II'
        feedback: 'Dwa połączenia mają atomy tlenu. Środkowy atom siarki w H₂SO₄ tworzy aż 6 połączeń.'
    explanation: |
      W kwasie siarkowym(VI) ($\text{H}_2\text{SO}_4$) siarka tworzy dwa wiązania pojedyncze (do grup $-\text{O}-\text{H}$) i dwa wiązania podwójne (do atomów $=\text{O}$):

      $$
      1 + 1 + 2 + 2 = 6
      $$

      Sześć połączeń oznacza wartościowość **VI**.
  - question: 'Jaką wartościowość mają oba atomy węgla w cząsteczce kwasu octowego CH₃COOH?'
    options:
      - text: 'oba mają wartościowość IV'
        correct: true
      - text: 'pierwszy ma III, a drugi ma II'
        feedback: 'Policz uważnie wszystkie kreski każdego węgla, łącznie z wiązaniem między dwoma atomami węgla oraz wiązaniem podwójnym do tlenu!'
      - text: 'pierwszy ma IV, a drugi ma III'
        feedback: 'Prawy węgiel ma 1 kreskę do lewego węgla, 2 do górnego tlenu i 1 do grupy -O-H, czyli 1 + 2 + 1 = 4!'
    explanation: 'W kwasie octowym (tak jak niemal we wszystkich związkach organicznych) każdy atom węgla tworzy dokładnie 4 połączenia – ma wartościowość IV.'
```

## Podsumowanie

- Wzór związku dwupierwiastkowego wyznaczamy **metodą „rąk”** lub **metodą krzyżową**, pamiętając o **skróceniu indeksów** przez wspólny dzielnik i pominięciu jedynek (np. $\text{CO}_2$, $\text{SO}_3$, $\text{MgO}$, $\text{Al}_2\text{O}_3$).
- Nazwę związku dwupierwiastkowego tworzymy od drugiego pierwiastka z końcówką **-ek** (`tlenek`, `chlorek`, `siarczek`, `wodorek`) i dopełniacza nazwy pierwszego pierwiastka.
- Wartościowość w nawiasie bez spacji podajemy **tylko dla pierwiastków o zmiennej wartościowości** (np. tlenek węgla(IV), tlenek siarki(VI)), a pomijamy ją dla pierwiastków o stałej wartościowości (chlorek sodu, tlenek glinu, siarczek wapnia).
- Nieznaną wartościowość obliczamy ze **wzoru sumarycznego** (z równości liczby połączeń, wiedząc, że $\text{O}$ ma II, a $\text{H}$ ma I) albo odczytujemy wprost z **modelu / wzoru strukturalnego**, licząc wszystkie kreski przy badanym atomie (jak w $\text{HNO}_3$, $\text{H}_2\text{SO}_4$ i $\text{CH}_3\text{COOH}$).
