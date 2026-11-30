---
title: 'Cena, ilość, wartość – ile zapłacę?'
requirements: ["kl4-6.1.35", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - odróżnisz cenę jednostkową, ilość towaru i wartość zakupu na paragonie,
  - obliczysz koszt zakupu, cenę jednej sztuki oraz liczbę sztuk za podaną kwotę,
  - porównasz opłacalność różnych opakowań i promocji (np. pakiet, rabat, „2+1 gratis”),
  - zaplanujesz zakupy w ramach budżetu i sprawdzisz resztę.
keywords: [cena jednostkowa, ilość, wartość, paragon, budżet, reszta, promocja, rabat]
---

## Zakupy na klasowy piknik

Staś i Maja robią zakupy na piknik dla swojej klasy. Mają na ten cel dokładnie **60 zł**. Wkładają do koszyka:
- **6 butelek** wody po **3 zł** za butelkę,
- **3 kg** jabłek po **5 zł** za kilogram,
- **8 bułek** po **2 zł** za sztukę.

Zanim podejdą do kasy, chcą sprawdzić, czy 60 zł wystarczy i ile reszty im zostanie. Jak to policzyć?

```steps
title: Paragon Stasia i Mai krok po kroku
steps:
  - icon: 🧾
    text: 'Dla każdego produktu mamy dwie informacje: **ilość** (ile sztuk lub kilogramów) oraz **cenę** za jedną sztukę lub jeden kilogram.'
  - text: |
      Obliczamy **wartość** każdej pozycji przez mnożenie:
      - woda: $6 \cdot 3\text{ zł} = 18\text{ zł}$,
      - jabłka: $3 \cdot 5\text{ zł} = 15\text{ zł}$,
      - bułki: $8 \cdot 2\text{ zł} = 16\text{ zł}$.
  - text: 'Dodajemy wartości wszystkich produktów, żeby poznać łączny koszt zakupów: $18 + 15 + 16 = 49\text{ zł}$.'
  - title: Reszta z budżetu
    text: 'Pieniądze wystarczą! Z 60 zł zostanie im dokładnie $60 - 49 = 11\text{ zł}$ reszty.'
done: Zakupy udane!
```

## Cena, ilość, wartość – zgrana trójka

Zanim zajrzymy do tabeli, zobacz te trzy liczby na obrazku.

```scene
model: matematyka/cena-ilosc-wartosc
title: Zgrana trójka – ilość, cena, wartość
caption: 'Pod każdą sztuką leży tyle monet, ile ona kosztuje. Wszystkie monety razem – pasek na dole – to wartość. Przesuń suwaki i patrz, jak zmienia się pasek.'
height: 440
params: { tryb: trojka }
controls:
  - id: towar
    label: Towar
    type: choice
    options: [{ value: woda, label: woda }, { value: jablka, label: jabłka }, { value: bulki, label: bułki }]
  - { id: ilosc, label: Ilość, type: slider, min: 1, max: 10, step: 1, value: 6 }
  - { id: cena, label: Cena 1 sztuki, type: slider, min: 0.5, max: 10, step: 0.5, value: 3, unit: zł }
steps:
  - title: Cena jednej sztuki
    text: 'Staś i Maja biorą **6 butelek** wody. Każda ma metkę **3 zł** – to **cena** jednej sztuki.'
    focus: metka
    state: { towar: woda, ilosc: 6, cena: 3, zakryj: '' }
  - title: Wartość – wszystkie monety razem
    text: 'Pod każdą butelką leżą 3 monety po 1 zł. Wszystkie monety razem – pasek na dole – to **wartość**: $6 \cdot 3\text{ zł} = 18\text{ zł}$.'
    focus: wartosc
    state: { towar: woda, ilosc: 6, cena: 3, zakryj: '' }
  - title: Jabłka na kilogramy
    text: 'Jabłka kupujemy na kilogramy: **3 kg** po **5 zł** za kilogram. Wartość: $3 \cdot 5\text{ zł} = 15\text{ zł}$.'
    state: { towar: jablka, ilosc: 3, cena: 5, zakryj: '' }
  - title: Więcej sztuk, krótszy pasek?
    text: '**8 bułek** po **2 zł**: $8 \cdot 2\text{ zł} = 16\text{ zł}$. Bułek jest więcej niż butelek, a pasek wcale nie jest dużo dłuższy – bo każda bułka jest tańsza.'
    state: { towar: bulki, ilosc: 8, cena: 2, zakryj: '' }
  - title: Twoja kolej
    text: 'Ustaw suwakami **5 bułek po 2,50 zł**. Najpierw policz wartość w pamięci, potem sprawdź na pasku.'
    state: { towar: bulki, ilosc: 4, cena: 2, zakryj: '' }
parts:
  - id: towary
    name: Ilość
    text: 'Ile sztuk (albo kilogramów) kupujemy. Każda sztuka stoi w rzędzie osobno.'
  - id: metka
    name: Cena jednostkowa
    text: 'Metka mówi, ile kosztuje **jedna** sztuka albo **jeden** kilogram.'
  - id: monety
    name: Monety pod sztukami
    text: 'Pod każdą sztuką tyle monet po 1 zł, ile wynosi cena (pół monety = 50 gr).'
  - id: wartosc
    name: Wartość
    text: 'Wszystkie monety razem: $\text{wartość} = \text{ilość} \cdot \text{cena}$. Pasek ma stałą podziałkę od 0 do 100 zł.'
  - id: wzor
    name: Wzór
    text: 'Z dwóch liczb zawsze obliczysz trzecią: mnożąc ilość przez cenę albo dzieląc wartość przez jedną z nich.'
```

Na każdym sklepowym paragonie powtarzają się dokładnie te same trzy pojęcia. Spójrz na paragon Stasia i Mai w formie tabeli:

| produkt | ilość | cena jednostkowa | wartość |
|---|---:|---:|---:|
| woda | 6 szt. | 3 zł | 18 zł |
| jabłka | 3 kg | 5 zł | 15 zł |
| bułki | 8 szt. | 2 zł | 16 zł |
| **RAZEM** | | | **49 zł** |

```callout
kind: definicja
title: Trzy pojęcia z paragonu
text: |
  **Cena jednostkowa** (w skrócie: cena) to koszt **jednej** sztuki, jednego kilograma albo jednego litra towaru.

  **Ilość** to liczba kupowanych sztuk, kilogramów lub litrów.

  **Wartość** to łączna kwota, którą płacisz za wszystkie kupione sztuki danego towaru.
```

Znając dowolne dwie z tych liczb, zawsze obliczysz trzecią!
- **Ile zapłacę?** $\text{Wartość} = \text{Cena} \cdot \text{Ilość}$
- **Ile kosztuje jedna sztuka?** $\text{Cena} = \text{Wartość} : \text{Ilość}$
- **Ile sztuk mogę kupić za tę kwotę?** $\text{Ilość} = \text{Wartość} : \text{Cena}$

```callout
kind: zapamietaj
title: Złote i grosze
text: 'Pamiętaj, że **1 zł = 100 gr**. Gdy dzielenie w złotych nie wychodzi dokładnie (np. 4 bułki za 6 zł), zamień złote na grosze: $6\text{ zł} = 600\text{ gr}$, więc 1 bułka kosztuje $600 : 4 = 150\text{ gr}$, czyli **1 zł 50 gr**.'
```

Teraz Twoja kolej – w tej scenie jedna z trzech liczb jest zakryta.

```scene
model: matematyka/cena-ilosc-wartosc
title: Zakryta liczba – z dwóch obliczysz trzecią
caption: 'Jedna z trzech liczb jest zakryta. Policz ją z dwóch pozostałych, a potem kliknij „Oblicz” w scenie i sprawdź.'
height: 440
params: { tryb: trojka, towar: bulki, ilosc: 4, cena: 1.5, zakryj: cena }
controls:
  - id: zakryj
    label: Zakryj
    type: choice
    value: cena
    options: [{ value: '', label: nic }, { value: cena, label: cenę }, { value: ilosc, label: ilość }, { value: wartosc, label: wartość }]
steps:
  - title: Zakryta cena
    text: '4 bułki kosztowały razem **6 zł**. Ile kosztuje jedna? Pasek 6 zł tniemy na **4 równe kawałki**: $\text{cena} = 6\text{ zł} : 4$. Kliknij **Oblicz**.'
    focus: wzor
    state: { towar: bulki, ilosc: 4, cena: 1.5, zakryj: cena }
  - title: Liczymy w groszach
    text: 'Dzielenie w złotych nie wychodzi równo, więc zamieniamy na grosze: $600\text{ gr} : 4 = 150\text{ gr}$, czyli **1 zł 50 gr** za bułkę.'
    state: { towar: bulki, ilosc: 4, cena: 1.5, zakryj: cena, odkryj: true }
  - title: Zakryta ilość
    text: 'Za wodę zapłacili **18 zł**, butelka kosztuje **3 zł**. Ile butelek? Tniemy pasek na kawałki po 3 zł: $\text{ilość} = 18\text{ zł} : 3\text{ zł}$. Kliknij **Oblicz**.'
    state: { towar: woda, ilosc: 6, cena: 3, zakryj: ilosc }
  - title: Twoja kolej
    text: 'Zakryta jest wartość jabłek: **3 kg po 5 zł**. Oblicz ją w pamięci i sprawdź przyciskiem. Potem wybierz pod sceną, co zakryć.'
    state: { towar: jablka, ilosc: 3, cena: 5, zakryj: wartosc }
parts:
  - id: towary
    name: Ilość
    text: 'Ile sztuk (albo kilogramów) kupujemy. Każda sztuka stoi w rzędzie osobno.'
  - id: metka
    name: Cena jednostkowa
    text: 'Metka mówi, ile kosztuje **jedna** sztuka albo **jeden** kilogram.'
  - id: monety
    name: Monety pod sztukami
    text: 'Pod każdą sztuką tyle monet po 1 zł, ile wynosi cena (pół monety = 50 gr).'
  - id: wartosc
    name: Wartość
    text: 'Wszystkie monety razem: $\text{wartość} = \text{ilość} \cdot \text{cena}$. Pasek ma stałą podziałkę od 0 do 100 zł.'
  - id: wzor
    name: Wzór
    text: 'Z dwóch liczb zawsze obliczysz trzecią: mnożąc ilość przez cenę albo dzieląc wartość przez jedną z nich.'
```

## Która oferta naprawdę się opłaca?

Na sklepowych półkach często stoją obok siebie różne opakowania tego samego towaru. Jak mądrze wybrać? Najlepszym narzędziem kupującego jest **porównanie ceny jednostkowej** – czyli sprawdzenie, ile kosztuje dokładnie **1 sztuka** (albo 1 kg, albo 1 litr).

```scene
model: matematyka/cena-ilosc-wartosc
title: Dwie oferty na jednej podziałce
caption: 'Pasek to cena całego zakupu. Podziel go na tyle kawałków, ile jest sztuk – jeden kawałek to cena jednej sztuki.'
height: 440
params: { tryb: oferty, werdykt: true }
controls:
  - id: oferta
    label: Oferta
    type: choice
    options: [{ value: zeszyty, label: zeszyty }, { value: dlugopisy, label: długopisy }, { value: soki, label: soki }]
  - { id: podziel, label: Podziel na sztuki, type: toggle, value: false }
steps:
  - title: Który pakiet droższy?
    text: 'Sklep A: 4 zeszyty za **20 zł**. Sklep B: 6 zeszytów za **24 zł**. Pasek B jest dłuższy – ale w pakiecie B jest też więcej zeszytów.'
    state: { oferta: zeszyty, podziel: false }
  - title: Tniemy na sztuki
    text: 'Każdy pasek dzielimy na tyle kawałków, ile jest zeszytów: $20 : 4 = 5\text{ zł}$ i $24 : 6 = 4\text{ zł}$. Kawałek to **cena jednej sztuki**.'
    focus: kawalek
    state: { oferta: zeszyty, podziel: true, werdykt: false }
  - title: Porównujemy kawałki
    text: 'Kawałki w sklepie B są krótsze: każdy zeszyt kosztuje tam **o 1 zł mniej**.'
    state: { oferta: zeszyty, podziel: true, werdykt: true }
  - title: Zestaw promocyjny
    text: 'Długopis pojedynczo: **4 zł**. Zestaw promocyjny: **3 długopisy za 15 zł**. Który pasek jest dłuższy?'
    state: { oferta: dlugopisy, podziel: false }
  - title: Większe nie zawsze tańsze
    text: '$15 : 3 = 5\text{ zł}$ – w zestawie jeden długopis kosztuje **więcej** niż pojedynczo. Trzy pojedyncze to tylko $3 \cdot 4 = 12\text{ zł}$.'
    state: { oferta: dlugopisy, podziel: true, werdykt: true }
  - title: „2+1 gratis” czy rabat?
    text: 'Sok kosztuje 9 zł. „2+1 gratis”: płacisz za 2 soki (**18 zł**), a bierzesz 3. Rabat 2 zł: każdy sok po 7 zł, za 3 soki **21 zł**.'
    state: { oferta: soki, podziel: false }
  - title: Cena jednego soku
    text: 'Dzielimy na 3 soki: $18 : 3 = 6\text{ zł}$ i $21 : 3 = 7\text{ zł}$. Gdy potrzebujesz 3 soków, „2+1 gratis” wychodzi taniej o 3 zł.'
    state: { oferta: soki, podziel: true, werdykt: true }
parts:
  - id: oferta-a
    name: Pierwsza oferta
    text: 'Górny rząd: co dostajesz i ile płacisz za całość.'
  - id: oferta-b
    name: Druga oferta
    text: 'Dolny rząd – na tej samej podziałce, więc długości pasków można porównać.'
  - id: kawalek
    name: Kawałek paska
    text: 'Po podzieleniu jeden kawałek to **cena jednej sztuki**: cena pakietu : liczba sztuk.'
  - id: werdykt
    name: Wniosek
    text: 'Tańsza jest oferta z krótszym kawałkiem – czyli z niższą ceną jednostkową.'
```

### Przykład 1: Mały pakiet czy duży pakiet?

```derivation
title: 'Przykład 1 – Porównanie cen zeszytów w dwóch sklepach'
intro: 'Sklep A sprzedaje pakiet $4$ zeszytów za $20\text{ zł}$, a sklep B pakiet $6$ takich samych zeszytów za $24\text{ zł}$. Obliczamy cenę jednej sztuki w obu sklepach.'
steps:
  - label: 'Krok 1 – Cena jednego zeszytu w sklepie A'
    eq: '20\text{ zł} : 4 = 5\text{ zł}'
    op: 'Obliczamy cenę jednego zeszytu w sklepie B'
    why: 'Dzieląc wartość pakietu przez liczbę zeszytów, możemy uczciwie porównać obie oferty.'
  - label: 'Krok 2 – Cena jednego zeszytu w sklepie B'
    eq: '24\text{ zł} : 6 = 4\text{ zł}'
    op: 'Porównujemy ceny jednej sztuki'
    why: 'Sprawdzamy różnicę między ceną zeszytu w sklepie A i sklepie B.'
  - label: 'Krok 3 – Różnica na jednej sztuce'
    eq: '5\text{ zł} - 4\text{ zł} = 1\text{ zł}'
result: 'W sklepie B płacisz za cały pakiet więcej ($24\text{ zł}$ zamiast $20\text{ zł}$), ale **każdy zeszyt kosztuje o $1\text{ zł}$ mniej** – dlatego pakiet w sklepie B jest bardziej opłacalny, jeśli i tak potrzebujesz $6$ zeszytów.'
```

```callout
kind: uwaga
title: Większe opakowanie NIE zawsze jest tańsze!
text: 'Zawsze sprawdzaj rachunkiem! Jeśli pojedynczy długopis kosztuje **4 zł**, a obok stoi „zestaw promocyjny” **3 długopisy za 15 zł**, policz cenę 1 sztuki w zestawie: $15 : 3 = 5\text{ zł}$. Zestaw jest droższy! Kupując 3 długopisy pojedynczo, zapłacisz tylko $3 \cdot 4 = 12\text{ zł}$.'
```

### Przykład 2: Promocja „2+1 gratis” czy rabat na każdej sztuce?

```derivation
title: 'Przykład 2 – „2+1 gratis” czy rabat $2\text{ zł}$ na każdym soku?'
intro: 'Litr ulubionego soku kosztuje normalnie $9\text{ zł}$. Sprawdzamy, ile zapłacisz za $3$ soki w każdej z dwóch promocji.'
steps:
  - label: 'Oferta 1 („2+1 gratis”) – Płacisz tylko za $2$ soki'
    eq: '2 \cdot 9\text{ zł} = 18\text{ zł}'
    op: 'Dzielimy koszt przez $3$ soki, z którymi wracasz do domu'
    why: 'Trzeci sok dostajesz za darmo, więc łączna kwota $18\text{ zł}$ rozkłada się na $3$ litry.'
  - label: 'Oferta 1 – Cena jednego soku'
    eq: '18\text{ zł} : 3 = 6\text{ zł}'
    op: 'Sprawdzamy teraz Ofertę 2 (rabat $2\text{ zł}$ na każdym soku)'
    why: 'Najpierw odejmujemy rabat od normalnej ceny jednego soku.'
  - label: 'Oferta 2 – Cena jednego soku po rabacie'
    eq: '9\text{ zł} - 2\text{ zł} = 7\text{ zł}'
    op: 'Obliczamy koszt $3$ soków w Ofercie 2'
    why: 'Mnożymy obniżoną cenę przez $3$, żeby porównać łączny koszt obu zakupów.'
  - label: 'Oferta 2 – Koszt $3$ soków'
    eq: '3 \cdot 7\text{ zł} = 21\text{ zł}'
    op: 'Porównujemy koszty obu ofert ($21\text{ zł}$ i $18\text{ zł}$)'
    why: 'Różnica pokaże, ile dokładnie zaoszczędzisz.'
  - label: 'Różnica w cenie'
    eq: '21\text{ zł} - 18\text{ zł} = 3\text{ zł}'
result: 'Jeśli potrzebujesz $3$ soków, **oferta „2+1 gratis”** jest korzystniejsza – oszczędzasz dokładnie **$3\text{ zł}$**!'
```

```callout
kind: wskazowka
title: Zasada rozsądnego kupowania
text: 'Promocja opłaca się tylko wtedy, gdy rzeczywiście **zużyjesz** to, co kupujesz. Jeśli potrzebujesz tylko jednego soku, lepiej zapłacić 7 zł w ofercie z rabatem niż wydać 18 zł na trzy soki, z których dwa się zmarnują.'
```

## Poćwicz w praktyce

```match
title: Połącz pytanie zakupowe z właściwym rachunkiem
pairs:
  - { left: '5 zeszytów po 4 zł – ile zapłacisz?', right: '$5 \cdot 4 = 20\text{ zł}$' }
  - { left: '3 kg gruszek za 24 zł – cena 1 kg?', right: '$24 : 3 = 8\text{ zł}$' }
  - { left: 'Masz 42 zł, 1 bilet to 7 zł – ile biletów kupisz?', right: '$42 : 7 = 6\text{ sztuk}$' }
  - { left: '„3+1 gratis” (cena 1 szt. to 8 zł) – koszt 4 sztuk?', right: '$3 \cdot 8 = 24\text{ zł}$' }
  - { left: 'Zakupy za 37 zł, płacisz 50 zł – jaka reszta?', right: '$50 - 37 = 13\text{ zł}$' }
```

```reveal
title: Zadanie 1 – zakupy szkolne Niny
prompt: 'Nina kupiła 4 zeszyty po 6 zł, 2 kleje po 5 zł oraz 1 cyrkiel za 14 zł. Płaci banknotem 50 zł. Ile wyniesie cały rachunek i ile reszty otrzyma Nina?'
hint: 'Policz osobno wartość zeszytów i klejów, dodaj cenę cyrkla, a na koniec odejmij sumę od 50 zł.'
steps:
  - label: 'Krok 1 – Wartość zeszytów'
    eq: '4 \cdot 6\text{ zł} = 24\text{ zł}'
    op: 'Obliczamy wartość $2$ klejów'
    why: 'Mnożymy liczbę klejów ($2$) przez cenę jednej sztuki ($5\text{ zł}$).'
  - label: 'Krok 2 – Wartość klejów'
    eq: '2 \cdot 5\text{ zł} = 10\text{ zł}'
    op: 'Dodajemy wartość zeszytów, klejów i cyrkla ($14\text{ zł}$)'
    why: 'Suma wszystkich pozycji z koszyka da łączną kwotę do zapłaty na paragonie.'
  - label: 'Krok 3 – Łączny rachunek'
    eq: '24\text{ zł} + 10\text{ zł} + 14\text{ zł} = 48\text{ zł}'
    op: 'Odejmujemy kwotę rachunku od banknotu $50\text{ zł}$'
    why: 'Różnica pokaże, ile reszty otrzyma Nina w kasie.'
  - label: 'Krok 4 – Reszta z $50\text{ zł}$'
    eq: '50\text{ zł} - 48\text{ zł} = 2\text{ zł}'
result: 'Cały rachunek wyniesie **$48\text{ zł}$**, a Nina otrzyma **$2\text{ zł}$** reszty.'
```

```reveal
title: Zadanie 2 – porównaj sklepy (z zamianą na grosze)
prompt: 'W sklepie „Słoneczko” 4 batoniki kosztują 10 zł, a w sklepie „Kropka” 5 takich samych batoników kosztuje 15 zł. W którym sklepie jeden batonik jest tańszy i o ile groszy?'
hint: 'Zamień 10 zł na grosze ($10\text{ zł} = 1000\text{ gr}$), żeby łatwo podzielić przez 4.'
steps:
  - label: 'Krok 1 – Sklep „Słoneczko”: zamiana na grosze'
    eq: '10\text{ zł} = 1000\text{ gr}'
    op: 'Dzielimy $1000\text{ gr}$ przez $4$ batoniki'
    why: 'Po zamianie złotych na grosze dzielenie przez $4$ wychodzi dokładnie i daje cenę jednej sztuki.'
  - label: 'Krok 2 – Cena $1$ batonika w sklepie „Słoneczko”'
    eq: '1000\text{ gr} : 4 = 250\text{ gr}'
    note: 'To dokładnie $2\text{ zł } 50\text{ gr}$.'
    op: 'Obliczamy cenę $1$ batonika w sklepie „Kropka”'
    why: 'Aby porównać oferty, potrzebujemy ceny jednostkowej także z drugiego sklepu.'
  - label: 'Krok 3 – Cena $1$ batonika w sklepie „Kropka”'
    eq: '15\text{ zł} : 5 = 3\text{ zł}'
    note: 'Po zamianie na grosze: $3\text{ zł} = 300\text{ gr}$.'
    op: 'Odejmujemy niższą cenę od wyższej'
    why: 'Obie ceny mamy już w groszach, więc różnica od razu pokaże, o ile groszy jest taniej.'
  - label: 'Krok 4 – Porównanie cen'
    eq: '300\text{ gr} - 250\text{ gr} = 50\text{ gr}'
result: 'W sklepie **„Słoneczko”** jeden batonik jest tańszy dokładnie o **$50\text{ gr}$**.'
```

```reveal
title: Zadanie 3 – ile naprawdę kosztuje jedna paczka w promocji?
prompt: 'Jedna paczka naklejek kosztuje 12 zł. Sklep wprowadził promocję „3+1 gratis”. Ile faktycznie płacisz za jedną paczkę, gdy kupujesz zestaw 4 paczek w tej promocji?'
hint: 'W promocji „3+1 gratis” płacisz tylko za 3 paczki, ale dostajesz 4.'
steps:
  - label: 'Krok 1 – Koszt zestawu $4$ paczek'
    text: 'W promocji „3+1 gratis” płacisz tylko za $3$ paczki, a czwartą dostajesz za darmo.'
    eq: '3 \cdot 12\text{ zł} = 36\text{ zł}'
    op: 'Dzielimy zapłaconą kwotę przez $4$ paczki'
    why: 'Wracasz do domu z $4$ paczkami, więc dzielenie przez $4$ daje rzeczywistą cenę jednej sztuki.'
  - label: 'Krok 2 – Cena jednej paczki w promocji'
    eq: '36\text{ zł} : 4 = 9\text{ zł}'
    note: 'Każda paczka wychodzi o $3\text{ zł}$ taniej niż w zwykłej cenie ($12\text{ zł}$).'
result: 'W tej promocji faktycznie płacisz **$9\text{ zł}$** za jedną paczkę naklejek.'
```

## Sprawdź się

```quiz
title: Cena, ilość, wartość i promocje
questions:
  - question: 'Za 7 jednakowych pączków zapłacono 28 zł. Jaka była cena jednego pączka?'
    options:
      - text: '4 zł'
        correct: true
      - text: '21 zł'
        feedback: 'Cenę jednostkową znajdujemy przez dzielenie wartości przez ilość, nie odejmowanie.'
      - text: '3 zł'
      - text: '5 zł'
    explanation: |
      Korzystamy ze wzoru na cenę jednostkową:

      $$
      \text{Cena} = \text{Wartość} : \text{Ilość}
      $$

      Podstawiamy dane z zadania:

      $$
      \text{Cena} = 28\text{ zł} : 7
      $$

      $$
      \text{Cena} = 4\text{ zł}
      $$
  - question: 'Bilet do kina kosztuje 16 zł. Ile najwięcej takich biletów można kupić za 80 zł?'
    options:
      - text: '5'
        correct: true
      - text: '4'
        feedback: 'Za 4 bilety zapłacisz 64 zł – zostanie jeszcze 16 zł, czyli dokładnie na piąty bilet!'
      - text: '6'
        feedback: '6 biletów kosztuje $6 \cdot 16 = 96\text{ zł}$ – przekracza budżet.'
      - text: '8'
    explanation: '$80 : 16 = 5$ biletów (sprawdzenie: $5 \cdot 16 = 80$).'
  - question: 'Która oferta zakupu takich samych ołówków ma najniższą cenę jednostkową (za 1 sztukę)?'
    options:
      - text: '4 ołówki za 8 zł'
        correct: true
      - text: '5 ołówków za 15 zł'
        feedback: 'Tutaj 1 ołówek kosztuje $15 : 5 = 3\text{ zł}$.'
      - text: '3 ołówki za 12 zł'
        feedback: 'Tutaj 1 ołówek kosztuje $12 : 3 = 4\text{ zł}$.'
      - text: '1 ołówek za 3 zł'
        feedback: 'Można znaleźć tańszą ofertę – sprawdź cenę 1 ołówka w pakiecie 4 sztuk.'
    explanation: 'W pakiecie 4 ołówki za 8 zł jedna sztuka kosztuje $8 : 4 = 2\text{ zł}$ – to najmniej ze wszystkich opcji.'
  - question: 'Jedna książeczka kosztuje normalnie 15 zł. Ile zapłacisz za 3 książeczki w promocji „2+1 gratis”?'
    options:
      - text: '30 zł'
        correct: true
      - text: '45 zł'
        feedback: 'Tyle zapłacisz bez promocji. W promocji „2+1 gratis” za trzecią książeczkę nie płacisz!'
      - text: '15 zł'
      - text: '20 zł'
    explanation: 'Płacisz za 2 książeczki ($2 \cdot 15 = 30\text{ zł}$), a trzecią dostajesz gratis.'
  - question: 'Kupujesz 3 kg jabłek po 6 zł i 2 litry mleka po 4 zł. Płacisz banknotem 50 zł. Ile reszty otrzymasz?'
    options:
      - text: '24 zł'
        correct: true
      - text: '26 zł'
        feedback: '26 zł to łączny koszt zakupów, a pytanie dotyczy reszty z 50 zł!'
      - text: '30 zł'
      - text: '22 zł'
    explanation: |
      Najpierw obliczamy łączny koszt jabłek i mleka:

      $$
      3 \cdot 6\text{ zł} + 2 \cdot 4\text{ zł} = 18\text{ zł} + 8\text{ zł}
      $$

      $$
      18\text{ zł} + 8\text{ zł} = 26\text{ zł}
      $$

      Teraz odejmujemy koszt zakupów od banknotu $50\text{ zł}$:

      $$
      50\text{ zł} - 26\text{ zł} = 24\text{ zł}
      $$
```

## Podsumowanie

- Na paragonie łączą się trzy wielkości: **$\text{Wartość} = \text{Cena} \cdot \text{Ilość}$**, **$\text{Cena} = \text{Wartość} : \text{Ilość}$** oraz **$\text{Ilość} = \text{Wartość} : \text{Cena}$**.
- Aby uczciwie porównać dwa opakowania lub dwie promocje, oblicz **cenę jednostkową** (za 1 sztukę, 1 kg lub 1 litr).
- Większe opakowanie nie zawsze ma niższą cenę za sztukę – warto to sprawdzić szybkim dzieleniem.
- Gdy dzielenie w złotych daje resztę, zamień złote na grosze ($1\text{ zł} = 100\text{ gr}$).
- Dobra promocja to taka, która obniża koszt rzeczy **naprawdę Ci potrzebnych**.
