---
title: 'Prawdopodobieństwo całkowite i reguła Bayesa: dlaczego intuicja myli się przy testach medycznych?'
requirements: ["V.2", "VI.2"]
minutes: 45
status: szkic
goals:
  - sprawdzisz, kiedy rodzina zdarzeń tworzy rozbicie przestrzeni zdarzeń elementarnych i jak obliczyć prawdopodobieństwo całkowite zdarzenia za pomocą sumy iloczynów,
  - wyprowadzisz i zastosujesz regułę Bayesa do odwracania prawdopodobieństwa warunkowego oraz aktualizowania szans po uzyskaniu nowej informacji,
  - wyjaśnisz na konkretnych liczbach, dlaczego wynik dodatni bardzo dokładnego testu medycznego dla rzadkiej choroby nie oznacza jeszcze wysokiej szansy zachorowania,
  - przełożysz praktyczny problem diagnostyczny, przemysłowy lub informatyczny na model probabilistyczny, wskażesz założenia tego modelu oraz ocenisz jego ograniczenia.
keywords: [prawdopodobieństwo całkowite, reguła Bayesa, rozbicie przestrzeni, zupełny układ zdarzeń, prawdopodobieństwo warunkowe, prawdopodobieństwo a priori, prawdopodobieństwo a posteriori, częstość bazowa, model probabilistyczny]
---

## Paradoks testu o skuteczności 99% – dlaczego intuicja przegrywa z częstością bazową?

Wyobraź sobie rzadką chorobę, na którą choruje dokładnie $1\%$ populacji (czyli jedna osoba na sto). Laboratorium opracowało szybki test przesiewowy o imponujących parametrach:

- wśród osób rzeczywiście chorych test daje wynik dodatni w $99\%$ przypadków (tę cechę testu nazywamy **czułością**),
- wśród osób zdrowych test daje wynik ujemny w $99\%$ przypadków, a wynik fałszywie dodatni pojawia się zaledwie w $1\%$ przypadków (poprawność na grupie zdrowej nazywamy **swoistością**).

Losowo wybrana osoba bez żadnych objawów wykonuje badanie przesiewowe i otrzymuje wynik **dodatni**. Jakie jest prawdopodobieństwo, że ta osoba naprawdę jest chora?

Zanim cokolwiek policzysz, zobacz $1000$ takich osób naraz.

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: 1000 osób i jeden test
caption: 'Każda kratka to jedna osoba: różowa – chora, szara – zdrowa; pełna – wynik testu dodatni, blada – ujemny. Liczby w panelu to średnie na $1000$ osób (np. $9{,}9$), siatka zaokrągla je do całych kratek. Procent liczy się dokładnie ze wzoru Bayesa z tych samych ustawień.'
height: 460
params: { tryb: bayes }
controls:
  - { id: czestosc, label: Częstość choroby, type: slider, min: 0.5, max: 30, step: 0.5, value: 1, unit: '%' }
  - { id: czulosc, label: Czułość testu, type: slider, min: 50, max: 100, step: 0.5, value: 99, unit: '%' }
  - { id: swoistosc, label: Swoistość testu, type: slider, min: 50, max: 100, step: 0.5, value: 99, unit: '%' }
  - id: warunek
    label: Kogo liczymy
    type: choice
    value: brak
    options:
      - { value: brak, label: wszystkich }
      - { value: B, label: tylko wyniki + }
      - { value: A, label: tylko chorych }
steps:
  - title: 1000 osób, 1% chorych
    text: 'Na razie nikt nie zrobił testu. Choruje $1\%$ z $1000$ osób, czyli $10$ – to różowy pasek w lewym górnym rogu. Pozostałe $990$ kratek to osoby zdrowe.'
    state: { pokaz: A, warunek: brak, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Test u chorych
    text: 'Czułość $99\%$: z $10$ chorych test wykrywa średnio $9{,}9$ – w siatce to $10$ pełnych różowych kratek. Blade kratki to wyniki ujemne.'
    focus: a-i-b
    state: { pokaz: 'A,B', warunek: brak, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Fałszywe alarmy
    text: 'Swoistość $99\%$ znaczy, że $1\%$ zdrowych dostaje wynik dodatni. $1\%$ z $990$ to znowu $9{,}9$ osoby – pełne szare kratki. Mały odsetek, ale z ogromnej grupy.'
    focus: b-bez-a
    state: { pokaz: 'A,B', warunek: brak, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Tylko wyniki dodatnie
    text: 'Wiemy, że wynik jest dodatni – zostają tylko pełne kratki, powiększone. Chorych jest wśród nich $9{,}9$ z $19{,}8$, czyli połowa: $P(C \mid +) = 50\%$, a nie $99\%$.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Słabsza swoistość
    text: 'Przy swoistości $95\%$ fałszywych alarmów jest $5\%$ z $990$, czyli $49{,}5$. Prawdziwych nadal $9{,}9$, więc chora jest tylko co szósta osoba z wynikiem dodatnim: $P(C \mid +) \approx 16{,}7\%$.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 1, czulosc: 99, swoistosc: 95 }
  - title: Kto przychodzi na badanie?
    text: 'Ten sam test ($99\%$ i $99\%$), ale badamy osoby z objawami, wśród których choruje $20\%$. Chorych z wynikiem dodatnim jest $198$, zdrowych tylko $8$: $P(C \mid +) \approx 96{,}1\%$. Decyduje częstość bazowa.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 20, czulosc: 99, swoistosc: 99 }
  - title: Twoja kolej
    text: 'Wróć do $1\%$ chorych i porównaj: co bardziej podnosi $P(C \mid +)$ – poprawa czułości z $95\%$ do $100\%$ czy poprawa swoistości z $95\%$ do $100\%$? Wyjaśnij to liczbą szarych pełnych kratek.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 1, czulosc: 95, swoistosc: 95 }
parts:
  - id: a-i-b
    name: Chorzy z wynikiem dodatnim
    text: 'Prawdziwe alarmy. Ich średnia liczba to $1000 \cdot P(C) \cdot P(+ \mid C)$.'
  - id: b-bez-a
    name: Zdrowi z wynikiem dodatnim
    text: 'Fałszywe alarmy: $1000 \cdot P(C'') \cdot P(+ \mid C'')$. Przy rzadkiej chorobie to ich jest najwięcej wśród wyników dodatnich.'
  - id: a-bez-b
    name: Chorzy z wynikiem ujemnym
    text: 'Choroba przeoczona przez test (wynik fałszywie ujemny). Przy czułości $99\%$ to średnio $0{,}1$ osoby na $1000$.'
  - id: reszta
    name: Zdrowi z wynikiem ujemnym
    text: 'Prawdziwie ujemne wyniki – zdecydowana większość badanych.'
  - id: wynik
    name: Prawdopodobieństwo w bieżącym świecie
    text: 'Przy warunku „wynik dodatni” liczymy udział różowych wśród pełnych kratek – to $P(C \mid +)$ z reguły Bayesa.'
  - id: przycisk
    name: Tylko wyniki dodatnie
    text: 'Przełącza między całą populacją a światem osób z wynikiem dodatnim.'
```

Pierwsza myśl niemal każdego człowieka brzmi: *„Skoro test ma skuteczność $99\%$, to szansa choroby wynosi około $99\%$!”*. Zamiast zgadywać, sprawdźmy dokładnie, co wydarzy się w próbce **$10\,000$ losowych osób**:

| Grupa badanych osób | Liczba osób w grupie | Wynik dodatni ($+$) | Wynik ujemny ($-$) |
|---|---:|---:|---:|
| Osoby chore ($1\%$ z $10\,000$) | $100$ | $99$ (prawdziwie dodatnie) | $1$ (fałszywie ujemny) |
| Osoby zdrowe ($99\%$ z $10\,000$) | $9\,900$ | $99$ (fałszywie dodatnie) | $9\,801$ (prawdziwie ujemne) |
| **Razem w całej próbce** | **$10\,000$** | **$198$ wszystkich dodatnich** | **$9\,802$ wszystkich ujemnych** |

Spójrz na kolumnę z wynikiem dodatnim. Łącznie test wskazał wynik dodatni u $99 + 99 = 198$ osób. Spośród tych $198$ osób naprawdę chorych jest tylko $99$, a pozostałe $99$ osób jest całkowicie zdrowych! Rzeczywista szansa choroby przy dodatnim wyniku badania przesiewowego wynosi więc dokładnie:

$$
\frac{99}{198} = \frac{1}{2} = 50\%
$$

Dlaczego nasza intuicja pomyliła się aż o $49$ punktów procentowych? Ponieważ pominęła **częstość bazową** choroby w populacji. Osób zdrowych ($9\,900$) jest $99$ razy więcej niż osób chorych ($100$). Dlatego nawet maleńki, jednoprocentowy margines błędu w ogromnej grupie osób zdrowych produkuje aż $99$ fałszywych alarmów – dokładnie tyle samo, ile wynosi liczba prawdziwych wykryć w małej grupie osób chorych.

Ten przykład odsłania ograniczenie dawniejszych, prostych rachunków na drzewku: dotychczas umieliśmy wygodnie liczyć szanse „w przód”, czyli od przyczyny do skutku (np. *„jeśli pacjent jest chory, jaka jest szansa na wynik dodatni?”*). W medycynie, kontroli jakości i filtrach antyspamowych potrzebujemy jednak dwóch potężniejszych narzędzi: wzoru na łączne prawdopodobieństwo skutku ze wszystkich możliwych przyczyn (**twierdzenie o prawdopodobieństwie całkowitym**) oraz metody „odwracania warunku”, czyli wyznaczania szansy ukrytej przyczyny na podstawie zaobserwowanego skutku (**reguła Bayesa**).

```recap
title: 'Zanim zaczniesz – przypomnij sobie fundamenty rachunku prawdopodobieństwa'
prompt: 'Dzisiejsze twierdzenia wyrastają wprost z drzewek probabilistycznych, reguły mnożenia i dodawania oraz rachunku ułamków. Wybierz kartę, aby odświeżyć wybrane zagadnienie.'
tabs:
  - label: 'Drzewka i zdarzenie przeciwne'
    text: 'W doświadczeniach wieloetapowych prawdopodobieństwo jednej ścieżki na drzewku otrzymujemy przez pomnożenie prawdopodobieństw wzdłuż jej gałęzi, a prawdopodobieństwo zdarzenia przeciwnego $B''$ spełnia równość $P(B'') = 1 - P(B)$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: 'Wróć do prawdopodobieństwa klasycznego i drzewek'
  - label: 'Reguła mnożenia i dodawania'
    text: 'Gdy zliczamy lub łączymy rozłączne warianty (sytuacje, które nie mogą zajść jednocześnie), dodajemy ich udziały. Gdy przechodzimy przez kolejne etapy tego samego wyboru, mnożymy odpowiadające im czynniki.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: 'Wróć do reguły mnożenia i dodawania'
  - label: 'Ułamki piętrowe i kolejność działań'
    text: 'W regule Bayesa często dzielimy ułamek przez sumę ułamków. Pomnożenie licznika i mianownika całego ułamka piętrowego przez wspólną potęgę liczby $10$ lub wspólny mianownik natychmiast upraszcza obliczenia bez błędów zaokrągleń.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: 'Wróć do kolejności działań i ułamków'
  - label: 'Jak to się łączy z dzisiejszym tematem?'
    text: 'Z poprzedniej lekcji wiesz już, że prawdopodobieństwo warunkowe zdarzenia $A$ pod warunkiem zajścia zdarzenia $B$ wynosi $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, skąd wynika wzór iloczynowy $P(A \cap B) = P(B) \cdot P(A \mid B)$. Dzisiaj połączysz ten wzór z podziałem przestrzeni $\Omega$ na rozłączne przyczyny, otrzymując twierdzenie o prawdopodobieństwie całkowitym i regułę Bayesa.'
```

## Rozbicie przestrzeni zdarzeń i twierdzenie o prawdopodobieństwie całkowitym

Zanim zapiszemy ogólne twierdzenie, zobaczmy prosty problem przemysłowy. W fabryce elektroniki procesory wytwarzają dwie maszyny: maszyna $M_1$ produkuje $60\%$ wszystkich układów (przy czym $2\%$ układów z maszyny $M_1$ ma wadę), a maszyna $M_2$ produkuje pozostałe $40\%$ układów (przy czym $5\%$ układów z maszyny $M_2$ ma wadę). Każdy gotowy procesor pochodzi **dokładnie z jednej** maszyny – nie może powstać jednocześnie na obu maszynach ani „znikąd”.

W języku teorii prawdopodobieństwa mówimy, że zdarzenia $M_1$ i $M_2$ tworzą **rozbicie przestrzeni zdarzeń elementarnych $\Omega$** (nazywane także **zupełnym układem zdarzeń** lub układem hipotez). Dlaczego w definicji tego pojęcia wymagamy aż trzech warunków?

1. **Parami rozłączne ($B_i \cap B_j = \emptyset$ dla $i \neq j$):** gdyby dwa zdarzenia $B_i$ i $B_j$ mogły zajść jednocześnie, ich suma prawdopodobieństw policzyłaby część wspólną podwójnie.
2. **Wyczerpujące całą przestrzeń ($B_1 \cup B_2 \cup \dots \cup B_n = \Omega$):** gdyby istniały wyniki spoza tych zdarzeń, nasz rachunek pominąłby część sposobów zajścia badanego zdarzenia $A$.
3. **Dodatnie prawdopodobieństwa ($P(B_i) > 0$):** prawdopodobieństwo warunkowe $P(A \mid B_i)$ ma w mianowniku liczbę $P(B_i)$, więc nie wolno dzielić przez zero.

```callout
kind: definicja
title: 'Rozbicie przestrzeni i twierdzenie o prawdopodobieństwie całkowitym'
text: |
  Zdarzenia $B_1, B_2, \dots, B_n \subseteq \Omega$ tworzą **rozbicie przestrzeni $\Omega$** (zupełny układ zdarzeń), jeśli są parami rozłączne ($B_i \cap B_j = \emptyset$ dla $i \neq j$), ich suma jest równa całej przestrzeni ($B_1 \cup B_2 \cup \dots \cup B_n = \Omega$) oraz każde z tych zdarzeń ma dodatnie prawdopodobieństwo ($P(B_i) > 0$).

  Wówczas dla dowolnego zdarzenia $A \subseteq \Omega$ zachodzi **twierdzenie o prawdopodobieństwie całkowitym**:

  $$
  P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \dots + P(B_n) \cdot P(A \mid B_n)
  $$

  Z użyciem symbolu sumy $\Sigma$ zapisujemy ten sam wzór zwięźle jako:

  $$
  P(A) = \sum_{i = 1}^{n} P(B_i) \cdot P(A \mid B_i)
  $$
```

Skąd bierze się ten wzór i dlaczego nie trzeba go uczyć się na pamięć jak magicznej zaklętej formuły? Prześledź krótkie, w pełni ścisłe wyprowadzenie – dokładnie ten sam mechanizm daje za chwilę również regułę Bayesa.

```derivation
title: 'Wyprowadzenie twierdzenia o prawdopodobieństwie całkowitym i reguły Bayesa'
intro: 'Niech zdarzenia $B_1, B_2, \dots, B_n$ tworzą rozbicie przestrzeni $\Omega$, a $A \subseteq \Omega$ będzie dowolnym zdarzeniem. Rozkładamy zbiór $A$ na rozłączne kawałki odpowiadające kolejnym hipotezom $B_i$.'
steps:
  - label: 'Krok 1 – Przecięcie zdarzenia A z całą przestrzenią Ω'
    text: 'Ponieważ zdarzenie $A$ jest podzbiorem przestrzeni $\Omega$, a suma rozłącznych zdarzeń $B_1, \dots, B_n$ wypełnia całą przestrzeń $\Omega$, możemy zapisać zdarzenie $A$ jako sumę iloczynów.'
    eq: 'A = (A \cap B_1) \cup (A \cap B_2) \cup \dots \cup (A \cap B_n)'
    op: 'Przechodzimy od sumy rozłącznych zbiorów do sumy ich prawdopodobieństw'
    why: 'Zdarzenia $B_1, \dots, B_n$ są parami rozłączne, więc mniejsze podzbiory $A \cap B_1, \dots, A \cap B_n$ również są parami rozłączne. Prawdopodobieństwo sumy zdarzeń parami rozłącznych jest równe sumie ich prawdopodobieństw.'
  - label: 'Krok 2 – Addytywność prawdopodobieństwa dla rozłącznych składowych'
    eq: 'P(A) = \sum_{i = 1}^{n} P(A \cap B_i)'
    op: 'Zastępujemy każdy składnik $P(A \cap B_i)$ wyrażeniem $P(B_i) \cdot P(A \mid B_i)$'
    why: 'Z definicji prawdopodobieństwa warunkowego $P(A \mid B_i) = \frac{P(A \cap B_i)}{P(B_i)}$ (dla $P(B_i) > 0$) po pomnożeniu przez $P(B_i)$ otrzymujemy równość $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$.'
  - label: 'Krok 3 – Twierdzenie o prawdopodobieństwie całkowitym'
    eq: 'P(A) = \sum_{i = 1}^{n} P(B_i) \cdot P(A \mid B_i)'
    note: 'Ten wynik kończy dowód twierdzenia o prawdopodobieństwie całkowitym. Teraz przy dodatkowym założeniu $P(A) > 0$ wyprowadzamy regułę Bayesa dla ustalonej hipotezy $B_k$.'
    op: 'Zapisujemy definicję prawdopodobieństwa warunkowego $P(B_k \mid A)$'
    why: 'Szukamy prawdopodobieństwa przyczyny $B_k$ pod warunkiem zaobserwowania zdarzenia $A$, więc dzielimy część wspólną $P(B_k \cap A)$ przez prawdopodobieństwo warunku $P(A)$.'
  - label: 'Krok 4 – Definicja odwróconego prawdopodobieństwa warunkowego'
    eq: 'P(B_k \mid A) = \frac{P(B_k \cap A)}{P(A)}'
    op: 'Podstawiamy w liczniku $P(B_k \cap A) = P(B_k) \cdot P(A \mid B_k)$, a w mianowniku wzór z Kroku 3'
    why: 'Ponieważ iloczyn zbiorów jest przemienny ($B_k \cap A = A \cap B_k$), wyrażamy zarówno licznik, jak i mianownik wyłącznie przez znane prawdopodobieństwa bazowe $P(B_i)$ oraz warunkowe $P(A \mid B_i)$.'
  - label: 'Krok 5 – Reguła Bayesa dla k-tej hipotezy'
    eq: 'P(B_k \mid A) = \frac{P(B_k) \cdot P(A \mid B_k)}{\sum_{i = 1}^{n} P(B_i) \cdot P(A \mid B_i)}'
result: 'Twierdzenie o prawdopodobieństwie całkowitym sumuje wkłady wszystkich ścieżek prowadzących do zdarzenia $A$, a reguła Bayesa dzieli wkład jednej wybranej ścieżki $B_k \to A$ przez sumę wszystkich ścieżek kończących się zdarzeniem $A$.'
```

## Reguła Bayesa – odwracanie warunku i aktualizacja wiedzy

Spójrz na Krok 5 powyższego wyprowadzenia. Intuicyjnie reguła Bayesa ma bajecznie prosty sens geometryczny na drzewku probabilistycznym:

- **Prawdopodobieństwo *a priori*** $P(B_k)$ opisuje naszą wiedzę o szansie hipotezy $B_k$ **zanim** zaobserwowaliśmy nowy fakt $A$.
- **Prawdopodobieństwo *a posteriori*** $P(B_k \mid A)$ opisuje zaktualizowaną szansę hipotezy $B_k$ **po** zaobserwowaniu faktu $A$.
- Wartość $P(B_k \mid A)$ to po prostu ułamek, jaki wkład jednej ścieżki $P(B_k) \cdot P(A \mid B_k)$ stanowi w całej sumie wszystkich ścieżek prowadzących do zdarzenia $A$.

```callout
kind: uwaga
title: 'Najgroźniejsza pułapka – mylenie P(A | B) z P(B | A)'
text: |
  Prawdopodobieństwo warunkowe **nie jest symetryczne**: w ogólności $P(A \mid B) \neq P(B \mid A)$.

  W przykładzie z testem medycznym:
  - $P(+ \mid C) = 99\%$ odpowiada na pytanie: *„Jeśli pacjent jest chory, jaka jest szansa na dodatni test?”*
  - $P(C \mid +) = 50\%$ odpowiada na zupełnie inne pytanie: *„Jeśli test wyszedł dodatni, jaka jest szansa, że pacjent jest chory?”*

  Mylenie tych dwóch wielkości jest tak powszechne w sądach i mediach, że zyskało własną nazwę – **błąd prokuratora** (na przykład mylenie prawdopodobieństwa, że niewinna osoba ma przypadkowo zgodny ślad, z prawdopodobieństwem, że posiadacz zgodnego śladu jest niewinny).
```

Zastosujmy teraz formalnie twierdzenie o prawdopodobieństwie całkowitym oraz regułę Bayesa do naszego wstępnego problemu medycznego, aby potwierdzić wynik $50\%$ bez tworzenia tabeli dla $10\,000$ pacjentów.

```derivation
title: 'Przykład 1 – Formalna analiza testu medycznego o czułości i swoistości 99%'
intro: 'Niech $C$ oznacza zdarzenie „wylosowana osoba jest chora”, $C''$ – zdarzenie przeciwne „wylosowana osoba jest zdrowa”, a $T$ – zdarzenie „wynik testu jest dodatni”. Dane: $P(C) = 0{,}01$, $P(T \mid C) = 0{,}99$ oraz $P(T'' \mid C'') = 0{,}99$.'
steps:
  - label: 'Krok 1 – Ustalenie pełnego rozbicia i brakujących prawdopodobieństw'
    text: 'Zdarzenia $C$ i $C''$ tworzą rozbicie przestrzeni $\Omega$ (każda badana osoba jest albo chora, albo zdrowa). Obliczamy prawdopodobieństwo bycia zdrowym oraz prawdopodobieństwo wyniku fałszywie dodatniego u osoby zdrowej.'
    eq: 'P(C'') = 1 - 0{,}01 = 0{,}99 \qquad \text{oraz} \qquad P(T \mid C'') = 1 - 0{,}99 = 0{,}01'
    op: 'Stosujemy twierdzenie o prawdopodobieństwie całkowitym dla zdarzenia $T$'
    why: 'Zdarzenie $T$ (wynik dodatni) może zajść dokładnie na dwa rozłączne sposoby: u osoby chorej albo u osoby zdrowej.'
  - label: 'Krok 2 – Podstawienie danych do wzoru na prawdopodobieństwo całkowite P(T)'
    eq: 'P(T) = P(C) \cdot P(T \mid C) + P(C'') \cdot P(T \mid C'')'
    op: 'Wstawiamy konkretne wartości liczbowe dla obu ścieżek'
    why: 'Oba iloczyny reprezentują odpowiednio udział prawdziwie dodatnich oraz fałszywie dodatnich wyników w całej populacji.'
  - label: 'Krok 3 – Obliczenie prawdopodobieństwa całkowitego wyniku dodatniego'
    eq: 'P(T) = 0{,}01 \cdot 0{,}99 + 0{,}99 \cdot 0{,}01'
    op: 'Obliczamy oba iloczyny ($0{,}0099$) i dodajemy je do siebie'
    why: 'Zauważamy, że oba składniki są sobie równe – to matematyczny zapis faktu z naszej tabeli dla $10\,000$ osób.'
  - label: 'Krok 4 – Wartość całkowitego prawdopodobieństwa P(T)'
    eq: 'P(T) = 0{,}0099 + 0{,}0099 = 0{,}0198'
    op: 'Stosujemy regułę Bayesa, aby obliczyć szukane prawdopodobieństwo $P(C \mid T)$'
    why: 'Skoro $P(T) = 0{,}0198 > 0$, dzielimy wkład ścieżki „chory i dodatni” przez całkowite prawdopodobieństwo dodatniego wyniku.'
  - label: 'Krok 5 – Podstawienie do reguły Bayesa'
    eq: 'P(C \mid T) = \frac{P(C) \cdot P(T \mid C)}{P(T)}'
    op: 'Wstawiamy wartości $0{,}0099$ do licznika oraz $0{,}0198$ do mianownika i skracamy ułamek'
    why: 'Pomnożenie licznika i mianownika przez $10\,000$ usuwa ułamki dziesiętne i daje $\frac{99}{198} = \frac{1}{2}$.'
  - label: 'Krok 6 – Prawdopodobieństwo choroby po dodatnim wyniku testu'
    eq: 'P(C \mid T) = \frac{0{,}0099}{0{,}0198} = 0{,}5'
result: 'Prawdopodobieństwo choroby po dodatnim teście przesiewowym wynosi dokładnie $0{,}5$ (czyli $50\%$). Nowa informacja podniosła szanse choroby aż pięćdziesięciokrotnie – z $1\%$ do $50\%$ – lecz nadal nie daje pewności bliskiej $99\%$.'
```

Przeanalizujmy teraz drugi, typowo maturalny przykład z **trzema** rozłącznymi źródłami produkcji, w którym reguła Bayesa służy do diagnozowania usterki.

```derivation
title: 'Przykład 2 – Trzy linie produkcyjne chipów: prawdopodobieństwo całkowite i identyfikacja źródła wady'
intro: 'Zakład wytwarza mikroukłady na trzech liniach: linia $L_1$ dostarcza $50\%$ produkcji ($2\%$ wadliwych), linia $L_2$ dostarcza $30\%$ produkcji ($4\%$ wadliwych), a linia $L_3$ dostarcza $20\%$ produkcji ($5\%$ wadliwych). Losujemy jeden gotowy układ. Obliczamy prawdopodobieństwo $P(W)$, że układ jest wadliwy, a następnie prawdopodobieństwo $P(L_2 \mid W)$, że wykryty wadliwy układ pochodzi z linii $L_2$.'
steps:
  - label: 'Krok 1 – Weryfikacja rozbicia przestrzeni na trzy linie produkcyjne'
    text: 'Każdy chip pochodzi z dokładnie jednej linii, a udziały sumują się do jedności:'
    eq: 'P(L_1) + P(L_2) + P(L_3) = 0{,}5 + 0{,}3 + 0{,}2 = 1'
    op: 'Zapisujemy twierdzenie o prawdopodobieństwie całkowitym dla zdarzenia $W$ (układ wadliwy)'
    why: 'Zdarzenia $L_1, L_2, L_3$ są parami rozłączne, mają dodatnie prawdopodobieństwa i wyczerpują całą produkcję, więc możemy zsumować trzy iloczyny.'
  - label: 'Krok 2 – Wzór na prawdopodobieństwo całkowite P(W)'
    eq: 'P(W) = P(L_1) \cdot P(W \mid L_1) + P(L_2) \cdot P(W \mid L_2) + P(L_3) \cdot P(W \mid L_3)'
    op: 'Podstawiamy dane liczbowe dla wszystkich trzech linii'
    why: 'Każdy składnik podaje odsetek całej produkcji, który powstał na danej linii i jednocześnie ma wadę.'
  - label: 'Krok 3 – Podstawienie prawdopodobieństw z treści zadania'
    eq: 'P(W) = 0{,}5 \cdot 0{,}02 + 0{,}3 \cdot 0{,}04 + 0{,}2 \cdot 0{,}05'
    op: 'Obliczamy kolejno trzy iloczyny i sumujemy je'
    why: 'Zachowujemy jednakową liczbę miejsc po przecinku ($0{,}010$, $0{,}012$, $0{,}010$), aby uniknąć błędu przy dodawaniu ułamków dziesiętnych.'
  - label: 'Krok 4 – Wartość prawdopodobieństwa całkowitego wady'
    eq: 'P(W) = 0{,}010 + 0{,}012 + 0{,}010 = 0{,}032'
    note: 'Łącznie $3{,}2\%$ wszystkich chipów z tego zakładu jest wadliwych.'
    op: 'Stosujemy regułę Bayesa do wyznaczenia $P(L_2 \mid W)$'
    why: 'Wiadomo już, że wylosowany chip jest wadliwy ($P(W) = 0{,}032 > 0$). Dzielimy udział wadliwych chipów z linii $L_2$ przez całkowity udział wadliwych chipów.'
  - label: 'Krok 5 – Podstawienie do reguły Bayesa dla drugiej linii'
    eq: 'P(L_2 \mid W) = \frac{P(L_2) \cdot P(W \mid L_2)}{P(W)}'
    op: 'Wstawiamy $0{,}012$ do licznika oraz $0{,}032$ do mianownika i skracamy przez $0{,}004$'
    why: 'Rozszerzenie ułamka przez $1000$ daje ułamek zwykły $\frac{12}{32}$, który skraca się przez $4$ do postaci nieskracalnej $\frac{3}{8}$.'
  - label: 'Krok 6 – Prawdopodobieństwo pochodzenia wadliwego chipu z drugiej linii'
    eq: 'P(L_2 \mid W) = \frac{3}{8} = 0{,}375'
result: 'Prawdopodobieństwo wylosowania wadliwego chipu wynosi $0{,}032$ ($3{,}2\%$). Jeśli układ okazał się wadliwy, prawdopodobieństwo jego pochodzenia z linii $L_2$ wzrasta z wyjściowych $30\%$ do $37{,}5\%$ (dla porównania: dla $L_1$ spada z $50\%$ do $\frac{10}{32} = 31{,}25\%$, a dla $L_3$ rośnie z $20\%$ do $\frac{10}{32} = 31{,}25\%$; suma wszystkich trzech prawdopodobieństw *a posteriori* wynosi $\frac{10 + 12 + 10}{32} = 1$).'
```

## Dobór modelu probabilistycznego, jego ograniczenia i ocena adekwatności

Sama sprawność w podstawianiu liczb do wzoru Bayesa nie wystarcza, aby mądrze rozwiązywać problemy praktyczne. W realnym świecie o sensowności wyniku decyduje to, czy **dobrany model matematyczny** odpowiada rzeczywistości i jakie ma **ograniczenia**.

Wróćmy do przykładu testu medycznego z początku lekcji i sprawdźmy trzy krytyczne ograniczenia prostego modelu:

1. **Prawdopodobieństwo *a priori* zależy od tego, kto wykonuje test.** Liczba $P(C) = 1\%$ dotyczyła *masowego badania przesiewowego* osób bez objawów. Jeśli jednak pacjent zgłasza się do lekarza z wyraźnymi objawami choroby i w tej grupie chorych jest już $20\%$ badanych ($P(C) = 0{,}2$, $P(C') = 0{,}8$), ten sam test o czułości i swoistości $99\%$ daje zupełnie inny wynik:

$$
\begin{aligned}
P(C \mid T) &= \frac{0{,}2 \cdot 0{,}99}{0{,}2 \cdot 0{,}99 + 0{,}8 \cdot 0{,}01} \\
&= \frac{0{,}198}{0{,}198 + 0{,}008} \\
&= \frac{0{,}198}{0{,}206} \approx 96{,}1\%
\end{aligned}
$$

Ten sam wynik testu niesie diametralnie różne znaczenie ($50\%$ wobec $96{,}1\%$) w zależności od kontekstu klinicznego! Zastosowanie częstości populacyjnej do pacjenta z grupy wysokiego ryzyka (lub odwrotnie) czyni model nieadekwatnym.

2. **Pułapka nieuzasadnionego założenia niezależności przy powtórzeniu testu.** Po pierwszym dodatnim wyniku lekarz zleca badanie potwierdzające. Gdybyśmy bezkrytycznie powtórzyli *dokładnie ten sam* test na tej samej próbce krwi i założyli niezależność obu testów, szansa fałszywego alarmu spadłaby pozornie do $0{,}01 \cdot 0{,}01 = 0{,}0001$. W praktyce jednak fałszywy wynik często wynika ze stałej cechy biochemicznej pacjenta (np. obecności przeciwciał reagujących krzyżowo) – wówczas identyczny test niemal na pewno znowu się pomyli! Dlatego w diagnostyce drugie badanie wykonuje się **inną metodą laboratoryjną**, aby założenie warunkowej niezależności było realistyczne.

3. **Niepewność parametrów z badań klinicznych.** Czułość $99\%$ i swoistość $99\%$ są zawsze oszacowaniami z ograniczonych prób pacjentów i mogą się różnić między grupami wiekowymi lub stadiami choroby.

Połącz symbol probabilistyczny z jego dokładnym znaczeniem w modelu diagnostycznym, aby nigdy nie pomylić kierunku warunku.

```match
title: 'Połącz zapis matematyczny z jego precyzyjnym znaczeniem w modelu testu medycznego'
pairs:
  - { left: '$P(C)$', right: 'Częstość bazowa choroby w badanej populacji (prawdopodobieństwo a priori)' }
  - { left: '$P(T \mid C)$', right: 'Czułość testu – szansa wyniku dodatniego u osoby chorej' }
  - { left: '$P(T \mid C'')$', right: 'Odsetek wyników fałszywie dodatnich wśród osób zdrowych' }
  - { left: '$P(C \mid T)$', right: 'Szansa, że osoba z dodatnim wynikiem testu jest naprawdę chora (a posteriori)' }
```

```callout
kind: zapamietaj
title: 'Cztery kroki bezbłędnego stosowania prawdopodobieństwa całkowitego i reguły Bayesa'
text: |
  1. **Nazwij precyzyjnie wszystkie zdarzenia** ($B_1, \dots, B_n$ oraz $A$) i upewnij się, że hipotezy $B_1, \dots, B_n$ są parami rozłączne i ich prawdopodobieństwa sumują się do $1$.
  2. **Odróżniaj kierunek warunku:** najpierw odczytaj prawdopodobieństwa „w przód” $P(A \mid B_i)$, a dopiero potem odwracaj je regułą Bayesa na $P(B_k \mid A)$.
  3. **Wykonaj kontrolę sensu wyniku:** każde prawdopodobieństwo *a posteriori* musi należeć do przedziału $[0, 1]$, a suma $\sum_{k = 1}^{n} P(B_k \mid A)$ dla wszystkich hipotez musi wynosić dokładnie $1$.
  4. **Oceń model w kontekście praktycznym:** sprawdź, skąd pochodzi prawdopodobieństwo *a priori* $P(B_i)$ i czy założenia o niezależności lub stałych parametrach odpowiadają rzeczywistej sytuacji.
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce – zaczynając od nazwania zdarzeń i sprawdzenia rozbicia przestrzeni $\Omega$ – a następnie porównaj swoją argumentację krok po kroku z gotowymi rozwiązaniami.

```reveal
title: 'Zadanie 1 – Losowanie kuli z dwóch urn sterowane rzutem kostką'
prompt: 'W urnie $U_1$ znajdują się $3$ kule białe i $2$ kule czarne, a w urnie $U_2$ znajduje się $1$ kula biała i $4$ kule czarne. Rzucamy jeden raz symetryczną sześcienną kostką do gry: jeśli wypadnie liczba oczek mniejsza od $3$, losujemy jedną kulę z urny $U_1$, a w przeciwnym razie losujemy jedną kulę z urny $U_2$. Oblicz: (a) prawdopodobieństwo wylosowania kuli białej, (b) prawdopodobieństwo, że kula pochodziła z urny $U_1$, jeśli wiadomo, że wylosowano kulę białą.'
hint: 'Oznacz przez $U_1$ zdarzenie „wylosowano z urny pierwszej” (wypadło $1$ lub $2$ oczka), przez $U_2$ – „wylosowano z urny drugiej” (wypadło $3, 4, 5$ lub $6$ oczek), a przez $B$ – „wylosowano kulę białą”.'
steps:
  - label: 'Krok 1 – Zdefiniowanie rozbicia przestrzeni i prawdopodobieństw bazowych'
    text: 'Liczby oczek mniejsze od $3$ to dokładnie dwa wyniki ($1$ lub $2$) spośród sześciu równoprawnych, a pozostałe cztery wyniki ($3, 4, 5, 6$) kierują losowanie do urny $U_2$. Zdarzenia $U_1$ i $U_2$ są rozłączne i wyczerpują całą przestrzeń.'
    eq: 'P(U_1) = \frac{2}{6} = \frac{1}{3} \qquad \text{oraz} \qquad P(U_2) = \frac{4}{6} = \frac{2}{3}'
    op: 'Wyznaczamy prawdopodobieństwa warunkowe wylosowania kuli białej z każdej urny osobno'
    why: 'W obu urnach znajduje się po $5$ kul; w urnie $U_1$ są $3$ kule białe, a w urnie $U_2$ jest $1$ kula biała.'
  - label: 'Krok 2 – Prawdopodobieństwa warunkowe wylosowania kuli białej'
    eq: 'P(B \mid U_1) = \frac{3}{5} \qquad \text{oraz} \qquad P(B \mid U_2) = \frac{1}{5}'
    op: 'Zapisujemy twierdzenie o prawdopodobieństwie całkowitym dla zdarzenia $B$'
    why: 'Kula biała może zostać wylosowana z urny $U_1$ albo z urny $U_2$, a oba te przypadki wykluczają się wzajemnie.'
  - label: 'Krok 3 – Podstawienie do wzoru na prawdopodobieństwo całkowite P(B)'
    eq: 'P(B) = \frac{1}{3} \cdot \frac{3}{5} + \frac{2}{3} \cdot \frac{1}{5}'
    op: 'Mnożymy ułamki w obu składnikach i dodajemy je przy wspólnym mianowniku $15$'
    why: 'Zostawienie mianownika $15$ przed końcowym skróceniem ułatwia natychmiastowe dodanie liczników $3 + 2 = 5$.'
  - label: 'Krok 4 – Suma ułamków i skrócenie wyniku'
    eq: 'P(B) = \frac{3}{15} + \frac{2}{15} = \frac{5}{15} = \frac{1}{3}'
    op: 'Stosujemy regułę Bayesa, aby wyznaczyć szukane prawdopodobieństwo $P(U_1 \mid B)$'
    why: 'Wiedza o tym, że wylosowana kula jest biała, pozwala podzielić udział ścieżki $U_1 \to B$ przez łączne prawdopodobieństwo $P(B)$; wygodnie użyć jego postaci sprzed skrócenia ($\frac{5}{15}$), aby wspólnie skrócić mianownik $15$.'
  - label: 'Krok 5 – Podstawienie do reguły Bayesa'
    eq: 'P(U_1 \mid B) = \frac{\frac{3}{15}}{\frac{5}{15}}'
    op: 'Skracamy wspólny mianownik $15$ w ułamku piętrowym'
    why: 'Dzielenie dwóch ułamków o tym samym mianowniku $15$ sprowadza się do ilorazu ich liczników.'
  - label: 'Krok 6 – Wynik końcowy z reguły Bayesa'
    eq: 'P(U_1 \mid B) = \frac{3}{5} = 0{,}6'
result: 'Prawdopodobieństwo wylosowania kuli białej wynosi $\frac{1}{3}$. Jeśli wiadomo, że wylosowano kulę białą, prawdopodobieństwo pochodzenia tej kuli z urny $U_1$ wynosi $\frac{3}{5}$ (czyli $60\%$ – rośnie prawie dwukrotnie względem wyjściowych $\frac{1}{3}$, ponieważ urna $U_1$ jest bogatsza w kule białe).'
```

```reveal
title: 'Zadanie 2 – Filtr antyspamowy jako model bayesowski i analiza jego ograniczeń'
prompt: 'W pewnej skrzynce pocztowej $20\%$ przychodzących wiadomości stanowi spam ($S$), a $80\%$ to wiadomości zwykłe ($S''$). Fraza „pilna nagroda” ($F$) pojawia się w $75\%$ wiadomości będących spamem oraz w $5\%$ wiadomości zwykłych. (a) Oblicz prawdopodobieństwo, że losowa wiadomość zawiera frazę „pilna nagroda”. (b) Oblicz prawdopodobieństwo, że wiadomość zawierająca tę frazę jest spamem. (c) Wskaż jedno istotne ograniczenie takiego modelu filtru antyspamowego.'
hint: 'Zapisz dane w postaci ułamków dziesiętnych: $P(S) = 0{,}2$, $P(S'') = 0{,}8$, $P(F \mid S) = 0{,}75$, $P(F \mid S'') = 0{,}05$. Następnie policz kolejno $P(F)$ oraz $P(S \mid F)$ i sprawdź również odsetek niesłusznie zablokowanych zwykłych wiadomości $P(S'' \mid F)$.'
steps:
  - label: 'Krok 1 – Zapis danych modelu i weryfikacja rozbicia przestrzeni'
    text: 'Każda wiadomość jest albo spamem ($S$), albo wiadomością zwykłą ($S''$), więc $P(S) + P(S'') = 0{,}2 + 0{,}8 = 1$.'
    eq: 'P(F \mid S) = 0{,}75 \qquad \text{oraz} \qquad P(F \mid S'') = 0{,}05'
    op: 'Zapisujemy twierdzenie o prawdopodobieństwie całkowitym dla zdarzenia $F$'
    why: 'Chcemy wyznaczyć całkowity odsetek wiadomości w skrzynce zawierających frazę „pilna nagroda”.'
  - label: 'Krok 2 – Podstawienie do wzoru na prawdopodobieństwo całkowite P(F)'
    eq: 'P(F) = 0{,}2 \cdot 0{,}75 + 0{,}8 \cdot 0{,}05'
    op: 'Obliczamy oba iloczyny ($0{,}15$ oraz $0{,}04$) i dodajemy je'
    why: 'Składnik $0{,}15$ to udział spamu z badaną frazą, a składnik $0{,}04$ to udział zwykłych wiadomości z tą frazą.'
  - label: 'Krok 3 – Całkowite prawdopodobieństwo pojawienia się frazy'
    eq: 'P(F) = 0{,}15 + 0{,}04 = 0{,}19'
    op: 'Stosujemy regułę Bayesa do obliczenia prawdopodobieństwa $P(S \mid F)$'
    why: 'Filtr widzi już obecność frazy $F$ i potrzebuje prawdopodobieństwa *a posteriori*, że ta konkretna wiadomość jest spamem.'
  - label: 'Krok 4 – Podstawienie do reguły Bayesa'
    eq: 'P(S \mid F) = \frac{0{,}2 \cdot 0{,}75}{0{,}19} = \frac{0{,}15}{0{,}19}'
    op: 'Mnożymy licznik i mianownik przez $100$ i wyznaczamy przybliżenie procentowe'
    why: 'Otrzymujemy dokładny ułamek nieskracalny oraz czytelny wynik procentowy do oceny adekwatności filtru.'
  - label: 'Krok 5 – Prawdopodobieństwo a posteriori bycia spamem'
    eq: 'P(S \mid F) = \frac{15}{19} \approx 0{,}789 = 78{,}9\%'
    note: 'Jednocześnie prawdopodobieństwo, że wiadomość z tą frazą jest zwykłą pocztą, wynosi $P(S'' \mid F) = \frac{4}{19}$ (ok. $21{,}1\%$) – ponad co piąta wiadomość z tą frazą jest zwykłą, wartościową pocztą!'
result: 'Fraza „pilna nagroda” pojawia się w $19\%$ wiadomości, a prawdopodobieństwo, że zawierająca ją wiadomość jest spamem, wynosi $\frac{15}{19} \approx 78{,}9\%$. **Ograniczenia modelu:** oparcie decyzji na jednej frazie sprawia, że aż ok. $21{,}1\%$ (ponad co piąta!) spośród wiadomości zatrzymanych przez filtr będzie w rzeczywistości zwykłą, wartościową pocztą (np. informacjami o konkursach szkolnych); ponadto rozsyłający spam szybko zmieniają słownictwo, więc stałe parametry historyczne modelu szybko się dezaktualizują i trzeba uwzględniać wiele cech wiadomości naraz.'
```

```reveal
title: 'Zadanie 3 – Dwuetapowe losowanie z przełożeniem kuli między urnami'
prompt: 'W pierwszej urnie znajdują się $4$ kule białe i $2$ kule czarne, a w drugiej urnie są $3$ kule białe i $3$ kule czarne. Z pierwszej urny losujemy jedną kulę i bez oglądania przekładamy ją do drugiej urny, a następnie losujemy jedną kulę z drugiej urny. Oblicz: (a) prawdopodobieństwo, że kula wylosowana z drugiej urny jest biała, (b) prawdopodobieństwo, że z pierwszej urny przełożono kulę czarną, pod warunkiem że z drugiej urny wylosowano kulę białą.'
hint: 'Skład drugiej urny zależy od koloru kuli przełożonej z pierwszej urny! Utwórz rozbicie przestrzeni z dwóch zdarzeń: $B_1$ (z pierwszej urny przełożono kulę białą) oraz $C_1$ (z pierwszej urny przełożono kulę czarną). Po przełożeniu w drugiej urnie znajduje się już $7$ kul.'
steps:
  - label: 'Krok 1 – Prawdopodobieństwa koloru kuli przekładanej z pierwszej urny'
    text: 'W pierwszej urnie jest łącznie $4 + 2 = 6$ kul. Zdarzenia $B_1$ (przełożono białą) i $C_1$ (przełożono czarną) są rozłączne i wyczerpują wszystkie możliwości pierwszego etapu.'
    eq: 'P(B_1) = \frac{4}{6} = \frac{2}{3} \qquad \text{oraz} \qquad P(C_1) = \frac{2}{6} = \frac{1}{3}'
    op: 'Ustalamy skład drugiej urny po przełożeniu i wyznaczamy prawdopodobieństwa warunkowe zdarzenia $B_2$ (biała z drugiej urny)'
    why: 'Po dołożeniu jednej kuli w drugiej urnie jest $7$ kul: w przypadku $B_1$ są tam $4$ kule białe i $3$ czarne, a w przypadku $C_1$ są $3$ białe i $4$ czarne.'
  - label: 'Krok 2 – Prawdopodobieństwa warunkowe w drugim losowaniu'
    eq: 'P(B_2 \mid B_1) = \frac{4}{7} \qquad \text{oraz} \qquad P(B_2 \mid C_1) = \frac{3}{7}'
    op: 'Zapisujemy twierdzenie o prawdopodobieństwie całkowitym dla zdarzenia $B_2$'
    why: 'Łączymy oba rozłączne scenariusze pierwszego etapu, aby otrzymać całkowitą szansę wylosowania białej kuli w drugim etapie.'
  - label: 'Krok 3 – Podstawienie do wzoru na prawdopodobieństwo całkowite'
    eq: 'P(B_2) = \frac{2}{3} \cdot \frac{4}{7} + \frac{1}{3} \cdot \frac{3}{7}'
    op: 'Wykonujemy mnożenia i dodajemy ułamki o wspólnym mianowniku $21$'
    why: 'Nie skracamy drugiego iloczynu przed dodaniem, ponieważ wspólny mianownik $21$ pozwala od razu zsumować liczniki $8 + 3$.'
  - label: 'Krok 4 – Wartość prawdopodobieństwa całkowitego w drugim etapie'
    eq: 'P(B_2) = \frac{8}{21} + \frac{3}{21} = \frac{11}{21}'
    op: 'Stosujemy regułę Bayesa, aby obliczyć prawdopodobieństwo $P(C_1 \mid B_2)$'
    why: 'Pytamy o zdarzenie z pierwszego etapu ($C_1$) na podstawie obserwowanego wyniku drugiego etapu ($B_2$), więc dzielimy udział ścieżki $C_1 \to B_2$ przez $P(B_2)$.'
  - label: 'Krok 5 – Podstawienie do reguły Bayesa'
    eq: 'P(C_1 \mid B_2) = \frac{P(C_1) \cdot P(B_2 \mid C_1)}{P(B_2)} = \frac{\frac{3}{21}}{\frac{11}{21}}'
    op: 'Skracamy wspólny mianownik $21$ w liczniku i mianowniku'
    why: 'Otrzymujemy od razu dokładny ułamek nieskracalny.'
  - label: 'Krok 6 – Szukane prawdopodobieństwo a posteriori'
    eq: 'P(C_1 \mid B_2) = \frac{3}{11}'
result: 'Prawdopodobieństwo wylosowania kuli białej z drugiej urny wynosi $\frac{11}{21}$. Jeśli z drugiej urny wylosowano kulę białą, prawdopodobieństwo, że z pierwszej urny przełożono wcześniej kulę czarną, wynosi $\frac{3}{11}$ (spada z wyjściowej wartości $\frac{1}{3} \approx 33{,}3\%$ do ok. $27{,}3\%$).'
```

## Sprawdź się

```quiz
title: 'Prawdopodobieństwo całkowite, reguła Bayesa i analiza modeli'
questions:
  - question: 'Który zestaw warunków muszą spełniać zdarzenia $B_1, B_2, B_3 \subseteq \Omega$, aby można było zastosować dla nich twierdzenie o prawdopodobieństwie całkowitym?'
    options:
      - text: 'Zdarzenia $B_1, B_2, B_3$ muszą być niezależne i mieć jednakowe prawdopodobieństwa równe $\frac{1}{3}$.'
        feedback: 'Hipotezy w rozbiciu przestrzeni nie muszą być równoprawdopodobne (np. $1\%$ i $99\%$) ani niezależne – przeciwnie, zdarzenia rozłączne o dodatnich prawdopodobieństwach są zależne.'
      - text: 'Zdarzenia $B_1, B_2, B_3$ muszą być parami rozłączne, ich suma musi być równa całej przestrzeni $\Omega$, a prawdopodobieństwo każdego z tych zdarzeń musi być dodatnie.'
        correct: true
      - text: 'Wystarczy, aby suma prawdopodobieństw $P(B_1) + P(B_2) + P(B_3)$ była równa $1$, nawet jeśli zdarzenia $B_1$ i $B_2$ mają wspólną część.'
        feedback: 'Jeśli dwa zdarzenia mają niepustą część wspólną, to przy sumowaniu $P(A \cap B_i)$ wspólne wyniki zostałyby policzone dwukrotnie.'
      - text: 'Wszystkie prawdopodobieństwa warunkowe $P(A \mid B_i)$ muszą sumować się do $1$.'
        feedback: 'Do $1$ sumują się prawdopodobieństwa bazowe $P(B_i)$ (a także prawdopodobieństwa a posteriori $P(B_i \mid A)$), natomiast liczby $P(A \mid B_i)$ mogą wynosić np. po $0{,}02$ na każdej gałęzi.'
    explanation: |
      Aby twierdzenie o prawdopodobieństwie całkowitym działało bez pomijania lub podwójnego liczenia wyników, zdarzenia $B_1, B_2, B_3$ muszą tworzyć rozbicie przestrzeni $\Omega$: być parami rozłączne ($B_i \cap B_j = \emptyset$ dla $i \neq j$), sumować się do $\Omega$ oraz spełniać warunek $P(B_i) > 0$ (aby istniały prawdopodobieństwa warunkowe $P(A \mid B_i)$).
  - question: 'Sklep zamawia żarówki u dwóch dostawców: dostawca $D_1$ dostarcza $40\%$ partii (z czego $5\%$ żarówek jest wadliwych), a dostawca $D_2$ dostarcza $60\%$ partii (z czego $10\%$ żarówek jest wadliwych). Jakie jest całkowite prawdopodobieństwo, że losowo wybrana żarówka z tego sklepu będzie wadliwa?'
    options:
      - text: '$15\%$'
        feedback: 'Nie wolno dodawać odsetków wadliwości $5\% + 10\%$ – każdy dostawca odpowiada tylko za swoją część dostawy.'
      - text: '$7{,}5\%$'
        feedback: 'Zwykła średnia arytmetyczna $\frac{5\% + 10\%}{2}$ byłaby poprawna wyłącznie wtedy, gdyby obaj dostawcy dostarczali po równe $50\%$ żarówek.'
      - text: '$6\%$'
        feedback: 'Liczba $6\%$ to jedynie wkład samego dostawcy $D_2$ ($0{,}6 \cdot 0{,}10 = 0{,}06$) – pominięto wadliwe żarówki od dostawcy $D_1$.'
      - text: '$8\%$'
        correct: true
    explanation: |
      Oznaczmy przez $W$ zdarzenie „wylosowana żarówka jest wadliwa”. Zdarzenia $D_1$ i $D_2$ tworzą rozbicie przestrzeni, więc stosujemy twierdzenie o prawdopodobieństwie całkowitym:

      $$
      P(W) = P(D_1) \cdot P(W \mid D_1) + P(D_2) \cdot P(W \mid D_2)
      $$

      Podstawiamy dane liczbowe ($0{,}4$, $0{,}05$ oraz $0{,}6$, $0{,}10$):

      $$
      P(W) = 0{,}4 \cdot 0{,}05 + 0{,}6 \cdot 0{,}10
      $$

      Obliczamy oba iloczyny i dodajemy je:

      $$
      P(W) = 0{,}02 + 0{,}06 = 0{,}08
      $$

      Zatem prawdopodobieństwo wylosowania wadliwej żarówki wynosi $8\%$.
  - question: 'Mamy dwie jednakowe szkatułki $K_1$ i $K_2$. W szkatułce $K_1$ jest $1$ moneta złota i $1$ srebrna, a w szkatułce $K_2$ jest $1$ moneta złota i $3$ srebrne. Losujemy jedną szkatułkę (każdą z prawdopodobieństwem $\frac{1}{2}$), a potem wyciągamy z niej jedną monetę. Okazało się, że wylosowana moneta jest złota. Jakie jest prawdopodobieństwo, że pochodziła ze szkatułki $K_1$?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Liczba $\frac{1}{2}$ to prawdopodobieństwo a priori wyboru szkatułki $K_1$ przed wylosowaniem monety. Skoro w $K_1$ udział złotych monet jest dwukrotnie wyższy niż w $K_2$, szansa pochodzenia z $K_1$ musi wzrosnąć powyżej $\frac{1}{2}$.'
      - text: '$\frac{3}{8}$'
        feedback: 'Liczba $\frac{3}{8}$ to całkowite prawdopodobieństwo wylosowania złotej monety $P(Z)$, czyli mianownik we wzorze Bayesa – nie końcowe prawdopodobieństwo $P(K_1 \mid Z)$.'
      - text: '$\frac{1}{4}$'
        feedback: 'Liczba $\frac{1}{4}$ to prawdopodobieństwo jednoczesnego wyboru szkatułki $K_1$ i złotej monety $P(K_1 \cap Z)$, czyli sam licznik we wzorze Bayesa.'
    explanation: |
      Oznaczmy przez $Z$ zdarzenie „wylosowano monetę złotą”. Mamy $P(K_1) = \frac{1}{2}$, $P(K_2) = \frac{1}{2}$, $P(Z \mid K_1) = \frac{1}{2}$ oraz $P(Z \mid K_2) = \frac{1}{4}$. Najpierw obliczamy prawdopodobieństwo całkowite $P(Z)$:

      $$
      P(Z) = \frac{1}{2} \cdot \frac{1}{2} + \frac{1}{2} \cdot \frac{1}{4}
      $$

      $$
      P(Z) = \frac{1}{4} + \frac{1}{8} = \frac{3}{8}
      $$

      Teraz stosujemy regułę Bayesa dla zdarzenia $K_1$ pod warunkiem $Z$:

      $$
      P(K_1 \mid Z) = \frac{\frac{1}{2} \cdot \frac{1}{2}}{\frac{3}{8}}
      $$

      $$
      P(K_1 \mid Z) = \frac{\frac{1}{4}}{\frac{3}{8}}
      $$

      $$
      P(K_1 \mid Z) = \frac{1}{4} \cdot \frac{8}{3} = \frac{2}{3}
      $$
  - question: 'Pacjent z badania przesiewowego otrzymał wynik dodatni szybkiego testu o odsetku fałszywych alarmów $1\%$. Ktoś proponuje: *„Powtórzmy dokładnie ten sam test na tej samej próbce krwi – jeśli znów wyjdzie dodatni, szansa fałszywego alarmu u osoby zdrowej spadnie do $0{,}01 \cdot 0{,}01 = 0{,}01\%$”*. Dlaczego takie rozumowanie jest wątpliwe z punktu widzenia oceny ograniczeń modelu?'
    options:
      - text: 'Ponieważ w regule Bayesa nigdy nie wolno wykonywać drugiego testu po pierwszym teście.'
        feedback: 'Sekwencyjna aktualizacja bayesowska jest w pełni poprawna i powszechna w medycynie, o ile drugi test jest odpowiednio dobrany i prawidłowo modelujemy zależność między wynikami.'
      - text: 'Ponieważ iloczyn $0{,}01 \cdot 0{,}01$ wynosi $0{,}001$, a nie $0{,}0001$.'
        feedback: 'Iloczyn $0{,}01 \cdot 0{,}01$ wynosi dokładnie $0{,}0001$ (czyli $0{,}01\%$), więc samo mnożenie jest poprawne – problem leży w ukrytym założeniu modelu.'
      - text: 'Ponieważ mnożenie $0{,}01 \cdot 0{,}01$ zakłada warunkową niezależność obu testów, tymczasem powtórzenie tego samego testu na tej samej próbce może powielać tę samą przyczynę błędu (np. reakcję krzyżową we krwi pacjenta).'
        correct: true
      - text: 'Ponieważ po pierwszym teście częstość bazowa choroby w całej populacji ulega natychmiastowej zmianie.'
        feedback: 'Częstość choroby w populacji nie zmienia się od wykonania testu – zmienia się jedynie nasza wiedza o konkretnym pacjencie (prawdopodobieństwo a posteriori).'
    explanation: |
      Pomnożenie prawdopodobieństw błędu $0{,}01 \cdot 0{,}01$ jest matematycznie uprawnione tylko wtedy, gdy oba wyniki są niezależne pod warunkiem, że pacjent jest zdrowy. Dla tego samego testu na tej samej próbce to założenie często zawodzi, dlatego w diagnostyce jako test potwierdzający stosuje się odmienną metodę laboratoryjną.
```

## Podsumowanie

- **Rozbicie przestrzeni zdarzeń:** twierdzenie o prawdopodobieństwie całkowitym stosujesz wyłącznie wtedy, gdy hipotezy $B_1, \dots, B_n$ są parami rozłączne, ich suma daje całą przestrzeń $\Omega$, a prawdopodobieństwo każdej hipotezy jest dodatnie.
- **Prawdopodobieństwo całkowite:** prawdopodobieństwo zdarzenia $A$ jest średnią ważoną prawdopodobieństw warunkowych $P(A \mid B_i)$ z wagami $P(B_i)$, zapisywaną jako $P(A) = \sum_{i = 1}^{n} P(B_i) \cdot P(A \mid B_i)$.
- **Reguła Bayesa odwraca warunek:** po zaobserwowaniu zdarzenia $A$ (gdy $P(A) > 0$) aktualizujesz szansę przyczyny $B_k$ wzorem $P(B_k \mid A) = \frac{P(B_k) \cdot P(A \mid B_k)}{P(A)}$, dzieląc udział jednej ścieżki przez sumę wszystkich ścieżek prowadzących do zdarzenia $A$.
- **Częstość bazowa chroni przed błędną intuicją:** w testach przesiewowych dla rzadkich chorób nawet bardzo wysoka czułość i swoistość ($99\%$) mogą dawać wiele fałszywych alarmów, ponieważ grupa osób zdrowych wielokrotnie przewyższa liczebnie grupę osób chorych.
- **Świadome modelowanie i jego granice:** adekwatność wyniku bayesowskiego zależy od poprawnie dobranego prawdopodobieństwa *a priori* dla konkretnej grupy oraz od realistycznego sprawdzenia, czy powtarzane pomiary lub cechy są rzeczywiście niezależne.
