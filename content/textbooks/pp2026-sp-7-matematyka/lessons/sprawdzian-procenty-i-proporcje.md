---
title: "Sprawdzian: procenty, finanse i proporcje"
requirements: ["kl7-8.1.1", "kl7-8.1.2", "kl7-8.1.10"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz opanowanie wszystkich trzech filarów procentów oraz zmian cen z mnożnikami,'
  - 'zweryfikujesz umiejętność obliczania lokat z podatkiem Belki, kosztów kredytu i podatku VAT,'
  - 'rozwiążesz zadania z proporcjonalności prostej i podziału proporcjonalnego,'
  - 'ocenisz swój wynik w skali punktowej i sprawdzisz, co warto jeszcze doczytać.'
keywords: [sprawdzian, procenty, podwyżki, obniżki, lokata, VAT, kredyt, proporcjonalność prosta, podział proporcjonalny]
---

## Zasady sprawdzianu

Przygotuj czystą kartkę, długopis i prosty kalkulator (do zadań finansowych). Czas na rozwiązanie całego sprawdzianu to **45 minut**.

- **Część I (zadania 1–9):** test wyboru – $9$ pytań po $1$ punkcie (maksymalnie **$9$ pkt**).
- **Część II (zadania 10–13):** zadania otwarte i obliczeniowe – $4$ zadania po $3$ punkty (maksymalnie **$12$ pkt**). Rozwiąż je samodzielnie na kartce, a dopiero potem odsłoń pełne rozwiązanie i przyznaj sobie punkty według klucza!
- **Część III (zadanie 14):** szybkie dopasowanie zależności – maksymalnie **$3$ pkt** (po $1$ punkcie za bezbłędną parę – za komplet $4$ par przyznajesz pełne $3$ pkt, za $3$ poprawne pary $2$ pkt, za $2$ pary $1$ pkt).

Łącznie do zdobycia są **$24$ punkty**. Powodzenia!

## Część I – Zadania zamknięte (9 pkt)

```quiz
title: 'Część I: Test z całego rozdziału (9 pytań po 1 pkt)'
questions:
  - question: 'Zadanie 1. Jakim procentem liczby $50$ jest liczba $17$?'
    options:
      - text: '$34\%$'
        correct: true
      - text: '$17\%$'
        feedback: '$17$ to $17\%$ ze $100$. Ponieważ bazą jest $50$, rozszerzamy ułamek: $\frac{17}{50} = \frac{34}{100} = 34\%$.'
      - text: '$8{,}5\%$'
        feedback: 'Tu policzono $17\%$ z $50$, a pytanie brzmi: jakim procentem liczby $50$ jest $17$?'
      - text: '$66\%$'
        feedback: '$66\%$ to dopełnienie do $100\%$ (czyli $\frac{33}{50}$). Dla $17$ mamy $\frac{17}{50} = 34\%$.'
  - question: 'Zadanie 2. Ile wynosi $12\%$ liczby $250$?'
    options:
      - text: '$30$'
        correct: true
      - text: '$25$'
        feedback: '$25$ to $10\%$ z $250$. Brakuje jeszcze $2\%$ z $250$, czyli $5$. Razem $25 + 5 = 30$.'
      - text: '$36$'
        feedback: 'Policz uważnie: $0{,}12 \cdot 250 = 30$ (albo sztuczką: $250\%$ z $12$ to $2{,}5 \cdot 12 = 30$).'
      - text: '$20$'
        feedback: 'Sprawdź: $10\%$ z $250$ to już $25$, więc $12\%$ musi być większe od $25$.'
  - question: 'Zadanie 3. Wiadomo, że $24\%$ pewnej liczby wynosi $60$. Ile wynosi cała ta liczba?'
    options:
      - text: '$250$'
        correct: true
      - text: '$14{,}4$'
        feedback: '$14{,}4$ to $24\%$ z $60$. Tutaj szukamy całości ($100\%$): $60 : 0{,}24 = 250$.'
      - text: '$240$'
        feedback: 'Sprawdź: $24\%$ z $240$ to $57{,}6$. Znajdź $1\%$: $60 : 24 = 2{,}5$, więc $100\% = 250$.'
      - text: '$300$'
        feedback: '$24\%$ z $300$ to $72$ (za dużo). Podziel $60 : 0{,}24 = 250$.'
  - question: 'Zadanie 4. Kurtka zimowa po obniżce o $30\%$ kosztuje $210\ \text{zł}$. Ile kosztowała przed obniżką?'
    options:
      - text: '$300\ \text{zł}$'
        correct: true
      - text: '$273\ \text{zł}$'
        feedback: 'To wynik błędnego dodania $30\%$ do nowej ceny ($210 \cdot 1{,}3$). Nowa cena to $70\%$ starej ceny, więc dzielimy: $210 : 0{,}7 = 300\ \text{zł}$.'
      - text: '$240\ \text{zł}$'
        feedback: 'Obniżka dotyczyła procentów, a nie $30\ \text{zł}$. Skoro $70\%$ ceny to $210\ \text{zł}$, to $10\%$ to $30\ \text{zł}$, a $100\%$ to $300\ \text{zł}$.'
      - text: '$280\ \text{zł}$'
        feedback: 'Sprawdź w przód: $280 \cdot 0{,}7 = 196\ \text{zł} \neq 210\ \text{zł}$. Poprawnie: $210 : 0{,}7 = 300\ \text{zł}$.'
  - question: 'Zadanie 5. Cena akcji najpierw spadła o $20\%$, a następnego dnia wzrosła o $20\%$. Jak nowa cena ma się do ceny początkowej?'
    options:
      - text: 'Jest niższa o $4\%$.'
        correct: true
      - text: 'Jest dokładnie taka sama jak na początku.'
        feedback: 'Mnożnik łączny to $0{,}8 \cdot 1{,}2 = 0{,}96$, czyli zostaje $96\%$ ceny początkowej.'
      - text: 'Jest wyższa o $4\%$.'
        feedback: 'Wzrost o $20\%$ był liczony od mniejszej kwoty ($80\%$), więc nie odrobił całej straty: $0{,}8 \cdot 1{,}2 = 0{,}96$.'
      - text: 'Jest niższa o $2\%$.'
        feedback: 'Pomnóż dokładnie mnożniki: $0{,}8 \cdot 1{,}2 = 0{,}96$, zatem spadek wynosi $100\% - 96\% = 4\%$.'
  - question: 'Zadanie 6. Inflacja wzrosła z $4\%$ do $5\%$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Inflacja wzrosła o $1$ punkt procentowy, czyli o $25\%$.'
        correct: true
      - text: 'Inflacja wzrosła o $1\%$, czyli o $25$ punktów procentowych.'
        feedback: 'Odwrotnie! Różnica $5 - 4 = 1$ to punkt procentowy, a $\frac{1}{4} \cdot 100\% = 25\%$ to wzrost w procentach.'
      - text: 'Inflacja wzrosła o $1$ punkt procentowy, czyli o $20\%$.'
        feedback: 'Bazą jest stara wartość ($4\%$), nie nowa ($5\%$). Stąd $\frac{1}{4} = 25\%$.'
      - text: 'Inflacja wzrosła o $1$ punkt procentowy, czyli o $10\%$.'
        feedback: 'Oblicz stosunek różnicy do wartości początkowej: $\frac{1}{4} = 0{,}25 = 25\%$.'
  - question: 'Zadanie 7. Na roczną lokatę z oprocentowaniem $4\%$ w skali roku wpłacono $5000\ \text{zł}$. Ile wyniosą odsetki NETTO (po potrąceniu $19\%$ podatku Belki)?'
    options:
      - text: '$162\ \text{zł}$'
        correct: true
      - text: '$200\ \text{zł}$'
        feedback: '$200\ \text{zł}$ to odsetki brutto. Po potrąceniu $19\%$ podatku Belki zostaje $200 \cdot 0{,}81 = 162\ \text{zł}$.'
      - text: '$38\ \text{zł}$'
        feedback: '$38\ \text{zł}$ to sam podatek Belki ($19\%$ z $200\ \text{zł}$). Zysk netto wynosi $200 - 38 = 162\ \text{zł}$.'
      - text: '$181\ \text{zł}$'
        feedback: 'Podatek $19\%$ liczymy z $200\ \text{zł}$ ($38\ \text{zł}$), a nie ze $100\ \text{zł}$. Zostaje $200 - 38 = 162\ \text{zł}$.'
  - question: 'Zadanie 8. Słuchawki kosztują $615\ \text{zł}$ brutto (stawka VAT wynosi $23\%$). Ile wynosi ich cena netto?'
    options:
      - text: '$500\ \text{zł}$'
        correct: true
      - text: '$473{,}55\ \text{zł}$'
        feedback: 'Nie wolno odejmować $23\%$ od ceny brutto! Cena brutto stanowi $123\%$ ceny netto, więc liczymy $615 : 1{,}23 = 500\ \text{zł}$.'
      - text: '$592\ \text{zł}$'
        feedback: 'VAT to $23\%$ ceny netto, a nie $23\ \text{zł}$. Podziel $615 : 1{,}23 = 500\ \text{zł}$.'
      - text: '$520\ \text{zł}$'
        feedback: 'Sprawdź w przód: $520 \cdot 1{,}23 = 639{,}60\ \text{zł} \neq 615\ \text{zł}$. Poprawnie: $615 : 1{,}23 = 500\ \text{zł}$.'
  - question: 'Zadanie 9. Który zestaw par liczb $(x, y)$ opisuje wielkości wprost proporcjonalne?'
    options:
      - text: '$(2, 5),\ (4, 10),\ (6, 15)$'
        correct: true
      - text: '$(2, 6),\ (4, 10),\ (6, 14)$'
        feedback: 'Sprawdź ilorazy $\frac{y}{x}$: $\frac{6}{2} = 3$, ale $\frac{10}{4} = 2{,}5$. Tutaj jest opłata stała ($y = 2x + 2$).'
      - text: '$(1, 1),\ (2, 4),\ (3, 9)$'
        feedback: 'Ilorazy $\frac{y}{x}$ wynoszą $1$, $2$ i $3$ – nie są stałe (to jest wzór $y = x^2$).'
      - text: '$(2, 12),\ (4, 6),\ (6, 4)$'
        feedback: 'Tutaj gdy $x$ rośnie, $y$ maleje – stały jest iloczyn $x \cdot y = 24$, a nie iloraz $\frac{y}{x}$.'
```

## Część II – Zadania otwarte i obliczeniowe (12 pkt)

Rozwiąż każde zadanie na kartce, zapisując wszystkie obliczenia i odpowiedź. Dopiero potem kliknij i sprawdź klucz punktacji.

```reveal
title: 'Zadanie 10 (3 pkt) – Podwójna wyprzedaż plecaka'
prompt: 'Plecak turystyczny kosztował $250\ \text{zł}$. Najpierw obniżono jego cenę o $20\%$, a tydzień później nową cenę obniżono jeszcze o $15\%$. Oblicz ostateczną cenę plecaka oraz wyznacz, o ile procent łącznie staniał względem ceny początkowej.'
hint: 'Policz najpierw cenę po pierwszej obniżce ($\cdot 0{,}8$), potem po drugiej ($\cdot 0{,}85$). Na koniec sprawdź łączny mnożnik $0{,}8 \cdot 0{,}85$.'
steps:
  - label: 'Krok 1 – Cena po pierwszej obniżce o 20% ($1\ \text{pkt}$)'
    text: 'Po obniżce o $20\%$ zostaje $80\%$ ceny, więc mnożymy przez $0{,}8$:'
    eq: '250\ \text{zł} \cdot 0{,}8 = 200\ \text{zł}'
    op: 'Obliczamy cenę po drugiej obniżce o $15\%$ ($1\ \text{pkt}$)'
    why: 'Drugą obniżkę liczymy już od nowej ceny $200\ \text{zł}$ – po obniżce o $15\%$ zostaje $85\%$ tej kwoty (mnożnik $0{,}85$).'
  - label: 'Krok 2 – Cena po drugiej obniżce o 15% ($1\ \text{pkt}$)'
    eq: '200\ \text{zł} \cdot 0{,}85 = 170\ \text{zł}'
    op: 'Wyznaczamy łączny mnożnik obu obniżek ($1\ \text{pkt}$)'
    why: 'Iloczyn mnożników pokazuje, jaki procent ceny początkowej stanowi cena końcowa (można też policzyć spadek $80\ \text{zł}$ względem $250\ \text{zł}$).'
  - label: 'Krok 3 – Łączna obniżka procentowa ($1\ \text{pkt}$)'
    eq: '0{,}8 \cdot 0{,}85 = 0{,}68'
    op: 'Odejmujemy $68\%$ od $100\%$'
    why: 'Skoro zostało $68\%$ ceny początkowej, to łączny spadek wynosi $100\% - 68\%$ (sprawdzenie: $\frac{80}{250} \cdot 100\% = 32\%$).'
  - eq: '100\% - 68\% = 32\%'
result: 'Ostateczna cena plecaka wynosi **$170\ \text{zł}$**, czyli plecak staniał łącznie o **$32\%$**.'
```

```reveal
title: 'Zadanie 11 (3 pkt) – Porównanie dwóch ofert na raty'
prompt: 'Pan Tomasz kupuje pralkę o cenie $2000\ \text{zł}$. Sklep A proponuje $10$ równych rat po $218\ \text{zł}$ bez dodatkowych opłat. Sklep B pobiera jednorazową prowizję $120\ \text{zł}$ i rozkłada spłatę na $10$ rat po $205\ \text{zł}$. Oblicz całkowity koszt kredytu w obu sklepach i wskaż korzystniejszą ofertę.'
hint: 'W obu sklepach policz łączną kwotę wszystkich wpłat i odejmij cenę pralki ($2000\ \text{zł}$).'
steps:
  - label: 'Krok 1 – Łączna kwota i koszt kredytu w Sklepie A ($1\ \text{pkt}$)'
    eq: '10 \cdot 218\ \text{zł} = 2180\ \text{zł}'
    op: 'Odejmujemy gotówkową cenę pralki ($2000\ \text{zł}$)'
    why: 'Całkowity koszt kredytu to kwota, którą dopłacamy ponad zwykłą cenę pralki.'
  - eq: '2180\ \text{zł} - 2000\ \text{zł} = 180\ \text{zł}'
    op: 'Obliczamy łączną kwotę wszystkich wpłat w Sklepie B ($1\ \text{pkt}$)'
    why: 'W Sklepie B doliczamy jednorazową prowizję $120\ \text{zł}$ do dziesięciu rat po $205\ \text{zł}$ ($10 \cdot 205 = 2050\ \text{zł}$).'
  - label: 'Krok 2 – Łączna kwota i koszt kredytu w Sklepie B ($1\ \text{pkt}$)'
    eq: '120\ \text{zł} + 10 \cdot 205\ \text{zł} = 2170\ \text{zł}'
    op: 'Odejmujemy cenę pralki ($2000\ \text{zł}$)'
    why: 'Wyznaczamy koszt kredytu w Sklepie B, aby bezpośrednio porównać obie oferty.'
  - eq: '2170\ \text{zł} - 2000\ \text{zł} = 170\ \text{zł}'
    op: 'Porównujemy koszty kredytu w obu sklepach ($1\ \text{pkt}$)'
    why: 'Korzystniejsza jest ta oferta, w której dopłacamy mniej ponad cenę pralki.'
  - label: 'Krok 3 – Porównanie ofert ($1\ \text{pkt}$)'
    eq: '180\ \text{zł} - 170\ \text{zł} = 10\ \text{zł}'
result: 'Koszt kredytu w Sklepie A to **$180\ \text{zł}$**, a w Sklepie B **$170\ \text{zł}$**. Korzystniejsza jest oferta **Sklepu B** – jest tańsza o **$10\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 12 (3 pkt) – Podział mieszanki na ścieżkę rowerową'
prompt: 'Na budowę fragmentu ścieżki przygotowano $720\ \text{kg}$ suchej mieszanki piasku, żwiru i cementu w stosunku $3 : 4 : 2$. Ile kilogramów każdego składnika użyto?'
hint: 'Zastosuj metodę jednej porcji $x$: ułóż równanie $3x + 4x + 2x = 720$.'
steps:
  - label: 'Krok 1 – Ułożenie równania dla jednej porcji x ($1\ \text{pkt}$)'
    text: 'Oznaczmy jedną porcję mieszanki przez $x$. Składniki zajmują odpowiednio $3$, $4$ i $2$ porcje:'
    eq: '3x + 4x + 2x = 720'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Wszystkie składniki dają razem $3 + 4 + 2 = 9$ równych porcji.'
  - eq: '9x = 720'
    op: 'Dzielimy obie strony przez $9$ ($1\ \text{pkt}$)'
    why: 'Wyznaczamy masę jednej porcji $x$.'
  - label: 'Krok 2 – Masa jednej porcji ($1\ \text{pkt}$)'
    eq: 'x = 720 : 9 = 80\ \text{kg}'
    op: 'Obliczamy masę każdego ze składników ($1\ \text{pkt}$)'
    why: 'Mnożymy masę jednej porcji ($80\ \text{kg}$) przez liczby ze stosunku $3 : 4 : 2$.'
  - label: 'Krok 3 – Masa piasku, żwiru i cementu ($1\ \text{pkt}$)'
    eq: '\text{piasek: } 3 \cdot 80\ \text{kg} = 240\ \text{kg}'
    op: 'Obliczamy masę żwiru ($4$ porcje) i cementu ($2$ porcje)'
    why: 'Na koniec warto zsumować wszystkie trzy masy, żeby sprawdzić, czy dają $720\ \text{kg}$.'
  - eq: '\text{żwir: } 4 \cdot 80\ \text{kg} = 320\ \text{kg}, \quad \text{cement: } 2 \cdot 80\ \text{kg} = 160\ \text{kg}'
    note: 'Sprawdzenie: $240 + 320 + 160 = 720\ \text{kg}$.'
result: 'Użyto **$240\ \text{kg}$ piasku**, **$320\ \text{kg}$ żwiru** oraz **$160\ \text{kg}$ cementu**.'
```

```reveal
title: 'Zadanie 13 (3 pkt) – Roczna lokata pani Anny'
prompt: 'Pani Anna wpłaciła $8000\ \text{zł}$ na roczną lokatę z oprocentowaniem $5\%$ w skali roku. Oblicz odsetki brutto, podatek Belki ($19\%$), odsetki netto oraz łączną kwotę, jaką bank wypłaci po roku.'
hint: 'Najpierw policz $5\%$ z $8000\ \text{zł}$, potem $19\%$ od samych odsetek brutto, a na koniec dodaj odsetki netto do kapitału.'
steps:
  - label: 'Krok 1 – Odsetki brutto ($1\ \text{pkt}$)'
    text: 'Liczymy $5\%$ z wpłaconego kapitału $8000\ \text{zł}$:'
    eq: '0{,}05 \cdot 8000\ \text{zł} = 400\ \text{zł}'
    op: 'Obliczamy $19\%$ podatku Belki od odsetek brutto ($1\ \text{pkt}$)'
    why: 'Podatek Belki jest pobierany wyłącznie od wypracowanego zysku ($400\ \text{zł}$), a nie od całej kwoty lokaty.'
  - label: 'Krok 2 – Podatek Belki i odsetki netto ($1\ \text{pkt}$)'
    eq: '0{,}19 \cdot 400\ \text{zł} = 76\ \text{zł}'
    op: 'Odejmujemy podatek Belki od odsetek brutto'
    why: 'Otrzymujemy odsetki netto, czyli czysty zysk, który trafia na konto pani Anny.'
  - eq: '400\ \text{zł} - 76\ \text{zł} = 324\ \text{zł}'
    op: 'Dodajemy odsetki netto do kapitału początkowego ($1\ \text{pkt}$)'
    why: 'Po roku bank oddaje cały wpłacony kapitał powiększony o odsetki netto.'
  - label: 'Krok 3 – Łączna kwota do wypłaty po roku ($1\ \text{pkt}$)'
    eq: '8000\ \text{zł} + 324\ \text{zł} = 8324\ \text{zł}'
result: 'Odsetki brutto: **$400\ \text{zł}$**, podatek Belki: **$76\ \text{zł}$**, odsetki netto: **$324\ \text{zł}$**, łączna kwota po roku: **$8324\ \text{zł}$**.'
```

## Część III – Szybkie dopasowanie (3 pkt)

```match
title: 'Zadanie 14 (3 pkt): Połącz codzienną sytuację z właściwą metodą obliczenia'
pairs:
  - { left: 'Szukanie ceny sprzed podwyżki o $25\%$', right: 'Podzielić nową cenę przez $1{,}25$' }
  - { left: 'Sprawdzenie, czy tabela pokazuje proporcjonalność prostą', right: 'Obliczyć iloraz $\frac{y}{x}$ w każdej kolumnie' }
  - { left: 'Obliczenie zysku na rękę z odsetek brutto na lokacie', right: 'Pomnożyć odsetki brutto przez $0{,}81$' }
  - { left: 'Spadek bezrobocia z $10\%$ do $7\%$', right: 'Spadek o $3$ punkty procentowe, czyli o $30\%$' }
```

## Tabela samooceny

Zlicz wszystkie zdobyte punkty (maksymalnie $24$ pkt) i sprawdź swój wynik:

| liczba punktów | poziom opanowania rozdziału | rekomendacja |
|---|---|---|
| **$22$–$24$ pkt** ($92\%$–$100\%$) | **Celujący** – pełna biegłość! | Rozumiesz wszystkie mechanizmy finansowe i proporcje. Możesz śmiało ruszać do Rozdziału 2! |
| **$18$–$21$ pkt** ($75\%$–$88\%$) | **Bardzo dobry / dobry** | Solidne fundamenty. Przejrzyj tylko te 1–2 zadania, w których pojawiła się pomyłka. |
| **$13$–$17$ pkt** ($54\%$–$71\%$) | **Dostateczny** | Znasz podstawy, ale warto jeszcze raz przećwiczyć cofanie zmian cen i zadania z VAT lub podziału proporcjonalnego. |
| **$0$–$12$ pkt** (poniżej $54\%$) | **Wymaga powtórki** | Wróć na spokojnie do lekcji [Powtórka: procenty, finanse i proporcjonalność](/lekcja/pp2026-sp-7-matematyka/powtorka-procenty-i-proporcje) i rozwiąż jeszcze raz zadania z podpowiedziami. |

## Podsumowanie

- Ten sprawdzian połączył w jednym miejscu **trzy filary procentów**, **mnożniki zmian**, **punkty procentowe**, **finanse osobiste** oraz **proporcjonalność prostą i podział proporcjonalny**.
- Jeśli w którymś zadaniu pojawił się błąd rachunkowy, zapisz na marginesie notatkę, **jaka to była pułapka** – samo nazwanie błędu chroni przed powtórzeniem go w przyszłości.
- Czas otworzyć Rozdział 2 i odkryć świat **potęg oraz notacji wykładniczej**!
