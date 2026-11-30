---
title: "Projekt: symulacja kosztów wycieczki lub remontu pokoju"
requirements: ["kl4-6.p1.2", "kl4-6.5.4", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz w grupie realistyczną symulację kosztów wycieczki klasowej lub odświeżenia pokoju,'
  - 'zbierzesz i porównasz prawdziwe oferty cenowe z weryfikowalnych źródeł,'
  - 'zestawisz koszty stałe, koszty zmienne i rezerwę 10% w przejrzystej tabeli budżetowej,'
  - 'obliczysz średni koszt na osobę i rzeczowo uzasadnisz wybór najbardziej opłacalnego wariantu.'
keywords: [projekt, budżet wycieczki, remont pokoju, koszt stały, koszt zmienny, średni koszt, rezerwa budżetowa, opłacalność]
---

## Zostajecie zespołem do spraw finansów!

Klasa VIa planuje jednodniową wycieczkę dla **$24$ uczniów** (dwóch opiekunów wchodzi i jedzie bezpłatnie). Jedna część klasy marzy o wynajęciu autokaru i wypadzie do parku linowego, a druga proponuje podróż pociągiem do nowoczesnego centrum nauki. Limit ustalony przez rodziców to **$130\ \text{zł}$ na osobę**.

Jak podjąć decyzję bez kłótni i bez niemiłych niespodzianek finansowych? Zrobić rzetelną **symulację kosztów**! W tym projekcie Wasza grupa wybierze jedno z dwóch prawdziwych wyzwań:
- **Temat A:** jednodniowa **wycieczka klasowa** (dwa warianty transportu i programu),
- **Temat B:** **odświeżenie pokoju ucznia lub kącika klasowego** (porównanie ofert dwóch sklepów z farbami, akcesoriami i wybranymi dodatkami).

## Pięć etapów projektu grupowego

```steps
title: Jak przygotować profesjonalną symulację kosztów?
steps:
  - icon: '🎯'
    title: 'Etap 1: Ustalcie cel, liczbę uczestników i limit budżetu'
    text: 'Zapiszcie dokładnie założenia: np. wycieczka dla $24$ uczniów z limitem $130\ \text{zł/os.}$ albo malowanie pokoju o ścianach $36\ \text{m}^2$ z limitem $400\ \text{zł}$. Podzielcie role w zespole (badacz ofert, rachmistrz, kontroler budżetu, grafik tabeli).'
  - icon: '🔎'
    title: 'Etap 2: Zbierzcie prawdziwe oferty dla co najmniej dwóch wariantów'
    text: 'Sprawdźcie realne cenniki w sprawdzonych źródłach: rozkłady i ulgi kolejowe (pamiętajcie o zniżce szkolnej!), cenniki muzeów, ofertę lokalnego przewoźnika lub ceny farb i narzędzi w dwóch sklepach budowlanych. Zapiszcie nazwy źródeł i datę sprawdzenia!'
  - icon: '📊'
    title: 'Etap 3: Zbudujcie tabelę budżetową z rezerwą 10%'
    text: 'Rozdzielcie **koszty stałe** (np. wynajem autokaru albo przewodnik grupowy – płaci się je niezależnie od liczby osób) oraz **koszty zmienne** (np. bilet wstępu i obiad dla każdego ucznia). Zawsze doliczajcie **$10\%$ rezerwy** na nieprzewidziane wydatki!'
  - icon: '🧮'
    title: 'Etap 4: Obliczcie sumę i średni koszt na osobę (lub na 1 m²)'
    text: 'Przy wielocyfrowych kwotach korzystajcie mądrze z kalkulatora lub arkusza kalkulacyjnego, ale **każdy wynik sprawdźcie szacowaniem w głowie**!'
  - icon: '🎤'
    title: 'Etap 5: Porównajcie warianty i uzasadnijcie wybór'
    text: 'Najlepszy wariant to nie zawsze ten najtańszy za wszelką cenę! Weźcie pod uwagę koszt na osobę, zgodność z limitem, czas dojazdu, atrakcyjność programu oraz wpływ na środowisko (np. mniejszą emisję $\text{CO}_2$ w podróży koleją).'
done: Plan projektu gotowy – zobaczmy wzorcową symulację!
```

## Wzorcowa symulacja: wycieczka klasy VIa (24 uczniów)

Zobacz, jak przejrzyście zespół klasy VIa zestawił dwa warianty wycieczki w jednej tabeli.

```scene
model: matematyka/budzet-i-waluty
title: Koszt wycieczki na jednego ucznia
caption: Dwa warianty jako paski złotych na osobę. Kreskowane części to koszty stałe – dzielimy je przez liczbę uczniów. Przerywana kreska to limit 130 zł.
height: 440
params: { tryb: wycieczka, limit: 130 }
controls:
  - { id: uczniowie, label: Liczba uczniów, type: slider, min: 12, max: 30, step: 1, value: 24 }
  - id: wariant
    label: Rozliczenie
    type: choice
    value: A
    options: [{ value: A, label: wariant A }, { value: B, label: wariant B }]
steps:
  - title: Autokar – koszt stały
    text: 'Autokar kosztuje $1440\text{ zł}$ bez względu na liczbę pasażerów. Na jednego z $24$ uczniów przypada $1440 : 24 = 60\text{ zł}$.'
    focus: transport
    state: { uczniowie: 24, wariant: A }
  - title: Koszty zmienne – od osoby
    text: 'Park linowy $45\text{ zł}$, obiad $30\text{ zł}$ i NNW $5\text{ zł}$ płaci każdy uczeń. Razem z autokarem: $60 + 45 + 30 + 5 = 140\text{ zł}$.'
    focus: rozliczenie
    state: { uczniowie: 24, wariant: A }
  - title: Rezerwa 10%
    text: '$10\%$ ze $140\text{ zł}$ to $14\text{ zł}$, więc wariant A kosztuje $154\text{ zł}$ na ucznia – ponad limit $130\text{ zł}$.'
    focus: rezerwa
    state: { uczniowie: 24, wariant: A }
  - title: Wariant B
    text: 'Pociąg $35\text{ zł}$, bilety $30\text{ zł}$, warsztaty $240 : 24 = 10\text{ zł}$, obiad i NNW: razem $110\text{ zł}$, z rezerwą $121\text{ zł}$ – w limicie.'
    state: { uczniowie: 24, wariant: B }
  - title: Mniej uczniów, większa składka
    text: 'Gdy jedzie tylko $16$ uczniów, autokar kosztuje na osobę $1440 : 16 = 90\text{ zł}$. W wariancie B rosną tylko warsztaty: $240 : 16 = 15\text{ zł}$.'
    focus: transport
    state: { uczniowie: 16, wariant: A }
  - title: Twoja kolej
    text: 'Przesuń suwak do $30$ uczniów. Czy wariant A zmieści się wtedy w limicie? Sprawdź w rozliczeniu.'
    state: { uczniowie: 24, wariant: A }
parts:
  - id: transport
    name: Transport
    text: 'Autokar (koszt stały dla całej grupy) albo bilet na pociąg (od osoby).'
  - id: bilety
    name: Bilety i zajęcia
    text: 'Bilety wstępu od osoby. Warsztaty w wariancie B to koszt stały dla grupy.'
  - id: obiad
    name: Obiad
    text: 'Koszt zmienny: $30\text{ zł}$ za każdego ucznia.'
  - id: nnw
    name: Ubezpieczenie NNW
    text: 'Koszt zmienny: $5\text{ zł}$ od osoby.'
  - id: rezerwa
    name: Rezerwa 10%
    text: 'Zapas na nieprzewidziane wydatki: $10\%$ sumy kosztów. Dodajemy go, nie odejmujemy.'
  - id: limit
    name: Limit
    text: 'Rodzice ustalili najwyżej $130\text{ zł}$ na osobę.'
  - id: koszt-staly
    name: Koszt stały
    text: 'Jedna kwota dla całej grupy. Na osobę: kwota : liczba uczniów – im mniej uczniów, tym więcej na każdego.'
  - id: rozliczenie
    name: Rozliczenie
    text: 'Wszystkie pozycje wybranego wariantu na jednego ucznia, rezerwa i koszt całej klasy.'
```

| Pozycja budżetu | Wariant A: Autokar + park linowy | Wariant B: Pociąg + centrum nauki |
|---|---:|---:|
| Transport | $1440\ \text{zł}$ (wynajem autokaru – koszt stały) | $840\ \text{zł}$ ($24 \cdot 35\ \text{zł}$ z ulgą szkolną) |
| Bilety wstępu i zajęcia | $1080\ \text{zł}$ ($24 \cdot 45\ \text{zł}$) | $960\ \text{zł}$ ($24 \cdot 30\ \text{zł}$ bilety + $240\ \text{zł}$ warsztaty) |
| Obiad grupowy | $720\ \text{zł}$ ($24 \cdot 30\ \text{zł}$) | $720\ \text{zł}$ ($24 \cdot 30\ \text{zł}$) |
| Ubezpieczenie NNW | $120\ \text{zł}$ ($24 \cdot 5\ \text{zł}$) | $120\ \text{zł}$ ($24 \cdot 5\ \text{zł}$) |
| **Suma kosztów bazowych** | **$3360\ \text{zł}$** | **$2640\ \text{zł}$** |
| Koszt bazowy na $1$ ucznia | $3360 : 24 = 140\ \text{zł}$ | $2640 : 24 = 110\ \text{zł}$ |
| **Rezerwa budżetowa ($10\%$)** | **$336\ \text{zł}$** ($14\ \text{zł/os.}$) | **$264\ \text{zł}$** ($11\ \text{zł/os.}$) |
| **RAZEM Z REZERWĄ** | **$3696\ \text{zł}$** | **$2904\ \text{zł}$** |
| **Średni koszt na $1$ ucznia** | **$154\ \text{zł}$** | **$121\ \text{zł}$** |

```callout
kind: zapamietaj
title: Koszt stały a koszt zmienny – kluczowa różnica w każdym projekcie!
text: |-
  - **Koszt zmienny** rośnie proporcjonalnie do liczby osób (np. obiad $30\ \text{zł/os.}$): jeśli jedzie mniej osób, płacimy mniej.
  - **Koszt stały** jest taki sam dla całej grupy (np. autokar $1440\ \text{zł}$ albo warsztaty grupowe $240\ \text{zł}$): jeśli ktoś zrezygnuje w ostatniej chwili, ten koszt rozkłada się na pozostałych uczestników i cena na osobę **rośnie**!
```

### Jak brzmi mocne uzasadnienie wyboru?

Zespół klasy VIa zarekomendował **Wariant B** i poparł go czterema konkretami:
1. **Mieści się w limicie:** $121\ \text{zł/os.}$ z rezerwą $10\%$ jest poniżej limitu $130\ \text{zł/os.}$ (Wariant A przekracza limit o $24\ \text{zł}$ na osobę).
2. **Realna oszczędność:** cała klasa oszczędza $3696 - 2904 = 792\ \text{zł}$, czyli aż **$33\ \text{zł}$ na ucznia**.
3. **Bezpieczeństwo przy absencji:** w pociągu płaci się wyłącznie za jadące osoby, więc choroba kilku uczniów prawie nie podnosi kosztu dla pozostałych.
4. **Argument ekologiczny:** podróż pociągiem wiąże się ze znacznie mniejszą emisją $\text{CO}_2$ na pasażera niż wynajęty autokar.

```callout
kind: uwaga
title: Sprawdzaj ukryte koszty i wiarygodność źródeł!
text: 'Przy tworzeniu własnej symulacji nie pomijaj drobnych wydatków, które potrafią urosnąć: biletów komunikacji miejskiej od dworca do muzeum, opłaty za parking dla autokaru, a przy remoncie – taśmy malarskiej, folii ochronnej i wałków. Zawsze sprawdzaj też, czy w cenie podanej w internecie uwzględniono opłatę za dostawę!'
```

## Przećwicz analizę kosztów przed własnym projektem

```order
task: 'Ułóż etapy przygotowania projektu symulacji kosztów w logicznej kolejności.'
items:
  - 'Określenie celu projektu, liczby uczestników i maksymalnego budżetu'
  - 'Zebranie aktualnych ofert cenowych dla co najmniej dwóch wariantów'
  - 'Zestawienie kosztów stałych, kosztów zmiennych i rezerwy 10% w tabeli'
  - 'Obliczenie sumy wydatków oraz średniego kosztu na osobę (lub na 1 m²)'
  - 'Porównanie opłacalności wariantów i prezentacja uzasadnionej rekomendacji'
```

```reveal
title: Zadanie projektowe 1 – co się stanie, jeśli zachoruje 4 uczniów?
prompt: 'W Wariancie A z naszej tabeli wynajem autokaru kosztuje $1440\ \text{zł}$ niezależnie od liczby pasażerów. Oblicz, ile wynosi koszt autokaru w przeliczeniu na jednego ucznia, gdy jedzie $24$ uczniów, a ile – gdy $4$ uczniów zachoruje i pojedzie tylko $20$ osób. O ile złotych wzrośnie wtedy składka na sam transport dla każdego uczestnika?'
hint: 'Podziel $1440\ \text{zł}$ najpierw przez $24$, a potem przez $20$, i oblicz różnicę.'
idea: 'Koszt autokaru jest stały – $1440\ \text{zł}$ bez względu na liczbę pasażerów. Na jedną osobę przypada ta kwota podzielona po równo między wszystkich jadących, więc im mniej osób, tym większa część dla każdej.'
parts:
  - label: 'Jedzie $24$ uczniów'
    idea: 'Dzielimy $1440\ \text{zł}$ na $24$ równe części.'
    final: '1440\ \text{zł} : 24 = 60\ \text{zł}'
  - label: 'Jedzie $20$ uczniów'
    idea: 'Ta sama kwota, ale na $24 - 4 = 20$ osób.'
    steps:
      - eq: '1440\ \text{zł} : 20'
        op: 'Dzielimy przez $10$, a potem przez $2$'
        why: '$20 = 10 \cdot 2$, więc podzielenie przez $20$ to podzielenie najpierw przez $10$ ($144$), a potem na pół.'
    final: '1440\ \text{zł} : 20 = 72\ \text{zł}'
  - label: 'O ile wzrośnie składka?'
    idea: 'Od nowej składki odejmujemy pierwotną.'
    final: '72\ \text{zł} - 60\ \text{zł} = 12\ \text{zł}'
result: 'Każdy uczestnik dopłaci **$12\ \text{zł}$** więcej ($72\ \text{zł}$ zamiast $60\ \text{zł}$). To właśnie ryzyko wysokiego kosztu stałego!'
```

```reveal
title: Zadanie projektowe 2 – wariant remontowy (porównanie dwóch sklepów)
prompt: 'Do odświeżenia pokoju potrzebne są $2$ puszki farby oraz zestaw akcesoriów (wałek, kuweta, taśma, folia). **Sklep 1** oferuje puszkę farby po $68\ \text{zł}$ z rabatem $-15\%$ na farby oraz zestaw akcesoriów za $42\ \text{zł}$ (bez rabatu). **Sklep 2** sprzedaje gotowy pakiet (te same $2$ puszki farby + akcesoria) w cenie promocyjnej $165\ \text{zł}$. Która oferta jest tańsza i o ile złotych?'
hint: 'W Sklepie 1 najpierw policz cenę $2$ puszek farby ($2 \cdot 68$), odejmij od niej $15\%$ (klockami: $10\% + 5\%$), a potem dodaj $42\ \text{zł}$ za akcesoria.'
parts:
  - label: 'Cały zakup w Sklepie 1'
    idea: 'Rabat $15\%$ dotyczy tylko farb, więc liczymy go od ceny dwóch puszek, składając z klocków $10\% + 5\%$. Akcesoria doliczamy na końcu, w pełnej cenie.'
    steps:
      - eq: '2 \cdot 68\ \text{zł} = 136\ \text{zł}'
        op: 'Klocek $10\%$ – dzielimy przez $10$'
      - text: '$10\%$ z $136\ \text{zł}$:'
        eq: '136 : 10 = 13{,}60\ \text{zł}'
        op: 'Klocek $5\%$ – połowa z $10\%$'
      - text: '$5\%$ z $136\ \text{zł}$:'
        eq: '13{,}60 : 2 = 6{,}80\ \text{zł}'
        op: 'Dodajemy klocki: $10\% + 5\% = 15\%$'
        why: 'Procenty tej samej ceny można dodawać – jedna dziesiąta ceny i połowa tego to razem $15\%$ ceny.'
      - eq: '13{,}60\ \text{zł} + 6{,}80\ \text{zł} = 20{,}40\ \text{zł}'
        op: 'Odejmujemy rabat od ceny farb'
      - eq: '136{,}00\ \text{zł} - 20{,}40\ \text{zł} = 115{,}60\ \text{zł}'
        op: 'Dodajemy zestaw akcesoriów $42{,}00\ \text{zł}$'
        why: 'Rabat obejmuje tylko farby, więc akcesoria doliczamy dopiero po odjęciu rabatu, bez zniżki.'
      - eq: '115{,}60\ \text{zł} + 42{,}00\ \text{zł} = 157{,}60\ \text{zł}'
    final: '\text{Sklep 1: } 157{,}60\ \text{zł}'
  - label: 'Porównanie ze Sklepem 2 ($165{,}00\ \text{zł}$)'
    idea: 'Od droższej oferty odejmujemy tańszą – różnica to oszczędność.'
    final: '165{,}00\ \text{zł} - 157{,}60\ \text{zł} = 7{,}40\ \text{zł}'
result: '**Wniosek:** **Sklep 1** jest tańszy o **$7{,}40\ \text{zł}$** ($157{,}60\ \text{zł}$ wobec $165{,}00\ \text{zł}$). Warto jeszcze sprawdzić, czy dojazd do obu sklepów kosztuje tyle samo.'
```

```reveal
title: Zadanie projektowe 3 – średni wydatek kieszonkowy grup
prompt: 'Podczas wycieczki cztery zespoły notowały swoje wydatki na przekąski i pamiątki: Zespół 1 wydał $18\ \text{zł}$, Zespół 2 – $24\ \text{zł}$, Zespół 3 – $21\ \text{zł}$, a Zespół 4 – $29\ \text{zł}$. Oblicz średni wydatek przypadający na jeden zespół oraz sprawdź, które zespoły zmieściły się poniżej średniej.'
hint: 'Dodaj wszystkie cztery kwoty (zauważ wygodną parę $21 + 29 = 50$!) i podziel sumę przez $4$.'
parts:
  - label: 'Średni wydatek na zespół'
    idea: 'Średnia arytmetyczna to suma wszystkich kwot podzielona przez liczbę zespołów – jakby wszystkie pieniądze zebrać i rozdzielić po równo na $4$ zespoły.'
    steps:
      - eq: '18 + 24 + 21 + 29 = (21 + 29) + (18 + 24)'
        op: 'Dodajemy w parach'
        why: 'Przy dodawaniu wolno zmieniać kolejność i łączyć składniki w pary. $21$ i $29$ dopełniają się do równej pięćdziesiątki.'
      - eq: '(21 + 29) + (18 + 24) = 50 + 42 = 92\ \text{zł}'
        op: 'Dzielimy sumę przez $4$ zespoły'
      - eq: '92\ \text{zł} : 4 = 23\ \text{zł}'
    final: '\text{średnia} = 23\ \text{zł}'
  - label: 'Które zespoły wydały mniej niż średnia?'
    idea: 'Porównujemy kwotę każdego zespołu ze średnią $23\ \text{zł}$.'
    final: '\text{Zespół 1: } 18 < 23, \quad \text{Zespół 3: } 21 < 23'
result: 'Średni wydatek wyniósł **$23\ \text{zł}$** na zespół. Poniżej średniej zmieściły się **Zespół 1** ($18\ \text{zł}$) oraz **Zespół 3** ($21\ \text{zł}$).'
```

## Sprawdź się przed prezentacją projektu

```quiz
title: Kontrola budżetu projektowego
questions:
  - question: 'Który z poniższych wydatków na wycieczkę klasową jest KOSZTEM STAŁYM dla całej grupy?'
    options:
      - text: 'Wynajem autokaru za $1200\ \text{zł}$ i opłata za przewodnika grupowego $200\ \text{zł}$'
        correct: true
      - text: 'Obiad po $32\ \text{zł}$ dla każdego uczestnika'
        feedback: 'Koszt obiadów rośnie lub maleje wraz z liczbą uczniów – to koszt zmienny.'
      - text: 'Bilet wstępu do muzeum po $20\ \text{zł}$ za ucznia'
        feedback: 'Bilety imienne zależą od liczby jadących osób – to koszt zmienny.'
      - text: 'Ubezpieczenie NNW po $5\ \text{zł}$ od osoby'
        feedback: 'To również koszt zmienny – płaci się go za każdego zgłoszonego uczestnika.'
    explanation: 'Koszt stały (autokar, przewodnik dla grupy) ma jedną kwotę dla całej klasy niezależnie od tego, czy pojedzie $20$, czy $25$ uczniów.'
  - question: 'Koszt bazowy wycieczki dla całej klasy wynosi $2400\ \text{zł}$. Ile wyniesie pełny budżet po doliczeniu $10\%$ rezerwy?'
    options:
      - text: '$2640\ \text{zł}$'
        correct: true
      - text: '$2410\ \text{zł}$'
        feedback: 'Rezerwa wynosi $10\%$, a nie $10\ \text{zł}$! Policz $10\%$ z $2400\ \text{zł}$.'
      - text: '$2160\ \text{zł}$'
        feedback: 'Rezerwę DODAJEMY jako zabezpieczenie budżetu, a nie odejmujemy!'
      - text: '$2880\ \text{zł}$'
        feedback: '$480\ \text{zł}$ to $20\%$ z $2400\ \text{zł}$, a tutaj rezerwa to $10\%$ ($240\ \text{zł}$).'
    explanation: |
      Najpierw obliczamy $10\%$ rezerwy (dzielimy przez $10$):

      $$
      2400\ \text{zł} : 10 = 240\ \text{zł}
      $$

      Następnie dodajemy rezerwę do kosztu bazowego:

      $$
      2400\ \text{zł} + 240\ \text{zł} = 2640\ \text{zł}
      $$
  - question: 'Całkowity koszt wycieczki wynosi $2750\ \text{zł}$, a jedzie $25$ uczniów. Jaki jest średni koszt na jednego ucznia?'
    options:
      - text: '$110\ \text{zł}$'
        correct: true
      - text: '$105\ \text{zł}$'
        feedback: 'Sprawdź mnożenie: $25 \cdot 105 = 2625\ \text{zł}$, za mało o $125\ \text{zł}$!'
      - text: '$115\ \text{zł}$'
        feedback: 'Sprawdź mnożenie: $25 \cdot 115 = 2875\ \text{zł}$, za dużo!'
      - text: '$125\ \text{zł}$'
        feedback: 'Rozbij $2750 = 2500 + 250$, a potem podziel obie części przez $25$.'
    explanation: |
      Rozbijamy $2750$ na dwie wygodne liczby podzielne przez $25$:

      $$
      2750 : 25 = (2500 + 250) : 25
      $$

      Dzielimy każdą część osobno i dodajemy wyniki:

      $$
      100 + 10 = 110\ \text{zł}
      $$
  - question: 'Co powinno znaleźć się w dobrej prezentacji projektu symulacji kosztów? Zaznacz WSZYSTKIE poprawne odpowiedzi.'
    multiple: true
    options:
      - text: 'Porównanie co najmniej dwóch wariantów w czytelnej tabeli z podaniem źródeł cen.'
        correct: true
      - text: 'Obliczenie kosztu całkowitego, rezerwy budżetowej i średniego kosztu na osobę.'
        correct: true
      - text: 'Rzeczowe uzasadnienie wyboru (cena, limit budżetu, wygoda, aspekt ekologiczny).'
        correct: true
      - text: 'Ukrycie dodatkowych opłat, aby wybrany wariant wyglądał na tańszy.'
        feedback: 'Rzetelny budżet uwzględnia wszystkie realne koszty – ukrywanie opłat prowadzi do kłopotów podczas realizacji!'
```

## Podsumowanie

- Dobry projekt finansowy zaczyna się od **jasnych założeń** (cel, liczba osób, limit wydatków) i zebrania **weryfikowalnych ofert cenowych** dla co najmniej dwóch wariantów.
- W budżecie warto rozróżniać **koszty stałe** (dzielone na całą grupę) oraz **koszty zmienne** (liczone od osoby), a na koniec doliczyć **$10\%$ rezerwy** na nieprzewidziane wydatki.
- **Średni koszt na osobę** (całkowity koszt podzielony przez liczbę uczestników) pozwala błyskawicznie sprawdzić, czy wariant mieści się w założonym limicie.
- Uzasadniając wybór, łącz argumenty matematyczne (oszczędność, brak przekroczenia limitu) z praktycznymi i środowiskowymi.
