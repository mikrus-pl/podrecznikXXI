---
title: 'Projekt badawczy: wykład popularnonaukowy i analiza historycznych błędów matematycznych'
requirements: ["S1.3", "S1.5", "VI.1"]
minutes: 45
status: szkic
goals:
  - weźmiesz udział (stacjonarnie lub online) w wykładzie popularnonaukowym dotyczącym matematyki, pogłębisz formalnie wybrane zagadnienie z tego wykładu i opracujesz własne refleksje,
  - odtworzysz kontekst historyczny wybranego błędu matematycznego, fałszywej hipotezy lub długo nierozwiązanego problemu oraz wskażesz precyzyjne źródło błędnej intuicji lub luki dowodowej,
  - zweryfikujesz wybrane twierdzenie, kontrprzykład lub fałszywy dowód za pomocą wieloetapowego, ścisłego rozumowania matematycznego,
  - sformułujesz wnioski na temat natury matematyki i procesu poznania matematycznego oraz zaprezentujesz wyniki projektu w formie ustalonej z nauczycielem.
keywords: [wykład popularnonaukowy, historia matematyki, historyczny błąd matematyczny, fałszywa hipoteza, liczby Fermata, błąd d'Alemberta, długo nierozwiązany problem, natura matematyki, kontrprzykład, ścisłość dowodu]
---

## Kiedy mylą się geniusze – i dlaczego błędy napędzają rozwój matematyki?

W 1640 roku jeden z najwybitniejszych matematyków w dziejach, **Pierre de Fermat**, przyjrzał się ciągowi liczb określonych wzorem:

$$
F_n = 2^{2^n} + 1
$$

Policzmy pierwsze pięć wyrazów tego ciągu (dla $n = 0, 1, 2, 3, 4$):

- $F_0 = 2^{1} + 1 = 3$ – liczba pierwsza,
- $F_1 = 2^{2} + 1 = 5$ – liczba pierwsza,
- $F_2 = 2^{4} + 1 = 17$ – liczba pierwsza,
- $F_3 = 2^{8} + 1 = 257$ – liczba pierwsza,
- $F_4 = 2^{16} + 1 = 65\,537$ – również liczba pierwsza!

Pięć kolejnych wartości, sięgających aż ponad sześćdziesięciu pięciu tysięcy, okazało się liczbami pierwszymi. Fermat był absolutnie przekonany, że wzór $2^{2^n} + 1$ generuje **wyłącznie** liczby pierwsze dla każdej liczby naturalnej $n$. Z powodu gigantycznych rachunków (kolejny wyraz, $F_5 = 2^{32} + 1$, wynosi już $4\,294\,967\,297$) przez niemal sto lat nikt nie potrafił sprawdzić tej hipotezy ręcznie. Dopiero w 1732 roku **Leonhard Euler** znalazł dzielnik liczby $F_5$ – liczbę pierwszą $641$ – i jednym uderzeniem obalił słynną hipotezę Fermata! Co więcej, do dzisiaj nie znaleziono ani jednej kolejnej pierwszej liczby Fermata dla $n \ge 5$.

Dlaczego ta historia jest bezcenna pod koniec liceum? Ponieważ obala szkolny mit, jakoby matematyka była gotowym muzeum bezbłędnych prawd wyrytych w kamieniu. W rzeczywistości matematyka rozwija się dzięki śmiałym hipotezom, wykładom inspirującym nowe pokolenia, a także **błędom i lukom w dowodach**, których wykrywanie wymusza precyzyjniejsze definicje i nowe teorie. W tym projekcie badawczym wcielisz się w badacza i popularyzatora: przeanalizujesz **historyczny błąd lub fałszywą hipotezę** oraz nauczysz się **pogłębiać formalnie zagadnienia poznane na wykładzie popularnonaukowym**.

```recap
title: 'Zanim zaczniesz projekt – przypomnij sobie narzędzia krytycznej weryfikacji'
prompt: 'Aby samodzielnie rozebrać historyczny błąd na czynniki pierwsze lub zweryfikować tezę z wykładu popularnonaukowego, potrzebujesz czterech precyzyjnych narzędzi z poziomu podstawowego.'
tabs:
  - label: 'Dowód i kontrprzykład'
    text: 'Nawet bardzo długa seria udanych przykładów nie dowodzi twierdzenia ogólnego – wystarczy jeden kontrprzykład, aby bezpowrotnie obalić fałszywą hipotezę.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: 'Wróć do lekcji o uzasadnieniach i dowodach'
  - label: 'Dziedzina i zakaz dzielenia przez zero'
    text: 'Wiele pozornie perfekcyjnych „dowodów” paradoksów (np. $1 = 2$) ukrywa dzielenie przez wyrażenie równe zeru. Każde skracanie ułamka lub dzielenie stronami wymaga jawnego sprawdzenia, że dzielnik jest różny od zera.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: 'Wróć do równań wymiernych i dziedziny'
  - label: 'Równoprawność wyników w Ω'
    text: 'Klasyczny wzór $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ działa wyłącznie wtedy, gdy wszystkie zdarzenia elementarne w przestrzeni $\Omega$ mają identyczne prawdopodobieństwo.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: 'Wróć do prawdopodobieństwa klasycznego'
  - label: 'Jak to się łączy z dzisiejszym projektem?'
    text: 'W projekcie badawczym nie poprzestajesz na opowiedzeniu anegdoty historycznej ani na samym wysłuchaniu wykładu: samodzielnie przeprowadzasz wieloetapowe obliczenia i dowody, aby wskazać konkretny moment błędu lub uzupełnić pominięty przez popularyzatora krok rozumowania.'
```

## Dwie ścieżki projektu badawczego i warsztat pracy

Twój projekt może zostać zrealizowany indywidualnie albo w małym zespole. Łączy dwa cenne doświadczenia matematyczne: **pracę z wykładem popularnonaukowym** oraz **badanie historycznego błędu, fałszywej hipotezy lub długo nierozwiązanego problemu**.

```callout
kind: definicja
title: 'Czym różni się referat od prawdziwego projektu badawczego z matematyki?'
text: |
  - **Ścieżka wykładu popularnonaukowego:** uczestniczysz (stacjonarnie na uczelni, festiwalu nauki lub online na renomowanym kanale akademickim) w wykładzie popularnonaukowym o matematyce. Zamiast streścić cały wykład, wybierasz **jedno konkretne twierdzenie lub paradoks**, samodzielnie odtwarzasz jego ścisły dowód lub przykład liczbowy i formułujesz własne refleksje o tym, co popularyzator musiał uprościć.
  - **Ścieżka błędu historycznego lub długo nierozwiązanego problemu:** odtwarzasz epokę i motywację badaczy, zapisujesz oryginalną hipotezę lub wadliwy dowód, **wskazujesz matematycznie źródło błędu lub trudności** oraz wyciągasz wnioski o tym, jak rozwija się wiedza matematyczna.
```

Przejdź przez pięć uporządkowanych etapów realizacji projektu – ta sama struktura sprawdzi się w eseju, prezentacji slajdowej, plakacie naukowym oraz referacie przed klasą.

```steps
title: 'Pięć etapów realizacji projektu badawczego'
steps:
  - icon: '1'
    title: 'Udział w wykładzie lub wybór zagadnienia historycznego'
    text: 'Wysłuchaj wykładu popularnonaukowego (stacjonarnie lub online, np. z cyklu wykładów wydziałów matematyki uczelni wyższych) albo wybierz z banku tematów konkretny błąd historyczny, fałszywą hipotezę lub słynny problem, który czekał na rozwiązanie przez dziesięciolecia.'
  - icon: '2'
    title: 'Odtworzenie kontekstu i sformułowanie problemu'
    text: 'Zapisz dokładnie epokę, autorów oraz treść postawionego pytania. Wyjaśnij w zrozumiałym języku, dlaczego w tamtym czasie hipoteza brzmiała niezwykle wiarygodnie lub dlaczego problem wydawał się nie do ruszenia.'
  - icon: '3'
    title: 'Ścisła weryfikacja matematyczna krok po kroku'
    text: 'To serce projektu! Samodzielnie przelicz kluczowy kontrprzykład, rozbierz wadliwy krok dowodu albo udowodnij w pełni twierdzenie zasygnalizowane skrótowo podczas wykładu – bez żadnych przeskoków logicznych.'
  - icon: '4'
    title: 'Analiza źródła błędnej intuicji i wnioski o naturze matematyki'
    text: 'Odpowiedz na głębsze pytania: jaka pułapka poznawcza zwiodła autorów (np. uogólnianie z małych liczb, ukryte założenie, mylenie skończoności z nieskończonością)? Czego ta historia uczy o rygorze dowodu i sposobie powstawania nowych działów matematyki?'
  - icon: '5'
    title: 'Prezentacja wyników w formie ustalonej z nauczycielem'
    text: 'Przygotuj klarowną prezentację, raport, plakat lub krótki wykład dla klasy (z podaną bibliografią oraz oddzielnym slajdem pokazującym ścisłe obliczenia). Zadbaj o to, aby odbiorcy zrozumieli zarówno kontekst, jak i konkretny mechanizm matematyczny.'
done: 'Zobacz teraz dwa wzorcowe opracowania pokazujące, jak połączyć kontekst historyczny ze ścisłym dowodem!'
```

```callout
kind: wskazowka
title: 'Jak aktywnie uczestniczyć w wykładzie popularnonaukowym?'
text: |
  Podczas wykładu podziel notatkę na trzy kolumny:
  1. **Główna idea** – jaki problem rozwiązuje wykładowca i jaką intuicję podsuwa?
  2. **Punkt uproszczenia** – w którym momencie prowadzący mówi „można udowodnić, że…” lub podaje zaskakujący fakt bez rachunku? To idealny punkt zaczepienia do Twojego pogłębienia!
  3. **Pytanie własne** – czy dany fakt działa dla mniejszych przykładów, co się zmieni po osłabieniu założeń i jak zapisać ten wynik formalnie?
```

## Studium przypadku 1: Fałszywa hipoteza Fermata i algebraiczny majstersztyk Eulera

Wróćmy do hipotezy Fermata z 1640 roku: *„Dla każdej liczby naturalnej $n \ge 0$ liczba $F_n = 2^{2^n} + 1$ jest pierwsza”*. Jak Leonhard Euler obalił ją dla $n = 5$ bez współczesnego kalkulatora? Zamiast dzielić na ślepo dziesięciocyfrową liczbę $4\,294\,967\,297$ przez wszystkie kolejne liczby pierwsze, Euler wykorzystał teorię dzielników i sprytną własność liczby **$641$**:

- z jednej strony $641 = 5 \cdot 128 + 1 = 5 \cdot 2^7 + 1$, więc $5 \cdot 2^7 = 640$ (czyli jest o $1$ mniejsze od $641$),
- z drugiej strony $641 = 625 + 16 = 5^4 + 2^4$, więc $2^4 = 641 - 5^4$.

Zobacz, jak te dwie proste równości wraz ze wzorem na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$ wystarczają do w pełni ścisłego dowodu podzielności liczby $2^{32} + 1$ przez $641$!

```derivation
title: 'Obalenie hipotezy Fermata bez kalkulatora'
intro: 'Wykazujemy, że liczba Fermata $F_5 = 2^{32} + 1$ jest liczbą złożoną, ponieważ dzieli się bez reszty przez $641$ (przy czym $1 < 641 < 2^{32} + 1$, gdyż $641 < 1024 = 2^{10} < 2^{32} + 1$).'
task: '641 \mid 2^{32} + 1'
idea: 'Plan: korzystamy z dwóch równości z liczbą $641$ – $2^4 = 641 - 5^4$ oraz $5 \cdot 2^7 = 640 = 641 - 1$. Pierwszą wstawiamy do $2^{32} = 2^4 \cdot 2^{28}$, żeby czynnik $641$ pojawił się jawnie. Resztę zwijamy w $640^4 - 1$, a wzór na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$ wydobywa z niej czynnik $640 + 1 = 641$.'
steps:
  - label: 'Podstawienie'
    text: 'Wyodrębniamy czynnik $2^4 = 16$ – przy mnożeniu potęg o tej samej podstawie wykładniki się dodają ($4 + 28 = 32$):'
    eq: 'F_5 = 2^{32} + 1 = 2^4 \cdot 2^{28} + 1'
    op: 'Zastępujemy czynnik $2^4$ różnicą $641 - 5^4$'
    why: 'Ponieważ $5^4 + 2^4 = 625 + 16 = 641$, to $2^4 = 641 - 5^4$. Podstawienie wprowadza jawny czynnik $641$ oraz potęgę $5^4$, która połączy się z $2^{28}$.'
  - eq: 'F_5 = (641 - 5^4) \cdot 2^{28} + 1'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność mnożenia: $(641 - 5^4) \cdot 2^{28} = 641 \cdot 2^{28} - 5^4 \cdot 2^{28}$.'
  - eq: 'F_5 = 641 \cdot 2^{28} - 5^4 \cdot 2^{28} + 1'
    op: 'Grupujemy dwa ostatnie składniki w różnicę'
    why: 'Wyciągamy minus przed nawias, więc znaki w środku się zmieniają: $-5^4 \cdot 2^{28} + 1 = -(5^4 \cdot 2^{28} - 1)$. Pierwszy składnik jest już wielokrotnością $641$ – wystarczy wykazać, że nawias też nią jest.'
  - label: 'Zwinięcie potęg'
    eq: 'F_5 = 641 \cdot 2^{28} - (5^4 \cdot 2^{28} - 1)'
    op: 'Zapisujemy $2^{28} = (2^7)^4$ i łączymy potęgi o wykładniku $4$'
    why: 'Potęga potęgi: $(2^7)^4 = 2^{7 \cdot 4} = 2^{28}$. Iloczyn potęg o tym samym wykładniku to potęga iloczynu: $5^4 \cdot (2^7)^4 = (5 \cdot 2^7)^4$, a $5 \cdot 2^7 = 5 \cdot 128 = 640$ – dokładnie o $1$ mniej niż $641$.'
  - label: 'Różnica kwadratów'
    eq: 'F_5 = 641 \cdot 2^{28} - (640^4 - 1)'
    op: 'Rozkładamy $640^4 - 1$ wzorem na różnicę kwadratów'
    why: '$640^4 - 1 = (640^2)^2 - 1^2$, więc ze wzoru $a^2 - b^2 = (a - b)(a + b)$ dostajemy $(640^2 - 1)(640^2 + 1)$.'
  - eq: 'F_5 = 641 \cdot 2^{28} - (640^2 - 1)(640^2 + 1)'
    op: 'Jeszcze raz różnica kwadratów: $640^2 - 1$'
    why: '$640^2 - 1 = 640^2 - 1^2 = (640 - 1)(640 + 1)$ – i pojawia się czynnik $640 + 1 = 641$.'
  - eq: 'F_5 = 641 \cdot 2^{28} - (640 - 1)(640 + 1)(640^2 + 1)'
    op: 'Wstawiamy $640 - 1 = 639$ oraz $640 + 1 = 641$'
  - label: 'Wspólny czynnik'
    eq: 'F_5 = 641 \cdot 2^{28} - 639 \cdot 641 \cdot (640^2 + 1)'
    op: 'Wyłączamy wspólny czynnik $641$ przed nawias'
    why: 'Oba składniki zawierają czynnik $641$ – to rozdzielność mnożenia czytana od końca. W nawiasie zostaje różnica iloczynów liczb całkowitych, czyli liczba całkowita.'
final: 'F_5 = 641 \cdot \bigl(2^{28} - 639(640^2 + 1)\bigr)'
result: 'Liczba $F_5 = 2^{32} + 1$ dzieli się przez $641$, więc nie jest liczbą pierwszą. Wartość nawiasu wynosi dokładnie $6\,700\,417$ (również jest liczbą pierwszą), zatem $F_5 = 641 \cdot 6\,700\,417$. Hipoteza Fermata została ściśle obalona jednym kontrprzykładem – i to bez żmudnego dzielenia dziesięciocyfrowej liczby!'
```

**Wnioski o naturze matematyki z historii hipotezy Fermata:**
- **Źródło błędnej intuicji:** Fermat zaufał indukcji niezupełnej (uogólnieniu z pięciu początkowych wyrazów) oraz ograniczeniom rachunkowym swojej epoki.
- **Rozwój wiedzy matematycznej:** chociaż sama hipoteza okazała się fałszywa, liczby Fermata stały się fundamentem genialnego odkrycia Carla Friedricha Gaussa z 1796 roku (uzupełnionego później dowodem konieczności przez Pierre'a Wantzela w 1837 roku) – okazało się, że wielokąt foremny o nieparzystej liczbie boków można skonstruować cyrklem i linijką dokładnie wtedy, gdy liczba jego boków jest pierwszą liczbą Fermata lub iloczynem różnych pierwszych liczb Fermata (np. $17$-kąt foremny)! Fałszywa hipoteza zaowocowała trwałym odkryciem.

## Studium przypadku 2: Błąd d'Alemberta i anatomia ukrytych luk w dowodach

Nie tylko hipotezy bywają fałszywe – błędy zdarzają się również w opublikowanych „dowodach” i rozumowaniach znakomitych uczonych. Rozważmy dwa pouczające przykłady o zupełnie różnych źródłach.

Pierwszy pochodzi z XVIII wieku: słynny francuski matematyk i współautor *Wielkiej Encyklopedii*, **Jean le Rond d'Alembert**, obliczał prawdopodobieństwo wyrzucenia co najmniej jednego orła przy rzucaniu symetryczną monetą co najwyżej dwa razy (grę przerywamy natychmiast po pierwszym orle). D'Alembert wypisał trzy możliwe zakończenia gry:
- od razu orzeł ($\text{O}$),
- najpierw reszka, potem orzeł ($\text{R}, \text{O}$),
- dwie reszki ($\text{R}, \text{R}$),

po czym uznał te trzy scenariusze za **jednakowo prawdopodobne** i ogłosił wynik $\frac{2}{3}$. Prześledźmy, na czym dokładnie polegał ten błąd!

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Przypomnij sobie w obrazie: dwa rzuty monetą'
caption: 'Tabelka wszystkich par dwóch rzutów: wiersz – pierwszy rzut, kolumna – drugi (O – orzeł, R – reszka). Przyciski w scenie dokładają serie rzutów.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-monety }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    value: co-najmniej-orzel
    options:
      - { value: co-najmniej-orzel, label: co najmniej jeden orzeł }
      - { value: dwie-reszki, label: dwie reszki }
steps:
  - title: Cztery równe pola
    text: 'Dwa pełne rzuty dają $4$ jednakowo prawdopodobne pary. Co najmniej jeden orzeł – $3$ pola z $4$, czyli $\frac{3}{4}$.'
    state: { zdarzenie: co-najmniej-orzel, proby: 0 }
  - title: Gdzie jest „od razu orzeł”?
    text: 'Zakończenie gry „O” z listy d''Alemberta to dwa pola naraz: $(\text{O}, \text{O})$ i $(\text{O}, \text{R})$. Dlatego ma wagę $\frac{1}{2}$, a nie $\frac{1}{3}$.'
    focus: wyniki
    state: { zdarzenie: co-najmniej-orzel, proby: 0 }
  - title: Doświadczenie rozstrzyga
    text: 'Po $1000$ seriach częstość leży blisko $0{,}75$, a nie $0{,}67$. Model d''Alemberta przegrywa z doświadczeniem.'
    focus: wykres
    state: { zdarzenie: co-najmniej-orzel, proby: 1000 }
  - title: Twoja kolej
    text: 'Wybierz „dwie reszki”. Jaką szansę przypisał im d''Alembert, a jaką pokazuje tabelka i seria rzutów?'
    state: { zdarzenie: dwie-reszki, proby: 0 }
parts:
  - id: wyniki
    name: Tabelka par
    text: 'Wszystkie $4$ równie prawdopodobne wyniki dwóch rzutów.'
  - id: zdarzenie
    name: Zdarzenie A
    text: 'Opis zdarzenia i liczba wszystkich par.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Liczba pól sprzyjających przez $4$.'
  - id: wykres
    name: Częstość
    text: 'Częstość po kolejnych rzutach zbliża się do przerywanej linii $P(A)$.'
  - id: losowanie
    name: Przyciski losowania
    text: 'Pojedynczy rzut albo serie $10$, $100$, $1000$ rzutów.'
```

```derivation
title: 'Anatomia błędu d''Alemberta – nierównoprawne scenariusze'
intro: 'Badamy doświadczenie: rzucamy symetryczną monetą aż do pierwszego orła, lecz nie więcej niż dwa razy. Wyznaczamy poprawne prawdopodobieństwo zdarzenia $A$ („wypadł co najmniej jeden orzeł”) i wskazujemy lukę w rozumowaniu d''Alemberta.'
task: 'P(A)'
idea: 'Wzór „liczba sprzyjających przez liczbę wszystkich” działa tylko dla wyników **jednakowo prawdopodobnych**. Trzy zakończenia gry wypisane przez d''Alemberta takie nie są, więc liczymy w pełnej przestrzeni dwóch rzutów – tam każdy z $4$ wyników ma szansę $\frac{1}{4}$ – a potem dodajemy wagi scenariuszy sprzyjających.'
steps:
  - text: 'Nawet jeśli po pierwszym orle nie wykonujemy drugiego rzutu, pierwsza gałąź ($\text{O}$) obejmuje dokładnie połowę wszystkich możliwości symetrycznej monety. Pełna przestrzeń dwóch niezależnych rzutów ma $4$ równoprawne wyniki:'
    eq: '\Omega = \{(\text{O}, \text{O}),\; (\text{O}, \text{R}),\; (\text{R}, \text{O}),\; (\text{R}, \text{R})\}'
    op: 'Przypisujemy wagi trzem zakończeniom gry'
    why: 'Zakończenie „od razu orzeł” obejmuje dwie pary: $(\text{O}, \text{O})$ i $(\text{O}, \text{R})$ – niewykonany drugi rzut nie zmienia szansy pierwszego. Każde z dwóch pozostałych zakończeń to tylko jedna para.'
  - eq: 'P(\text{O}) = \frac{1}{2}, \qquad P(\text{R}, \text{O}) = \frac{1}{4}, \qquad P(\text{R}, \text{R}) = \frac{1}{4}'
    op: 'Dodajemy wagi dwóch scenariuszy sprzyjających'
    why: 'Scenariusze „$\text{O}$” oraz „$\text{R}, \text{O}$” są rozłączne, więc ich prawdopodobieństwa się dodają. Nie wolno liczyć „$2$ z $3$”, bo scenariusze mają różne wagi: $\frac{1}{2} \neq \frac{1}{4}$.'
final: 'P(A) = \frac{1}{2} + \frac{1}{4} = \frac{3}{4}'
result: 'Poprawne prawdopodobieństwo wynosi $\frac{3}{4}$ ($75\%$), a nie $\frac{2}{3}$ (około $66{,}7\%$). Błąd d''Alemberta wynikał z utożsamienia „trzech różnych historii gry” z „trzema jednakowo prawdopodobnymi zdarzeniami elementarnymi”.'
```

Drugi przykład pokazuje klasyczną **lukę algebraiczną** w pozornie nienagannym „dowodzie”, że $1 = 2$. Takie fałszywe dowody świetnie uczą nawyku sprawdzania każdego pojedynczego przejścia.

```derivation
title: 'Chirurgiczna diagnoza fałszywego dowodu równości 1 = 2'
intro: 'Przeanalizujmy słynny ciąg przekształceń rozpoczynający się od dwóch równych liczb $a = b$ (przy $b \neq 0$) i wskażmy dokładny krok, w którym łamie się logika.'
idea: 'Sprawdzamy kolejno, czy każde przejście jest dozwolone przy założeniu $a = b$. Dozwolone są ruchy, które da się cofnąć: dodanie, odjęcie, pomnożenie obu stron przez tę samą liczbę, zastąpienie wyrażenia równym mu wyrażeniem. Dzielenie przez zero do nich nie należy – w ogóle nie jest określone.'
steps:
  - text: 'Zakładamy, że dwie liczby rzeczywiste niezerowe $a$ i $b$ są równe:'
    eq: 'a = b'
    op: 'Mnożymy obie strony przez $a$ (krok poprawny)'
    why: 'Pomnożenie obu stron równości przez tę samą liczbę zawsze zachowuje równość.'
  - eq: 'a^2 = ab'
    op: 'Odejmujemy $b^2$ od obu stron (krok poprawny)'
    why: 'Odjęcie tej samej liczby od obu stron też zawsze zachowuje równość.'
  - eq: 'a^2 - b^2 = ab - b^2'
    op: 'Rozkładamy obie strony na czynniki (krok poprawny)'
    why: 'Po lewej różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$, po prawej wyłączamy $b$: $ab - b^2 = b(a - b)$. To tożsamości prawdziwe dla wszystkich $a, b \in \mathbb{R}$.'
  - eq: '(a - b)(a + b) = b(a - b)'
    op: 'TU KRYJE SIĘ BŁĄD: autor „dowodu” dzieli obie strony przez $(a - b)$'
    why: 'Z założenia $a = b$ różnica $a - b$ wynosi dokładnie $0$. Równość $0 \cdot (a + b) = 0 \cdot b$ jest prawdziwa dla **dowolnych** liczb, więc nie wynika z niej nic o $a + b$ i $b$. Dzielenie przez zero jest niedozwolone i pozwala „wyprowadzić” każdą fałszywą równość.'
  - eq: 'a - b = 0 \implies \text{dzielenie przez } (a - b) \text{ jest zabronione}'
    note: 'Gdyby bezprawnie pominąć czynnik $(a - b)$, otrzymalibyśmy $a + b = b$, a po wstawieniu $a = b$ równość $2b = b$ (skąd po podzieleniu przez $b \neq 0$ wynikałoby $2 = 1$). W rzeczywistości z równości $0 \cdot (a + b) = 0 \cdot b$ nie wynika równość $a + b = b$.'
result: 'Pierwsze $3$ przejścia (mnożenie przez $a$, odjęcie $b^2$, rozkład na czynniki) są w $100\%$ poprawne; cała sprzeczność powstaje w jednym ukrytym ruchu – podzieleniu przez czynnik $a - b$, który z założenia $a = b$ jest równy zeru.'
```

```callout
kind: ciekawostka
title: 'Słynne długo nierozwiązane problemy i luki, które zmieniły matematykę'
text: |
  - **Piąty postulat Euklidesa (ok. 300 p.n.e. – XIX w.):** przez ponad dwa tysiące lat matematycy próbowali *udowodnić* postulat równoległych na podstawie pozostałych aksjomatów i wielokrotnie ogłaszali wadliwe dowody (ukrywające w środku równoważne założenia). Dopiero próby dowodu nie wprost (Łobaczewski, Bolyai, Gauss) doprowadziły do przełomowego odkrycia **geometrii nieeuklidesowych**!
  - **Twierdzenie o czterech barwach (1852 – 1976):** w 1879 roku Alfred Kempe opublikował „dowód”, że każdą mapę na płaszczyźnie da się pokolorować czterema kolorami. Świat matematyczny uznawał go za poprawny przez **11 lat**, zanim Percy Heawood wykrył w 1890 roku subtelną lukę geometryczną. Pełnego dowodu (z pomocą komputera) dokonali dopiero Kenneth Appel i Wolfgang Haken w 1976 roku.
  - **Wielkie Twierdzenie Fermata (1637 – 1995):** słynna notatka na marginesie książki o braku dodatnich rozwiązań całkowitych równania $x^n + y^n = z^n$ dla $n \ge 3$ czekała na pełny dowód $358$ lat. Gdy Andrew Wiles ogłosił pierwszy dowód w 1993 roku, recenzenci wykryli w nim poważną lukę – jej załatanie zajęło Wilesowi i Richardowi Taylorowi kolejny rok wytężonej pracy!
```

## Bank tematów do projektu badawczego

Poniższa tabela zawiera gotowe propozycje tematów łączących udział w wykładzie popularnonaukowym ze ścisłą analizą błędów historycznych, fałszywych hipotez i długo nierozwiązanych problemów.

| Propozycja tematu projektu | Kontekst historyczny lub punkt wyjścia z wykładu | Zagadnienie do formalnego opracowania i wnioski o naturze matematyki |
|---|---|---|
| **Fałszywe wzory na liczby pierwsze** | Liczby Fermata ($2^{2^n} + 1$), wielomian Eulera ($n^2 + n + 41$), wczesne przypuszczenia o liczbach Mersenne'a ($2^p - 1$) | Przeprowadzenie dowodów złożoności wybranych wyrazów; wyjaśnienie, dlaczego żaden niestały wielomian o współczynnikach całkowitych nie daje wyłącznie liczb pierwszych. |
| **Paradoksy nieskończoności i szeregów** | Wykład popularnonaukowy o hotelu Hilberta, paradoksach Zenona lub rozbieżności szeregu harmonicznego (Mikołaj z Oresme, XIV w.) | Ścisłe wykazanie rozbieżności szeregu harmonicznego albo różnicy między szeregami zbieżnymi a rozbieżnymi; rola precyzyjnych definicji granicy. |
| **Błędy w początkach rachunku prawdopodobieństwa** | Błąd d'Alemberta (1754), korespondencja Pascala z Fermatem o podziale stawki, paradoks Monty'ego Halla z wykładu popularnonaukowego | Zbudowanie poprawnej przestrzeni $\Omega$ i rozpisanie reguły Bayesa; analiza, dlaczego ludzka intuicja zawodzi przy prawdopodobieństwie warunkowym. |
| **Długo nierozwiązane problemy geometrii i teorii liczb** | Konstrukcje klasyczne (podwojenie sześcianu, trysekcja kąta, kwadratura koła), twierdzenie o czterech barwach (luka Kempego), piąty postulat Euklidesa | Zbadanie, dlaczego brak rozwiązania przez stulecia wymagał przekładu problemu geometrycznego na język algebry lub teorii grafów; rola recenzji koleżeńskiej w matematyce. |

## Zadania do samodzielnego rozwiązania

Zanim przygotujesz własne wystąpienie lub raport projektowy, przećwicz wszystkie trzy kluczowe umiejętności badacza: obalenie historycznej hipotezy kontrprzykładem, wykrycie ukrytej luki w fałszywym dowodzie oraz ścisłe pogłębienie zaskakującego faktu z wykładu popularnonaukowego.

```reveal
title: 'Zadanie 1 – Historyczny kontrprzykład dla liczb Mersenne''a (Hudalrichus Regius, 1536)'
prompt: 'Liczby postaci $M_p = 2^p - 1$ dla liczb pierwszych $p$ nazywamy liczbami Mersenne''a. Sprawdź wartości dla czterech początkowych liczb pierwszych $p \in \{2, 3, 5, 7\}$, a następnie obal wczesną szesnastowieczną hipotezę, że każda liczba $M_p$ (dla pierwszej $p$) jest pierwsza: oblicz $M_{11} = 2^{11} - 1$ i rozłóż tę liczbę na iloczyn dwóch liczb pierwszych większych od $1$.'
hint: 'Oblicz $2^{11} = 2048$, skąd $M_{11} = 2047$. Sprawdź podzielność liczby $2047$ przez liczbę pierwszą $23$ (wiadomo z teorii liczb, że dzielniki pierwsze liczby $2^p - 1$ dla nieparzystej liczby pierwszej $p$ mają postać $2kp + 1$, więc tutaj $22k + 1$: pierwsza taka liczba to $23$).'
parts:
  - label: 'a) Cztery początkowe liczby pierwsze $p$'
    task: 'M_p = 2^p - 1, \quad p \in \{2, 3, 5, 7\}'
    idea: 'Podstawiamy kolejne $p$: $2^2 = 4$, $2^3 = 8$, $2^5 = 32$, $2^7 = 128$, i odejmujemy $1$. Wszystkie cztery wyniki ($3$, $7$, $31$ oraz $127$) są liczbami pierwszymi – i właśnie to uśpiło czujność dawnych badaczy: kilka zgodnych przypadków to jeszcze nie dowód.'
    final: 'M_2 = 3, \quad M_3 = 7, \quad M_5 = 31, \quad M_7 = 127'
  - label: 'b) Kontrprzykład: $p = 11$'
    task: 'M_{11} = 2^{11} - 1'
    idea: 'Hipotezę ogólną obala jeden kontrprzykład. Dzielnika szukamy wśród liczb postaci $22k + 1$ (wskazówka z teorii liczb) – pierwsza z nich to $23$. Dzielimy sprytnie: odcinamy wygodną wielokrotność $23$, a resztę dzielimy osobno.'
    steps:
      - text: 'Ponieważ $2^{11} = 2048$, odejmujemy $1$:'
        eq: 'M_{11} = 2048 - 1 = 2047'
        op: 'Odcinamy wielokrotność $23 \cdot 80 = 1840$'
        why: 'Zostaje $2047 - 1840 = 207$, a $207 = 23 \cdot 9$ – reszta też dzieli się przez $23$.'
      - eq: '2047 = 23 \cdot 80 + 23 \cdot 9'
        op: 'Wyłączamy czynnik $23$ przed nawias'
        why: 'Rozdzielność mnożenia czytana od końca: $23 \cdot 80 + 23 \cdot 9 = 23 \cdot (80 + 9)$. Zapis iloczynowy z oboma czynnikami większymi od $1$ dowodzi, że $2047$ jest liczbą złożoną.'
    final: '2047 = 23 \cdot 89'
result: 'Liczba $M_{11} = 2047$ rozkłada się na iloczyn dwóch liczb pierwszych $23 \cdot 89$, więc jest liczbą złożoną. Liczba $23$ jest pierwsza, a $89$ nie dzieli się przez żadną z liczb pierwszych $2, 3, 5, 7$ (zaś $11^2 = 121 > 89$), więc też jest pierwsza. Już w 1536 roku Hudalrichus Regius użył tego kontrprzykładu do obalenia hipotezy, że każda liczba $2^p - 1$ (dla pierwszej $p$) jest pierwsza.'
```

```reveal
title: 'Zadanie 2 – Wykrycie ukrytej luki w pozornym dowodzie równości 5 = 3'
prompt: 'Na zajęciach koła matematycznego przedstawiono następujący „dowód” równości $5 = 3$: (1) $25 - 40 = 9 - 24$; (2) dodajemy $16$ do obu stron: $25 - 40 + 16 = 9 - 24 + 16$; (3) zwijamy obie strony w kwadraty: $(5 - 4)^2 = (3 - 4)^2$; (4) wyciągamy pierwiastek kwadratowy z obu stron: $5 - 4 = 3 - 4$; (5) dodajemy $4$ do obu stron: $5 = 3$. Wskaż dokładnie błędny krok, podaj właściwą własność pierwiastka kwadratowego i pokaż, jak poprawnie dokończyć przekształcenie od kroku (3).'
hint: 'Sprawdź arytmetycznie równości w krokach (1), (2) i (3) – są w pełni prawdziwe! Przyjrzyj się uważnie znakowi wyrażenia $3 - 4$ w kroku (4) i przypomnij tożsamość $\sqrt{x^2} = \lvert x \rvert$.'
idea: 'Sprawdzamy kolejno każdy krok. Kluczowa własność: $\sqrt{x^2} = \lvert x \rvert$, a nie $x$ – pierwiastek kwadratowy jest zawsze nieujemny, więc dla ujemnego $x$ daje $-x$.'
steps:
  - text: 'W kroku (1) obie strony wynoszą $-15$, w kroku (2) obie strony wynoszą $1$, a w kroku (3) rzeczywiście zachodzi:'
    eq: '(5 - 4)^2 = 1^2 = 1 \qquad \text{oraz} \qquad (3 - 4)^2 = (-1)^2 = 1'
    op: 'Pierwiastkujemy obie strony – poprawnie, z wartością bezwzględną'
    why: 'Pierwiastek kwadratowy z kwadratu jest zawsze nieujemny: $\sqrt{x^2} = x$ tylko dla $x \ge 0$, a tutaj $3 - 4 = -1 < 0$. W kroku (4) autor zapisał jako wynik pierwiastka liczbę ujemną $3 - 4 = -1$ – to jest błąd.'
  - eq: '\lvert 5 - 4 \rvert = \lvert 3 - 4 \rvert'
    op: 'Liczymy wartości bezwzględne'
    why: 'Wartość bezwzględna to odległość od zera: $\lvert 1 \rvert = 1$ oraz $\lvert -1 \rvert = 1$. Zamiast fałszywego zrównania liczb o przeciwnych znakach dostajemy prawdziwą równość.'
final: '\lvert 1 \rvert = \lvert -1 \rvert \iff 1 = 1'
result: 'Błąd nastąpił w kroku (4): pominięto wartość bezwzględną we wzorze $\sqrt{x^2} = \lvert x \rvert$. Poprawne spierwiastkowanie daje $\lvert 5 - 4 \rvert = \lvert 3 - 4 \rvert$, czyli $1 = 1$, a nie $5 = 3$. Z równości $\lvert a \rvert = \lvert b \rvert$ wynikają dwa przypadki: $a = b$ **lub** $a = -b$ – autor fałszywego dowodu zignorował przypadek $5 - 4 = -(3 - 4)$ i wybrał wyłącznie fałszywy przypadek $5 - 4 = 3 - 4$.'
```

```reveal
title: 'Zadanie 3 – Pogłębienie tematu z wykładu popularnonaukowego: dowód rozbieżności szeregu harmonicznego (Mikołaj z Oresme, ok. 1350)'
prompt: 'Na wykładzie popularnonaukowym o nieskończoności padła teza sprzeczna ze zdroworozsądkową intuicją: *„Mimo że kolejne ułamki $\frac{1}{n}$ maleją do zera, suma $S_N = 1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{N}$ rośnie bez żadnego ograniczenia”*. Pogłęb tę tezę, odtwarzając czternastowieczne grupowanie Mikołaja z Oresme: oszacuj z dołu kolejne bloki $\left(\frac{1}{3} + \frac{1}{4}\right)$, $\left(\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8}\right)$ oraz ogólnie $k$-ty blok $2^{k - 1}$ ułamków od $\frac{1}{2^{k - 1} + 1}$ do $\frac{1}{2^k}$ (dla $k \ge 2$), a następnie wykaż, że $S_{2^m} > 1 + \frac{m}{2}$ dla każdej liczby naturalnej $m \ge 2$.'
hint: 'W każdym bloku kończącym się ułamkiem $\frac{1}{2^k}$ zastąp wszystkie większe ułamki najmniejszym ułamkiem w tym bloku, czyli właśnie $\frac{1}{2^k}$. Policz, ile składników znajduje się w tym bloku!'
idea: 'Grupowanie Oresme: w każdym bloku zastępujemy wszystkie ułamki najmniejszym z nich – ostatnim, $\frac{1}{2^k}$. Suma ściśle maleje (większe liczby zamieniamy na mniejsze), a liczy się łatwo: liczba składników razy $\frac{1}{2^k}$. Każdy blok okazuje się większy od $\frac{1}{2}$, a bloków może być dowolnie wiele.'
parts:
  - label: 'a) Blok $k = 2$'
    task: '\frac{1}{3} + \frac{1}{4}'
    idea: 'Ponieważ $\frac{1}{3} > \frac{1}{4}$, zastąpienie ułamka $\frac{1}{3}$ mniejszym ułamkiem $\frac{1}{4}$ ściśle zmniejsza sumę – dlatego piszemy „$>$”.'
    final: '\frac{1}{3} + \frac{1}{4} > \frac{1}{4} + \frac{1}{4} = \frac{1}{2}'
  - label: 'b) Blok $k = 3$'
    task: '\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8}'
    idea: 'Każdy z trzech pierwszych ułamków jest ściśle większy od ostatniego, $\frac{1}{8}$. Zastępujemy je ułamkiem $\frac{1}{8}$ – suma maleje, a zostają cztery jednakowe składniki.'
    final: '\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8} > 4 \cdot \frac{1}{8} = \frac{1}{2}'
  - label: 'c) Dowolny blok $k \ge 2$'
    task: '\frac{1}{2^{k - 1} + 1} + \dots + \frac{1}{2^k}'
    idea: 'To samo rozumowanie: każdy składnik zastępujemy najmniejszym, $\frac{1}{2^k}$. Trzeba tylko policzyć, ile jest składników.'
    steps:
      - text: 'Mianowniki to kolejne liczby od $2^{k - 1} + 1$ do $2^k$, więc składników jest:'
        eq: '2^k - 2^{k - 1} = 2 \cdot 2^{k - 1} - 2^{k - 1} = 2^{k - 1}'
        op: 'Szacujemy blok z dołu'
        why: 'Pierwsze $2^{k - 1} - 1$ składników jest ściśle większych od $\frac{1}{2^k}$, a ostatni jest mu równy – zastępując wszystkie przez $\frac{1}{2^k}$, ściśle zmniejszamy sumę. Na koniec $2^{k - 1} \cdot \frac{1}{2^k} = \frac{1}{2}$, bo $2^k = 2 \cdot 2^{k - 1}$.'
    final: '\frac{1}{2^{k - 1} + 1} + \dots + \frac{1}{2^k} > 2^{k - 1} \cdot \frac{1}{2^k} = \frac{1}{2}'
  - label: 'd) Oszacowanie $S_{2^m}$ dla $m \ge 2$'
    task: 'S_{2^m} > 1 + \frac{m}{2}'
    idea: 'Sumę $S_{2^m}$ dzielimy na początek $1 + \frac{1}{2}$ oraz $m - 1$ bloków ($k = 2, 3, \dots, m$). Z c) każdy blok jest większy od $\frac{1}{2}$, a nierówności o tym samym zwrocie wolno dodawać stronami.'
    steps:
      - eq: 'S_{2^m} = 1 + \frac{1}{2} + \sum_{k = 2}^{m} \left(\frac{1}{2^{k - 1} + 1} + \dots + \frac{1}{2^k}\right)'
        op: 'Każdy z $m - 1$ bloków szacujemy przez $\frac{1}{2}$'
        why: 'Dodając stronami $m - 1$ nierówności „blok $> \frac{1}{2}$”, dostajemy: suma bloków $> (m - 1) \cdot \frac{1}{2}$. Początek $1 + \frac{1}{2}$ zostaje bez zmian.'
      - eq: 'S_{2^m} > 1 + \frac{1}{2} + (m - 1) \cdot \frac{1}{2}'
        op: 'Upraszczamy: $\frac{1}{2} + \frac{m - 1}{2} = \frac{m}{2}$'
    final: 'S_{2^m} > 1 + \frac{m}{2}'
result: 'Dla każdej liczby naturalnej $m \ge 2$ zachodzi $S_{2^m} > 1 + \frac{m}{2}$, więc sumy częściowe szeregu harmonicznego rosną nieograniczenie: dla dowolnie dużej liczby naturalnej $M \ge 1$ (np. $M = 1\,000\,000$) wystarczy wybrać $m = 2M$, aby uzyskać $S_{2^m} > 1 + \frac{2M}{2} = M + 1 > M$. Intuicja, że „wyrazy dążące do zera gwarantują skończoną sumę”, jest fałszywa.'
```

## Sprawdź się

```quiz
title: 'Natura matematyki, błędy historyczne i praca z wykładem popularnonaukowym'
questions:
  - question: 'W 1640 roku Pierre de Fermat przypuszczał, że wszystkie liczby postaci $F_n = 2^{2^n} + 1$ są pierwsze (ponieważ $F_0, F_1, F_2, F_3, F_4$ są pierwsze). W 1732 roku Leonhard Euler wykazał, że $641$ dzieli $F_5$. Jaki najważniejszy wniosek o naturze poznania matematycznego płynie z tej historii?'
    options:
      - text: 'W matematyce nie warto formułować żadnych hipotez przed posiadaniem komputera.'
        feedback: 'Formułowanie hipotez na podstawie obserwacji jest niezbędnym motorem odkryć matematycznych – trzeba jedynie pamiętać, że hipoteza wymaga dowodu, a nie wiary.'
      - text: 'Ponieważ hipoteza Fermata była fałszywa, liczby postaci $2^{2^n} + 1$ okazały się całkowicie bezużyteczne w nauce.'
        feedback: 'Przeciwnie – pierwsze liczby Fermata odegrały kluczową rolę m.in. w odkryciu Gaussa dotyczącym konstrukcji wielokątów foremnych cyrklem i linijką.'
      - text: 'Jeśli wzór działa dla pięciu początkowych liczb naturalnych, to działa co najmniej dla większości kolejnych liczb.'
        feedback: 'Do dziś nie znaleziono ani jednej liczby pierwszej Fermata dla $n \ge 5$, co pokazuje, jak myląca potrafi być obserwacja początkowych wyrazów.'
      - text: 'Sprawdzenie skończonej liczby początkowych przypadków służy do stawiania hipotez, lecz nigdy nie zastępuje dowodu, a pojedynczy kontrprzykład nieodwołalnie obala zdanie ogólne.'
        correct: true
    explanation: |
      Historia liczb Fermata ilustruje fundamentalną zasadę matematyki: obserwacja prawidłowości na skończonej liczbie przykładów jest świetnym źródłem hipotez, lecz o prawdziwości twierdzenia ogólnego rozstrzyga wyłącznie ścisły dowód (a jeden kontrprzykład całkowicie je obala).
  - question: 'Na czym dokładnie polegał historyczny błąd Jeana le Ronda d''Alemberta przy obliczaniu szansy na co najmniej jednego orła w najwyżej dwóch rzutach symetryczną monetą?'
    options:
      - text: 'D''Alembert pomylił dodawanie ułamków i zamiast $\frac{3}{4}$ zapisał $\frac{2}{3}$.'
        feedback: 'Błąd nie był pomyłką rachunkową w ułamkach, lecz błędem pojęciowym w budowie modelu przestrzeni zdarzeń elementarnych.'
      - text: 'D''Alembert uznał trzy rozłączne zakończenia gry – $\text{O}$, $(\text{R}, \text{O})$ oraz $(\text{R}, \text{R})$ – za jednakowo prawdopodobne, podczas gdy scenariusz $\text{O}$ ma prawdopodobieństwo $\frac{1}{2}$, a dwa pozostałe po $\frac{1}{4}$.'
        correct: true
      - text: 'D''Alembert założył, że używana moneta jest niesymetryczna.'
        feedback: 'Rozważano całkowicie symetryczną monetę – błąd wynikał z nierównoprawności wymienionych scenariuszy w przestrzeni $\Omega$.'
      - text: 'D''Alembert zapomniał uwzględnić scenariusz, w którym wypadają dwa orły z rzędu.'
        feedback: 'W regułach gry przerywano rzucanie po pierwszym orle, więc wynik $\text{O}$ sam w sobie obejmuje oba dalsze przypadki $(\text{O}, \text{O})$ i $(\text{O}, \text{R})$ – błędem było przypisanie mu wagi $\frac{1}{3}$ zamiast $\frac{1}{2}$.'
    explanation: |
      Klasyczna definicja Laplace'a wymaga jednakowego prawdopodobieństwa wszystkich zdarzeń elementarnych. Ponieważ w omawianym doświadczeniu wagi wynoszą $P(\text{O}) = \frac{1}{2}$, $P(\text{R}, \text{O}) = \frac{1}{4}$ oraz $P(\text{R}, \text{R}) = \frac{1}{4}$, poprawne prawdopodobieństwo wynosi:

      $$
      P(A) = \frac{1}{2} + \frac{1}{4} = \frac{3}{4}
      $$
  - question: 'W słynnym fałszywym dowodzie „$1 = 2$” wychodzimy od założenia $a = b$ (dla $b \neq 0$), przekształcamy poprawnie równość do postaci $(a - b)(a + b) = b(a - b)$, a następnie skracamy obie strony przez $(a - b)$. Dlaczego dokładnie ten krok jest nieuprawniony?'
    options:
      - text: 'Ponieważ nie wolno stosować wzoru $a^2 - b^2 = (a - b)(a + b)$, gdy liczby $a$ i $b$ są równe.'
        feedback: 'Wzór skróconego mnożenia $a^2 - b^2 = (a - b)(a + b)$ jest prawdziwy dla wszystkich liczb rzeczywistych – dla $a = b$ daje po prostu prawdziwą równość $0 = 0$.'
      - text: 'Ponieważ iloczyn $b(a - b)$ może być ujemny.'
        feedback: 'Znak wyrażenia nie przeszkadza w dzieleniu równości – jedyną liczbą, przez którą nie wolno dzielić równości, jest zero.'
      - text: 'Ponieważ z założenia $a = b$ wynika $a - b = 0$, więc skrócenie obu stron przez $(a - b)$ jest ukrytym dzieleniem przez zero.'
        correct: true
      - text: 'Ponieważ w dowodzie algebraicznym nie wolno używać dwóch różnych liter na oznaczenie równych liczb.'
        feedback: 'Użycie liter $a$ i $b$ przy założeniu $a = b$ jest w pełni dozwolone, pod warunkiem pilnowania wszystkich konsekwencji tego założenia (w tym faktu, że $a - b = 0$).'
    explanation: |
      Z założenia $a = b$ natychmiast wynika $a - b = 0$. Wtedy równość $(a - b)(a + b) = b(a - b)$ przyjmuje postać $0 \cdot (a + b) = 0 \cdot b$. Skrócenie czynnika równego zeru łamie reguły algebry i pozwala wyprowadzić dowolną sprzeczność.
  - question: 'Po wysłuchaniu wykładu popularnonaukowego o nieskończoności i szeregach przygotowujesz opracowanie projektowe. Które działanie najlepiej realizuje ideę pogłębienia wybranego zagadnienia z wykładu?'
    options:
      - text: 'Wybranie jednego zaskakującego faktu z wykładu (np. rozbieżności szeregu harmonicznego), samodzielne rozpisanie jego ścisłego dowodu krok po kroku oraz sformułowanie refleksji o tym, dlaczego intuicja podpowiadała inny wynik.'
        correct: true
      - text: 'Przepisanie slajdów wykładowcy słowo w słowo bez sprawdzania podanych przykładów.'
        feedback: 'Samo przepisanie slajdów nie pogłębia zagadnienia i nie rozwija samodzielnej argumentacji matematycznej.'
      - text: 'Ograniczenie prezentacji wyłącznie do biografii wykładowcy i krótkiej recenzji, czy wykład był ciekawy.'
        feedback: 'Refleksja w projekcie matematycznym powinna obejmować także analizę merytoryczną wybranego pojęcia lub rozumowania z wykładu.'
      - text: 'Wymyślenie własnego, niepotwierdzonego twierdzenia bez podawania żadnych dowodów ani przykładów liczbowych.'
        feedback: 'W projekcie badawczym każda postawiona teza wymaga rzetelnego uzasadnienia lub weryfikacji na przykładach.'
    explanation: |
      Wartościowa praca po wykładzie popularnonaukowym przekracza bierne słuchanie: wyodrębniasz konkretny problem, samodzielnie sprawdzasz pominięte przez mówcę kroki rozumowania (np. dowód Mikołaja z Oresme) i dzielisz się przemyślanymi wnioskami z odbiorcami.
```

## Podsumowanie

- **Błąd jest częścią żywej historii matematyki:** od hipotezy Fermata i pomyłki d'Alemberta, przez lukę Kempego w dowodzie o czterech barwach, aż po próby dowodzenia piątego postulatu Euklidesa – wykrywanie błędów zmuszało matematyków do tworzenia ściślejszych definicji i całkiem nowych teorii.
- **Ścisła weryfikacja ponad intuicją:** początkowe trafienia wzoru ($F_0, \dots, F_4$ lub $M_2, M_3, M_5, M_7$) ani przekonujące analogie (jak wyrazy szeregu harmonicznego dążące do zera) nie rozstrzygają prawdziwości tezy – decyduje formalny dowód albo pojedynczy kontrprzykład.
- **Ukryte założenia to najczęstsze źródło paradoksów:** dzielenie przez zero ukryte w literach ($a - b = 0$), pomijanie wartości bezwzględnej w $\sqrt{x^2} = \lvert x \rvert$ oraz utożsamianie nierównoprawnych scenariuszy w prawdopodobieństwie odpowiadają za większość klasycznych „fałszywych dowodów”.
- **Aktywny udział w wykładzie popularnonaukowym:** słuchając popularyzatora (stacjonarnie lub online), szukaj miejsc świadomych uproszczeń – samodzielne dopisanie brakującego dowodu lub przykładu zmienia słuchacza w badacza.
- **Kultura prezentacji badawczej:** dobry raport lub wystąpienie projektowe łączy rzetelny kontekst historyczny, bezbłędny wieloetapowy zapis matematyczny oraz świadomą refleksję o naturze poznania matematycznego.
