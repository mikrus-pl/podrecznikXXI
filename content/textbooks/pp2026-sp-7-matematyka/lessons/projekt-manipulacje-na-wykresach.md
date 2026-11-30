---
title: 'Projekt: ten sam zestaw danych, trzy różne wykresy'
requirements: ["kl7-8.4.1", "kl7-8.4.2", "kl7-8.4.5", "kl7-8.p1.4", "kl7-8.p1.5"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz cztery najczęstsze techniki manipulacji wizualnej na wykresach (ucięta oś Y, cherry-picking, piktogramy 2D, perspektywa 3D),'
  - 'dobierzesz właściwy typ wykresu do rodzaju danych w arkuszu kalkulacyjnym,'
  - 'wykonasz w arkuszu trzy wykresy dla tego samego zestawu danych (jeden uczciwy i dwa zmanipulowane) oraz opiszesz konsekwencje manipulacji,'
  - 'zaproponujesz i opracujesz mały interdyscyplinarny problem z życia codziennego oparty na wiarygodnych danych.'
keywords: [manipulacja na wykresach, ucięta oś Y, cherry-picking, piktogramy, arkusz kalkulacyjny, wizualizacja danych, projekt edukacyjny]
---

## Dwie gazety, te same liczby, zupełnie inne wrażenie

Wyobraź sobie, że cena $1\ \text{kWh}$ prądu wzrosła w ciągu roku z **$0{,}98\ \text{zł}$** do **$1{,}02\ \text{zł}$** (czyli o $4$ grosze – nieco ponad $4\%$).

Na drugi dzień dwa różne portale publikują wykresy słupkowe tej zmiany:
- Na **Portalu A** (oś pionowa zaczyna się uczciwie od **$0\ \text{zł}$**) oba słupki są niemal identycznej wysokości – widać łagodny, niewielki schodek.
- Na **Portalu B** (oś pionowa zaczyna się od **$0{,}97\ \text{zł}$**) pierwszy słupek ma wysokość $0{,}01$ jednostki, a drugi aż $0{,}05$ jednostki – drugi słupek jest **pięć razy wyższy**! Czytelnik, który rzuci okiem tylko na obrazek, odnosi wrażenie dramatycznego, pięciokrotnego skoku cen!

Oba portale wpisały do programu **dokładnie te same dwie liczby** – a jednak wywołały w głowie odbiorcy zupełnie przeciwne emocje! To właśnie **manipulacja wizualna**.

Zobacz tę sztuczkę na żywo – na wydatkach z pięciu miesięcy:

```scene
model: matematyka/uczciwa-os
title: Ta sama tabela, inna oś – inne wrażenie
caption: 'Wydatki z pięciu miesięcy na wykresie słupkowym. Suwak przesuwa początek osi pionowej – liczby się nie zmieniają, zmienia się tylko rysunek. Nad wykresem: ile razy naprawdę, a ile razy na rysunku.'
height: 450
params: { dane: wydatki, start: 0, porownaj: '4,1' }
controls:
  - { id: start, label: Oś zaczyna się od, type: slider, min: 0, max: 30, step: 5, value: 0, unit: zł }
steps:
  - title: Oś od zera – uczciwie
    text: 'Maj ($50\ \text{zł}$) i luty ($20\ \text{zł}$): $50 : 20 = 2{,}5$. Słupek maja jest dokładnie $2{,}5$ raza wyższy – oś od zera mówi prawdę.'
    focus: porownanie
    state: { start: 0, wybor: '', porownaj: '4,1' }
  - title: Ucinamy oś
    text: 'Oś zaczyna się od $15\ \text{zł}$. Słupek maja ma teraz wysokość $50 - 15 = 35$, a lutego $20 - 15 = 5$ – na rysunku maj wygląda na **7 razy** wyższy, jak na wykresie Portalu B.'
    focus: porownanie
    state: { start: 15, wybor: '', porownaj: '4,1' }
  - title: Zawsze patrz na początek osi
    text: 'Pierwsza liczba na osi to $15$, a nie $0$. W wykresie **słupkowym** oś musi zaczynać się od zera, bo oko porównuje całe długości słupków.'
    focus: os
    state: { start: 15, wybor: '', porownaj: '4,1' }
  - title: Oś od 30
    text: 'Od $30\ \text{zł}$ słupki lutego i kwietnia w ogóle znikają, a styczeń ($35\ \text{zł}$) wygląda na $4$ razy niższy od maja ($50\ \text{zł}$).'
    focus: slupek
    state: { start: 30, wybor: '', porownaj: '4,0' }
  - title: Twoja kolej
    text: 'Policz w pamięci: ile razy wyższy wyda się słupek maja od słupka lutego, gdy oś zacznie się od $10\ \text{zł}$? Sprawdź suwakiem. Ten sam rachunek zrobisz w projekcie dla zużycia energii z tabeli.'
    state: { start: 0, wybor: '', porownaj: '4,1' }
parts:
  - id: os
    name: Oś pionowa
    text: 'Uczciwy wykres słupkowy zaczyna się od $0$. Ucięta oś ma zygzak i inny pierwszy numer.'
  - id: slupek
    name: Słupki
    text: 'Wysokość słupka odpowiada wartości. Kliknij słupek, żeby odczytać liczbę na osi.'
  - id: porownanie
    name: Naprawdę i na rysunku
    text: 'Górna linijka: stosunek prawdziwych liczb. Dolna: stosunek wysokości słupków na rysunku.'
```

## Cztery najczęstsze sztuczki manipulacji na wykresach

Zanim samodzielnie wykonasz swój eksperyment z wykresami, poznaj cztery chwyty, które najczęściej pojawiają się w reklamach, internecie i mediach.

| rodzaj manipulacji | na czym polega sztuczka? | jaki fałszywy efekt wywołuje u odbiorcy? |
|---|---|---|
| **1. Ucięta oś pionowa (oś Y nie od zera)** | Wykres słupkowy zaczyna się wysoko (np. od $95$ zamiast od $0$). | Mała różnica (np. $+5\%$) wygląda jak gigantyczny, kilkukrotny skok! |
| **2. Wybiórczy zakres czasu (cherry-picking)** | Autor wycina z danych tylko wygodny fragment (np. $3$ miesiące wzrostu i ukrywa wcześniejszy spadek). | Sugeruje trwały trend wzrostowy lub spadkowy, choć w szerszym okresie sytuacja wygląda inaczej. |
| **3. Nieproporcjonalne piktogramy 2D** | Zamiast słupków rysuje się obrazki (np. worki monet, butelki) powiększone zarówno na wysokość, jak i na szerokość. | Gdy wartość rośnie $2\times$, a rysunek powiększymy $2\times$ w obu wymiarach, jego **pole rośnie aż $4\times$**! Oko widzi poczwórny wzrost zamiast podwójnego! |
| **4. Wykres kołowy 3D w perspektywie** | Koło pochylone w 3D sprawia, że przedni wycinek jest grubszy i bliżej oka niż tylny. | Mniejszy udział procentowy z przodu wygląda na większy niż większy udział z tyłu. |

```callout
kind: uwaga
title: 'Czy wykres liniowy ZAWSZE musi zaczynać się od zera?'
text: |-
  W **wykresach słupkowych** oś pionowa **musi zaczynać się od zera**, ponieważ ludzkie oko porównuje proporcję długości całych słupków!

  W **wykresach liniowych** (np. wykres temperatury ciała człowieka od $35^\circ\text{C}$ do $41^\circ\text{C}$ albo średniej temperatury Ziemi w stopniach Celsjusza) czasem uzasadnione jest zawężenie osi, aby w ogóle zobaczyć ważne zmiany – ale wtedy trzeba **wyraźnie zaznaczyć przerwanie osi** i opisać dokładny zakres, aby nie wprowadzać nikogo w błąd!
```

## Jaki wykres wybrać do jakich danych?

Aby ułatwić uczciwą analizę danych w arkuszu kalkulacyjnym, dobieraj rodzaj wykresu do tego, co chcesz pokazać:

| rodzaj danych / cel | najlepszy typ wykresu | przykład |
|---|---|---|
| porównanie wartości między kategoriami | **wykres słupkowy** (kolumnowy) z osią od $0$ | liczba uczniów w poszczególnych kołach zainteresowań, miesięczne zużycie wody w $5$ budynkach |
| zmiana jednej wielkości w czasie | **wykres liniowy** | zmiana temperatury, inflacji lub liczby kroków w kolejnych miesiącach roku |
| udziały części w jednej całości (suma $= 100\%$) | **wykres kołowy** (płaski 2D, maks. $5\text{–}6$ kategorii) | struktura miesięcznego budżetu domowego (jedzenie, mieszkanie, transport, rozrywka, oszczędności) |

## Przewodnik projektu: ten sam zestaw danych, trzy różne wykresy

Czas na Twój własny projekt badawczy w arkuszu kalkulacyjnym (LibreOffice Calc, Microsoft Excel lub Arkusze Google)! Możesz pracować samodzielnie lub w grupie $2\text{–}3$-osobowej.

Jako wzorcowy zestaw danych możesz użyć poniższej tabeli miesięcznego zużycia energii elektrycznej w szkolnej pracowni (w $\text{kWh}$) – albo zebrać **własne, realne dane** do interdyscyplinarnego problemu z otoczenia (np. dane IMGW o opadach i temperaturze w Twoim województwie, rachunki za prąd lub wodę w szkole, zużycie papieru, ceny biletów komunikacji albo porównanie emisji $\text{CO}_2$ różnych środków transportu w drodze do szkoły!).

| miesiąc | Styczeń | Luty | Marzec | Kwiecień | Maj | Czerwiec |
|---|---:|---:|---:|---:|---:|---:|
| zużycie energii ($\text{kWh}$) | $240$ | $244$ | $246$ | $242$ | $248$ | $252$ |

Zauważ: od stycznia do czerwca zużycie wzrosło o $252 - 240 = 12\ \text{kWh}$, czyli zaledwie o $\frac{12}{240} = 5\%$. Zobacz, jak ten sam zestaw danych można pokazać na trzy sposoby!

```steps
title: 'Instrukcja wykonania projektu krok po kroku'
steps:
  - icon: '📊'
    title: 'Krok 1 – przygotuj wiarygodne dane w arkuszu'
    text: 'Wybierz temat (własny problem środowiskowy, finansowy albo powyższą tabelę). Sprawdź wiarygodność źródła, wpisz dane do dwóch kolumn arkusza (etykieta + wartość) i zapisz dokładnie jednostkę oraz okres.'
  - icon: '✅'
    title: 'Krok 2 – Wykres 1: uczciwy i przejrzysty'
    text: 'Zaznacz całą tabelę i wstaw **wykres kolumnowy (słupkowy)**. Upewnij się, że minimum osi pionowej wynosi dokładnie **$0$**. Dodaj rzeczowy tytuł, opisy obu osi z jednostkami oraz podpis źródła. Zapisz realistyczny wniosek (w przykładzie: zużycie jest niemal stabilne, wzrosło tylko o $5\%$).'
  - icon: '⚠️'
    title: 'Krok 3 – Wykres 2: manipulacja uciętą osią Y'
    text: 'Skopiuj poprzedni wykres. Kliknij dwukrotnie oś pionową i zmień ręcznie jej wartość minimalną z $0$ na wartość tuż poniżej najmniejszej danej (w naszym przykładzie na **$238$**). Oblicz, ile razy wyższy wydaje się słupek z czerwca ($252 - 238 = 14$) od słupka ze stycznia ($240 - 238 = 2$) – wygląda aż **$7$ razy wyższy**, mimo że realny wzrost to $5\%$!'
  - icon: '✂️'
    title: 'Krok 4 – Wykres 3: manipulacja wycinkiem czasu (cherry-picking) lub piktogramem'
    text: 'Przygotuj trzeci wykres dla tych samych danych, stosując inną sztuczkę: np. pokaż tylko okres kwiecień–czerwiec (ukrywając stabilne pierwsze trzy miesiące i spadek w kwietniu) albo zamień słupki na koła/kwadraty o boku proporcjonalnym do wartości (pułapka pola 2D).'
  - icon: '📝'
    title: 'Krok 5 – analiza konsekwencji i rozwiązanie problemu'
    text: 'Na jednej planszy (lub $4$ slajdach) zestaw wszystkie trzy wykresy obok siebie. Wyjaśnij, **jakie błędne decyzje** mógłby podjąć ktoś, kto zobaczyłby tylko Wykres 2 lub 3 (np. zbędne wydatki, fałszywy alarm, nieuczciwa reklama). Jeśli badasz lokalny problem (np. oszczędzanie energii lub wody w szkole), dodaj na końcu jedną konkretną rekomendację popartą obliczeniami!'
done: 'Projekt gotowy do pokazania klasie!'
```

## Poćwicz w praktyce

```match
title: 'Połącz technikę manipulacji z jej skutkiem'
pairs:
  - { left: 'Oś pionowa słupków zaczyna się od 90 zamiast od 0', right: 'niewielki wzrost wygląda jak gigantyczny skok' }
  - { left: 'Pokazanie tylko 2 najcieplejszych miesięcy zamiast całego roku', right: 'cherry-picking – zafałszowanie ogólnego obrazu danych' }
  - { left: 'Podwojenie zarówno szerokości, jak i wysokości obrazka przy 2-krotnym wzroście', right: 'pole obrazka rośnie aż 4 razy zamiast 2 razy' }
  - { left: 'Pochylony wykres kołowy 3D', right: 'wycinek na pierwszym planie wydaje się sztucznie większy' }
```

```reveal
title: 'Zadanie 1 – policz skalę iluzji na uciętej osi Y'
prompt: 'Liczba wypożyczeń w bibliotece wzrosła ze $100$ w październiku do $105$ w listopadzie. Na wykresie słupkowym oś pionową zaczęto jednak od liczby $95$. a) O ile procent naprawdę wzrosła liczba wypożyczeń? b) Ile razy wyższy jest słupek listopadowy od październikowego na tym wykresie?'
hint: 'Na wykresie z osią od $95$ wysokość słupka to różnica między wartością a $95$!'
idea: 'Procent wzrostu liczymy względem wartości początkowej – to ona jest $100\%$. Na wykresie z osią zaczynającą się od $95$ wysokość słupka nie pokazuje całej wartości, tylko nadwyżkę ponad $95$.'
parts:
  - label: 'a) realny wzrost'
    steps:
      - eq: '105 - 100 = 5'
        op: 'Dzielimy przyrost przez wartość z października'
        why: 'Bazą, czyli $100\%$, jest wartość początkowa. Pytamy, jaką częścią październikowych $100$ wypożyczeń jest przyrost.'
      - eq: '\frac{5}{100} = 5\%'
    final: '\text{wzrost} = 5\%'
  - label: 'b) słupki na wykresie'
    steps:
      - text: 'Od każdej wartości odejmujemy początek osi pionowej ($95$):'
        eq: '100 - 95 = 5 \qquad \text{oraz} \qquad 105 - 95 = 10'
        op: 'Dzielimy wysokość słupka listopadowego przez wysokość październikowego'
        why: '„Ile razy wyższy” to pytanie o iloraz, a nie o różnicę.'
      - eq: '10 : 5 = 2'
    final: '\text{słupek listopadowy jest } 2 \text{ razy wyższy}'
result: '**Odpowiedź:** a) Liczba wypożyczeń wzrosła naprawdę o **$5\%$**. b) Na wykresie z uciętą osią drugi słupek jest dokładnie **$2$ razy wyższy**, więc wzrokowo sugeruje wzrost o $100\%$!'
```

```reveal
title: 'Zadanie 2 – pułapka piktogramu 2D'
prompt: 'Firma sprzedała w tym roku $3$ razy więcej rowerów niż rok temu. Grafik narysował dla zeszłego roku kwadratową ikonę o boku $2\ \text{cm}$, a dla tego roku powiększył ją $3$-krotnie – do kwadratu o boku $6\ \text{cm}$. Ile razy wzrosło pole tej ikony?'
hint: 'Porównaj pole kwadratu o boku $2\ \text{cm}$ z polem kwadratu o boku $6\ \text{cm}$.'
idea: 'Pole kwadratu to bok razy bok. Gdy bok rośnie $3$ razy, rośnie i szerokość, i wysokość – więc pole rośnie $3 \cdot 3$ razy. Sprawdzamy to, licząc oba pola.'
steps:
  - eq: 'P_1 = 2 \cdot 2 = 4\ \text{cm}^2'
  - eq: 'P_2 = 6 \cdot 6 = 36\ \text{cm}^2'
    op: 'Dzielimy nowe pole przez stare'
    why: 'Oko porównuje wielkość obrazków, czyli ich pola, a nie długości boków – sprawdzamy, ile razy większą powierzchnię widzi odbiorca.'
  - eq: '36 : 4 = 9'
final: 'P_2 : P_1 = 36 : 4 = 9'
result: '**Wniosek:** Sprzedaż wzrosła $3$-krotnie, ale pole obrazka wzrosło aż **$9$-krotnie**! Aby piktogram był uczciwy, należy ustawić obok siebie $3$ jednakowe ikony zamiast powiększać jedną w dwóch wymiarach.'
```

## Sprawdź się

```quiz
title: 'Krytyczna analiza wykresów i manipulacji'
questions:
  - question: 'Na wykresie słupkowym porównującym ceny dwóch telefonów ($1000\ \text{zł}$ i $1100\ \text{zł}$) oś pionowa zaczyna się od $950\ \text{zł}$. Ile razy wyższy wydaje się drugi słupek od pierwszego?'
    options:
      - text: '$3$ razy wyższy'
        correct: true
      - text: '$1{,}1$ razy wyższy'
        feedback: '$1{,}1$ razy wyższy byłby na UCZCIWYM wykresie zaczynającym się od $0\ \text{zł}$! Policz wysokości powyżej $950$: $50$ i $150$.'
      - text: '$2$ razy wyższy'
      - text: '$10$ razy wyższy'
    explanation: |
      Obliczamy widoczne wysokości obu słupków ponad linią $950\ \text{zł}$:

      $$
      1000 - 950 = 50
      $$

      $$
      1100 - 950 = 150
      $$

      Dzielimy wysokość drugiego słupka przez wysokość pierwszego:

      $$
      150 : 50 = 3
      $$

      Drugi słupek wydaje się $3$ razy wyższy, choć realna różnica cen wynosi tylko $10\%$!
  - question: 'Który typ wykresu najlepiej nadaje się do pokazania, jak zmieniało się miesięczne zużycie wody w szkole w ciągu ostatnich $12$ miesięcy?'
    options:
      - text: 'Wykres liniowy lub słupkowy (kolumnowy) z osią od zera'
        correct: true
      - text: 'Wykres kołowy 3D z $12$ kolorowymi wycinkami'
        feedback: 'Wykres kołowy z $12$ wycinkami jest nieczytelny i nie służy do pokazywania zmian w czasie!'
      - text: 'Piktogram z kroplami o różnych średnicach'
        feedback: 'Krople o różnych rozmiarach zniekształcają proporcje przez efekt pola 2D.'
      - text: 'Wykres kołowy bez podpisanych liczb'
    explanation: 'Zmiany w czasie najlepiej obrazuje wykres liniowy lub kolumnowy (z jasno opisaną skalą od zera).'
  - question: 'Na czym polega manipulacja zwana cherry-picking (wybiórczym doborem danych)?'
    options:
      - text: 'Na pokazaniu tylko wygodnego fragmentu danych (np. krótkiego okresu wzrostu) i ukryciu reszty, która przeczy tezie.'
        correct: true
      - text: 'Na użyciu zbyt jaskrawych kolorów na wykresie.'
      - text: 'Na obliczeniu mediany zamiast średniej.'
      - text: 'Na zaokrągleniu liczb do pełnych złotówek.'
    explanation: 'Cherry-picking (dosłownie „wybieranie wisienek”) polega na wycinaniu tylko tych danych, które pasują do z góry założonej tezy.'
  - question: 'Sprzedaż napoju wzrosła $2$-krotnie. Jak można to uczciwie pokazać za pomocą ikony butelki?'
    options:
      - text: 'Narysować dla pierwszego roku $1$ butelkę, a dla drugiego roku $2$ identycznej wielkości butelki.'
        correct: true
      - text: 'Narysować drugą butelkę $2$ razy wyższą i $2$ razy szerszą.'
        feedback: 'Wtedy pole drugiej butelki będzie aż $4$ razy większe – to klasyczna manipulacja polem 2D!'
      - text: 'Narysować drugą butelkę $4$ razy większą.'
      - text: 'Nie podpisywać w ogóle osi ani liczb.'
    explanation: 'Powielanie jednakowej ikony zachowuje dokładną proporcję $1 : 2$ zarówno w liczbie sztuk, jak i w łącznym polu.'
  - question: 'Dlaczego warto potrafić rozpoznawać manipulacje na wykresach w codziennym życiu?'
    options:
      - text: 'Ponieważ chroni to przed pochopnymi decyzjami finansowymi, zakupowymi i fałszywymi wnioskami z mediów.'
        correct: true
      - text: 'Ponieważ wykresy w mediach zawsze zawierają błędy rachunkowe.'
        feedback: 'Właśnie w tym tkwi haczyk: manipulacja wizualna najczęściej korzysta z PRAWDZIWYCH liczb, ale zniekształca ich odbiór skalą lub wycinkiem!'
      - text: 'Ponieważ wszystkie wykresy słupkowe są nieuczciwe.'
      - text: 'Tylko po to, by celowo wprowadzać innych w błąd.'
    explanation: 'Krytyczne czytanie skali, źródła i zakresu czasu pozwala podejmować świadome decyzje na podstawie faktów, a nie złudzeń optycznych.'
```

## Podsumowanie

- **Ten sam zestaw prawdziwych liczb** może wywołać zupełnie inne wrażenia w zależności od doboru skali, zakresu czasu i typu wykresu.
- Uczciwy **wykres słupkowy** zawsze zaczyna oś pionową od **$0$**, zawiera jasny tytuł, jednostki na osiach i wiarygodne źródło danych.
- Najczęstsze sztuczki manipulacji to **ucięta oś Y**, **cherry-picking** (wycięcie wygodnego okresu), **powiększanie piktogramów w dwóch wymiarach** (pole rośnie jak kwadrat skali!) oraz **wykresy 3D w perspektywie**.
- Realizując projekt w arkuszu kalkulacyjnym, sprawdzasz na własne oczy, jak łatwo powstać może iluzja – i uczysz się skutecznie przed nią bronić.
