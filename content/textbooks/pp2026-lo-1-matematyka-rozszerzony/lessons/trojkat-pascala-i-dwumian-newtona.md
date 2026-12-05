---
title: 'Trójkąt Pascala, symbol Newtona i wzór dwumianowy dla (a ± b)ⁿ'
requirements: ["II.4", "II.5"]
minutes: 45
status: recenzja
goals:
  - obliczysz silnię oraz symbol Newtona z definicji i z wykorzystaniem symetrii współczynników,
  - uzasadnisz algebraicznie i kombinatorycznie podstawowe własności symbolu Newtona, w tym tożsamość Pascala,
  - rozwiniesz potęgę dwumianu (a + b)ⁿ oraz (a − b)ⁿ za pomocą trójkąta Pascala i wzoru dwumianowego Newtona,
  - wyznaczysz wskazany wyraz albo współczynnik przy wybranej potędze zmiennej x bez wypisywania całego rozwinięcia.
keywords: [trójkąt Pascala, symbol Newtona, współczynnik dwumianowy, silnia, tożsamość Pascala, wzór dwumianowy Newtona, rozwinięcie potęgi dwumianu]
---

## Jak rozwinąć (a + b)⁵ albo (2x − 1)⁶ bez mnożenia sześciu nawiasów?

Wzory na kwadrat sumy $(a + b)^2 = a^2 + 2ab + b^2$ oraz na sześcian sumy $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ pozwalają błyskawicznie zamienić potęgę dwumianu na sumę jednomianów. Wyobraź sobie jednak, że w zadaniu pojawia się wyrażenie $(a + b)^5$ albo $(2x - 1)^6$.

Gdyby rozpisać $(2x - 1)^6$ jako iloczyn sześciu identycznych nawiasów $(2x - 1)(2x - 1)(2x - 1)(2x - 1)(2x - 1)(2x - 1)$ i mnożyć po kolei każdy wyraz przez każdy, otrzymujesz przed redukcją wyrazów podobnych aż $2^6 = 64$ iloczyny. W sześćdziesięciu czterech składnikach bardzo łatwo zgubić znak albo współczynnik liczbowy.

Można spojrzeć na to znacznie mądrzej. Zapiszmy potęgę $(a + b)^n$ jako iloczyn $n$ identycznych nawiasów:

$$
(a + b)^n = \underbrace{(a + b)(a + b)\cdots(a + b)}_{n \text{ nawiasów}}
$$

Gdy mnożysz te nawiasy przez siebie, każdy powstający składnik tworzy się w ten sam sposób: z pierwszego nawiasu wybierasz literę $a$ albo literę $b$, z drugiego nawiasu wybierasz literę $a$ albo literę $b$, i tak dalej aż do $n$-tego nawiasu.

Zapytajmy teraz: **ile razy** w całej sumie powstanie jednomian $a^{n-k}b^k$?
Aby otrzymać dokładnie $k$ czynników $b$ oraz pozostałe $n - k$ czynników $a$, musisz spośród wszystkich $n$ nawiasów wybrać dokładnie $k$ nawiasów, z których weźmiesz literę $b$. Z pozostałych $n - k$ nawiasów automatycznie bierzesz literę $a$. Liczba stojąca przy wyrażeniu $a^{n-k}b^k$ po zredukowaniu wyrazów podobnych jest więc dokładnie **liczbą sposobów wyboru $k$ nawiasów spośród $n$ nawiasów**, przy czym kolejność wskazywania nawiasów nie ma znaczenia.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko odświeżyć działania na potęgach, znane wzory skróconego mnożenia albo regułę mnożenia.
tabs:
  - label: Potęga iloczynu i znak potęgi
    text: 'Gdy podnosisz iloczyn do potęgi, podnosisz do tej potęgi każdy czynnik osobno: $(c \cdot x)^m = c^m \cdot x^m$, na przykład $(2x)^3 = 2^3 \cdot x^3 = 8x^3$. Liczba ujemna podniesiona do potęgi parzystej jest dodatnia, a do potęgi nieparzystej – ujemna: $(-1)^4 = 1$, natomiast $(-1)^3 = -1$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Kwadrat sumy i różnicy
    text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą wzory $(a + b)^2 = a^2 + 2ab + b^2$ oraz $(a - b)^2 = a^2 - 2ab + b^2$. Zauważ, że współczynniki stojące przy kolejnych wyrazach to $1, 2, 1$, a przy znaku minus w nawiasie znaki wyrazów występują naprzemiennie.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Sześcian sumy i różnicy
    text: 'Wzory stopnia trzeciego mają postać $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ oraz $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$. Współczynniki to $1, 3, 3, 1$, a suma wykładników przy literach $a$ i $b$ w każdym wyrazie wynosi dokładnie $3$.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/wzory-skroconego-mnozenia-wyzszych-stopni
    linkLabel: Otwórz lekcję o wzorach wyższych stopni
  - label: Reguła mnożenia
    text: 'Jeżeli wybór składa się z kolejnych etapów i pierwszy etap można wykonać na $m$ sposobów, a dla każdego z nich drugi etap na $k$ sposobów, to całą parę decyzji można podjąć na $m \cdot k$ sposobów.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: Otwórz lekcję o regule mnożenia i dodawania
```

## Silnia i symbol Newtona – skąd bierze się wzór na liczbę wyborów?

Zanim zapiszemy ogólny wzór na liczbę wyborów $k$ elementów spośród $n$ elementów, zobacz na konkretnym przykładzie różnicę między wyborem **z kolejnością** (miejsca na podium) a wyborem **bez kolejności** (skład trzyosobowej delegacji). Ten sam mechanizm liczy współczynniki w rozwinięciu dwumianu $(a + b)^n$.

```scene
model: matematyka/trojkat-pascala-i-wybory
title: Podium czy delegacja?
caption: 'Pięcioro finalistów: A – Ania, B – Bartek, C – Celina, D – Dawid, E – Ewa. W wierszu skład trójki, obok wszystkie jej ustawienia na podium. Kliknij wiersz, żeby zobaczyć jego ustawienia.'
height: 440
markers: false
params: { widok: wybory, n: 5, k: 3 }
controls:
  - { id: kolejnosc, label: Kolejność ma znaczenie (podium), type: toggle, value: true }
  - { id: ania, label: Podziel na składy z Anią i bez niej, type: toggle, value: false }
steps:
  - title: Sześćdziesiąt podiów
    text: 'Każda jasna kratka po prawej to inne podium. Wierszy jest $10$, w każdym $6$ ustawień: razem $5 \cdot 4 \cdot 3 = 60$.'
    state: { kolejnosc: true, ania: false }
  - title: Jedna trójka, sześć podiów
    text: 'Kliknij pierwszy wiersz. Ania, Bartek i Celina mogą stanąć na podium na $3! = 6$ sposobów – to jeden wiersz. Dla delegacji wszystkie sześć to ta sama trójka.'
    state: { kolejnosc: true, ania: false }
  - title: Liczy się tylko skład
    text: 'Gdy kolejność nie gra roli, z każdego wiersza liczymy jedną delegację: $60 : 6 = 10 = \binom{5}{3}$.'
    state: { kolejnosc: false, ania: false }
  - title: Ania jest albo jej nie ma
    text: 'Delegacji z Anią jest $6$ (dobieramy $2$ osoby z $4$), bez Ani – $4$ (wybieramy $3$ z $4$). Razem $\binom{4}{2} + \binom{4}{3} = 10$. To już tożsamość Pascala.'
    state: { kolejnosc: false, ania: true }
  - title: Twoja kolej
    text: 'Zostaw podział na Anię i włącz z powrotem kolejność. Na ilu podiach stoi Ania, a na ilu jej nie ma? Czy razem daje to $60$?'
    state: { kolejnosc: false, ania: true }
parts:
  - id: delegacje
    name: Składy trójek
    text: 'Każdy wiersz to jeden zbiór $3$ osób – jedna delegacja.'
  - id: ustawienia
    name: Ustawienia na podium
    text: 'Wszystkie kolejności tej samej trójki – $3! = 6$ różnych podiów.'
  - id: licznik
    name: Licznik
    text: 'Liczba podiów (wariacje) albo delegacji (kombinacje).'
  - id: z-ania
    name: Składy z Anią
    text: 'Ania jest już wybrana – dobieramy $k - 1$ osób z pozostałych $n - 1$.'
  - id: bez-ani
    name: Składy bez Ani
    text: 'Wszystkie $k$ osób wybieramy spośród $n - 1$ pozostałych.'
```

W powyższym przykładzie najpierw policzyliśmy wszystkie ustawienia trzech osób z pięciu na podium: $5 \cdot 4 \cdot 3 = 60$. Następnie każdą trójkę ustawień podzieliliśmy przez liczbę sposobów, na jakie te same trzy osoby mogą zamieniać się miejscami, czyli przez $3 \cdot 2 \cdot 1 = 6$. Aby zapisywać iloczyny kolejnych liczb naturalnych krótko i czytelnie, matematycy wprowadzili pojęcie **silni**.

```callout
kind: definicja
title: Silnia liczby naturalnej
text: |
  Dla każdej liczby całkowitej dodatniej $n$ **silnią** liczby $n$ (zapisujemy $n!$, czytamy „$n$ silnia”) nazywamy iloczyn wszystkich liczb całkowitych od $1$ do $n$:

  $$
  n! = 1 \cdot 2 \cdot 3 \cdot \dots \cdot n
  $$

  Dodatkowo przyjmujemy z definicji:

  $$
  0! = 1
  $$
```

Dlaczego przyjmujemy właśnie $0! = 1$, a nie $0! = 0$? Zauważ ważną własność silni: dla każdej liczby naturalnej $n \ge 2$ zachodzi równość $n! = n \cdot (n - 1)!$ (na przykład $5! = 5 \cdot 4!$, ponieważ $1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 = 5 \cdot (1 \cdot 2 \cdot 3 \cdot 4)$). Jeśli podstawimy $n = 1$, to równanie $1! = 1 \cdot 0!$ pozostaje prawdziwe wtedy i tylko wtedy, gdy $0! = 1$. Co więcej, istnieje dokładnie $1$ sposób na wybranie zera elementów – po prostu nic nie wybierasz.

Warto mieć pod ręką kilka pierwszych wartości silni:

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|---|
| $n!$ | $1$ | $1$ | $2$ | $6$ | $24$ | $120$ | $720$ | $5040$ |

Teraz uogólnijmy rachunek ze sceny z delegacjami na dowolne liczby całkowite $n$ oraz $k$ spełniające warunek $0 \le k \le n$.
- Dla $1 \le k \le n$, gdy wybieramy kolejno $k$ elementów spośród $n$ różnych elementów (jak miejsca na podium), mamy kolejno $n$, potem $n - 1$, potem $n - 2$, aż do $n - k + 1$ możliwości. Ten iloczyn można zapisać za pomocą silni, domnażając licznik i mianownik przez $(n - k)!$ (wolno to zrobić, bo $(n - k)! \ge 1 \neq 0$; dla $k = 0$ istnieje $1$ wybór pusty i wzór $\frac{n!}{(n - 0)!} = 1$ też daje dokładnie $1$):

$$
n \cdot (n - 1) \cdot \dots \cdot (n - k + 1) = \frac{n \cdot (n - 1) \cdot \dots \cdot (n - k + 1) \cdot (n - k)!}{(n - k)!} = \frac{n!}{(n - k)!}
$$

- Ponieważ kolejność wybranych $k$ elementów nie ma znaczenia (wybór nawiasu 1. i 4. daje dokładnie ten sam zestaw co wybór nawiasu 4. i 1.), każdy zestaw $k$ elementów został policzony dokładnie $k!$ razy. Dzielimy więc wynik przez $k!$ i otrzymujemy wzór na **symbol Newtona**.

```callout
kind: definicja
title: Symbol Newtona (współczynnik dwumianowy)
text: |
  Dla liczb całkowitych nieujemnych $n$ i $k$ spełniających warunek $0 \le k \le n$ **symbolem Newtona** (czytamy: „$n$ po $k$”) nazywamy liczbę:

  $$
  \binom{n}{k} = \frac{n!}{k!\,(n - k)!}
  $$

  Liczba $\binom{n}{k}$ oznacza liczbę sposobów wybrania $k$-elementowego podzbioru ze zbioru $n$-elementowego (bez uwzględniania kolejności).
```

```callout
kind: uwaga
title: Symbol Newtona to nie ułamek!
text: 'W zapisie $\binom{n}{k}$ między górną liczbą $n$ a dolną liczbą $k$ **nie ma kreski ułamkowej**. Zapis $\left(\frac{n}{k}\right)$ oznacza ułamek w nawiasie, czyli zupełnie inne pojęcie. Zawsze sprawdzaj też warunek $0 \le k \le n$ – dolna liczba nigdy nie może być ujemna ani większa od górnej.'
```

Jak liczyć symbol Newtona sprawnie, bez mnożenia ogromnych liczb? Zawsze skracaj w liczniku i mianowniku **większą silnię z mianownika**. Spójrz na obliczenie $\binom{7}{3}$:

$$
\binom{7}{3} = \frac{7!}{3! \cdot (7 - 3)!} = \frac{7!}{3! \cdot 4!} = \frac{7 \cdot 6 \cdot 5 \cdot 4!}{3 \cdot 2 \cdot 1 \cdot 4!}
$$

Ponieważ $4! = 24 \neq 0$, skracamy wspólny czynnik $4!$ w liczniku i mianowniku. Następnie iloczyn $3 \cdot 2 \cdot 1 = 6$ skraca się dokładnie z liczbą $6$ w liczniku:

$$
\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{6} = 7 \cdot 5 = 35
$$

## Pięć podstawowych własności symbolu Newtona i trójkąt Pascala

W zadaniach z zakresu rozszerzonego rzadko obliczasz każdy symbol Newtona od zera. Zamiast tego korzystasz z pięciu fundamentalnych własności, które natychmiast upraszczają rachunki i budują słynny **trójkąt Pascala**. Wyprowadźmy każdą z tych pięciu własności krok po kroku, nie pomijając ani jednego przekształcenia.

```derivation
title: Wyprowadzenie pięciu własności symbolu Newtona
intro: 'Zakładamy, że $n$ i $k$ są liczbami całkowitymi nieujemnymi. Własności (a)–(d) sprawdzamy dla odpowiednich założeń $0 \le k \le n$, a tożsamość Pascala w podpunkcie (e) dla $0 \le k < n$.'
parts:
  - label: 'a) Wybór zera elementów'
    task: '\binom{n}{0} = 1 \quad (n \ge 0)'
    idea: 'Podstawiamy $k = 0$ bezpośrednio do definicji symbolu Newtona i korzystamy z faktu, że $0! = 1$ oraz $n! \ge 1 \neq 0$.'
    steps:
      - eq: '\binom{n}{0} = \frac{n!}{0! \cdot (n - 0)!}'
        op: 'Upraszczamy różnicę $n - 0 = n$ oraz podstawiamy $0! = 1$'
        why: 'Z definicji silni przyjmujemy $0! = 1$, a odjęcie zera nie zmienia liczby $n$.'
      - eq: '\binom{n}{0} = \frac{n!}{1 \cdot n!}'
        op: 'Skracamy ułamek przez $n!$'
        why: 'Silnia dowolnej liczby naturalnej jest dodatnia ($n! \ge 1$), więc mamy pewność, że nie dzielimy przez zero.'
    final: '\binom{n}{0} = 1'
  - label: 'b) Wybór jednego elementu'
    task: '\binom{n}{1} = n \quad (n \ge 1)'
    idea: 'Rozpisujemy $n!$ w liczniku jako $n \cdot (n - 1)!$, aby skrócić czynnik $(n - 1)!$ z mianownikiem.'
    steps:
      - eq: '\binom{n}{1} = \frac{n!}{1! \cdot (n - 1)!}'
        op: 'Podstawiamy $1! = 1$ oraz zapisujemy $n! = n \cdot (n - 1)!$'
        why: 'Ponieważ $n \ge 1$, liczba $n - 1$ jest nieujemna, więc silnia $(n - 1)!$ istnieje i po pomnożeniu przez $n$ daje dokładnie $n!$.'
      - eq: '\binom{n}{1} = \frac{n \cdot (n - 1)!}{1 \cdot (n - 1)!}'
        op: 'Skracamy wspólny niezerowy czynnik $(n - 1)!$'
        why: 'Czynnik $(n - 1)!$ jest co najmniej równy $1$, więc skracanie jest w pełni uprawnione.'
    final: '\binom{n}{1} = n'
  - label: 'c) Wybór $n - 1$ elementów'
    task: '\binom{n}{n - 1} = n \quad (n \ge 1)'
    idea: 'Podstawiamy $k = n - 1$ do definicji i pilnujemy nawiasu przy odejmowaniu $n - (n - 1)$.'
    steps:
      - eq: '\binom{n}{n - 1} = \frac{n!}{(n - 1)! \cdot \bigl(n - (n - 1)\bigr)!}'
        op: 'Opuszczamy wewnętrzny nawias: $n - (n - 1) = n - n + 1 = 1$'
        why: 'Minus przed nawiasem $(n - 1)$ zmienia znak każdego wyrazu w środku, więc $-n$ znosi się z $n$, a $-(-1)$ daje $+1$.'
      - eq: '\binom{n}{n - 1} = \frac{n!}{(n - 1)! \cdot 1!}'
        op: 'Rozpisujemy $n! = n \cdot (n - 1)!$ oraz podstawiamy $1! = 1$'
      - eq: '\binom{n}{n - 1} = \frac{n \cdot (n - 1)!}{(n - 1)!}'
        op: 'Skracamy licznik i mianownik przez $(n - 1)! \neq 0$'
    final: '\binom{n}{n - 1} = n'
  - label: 'd) Symetria symbolu Newtona'
    task: '\binom{n}{k} = \binom{n}{n - k} \quad (0 \le k \le n)'
    idea: 'Rozpisujemy prawą stronę $\binom{n}{n - k}$ z definicji i pokazujemy, że jej mianownik składa się z tych samych dwóch silni w odwrotnej kolejności.'
    steps:
      - eq: '\binom{n}{n - k} = \frac{n!}{(n - k)! \cdot \bigl(n - (n - k)\bigr)!}'
        op: 'Upraszczamy wyrażenie $n - (n - k)$ w drugim nawiasie'
        why: 'Opuszczając nawias ze znakiem minus, dostajemy $n - n + k = k$.'
      - eq: '\binom{n}{n - k} = \frac{n!}{(n - k)! \cdot k!}'
        op: 'Korzystamy z przemienności mnożenia w mianowniku'
        why: 'Dla dowolnych liczb rzeczywistych iloczyn $(n - k)! \cdot k!$ jest dokładnie równy iloczynowi $k! \cdot (n - k)!$.'
      - eq: '\binom{n}{n - k} = \frac{n!}{k! \cdot (n - k)!}'
        op: 'Rozpoznajemy z definicji lewą stronę, czyli $\binom{n}{k}$'
    final: '\binom{n}{n - k} = \binom{n}{k}'
  - label: 'e) Tożsamość Pascala'
    task: '\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1} \quad (0 \le k < n)'
    idea: 'Rozpisujemy oba składniki lewej strony na silnie, sprowadzamy ułamki do wspólnego mianownika $(k + 1)!(n - k)!$ i wyłączamy wspólny czynnik $n!$ przed nawias.'
    steps:
      - eq: '\binom{n}{k} + \binom{n}{k + 1} = \frac{n!}{k!\,(n - k)!} + \frac{n!}{(k + 1)!\,(n - k - 1)!}'
        op: 'Rozszerzamy pierwszy ułamek przez $k + 1$, a drugi przez $n - k$'
        why: 'Ponieważ $k + 1 > k$, zachodzi $(k + 1)! = (k + 1) \cdot k!$. Podobnie z założenia $0 \le k < n$ mamy $n - k \ge 1$, więc $n - k - 1 \ge 0$ i $(n - k)! = (n - k) \cdot (n - k - 1)!$. Najmniejszy wspólny mianownik to zatem $(k + 1)!\,(n - k)!$. Ponieważ obie liczby $k + 1 \ge 1$ oraz $n - k \ge 1$ są dodatnie, rozszerzanie ułamków nie zmienia ich wartości.'
      - eq: '\begin{gathered} = \frac{n! \cdot (k + 1)}{(k + 1) \cdot k!\,(n - k)!} \\ + \frac{n! \cdot (n - k)}{(k + 1)!\,(n - k) \cdot (n - k - 1)!} \end{gathered}'
        op: 'Zwijamy iloczyny w mianownikach do $(k + 1)!$ oraz $(n - k)!$'
        why: 'Z definicji silni $(k + 1) \cdot k! = (k + 1)!$ oraz $(n - k) \cdot (n - k - 1)! = (n - k)!$, dzięki czemu oba ułamki mają identyczny mianownik.'
      - eq: '= \frac{n! \cdot (k + 1)}{(k + 1)!\,(n - k)!} + \frac{n! \cdot (n - k)}{(k + 1)!\,(n - k)!}'
        op: 'Zapisujemy sumę na jednej kresce ułamkowej'
        why: 'Oba ułamki mają już identyczny mianownik $(k + 1)!\,(n - k)!$, więc dodajemy ich liczniki.'
      - eq: '= \frac{n! \cdot (k + 1) + n! \cdot (n - k)}{(k + 1)!\,(n - k)!}'
        op: 'Wyłączamy wspólny czynnik $n!$ przed nawias w liczniku'
      - eq: '= \frac{n! \cdot \bigl((k + 1) + (n - k)\bigr)}{(k + 1)!\,(n - k)!}'
        op: 'Redukujemy wyrazy $k$ oraz $-k$ wewnątrz nawiasu'
        why: 'Liczby $+k$ i $-k$ znoszą się wzajemnie, więc w nawiasie zostaje dokładnie $n + 1$.'
      - eq: '= \frac{n! \cdot (n + 1)}{(k + 1)!\,(n - k)!}'
        op: 'Zwijamy licznik do $(n + 1)!$ i zauważamy, że $n - k = (n + 1) - (k + 1)$'
        why: 'Iloczyn $(n + 1) \cdot n!$ to z definicji silni $(n + 1)!$, a w mianowniku różnica $(n + 1) - (k + 1)$ daje dokładnie $n - k$.'
      - eq: '= \frac{(n + 1)!}{(k + 1)!\,\bigl((n + 1) - (k + 1)\bigr)!}'
        op: 'Rozpoznajemy definicję symbolu Newtona $\binom{n + 1}{k + 1}$'
    final: '\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}'
result: 'Wszystkie pięć własności wynika bezpośrednio z definicji silni – a każda z nich ma też natychmiastowe, intuicyjne znaczenie kombinatoryczne.'
```

Sprawdźmy jeszcze, **dlaczego własności symetrii oraz tożsamości Pascala mają bezpośredni sens kombinatoryczny bez liczenia silni**:
- **Symetria $\binom{n}{k} = \binom{n}{n - k}$**: jeśli z klasy liczącej $25$ osób wybierasz $23$ osoby na wycieczkę, to w tym samym momencie wskazujesz dokładnie $2$ osoby, które zostają w szkole. Liczba sposobów wyboru $23$ osób jest więc dokładnie równa liczbie sposobów wyboru $2$ osób: $\binom{25}{23} = \binom{25}{2} = \frac{25 \cdot 24}{2} = 300$. Zauważ też, że dla $k = 0$ symetria natychmiast daje $\binom{n}{n} = \binom{n}{0} = 1$.
- **Tożsamość Pascala $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$**: dokładnie to oglądasz na interaktywnej scenie z Anią! Gdy wybierasz $k + 1$ osób spośród $n + 1$ kandydatów, każdy wybrany skład dzieli się na dwa rozłączne przypadki:
  1. **Ania jest w składzie** – wtedy jedno miejsce jest już zajęte, więc spośród pozostałych $n$ osób dobierasz jeszcze $k$ osób na $\binom{n}{k}$ sposobów.
  2. **Ani nie ma w składzie** – wtedy wszystkie $k + 1$ osób wybierasz spośród pozostałych $n$ osób na $\binom{n}{k + 1}$ sposobów.
  Łączna liczba składów wynosi zatem $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$.

Ułóż teraz wszystkie liczby $\binom{n}{k}$ w jeden trójkąt i zobacz, jak te własności – i współczynniki potęgi $(a + b)^n$ – widać na jednym rysunku.

```scene
model: matematyka/trojkat-pascala-i-wybory
title: Trójkąt Pascala i drogi przez nawiasy
caption: 'Wiersz $n$ zawiera liczby $\binom{n}{0}, \dots, \binom{n}{n}$. Kliknij pole albo ustaw je suwakami. Droga z wierzchołka to wybór litery z kolejnych nawiasów: krok w lewo – $a$, w prawo – $b$.'
height: 440
params: { widok: trojkat, wiersze: 6, dwumian: true }
controls:
  - { id: n, label: Wiersz n, type: slider, min: 0, max: 6, step: 1, value: 5 }
  - { id: k, label: Miejsce k, type: slider, min: 0, max: 6, step: 1, value: 3 }
  - { id: drogi, label: Pokaż drogę, type: toggle, value: false }
steps:
  - title: Delegacje w trójkącie
    text: 'Pole $\binom{5}{3} = 10$ to trzyosobowe delegacje z pięciorga finalistów. Dwa pola nad nim to delegacje z Anią, $\binom{4}{2} = 6$, i bez Ani, $\binom{4}{3} = 4$. Każde pole wewnątrz trójkąta jest sumą dwóch pól nad nim.'
    state: { n: 5, k: 3, rodzice: true, ania: true, symetria: false, drogi: false, dwumian: false, suma: false }
  - title: Lustro
    text: 'Pole $\binom{5}{2}$ stoi w tym samym wierszu w lustrzanym miejscu i ma tę samą wartość $10$: wybrać $3$ osoby, które jadą, to wskazać $2$, które zostają.'
    state: { n: 5, k: 3, rodzice: false, ania: false, symetria: true, drogi: false, dwumian: false, suma: false }
  - title: Droga przez nawiasy
    text: 'Iloczyn $(a + b)^5$ to pięć nawiasów. Z każdego bierzemy $a$ albo $b$ – to jeden krok w dół trójkąta: w lewo $a$, w prawo $b$. Zaznaczona droga to $b \cdot b \cdot a \cdot a \cdot a = a^3b^2$ i kończy się w polu $\binom{5}{2}$.'
    state: { n: 5, k: 2, rodzice: false, ania: false, symetria: false, drogi: true, dwumian: true, suma: false }
  - title: Dziesięć dróg, współczynnik 10
    text: 'Każda droga do tego pola wybiera $2$ nawiasy z $b$ spośród $5$, więc dróg jest $\binom{5}{2} = 10$ i każda daje $a^3b^2$. Dlatego w rozwinięciu $(a + b)^5$ stoi wyraz $10a^3b^2$. Klikaj „następna droga”.'
    state: { n: 5, k: 2, rodzice: false, ania: false, symetria: false, drogi: true, dwumian: true, suma: false }
  - title: Ostatni nawias
    text: 'Ostatni nawias daje $b$ – wtedy droga przychodzi z lewego pola, $\binom{4}{1} = 4$ – albo $a$ – wtedy z prawego, $\binom{4}{2} = 6$. Razem $4 + 6 = 10$: tożsamość Pascala w języku nawiasów.'
    state: { n: 5, k: 2, rodzice: true, ania: false, symetria: false, drogi: false, dwumian: true, suma: false }
  - title: Wszystkie drogi
    text: 'Z każdego z $5$ nawiasów bierzemy $a$ albo $b$, więc wszystkich dróg do wiersza $5$ jest $2^5 = 32$ – tyle iloczynów powstaje przed redukcją wyrazów podobnych. Rozkładają się na pola wiersza: $1 + 5 + 10 + 10 + 5 + 1 = 32$.'
    state: { n: 5, k: 2, rodzice: false, ania: false, symetria: false, drogi: false, dwumian: true, suma: true }
  - title: Twoja kolej
    text: 'Ile razy w iloczynie $(a + b)^4$ powstaje jednomian $a^2b^2$? Wybierz odpowiednie pole, włącz drogę i policz drogi przyciskiem „następna droga”. Porównaj wynik z wierszem $1, 4, 6, 4, 1$.'
    state: { n: 5, k: 3, rodzice: false, ania: false, symetria: false, drogi: false, dwumian: true, suma: false }
parts:
  - id: trojkat
    name: Trójkąt Pascala
    text: 'Wiersz $n$ zawiera liczby $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$ – współczynniki potęgi $(a + b)^n$.'
  - id: pole
    name: Wybrane pole
    text: 'Liczba $\binom{n}{k}$: sposoby wyboru $k$ nawiasów, z których bierzemy $b$.'
  - id: rodzice
    name: Dwa pola nad nim
    text: '$\binom{n - 1}{k - 1}$ (ostatni nawias daje $b$) i $\binom{n - 1}{k}$ (ostatni nawias daje $a$). Ich suma daje wybrane pole.'
  - id: lustro
    name: Pole lustrzane
    text: '$\binom{n}{n - k}$ – ta sama liczba po drugiej stronie wiersza.'
  - id: droga
    name: Droga
    text: 'Ciąg wyborów z kolejnych nawiasów: krok w lewo to $a$, w prawo to $b$.'
  - id: wzor
    name: Wyraz rozwinięcia
    text: 'Wybrane pole jako wyraz rozwinięcia: $\binom{n}{k} a^{n-k} b^k$.'
  - id: przycisk
    name: Następna droga
    text: 'Pokazuje kolejną z $\binom{n}{k}$ dróg do wybranego pola.'
  - id: wiersz
    name: Suma wiersza
    text: 'Wszystkich dróg długości $n$ jest $2^n$ – tyle, ile wyrazów przed redukcją.'
```

Tożsamość Pascala ma niezwykłą konsekwencję wizualną. Jeśli ułożysz wartości $\binom{n}{k}$ w kolejnych wierszach (poczynając od wiersza zerowego $n = 0$), to na lewej i prawej krawędzi zawsze stoją jedynki (bo $\binom{n}{0} = 1$ oraz $\binom{n}{n} = 1$), a **każda liczba w środku wiersza jest sumą dwóch liczb stojących bezpośrednio nad nią** w wierszu wyżej! Tak powstaje **trójkąt Pascala**:

```text
n = 0:                 1                      suma = 1  = 2⁰
n = 1:               1   1                    suma = 2  = 2¹
n = 2:             1   2   1                  suma = 4  = 2²
n = 3:           1   3   3   1                suma = 8  = 2³
n = 4:         1   4   6   4   1              suma = 16 = 2⁴
n = 5:       1   5  10  10   5   1            suma = 32 = 2⁵
n = 6:     1   6  15  20  15   6   1          suma = 64 = 2⁶
```

Zwróć uwagę na kolumnę z prawej strony: suma liczb w $n$-tym wierszu trójkąta Pascala zawsze wynosi dokładnie $2^n$. Dlaczego? Jeśli we wzorze na $(a + b)^n$ podstawimy $a = 1$ oraz $b = 1$, lewa strona daje $(1 + 1)^n = 2^n$, a prawa strona zamienia się w sumę wszystkich współczynników tego wiersza:

$$
\binom{n}{0} + \binom{n}{1} + \binom{n}{2} + \dots + \binom{n}{n} = 2^n
$$

```callout
kind: zapamietaj
title: Zestaw podstawowych własności symbolu Newtona
text: |
  Dla liczb całkowitych nieujemnych $n$ i $k$:
  - wartości brzegowe: $\binom{n}{0} = 1$, $\binom{n}{n} = 1$, a dla $n \ge 1$ także $\binom{n}{1} = n$ oraz $\binom{n}{n - 1} = n$,
  - symetria: $\binom{n}{k} = \binom{n}{n - k}$ dla $0 \le k \le n$,
  - tożsamość Pascala: $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$ dla $0 \le k < n$,
  - suma $n$-tego wiersza trójkąta Pascala: $\sum_{k=0}^{n} \binom{n}{k} = 2^n$.
```

## Wzór dwumianowy Newtona dla (a + b)ⁿ i (a − b)ⁿ

Wróćmy teraz do pytania z początku lekcji. Wiemy już, że w iloczynie $n$ nawiasów $(a + b)(a + b)\cdots(a + b)$ jednomian $a^{n-k}b^k$ powstaje dokładnie na $\binom{n}{k}$ sposobów. Możemy zatem zapisać **wzór dwumianowy Newtona**.

```callout
kind: definicja
title: Wzór dwumianowy Newtona
text: |
  Dla dowolnych liczb rzeczywistych $a, b$ oraz dowolnej liczby naturalnej $n \ge 1$:

  $$
  \begin{gathered}
  (a + b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \dots \\
  + \binom{n}{n-1}ab^{n-1} + \binom{n}{n}b^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k
  \end{gathered}
  $$

  Dla różnicy $(a - b)^n$ traktujemy wyrażenie jako sumę $\bigl(a + (-b)\bigr)^n$. Ponieważ $(-b)^k = (-1)^k b^k$, znaki kolejnych wyrazów występują naprzemiennie ($+$, $-$, $+$, $-$, $\dots$):

  $$
  \begin{gathered}
  (a - b)^n = \binom{n}{0}a^n - \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 - \dots \\
  + (-1)^n \binom{n}{n}b^n = \sum_{k=0}^{n} (-1)^k \binom{n}{k} a^{n-k} b^k
  \end{gathered}
  $$
```

Przed rozpoczęciem rachunków na konkretnych wyrażeniach zapamiętaj cztery proste zasady samokontroli, które chronią przed niemal każdym błędem w rozwijaniu dwumianu $(a \pm b)^n$:
1. **Liczba składników wynosi zawsze $n + 1$**, ponieważ wskaźnik $k$ przebiega liczby $0, 1, 2, \dots, n$. Na przykład dla $n = 4$ dostajesz $5$ wyrazów, a dla $n = 5$ dostajesz $6$ wyrazów.
2. **Wykładnik przy pierwszym składniku $a$ maleje** krok po kroku od $n$ do $0$, a **wykładnik przy drugim składniku $b$ rośnie** od $0$ do $n$.
3. **Suma wykładników w każdym wyrazie wynosi dokładnie $n$**: $(n - k) + k = n$.
4. **Gdy pierwszy lub drugi składnik dwumianu jest złożony** (na przykład $2x$ albo $-3$), **zawsze wstawiaj go w nawiasy** przed podniesieniem do potęgi!

```recap
title: Zanim rozwiniesz (2x − 1)⁴ – dwa częste potknięcia z potęgami
prompt: Jeśli zdarza się pomylić $(2x)^3$ z $2x^3$ albo $(-3)^2$ z $-3^2$, zajrzyj do poniższych kart przed następnym przykładem.
tabs:
  - label: Potęga całego wyrażenia (2x)ᵐ
    text: 'Gdy w miejsce $a$ we wzorze dwumianowym wstawiasz jednomian $2x$, wykładnik działa na liczbę $2$ i na literę $x$ jednocześnie: $(2x)^4 = 2^4 \cdot x^4 = 16x^4$, a nie $2x^4$. Brak nawiasu wokół $2x$ to najczęstszy powód utraty punktów.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Przypomnij prawa działań na potęgach
  - label: Pułapka (−3)² kontra −3²
    text: 'Zapis $(-3)^2$ oznacza $(-3) \cdot (-3) = 9$, natomiast zapis $-3^2$ oznacza przeciwieństwo kwadratu trójki, czyli $-(3 \cdot 3) = -9$. Dlatego we wzorze dwumianowym dla $(a - b)^n$ zawsze pisz czynnik ujemny w nawiasie, na przykład $(-1)^k$ albo $(-3)^k$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Przypomnij nawiasy i kolejność działań
```

Zastosujmy teraz wzór dwumianowy Newtona w dwóch pełnych przykładach – najpierw dla różnicy ze współczynnikiem przy $x$, a potem dla piątej potęgi sumy.

```derivation
title: 'Przykład 1: Pełne rozwinięcie wyrażenia (2x − 1)⁴'
intro: 'Rozwijamy czwartą potęgę dwumianu $(2x - 1)^4$ i zapisujemy wynik w postaci uporządkowanego wielomianu.'
task: '(2x - 1)^4'
idea: 'Traktujemy $(2x - 1)^4$ jako $\bigl(2x + (-1)\bigr)^4$, czyli przyjmujemy $a = 2x$, $b = -1$ oraz $n = 4$. Współczynniki odczytujemy z wiersza $n = 4$ trójkąta Pascala ($1, 4, 6, 4, 1$) i każdy czynnik wstawiamy w osobny nawias.'
steps:
  - eq: '\begin{gathered} (2x - 1)^4 = \binom{4}{0}(2x)^4(-1)^0 + \binom{4}{1}(2x)^3(-1)^1 \\ + \binom{4}{2}(2x)^2(-1)^2 + \binom{4}{3}(2x)^1(-1)^3 + \binom{4}{4}(2x)^0(-1)^4 \end{gathered}'
    op: 'Wstawiamy wartości symboli Newtona z wiersza $n = 4$: $1, 4, 6, 4, 1$'
    why: 'Z trójkąta Pascala (lub definicji): $\binom{4}{0} = \binom{4}{4} = 1$, $\binom{4}{1} = \binom{4}{3} = 4$ oraz $\binom{4}{2} = \frac{4 \cdot 3}{2} = 6$.'
  - eq: '\begin{gathered} = 1 \cdot (2x)^4 \cdot (-1)^0 + 4 \cdot (2x)^3 \cdot (-1)^1 + 6 \cdot (2x)^2 \cdot (-1)^2 \\ + 4 \cdot (2x)^1 \cdot (-1)^3 + 1 \cdot (2x)^0 \cdot (-1)^4 \end{gathered}'
    op: 'Podnosimy każdy nawias do jego potęgi osobno'
    why: 'Stosujemy regułę $(2x)^m = 2^m x^m$: $(2x)^4 = 16x^4$, $(2x)^3 = 8x^3$, $(2x)^2 = 4x^2$, $(2x)^1 = 2x$, a zerowa potęga w wyrazie stałym rozwinięcia wielomianu daje $1$ (konwencja $(2x)^0 = 1$). Jednocześnie $(-1)^0 = (-1)^2 = (-1)^4 = 1$ (wykładniki parzyste), a $(-1)^1 = (-1)^3 = -1$ (wykładniki nieparzyste).'
  - eq: '\begin{gathered} = 1 \cdot 16x^4 \cdot 1 + 4 \cdot 8x^3 \cdot (-1) + 6 \cdot 4x^2 \cdot 1 \\ + 4 \cdot 2x \cdot (-1) + 1 \cdot 1 \cdot 1 \end{gathered}'
    op: 'Wymnażamy współczynniki liczbowe w każdym z pięciu wyrazów'
    why: 'Kolejno otrzymujemy: $1 \cdot 16 \cdot 1 = 16$, $4 \cdot 8 \cdot (-1) = -32$, $6 \cdot 4 \cdot 1 = 24$, $4 \cdot 2 \cdot (-1) = -8$ oraz $1 \cdot 1 \cdot 1 = 1$.'
final: '(2x - 1)^4 = 16x^4 - 32x^3 + 24x^2 - 8x + 1'
result: 'Szybki test poprawności dla $x = 1$: lewa strona to $(2 \cdot 1 - 1)^4 = 1^4 = 1$, a prawa strona to $16 - 32 + 24 - 8 + 1 = 1$. Zgadza się!'
```

```derivation
title: 'Przykład 2: Pełne rozwinięcie wyrażenia (x + 2)⁵'
intro: 'Rozwijamy piątą potęgę dwumianu $(x + 2)^5$ przy użyciu wiersza $n = 5$ trójkąta Pascala.'
task: '(x + 2)^5'
idea: 'Przyjmujemy $a = x$, $b = 2$ oraz $n = 5$. Ponieważ oba składniki są dodatnie, wszystkie znaki w rozwinięciu będą dodatnie, a liczba wyrazów wyniesie $5 + 1 = 6$.'
steps:
  - eq: '\begin{gathered} (x + 2)^5 = \binom{5}{0}x^5 \cdot 2^0 + \binom{5}{1}x^4 \cdot 2^1 + \binom{5}{2}x^3 \cdot 2^2 \\ + \binom{5}{3}x^2 \cdot 2^3 + \binom{5}{4}x^1 \cdot 2^4 + \binom{5}{5}x^0 \cdot 2^5 \end{gathered}'
    op: 'Odczytujemy współczynniki wiersza $n = 5$ trójkąta Pascala: $1, 5, 10, 10, 5, 1$'
    why: 'Wartości $\binom{5}{0} = \binom{5}{5} = 1$, $\binom{5}{1} = \binom{5}{4} = 5$ oraz $\binom{5}{2} = \binom{5}{3} = \frac{5 \cdot 4}{2} = 10$ są symetryczne.'
  - eq: '\begin{gathered} = 1 \cdot x^5 \cdot 2^0 + 5 \cdot x^4 \cdot 2^1 + 10 \cdot x^3 \cdot 2^2 \\ + 10 \cdot x^2 \cdot 2^3 + 5 \cdot x \cdot 2^4 + 1 \cdot 1 \cdot 2^5 \end{gathered}'
    op: 'Obliczamy kolejne potęgi dwójki: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$'
  - eq: '\begin{gathered} = 1 \cdot x^5 \cdot 1 + 5 \cdot 2x^4 + 10 \cdot 4x^3 \\ + 10 \cdot 8x^2 + 5 \cdot 16x + 1 \cdot 32 \end{gathered}'
    op: 'Wykonujemy mnożenie współczynników liczbowych w każdym wyrazie'
    why: 'Zwróć uwagę, że mimo symetrii samego trójkąta Pascala ($1, 5, 10, 10, 5, 1$) końcowe współczynniki nie są już symetryczne, ponieważ każdy kolejny wyraz mnożymy przez wyższą potęgę liczby $2$.'
final: '(x + 2)^5 = x^5 + 10x^4 + 40x^3 + 80x^2 + 80x + 32'
result: 'Szybki test dla $x = 1$: $(1 + 2)^5 = 3^5 = 243$, a suma współczynników to $1 + 10 + 40 + 80 + 80 + 32 = 243$.'
```

## Wyznaczanie jednego wybranego wyrazu bez rozwijania całości

A co wtedy, gdy zadanie pyta wyłącznie o **jeden konkretny wyraz**, na przykład o współczynnik przy $x^3$ w rozwinięciu $\left(x - \frac{2}{x}\right)^7$ albo o szósty wyraz rozwinięcia $(2x + 3)^{10}$? Wypisywanie wszystkich jedenastu wyrazów byłoby stratą czasu.

Zamiast rozwijać całą potęgę, zapisujemy **wzór na wyraz ogólny** o wskaźniku $k$:

$$
T_{k + 1} = \binom{n}{k} a^{n - k} b^k \qquad \text{dla } k \in \{0, 1, 2, \dots, n\}
$$

```callout
kind: uwaga
title: 'Pułapka numeracji wyrazów: k zaczyna się od zera!'
text: |
  Ponieważ pierwszy wyraz rozwinięcia odpowiada wskaźnikowi $k = 0$, numer wyrazu jest zawsze o $1$ większy niż wskaźnik $k$:
  - **1. wyraz** ($T_1$) ma wskaźnik $k = 0$: $\binom{n}{0}a^n b^0$,
  - **2. wyraz** ($T_2$) ma wskaźnik $k = 1$: $\binom{n}{1}a^{n-1} b^1$,
  - **4. wyraz** ($T_4$) ma wskaźnik $k = 3$: $\binom{n}{3}a^{n-3} b^3$,
  - **$(k + 1)$-szy wyraz** ($T_{k + 1}$) ma wskaźnik $k$: $\binom{n}{k}a^{n-k} b^k$.

  Gdy zadanie pyta o „czwarty wyraz”, podstawiasz $k = 3$, a nie $k = 4$!
```

W zadaniach z ułamkami typu $\frac{2}{x}$ albo z pierwiastkami kluczowe jest zamienienie ułamka na potęgę o wykładniku ujemnym, a następnie połączenie potęg zmiennej $x$ w jedną potęgę.

```recap
title: Przypomnienie – ułamek z x w mianowniku jako potęga
prompt: Zanim połączysz potęgi zmiennej $x$ w kolejnym przykładzie, możesz szybko odświeżyć wykładniki ujemne i mnożenie potęg.
tabs:
  - label: Wykładnik ujemny i iloczyn potęg
    text: 'Dla $x \neq 0$ zachodzi $\frac{1}{x} = x^{-1}$, czyli $\frac{2}{x} = 2x^{-1}$. Gdy mnożysz potęgi o tej samej podstawie, dodajesz ich wykładniki: $x^p \cdot x^q = x^{p + q}$. Gdy podnosisz potęgę do potęgi, mnożysz wykładniki: $(x^p)^q = x^{p \cdot q}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach o wykładnikach całkowitych i wymiernych
```

Zobaczmy dokładnie, jak znaleźć pojedynczy współczynnik w czterech przejrzystych krokach.

```derivation
title: 'Przykład 3: Współczynnik przy x³ w rozwinięciu (x − 2/x)⁷'
intro: 'Dla $x \neq 0$ wyznaczamy współczynnik stojący przy $x^3$ w rozwinięciu wyrażenia $\left(x - \frac{2}{x}\right)^7$, bez wypisywania całego rozwinięcia.'
task: '\left(x - \frac{2}{x}\right)^7 \quad (x \neq 0)'
idea: 'Zapisujemy wyraz ogólny $T_{k+1}$ z parametrem $k$, sprowadzamy czynniki z literą $x$ do jednej potęgi $x^{7 - 2k}$, a następnie rozwiązujemy proste równanie na wykładnik $7 - 2k = 3$.'
steps:
  - eq: 'T_{k+1} = \binom{7}{k} \cdot x^{7 - k} \cdot \left(-\frac{2}{x}\right)^k'
    op: 'Zapisujemy drugi składnik w postaci potęgi: $-\frac{2}{x} = -2 \cdot x^{-1}$'
    why: 'Założenie $x \neq 0$ gwarantuje, że dzielenie przez $x$ ma sens i wolno zapisać $\frac{1}{x} = x^{-1}$. Znak minus pozostaje przy liczbie $-2$ w nawiasie.'
  - eq: 'T_{k+1} = \binom{7}{k} \cdot x^{7 - k} \cdot (-2 \cdot x^{-1})^k'
    op: 'Rozdzielamy potęgę iloczynu: $(-2 \cdot x^{-1})^k = (-2)^k \cdot (x^{-1})^k$'
    why: 'Oddzielamy część liczbową $(-2)^k$ od części ze zmienną $(x^{-1})^k = x^{-k}$, aby połączyć wszystkie potęgi zmiennej $x$ w jednym miejscu.'
  - eq: 'T_{k+1} = \binom{7}{k} \cdot (-2)^k \cdot x^{7 - k} \cdot x^{-k}'
    op: 'Dodajemy wykładniki przy podstawie $x$: $(7 - k) + (-k) = 7 - 2k$'
    why: 'Mnożenie potęg o tej samej podstawie $x$ odpowiada dodaniu ich wykładników.'
  - eq: 'T_{k+1} = \binom{7}{k} \cdot (-2)^k \cdot x^{7 - 2k}'
    op: 'Przyrównujemy otrzymany wykładnik przy $x$ do szukanego wykładnika $3$'
    why: 'Szukamy dokładnie tego wyrazu rozwinięcia, w którym potęga zmiennej $x$ jest równa $x^3$.'
  - eq: '7 - 2k = 3'
    op: 'Odejmujemy $7$ od obu stron równania'
  - eq: '-2k = -4'
    op: 'Dzielimy obie strony przez $-2$'
  - eq: 'k = 2'
    op: 'Sprawdzamy warunek na $k$: $k = 2$ jest liczbą całkowitą i $0 \le 2 \le 7$'
    why: 'Gdyby z równania wyszła liczba ułamkowa albo spoza zakresu $\{0, 1, \dots, 7\}$, oznaczałoby to, że wyraz z $x^3$ w ogóle nie występuje w rozwinięciu (jego współczynnik wynosiłby $0$). Tutaj $k = 2$ jest poprawne – to trzeci wyraz $T_3$.'
  - eq: 'T_3 = \binom{7}{2} \cdot (-2)^2 \cdot x^3'
    op: 'Obliczamy $\binom{7}{2} = \frac{7!}{2!\,5!} = \frac{7 \cdot 6}{2} = 21$ oraz $(-2)^2 = 4$'
    why: 'Wykładnik $2$ jest parzysty, więc $(-2)^2 = (-2) \cdot (-2) = 4$ jest liczbą dodatnią.'
  - eq: 'T_3 = 21 \cdot 4 \cdot x^3'
    op: 'Mnożymy współczynniki liczbowe $21 \cdot 4 = 84$'
final: 'T_3 = 84x^3'
result: 'Wyraz z $x^3$ to $84x^3$, więc szukany współczynnik przy $x^3$ wynosi $84$ (uwaga: sam współczynnik to wyłącznie liczba $84$, bez $x^3$!).'
```

## Spróbuj samodzielnie

Rozwiąż poniższe trzy zadania na kartce, zanim otworzysz odpowiedź. W każdym zadaniu pilnuj nawiasów, znaków i założeń na wskaźnik $k$.

```reveal
title: 'Zadanie 1: Liczenie symboli Newtona z symetrią i tożsamością Pascala'
prompt: 'Oblicz wartość sumy $\binom{8}{5} + \binom{8}{6}$ na dwa sposoby: najpierw obliczając oba składniki osobno (z użyciem symetrii), a następnie stosując tożsamość Pascala.'
hint: 'Skorzystaj z symetrii $\binom{8}{5} = \binom{8}{3}$ oraz $\binom{8}{6} = \binom{8}{2}$. W drugim sposobie zauważ, że górne liczby są równe $8$, a dolne różnią się o $1$.'
parts:
  - label: 'Sposób 1: Obliczenie obu składników z symetrią'
    task: '\binom{8}{5} + \binom{8}{6}'
    idea: 'Zamieniamy oba symbole na prostsze dzięki symetrii $\binom{n}{k} = \binom{n}{n - k}$, a potem skracamy większą silnię w mianowniku.'
    steps:
      - eq: '\binom{8}{5} + \binom{8}{6}'
        op: 'Stosujemy symetrię $\binom{n}{k} = \binom{n}{n - k}$: $8 - 5 = 3$ oraz $8 - 6 = 2$'
        why: 'Mniejsza dolna liczba oznacza mniej czynników do wymnożenia i prostsze skracanie.'
      - eq: '= \binom{8}{3} + \binom{8}{2}'
        op: 'Rozpisujemy oba symbole z definicji za pomocą silni'
      - eq: '= \frac{8!}{3!\,5!} + \frac{8!}{2!\,6!}'
        op: 'Rozpisujemy liczniki tak, aby skrócić $5!$ w pierwszym ułamku i $6!$ w drugim'
      - eq: '= \frac{8 \cdot 7 \cdot 6 \cdot 5!}{3 \cdot 2 \cdot 1 \cdot 5!} + \frac{8 \cdot 7 \cdot 6!}{2 \cdot 1 \cdot 6!}'
        op: 'Skracamy $5!$ i $6!$, a także $6$ z $3 \cdot 2$ oraz $8$ z $2$'
        why: 'W pierwszym ułamku zostaje $8 \cdot 7 = 56$, a w drugim ułamku zostaje $4 \cdot 7 = 28$.'
      - eq: '= 56 + 28'
        op: 'Dodajemy otrzymane liczby'
    final: '\binom{8}{5} + \binom{8}{6} = 84'
  - label: 'Sposób 2: Zastosowanie tożsamości Pascala'
    task: '\binom{8}{5} + \binom{8}{6}'
    idea: 'Stosujemy tożsamość $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$ dla $n = 8$ oraz $k = 5$, a potem upraszczamy wynik symetrią.'
    steps:
      - eq: '\binom{8}{5} + \binom{8}{6}'
        op: 'Stosujemy tożsamość Pascala dla $n = 8$ oraz $k = 5$ ($n + 1 = 9$, $k + 1 = 6$)'
        why: 'Suma dwóch sąsiednich liczb z wiersza $n = 8$ daje liczbę stojącą pod nimi w wierszu $n = 9$.'
      - eq: '= \binom{9}{6}'
        op: 'Stosujemy symetrię $\binom{9}{6} = \binom{9}{9 - 6}$'
      - eq: '= \binom{9}{3}'
        op: 'Zapisujemy symbol z definicji za pomocą silni'
      - eq: '= \frac{9!}{3!\,6!}'
        op: 'Rozpisujemy $9! = 9 \cdot 8 \cdot 7 \cdot 6!$ i $3! = 3 \cdot 2 \cdot 1$'
      - eq: '= \frac{9 \cdot 8 \cdot 7 \cdot 6!}{3 \cdot 2 \cdot 1 \cdot 6!}'
        op: 'Skracamy $6!$, a następnie dzielimy $9 : 3 = 3$ oraz $8 : 2 = 4$'
      - eq: '= 3 \cdot 4 \cdot 7'
        op: 'Wymnażamy $3 \cdot 4 = 12$, a potem $12 \cdot 7 = 84$'
    final: '\binom{8}{5} + \binom{8}{6} = 84'
result: 'Oba sposoby dają dokładnie tę samą wartość $84$. Zauważ, jak szybko tożsamość Pascala redukuje sumę dwóch symboli Newtona do jednego symbolu!'
```

```reveal
title: 'Zadanie 2: Rozwinięcie czwartej potęgi różnicy'
prompt: 'Rozwiń wyrażenie $(3x - 2)^4$ za pomocą wzoru dwumianowego Newtona i uporządkuj otrzymany wielomian malejąco względem potęg zmiennej $x$.'
hint: 'Użyj współczynników z wiersza $n = 4$ trójkąta Pascala ($1, 4, 6, 4, 1$), traktując wyrażenie jako $\bigl(3x + (-2)\bigr)^4$. Pamiętaj o potęgowaniu liczby $3$ i znakach potęg liczby $-2$.'
task: '(3x - 2)^4'
idea: 'Przyjmujemy $a = 3x$, $b = -2$ oraz $n = 4$. Każdy wyraz zapisujemy jako $\binom{4}{k}(3x)^{4-k}(-2)^k$, najpierw potęgujemy nawiasy, a na końcu mnożymy współczynniki liczbowe.'
steps:
  - eq: '\begin{gathered} (3x - 2)^4 = \binom{4}{0}(3x)^4(-2)^0 + \binom{4}{1}(3x)^3(-2)^1 \\ + \binom{4}{2}(3x)^2(-2)^2 + \binom{4}{3}(3x)^1(-2)^3 + \binom{4}{4}(3x)^0(-2)^4 \end{gathered}'
    op: 'Wstawiamy wartości symboli Newtona z wiersza $n = 4$ ($1, 4, 6, 4, 1$) oraz obliczamy potęgi liczby $-2$'
    why: 'Współczynniki z trójkąta Pascala to $1, 4, 6, 4, 1$. Jednocześnie $(-2)^0 = 1$, $(-2)^1 = -2$, $(-2)^2 = 4$, $(-2)^3 = -8$, $(-2)^4 = 16$, a w wyrazie stałym wielomianu zerowa potęga $(3x)^0$ przyjmuje wartość $1$.'
  - eq: '\begin{gathered} = 1 \cdot (3x)^4 \cdot 1 + 4 \cdot (3x)^3 \cdot (-2) + 6 \cdot (3x)^2 \cdot 4 \\ + 4 \cdot (3x) \cdot (-8) + 1 \cdot 1 \cdot 16 \end{gathered}'
    op: 'Obliczamy potęgi wyrażeń w nawiasach: $(3x)^4 = 81x^4$, $(3x)^3 = 27x^3$, $(3x)^2 = 9x^2$'
    why: 'Każdą potęgę iloczynu liczymy oddzielnie na współczynniku i zmiennej: $3^4 = 81$, $3^3 = 27$, $3^2 = 9$.'
  - eq: '\begin{gathered} = 1 \cdot 81x^4 + 4 \cdot 27x^3 \cdot (-2) + 6 \cdot 9x^2 \cdot 4 \\ + 4 \cdot 3x \cdot (-8) + 16 \end{gathered}'
    op: 'Wymnażamy współczynniki liczbowe w każdym z pięciu wyrazów'
    why: 'Kolejno: $4 \cdot 27 \cdot (-2) = -216$, $6 \cdot 9 \cdot 4 = 216$, $4 \cdot 3 \cdot (-8) = -96$.'
final: '(3x - 2)^4 = 81x^4 - 216x^3 + 216x^2 - 96x + 16'
result: 'Szybkie sprawdzenie dla $x = 1$: lewa strona to $(3 \cdot 1 - 2)^4 = 1^4 = 1$, a prawa strona to $81 - 216 + 216 - 96 + 16 = 1$.'
```

```reveal
title: 'Zadanie 3: Wyraz niezależny od x w rozwinięciu potęgi dwumianu'
prompt: 'Wyznacz wyraz niezależny od zmiennej $x$ (czyli wyraz zawierający $x^0$) w rozwinięciu wyrażenia $\left(2x^2 + \frac{1}{x}\right)^6$ dla $x \neq 0$.'
hint: 'Zapisz wyraz ogólny $T_{k+1} = \binom{6}{k}(2x^2)^{6-k}(x^{-1})^k$, połącz wszystkie potęgi zmiennej $x$ w jedną potęgę i przyrównaj jej wykładnik do $0$.'
task: '\left(2x^2 + \frac{1}{x}\right)^6 \quad (x \neq 0)'
idea: 'Wyraz niezależny od $x$ to wyraz, w którym po uproszczeniu potęg zmiennej $x$ otrzymujemy $x^0 = 1$. Wyznaczamy wskaźnik $k$ z równania na wykładnik i podstawiamy go do wzoru na wyraz ogólny.'
steps:
  - eq: 'T_{k+1} = \binom{6}{k} \cdot (2x^2)^{6 - k} \cdot \left(\frac{1}{x}\right)^k'
    op: 'Zapisujemy $\frac{1}{x} = x^{-1}$ i rozdzielamy potęgę iloczynu $(2x^2)^{6-k}$'
    why: 'Dla $x \neq 0$ zachodzi $\frac{1}{x} = x^{-1}$. Z własności potęgi iloczynu i potęgi potęgi mamy $(2x^2)^{6-k} = 2^{6-k} \cdot (x^2)^{6-k} = 2^{6-k} \cdot x^{2(6-k)}$.'
  - eq: 'T_{k+1} = \binom{6}{k} \cdot 2^{6 - k} \cdot x^{12 - 2k} \cdot x^{-k}'
    op: 'Łączymy potęgi zmiennej $x$, dodając wykładniki: $(12 - 2k) + (-k) = 12 - 3k$'
  - eq: 'T_{k+1} = \binom{6}{k} \cdot 2^{6 - k} \cdot x^{12 - 3k}'
    op: 'Przyrównujemy wykładnik przy zmiennej $x$ do zera'
    why: 'Szukany wyraz ma być niezależny od $x$, czyli zawierać czynnik $x^0 = 1$.'
  - eq: '12 - 3k = 0'
    op: 'Dodajemy $3k$ do obu stron i dzielimy przez $3$'
  - eq: 'k = 4'
    op: 'Sprawdzamy warunek $0 \le 4 \le 6$ i podstawiamy $k = 4$ do wyrazu ogólnego'
    why: 'Liczba $k = 4$ jest całkowita i mieści się w zakresie od $0$ do $6$, więc jest to piąty wyraz rozwinięcia ($T_5$).'
  - eq: 'T_5 = \binom{6}{4} \cdot 2^{6 - 4} \cdot x^0'
    op: 'Obliczamy $\binom{6}{4} = \binom{6}{2} = \frac{6 \cdot 5}{2} = 15$ oraz $2^2 = 4$'
    why: 'Dla $x \neq 0$ czynnik $x^0$ jest równy $1$, więc zostaje iloczyn $15 \cdot 4$.'
final: 'T_5 = 60'
result: 'Wyrazem niezależnym od zmiennej $x$ w rozwinięciu wyrażenia $\left(2x^2 + \frac{1}{x}\right)^6$ jest liczba $60$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość symbolu Newtona $\binom{7}{5}$?'
    options:
      - text: '$14$'
        feedback: 'Sprawdź skracanie: $\binom{7}{5} = \binom{7}{2} = \frac{7 \cdot 6}{2}$, a nie $7 \cdot 2$.'
      - text: '$21$'
        correct: true
      - text: '$35$'
        feedback: 'Liczba $35$ to wartość $\binom{7}{3} = \binom{7}{4}$, natomiast tutaj dolna liczba to $5$.'
      - text: '$42$'
        feedback: 'Liczba $42 = 7 \cdot 6$ to liczba wyborów z uwzględnieniem kolejności – zabrakło podzielenia przez $2! = 2$.'
    explanation: |
      Korzystamy z symetrii symbolu Newtona $\binom{7}{5} = \binom{7}{7 - 5} = \binom{7}{2}$:

      $$
      \binom{7}{2} = \frac{7!}{2!\,5!} = \frac{7 \cdot 6 \cdot 5!}{2 \cdot 1 \cdot 5!} = \frac{42}{2} = 21
      $$
  - question: 'Który pojedynczy symbol Newtona jest równy sumie $\binom{10}{4} + \binom{10}{5}$?'
    options:
      - text: '$\binom{10}{9}$'
        feedback: 'W tożsamości Pascala nie dodajemy dolnych wskaźników $4 + 5$: górna liczba rośnie o $1$, a na dole zostaje większa z dwóch dolnych liczb.'
      - text: '$\binom{11}{4}$'
        feedback: 'Dolną liczbą wyniku jest większy ze składników ($k + 1 = 5$), a nie mniejszy ($k = 4$).'
      - text: '$\binom{20}{9}$'
        feedback: 'Symboli Newtona nie dodaje się przez dodanie liczb na górze i na dole. Zastosuj tożsamość Pascala $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$.'
      - text: '$\binom{11}{5}$'
        correct: true
    explanation: |
      Z tożsamości Pascala $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$ dla $n = 10$ oraz $k = 4$ otrzymujemy:

      $$
      \binom{10}{4} + \binom{10}{5} = \binom{10 + 1}{4 + 1} = \binom{11}{5}
      $$
  - question: 'Jaki jest **czwarty** wyraz uporządkowanego rozwinięcia wyrażenia $(x - 2)^5$ (według malejących potęg zmiennej $x$)?'
    options:
      - text: '$-80x^2$'
        correct: true
      - text: '$80x^2$'
        feedback: 'Sprawdź znak czynnika $(-2)^3$: wykładnik $3$ jest nieparzysty, więc $(-2)^3 = -8$, co daje znak minus.'
      - text: '$80x$'
        feedback: 'Dla czwartego wyrazu wskaźnik wynosi $k = 3$ (ponieważ numeracja startuje od $k = 0$), a nie $k = 4$. Wyraz $80x$ jest piątym wyrazem.'
      - text: '$-40x^2$'
        feedback: 'Sprawdź współczynnik dwumianowy: $\binom{5}{3} = 10$, a nie $5$. Po pomnożeniu $10 \cdot (-8)$ otrzymujesz $-80$.'
    explanation: |
      Ponieważ pierwszy wyraz ma wskaźnik $k = 0$, czwarty wyraz odpowiada wskaźnikowi $k = 3$:

      $$
      T_4 = \binom{5}{3} \cdot x^{5 - 3} \cdot (-2)^3 = 10 \cdot x^2 \cdot (-8) = -80x^2
      $$
  - question: 'Ile wynosi suma wszystkich współczynników w szóstym wierszu trójkąta Pascala, czyli $\binom{6}{0} + \binom{6}{1} + \binom{6}{2} + \binom{6}{3} + \binom{6}{4} + \binom{6}{5} + \binom{6}{6}$?'
    options:
      - text: '$32$'
        feedback: 'Liczba $32 = 2^5$ jest sumą piątego wiersza trójkąta Pascala, a pytamy o wiersz $n = 6$.'
      - text: '$36$'
        feedback: 'Suma wiersza trójkąta Pascala wynosi $2^n$, a nie $n^2$.'
      - text: '$64$'
        correct: true
      - text: '$128$'
        feedback: 'Liczba $128 = 2^7$ jest sumą siódmego wiersza trójkąta Pascala.'
    explanation: |
      Podstawiając $a = 1$ oraz $b = 1$ do wzoru dwumianowego Newtona dla $n = 6$, otrzymujemy:

      $$
      \binom{6}{0} + \binom{6}{1} + \binom{6}{2} + \binom{6}{3} + \binom{6}{4} + \binom{6}{5} + \binom{6}{6} = (1 + 1)^6 = 2^6 = 64
      $$
  - question: 'Jaki współczynnik liczbowy stoi przy $x^2$ w rozwinięciu wyrażenia $(2x + 1)^4$?'
    options:
      - text: '$6$'
        feedback: 'Liczba $6 = \binom{4}{2}$ to sam współczynnik z trójkąta Pascala – trzeba go jeszcze pomnożyć przez $2^2 = 4$ pochodzące z potęgi $(2x)^2$.'
      - text: '$24$'
        correct: true
      - text: '$12$'
        feedback: 'W wyrażeniu $(2x)^2$ podnosimy do kwadratu również dwójkę: $(2x)^2 = 4x^2$, a nie $2x^2$.'
      - text: '$32$'
        feedback: 'Liczba $32 = \binom{4}{1} \cdot 2^3$ to współczynnik przy $x^3$, a nie przy $x^2$.'
    explanation: |
      Wyraz zawierający $x^2$ w rozwinięciu $(2x + 1)^4$ ma wskaźnik $k = 2$ (ponieważ $4 - k = 2$):

      $$
      \binom{4}{2} \cdot (2x)^2 \cdot 1^2 = 6 \cdot 4x^2 \cdot 1 = 24x^2
      $$

      Szukany współczynnik przy $x^2$ wynosi zatem $24$.
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Symbol Newtona** $\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$ (dla $0 \le k \le n$) liczy, na ile sposobów wybierasz $k$ elementów spośród $n$ bez uwzględniania kolejności.
  - **Własności**, które skracają rachunki: $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = \binom{n}{n - 1} = n$, symetria $\binom{n}{k} = \binom{n}{n - k}$ oraz tożsamość Pascala $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$, z której powstaje **trójkąt Pascala**.
  - **Wzór dwumianowy Newtona** $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$ daje $n + 1$ składników; w różnicy $(a - b)^n$ znaki występują naprzemiennie dzięki czynnikowi $(-1)^k$, a złożone składniki jak $2x$ czy $-3$ zawsze wpisujesz w nawiasach.
  - **Jeden wskazany wyraz** znajdujesz ze wzoru $T_{k + 1} = \binom{n}{k} a^{n - k} b^k$, pamiętając, że wskaźnik $k$ zaczyna się od zera (więc wyraz $(k + 1)$-szy ma wskaźnik $k$).
```
