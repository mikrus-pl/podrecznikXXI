---
title: 'Zaokrąglanie, szacowanie i porównywanie ofert w sklepie'
requirements: ["kl4-6.1.25", "kl4-6.1.35", "kl4-6.1.37", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - zaokrąglisz ułamki dziesiętne (także okresowe) do całości, części dziesiątych i części setnych,
  - oszacujesz wynik rachunków w pamięci, w tym ocenisz przed podejściem do kasy, czy wystarczy pieniędzy na zakupy,
  - porównasz oferty i promocje w sklepie za pomocą ceny jednostkowej (np. ceny za 1 kg lub 1 sztukę),
  - przeliczysz kwoty przy wymianie walut (np. euro na złote i złote na euro) z zaokrągleniem do groszy lub centów.
keywords: [zaokrąglanie ułamków dziesiętnych, szacowanie, zakupy, cena jednostkowa, promocje, wymiana walut]
---

## Zakupy z banknotem 50 zł i wycieczka za granicę

Hania i Antek stoją w supermarkecie przed półką z płatkami śniadaniowymi. Mają przy sobie banknot **$30\text{ zł}$** i listę czterech rzeczy do kupienia. Na półce z płatkami kuszą aż trzy różne pudełka: małe $400\text{ g}$, średnie $750\text{ g}$ oraz wielka „MEGA PAKA” $1{,}2\text{ kg}$ z żółtą naklejką „SUPER CENA!”.

A wieczorem Antek liczy jeszcze kieszonkowe na klasową wycieczkę do Berlina: ile euro dostanie w kantorze za zaoszczędzone **$215\text{ zł}$**?

Na tej lekcji nauczysz się czterech praktycznych umiejętności, które przydają się w sklepie, na wakacjach i w codziennych decyzjach: **zaokrąglania**, **szacowania**, obliczania **ceny jednostkowej** oraz **wymiany walut**!

## Część 1: Zaokrąglanie ułamków dziesiętnych

Gdy na kalkulatorze wyjdzie wynik $4{,}66666\ldots\text{ zł}$, w sklepie nie zapłacisz ułamka grosza – kwotę trzeba **zaokrąglić** do części setnych (do groszy), czyli do **$4{,}67\text{ zł}$**.

```scene
model: matematyka/lupa-tysiecznych
title: Najbliższy sąsiad na osi
caption: 'Wybierz, do czego zaokrąglasz, i przeciągnij punkt. Zielona strzałka wskazuje bliższego sąsiada; przerywana kreska to połowa odcinka – od niej w górę zaokrąglamy w górę.'
height: 470
params: { cale: 3, t: 470, do: 2, poziom: 2 }
controls:
  - { id: cale, label: Całości, type: slider, min: 0, max: 9, step: 1, value: 3 }
  - { id: t, label: 'Po przecinku (w tysięcznych)', type: slider, min: 0, max: 999, step: 1, value: 470 }
  - id: do
    label: Zaokrąglij
    type: choice
    value: 2
    options: [{ value: 1, label: do całości }, { value: 2, label: do dziesiątych }, { value: 3, label: do setnych }]
steps:
  - title: 3,47 – bliżej 3,4 czy 3,5?
    text: 'Liczba $3{,}47$ leży w odcinku od $3{,}4$ do $3{,}5$. Połowa to $3{,}45$, a $3{,}47$ już ją minęło – bliżej jest $3{,}5$.'
    state: { cale: 3, t: 470, do: 2, poziom: 2, jedn: '' }
  - title: 7,348 do całości
    text: 'Na górnej osi $7{,}348$ leży między $7$ a $8$, przed połową $7{,}5$. Bliżej jest $7$: $7{,}348 \approx 7$.'
    state: { cale: 7, t: 348, do: 1, poziom: 1, jedn: '' }
  - title: 7,348 do dziesiątych
    text: 'Lupa: odcinek od $7{,}3$ do $7{,}4$, połowa $7{,}35$. Nasza liczba jej nie dosięgła: $7{,}348 \approx 7{,}3$.'
    state: { cale: 7, t: 348, do: 2, poziom: 2, jedn: '' }
  - title: 7,348 do setnych
    text: 'Druga lupa: od $7{,}34$ do $7{,}35$, połowa $7{,}345$. Teraz $7{,}348$ jest za połową: $7{,}348 \approx 7{,}35$.'
    state: { cale: 7, t: 348, do: 3, poziom: 3, jedn: '' }
  - title: Efekt domina – 2,983
    text: 'Do dziesiątych: odcinek od $2{,}9$ do $3{,}0$. Liczba $2{,}983$ jest za połową, więc sąsiadem jest $3{,}0$ – dziewiątka „przeskoczyła” do jedności.'
    state: { cale: 2, t: 983, do: 2, poziom: 2, jedn: '' }
  - title: Cena do pełnych złotych
    text: 'Sok za $6{,}49\text{ zł}$ leży bliżej $6\text{ zł}$ niż $7\text{ zł}$. (Przy szacowaniu „z górą” celowo bierzemy $7\text{ zł}$ – wtedy pieniędzy na pewno wystarczy.)'
    state: { cale: 6, t: 490, do: 1, poziom: 1, jedn: zł }
  - title: Do dziesiątek groszy
    text: 'Ta sama cena zaokrąglona do części dziesiątych (dziesiątek groszy): $6{,}49\text{ zł} \approx 6{,}5\text{ zł}$.'
    state: { cale: 6, t: 490, do: 2, poziom: 2, jedn: zł }
  - title: Do groszy – 4,666… zł
    text: 'Odcinek od $4{,}66$ do $4{,}67$, połowa $4{,}665$. Kwota $4{,}666\ldots\text{ zł}$ jest za połową: płacisz $4{,}67\text{ zł}$.'
    state: { cale: 4, t: 666, do: 3, poziom: 3, jedn: zł }
parts:
  - id: punkt
    name: Liczba
    text: Liczba, którą zaokrąglamy. Przeciągnij ją po osi.
  - id: sasiad
    name: Najbliższy sąsiad
    text: 'Kreska rzędu, do którego zaokrąglamy, leżąca najbliżej liczby. To jest wynik zaokrąglenia.'
  - id: polowa
    name: Połowa odcinka
    text: 'Od połowy (cyfra $5$ na następnym miejscu) zaokrąglamy w górę, przed połową – w dół.'
  - id: os-dziesiatych
    name: Oś z dziesiątymi
    text: Tu zaokrąglamy do całości – sąsiadami są dwie liczby całkowite.
  - id: os-setnych
    name: Oś z setnymi
    text: Tu zaokrąglamy do części dziesiątych.
  - id: os-tysiecznych
    name: Oś z tysięcznymi
    text: Tu zaokrąglamy do części setnych (do groszy).
  - id: odczyt
    name: Zapis zaokrąglenia
    text: 'Po zaokrągleniu piszemy znak $\approx$ („w przybliżeniu równe”), a nie $=$.'
```

Jak działa zaokrąglanie? Wyobraź sobie oś liczbową! Zaokrąglając liczbę **$3{,}47$** do części dziesiątych, pytasz po prostu: *czy $3{,}47$ leży bliżej $3{,}4$, czy bliżej $3{,}5$?* Ponieważ $3{,}47$ przekroczyło połowę ($3{,}45$), leży bliżej **$3{,}5$**!

```steps
title: 'Przepis na zaokrąglanie ułamków dziesiętnych'
steps:
  - icon: 🎯
    text: '**Znajdź cyfrę rzędu**, do którego zaokrąglasz (jedności, dziesiąte lub setne), i podkreśl ją.'
  - icon: 👀
    text: '**Spójrz na jedną cyfrę tuż po prawej stronie** od podkreślonej (dalsze cyfry nie mają znaczenia!).'
  - icon: ⬇️
    text: 'Jeśli ta sąsiednia cyfra to **$0, 1, 2, 3$ lub $4$** – zaokrąglasz **w dół**: podkreślona cyfra zostaje bez zmian, a wszystko za nią odrzucasz. Np. $7{,}3\underline{4}2 \approx \mathbf{7{,}34}$.'
  - icon: ⬆️
    text: 'Jeśli ta sąsiednia cyfra to **$5, 6, 7, 8$ lub $9$** – zaokrąglasz **w górę**: do podkreślonej cyfry dodajesz **$1$**, a wszystko za nią odrzucasz. Np. $7{,}3\underline{4}8 \approx \mathbf{7{,}35}$.'
  - icon: 💥
    text: '**Efekt domina przy dziewiątce**: gdy zaokrąglasz **$2{,}\underline{9}8$** do części dziesiątych, $9 + 1 = 10$ przenosi się do jedności i dostajesz **$3{,}0$**! Zero po przecinku zostawiamy, żeby pokazać, że wynik podano z dokładnością do części dziesiątych.'
done: Rozumiem!
```

Sprawdź, jak ta sama liczba **$7{,}348$** oraz ułamek okresowy **$0,(6) = 0{,}6666\ldots$** wyglądają po zaokrągleniu do różnych rzędów:

| liczba | do jedności (całości) | do części dziesiątych | do części setnych |
|---|---|---|---|
| $7{,}348$ | $7$ *(po 7 jest 3)* | $7{,}3$ *(po 3 jest 4)* | $7{,}35$ *(po 4 jest 8)* |
| $2{,}983$ | $3$ *(po 2 jest 9)* | $3{,}0$ *(po 9 jest 8)* | $2{,}98$ *(po 8 jest 3)* |
| $0,(6) = 0{,}6666\ldots$ | $1$ *(po 0 jest 6)* | $0{,}7$ *(po 6 jest 6)* | $0{,}67$ *(po 6 jest 6)* |

```callout
kind: uwaga
title: Znak przybliżenia ≈ i pułapka podwójnego zaokrąglania!
text: 'Po zaokrągleniu **nie piszemy** znaku równości $=$, lecz falisty znak **$\approx$** (*„w przybliżeniu równe”*). I ważna przestroga: nie zaokrąglaj liczby dwa razy po kolei! Liczba **$7{,}348$** zaokrąglona bezpośrednio do dziesiątych to **$7{,}3$** (bo po trójce stoi czwórka). Gdyby ktoś najpierw zaokrąglił ją do $7{,}35$, a potem jeszcze raz do $7{,}4$, popełniłby błąd!'
```

## Część 2: Szacowanie rachunku przed podejściem do kasy

W sklepie nie musisz dodawać co do grosza w głowie, żeby wiedzieć, czy wystarczy pieniędzy. Wystarczy **szacowanie z górą** (zaokrąglenie każdej ceny w górę do pełnej złotówki)!

Hania ma **$30\text{ zł}$** i wrzuca do koszyka:
- sok za $6{,}49\text{ zł} < 7\text{ zł}$,
- chleb za $5{,}85\text{ zł} < 6\text{ zł}$,
- ser za $9{,}79\text{ zł} < 10\text{ zł}$,
- jabłka za $6{,}90\text{ zł} < 7\text{ zł}$.

Dodajemy zaokrąglenia w górę w dwie sekundy: **$7 + 6 + 10 + 7 = 30\text{ zł}$**. Skoro każdy produkt kosztował *mniej* niż jego górne oszacowanie, Hania ma **stuprocentową pewność**, że $30\text{ zł}$ wystarczy – i jeszcze dostanie resztę! (Dokładna suma to $29{,}03\text{ zł}$.)

Szacowanie pomaga też przy mnożeniu i dzieleniu:
- $4{,}92 \cdot 6{,}1 \approx 5 \cdot 6 = 30$
- $39{,}6 : 4{,}9 \approx 40 : 5 = 8$

## Część 3: Pojedynek ofert w sklepie – cena jednostkowa!

Wróćmy przed półkę z płatkami owsianymi. Które opakowanie naprawdę najbardziej się opłaca? Nie da się porównać samych cen na metce, bo pudełka mają różną masę! Trzeba policzyć **cenę jednostkową**, czyli **cenę za $1\text{ kg}$** (albo za $100\text{ g}$ lub za $1\text{ l}$).

| oferta | masa | cena na metce | jak liczymy cenę za $1\text{ kg}$? | cena za $1\text{ kg}$ |
|---|---|---|---|---|
| Paczka A | $400\text{ g} = 0{,}4\text{ kg}$ | $9{,}60\text{ zł}$ | $9{,}60 : 0{,}4 = 96 : 4$ | **$24{,}00\text{ zł/kg}$** |
| Paczka B | $750\text{ g} = 0{,}75\text{ kg}$ | $16{,}50\text{ zł}$ | $16{,}50 : 0{,}75 = 1650 : 75$ | **$22{,}00\text{ zł/kg}$** |
| Paczka C („MEGA PAKA”) | $1{,}2\text{ kg}$ | $30{,}00\text{ zł}$ | $30 : 1{,}2 = 300 : 12$ | **$25{,}00\text{ zł/kg}$** |

Spójrz na wynik! Wielka „MEGA PAKA” z głośnym napisem okazała się **najdroższa w przeliczeniu na kilogram** ($25\text{ zł/kg}$), a bezkonkurencyjnym zwycięzcą jest średnia **Paczka B** ($22\text{ zł/kg}$)!

```callout
kind: wskazowka
title: Mały druczek na sklepowej etykiecie i promocje typu „2+1 gratis”
text: 'W każdym sklepie w Polsce na etykiecie cenowej pod dużą ceną musi widnieć małym drukiem **cena za $1\text{ kg}$ lub $1\text{ l}$** – zawsze rzuć na nią okiem! A przy promocji „**2+1 gratis**” na baton za $4{,}80\text{ zł}$ płacisz $2 \cdot 4{,}80 = 9{,}60\text{ zł}$ za $3$ sztuki, więc realna cena jednego batona to $9{,}60 : 3 = \mathbf{3{,}20\text{ zł}}$ (oczywiście tylko wtedy, gdy naprawdę potrzebujesz trzech sztuk!).'
```

## Część 4: Wymiana walut na wycieczkę

Kiedy jedziesz za granicę lub kupujesz coś w zagranicznym sklepie, spotykasz inne waluty – na przykład **euro (EUR)**, **dolary amerykańskie (USD)** albo **korony czeskie (CZK)**. Przelicznik (czyli **kurs waluty**) mówi, ile złotych kosztuje jedna jednostka obcej waluty, na przykład:
- **$1\text{ EUR} = 4{,}30\text{ zł}$**,
- **$1\text{ CZK} = 0{,}17\text{ zł}$**.

Zasada przeliczania jest prosta jak drut:
- **Z obcej waluty na złote** – **MNOŻYMY** przez kurs.
- **Ze złotych na obcą walutę** – **DZIELIMY** przez kurs (a gdy wynik się nie kończy, zaokrąglamy do dwóch miejsc po przecinku, czyli do **eurocentów**!).

```derivation
title: 'Przykłady – Przeliczanie euro i złotych po kursie 1 EUR = 4,30 zł'
intro: 'Prześledź trzy typowe przeliczenia z wycieczki do Berlina: bilet do muzeum ($12\text{ EUR}$), kieszonkowe Antka ($215\text{ zł}$) oraz wymianę $100\text{ zł}$.'
steps:
  - label: 'Przykład 1 – Z euro na złote ($12\text{ EUR}$)'
    eq: '12 \cdot 4{,}30\text{ zł}'
    op: 'Mnożymy kwotę w euro przez kurs ($4{,}30\text{ zł}$)'
    why: 'Każde $1\text{ EUR}$ kosztuje $4{,}30\text{ zł}$, więc za $12\text{ EUR}$ płacimy $12$ razy więcej.'
  - eq: '51{,}60\text{ zł}'
  - label: 'Przykład 2 – Ze złotych na euro ($215\text{ zł}$)'
    eq: '215 : 4{,}30'
    op: 'Przesuwamy przecinek o jedno miejsce w prawo w obu liczbach'
    why: 'Mnożąc obie liczby przez $10$, pozbywamy się przecinka w dzielniku ($4{,}3 \to 43$).'
  - eq: '2150 : 43'
    op: 'Wykonujemy dzielenie'
    why: 'Ponieważ $5 \cdot 43 = 215$, iloraz wynosi dokładnie $50$.'
  - eq: '50\text{ EUR}'
  - label: 'Przykład 3 – Wymiana $100\text{ zł}$ z zaokrągleniem do eurocentów'
    eq: '100 : 4{,}30'
    op: 'Przesuwamy przecinek o jedno miejsce w prawo'
    why: 'Zamieniamy dzielnik $4{,}3$ na liczbę naturalną $43$.'
  - eq: '1000 : 43'
    op: 'Dzielimy pisemnie do trzeciej cyfry po przecinku'
    why: 'Aby zaokrąglić wynik do setnych (eurocentów), potrzebujemy zobaczyć trzecią cyfrę po przecinku.'
  - eq: '23{,}2558\ldots\text{ EUR}'
    op: 'Zaokrąglamy w górę do części setnych'
    why: 'Na trzecim miejscu po przecinku stoi cyfra $5$, więc podnosimy cyfrę setnych z $5$ na $6$.'
  - eq: '\approx 23{,}26\text{ EUR}'
result: 'Bilet kosztuje **$51{,}60\text{ zł}$**, za $215\text{ zł}$ Antek dostanie **$50\text{ EUR}$**, a za $100\text{ zł}$ około **$23{,}26\text{ EUR}$**.'
```

```callout
kind: zapamietaj
title: Szybki test zdrowego rozsądku przy walutach
text: 'Skoro $1\text{ EUR}$ jest wart ponad $4\text{ zł}$, to ta sama kwota zapisana w **złotych** ma zawsze **większą liczbę** niż w **euro** ($50\text{ EUR} = 215\text{ zł}$). Jeśli więc po przeliczeniu wyszło Ci odwrotnie, natychmiast wiesz, że pomylono mnożenie z dzieleniem!'
```

## Twoja kolej

```match
title: 'Zaokrąglij każdą liczbę do części dziesiątych i połącz w pary'
pairs:
  - { left: '$4{,}348$', right: '$4{,}3$' }
  - { left: '$4{,}352$', right: '$4{,}4$' }
  - { left: '$4{,}96$', right: '$5{,}0$' }
  - { left: '$0,(6)$', right: '$0{,}7$' }
  - { left: '$4{,}049$', right: '$4{,}0$' }
```

```reveal
title: 'Zadanie 1 – zaokrąglanie do różnych rzędów'
prompt: 'Zaokrąglij liczbę $12{,}496$ oraz liczbę $0{,}8(3)$: a) do całości, b) do części dziesiątych, c) do części setnych.'
hint: 'Najpierw rozpisz $0{,}8(3) = 0{,}8333\ldots$ Przy zaokrąglaniu $12{,}496$ do setnych uważaj na efekt domina przy dziewiątce!'
steps:
  - label: 'Liczba $12{,}496$ – a) do całości'
    text: 'Po cyfrze jedności ($2$) stoi $4 < 5$, więc zaokrąglamy w dół:'
    eq: '1\underline{2}{,}496 \approx 12'
    op: 'Zaokrąglamy tę samą liczbę $12{,}496$ do części dziesiątych'
    why: 'Zawsze wracamy do wyjściowej liczby – nie zaokrąglamy dwa razy po kolei.'
  - label: 'Liczba $12{,}496$ – b) do części dziesiątych'
    text: 'Po cyfrze dziesiątych ($4$) stoi $9 \ge 5$, więc zaokrąglamy w górę:'
    eq: '12{,}\underline{4}96 \approx 12{,}5'
    op: 'Zaokrąglamy $12{,}496$ do części setnych'
    why: 'Po dziewiątce stoi $6 \ge 5$, więc $9 + 1 = 10$ przenosi się na rząd dziesiątych!'
  - label: 'Liczba $12{,}496$ – c) do części setnych'
    eq: '12{,}4\underline{9}6 \approx 12{,}50'
    note: 'Zostawiamy końcowe zero w $12{,}50$, żeby pokazać dokładność do części setnych.'
  - label: 'Liczba $0{,}8(3)$ – rozpisanie okresu'
    eq: '0{,}8(3) = 0{,}8333\ldots'
    op: 'Zaokrąglamy kolejno do całości, dziesiątych i setnych'
    why: 'Po $0$ stoi $8$ (w górę), a po $8$ oraz po $3$ stoją trójki (w dół).'
  - label: 'Wyniki zaokrągleń dla $0{,}8(3)$'
    eq: '0{,}8333\ldots \approx 1 \qquad 0{,}8333\ldots \approx 0{,}8 \qquad 0{,}8333\ldots \approx 0{,}83'
result: 'Dla $12{,}496$: a) **$12$**, b) **$12{,}5$**, c) **$12{,}50$**. Dla $0{,}8(3)$: a) **$1$**, b) **$0{,}8$**, c) **$0{,}83$**.'
```

```reveal
title: 'Zadanie 2 – który sok pomarańczowy wybrać?'
prompt: 'W sklepie stoją dwa kartony tego samego soku: mały o pojemności $0{,}75\text{ l}$ za $5{,}40\text{ zł}$ oraz duży o pojemności $1{,}5\text{ l}$ za $10{,}20\text{ zł}$. Oblicz cenę za $1\text{ l}$ każdego soku i sprawdź, o ile złotych na litrze tańsza jest lepsza oferta.'
hint: 'Podziel cenę każdego kartonu przez jego pojemność w litrach (albo zauważ, że $1{,}5\text{ l}$ to dokładnie dwa razy więcej niż $0{,}75\text{ l}$!).'
steps:
  - label: 'Krok 1 – Cena $1\text{ l}$ soku z małego kartonu'
    eq: '5{,}40 : 0{,}75'
    op: 'Przesuwamy przecinek o dwa miejsca w prawo w obu liczbach'
    why: 'Mnożąc obie liczby przez $100$, pozbywamy się przecinka w dzielniku $0{,}75$.'
  - eq: '540 : 75 = 7{,}20\text{ zł/l}'
  - label: 'Krok 2 – Cena $1\text{ l}$ soku z dużego kartonu'
    eq: '10{,}20 : 1{,}5'
    op: 'Przesuwamy przecinek o jedno miejsce w prawo w obu liczbach'
    why: 'Zamieniamy dzielnik $1{,}5$ na liczbę naturalną $15$.'
  - eq: '102 : 15 = 6{,}80\text{ zł/l}'
    op: 'Odejmujemy niższą cenę za litr od wyższej'
    why: 'Różnica powie nam, ile oszczędzamy na każdym litrze soku.'
  - label: 'Krok 3 – Różnica cen za $1\text{ l}$'
    eq: '7{,}20\text{ zł} - 6{,}80\text{ zł} = 0{,}40\text{ zł}'
    note: 'Sprytny skrót: dwa małe kartony mają razem $1{,}5\text{ l}$ i kosztują $2 \cdot 5{,}40 = 10{,}80\text{ zł}$, czyli o $0{,}60\text{ zł}$ drożej niż jeden duży karton ($10{,}20\text{ zł}$).'
result: 'Mały karton kosztuje **$7{,}20\text{ zł/l}$**, a duży **$6{,}80\text{ zł/l}$**. Duży karton jest tańszy o **$0{,}40\text{ zł}$** na każdym litrze!'
```

```reveal
title: 'Zadanie 3 – pamiątki z wycieczki do Pragi'
prompt: 'W kantorze $1\text{ CZK}$ (korona czeska) kosztuje $0{,}17\text{ zł}$. Hania kupiła w Pradze magnes za $85\text{ CZK}$ oraz tradycyjnego trdelníka za $115\text{ CZK}$. Ile złotych łącznie wydała na oba zakupy?'
hint: 'Najpierw dodaj ceny w koronach czeskich, a potem pomnóż sumę przez kurs $0{,}17\text{ zł}$!'
steps:
  - label: 'Krok 1 – Łączny wydatek w koronach czeskich'
    eq: '85\text{ CZK} + 115\text{ CZK} = 200\text{ CZK}'
    op: 'Przeliczamy korony na złote, mnożąc przez kurs ($0{,}17\text{ zł}$)'
    why: 'Z obcej waluty na złote zawsze mnożymy przez kurs.'
  - label: 'Krok 2 – Przeliczenie na złote'
    eq: '200 \cdot 0{,}17\text{ zł}'
    op: 'Korzystamy z tego, że $200 = 2 \cdot 100$, a $100 \cdot 0{,}17 = 17$'
    why: 'Przesunięcie przecinka o dwa miejsca w prawo zamienia $0{,}17$ na wygodną liczbę $17$.'
  - eq: '2 \cdot 17\text{ zł} = 34\text{ zł}'
result: 'Hania wydała łącznie **$34\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: 'Zaokrąglanie, szacowanie i zakupy – pięć pytań'
questions:
  - question: 'Ile wynosi zaokrąglenie liczby $6{,}847$ do **części dziesiątych**?'
    options:
      - text: '$6{,}8$'
        correct: true
      - text: '$6{,}9$'
        feedback: 'Nie zaokrąglaj dwa razy po kolei! Patrzymy bezpośrednio na cyfrę po ósemce – stoi tam $4$, więc zaokrąglamy w dół!'
      - text: '$6{,}85$'
        feedback: '$6{,}85$ to zaokrąglenie do części setnych, a pytanie jest o części dziesiąte.'
      - text: '$7$'
    explanation: 'W liczbie $6{,}\underline{8}47$ pierwszą cyfrą za rzędem dziesiątych jest $4 < 5$, więc zaokrąglamy w dół do $6{,}8$.'
  - question: 'Ile wynosi zaokrąglenie liczby $5{,}97$ do części dziesiątych?'
    options:
      - text: '$6{,}0$'
        correct: true
      - text: '$5{,}9$'
        feedback: 'Po dziewiątce stoi $7 \ge 5$, więc zaokrąglamy w górę!'
      - text: '$5{,}10$'
        feedback: 'Gdy $9$ dziesiątych rośnie o $1$, tworzy się pełna jedność: $5 + 1 = 6$, czyli $6{,}0$.'
      - text: '$5{,}0$'
    explanation: 'Ponieważ $5{,}97$ leży bardzo blisko $6{,}0$ (po dziewiątce stoi $7$), zaokrąglenie do dziesiątych to $6{,}0$.'
  - question: 'Który produkt jest **najtańszy w przeliczeniu na $1\text{ kg}$**?'
    options:
      - text: 'Słoik miodu $500\text{ g}$ za $18\text{ zł}$'
        correct: true
      - text: 'Słoik miodu $250\text{ g}$ za $10\text{ zł}$'
        feedback: 'Cena za $1\text{ kg}$: $10 : 0{,}25 = 40\text{ zł/kg}$ – drożej niż $36\text{ zł/kg}$!'
      - text: 'Słoik miodu $400\text{ g}$ za $15{,}20\text{ zł}$'
        feedback: 'Cena za $1\text{ kg}$: $15{,}20 : 0{,}4 = 38\text{ zł/kg}$ – drożej niż $36\text{ zł/kg}$!'
      - text: 'Słoik miodu $1\text{ kg}$ za $37{,}50\text{ zł}$'
        feedback: '$37{,}50\text{ zł/kg}$ to wciąż drożej niż $36\text{ zł/kg}$!'
    explanation: |
      Liczymy cenę za $1\text{ kg}$ dla słoika $500\text{ g} = 0{,}5\text{ kg}$:

      $$
      18 : 0{,}5 = 36\text{ zł/kg}
      $$

      Dla porównania pozostałe oferty to kolejno $40\text{ zł/kg}$, $38\text{ zł/kg}$ oraz $37{,}50\text{ zł/kg}$, więc $36\text{ zł/kg}$ wygrywa!
  - question: 'Kurs euro wynosi $1\text{ EUR} = 4{,}30\text{ zł}$. Ile złotych kosztuje gra planszowa w cenie $20\text{ EUR}$?'
    options:
      - text: '$86\text{ zł}$'
        correct: true
      - text: '$4{,}65\text{ zł}$'
        feedback: 'Podzielono zamiast pomnożyć! Euro jest droższe niż złotówka, więc $20\text{ EUR}$ to dużo więcej niż $20\text{ zł}$.'
      - text: '$8{,}60\text{ zł}$'
        feedback: 'Zginęło jedno zero: $20 \cdot 4{,}30 = 2 \cdot 43 = 86\text{ zł}$.'
      - text: '$24{,}30\text{ zł}$'
    explanation: 'Przeliczając euro na złote, mnożymy przez kurs: $20 \cdot 4{,}30 = 86\text{ zł}$.'
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$3{,}95 \cdot 4{,}08$ jest w przybliżeniu równe $16$.'
        correct: true
      - text: '$0,(3) \approx 0{,}33$ (w zaokrągleniu do części setnych).'
        correct: true
      - text: 'W promocji „2+1 gratis” za trzy zeszyty po $3{,}60\text{ zł}$ płacimy średnio $2{,}40\text{ zł}$ za sztukę.'
        correct: true
      - text: 'Większe opakowanie w sklepie jest zawsze tańsze w przeliczeniu na kilogram.'
        feedback: 'Nie zawsze! Czasem duże „mega paki” mają wyższą cenę jednostkową – zawsze warto sprawdzić cenę za $1\text{ kg}$.'
      - text: 'Za $43\text{ zł}$ przy kursie $1\text{ EUR} = 4{,}30\text{ zł}$ kupimy $100\text{ EUR}$.'
        feedback: '$43 : 4{,}30 = 430 : 43 = 10\text{ EUR}$, a nie $100\text{ EUR}$!'
```

## Podsumowanie

- Przy **zaokrąglaniu** ułamka dziesiętnego patrzymy wyłącznie na pierwszą cyfrę za wybranym rzędem: $0$–$4$ oznacza zaokrąglenie w dół, a $5$–$9$ w górę (zapisujemy wynik ze znakiem $\approx$).
- **Szacowanie z górą** pozwala w kilka sekund sprawdzić w sklepie, czy wystarczy pieniędzy na zakupy, zanim jeszcze podejdziesz do kasy.
- Aby uczciwie porównać różne opakowania lub promocje, obliczamy **cenę jednostkową** (dzieląc cenę przez masę w kilogramach, objętość w litrach lub liczbę sztuk).
- Przy **wymianie walut** mnożymy przez kurs, gdy przeliczamy obcą walutę na złote, a dzielimy przez kurs, gdy przeliczamy złote na obcą walutę.
