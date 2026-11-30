---
title: "Notacja wykładnicza: od rozmiaru atomu po odległości w Kosmosie"
requirements: ["kl7-8.1.6", "kl7-8.1.12"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, dlaczego naukowcy zapisują bardzo duże i bardzo małe liczby w notacji wykładniczej $a \cdot 10^k$,'
  - 'zapiszesz dowolną liczbę dodatnią (zarówno większą od $1$, jak i mniejszą od $1$) w poprawnej notacji wykładniczej,'
  - 'poprawisz zapisy, które jeszcze nie są notacją wykładniczą (np. $35 \cdot 10^4$ lub $0{,}4 \cdot 10^{-3}$),'
  - 'bezbłędnie porównasz liczby zapisane w notacji wykładniczej i odczytasz wynik z kalkulatora naukowego.'
keywords: [notacja wykładnicza, potęga dziesiątki, wykładnik dodatni, wykładnik ujemny, rząd wielkości, kalkulator naukowy]
---

## Zbyt wiele zer, żeby je policzyć oczami

Odległość Ziemi od Słońca wynosi około **$150\,000\,000\ \text{km}$**, a budżet Polski przekracza **$650\,000\,000\,000\ \text{zł}$**. Z drugiej strony średnica czerwonej krwinki we krwi to około **$0{,}0000075\ \text{m}$**, a średnica atomu wodoru to zaledwie **$0{,}0000000001\ \text{m}$**!

Wystarczy jedno ziewnięcie podczas przepisywania takiej liczby, żeby zgubić jedno zero – i nagle pomylić się dziesięciokrotnie! Dlatego fizycy, astronomowie, biolodzy i ekonomiści na całym świecie używają **notacji wykładniczej** (nazywanej też postacią naukową).

```callout
kind: definicja
title: Co to jest notacja wykładnicza?
text: 'Liczba dodatnia jest zapisana w **notacji wykładniczej**, jeśli ma postać $a \cdot 10^k$, gdzie **wykładnik $k$ jest liczbą całkowitą**, a czynnik **$a$ spełnia warunek $1 \le a < 10$**. Mówiąc po ludzku: przed przecinkiem w liczbie $a$ stoi **dokładnie jedna cyfra od $1$ do $9$**!'
```

Sprawdź od razu na kilku przykładach, co spełnia tę zasadę, a co NIE:

| zapis | czy to notacja wykładnicza? | dlaczego? |
|---|---|---|
| $3{,}7 \cdot 10^5$ | **TAK** | przed przecinkiem stoi jedna cyfra $3$ ($1 \le 3{,}7 < 10$) |
| $1 \cdot 10^{-4}$ | **TAK** | liczba $a = 1$ mieści się w warunku $1 \le a < 10$ |
| $35 \cdot 10^4$ | **NIE** | $35$ jest za duże (ma być mniejsze od $10$!) $\to$ poprawiamy na $3{,}5 \cdot 10^5$ |
| $10 \cdot 10^3$ | **NIE** | $10$ jest już za duże ($a < 10$!) $\to$ poprawiamy na $1 \cdot 10^4$ |
| $0{,}4 \cdot 10^{-3}$ | **NIE** | $0{,}4$ jest za małe ($a \ge 1$!) $\to$ poprawiamy na $4 \cdot 10^{-4}$ |

## Zasada równowagi wagi: jak zamieniać bez zgadywania?

Najczęstsze pytanie brzmi: *„Czy w wykładniku ma być plus, czy minus, i w którą stronę przesuwać przecinek?”* Zamiast wkuwać kierunki na pamięć, pomyśl o **wadze szalkowej**: jeśli jedną część iloczynu zmniejszysz, drugą musisz dokładnie tyle samo razy zwiększyć, żeby wartość liczby pozostała taka sama!

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Przecinek skacze, wykładnik równoważy
caption: 'Przeciągnij przecinek po cyfrach albo użyj przycisków. O ile miejsc skoczy przecinek, o tyle zmieni się wykładnik.'
height: 440
params: { tryb: notacja, obiekt: "480000", skok: 0 }
controls:
  - id: obiekt
    label: Liczba
    type: choice
    options: [{ value: "480000", label: "480 000" }, { value: slonce, label: Słońce }, { value: komorka, label: komórka }, { value: atom, label: atom }, { value: "35e4", label: "35 · 10⁴" }]
steps:
  - title: Przecinek na końcu
    text: 'W liczbie $480\,000$ przecinek stoi na samym końcu. Przeciągnij go w lewo albo kliknij przycisk.'
    focus: przecinek
    state: { obiekt: "480000", skok: 0 }
  - title: Dwa skoki to za mało
    text: 'Po dwóch skokach w lewo: $4800 \cdot 10^2$. Liczba z przodu zmalała $100$ razy, a potęga urosła $100$ razy – wartość ta sama. Ale $4800$ to jeszcze za dużo.'
    focus: waga
    state: { obiekt: "480000", skok: 2 }
  - title: Jedna cyfra przed przecinkiem
    text: 'Pięć skoków w lewo: $480\,000 = 4{,}8 \cdot 10^5$. Przed przecinkiem stoi jedna cyfra – to notacja wykładnicza.'
    focus: warunek
    state: { obiekt: "480000", skok: 5 }
  - title: Odległość do Słońca
    text: 'Przecinek przeskakuje osiem miejsc: $150\,000\,000\ \text{km} = 1{,}5 \cdot 10^8\ \text{km}$.'
    focus: skoki
    state: { obiekt: slonce, skok: 8 }
  - title: Mała liczba – skoki w prawo
    text: 'W $0{,}00032$ przecinek skacze w **prawo** o cztery miejsca. Liczba z przodu urosła, więc wykładnik maleje: $3{,}2 \cdot 10^{-4}$.'
    focus: waga
    state: { obiekt: komorka, skok: -4 }
  - title: Atom wodoru
    text: 'Dziesięć skoków w prawo: $0{,}0000000001\ \text{m} = 1 \cdot 10^{-10}\ \text{m}$.'
    focus: zapis
    state: { obiekt: atom, skok: -10 }
  - title: Naprawa zapisu
    text: '$35 \cdot 10^4$: przecinek o jedno miejsce w lewo ($35 \to 3{,}5$), więc wykładnik o jeden w górę: $3{,}5 \cdot 10^5$.'
    focus: waga
    state: { obiekt: "35e4", skok: 1 }
  - title: Naprawa w drugą stronę
    text: '$0{,}4 \cdot 10^{-3}$: przecinek o jedno miejsce w prawo, więc wykładnik w dół: $-3 - 1 = -4$, czyli $4 \cdot 10^{-4}$.'
    focus: zapis
    state: { obiekt: "04e-3", skok: -1 }
parts:
  - id: liczba
    name: Cyfry
    text: 'Cyfry stoją w miejscu – skacze tylko przecinek. Przygaszone zera nic nie zmieniają.'
  - id: przecinek
    name: Przecinek
    text: 'Przeciągnij go po cyfrach albo użyj przycisków pod nimi.'
  - id: skoki
    name: Skoki przecinka
    text: 'Ile miejsc przeskoczył przecinek – o tyle zmienia się wykładnik.'
  - id: waga
    name: Waga
    text: 'Liczba z przodu maleje tyle razy, ile razy rośnie potęga dziesiątki (i odwrotnie), więc wartość się nie zmienia.'
  - id: zapis
    name: Zapis
    text: 'Ta sama liczba przed i po przesunięciu przecinka.'
  - id: warunek
    name: Warunek notacji
    text: 'W notacji wykładniczej liczba z przodu spełnia $1 \le a < 10$.'
```

### 1. Bardzo duże liczby (wykładnik dodatni k > 0)

```derivation
title: 'Przykład 1 – Zapis liczby 480 000 w notacji wykładniczej'
intro: 'Chcemy postawić przecinek tuż za czwórką, aby otrzymać czynnik $4{,}8$ spełniający warunek $1 \le a < 10$.'
steps:
  - label: 'Krok 1 – Liczba wyjściowa'
    eq: '480\,000'
    op: 'Przesuwamy przecinek z końca liczby o $5$ miejsc w lewo'
    why: 'Liczba $480\,000$ maleje aż $100\,000$ razy (do $4{,}8$), więc dla zachowania równowagi mnożymy ją przez $100\,000 = 10^5$.'
  - label: 'Krok 2 – Postać wykładnicza'
    eq: '4{,}8 \cdot 10^5'
result: 'Liczba $480\,000$ w notacji wykładniczej to **$4{,}8 \cdot 10^5$**.'
```

Podobnie dla Słońca: $150\,000\,000\ \text{km} = 1{,}5 \cdot 10^8\ \text{km}$, a dla ludności Ziemi: $8\,200\,000\,000 = 8{,}2 \cdot 10^9$.

### 2. Bardzo małe liczby (wykładnik ujemny k < 0)

```derivation
title: 'Przykład 2 – Zapis małej liczby 0,00032 w notacji wykładniczej'
intro: 'Weźmy średnicę małej komórki: **$0{,}00032\ \text{m}$**. Przecinek stawiamy tuż za trójką, aby dostać $3{,}2$.'
steps:
  - label: 'Krok 1 – Liczba wyjściowa'
    eq: '0{,}00032'
    op: 'Przesuwamy przecinek o $4$ miejsca w prawo (mija trzy zera i trójkę)'
    why: 'Liczba $0{,}00032$ rośnie $10\,000$ razy do $3{,}2$, więc dla równowagi mnożymy ją przez ułamkową potęgę $10^{-4}$.'
  - label: 'Krok 2 – Postać wykładnicza'
    eq: '3{,}2 \cdot 10^{-4}'
    op: 'Sprawdzamy wynik w pamięci'
    why: 'Ponieważ $10^{-4} = \frac{1}{10\,000}$, mnożenie przez $10^{-4}$ to dzielenie przez $10\,000$.'
  - label: 'Krok 3 – Sprawdzenie'
    eq: '3{,}2 : 10\,000 = 0{,}00032'
result: 'Liczba $0{,}00032$ w notacji wykładniczej to **$3{,}2 \cdot 10^{-4}$**.'
```

### 3. Poprawianie „zepsutej” notacji

Ta sama zasada równowagi błyskawicznie naprawia niepoprawne zapisy (takie często pojawiają się po mnożeniu lub dzieleniu!):

```derivation
title: 'Przykład 3 – Jak naprawić 35 · 10⁴, 0,4 · 10⁻³ oraz 250 · 10⁻⁵?'
intro: 'Gdy pierwsza liczba maleje, wykładnik rośnie – a gdy rośnie, wykładnik maleje!'
steps:
  - label: 'Przykład A – Czynnik za duży (35 ≥ 10)'
    eq: '35 \cdot 10^4'
    op: 'Zapisujemy $35$ jako $3{,}5 \cdot 10^1$ (przecinek o $1$ miejsce w lewo)'
    why: 'Zmniejszamy czynnik $35$ dziesięciokrotnie, więc dokładamy jedno $10^1$.'
  - eq: '3{,}5 \cdot 10^1 \cdot 10^4'
    op: 'Dodajemy wykładniki przy podstawie $10$ ($1 + 4 = 5$)'
    why: 'Jedna część zmalała o $1$ rząd wielkości, więc wykładnik wzrósł o $1$.'
  - eq: '3{,}5 \cdot 10^5'
  - label: 'Przykład B – Czynnik za mały (0,4 < 1)'
    eq: '0{,}4 \cdot 10^{-3}'
    op: 'Zapisujemy $0{,}4$ jako $4 \cdot 10^{-1}$ (przecinek o $1$ miejsce w prawo)'
    why: 'Zwiększamy $0{,}4$ dziesięciokrotnie do $4$, więc dokładamy $10^{-1}$.'
  - eq: '4 \cdot 10^{-1} \cdot 10^{-3}'
    op: 'Dodajemy wykładniki ($-1 + (-3) = -4$) – uwaga na znak minus!'
    why: 'Wykładnik $-3$ zmniejsza się o $1$, czyli spada do $-4$.'
  - eq: '4 \cdot 10^{-4}'
  - label: 'Przykład C – Dwa miejsca różnicy (250 ≥ 10)'
    eq: '250 \cdot 10^{-5}'
    op: 'Zapisujemy $250$ jako $2{,}5 \cdot 10^2$ (przecinek o $2$ miejsca w lewo)'
    why: 'Zmniejszamy $250$ stukrotnie, więc rekompensujemy to czynnikiem $10^2$.'
  - eq: '2{,}5 \cdot 10^2 \cdot 10^{-5}'
    op: 'Dodajemy wykładniki ($2 + (-5) = -3$)'
    why: 'Wykładnik $-5$ rośnie o $2$, więc otrzymujemy $-3$.'
  - eq: '2{,}5 \cdot 10^{-3}'
result: 'Poprawione zapisy: A) **$3{,}5 \cdot 10^5$**, B) **$4 \cdot 10^{-4}$**, C) **$2{,}5 \cdot 10^{-3}$**.'
```

## Pewne porównywanie liczb w notacji wykładniczej

Jedną z największych zalet notacji wykładniczej jest to, że liczby dodatnie porównuje się w niej **w ułamku sekundy**:

1. **Najpierw spójrz WYŁĄCZNIE na wykładnik $k$!** Większy wykładnik ZAWSZE wygrywa, nawet jeśli czynnik $a$ wygląda skromnie:
   - $1{,}2 \cdot 10^7 > 9{,}8 \cdot 10^6$ (bo $7 > 6$: dwanaście milionów to więcej niż niespełna dziesięć milionów!).
   - **Uwaga przy wykładnikach ujemnych!** Pamiętaj o osi liczbowej: $-5$ jest **większe** niż $-6$! Dlatego $2 \cdot 10^{-5}$ jest większe niż $9 \cdot 10^{-6}$:

$$
2 \cdot 10^{-5} > 9 \cdot 10^{-6}
$$

Sprawdź w zapisie zwykłym: $0{,}00002 > 0{,}000009$.

2. **Dopiero gdy wykładniki są równe**, porównujemy czynniki $a$:
   - $4{,}7 \cdot 10^{-4} > 4{,}2 \cdot 10^{-4}$.

```callout
kind: ciekawostka
title: Tajemnicza literka „E” na ekranie kalkulatora
text: 'Jeśli na kalkulatorze albo w arkuszu kalkulacyjnym zobaczysz napis `1.5E8` (lub `1.5e+08`), to nie jest błąd! Literka **E** (od angielskiego *exponent*, czyli wykładnik) oznacza dokładnie „$\cdot 10$ do potęgi”. Zatem `1.5E8` to $1{,}5 \cdot 10^8$, a `3.2E-4` to $3{,}2 \cdot 10^{-4}$.'
```

## Od atomu do Słońca – poćwicz rzędy wielkości

```order
task: 'Ułóż obiekty ze świata przyrody od NAJMNIEJSZEGO do NAJWIĘKSZEGO rozmiaru lub odległości.'
items:
  - 'Średnica atomu wodoru: $1 \cdot 10^{-10}\ \text{m}$'
  - 'Średnica wirusa grypy: $1 \cdot 10^{-7}\ \text{m}$'
  - 'Średnica czerwonej krwinki: $7{,}5 \cdot 10^{-6}\ \text{m}$'
  - 'Grubość ludzkiego włosa: $8 \cdot 10^{-5}\ \text{m}$'
  - 'Odległość Ziemi od Księżyca: $3{,}84 \cdot 10^8\ \text{m}$'
  - 'Odległość Ziemi od Słońca: $1{,}5 \cdot 10^{11}\ \text{m}$'
```

```reveal
title: 'Zadanie 1: Zamiana na notację wykładniczą'
prompt: 'Zapisz każdą z trzech liczb w poprawnej notacji wykładniczej: (a) $63\,700\,000$, (b) $0{,}000054$, (c) $0{,}07 \cdot 10^{-4}$.'
hint: 'W każdym przykładzie postaw przecinek po pierwszej niezerowej cyfrze i zastosuj zasadę równowagi wagi.'
steps:
  - label: 'Podpunkt (a) – Duża liczba'
    eq: '63\,700\,000'
    op: 'Przesuwamy przecinek o $7$ miejsc w lewo, za cyfrę $6$'
    why: 'Czynnik maleje $10^7$ razy (do $6{,}37$), więc mnożymy go przez $10^7$.'
  - label: 'Podpunkt (a) – Wynik'
    eq: '6{,}37 \cdot 10^7'
  - label: 'Podpunkt (b) – Mały ułamek dziesiętny'
    eq: '0{,}000054'
    op: 'Przesuwamy przecinek o $5$ miejsc w prawo, za cyfrę $5$'
    why: 'Czynnik rośnie $10^5$ razy (do $5{,}4$), więc mnożymy go przez $10^{-5}$.'
  - label: 'Podpunkt (b) – Wynik'
    eq: '5{,}4 \cdot 10^{-5}'
  - label: 'Podpunkt (c) – Naprawa zapisu'
    eq: '0{,}07 \cdot 10^{-4}'
    op: 'Zapisujemy $0{,}07$ jako $7 \cdot 10^{-2}$ (przecinek o $2$ miejsca w prawo)'
    why: 'Zwiększyliśmy $0{,}07$ stukrotnie do $7$, więc dokładamy potęgę $10^{-2}$.'
  - eq: '7 \cdot 10^{-2} \cdot 10^{-4}'
    op: 'Dodajemy wykładniki przy podstawie $10$ ($-2 + (-4) = -6$)'
    why: 'Wykładnik $-4$ zmniejsza się o $2$ i wynosi $-6$.'
  - label: 'Podpunkt (c) – Wynik'
    eq: '7 \cdot 10^{-6}'
result: 'Poprawne zapisy: (a) **$6{,}37 \cdot 10^7$**, (b) **$5{,}4 \cdot 10^{-5}$**, (c) **$7 \cdot 10^{-6}$**.'
```

```reveal
title: 'Zadanie 2: Która mała liczba jest większa?'
prompt: 'Wskaż większą z dwóch liczb: $8{,}9 \cdot 10^{-7}$ czy $1{,}1 \cdot 10^{-6}$. Wyjaśnij swój wybór jednym zdaniem.'
hint: 'Nie patrz najpierw na $8{,}9$ i $1{,}1$ – porównaj wykładniki $-7$ i $-6$ na osi liczbowej!'
steps:
  - label: 'Krok 1 – Porównanie samych wykładników'
    text: 'Najpierw porównujemy wykładniki $-6$ i $-7$ na osi liczbowej:'
    eq: '-6 > -7'
    op: 'Wyciągamy wniosek dla obu liczb w notacji wykładniczej'
    why: 'Liczba $-6$ leży bardziej na prawo na osi liczbowej niż $-7$, więc większy wykładnik od razu wygrywa.'
  - label: 'Krok 2 – Porównanie liczb'
    eq: '1{,}1 \cdot 10^{-6} > 8{,}9 \cdot 10^{-7}'
    note: 'Sprawdzenie w zapisie dziesiętnym: $0{,}0000011 > 0{,}00000089$.'
result: 'Większa jest liczba **$1{,}1 \cdot 10^{-6}$**, ponieważ wykładnik $-6$ jest większy od wykładnika $-7$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Która z poniższych liczb jest zapisana w POPRAWNEJ notacji wykładniczej?'
    options:
      - text: '$1{,}05 \cdot 10^{-4}$'
        correct: true
      - text: '$12 \cdot 10^5$'
        feedback: 'Czynnik $a$ musi być mniejszy od $10$ ($1 \le a < 10$). Liczba $12$ jest za duża – poprawnie to $1{,}2 \cdot 10^6$.'
      - text: '$0{,}8 \cdot 10^6$'
        feedback: 'Czynnik $a$ musi wynosić co najmniej $1$. Liczba $0{,}8$ jest za mała – poprawnie to $8 \cdot 10^5$.'
      - text: '$10 \cdot 10^{-2}$'
        feedback: 'Warunek $1 \le a < 10$ jest ostry z prawej strony: $a$ nie może być równe $10$! Poprawnie to $1 \cdot 10^{-1}$.'
  - question: 'Jak zapisać liczbę $0{,}00045$ w notacji wykładniczej?'
    options:
      - text: '$4{,}5 \cdot 10^{-4}$'
        correct: true
      - text: '$4{,}5 \cdot 10^4$'
        feedback: 'Dodatni wykładnik ($10^4$) daje dużą liczbę $45\,000$. Dla małego ułamka wykładnik musi być ujemny: $4{,}5 \cdot 10^{-4}$.'
      - text: '$4{,}5 \cdot 10^{-3}$'
        feedback: 'Policz uważnie skoki przecinka: w $0{,}00045$ przecinek mija trzy zera i czwórkę – to $4$ miejsca, więc $4{,}5 \cdot 10^{-4}$.'
      - text: '$45 \cdot 10^{-5}$'
        feedback: 'Wartość się zgadza, ale $45$ nie spełnia warunku $1 \le a < 10$. Poprawna postać to $4{,}5 \cdot 10^{-4}$.'
    explanation: |
      Przesuwamy przecinek o $4$ miejsca w prawo (za czwórkę), więc mnożymy przez $10^{-4}$:

      $$
      0{,}00045 = 4{,}5 \cdot 10^{-4}
      $$
  - question: 'Zapisz liczbę $42 \cdot 10^6$ w poprawnej notacji wykładniczej.'
    options:
      - text: '$4{,}2 \cdot 10^7$'
        correct: true
      - text: '$4{,}2 \cdot 10^5$'
        feedback: 'Zmniejszyliśmy $42$ do $4{,}2$ ($10$ razy), więc potęgę dziesiątki musimy $10$ razy **zwiększyć**: z $10^6$ na $10^7$!'
      - text: '$4{,}2 \cdot 10^8$'
        feedback: 'Przecinek przesunął się tylko o $1$ miejsce (z $42$ na $4{,}2$), więc wykładnik rośnie o $1$: $6 + 1 = 7$.'
      - text: '$0{,}42 \cdot 10^8$'
        feedback: 'Czynnik $0{,}42$ jest mniejszy niż $1$, więc to nie jest notacja wykładnicza. Poprawnie: $4{,}2 \cdot 10^7$.'
    explanation: |
      Zapisujemy $42$ jako $4{,}2 \cdot 10^1$:

      $$
      42 \cdot 10^6 = 4{,}2 \cdot 10^1 \cdot 10^6
      $$

      Dodajemy wykładniki przy dziesiątce ($1 + 6 = 7$):

      $$
      4{,}2 \cdot 10^7
      $$
  - question: 'Zapisz liczbę $0{,}3 \cdot 10^{-5}$ w poprawnej notacji wykładniczej.'
    options:
      - text: '$3 \cdot 10^{-6}$'
        correct: true
      - text: '$3 \cdot 10^{-4}$'
        feedback: 'Uwaga na kierunek przy minusie! Zwiększyliśmy $0{,}3$ do $3$, więc wykładnik $-5$ musimy **zmniejszyć** o $1$: $-5 - 1 = -6$.'
      - text: '$3 \cdot 10^{-5}$'
        feedback: 'Skoro powiększyliśmy pierwszy czynnik $10$ razy ($0{,}3 \to 3$), wykładnik nie może zostać taki sam – spada do $-6$.'
      - text: '$30 \cdot 10^{-7}$'
        feedback: 'Czynnik $30$ jest za duży (ma być mniejszy od $10$). Poprawnie: $3 \cdot 10^{-6}$.'
    explanation: |
      Zapisujemy $0{,}3$ jako $3 \cdot 10^{-1}$:

      $$
      0{,}3 \cdot 10^{-5} = 3 \cdot 10^{-1} \cdot 10^{-5}
      $$

      Dodajemy wykładniki ($-1 + (-5) = -6$):

      $$
      3 \cdot 10^{-6}
      $$
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$2{,}1 \cdot 10^{-5}$'
        correct: true
      - text: '$9{,}5 \cdot 10^{-6}$'
        feedback: 'Najpierw porównuj wykładniki! Wykładnik $-5$ jest większy niż $-6$, więc $2{,}1 \cdot 10^{-5} > 9{,}5 \cdot 10^{-6}$.'
      - text: '$8{,}8 \cdot 10^{-7}$'
        feedback: 'Wykładnik $-7$ oznacza aż siedem miejsc po przecinku – to najmniejsza liczba w całym zestawie!'
      - text: '$1{,}9 \cdot 10^{-5}$'
        feedback: 'Wykładniki są równe ($-5$), więc porównujemy czynniki z przodu: $2{,}1 > 1{,}9$.'
```

## Podsumowanie

- **Notacja wykładnicza** to zapis $a \cdot 10^k$, gdzie $1 \le a < 10$ (jedna niezerowa cyfra przed przecinkiem) i $k$ jest liczbą całkowitą.
- Liczby bardzo **duże** mają wykładnik dodatni ($k > 0$), a liczby mniejsze od $1$ mają wykładnik **ujemny** ($k < 0$).
- Przy zamianie i poprawianiu zapisu pamiętaj o **równowadze wagi**: gdy zmniejszasz $a$, zwiększasz $k$; gdy zwiększasz $a$, zmniejszasz $k$.
- Aby porównać dwie dodatnie liczby w notacji wykładniczej, **zawsze najpierw porównaj wykładnik $k$** (pamiętając, że np. $-5 > -6$), a dopiero przy równych wykładnikach porównaj $a$.
