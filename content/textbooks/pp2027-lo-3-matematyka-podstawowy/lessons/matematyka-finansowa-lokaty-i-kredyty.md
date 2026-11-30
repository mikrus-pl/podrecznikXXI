---
title: "Projekt finansowy: procent składany, lokaty, inflacja i porównywanie ofert bankowych"
kind: projekt
requirements: ["I.10", "VI.2", "S1.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego procent składany działa jak ciąg geometryczny i wyprowadzisz wzór na kapitał przy kapitalizacji $k$ razy w roku,'
  - 'obliczysz rzeczywisty zysk z lokaty z uwzględnieniem $19\%$ podatku od zysków kapitałowych (podatku Belki) naliczanego wyłącznie od odsetek,'
  - 'ocenisz realną zmianę siły nabywczej oszczędności w warunkach inflacji,'
  - 'porównasz krytycznie oferty lokat, promocyjnych kont oraz rat równych i malejących w oparciu o liczby, a nie hasła reklamowe.'
keywords: [procent składany, kapitalizacja odsetek, podatek Belki, inflacja, realna stopa zwrotu, lokata bankowa, raty równe i malejące, RRSO]
---

## Dwie skarbonki po 10 000 zł i potęga „odsetek od odsetek”

Wyobraź sobie dwie osoby, które wpłacają po $10\,000\text{ zł}$ na $20$ lat z oprocentowaniem $6\%$ w skali roku (na razie pomińmy podatki, by zobaczyć sam mechanizm):

- **Osoba A (procent prosty):** każdego roku wypłaca wypracowane odsetki ($600\text{ zł}$) i odkłada je do domowej skarbonki. Po $20$ latach ma $10\,000 + 20 \cdot 600 = 22\,000\text{ zł}$ (ciąg arytmetyczny!).
- **Osoba B (procent składany):** nie rusza odsetek – po każdym roku bank dopisuje je do kapitału (następuje **kapitalizacja odsetek**), więc w kolejnym roku $6\%$ nalicza się również od wcześniejszych odsetek!

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Procent prosty kontra składany
caption: 'Błękitne słupki – osoba A (co rok +600 zł), fioletowe – osoba B (co rok · 1,06). Kliknij słupek albo przesuń suwak lat.'
height: 460
params: { tryb: ciagi, rodzaj: oba, a1: 10000, r: 600, q: 1.06, ile: 21, od: 0, litera: K, jednostka: zł, nazwy: 'A;B', okres: rok }
controls:
  - { id: n, label: 'Lata oszczędzania', type: slider, min: 0, max: 20, step: 1, value: 0 }
steps:
  - title: Start – po 10 000 zł
    text: 'Obie osoby wpłacają $10\,000\text{ zł}$ przy $6\%$ w skali roku. Pierwszy słupek to chwila wpłaty, czyli rok $0$.'
    focus: wyraz
    state: { n: 0 }
  - title: Po roku – remis
    text: 'Po pierwszym roku obie mają $10\,600\text{ zł}$: odsetki liczone od tych samych $10\,000\text{ zł}$ to $600\text{ zł}$.'
    focus: wyraz
    state: { n: 1 }
  - title: Po 5 latach – B ucieka
    text: 'Osoba A co rok dostaje te same $600\text{ zł}$ (ciąg arytmetyczny). Osoba B dostaje $6\%$ od coraz większej kwoty – także od dawnych odsetek: $10\,000 \cdot 1{,}06^5 \approx 13\,382{,}26\text{ zł}$.'
    state: { n: 5 }
  - title: Po 20 latach
    text: 'A ma $22\,000\text{ zł}$, a B około $32\,071{,}35\text{ zł}$ – ponad $10\,000\text{ zł}$ więcej, choć obie wpłaciły tyle samo. Na końcu słupki B rosną szybciej, bo każdy jest **razy** $1{,}06$ większy od poprzedniego.'
    state: { n: 20 }
parts:
  - id: wyrazy
    name: Stan konta w kolejnych latach
    text: 'Błękitne – procent prosty ($K_n = 10\,000 + 600n$), fioletowe – procent składany ($K_n = 10\,000 \cdot 1{,}06^n$).'
  - id: wyraz
    name: Wybrany rok
    text: 'Kliknij słupek albo przesuń suwak – u góry stan obu kont i różnica.'
```

Ile uzbiera Osoba B? W każdym roku stan jej konta mnoży się przez $1{,}06$ – to czysty **ciąg geometryczny**! Po $20$ latach na jej koncie leży:

$$
K_{20} = 10\,000 \cdot (1{,}06)^{20} \approx 32\,071{,}35\text{ zł}
$$

Różnica wynosi ponad **$10\,071\text{ zł}$** – samo pozostawienie odsetek w pracy przyniosło niemal równowartość całego wkładu początkowego! Właśnie dlatego **procent składany** bywa nazywany najpotężniejszym narzędziem finansów osobistych – i działa w obie strony: pomnaża oszczędności, ale też błyskawicznie powiększa niespłacane długi.

## Głębokie dlaczego: jak kapitalizacja w ciągu roku zmienia wzór?

Co się dzieje, gdy bank dopisuje odsetki częściej niż raz w roku – na przykład co kwartał ($k = 4$ razy w roku) albo co miesiąc ($k = 12$ razy w roku)?

Uwaga na kluczową zasadę bankowości: **oprocentowanie $p\%$ podawane w ofertach niemal zawsze dotyczy skali całego roku** (w skali roku = *p.a.*, z łac. *per annum*). Jeśli bank oferuje $6\%$ rocznie z kapitalizacją kwartalną, to **nie dostajesz** $6\%$ co kwartał! W jednym kwartale dostajesz $\frac{1}{4}$ stopy rocznej, czyli $\frac{6\%}{4} = 1{,}5\%$, ale w ciągu $n$ lat kapitalizacja zachodzi $4 \cdot n$ razy!

```callout
kind: definicja
title: Wzór na procent składany (kapitał po n latach)
text: 'Jeżeli kapitał początkowy $K_0$ ulokujemy na $n$ lat przy nominalnym oprocentowaniu $p\%$ w skali roku oraz kapitalizacji odbywającej się $k$ razy w roku, to kapitał końcowy (bez podatku) wynosi $K_n = K_0 \cdot \left(1 + \frac{p}{100 \cdot k}\right)^{k \cdot n}$. Dla kapitalizacji rocznej ($k = 1$) wzór upraszcza się do $K_n = K_0 \cdot \left(1 + \frac{p}{100}\right)^n$.'
```

Sprawdźmy na konkretnej kwocie $K_0 = 10\,000\text{ zł}$ ulokowanej na $n = 2\text{ lata}$ przy $p = 6\%$ w skali roku (jeszcze bez podatku), ile zyskamy dzięki częstszej kapitalizacji:

| Rodzaj kapitalizacji | Liczba kapitalizacji w roku ($k$) | Liczba okresów ($k \cdot n$) | Stopa w jednym okresie | Kapitał końcowy $K_2$ (brutto) | Wypracowane odsetki |
|---|---|---|---|---|---|
| Roczna | $1$ | $2$ | $6\%$ | $10\,000 \cdot (1{,}06)^2 = 11\,236{,}00\text{ zł}$ | $1236{,}00\text{ zł}$ |
| Kwartalna | $4$ | $8$ | $1{,}5\%$ | $10\,000 \cdot (1{,}015)^8 \approx 11\,264{,}93\text{ zł}$ | $1264{,}93\text{ zł}$ |
| Miesięczna | $12$ | $24$ | $0{,}5\%$ | $10\,000 \cdot (1{,}005)^{24} \approx 11\,271{,}60\text{ zł}$ | $1271{,}60\text{ zł}$ |

Częstsza kapitalizacja daje więcej pieniędzy, bo odsetki szybciej zaczynają pracować na kolejne odsetki – ale cudów nie ma: przejście z kapitalizacji rocznej na miesięczną przy $10\,000\text{ zł}$ i $2$ latach dodało $35{,}60\text{ zł}$!

## Podatek Belki (19%): najczęstszy błąd i poprawne liczenie zysku netto

W Polsce od odsetek z lokat bankowych i kont oszczędnościowych pobierany jest **podatek od zysków kapitałowych** w wysokości **$19\%$** (potocznie nazywany **podatkiem Belki**).

```scene
model: matematyka/lokata-i-podatek
title: Podatek Belki – tylko od odsetek
caption: 'U góry kapitał i odsetki w prawdziwej skali, niżej odsetki w powiększeniu. Podatek (fioletowy) zabiera 19% samych odsetek – kapitał zostaje nietknięty.'
height: 460
params: { tryb: lokata }
controls:
  - { id: kapital, label: Kapitał, type: slider, min: 1000, max: 10000, step: 500, value: 10000, unit: zł }
  - { id: stopa, label: Oprocentowanie w skali roku, type: slider, min: 1, max: 8, step: 0.5, value: 6, unit: "%" }
  - { id: etap, label: Krok, type: slider, min: 0, max: 4, step: 1, value: 4 }
steps:
  - title: 'Kapitał: 10 000 zł'
    text: 'Wpłacamy $10\,000\text{ zł}$ na rok przy $6\%$ w skali roku. To nasz kapitał – wróci do nas w całości.'
    focus: kapital
    state: { kapital: 10000, stopa: 6, etap: 0 }
  - title: Odsetki brutto
    text: 'Bank dopisuje $6\%$ kapitału: $0{,}06 \cdot 10\,000 = 600\text{ zł}$. Na tle kapitału to cienki pasek, więc niżej widać go w powiększeniu.'
    focus: odsetki
    state: { kapital: 10000, stopa: 6, etap: 1 }
  - title: Podatek tylko od odsetek
    text: '$19\%$ z $600\text{ zł}$ to $114\text{ zł}$ – ta część trafia do urzędu skarbowego. Kapitału podatek nie dotyka.'
    focus: podatek
    state: { kapital: 10000, stopa: 6, etap: 2 }
  - title: Odsetki netto
    text: 'Zostaje $81\%$ odsetek: $600 \cdot 0{,}81 = 486\text{ zł}$, czyli $4{,}86\%$ kapitału – tyle wynosi oprocentowanie po podatku.'
    focus: netto
    state: { kapital: 10000, stopa: 6, etap: 3 }
  - title: Po roku
    text: '$10\,000 + 486 = 10\,486\text{ zł}$. Przy lokacie na dłużej z kapitalizacją roczną kolejny rok zaczyna się już od $10\,486\text{ zł}$ – stąd mnożnik $1{,}0486$ w każdym roku.'
    focus: rachunek
    state: { kapital: 10000, stopa: 6, etap: 4 }
parts:
  - id: kapital
    name: Kapitał
    text: 'Pieniądze wpłacone na lokatę. Wracają w całości – podatek ich nie dotyczy.'
  - id: odsetki
    name: Odsetki brutto
    text: 'Wynagrodzenie od banku: procent kapitału za dany czas, jeszcze przed podatkiem.'
  - id: podatek
    name: Podatek od zysków (19%)
    text: 'Bank pobiera $19\%$ **samych odsetek** i przekazuje je do urzędu skarbowego.'
  - id: netto
    name: Odsetki netto
    text: 'To, co zostaje: $81\%$ odsetek brutto.'
  - id: rachunek
    name: Rachunek
    text: 'Kolejne kroki: odsetki brutto, podatek, odsetki netto i kwota do wypłaty.'
```

```callout
kind: uwaga
title: Podatek 19% płacisz WYŁĄCZNIE od odsetek, nigdy od całej kwoty!
text: 'Błędem jest pomnożenie całego kapitału $K_n$ przez $0{,}81$ – wtedy straciłoby się $19\%$ własnych wpłaconych oszczędności! Bank zabiera $19\%$ wyłącznie z wypracowanego **zysku** (odsetek), więc z samych odsetek zostaje Ci $100\% - 19\% = 81\%$ (mnożnik $0{,}81$).'
```

Co więcej, bank pobiera ten podatek automatycznie **w momencie każdej kapitalizacji**. W uproszczonym modelu szkolnym (bez zaokrąglania podatku do pełnych groszy przy każdej kapitalizacji) oznacza to, że efektywna stopa procentowa w jednym okresie maleje do $0{,}81$ nominalnej stopy:

$$
K_{n,\text{netto}} = K_0 \cdot \left(1 + 0{,}81 \cdot \frac{p}{100 \cdot k}\right)^{k \cdot n}
$$

Sprawdźmy nasz przykład ($10\,000\text{ zł}$, $6\%$ w skali roku, $2\text{ lata}$) z uwzględnieniem podatku Belki:
- **Kapitalizacja roczna:** w każdym roku dopisywane jest $0{,}81 \cdot 6\% = 4{,}86\%$, więc $K_{2,\text{netto}} = 10\,000 \cdot (1{,}0486)^2 \approx 10\,995{,}62\text{ zł}$ (zysk netto: $995{,}62\text{ zł}$ zamiast $1236{,}00\text{ zł}$).
- **Kapitalizacja miesięczna:** w każdym z $24$ miesięcy dopisywane jest $0{,}81 \cdot 0{,}5\% = 0{,}405\%$, więc $K_{2,\text{netto}} = 10\,000 \cdot (1{,}00405)^{24} \approx 11\,018{,}64\text{ zł}$ (zysk netto: $1018{,}64\text{ zł}$).

## Inflacja: dlaczego na lokacie 5% można realnie stracić?

Wyobraź sobie, że dzisiaj pełny koszyk zakupów kosztuje dokładnie $1000\text{ zł}$. Zamiast go kupić, wpłacasz $1000\text{ zł}$ na roczną lokatę na **$5\%$ brutto**. Po roku:

1. **Zysk nominalny netto:** po podatku Belki dostajesz $0{,}81 \cdot 5\% = 4{,}05\%$, więc bank wypłaca Ci **$1040{,}50\text{ zł}$**. Na papierze masz o $40{,}50\text{ zł}$ więcej!
2. **Wpływ inflacji:** w tym samym roku średni poziom cen (inflacja) wzrósł o **$6\%$**. Ten sam koszyk zakupów kosztuje teraz $1000 \cdot 1{,}06 = 1060\text{ zł}$!
3. **Realna siła nabywcza:** dzielimy posiadane pieniądze przez nową cenę koszyka:

$$
\frac{1040{,}50}{1060} \approx 0{,}9816
$$

Za swoje $1040{,}50\text{ zł}$ kupisz zaledwie **$98{,}16\%$** dawnego koszyka – Twoje oszczędności straciły realnie około **$1{,}84\%$** siły nabywczej (odpowiadają kwocie $981{,}60\text{ zł}$ w ubiegłorocznych cenach)!

```callout
kind: definicja
title: Realna stopa zwrotu (zależność Fishera)
text: 'Jeśli stopa zwrotu netto z inwestycji wynosi $r_{\text{netto}}$, a inflacja w tym samym okresie wynosi $i$ (obie zapisane jako ułamki dziesiętne), to **realna stopa zwrotu** $r_{\text{real}}$ spełnia zależność $1 + r_{\text{real}} = \frac{1 + r_{\text{netto}}}{1 + i}$. Dlaczego dzielimy zamiast po prostu odjąć $r_{\text{netto}} - i$? Bo porównujemy nowy kapitał ($1 + r_{\text{netto}}$) z nowym, wyższym poziomem cen ($1 + i$) – sprawdzamy, ile dzisiejszych koszyków kupimy za wypłacone pieniądze! Aby realnie zyskiwać, oprocentowanie lokaty **po podatku** musi być wyższe niż inflacja.'
```

## Analiza prawdziwych pułapek bankowych: lokaty promocyjne i kredyty

### Pułapka 1: Krzykliwy baner „7% w skali roku!”

Porównajmy trzy typowe oferty na $10\,000\text{ zł}$ ulokowane na dokładnie $1\text{ rok}$ (po uwzględnieniu podatku Belki):

- **Oferta A:** $5{,}5\%$ w skali roku, kapitalizacja roczna $\implies 10\,000 \cdot (1 + 0{,}81 \cdot 0{,}055) = 10\,445{,}50\text{ zł}$ (zysk netto **$445{,}50\text{ zł}$**).
- **Oferta B:** $5{,}4\%$ w skali roku, kapitalizacja miesięczna $\implies 10\,000 \cdot \left(1 + \frac{0{,}81 \cdot 0{,}054}{12}\right)^{12} \approx 10\,446{,}28\text{ zł}$ (zysk netto **$446{,}28\text{ zł}$**).
- **Oferta C („Promocja 7%!”):** $7\%$ obowiązuje tylko przez pierwsze $3\text{ miesiące}$ ($\frac{3}{12}$ roku, z kapitalizacją na koniec promocji), a przez pozostałe $9\text{ miesięcy}$ oprocentowanie spada do standardowych $2\%$ (kapitalizacja na koniec okresu).
  - Po $3$ miesiącach: $10\,000 \cdot \left(1 + 0{,}81 \cdot 0{,}07 \cdot \frac{3}{12}\right) = 10\,141{,}75\text{ zł}$.
  - Po kolejnych $9$ miesiącach: $10\,141{,}75 \cdot \left(1 + 0{,}81 \cdot 0{,}02 \cdot \frac{9}{12}\right) \approx 10\,264{,}97\text{ zł}$ (zysk netto tylko **$264{,}97\text{ zł}$**!).

Zobacz, jak zwodnicze są reklamy: **Oferta B** z niższym napisem $5{,}4\%$ minimalnie wygrywa z **Ofertą A** ($5{,}5\%$) dzięki częstszej kapitalizacji, a krzykliwa „promocja $7\%$” dała aż o ponad **$180\text{ zł}$ mniej** w skali roku (dokładnie o $181{,}31\text{ zł}$ mniej niż Oferta B)!

### Pułapka 2: Raty równe czy raty malejące? I gdzie kryje się ciąg arytmetyczny?

Każda rata kredytu składa się z dwóch części: **części kapitałowej** (spłacasz pożyczoną kwotę) oraz **części odsetkowej** (wynagrodzenie banku liczone od pozostałego jeszcze długu).

Sprawdźmy kredyt $6000\text{ zł}$ na $6\text{ miesięcy}$ przy oprocentowaniu $12\%$ rocznie (czyli $1\%$ miesięcznie):

- **W ratach malejących** część kapitałowa jest stała: $\frac{6000}{6} = 1000\text{ zł}$ co miesiąc. Co miesiąc dług maleje o $1000\text{ zł}$ ($6000, 5000, 4000, 3000, 2000, 1000\text{ zł}$), więc miesięczne odsetki ($1\%$ długu) tworzą **ciąg arytmetyczny**: $60, 50, 40, 30, 20, 10\text{ zł}$!
  - Suma odsetek ze wzoru Gaussa: $S_6 = \frac{60 + 10}{2} \cdot 6 = 210{,}00\text{ zł}$.
  - Kolejne raty: $1060, 1050, 1040, 1030, 1020, 1010\text{ zł}$. Łącznie oddajesz **$6210{,}00\text{ zł}$**.
- **W ratach równych** płacisz co miesiąc identyczną kwotę $1035{,}29\text{ zł}$ (wyliczaną ze wzoru na ratę równą opartego na sumie ciągu geometrycznego). Na początku większą część raty stanowią odsetki, więc sam dług maleje wolniej niż przy ratach malejących! Łączne odsetki wynoszą ok. **$211{,}74\text{ zł}$** (łącznie oddajesz ok. $6211{,}74\text{ zł}$).

Przy krótkiej pożyczce różnica wynosi zaledwie $1{,}74\text{ zł}$, ale przy długim **kredycie hipotecznym** skala staje się ogromna! Dla kredytu $300\,000\text{ zł}$ na $20\text{ lat}$ ($240\text{ miesięcy}$) przy oprocentowaniu $6\%$ w skali roku:
- **Raty równe:** stała rata $2149{,}29\text{ zł}$, łączne odsetki ok. **$215\,830\text{ zł}$**.
- **Raty malejące:** pierwsza rata wyższa ($2750{,}00\text{ zł}$), ostatnia spada do $1256{,}25\text{ zł}$, a łączne odsetki wynoszą **$180\,750\text{ zł}$** – oszczędzasz aż około **$35\,080\text{ zł}$**!

```callout
kind: wskazowka
title: Sprawdzaj RRSO i całkowitą kwotę do zapłaty!
text: 'Hasło „kredyt $0\%$” bywa mylące, jeśli w umowie zaszyta jest prowizja przygotowawcza lub obowiązkowe ubezpieczenie. Dlatego prawo nakazuje bankom i sklepom podawać **RRSO** (Rzeczywistą Roczną Stopę Oprocentowania) – jedną liczbę procentową, która wlicza oprocentowanie, prowizje, opłaty i czas spłaty. Dwie oferty o tym samym czasie trwania i tej samej kwocie najuczciwiej porównasz właśnie przez **RRSO** oraz **całkowitą kwotę do zapłaty**.'
```

## Twój mini-projekt badawczy: audyt prawdziwych ofert finansowych

Poniżej znajduje się plan pracy projektowej (do wykonania indywidualnie albo w zespole $2$–$3$ osobowym na lekcji lub w domu z użyciem arkusza kalkulacyjnego).

```steps
title: Etapy projektu finansowego – zostań własnym analitykiem!
steps:
  - icon: 🎯
    title: 'Krok 1: Zdefiniuj cel i zbierz dane z rynku'
    text: 'Wybierz konkretną kwotę oszczędności (np. $5000\text{ zł}$ lub $10\,000\text{ zł}$) oraz horyzont czasowy ($1\text{ rok}$ lub $3\text{ lata}$). Znajdź w sieci **trzy aktualne oferty** różnych banków (np. lokatę roczną, konto oszczędnościowe z kapitalizacją miesięczną i lokatę promocyjną na $3\text{ miesiące}$). Zanotuj oprocentowanie, częstotliwość kapitalizacji, czas promocji i ewentualne opłaty za prowadzenie konta.'
  - icon: 🧮
    title: 'Krok 2: Przelicz zysk netto w arkuszu kalkulacyjnym'
    text: 'Dla każdej z trzech ofert oblicz kwotę końcową **brutto** oraz **netto** (uwzględniając $19\%$ podatek Belki przy każdej kapitalizacji oraz to, co dzieje się z pieniędzmi po wygaśnięciu promocji). Porównaj zysk netto w złotówkach.'
  - icon: 📈
    title: 'Krok 3: Zderz wynik z aktualną inflacją'
    text: 'Sprawdź najnowszy roczny wskaźnik inflacji podawany przez GUS. Oblicz **realną stopę zwrotu** dla najlepszej z wybranych ofert ze wzoru $1 + r_{\text{real}} = \frac{1 + r_{\text{netto}}}{1 + i}$ i zapisz jednoznaczny wniosek: czy siła nabywcza pieniędzy wzrosła, czy zmalała?'
  - icon: 📊
    title: 'Krok 4: Zbadaj zakup na raty i przygotuj raport'
    text: 'Wybierz dowolny produkt (np. laptop lub rower) oferowany w sklepie na raty. Sprawdź cenę przy płatności gotówką, wysokość raty, liczbę rat, prowizję i RRSO. Przygotuj krótką jednostronicową kartę rekomendacji (tabela porównawcza + $3$ najważniejsze wnioski dla klienta).'
done: Umiejętność policzenia własnych finansów chroni przed kosztownymi decyzjami przez całe dorosłe życie!
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Lokata z kapitalizacją półroczną – brutto i netto'
prompt: 'Wpłacono $5000\text{ zł}$ na $2\text{ lata}$ na lokatę oprocentowaną $4\%$ w skali roku z kapitalizacją półroczną. Oblicz stan konta po $2\text{ latach}$: a) bez uwzględniania podatku, b) z uwzględnieniem $19\%$ podatku Belki pobieranego przy każdej kapitalizacji.'
hint: 'W ciągu $2\text{ lat}$ przy kapitalizacji półrocznej ($k = 2$) nastąpią $4$ kapitalizacje. Stopa w jednym półroczu to $\frac{4\%}{2} = 2\%$.'
answer: 'Mamy $K_0 = 5000\text{ zł}$, $k = 2$, $n = 2$, czyli $k \cdot n = 4$ okresy, a stopa półroczna wynosi $2\% = 0{,}02$. a) Bez podatku: $K_2 = 5000 \cdot (1{,}02)^4 \approx 5000 \cdot 1{,}08243216 \approx 5412{,}16\text{ zł}$ (odsetki $412{,}16\text{ zł}$). b) Z podatkiem Belki: w każdym półroczu dopisywane jest $0{,}81 \cdot 0{,}02 = 0{,}0162$, więc $K_{2,\text{netto}} = 5000 \cdot (1{,}0162)^4 \approx 5331{,}96\text{ zł}$ (zysk netto $331{,}96\text{ zł}$).'
```

```reveal
title: 'Zadanie 2: Lokata 6% kontra inflacja 4%'
prompt: 'Wpłacono $20\,000\text{ zł}$ na roczną lokatę oprocentowaną $6\%$ w skali roku (z podatkiem Belki $19\%$). W tym samym roku inflacja wyniosła $4\%$. Oblicz kwotę wypłaconą przez bank oraz jej realną siłę nabywczą wyrażoną w cenach sprzed roku.'
hint: 'Najpierw policz odsetki netto ($81\%$ z $6\%$), a następnie podziel końcową kwotę przez $1{,}04$.'
answer: 'Odsetki brutto wynoszą $20\,000 \cdot 0{,}06 = 1200\text{ zł}$. Po potrąceniu $19\%$ podatku zostaje $0{,}81 \cdot 1200 = 972\text{ zł}$, więc bank wypłaca $20\,972\text{ zł}$ (efektywnie $4{,}86\%$ netto). Aby znaleźć realną siłę nabywczą przy inflacji $4\%$, dzielimy przez $1{,}04$: $\frac{20\,972}{1{,}04} \approx 20\,165{,}38\text{ zł}$. Realny wzrost siły nabywczej wyniósł zaledwie ok. $0{,}83\%$ (a nie naiwne $6\% - 4\% = 2\%$!).'
```

```reveal
title: 'Zadanie 3: Ukryty koszt „rat 0%” z prowizją'
prompt: 'Sklep sprzedaje smartfon za $3000\text{ zł}$. Oferuje zakup w „$10$ ratach $0\%$”, ale dolicza jednorazową prowizję przygotowawczą $300\text{ zł}$, rozłożoną równo na wszystkie raty (klient płaci $10$ rat po $330\text{ zł}$). O ile procent wyższa jest całkowita kwota spłaty od ceny gotówkowej? Dlaczego taki kredyt nie jest darmowy?'
hint: 'Porównaj całkowitą sumę $10$ rat z ceną początkową $3000\text{ zł}$.'
answer: 'Całkowita kwota do zapłaty wynosi $10 \cdot 330 = 3300\text{ zł}$, czyli o $300\text{ zł}$ więcej niż cena gotówkowa – koszt stanowi $\frac{300}{3000} = 10\%$ ceny telefonu. Taki zakup wcale nie jest darmowy: mimo napisu „$0\%$ oprocentowania” prowizja pełni rolę ukrytych odsetek (a ponieważ z miesiąca na miesiąc zadłużenie spada i średnio przez $10$ miesięcy pożyczasz tylko nieco ponad połowę początkowej kwoty, w skali roku odpowiada to wysokiemu RRSO wynoszącemu ok. $23{,}5\%$!).'
```

## Połącz pojęcie finansowe z jego sensem

```match
title: Słowniczek świadomego uczestnika rynku finansowego
pairs:
  - { left: 'kapitalizacja odsetek', right: 'dopisanie naliczonych odsetek do kapitału, od którego w kolejnym okresie liczy się nowe odsetki' }
  - { left: 'podatek Belki ($19\%$)', right: 'podatek pobierany wyłącznie od wypracowanego zysku (odsetek), nigdy od wpłaconego kapitału' }
  - { left: 'inflacja', right: 'wzrost ogólnego poziomu cen, powodujący spadek siły nabywczej pieniądza w czasie' }
  - { left: 'raty malejące', right: 'stała część kapitałowa i malejące odsetki (ciąg arytmetyczny); łącznie tańsze od rat równych' }
  - { left: 'RRSO', right: 'roczny wskaźnik uwzględniający oprocentowanie, prowizje i opłaty – najlepsza miara kosztu kredytu' }
```

## Sprawdź się

```quiz
title: Sprawdź się – matematyka finansowa
questions:
  - question: 'Wpłacono $10\,000\text{ zł}$ na $3\text{ lata}$ przy oprocentowaniu $8\%$ w skali roku i kapitalizacji **kwartalnej** (bez podatku). Który wzór poprawnie opisuje kapitał końcowy?'
    options:
      - text: '$10\,000 \cdot (1{,}02)^{12}$'
        correct: true
      - text: '$10\,000 \cdot (1{,}08)^{12}$'
        feedback: 'Błąd! Stopę roczną $8\%$ trzeba podzielić przez liczbę kwartałów w roku ($4$), co daje $2\%$ na kwartał, nie $8\%$ co kwartał!'
      - text: '$10\,000 \cdot (1{,}02)^3$'
        feedback: 'Wykładnik to łączna liczba wszystkich kapitalizacji: w $3$ latach po $4$ kwartały mamy $3 \cdot 4 = 12$ okresów, nie $3$.'
      - text: '$10\,000 \cdot (1{,}08)^3$'
        feedback: 'To wzór dla kapitalizacji rocznej ($k = 1$), a w zadaniu kapitalizacja jest kwartalna ($k = 4$).'
    explanation: 'Przy kapitalizacji kwartalnej ($k = 4$) stopa w jednym okresie wynosi $\frac{8\%}{4} = 2\% = 0{,}02$, a liczba okresów w $3\text{ latach}$ wynosi $4 \cdot 3 = 12$.'
  - question: 'Lokata przyniosła $500\text{ zł}$ odsetek brutto z wpłaconych $10\,000\text{ zł}$. Ile wyniesie podatek Belki ($19\%$) i ile pieniędzy łącznie wypłaci bank?'
    options:
      - text: 'Podatek wyniesie $95\text{ zł}$, a bank wypłaci $10\,405\text{ zł}$.'
        correct: true
      - text: 'Podatek wyniesie $1995\text{ zł}$, a bank wypłaci $8505\text{ zł}$.'
        feedback: 'Podatek Belki nalicza się WYŁĄCZNIE od odsetek ($500\text{ zł}$), nigdy od całego kapitału ($10\,500\text{ zł}$)!'
      - text: 'Podatek wyniesie $190\text{ zł}$, a bank wypłaci $10\,310\text{ zł}$.'
        feedback: 'Oblicz uważnie $19\%$ z $500\text{ zł}$: $0{,}19 \cdot 500 = 95\text{ zł}$, nie $190\text{ zł}$.'
      - text: 'Podatek wyniesie $95\text{ zł}$, a bank wypłaci $405\text{ zł}$.'
        feedback: 'Bank oddaje zarówno wpłacony kapitał ($10\,000\text{ zł}$), jak i zysk netto ($405\text{ zł}$), czyli łącznie $10\,405\text{ zł}$.'
    explanation: 'Podatek to $0{,}19 \cdot 500 = 95\text{ zł}$. Zysk netto wynosi $500 - 95 = 405\text{ zł}$, więc łączna wypłata to $10\,000 + 405 = 10\,405\text{ zł}$.'
  - question: 'Dlaczego roczna lokata oprocentowana na $5\%$ (brutto) w roku, w którym inflacja wyniosła $6\%$, oznacza **realną stratę**?'
    options:
      - text: 'Ponieważ ceny towarów wzrosły szybciej ($6\%$) niż saldo na koncie po podatku ($4{,}05\%$), więc za wypłacone pieniądze kupimy mniej towarów niż rok wcześniej.'
        correct: true
      - text: 'Ponieważ bank odejmuje inflację z konta i wypłaca mniej niż wpłacony kapitał nominalny.'
        feedback: 'Nominalnie na koncie będzie więcej złotych (o $4{,}05\%$), ale każdy złoty ma mniejszą siłę nabywczą przez wzrost cen.'
      - text: 'Ponieważ przy inflacji wyższej niż oprocentowanie nie obowiązuje procent składany.'
        feedback: 'Mechanizm naliczania odsetek działa normalnie – po prostu siła nabywcza pieniądza spada szybciej, niż rosną odsetki.'
    explanation: 'Realna zmiana siły nabywczej wynosi $\frac{1{,}0405}{1{,}06} - 1 \approx -1{,}84\%$: nominalnie pieniędzy przybyło, lecz stać nas na mniej towarów.'
  - question: 'Dlaczego przy takim samym oprocentowaniu i czasie spłaty kredyt w **ratach malejących** ma niższy całkowity koszt odsetek niż kredyt w **ratach równych**?'
    options:
      - text: 'Ponieważ w ratach malejących od samego początku szybciej spłacany jest pożyczony kapitał, więc w kolejnych miesiącach odsetki liczone są od mniejszego długu.'
        correct: true
      - text: 'Ponieważ bank obniża stopę procentową dla osób wybierających raty malejące.'
        feedback: 'Oprocentowanie w obu wariantach jest identyczne – różnica wynika wyłącznie z tempa spłaty samego kapitału.'
      - text: 'Ponieważ w ratach malejących nie płaci się odsetek w drugiej połowie kredytu.'
        feedback: 'Odsetki płaci się w każdej racie do samego końca, tylko są one coraz mniejsze, bo maleje niespłacony dług.'
    explanation: 'Wyższe początkowe raty malejące szybciej zmniejszają niespłacony kapitał, dzięki czemu przez resztę trwania kredytu nalicza się mniejsze odsetki.'
```

## Podsumowanie

- **Procent składany** to bezpośrednie zastosowanie ciągu geometrycznego: $K_n = K_0 \cdot \left(1 + \frac{p}{100 \cdot k}\right)^{k \cdot n}$, gdzie przy kapitalizacji $k$ razy w roku stopa w okresie jest $k$ razy mniejsza, a okresów jest $k$ razy więcej.
- **Podatek Belki ($19\%$)** nalicza się zawsze wyłącznie od wypracowanych odsetek (zostaje $81\%$ zysku), co daje efektywny mnożnik okresu $1 + 0{,}81 \cdot \frac{p}{100 \cdot k}$.
- **Inflacja** zjada siłę nabywczą oszczędności: nominalny zysk z lokaty nie gwarantuje realnego wzbogacenia, jeśli stopa netto jest niższa od inflacji ($1 + r_{\text{real}} = \frac{1 + r_{\text{netto}}}{1 + i}$).
- **Raty malejące** (w których odsetki tworzą ciąg arytmetyczny) mają wyższą pierwszą ratę niż **raty równe**, ale generują niższy łączny koszt odsetek, bo szybciej zmniejszają kapitał długu.
- Przy porównywaniu ofert bankowych i ratalnych nie ufaj samym dużym cyfrom z reklamy – zawsze przeliczaj zysk netto na pełny okres oraz sprawdzaj **RRSO** i **całkowitą kwotę do zapłaty**.
