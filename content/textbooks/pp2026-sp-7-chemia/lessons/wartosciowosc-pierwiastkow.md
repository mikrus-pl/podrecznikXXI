---
title: "Wartościowość: ile połączeń tworzy atom?"
requirements: ["3.11", "3.12"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz pojęcie wartościowości zarówno jako liczby połączeń atomu w cząsteczce, jak i w powiązaniu z ładunkiem jonu prostego,'
  - 'zapiszesz wartościowość poprawnie za pomocą liczb rzymskich i odróżnisz ją od ładunku jonu,'
  - 'przypiszesz właściwą wartościowość pierwiastkom grup 1, 2, 13 i 17 oraz tlenowi, węglowi, azotowi, fosforowi i siarce.'
keywords: [wartościowość, liczby rzymskie, stała wartościowość, zmienna wartościowość, wiązanie chemiczne]
---

## Zagadka z modelarni: dlaczego tlen lubi dwójki, a węgiel czwórki?

Gdy otworzysz pudełko z zestawem do budowania modeli cząsteczek, szybko zauważysz dziwną rzecz: różne kolorowe kulki mają **różną liczbę otworków na patyczki**!
- małe białe kulki wodoru ($\text{H}$) mają tylko **$1$ otworek**,
- czerwone kulki tlenu ($\text{O}$) mają **$2$ otworki**,
- niebieskie kulki azotu ($\text{N}$) mają **$3$ otworki**,
- czarne kulki węgla ($\text{C}$) mają aż **$4$ otworki**.

```scene
model: chemia/ukladanka-wartosciowosci
title: Ile rąk ma atom?
caption: 'Każda kreska przy kulce to jedna „ręka” – tyle, ile wynosi wartościowość. Przyciskami − i + dobierz liczbę atomów: wolna ręka ma kółeczko na końcu, a gdy żadna nie zostanie wolna, pojawią się wzór i nazwa. Wzór strukturalny to płaski schemat – nie pokazuje kształtu cząsteczki.'
height: 460
params: { tryb: rece, para: H-O, na: 1, nb: 1 }
controls:
  - id: para
    label: Pierwiastki
    type: choice
    value: H-O
    options:
      - { value: H-O, label: 'wodór (I) i tlen (II)' }
      - { value: N(III)-H, label: 'azot (III) i wodór (I)' }
      - { value: C(IV)-H, label: 'węgiel (IV) i wodór (I)' }
      - { value: C(IV)-O, label: 'węgiel (IV) i tlen (II)' }
      - { value: H-Cl, label: 'wodór (I) i chlor (I)' }
      - { value: H-S, label: 'wodór (I) i siarka (II)' }
steps:
  - title: Wodór i tlen
    text: 'Wodór ma **1** rękę, tlen – **2**. Jeden wodór zajmuje tylko jedną rękę tlenu, druga zostaje wolna. Dlatego nie ma cząsteczki „HO”.'
    state: { para: H-O, na: 1, nb: 1 }
  - title: 'Woda: H₂O'
    text: 'Drugi wodór chwyta wolną rękę tlenu. Żadna ręka nie jest wolna: $\text{H}-\text{O}-\text{H}$, czyli $\text{H}_2\text{O}$.'
    state: { para: H-O, na: 2, nb: 1 }
  - title: Azot ma 3 ręce
    text: 'Azot trzyma naraz trzy wodory – tak powstaje amoniak $\text{NH}_3$.'
    state: { para: N(III)-H, na: 1, nb: 3 }
  - title: Węgiel ma 4 ręce
    text: 'Z dwoma wodorami węgiel ma jeszcze **2 wolne ręce** – „CH₂” nie jest gotową cząsteczką. Dodaj wodory przyciskiem +.'
    state: { para: C(IV)-H, na: 1, nb: 2 }
  - title: 'Metan: CH₄'
    text: 'Cztery wodory zajmują wszystkie ręce węgla. To metan $\text{CH}_4$.'
    state: { para: C(IV)-H, na: 1, nb: 4 }
  - title: Liczymy kreski, nie sąsiadów
    text: 'W $\text{CO}_2$ węgiel ma tylko **2 sąsiadów**, ale **4 kreski** – po dwie do każdego tlenu: $2 + 2 = 4$. Wartościowość to liczba kresek, więc węgiel ma tu **IV**.'
    state: { para: C(IV)-O, na: 1, nb: 2 }
  - title: Twoja kolej
    text: 'Wodór i siarka (w siarkowodorze siarka ma wartościowość II). Ile atomów wodoru trzeba dodać, żeby żadna ręka nie została wolna?'
    state: { para: H-S, na: 1, nb: 1 }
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

To właśnie dlatego woda ma wzór $\text{H}_2\text{O}$ (jeden tlen łapie za dwie „ręce” dwa wodory), amoniak ma wzór $\text{NH}_3$ (azot łapie trzy wodory), a metan ma wzór $\text{CH}_4$ (węgiel trzyma naraz aż cztery wodory). Gdyby atomy łączyły się byle jak, moglibyśmy mieć wodę $\text{HO}$ albo metan $\text{CH}_2$. Przyroda trzyma się jednak ścisłych reguł – a tę „liczbę rąk” atomu chemicy nazywają **wartościowością**.

## Dwa oblicza wartościowości: w cząsteczce i w jonie prostym

Wiesz już, że w chemii mamy dwa wielkie światy związków: **związki o budowie cząsteczkowej** (jak woda $\text{H}_2\text{O}$ czy $\text{CO}_2$) oraz **związki o budowie jonowej** (jak sól kuchenna $\text{NaCl}$ czy tlenek magnezu $\text{MgO}$). Pojęcie wartościowości działa świetnie w obu tych światach!

1. **W cząsteczce:** wartościowość pierwiastka to **liczba połączeń (wiązań)**, jakimi jeden atom tego pierwiastka łączy się z innymi atomami.
   - W cząsteczce wody ($\text{H}-\text{O}-\text{H}$) każdy atom wodoru tworzy **$1$ połączenie** (wartościowość **I**), a atom tlenu tworzy **$2$ połączenia** (wartościowość **II**).
   - W cząsteczce tlenku węgla(IV) ($\text{O}=\text{C}=\text{O}$) atom węgla łączy się z dwoma atomami tlenu za pomocą dwóch wiązań podwójnych. Liczymy **wszystkie kreski połączeń**, a nie liczbę sąsiednich atomów! Węgiel ma $2 + 2 = 4$ połączenia (wartościowość **IV**), a każdy tlen ma $2$ połączenia (wartościowość **II**).
   - W cząsteczce azotu ($\text{N}\equiv\text{N}$) między dwoma atomami azotu występuje wiązanie potrójne ($3$ połączenia) – więc każdy atom azotu ma tu wartościowość **III**.

2. **W jonie prostym (w związkach jonowych):** w krysztale soli kuchennej nie ma osobnych cząsteczek ani „patyczków”, lecz naładowane jony. Tutaj wartościowość pierwiastka odpowiada **wartości bezwzględnej ładunku jego jonu prostego** – czyli samej liczbie ładunków, **bez znaku $+$ ani $-$**!
   - kation sodu $\text{Na}^+$ (ładunek $+1$) $\to$ sód ma wartościowość **I**,
   - kation magnezu $\text{Mg}^{2+}$ (ładunek $+2$) $\to$ magnez ma wartościowość **II**,
   - kation glinu $\text{Al}^{3+}$ (ładunek $+3$) $\to$ glin ma wartościowość **III**,
   - anion chlorkowy $\text{Cl}^-$ (ładunek $-1$) $\to$ chlor ma wartościowość **I**,
   - anion tlenkowy $\text{O}^{2-}$ (ładunek $-2$) $\to$ tlen ma wartościowość **II**,
   - anion siarczkowy $\text{S}^{2-}$ (ładunek $-2$) $\to$ siarka ma wartościowość **II**.

```scene
model: chemia/ukladanka-wartosciowosci
title: Wartościowość w jonach
caption: 'Każdy jon ma tyle żetonów + albo −, ile wynosi jego ładunek; żetony łączą się w pary. Pod rachunkiem – wartościowość: sama liczba ładunków, bez znaku, zapisana liczbą rzymską.'
height: 460
params: { tryb: jony, kation: Na+, anion: Cl-, kationy: 1, aniony: 1, rzymskie: true }
controls:
  - id: kation
    label: Kation
    type: choice
    value: Na+
    options:
      - { value: Na+, label: Na⁺ }
      - { value: Mg2+, label: Mg²⁺ }
      - { value: Ca2+, label: Ca²⁺ }
      - { value: Al3+, label: Al³⁺ }
  - id: anion
    label: Anion
    type: choice
    value: Cl-
    options:
      - { value: Cl-, label: Cl⁻ }
      - { value: S2-, label: S²⁻ }
steps:
  - title: Sód i chlor
    text: 'Kation $\text{Na}^+$ ma jeden żeton „+”, anion $\text{Cl}^-$ – jeden żeton „−”. Oba mają wartościowość **I**.'
    state: { kation: Na+, anion: Cl-, kationy: 1, aniony: 1 }
  - title: Magnez – dwa ładunki
    text: '$\text{Mg}^{2+}$ ma dwa żetony „+”, więc potrzebuje dwóch anionów $\text{Cl}^-$. Ładunek $+2$ bez znaku to wartościowość **II**.'
    state: { kation: Mg2+, anion: Cl-, kationy: 1, aniony: 2 }
  - title: Glin – trzy ładunki
    text: '$\text{Al}^{3+}$ ma trzy żetony „+” i wartościowość **III**.'
    state: { kation: Al3+, anion: Cl-, kationy: 1, aniony: 3 }
  - title: Anion siarczkowy
    text: 'Anion $\text{S}^{2-}$ ma dwa żetony „−”. Ładunek $-2$, a wartościowość siarki – **II** (bez minusa!).'
    state: { kation: Ca2+, anion: S2-, kationy: 1, aniony: 1 }
parts:
  - id: jony
    name: Jony i żetony ładunku
    text: 'Kationy u góry, aniony u dołu. Każdy żeton to jeden ładunek; linia łączy parę „+” i „−”, które się znoszą.'
  - id: bilans
    name: Bilans ładunków
    text: 'Suma wszystkich ładunków. W związku jonowym musi wynosić 0.'
  - id: wzor
    name: Wzór, nazwa i wartościowość
    text: 'Wzór pojawia się, gdy suma ładunków wynosi 0. Niżej – wartościowość jonów: wartość ładunku bez znaku, liczbą rzymską.'
  - id: kationy
    name: Liczba kationów
    text: 'Przyciski − i + odejmują albo dodają jeden kation.'
  - id: aniony
    name: Liczba anionów
    text: 'Przyciski − i + odejmują albo dodają jeden anion.'
```

```callout
kind: definicja
title: Wartościowość pierwiastka chemicznego
text: '**Wartościowość** to liczba połączeń (wiązań), które dany atom tworzy z innymi atomami w cząsteczce. W związkach jonowych wartościowość pierwiastka jest równa wartości bezwzględnej ładunku jego jonu prostego. Wartościowość zapisujemy zawsze **liczbami rzymskimi** (I, II, III, IV, V, VI, VII).'
```

```callout
kind: uwaga
title: Wartościowość to nie to samo co ładunek jonu!
text: 'Ładunek jonu zapisujemy cyfrą arabską **ze znakiem** w indeksie górnym (np. $\text{Mg}^{2+}$, $\text{O}^{2-}$). Wartościowość zapisujemy **liczbą rzymską bez znaku** – nad symbolem pierwiastka ($\overset{\text{II}}{\text{Mg}}\overset{\text{II}}{\text{O}}$, $\overset{\text{I}}{\text{H}}_2\overset{\text{II}}{\text{O}}$) albo w nawiasie w nazwie związku, np. tlenek węgla(IV). Nigdy nie piszemy „wartościowość $+2$” ani „$-2$”!'
```

## Stała i zmienna wartościowość – tabela niezbędnik

Część pierwiastków zachowuje się bardzo przewidywalnie: w swoich związkach ma zawsze **tę samą (stałą) wartościowość**. Inne – zwłaszcza niemetale takie jak węgiel, azot czy siarka – potrafią w różnych związkach tworzyć różną liczbę połączeń. Mówimy wtedy, że mają **zmienną wartościowość** (na przykład węgiel w czadzie $\text{CO}$ ma wartościowość II, a w tlenku węgla(IV) $\text{CO}_2$ ma wartościowość IV).

Poniższa tabela zawiera **kompletny zestaw wartościowości**, który warto opanować na pamięć – posłuży on w każdej kolejnej lekcji chemii:

| Pierwiastki lub grupa układu okresowego | Przykłady pierwiastków | Wartościowość | Stała czy zmienna? |
|---|---|---|---|
| **Grupa 1** | wodór ($\text{H}$), lit ($\text{Li}$), sód ($\text{Na}$), potas ($\text{K}$) | **I** | stała |
| **Grupa 2** | beryl ($\text{Be}$), magnez ($\text{Mg}$), wapń ($\text{Ca}$), bar ($\text{Ba}$) | **II** | stała |
| **Grupa 13** | bor ($\text{B}$), glin ($\text{Al}$) | **III** | stała |
| **Grupa 17** (w związkach z wodorem i metalami) | fluor ($\text{F}$), chlor ($\text{Cl}$), brom ($\text{Br}$), jod ($\text{I}$) | **I** | w tych związkach zawsze I |
| **Tlen** ($\text{O}$, grupa 16) | tlen ($\text{O}$) | **II** | stała (w szkolnych związkach) |
| **Węgiel** ($\text{C}$, grupa 14) | węgiel ($\text{C}$) | **II, IV** | zmienna |
| **Azot** ($\text{N}$, grupa 15) | azot ($\text{N}$) | **III, V** | zmienna |
| **Fosfor** ($\text{P}$, grupa 15) | fosfor ($\text{P}$) | **V** | (w związkach szkolnych V) |
| **Siarka** ($\text{S}$, grupa 16) | siarka ($\text{S}$) | **II, IV, VI** | zmienna |

## Jak zapamiętać wartościowości bez bezmyślnego wkuwania?

Dobra wiadomość: nie trzeba uczyć się tej tabeli na ślepo! Twój najlepszy sprzymierzeniec – **układ okresowy** – podpowiada niemal wszystko:

```scene
model: chemia/uklad-okresowy
title: Mapa wartościowości
caption: 'Podświetlone kratki to pierwiastki z tabeli wartościowości. Kliknij kratkę – karta pokaże jej wartościowość; kliknięcie numeru grupy podświetla całą kolumnę. Na telefonie stuknij mapkę u góry, żeby przesunąć lupę.'
height: 480
params: { tryb: wartosciowosc }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
steps:
  - title: Grupy 1, 2 i 13
    text: 'Podświetlona grupa **2**. W grupach 1, 2 i 13 wartościowość to ostatnia cyfra numeru grupy: **I**, **II** i **III**.'
    state: { tryb: wartosciowosc, z: 0, grupa: 2 }
  - title: 'Wapń: grupa 2'
    text: 'Wapń ($\text{Ca}$) stoi w grupie **2** – ma wartościowość **II**.'
    state: { tryb: wartosciowosc, z: 20, grupa: 2 }
  - title: 'Potas: grupa 1'
    text: 'Potas ($\text{K}$) stoi w grupie **1** – ma wartościowość **I**.'
    state: { tryb: wartosciowosc, z: 19, grupa: 1 }
  - title: 'Brom: 18 − 17'
    text: 'Brom ($\text{Br}$) jest w grupie **17**: $18 - 17 = 1$, więc w bromku sodu $\text{NaBr}$ ma wartościowość **I**.'
    state: { tryb: wartosciowosc, z: 35, grupa: 17 }
  - title: 'Tlen: 18 − 16'
    text: 'Tlen ($\text{O}$) jest w grupie **16**: $18 - 16 = 2$, czyli **II**.'
    state: { tryb: wartosciowosc, z: 8, grupa: 16 }
  - title: 'Siarka: parzysta grupa'
    text: 'Siarka ($\text{S}$) też jest w grupie **16** – parzystej, więc ma parzyste wartościowości: **II, IV, VI**.'
    state: { tryb: wartosciowosc, z: 16, grupa: 16 }
  - title: Twoja kolej
    text: 'Kliknij węgiel, azot i fosfor. Sprawdź, czy parzystość numeru grupy zgadza się z ich wartościowościami.'
    state: { tryb: wartosciowosc, z: 0 }
parts:
  - id: grupy
    name: Numery grup
    text: 'Kliknij numer grupy, żeby podświetlić całą kolumnę.'
  - id: kratka
    name: Karta pierwiastka
    text: 'Po kliknięciu kratki: nazwa, adres w układzie okresowym i wartościowość z tabeli lekcji.'
  - id: legenda
    name: Legenda
    text: 'Klucz: grupa 1 → I, grupa 2 → II, grupa 13 → III, grupa 17 → I.'
```

```callout
kind: wskazowka
title: Szybki klucz do wartościowości w układzie okresowym
text: '**1.** Dla **grup 1, 2 i 13** wartościowość równa się ostatniej cyfrze numeru grupy: $1 \to \text{I}$, $2 \to \text{II}$, $13 \to \text{III}$. **2.** Dla **grupy 17** (w związkach dwupierwiastkowych z wodorem i metalami) oraz dla **tlenu** (grupa 16) wystarczy odjąć numer grupy od $18$: dla grupy 17 to $18 - 17 = 1$ (**I**), a dla tlenu $18 - 16 = 2$ (**II**). **3.** Dla niemetali ze zmienną wartościowością parzystość numeru grupy podpowiada ciąg: **węgiel** (gr. 14 – parzysta) ma parzyste **II, IV**; **siarka** (gr. 16 – parzysta) ma parzyste **II, IV, VI**; **azot** (gr. 15 – nieparzysta) ma nieparzyste **III, V**, a **fosfor** (też gr. 15) ma **V**!'
```

Sprawdź, jak błyskawicznie ten klucz działa w praktyce:
- Potrzebujesz wartościowości **wapnia ($\text{Ca}$)**? Patrzysz w układ okresowy: grupa **2** $\to$ wartościowość **II**!
- Potrzebujesz wartościowości **potasu ($\text{K}$)**? Grupa **1** $\to$ wartościowość **I**!
- Potrzebujesz wartościowości **bromu ($\text{Br}$)** w bromku sodu ($\text{NaBr}$)? Grupa **17** ($18 - 17 = 1$) $\to$ wartościowość **I**!
- A wartościowość **siarki ($\text{S}$)**? Grupa **16** (parzysta!) $\to$ **II, IV, VI**!

```callout
kind: zapamietaj
title: Dwie „kotwice” na resztę kursu chemii
text: 'Dwie wartościowości przydadzą się częściej niż wszystkie pozostałe razem: **wodór ($\text{H}$) ma zawsze wartościowość I**, a **tlen ($\text{O}$) ma wartościowość II**. Znając tylko te dwie liczby, potrafisz odgadnąć wartościowość niemal każdego innego pierwiastka we wzorze!'
```

## Ćwiczenia i zadania

```flashcards
title: Szybki trening wartościowości (kliknij kartę, aby sprawdzić!)
cards:
  - { front: 'Pierwiastki grupy 1 (H, Li, Na, K...)', back: 'Wartościowość stała: **I**' }
  - { front: 'Pierwiastki grupy 2 (Be, Mg, Ca, Ba...)', back: 'Wartościowość stała: **II**' }
  - { front: 'Pierwiastki grupy 13 (np. glin Al)', back: 'Wartościowość stała: **III**' }
  - { front: 'Pierwiastki grupy 17 w związkach z wodorem i metalami (F, Cl, Br, I)', back: 'Wartościowość: **I**' }
  - { front: 'Tlen (O)', back: 'Wartościowość: **II**' }
  - { front: 'Węgiel (C)', back: 'Wartościowości: **II, IV**' }
  - { front: 'Azot (N) oraz fosfor (P)', back: 'Azot: **III, V**; fosfor: **V**' }
  - { front: 'Siarka (S)', back: 'Wartościowości: **II, IV, VI**' }
```

```match
title: Połącz opis jonu lub atomu z jego wartościowością
pairs:
  - { left: 'kation magnezu $\text{Mg}^{2+}$', right: 'wartościowość II' }
  - { left: 'kation glinu $\text{Al}^{3+}$', right: 'wartościowość III' }
  - { left: 'anion chlorkowy $\text{Cl}^-$', right: 'wartościowość I' }
  - { left: 'atom węgla w $\text{O}=\text{C}=\text{O}$', right: 'wartościowość IV' }
  - { left: 'atom azotu w $\text{N}\equiv\text{N}$', right: 'wartościowość III' }
  - { left: 'anion tlenkowy $\text{O}^{2-}$', right: 'wartościowość II' }
```

```reveal
title: 'Zadanie 1 – policz „ręce” w cząsteczce'
prompt: 'W cząsteczce pewnego gazu (etenu) dwa atomy węgla połączone są ze sobą wiązaniem podwójnym ($=$), a ponadto do każdego z tych atomów węgla przyczepione są pojedynczymi wiązaniami po dwa atomy wodoru. Jaką wartościowość ma węgiel, a jaką wodór w tej cząsteczce?'
hint: 'Policz wszystkie kreski (połączenia) wychodzące z JEDNEGO atomu węgla: nie zapomnij, że wiązanie podwójne to dwie kreski!'
idea: 'Wartościowość to liczba „rąk” atomu, czyli kresek, które z niego wychodzą. Liczymy kreski, a nie sąsiadów: wiązanie podwójne ($=$) to dwie kreski, czyli dwie ręce.'
parts:
  - label: 'Węgiel'
    steps:
      - eq: '\text{H}_2\text{C}=\text{CH}_2'
        op: 'Liczymy kreski jednego atomu węgla'
        why: 'Z atomu węgla wychodzą $2$ kreski do drugiego węgla (wiązanie podwójne) i po $1$ kresce do każdego z dwóch wodorów. Sąsiadów ma tylko trzech, ale rąk – więcej.'
      - eq: '2 + 1 + 1 = 4'
    final: '\text{wartościowość węgla} = \text{IV}'
  - label: 'Wodór'
    steps:
      - eq: '\text{H}-\text{C} \quad (1\ \text{połączenie})'
        op: 'Jedna kreska – jedna ręka'
        why: 'Każdy atom wodoru trzyma tylko jedno pojedyncze wiązanie z węglem.'
    final: '\text{wartościowość wodoru} = \text{I}'
```

```reveal
title: 'Zadanie 2 – z układu okresowego bez pudła'
prompt: 'Korzystając z układu okresowego, podaj wartościowość (lub wszystkie wartościowości poznane w klasie VII) dla pierwiastków: (a) bar $\text{Ba}$, (b) potas $\text{K}$, (c) jod $\text{I}$ w jodku potasu $\text{KI}$, (d) glin $\text{Al}$, (e) siarka $\text{S}$.'
hint: 'Sprawdź numer grupy każdego pierwiastka i zastosuj klucz z lekcji.'
idea: 'Korzystamy z klucza z lekcji. Grupy 1, 2 i 13 mają wartościowość stałą, równą ostatniej cyfrze numeru grupy. W grupie 17 (w związkach z metalami i z wodorem) odejmujemy numer grupy od $18$. Dla niemetali o zmiennej wartościowości parzysty numer grupy podpowiada parzyste wartościowości.'
parts:
  - label: '(a) bar'
    steps:
      - eq: '\text{Ba (grupa 2)}'
        op: 'Ostatnia cyfra numeru grupy'
        why: 'Metale grup 1, 2 i 13 mają wartościowość stałą – zawsze tę samą, równą ostatniej cyfrze numeru grupy.'
    final: '\text{Ba} \to \text{II}'
  - label: '(b) potas'
    steps:
      - eq: '\text{K (grupa 1)}'
        op: 'Ostatnia cyfra numeru grupy'
    final: '\text{K} \to \text{I}'
  - label: '(c) jod w $\text{KI}$'
    steps:
      - eq: '\text{I (grupa 17)}'
        op: 'Odejmujemy numer grupy od $18$'
        why: 'Tak działa klucz dla grupy 17 w związkach z metalami i z wodorem – a $\text{KI}$ to związek jodu z metalem, potasem.'
      - eq: '18 - 17 = 1'
    final: '\text{jod w KI} \to \text{I}'
  - label: '(d) glin'
    steps:
      - eq: '\text{Al (grupa 13)}'
        op: 'Ostatnia cyfra numeru grupy'
    final: '\text{Al} \to \text{III}'
  - label: '(e) siarka'
    steps:
      - eq: '\text{S (grupa 16)}'
        op: 'Parzysta grupa – parzyste wartościowości'
        why: 'Siarka ma wartościowość zmienną: w różnych związkach różną. Parzysty numer grupy ($16$) podpowiada kolejne parzyste wartościowości aż do VI.'
    final: '\text{S} \to \text{II, IV, VI}'
```

```reveal
title: 'Zadanie 3 – znajdź błąd w notatce'
prompt: 'W zeszycie pojawiły się trzy zapisy: (1) „Wartościowość tlenu w $\text{MgO}$ wynosi $-2$”, (2) „W cząsteczce $\text{O}=\text{C}=\text{O}$ węgiel ma wartościowość II, bo łączy się tylko z dwoma atomami tlenu”, (3) „Wartość bezwzględna ładunku jonu $\text{S}^{2-}$ wynosi $2$, więc siarka ma tu wartościowość II”. Które zdania zawierają błąd? Popraw je.'
hint: 'Zwróć uwagę na sposób zapisu wartościowości oraz na to, co dokładnie liczymy w wiązaniach podwójnych.'
idea: 'Wartościowość to liczba rąk atomu – zawsze dodatnia, zapisywana cyfrą rzymską, bez znaku. W wiązaniach liczymy kreski, a nie sąsiadów. W związku jonowym wartościowość pierwiastka to wartość bezwzględna ładunku jego jonu.'
parts:
  - label: 'Zdanie (1) – błędne'
    steps:
      - eq: '|-2| = 2'
        op: 'Zapisujemy bez znaku, cyfrą rzymską'
        why: '$-2$ to ładunek anionu $\text{O}^{2-}$, a nie wartościowość. Ręce nie mogą być „ujemne” – ich liczba jest zawsze dodatnia.'
    final: '\text{tlen w MgO ma wartościowość II}'
  - label: 'Zdanie (2) – błędne'
    steps:
      - eq: '\text{O}=\text{C}=\text{O}'
        op: 'Liczymy kreski przy węglu'
        why: 'Węgiel ma tylko dwóch sąsiadów, ale z każdym łączy go wiązanie podwójne – dwie kreski. Wartościowość to liczba kresek, nie sąsiadów.'
      - eq: '2 + 2 = 4'
    final: '\text{węgiel w CO}_2 \text{ ma wartościowość IV}'
  - label: 'Zdanie (3) – poprawne!'
    steps:
      - eq: '|-2| = 2'
        op: 'Wartościowość II – zapis jest poprawny'
        why: 'W związkach jonowych wartościowość pierwiastka to wartość bezwzględna ładunku jego jonu (sama wielkość, bez znaku), zapisana cyfrą rzymską.'
    final: '\text{siarka w S}^{2-} \text{ ma wartościowość II}'
result: 'Błędne są zdania **(1)** i **(2)**, zdanie **(3)** jest poprawne. Poprawki: tlen w $\text{MgO}$ ma wartościowość **II**, nie $-2$; węgiel w $\text{O}=\text{C}=\text{O}$ ma wartościowość **IV**, bo tworzy $4$ połączenia.'
```

## Sprawdź się

```quiz
title: Sprawdź się – wartościowość pierwiastków
questions:
  - question: 'Czym jest wartościowość pierwiastka w cząsteczce?'
    options:
      - text: 'Liczbą połączeń (wiązań), które jeden atom tego pierwiastka tworzy z innymi atomami.'
        correct: true
      - text: 'Liczbą protonów w jądrze tego atomu.'
        feedback: 'Liczba protonów to liczba atomowa (Z), a nie wartościowość.'
      - text: 'Masą jednego atomu wyrażoną w gramach.'
        feedback: 'Wartościowość opisuje zdolność do tworzenia połączeń, nie masę atomu.'
    explanation: 'W cząsteczce wartościowość oznacza liczbę wiązań tworzonych przez dany atom z sąsiednimi atomami.'
  - question: 'Jaką wartościowość ma pierwiastek tworzący kation Al³⁺ oraz pierwiastek tworzący anion O²⁻?'
    options:
      - text: 'glin: III, tlen: II'
        correct: true
      - text: 'glin: +3, tlen: -2'
        feedback: '+3 i -2 to ładunki jonów. Wartościowość zapisujemy liczbami rzymskimi bez znaku!'
      - text: 'glin: II, tlen: III'
        feedback: 'Sprawdź liczby ładunków przy obu symbolach: przy glinie stoi 3+, a przy tlenie 2-.'
    explanation: |
      W prostym jonie wartościowość odpowiada wartości bezwzględnej ładunku zapisanej liczbą rzymską bez znaku:

      $$
      \text{Al}^{3+} \text{ (ładunek } +3\text{)} \to \text{wartościowość III}
      $$

      $$
      \text{O}^{2-} \text{ (ładunek } -2\text{)} \to \text{wartościowość II}
      $$
  - question: 'Jakie wartościowości przyjmuje siarka (S) w związkach omawianych w szkole podstawowej?'
    options:
      - text: 'II, IV, VI'
        correct: true
      - text: 'I, III, V'
        feedback: 'Siarka leży w parzystej grupie 16 – jej typowe wartościowości są parzyste!'
      - text: 'tylko II'
        feedback: 'Siarka ma zmienną wartościowość: np. II w H₂S, IV w SO₂ oraz VI w SO₃ i H₂SO₄.'
    explanation: 'Siarka leży w grupie 16 i przyjmuje parzyste wartościowości: II, IV oraz VI.'
  - question: 'Która grupa pierwiastków ma w związkach STAŁĄ wartościowość równą II?'
    options:
      - text: 'grupa 2 (np. magnez, wapń, bar)'
        correct: true
      - text: 'grupa 1 (np. sód, potas)'
        feedback: 'Pierwiastki grupy 1 mają stałą wartościowość równą I.'
      - text: 'grupa 13 (np. glin)'
        feedback: 'Pierwiastki grupy 13 mają stałą wartościowość równą III.'
    explanation: 'Dla grup 1, 2 i 13 wartościowość stała odpowiada ostatniej cyfrze numeru grupy: I, II i III.'
  - question: 'Jakie wartościowości przypisujemy azotowi (N) i węglowi (C) zgodnie z tabelą?'
    options:
      - text: 'azot: III, V; węgiel: II, IV'
        correct: true
      - text: 'azot: II, IV; węgiel: III, V'
        feedback: 'Zamieniono je miejscami! Węgiel jest w parzystej grupie 14 (II, IV), a azot w nieparzystej grupie 15 (III, V).'
      - text: 'azot: I; węgiel: IV'
        feedback: 'Oba te niemetale mają zmienną wartościowość.'
    explanation: 'Węgiel przyjmuje wartościowości II i IV, natomiast azot – III i V.'
```

## Podsumowanie

- **Wartościowość** w cząsteczce oznacza liczbę połączeń (wiązań) tworzonych przez atom z innymi atomami, a w prostym jonie odpowiada wartości bezwzględnej jego ładunku.
- Wartościowość zapisujemy zawsze **liczbami rzymskimi** i **bez znaku** ($+$ ani $-$).
- Stałą wartościowość mają m.in.: **grupa 1 – I**, **grupa 2 – II**, **grupa 13 – III** oraz **tlen – II**; **grupa 17** w związkach z wodorem i metalami ma wartościowość **I**.
- Zmienną wartościowość mają m.in.: **węgiel (II, IV)**, **azot (III, V)** oraz **siarka (II, IV, VI)**; dla **fosforu** zapamiętujemy wartościowość **V**.
- Układ okresowy stanowi mapę wartościowości: w grupach 1, 2 i 13 wskazuje ją cyfra jedności numeru grupy, a dla tlenu i grupy 17 – różnica $18$ minus numer grupy.
