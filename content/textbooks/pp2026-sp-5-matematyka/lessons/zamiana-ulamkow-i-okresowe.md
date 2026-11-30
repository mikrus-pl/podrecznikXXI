---
title: 'Zamiana ułamków i rozwinięcia okresowe'
requirements: ["kl4-6.1.22", "kl4-6.1.23", "kl4-6.1.24"]
minutes: 45
status: szkic
goals:
  - zamienisz dowolny ułamek dziesiętny skończony na ułamek zwykły nieskracalny,
  - zamienisz ułamek zwykły na dziesiętny przez rozszerzenie mianownika lub przez dzielenie licznika przez mianownik,
  - zapiszesz i odczytasz ułamek dziesiętny nieskończony okresowy (np. 0,(3), 0,8(3)),
  - rozpoznasz bez dzielenia – po rozkładzie mianownika na czynniki pierwsze – które ułamki mają rozwinięcie skończone, a które okresowe.
keywords: [zamiana ułamków, rozwinięcie dziesiętne skończone, ułamek okresowy, okres, czynniki pierwsze 2 i 5]
---

## Czekolada podzielona na trzy równe części

Pola, Staś i Kacper dostali wspólną tabliczkę czekolady o masie $1\text{ kg}$ (wielki prezent z konkursu!) i chcą zapisać w kilogramach z przecinkiem, ile przypadnie na jedną osobę.

Gdyby dzielili ją na $2$ osoby, każdy dostałby $\frac{1}{2} = 0{,}5\text{ kg}$. Gdyby na $4$ osoby – $\frac{1}{4} = 0{,}25\text{ kg}$. Ale dzielą na **troje**: $\frac{1}{3}$! Staś wpisuje w kalkulator `1 : 3` i na ekranie wyskakuje:

$$
0{,}3333333333\ldots
$$

Trójki zajmują cały wyświetlacz i wyglądają, jakby nigdy nie miały się skończyć! Dlaczego jedne ułamki zwykłe kończą się po kilku cyfrach, a inne ciągną się w nieskończoność? Zaraz odkryjesz matematyczny sekret, który wszystko wyjaśnia!

## Zamiana w łatwą stronę: dziesiętny na zwykły

Każdy skończony ułamek dziesiętny to zamaskowany ułamek zwykły o mianowniku $10$, $100$ albo $1000$. Wystarczy go uważnie przeczytać i na końcu **skrócić do postaci nieskracalnej**:

```derivation
title: 'Przykłady – Zamiana ułamka dziesiętnego na zwykły nieskracalny'
intro: 'Najpierw zapisujemy liczbę z mianownikiem $10$, $100$ lub $1000$, a potem skracamy przez wspólny dzielnik licznika i mianownika.'
steps:
  - label: 'Przykład 1 – Części dziesiąte ($0{,}6$)'
    eq: '0{,}6 = \frac{6}{10}'
    op: 'Skracamy licznik i mianownik przez $2$'
    why: 'Zarówno $6$, jak i $10$ dzielą się przez $2$.'
  - eq: '\frac{3}{5}'
  - label: 'Przykład 2 – Części setne ($0{,}35$)'
    eq: '0{,}35 = \frac{35}{100}'
    op: 'Skracamy przez $5$'
    why: 'Obie liczby kończą się na $5$ lub $0$, więc dzielą się przez $5$.'
  - eq: '\frac{7}{20}'
  - label: 'Przykład 3 – Części tysięczne ($0{,}125$)'
    eq: '0{,}125 = \frac{125}{1000}'
    op: 'Skracamy przez $125$'
    why: 'W $1000$ mieści się dokładnie osiem razy $125$ ($8 \cdot 125 = 1000$).'
  - eq: '\frac{1}{8}'
  - label: 'Przykład 4 – Liczba z całościami ($2{,}08$)'
    eq: '2{,}08 = 2\frac{8}{100}'
    op: 'Zostawiamy $2$ całości, a część ułamkową skracamy przez $4$'
    why: 'Całości się nie zmieniają – skracamy wyłącznie licznik i mianownik ułamka.'
  - eq: '2\frac{2}{25}'
result: 'Wyniki w postaci nieskracalnej: $\frac{3}{5}$, $\frac{7}{20}$, $\frac{1}{8}$ oraz $2\frac{2}{25}$.'
```

## Zamiana ułamka zwykłego na dziesiętny – dwie metody

Kiedy chcesz zamienić ułamek zwykły na dziesiętny, masz do wyboru dwie drogi:

**Droga 1 – rozszerzanie mianownika do $10$, $100$ lub $1000$** (najszybsza, gdy mianownik to dzielnik $10$, $100$ lub $1000$!):

```derivation
title: 'Droga 1 – Rozszerzanie mianownika do 10, 100 lub 1000'
intro: 'Dobieramy taki mnożnik, aby w mianowniku pojawiła się potęga dziesiątki.'
steps:
  - label: 'Przykład 1 – Mianownik $5$ rozszerzamy do $10$'
    eq: '\frac{3}{5} = \frac{3 \cdot 2}{5 \cdot 2}'
    op: 'Obliczamy nowy licznik i mianownik'
    why: 'Ponieważ $5 \cdot 2 = 10$, otrzymujemy części dziesiąte.'
  - eq: '\frac{6}{10} = 0{,}6'
  - label: 'Przykład 2 – Mianownik $20$ rozszerzamy do $100$'
    eq: '\frac{7}{20} = \frac{7 \cdot 5}{20 \cdot 5}'
    op: 'Obliczamy ułamek o mianowniku $100$ i zapisujemy z przecinkiem'
    why: 'Ponieważ $20 \cdot 5 = 100$, dostajemy części setne.'
  - eq: '\frac{35}{100} = 0{,}35'
  - label: 'Przykład 3 – Mianownik $25$ rozszerzamy do $100$'
    eq: '\frac{9}{25} = \frac{9 \cdot 4}{25 \cdot 4}'
    op: 'Mnożymy licznik i mianownik przez $4$'
    why: 'Cztery dwudziestki piątki dają równą setkę.'
  - eq: '\frac{36}{100} = 0{,}36'
  - label: 'Przykład 4 – Mianownik $8$ rozszerzamy do $1000$'
    eq: '\frac{3}{8} = \frac{3 \cdot 125}{8 \cdot 125}'
    op: 'Mnożymy licznik i mianownik przez $125$'
    why: 'Warto zapamiętać parę $8 \cdot 125 = 1000$ – daje od razu części tysięczne!'
  - eq: '\frac{375}{1000} = 0{,}375'
result: 'Gdy mianownik dzieli $10$, $100$ lub $1000$, rozszerzanie prowadzi błyskawicznie do ułamka dziesiętnego.'
```

**Droga 2 – dzielenie licznika przez mianownik** (działa dla **każdego** ułamka zwykłego na świecie, bo kreska ułamkowa to po prostu znak dzielenia!):

```derivation
title: 'Droga 2 – Dzielenie licznika przez mianownik dla 3/8'
intro: 'Kreskę ułamkową zamieniamy na dzielenie i dopisujemy zera po przecinku.'
steps:
  - label: 'Krok 1 – Zapis jako iloraz'
    eq: '\frac{3}{8} = 3 : 8'
    op: 'Dopisujemy przecinek i zera do dzielnej ($3 = 3{,}000$)'
    why: 'Dzięki zerom po przecinku możemy bezpiecznie wykonać dzielenie pisemne do części tysięcznych.'
  - label: 'Krok 2 – Dzielenie z zerami po przecinku'
    eq: '3{,}000 : 8'
    op: 'Dzielimy kolejno: $30 : 8 = 3$ (reszta $6$), $60 : 8 = 7$ (reszta $4$), $40 : 8 = 5$ (reszta $0$)'
    why: 'Gdy reszta spada do $0$, dzielenie się kończy.'
  - label: 'Krok 3 – Wynik'
    eq: '0{,}375'
result: 'Obie drogi dają dokładnie ten sam wynik: **$\frac{3}{8} = 0{,}375$**.'
```

## Kiedy dzielenie wpada w pętlę? Rozwinięcia okresowe!

Spróbujmy teraz podzielić licznik przez mianownik w ułamku $\frac{1}{3}$ oraz w ułamku $\frac{5}{6}$:

```scene
model: matematyka/petla-reszt
title: Pętla reszt
caption: Klikaj „dalej” albo przesuwaj suwak kroków. Na kole są wszystkie możliwe reszty z dzielenia przez mianownik – strzałka prowadzi od starej reszty do nowej, a przy niej stoi cyfra wyniku.
height: 480
params: { l: 1, m: 4, krok: 0 }
controls:
  - { id: l, label: Licznik, type: slider, min: 1, max: 12, step: 1, value: 1 }
  - { id: m, label: Mianownik, type: slider, min: 2, max: 12, step: 1, value: 4 }
  - { id: krok, label: Cyfry po przecinku, type: slider, min: 0, max: 12, step: 1, value: 0 }
steps:
  - title: 1 przez 4 – reszty na kole
    text: 'Dzielimy przez $4$, więc reszta może być tylko $0$, $1$, $2$ albo $3$. Na start: $1 : 4 = 0$, reszta $1$.'
    focus: kolo
    state: { l: 1, m: 4, krok: 0 }
  - title: Reszta 0 – koniec
    text: '$10 : 4 = 2$ reszty $2$, potem $20 : 4 = 5$ reszty $0$. Strzałka wpada do środka – dzielenie się kończy: $\frac{1}{4} = 0{,}25$.'
    state: { l: 1, m: 4, krok: 2 }
  - title: 1 przez 3 – reszta wraca
    text: '$10 : 3 = 3$ reszty $1$ – znowu $1$! Strzałka wraca do tej samej reszty, więc trójka będzie się powtarzać bez końca: $\frac{1}{3} = 0{,}(3)$.'
    state: { l: 1, m: 3, krok: 1 }
  - title: 5 przez 6 – pętla nie od razu
    text: 'Pierwsza reszta to $5$, potem $2$, potem znów $2$. Cyfra $8$ jest przed pętlą (fioletowa), a w pętli kręci się tylko $3$: $\frac{5}{6} = 0{,}8(3)$.'
    state: { l: 5, m: 6, krok: 2 }
  - title: 1 przez 7 – długa droga
    text: 'Reszty: $1 \to 3 \to 2 \to 6 \to \ldots$ Przy siódemce reszt jest aż sześć, więc droga może być długa. Jak na razie: $0{,}142\ldots$'
    state: { l: 1, m: 7, krok: 3 }
  - title: Okres z 6 cyfr
    text: 'Po sześciu krokach wraca reszta $1$ – obeszliśmy całe koło. Okres ma $6$ cyfr: $\frac{1}{7} = 0{,}(142857)$.'
    state: { l: 1, m: 7, krok: 6 }
  - title: Twoja kolej
    text: 'Ustaw $\frac{2}{11}$ i $\frac{7}{12}$. Ile kroków minie, zanim reszta się powtórzy? Sprawdź z ramką o okresie poniżej.'
    state: { l: 2, m: 11, krok: 0 }
parts:
  - id: kolo
    name: Koło reszt
    text: 'Wszystkie reszty, jakie mogą wyjść z dzielenia przez mianownik $m$: od $1$ do $m - 1$ na obwodzie i $0$ w środku.'
  - id: reszta-zero
    name: Reszta 0
    text: 'Gdy wyjdzie reszta $0$, dzielenie się kończy – rozwinięcie jest **skończone**.'
  - id: petla
    name: Pętla
    text: 'Gdy reszta się powtórzy, kolejne kroki będą identyczne jak poprzednio. Cyfry w pętli (zielone) to **okres**.'
  - id: dzielenie
    name: Dzielenie krok po kroku
    text: 'Każdy krok: reszta razy $10$ (dopisujemy zero), dzielimy przez mianownik – dostajemy cyfrę i nową resztę.'
  - id: wynik
    name: Wynik
    text: Rozwinięcie dziesiętne. Okres zapisujemy w nawiasie.
  - id: dalej
    name: Przycisk „dalej”
    text: Wykonuje jeden krok dzielenia.
```

```steps
title: 'Dlaczego 1 : 3 oraz 5 : 6 nigdy się nie kończą?'
steps:
  - icon: 🔁
    text: '**Dzielimy $1 : 3$**: $1 : 3 = 0$ (reszta $1$). Stawiamy przecinek, dopisujemy zero: $10 : 3 = \mathbf{3}$ (reszta znów **$1$**!). Kolejne zero: $10 : 3 = \mathbf{3}$ (reszta znów **$1$**!). Wpadliśmy w nieskończoną pętlę – trójka będzie wracać bez końca!'
  - icon: 📦
    text: 'Zamiast pisać w nieskończoność $0{,}3333\ldots$, zamykamy powtarzającą się grupę cyfr w **nawias**: $\frac{1}{3} = \mathbf{0{,}(3)}$. Czytamy to: *„zero całych i trzy w okresie”*.'
  - icon: 🔍
    text: '**Dzielimy $5 : 6$**: $5 : 6 = 0$ (reszta $5$). Po przecinku: $50 : 6 = \mathbf{8}$ ($8 \cdot 6 = 48$, reszta **$2$**). Dopisujemy zero: $20 : 6 = \mathbf{3}$ (reszta znów **$2$**!). Kolejne zero: $20 : 6 = \mathbf{3}$ (reszta znów **$2$**!).'
  - icon: ✨
    text: 'W wyniku $0{,}83333\ldots$ cyfra $8$ pojawia się tylko raz, a powtarza się dopiero cyfra $3$! Dlatego w nawias bierzemy **tylko powtarzającą się część**: $\frac{5}{6} = \mathbf{0{,}8(3)}$ (czytamy: *„zero całych, osiem i trzy w okresie”*).'
  - icon: 💡
    text: '**Dlaczego ZAWSZE musi się pojawić pętla (albo zero)?** Gdy dzielisz przez liczbę $d$, jedyne możliwe niezerowe reszty to $1, 2, \ldots, d - 1$. Skoro reszt jest tylko skończenie wiele, to po najwyżej $d - 1$ krokach albo trafi się reszta $0$ (rozwinięcie skończone), albo jakaś reszta się **powtórzy** – i od tego miejsca cały cykl rusza od nowa w nieskończoność!'
done: Ale to sprytne!
```

```callout
kind: definicja
title: Okres ułamka dziesiętnego
text: |
  Powtarzający się bez końca zestaw cyfr w rozwinięciu dziesiętnym nazywamy **okresem** i zapisujemy go w nawiasie:

  - $\frac{2}{3} = 0{,}666\ldots = \mathbf{0{,}(6)}$
  - $\frac{2}{11} = 0{,}181818\ldots = \mathbf{0{,}(18)}$
  - $\frac{7}{12} = 0{,}58333\ldots = \mathbf{0{,}58(3)}$
```

## Wielki sekret: czynniki pierwsze 2 i 5!

Czy musisz za każdym razem wykonywać długie dzielenie, żeby sprawdzić, czy ułamek zwykły ma **skończone** rozwinięcie dziesiętne, czy **okresowe**? Wcale nie! Wystarczy spojrzeć na **rozkład mianownika na czynniki pierwsze** (pamiętasz go z rozdziału pierwszego?).

Dlaczego? Zobacz, z jakich cegiełek pierwszych zbudowane są potęgi dziesiątki:

$$
10 = 2 \cdot 5
$$
$$
100 = 2 \cdot 2 \cdot 5 \cdot 5
$$
$$
1000 = 2 \cdot 2 \cdot 2 \cdot 5 \cdot 5 \cdot 5
$$

Każda potęga liczby $10$ składa się **WYŁĄCZNIE z dwójek i piątek**! Jeśli więc mianownik **ułamka nieskracalnego** ma w rozkładzie na czynniki pierwsze tylko dwójki lub piątki (na przykład $2$, $4$, $5$, $8$, $10$, $16$, $20$, $25$, $40$, $50$, $125$), to zawsze możemy dobrać brakujące dwójki albo piątki i rozszerzyć go do $10$, $100$, $1000\ldots$ Wtedy rozwinięcie jest **skończone**!

Jeśli natomiast w mianowniku ułamka nieskracalnego ukrył się jakikolwiek **inny czynnik pierwszy** ($3$, $7$, $11$, $13\ldots$), żadne mnożenie nigdy nie zamieni go w potęgę dziesiątki – rozwinięcie **musi być nieskończone okresowe**!

```callout
kind: uwaga
title: Najważniejsza pułapka – najpierw ZAWSZE SKRÓĆ ułamek!
text: |
  Spójrz na ułamek $\frac{3}{12}$. Jego mianownik to $12 = 2 \cdot 2 \cdot 3$ – pojawia się trójka! Czy to oznacza ułamek okresowy? **NIE!** Najpierw skróć ułamek przez $3$:

  - $\frac{3}{12} = \frac{1}{4} = \mathbf{0{,}25}$ – trójka zniknęła podczas skracania!
  - $\frac{6}{15} = \frac{2}{5} = 0{,}4$
  - $\frac{7}{14} = \frac{1}{2} = 0{,}5$

  Test dwójek i piątek działa dopiero dla **ułamka nieskracalnego**!
```

## Złota tablica zamian (warto znać!)

| ułamek zwykły | rozwinięcie dziesiętne | typ rozwinięcia | dlaczego? (mianownik nieskracalny) |
|---|---|---|---|
| $\frac{1}{2}$ | $0{,}5$ | skończone | $2$ (tylko dwójki) |
| $\frac{1}{4}$, $\frac{3}{4}$ | $0{,}25$, $0{,}75$ | skończone | $4 = 2 \cdot 2$ (tylko dwójki) |
| $\frac{1}{5}$, $\frac{2}{5}$, $\frac{3}{5}$, $\frac{4}{5}$ | $0{,}2$, $0{,}4$, $0{,}6$, $0{,}8$ | skończone | $5$ (tylko piątki) |
| $\frac{1}{8}$, $\frac{3}{8}$, $\frac{5}{8}$, $\frac{7}{8}$ | $0{,}125$, $0{,}375$, $0{,}625$, $0{,}875$ | skończone | $8 = 2 \cdot 2 \cdot 2$ (tylko dwójki) |
| $\frac{1}{3}$, $\frac{2}{3}$ | $0{,}(3)$, $0{,}(6)$ | okresowe | $3$ (czynnik inny niż 2 i 5) |
| $\frac{1}{6}$, $\frac{5}{6}$ | $0{,}1(6)$, $0{,}8(3)$ | okresowe | $6 = 2 \cdot 3$ (jest czynnik 3) |
| $\frac{1}{9}$, $\frac{4}{9}$ | $0{,}(1)$, $0{,}(4)$ | okresowe | $9 = 3 \cdot 3$ (jest czynnik 3) |
| $\frac{1}{11}$, $\frac{2}{11}$ | $0{,}(09)$, $0{,}(18)$ | okresowe | $11$ (czynnik inny niż 2 i 5) |

```callout
kind: ciekawostka
title: Jak porównać 0,(3) z 0,33 albo znaleźć 20. cyfrę po przecinku?
text: |
  Rozwiń okres na kilka cyfr! Liczba $0{,}(3) = 0{,}3333\ldots$ jest **większa** niż $0{,}33 = 0{,}3300\ldots$ (na trzecim miejscu $3 > 0$). Podobnie:

  $$
  0{,}4(5) = 0{,}4555\ldots \qquad \text{oraz} \qquad 0{,}(45) = 0{,}4545\ldots
  $$

  Na trzecim miejscu po przecinku $5 > 4$, więc $0{,}4(5) > 0{,}(45)$!

  A jaka jest **20. cyfra po przecinku** w liczbie $0{,}(142)$? Okres ma $3$ cyfry, więc dzielimy $20 : 3 = 6$ reszty **$2$** – bierzemy drugą cyfrę okresu `142`, czyli odpowiedź to **$4$**!
```

## Twoja kolej

```match
title: 'Połącz ułamek zwykły z jego rozwinięciem dziesiętnym'
pairs:
  - { left: '$\frac{5}{8}$', right: '$0{,}625$' }
  - { left: '$\frac{7}{20}$', right: '$0{,}35$' }
  - { left: '$\frac{2}{3}$', right: '$0,(6)$' }
  - { left: '$\frac{5}{6}$', right: '$0{,}8(3)$' }
  - { left: '$\frac{2}{11}$', right: '$0,(18)$' }
```

```reveal
title: 'Zadanie 1 – zamiana w obie strony'
prompt: 'Zamień na ułamek zwykły nieskracalny: a) $0{,}45$, b) $1{,}04$. Zamień na ułamek dziesiętny: c) $\frac{13}{25}$, d) $\frac{7}{8}$.'
hint: 'W c) rozszerz mianownik $25$ przez $4$ do $100$. W d) rozszerz mianownik $8$ przez $125$ do $1000$ (albo podziel $7 : 8$).'
steps:
  - label: 'Podpunkt a) – $0{,}45$ na ułamek zwykły'
    eq: '0{,}45 = \frac{45}{100}'
    op: 'Skracamy licznik i mianownik przez $5$'
    why: 'Obie liczby dzielą się przez $5$, a po skróceniu otrzymamy ułamek nieskracalny.'
  - eq: '\frac{9}{20}'
  - label: 'Podpunkt b) – $1{,}04$ na liczbę mieszaną'
    eq: '1{,}04 = 1\frac{4}{100}'
    op: 'Skracamy część ułamkową przez $4$'
    why: 'Jedna całość zostaje bez zmian, a $100 : 4 = 25$.'
  - eq: '1\frac{1}{25}'
  - label: 'Podpunkt c) – $\frac{13}{25}$ na ułamek dziesiętny'
    eq: '\frac{13}{25} = \frac{13 \cdot 4}{25 \cdot 4}'
    op: 'Mnożymy licznik i mianownik przez $4$'
    why: 'W mianowniku dostaniemy $100$, czyli wygodne części setne.'
  - eq: '\frac{52}{100} = 0{,}52'
  - label: 'Podpunkt d) – $\frac{7}{8}$ na ułamek dziesiętny'
    eq: '\frac{7}{8} = \frac{7 \cdot 125}{8 \cdot 125}'
    op: 'Mnożymy licznik i mianownik przez $125$'
    why: 'Ponieważ $8 \cdot 125 = 1000$, od razu odczytujemy części tysięczne.'
  - eq: '\frac{875}{1000} = 0{,}875'
result: 'Wyniki: a) **$\frac{9}{20}$**, b) **$1\frac{1}{25}$**, c) **$0{,}52$**, d) **$0{,}875$**.'
```

```reveal
title: 'Zadanie 2 – test dwójek i piątek bez dzielenia!'
prompt: 'Nie wykonując dzielenia, sprawdź, które z poniższych ułamków mają rozwinięcie dziesiętne skończone, a które okresowe: a) $\frac{7}{40}$, b) $\frac{5}{14}$, c) $\frac{6}{15}$, d) $\frac{9}{24}$.'
hint: 'Pamiętaj o najważniejszym pierwszym kroku: najpierw sprawdź, czy dany ułamek da się skrócić!'
steps:
  - label: 'Podpunkt a) – $\frac{7}{40}$'
    text: 'Ułamek jest nieskracalny. Rozkładamy mianownik na czynniki pierwsze:'
    eq: '40 = 2 \cdot 2 \cdot 2 \cdot 5'
    note: 'Występują wyłącznie dwójki i piątki – rozwinięcie jest **skończone** ($0{,}175$).'
  - label: 'Podpunkt b) – $\frac{5}{14}$'
    text: 'Ułamek jest nieskracalny. Rozkładamy mianownik:'
    eq: '14 = 2 \cdot 7'
    note: 'Pojawia się czynnik $7$ (inny niż $2$ i $5$) – rozwinięcie jest **okresowe**.'
  - label: 'Podpunkt c) – $\frac{6}{15}$'
    eq: '\frac{6}{15}'
    op: 'Najpierw skracamy ułamek przez $3$'
    why: 'Test dwójek i piątek działa dopiero po skróceniu ułamka do postaci nieskracalnej!'
  - eq: '\frac{2}{5}'
    note: 'W mianowniku została sama piątka – rozwinięcie jest **skończone** ($0{,}4$).'
  - label: 'Podpunkt d) – $\frac{9}{24}$'
    eq: '\frac{9}{24}'
    op: 'Najpierw skracamy ułamek przez $3$'
    why: 'Trójka z mianownika ($24 = 2 \cdot 2 \cdot 2 \cdot 3$) zniknie podczas skracania.'
  - eq: '\frac{3}{8}'
    note: 'Mianownik to $8 = 2 \cdot 2 \cdot 2$ (same dwójki) – rozwinięcie jest **skończone** ($0{,}375$)!'
result: 'Rozwinięcie **skończone**: a) $\frac{7}{40}$, c) $\frac{6}{15}$, d) $\frac{9}{24}$. Rozwinięcie **okresowe**: b) $\frac{5}{14}$.'
```

```reveal
title: 'Zadanie 3 – polowanie na cyfrę w okresie'
prompt: 'Zapisz ułamek $\frac{4}{11}$ w postaci dziesiętnej z okresem, a następnie wyznacz **19. cyfrę po przecinku** w tym rozwinięciu.'
hint: 'Podziel pisemnie $4 : 11$, sprawdź długość okresu, a potem podziel $19$ przez długość okresu i spójrz na resztę.'
steps:
  - label: 'Krok 1 – Dzielenie $4 : 11$ (pierwsza cyfra po przecinku)'
    text: 'Ponieważ $4 < 11$, przed przecinkiem wpisujemy $0$ i dopisujemy zero do reszty:'
    eq: '40 : 11 = 3 \quad (\text{reszta } 7)'
    op: 'Dopisujemy zero do reszty $7$ i dzielimy dalej'
    why: 'Szukamy drugiej cyfry po przecinku.'
  - label: 'Krok 2 – Druga cyfra po przecinku'
    eq: '70 : 11 = 6 \quad (\text{reszta } 4)'
    op: 'Zauważamy, że wróciła początkowa reszta $4$'
    why: 'Skoro reszta $4$ się powtórzyła, para cyfr $36$ będzie powtarzać się bez końca.'
  - label: 'Krok 3 – Zapis z okresem'
    eq: '\frac{4}{11} = 0{,}(36)'
    op: 'Dzielimy numer pozycji ($19$) przez długość okresu ($2$)'
    why: 'Okres ma $2$ cyfry: na pozycjach nieparzystych stoi $3$, a na parzystych $6$.'
  - label: 'Krok 4 – Wyznaczenie 19. cyfry po przecinku'
    eq: '19 : 2 = 9 \quad (\text{reszta } 1)'
    note: 'Reszta $1$ oznacza pierwszą cyfrę okresu `36`, czyli cyfrę $3$.'
result: 'Mamy $\frac{4}{11} = \mathbf{0{,}(36)}$, a **19. cyfrą po przecinku** jest **$3$**.'
```

## Sprawdź się

```quiz
title: 'Zamiana ułamków i okresowe – pięć pytań'
questions:
  - question: 'Który ułamek zwykły nieskracalny jest równy $0{,}16$?'
    options:
      - text: '$\frac{4}{25}$'
        correct: true
      - text: '$\frac{16}{100}$'
        feedback: 'To jest równa wartość, ale ten ułamek można jeszcze skrócić przez $4$!'
      - text: '$\frac{8}{50}$'
        feedback: 'Ten ułamek wciąż można skrócić przez $2$.'
      - text: '$\frac{1}{6}$'
        feedback: 'Nie przepisuj cyfr po przecinku do licznika i mianownika! $\frac{1}{6} = 0{,}1(6)$.'
    explanation: |
      Zapisujemy ułamek z mianownikiem $100$:

      $$
      0{,}16 = \frac{16}{100}
      $$

      Skracamy licznik i mianownik przez $4$:

      $$
      \frac{16 : 4}{100 : 4} = \frac{4}{25}
      $$
  - question: 'Jakie rozwinięcie dziesiętne ma ułamek $\frac{1}{6}$?'
    options:
      - text: '$0{,}1(6)$'
        correct: true
      - text: '$0,(16)$'
        feedback: 'Sprawdź dzielenie $1 : 6$: $10 : 6 = 1$ (reszta $4$), $40 : 6 = 6$ (reszta $4$), $40 : 6 = 6\ldots$ Powtarza się tylko szóstka!'
      - text: '$0{,}16$'
        feedback: '$0{,}16$ jest skończone, a przy dzieleniu $1 : 6$ zawsze zostaje reszta $4$.'
      - text: '$0,(6)$'
        feedback: '$0,(6) = \frac{2}{3}$.'
    explanation: |
      Dzielimy $1 : 6$ – najpierw $10 : 6 = 1$ (reszta $4$), a potem wciąż powtarza się $40 : 6 = 6$ (reszta $4$):

      $$
      1 : 6 = 0{,}1666\ldots
      $$

      Powtarza się tylko szóstka, więc w nawias bierzemy wyłącznie $6$:

      $$
      \frac{1}{6} = 0{,}1(6)
      $$
  - question: 'Który z poniższych ułamków ma **skończone** rozwinięcie dziesiętne?'
    options:
      - text: '$\frac{9}{12}$'
        correct: true
      - text: '$\frac{5}{12}$'
        feedback: 'Ułamek $\frac{5}{12}$ jest nieskracalny, a $12 = 2 \cdot 2 \cdot 3$ zawiera czynnik $3$.'
      - text: '$\frac{4}{7}$'
        feedback: 'W mianowniku jest liczba pierwsza $7$ (inna niż $2$ i $5$).'
      - text: '$\frac{7}{15}$'
        feedback: 'Ułamek $\frac{7}{15}$ jest nieskracalny, a $15 = 3 \cdot 5$ zawiera czynnik $3$.'
    explanation: |
      Najpierw skracamy ułamek przez $3$:

      $$
      \frac{9}{12} = \frac{3}{4}
      $$

      W mianowniku zostaje samo $4 = 2 \cdot 2$ (wyłącznie dwójki), więc rozwinięcie jest skończone:

      $$
      \frac{3}{4} = 0{,}75
      $$
  - question: 'Która z liczb jest **największa**?'
    options:
      - text: '$0{,}4(5)$'
        correct: true
      - text: '$0,(45)$'
        feedback: 'Rozpisz obie liczby: $0{,}4(5) = 0{,}4555\ldots$, a $0,(45) = 0{,}4545\ldots$ Na trzecim miejscu po przecinku $5 > 4$!'
      - text: '$0{,}45$'
        feedback: '$0{,}45 = 0{,}4500\ldots$ jest mniejsze od obu ułamków okresowych.'
      - text: '$0{,}454$'
    explanation: |
      Rozpisujemy wszystkie cztery liczby do czwartego miejsca po przecinku:

      $$
      0{,}4(5) = 0{,}4555\ldots \qquad 0{,}(45) = 0{,}4545\ldots
      $$

      $$
      0{,}454 = 0{,}4540 \qquad 0{,}45 = 0{,}4500
      $$

      Porównując kolejno cyfry po przecinku, dostajemy: $0{,}4555\ldots > 0{,}4545\ldots > 0{,}4540 > 0{,}4500$.
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$\frac{3}{8} = 0{,}375$'
        correct: true
      - text: '$\frac{1}{3} = 0,(3)$'
        correct: true
      - text: 'Ułamek nieskracalny ma skończone rozwinięcie dziesiętne wtedy i tylko wtedy, gdy w rozkładzie jego mianownika na czynniki pierwsze występują wyłącznie $2$ i $5$.'
        correct: true
      - text: '$0,(3) = 0{,}33$'
        feedback: '$0,(3) = 0{,}3333\ldots$ jest większe od $0{,}33$ (o $0{,}0033\ldots$).'
      - text: '$\frac{3}{15}$ ma rozwinięcie nieskończone okresowe.'
        feedback: 'Najpierw skracamy! $\frac{3}{15} = \frac{1}{5} = 0{,}2$ – rozwinięcie jest skończone.'
```

## Podsumowanie

- Skończony ułamek dziesiętny zamieniamy na zwykły, zapisując mianownik $10$, $100$ lub $1000$ i skracając ułamek do postaci nieskracalnej.
- Każdy ułamek zwykły można zamienić na dziesiętny, **dzieląc licznik przez mianownik** (albo szybciej – rozszerzając mianownik do $10$, $100$ lub $1000$).
- Gdy przy dzieleniu reszty zaczynają się powtarzać, otrzymujemy **rozwinięcie dziesiętne nieskończone okresowe**, w którym powtarzający się blok cyfr (**okres**) wpisujemy w nawias (np. $\frac{1}{3} = 0,(3)$, $\frac{5}{6} = 0{,}8(3)$).
- Ułamek **nieskracalny** ma skończone rozwinięcie dziesiętne wtedy i tylko wtedy, gdy w rozkładzie jego mianownika na czynniki pierwsze występują wyłącznie liczby **$2$** i **$5$**.
