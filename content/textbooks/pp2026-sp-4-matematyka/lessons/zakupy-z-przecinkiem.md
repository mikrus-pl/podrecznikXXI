---
title: 'Zakupy z przecinkiem: ceny, reszta, promocje'
requirements: ["kl4-6.1.28.a", "kl4-6.1.35", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - oszacujesz w pamięci, czy wystarczy pieniędzy na zakupy przed podejściem do kasy,
  - obliczysz łączną kwotę z paragonu oraz resztę (pisemnie i sposobem doliczania),
  - porównasz proste promocje i sprawdzisz, która oferta naprawdę się opłaca.
keywords: [zakupy, paragon, reszta, szacowanie, promocje, ceny]
---

## Prowiant na klasową wycieczkę

Zuzia i Franek dostali od rodziców banknot **20 zł**, żeby kupić przekąski na wycieczkę do parku linowego. Włożyli do koszyka:

| produkt | cena |
|---|---|
| mała woda mineralna | $2{,}49\text{ zł}$ |
| paczka kabanosów | $5{,}85\text{ zł}$ |
| dwa jabłka | $3{,}20\text{ zł}$ |
| drożdżówka z jagodami | $4{,}60\text{ zł}$ |

Stoją w kolejce do kasy i zastanawiają się: **czy 20 zł na pewno wystarczy?** A jeśli tak – **ile dostaną reszty?** Zobacz, jak sprytnie to policzyć jeszcze przed wyłożeniem zakupów na taśmę!

```steps
title: Jak szybko oszacować rachunek przed kasą?
steps:
  - icon: 🛒
    text: 'Nie musisz w kolejce dodawać dokładnie co do grosza! **Zaokrąglij każdą cenę w górę** do najbliższej pełnej złotówki – wtedy masz pewność, że prawdziwy rachunek NIE będzie wyższy niż Twoje szacowanie.'
  - icon: ⬆️
    text: 'Sprawdź ceny w koszyku: $2{,}49\text{ zł} \to 3\text{ zł}$, $5{,}85\text{ zł} \to 6\text{ zł}$, $3{,}20\text{ zł} \to 4\text{ zł}$, $4{,}60\text{ zł} \to 5\text{ zł}$.'
  - icon: 🧮
    text: 'Dodaj pełne złotówki w pamięci: $3 + 6 + 4 + 5 = \mathbf{18\text{ zł}}$.'
  - icon: 🎉
    text: 'Skoro nawet po zawyżeniu każdej ceny wyszło $18\text{ zł}$, a Zuzia i Franek mają $20\text{ zł}$, to pieniędzy **na pewno wystarczy** – i jeszcze zostaną ponad 2 złote reszty!'
done: Rozumiem!
```

```callout
kind: ciekawostka
title: Dlaczego w sklepach tak często widzimy końcówkę ,99?
text: 'Kiedy na półce stoi cena **$19{,}99\text{ zł}$**, nasz mózg najpierw widzi pierwszą liczbę „19” i myśli: „O, niecałe dwadzieścia złotych, taniej!”. W rzeczywistości $19{,}99\text{ zł}$ różni się od $20{,}00\text{ zł}$ zaledwie o **jeden grosz** ($0{,}01\text{ zł}$). Kiedy szacujesz zakupy, zawsze traktuj $4{,}99\text{ zł}$ jak $5\text{ zł}$, a $19{,}99\text{ zł}$ jak $20\text{ zł}$!'
```

## Dokładny rachunek i dwa sposoby na resztę

Przy kasie skaner zsumował dokładnie wszystkie cztery produkty Zuzi i Franka:

$$
2{,}49 + 5{,}85 + 3{,}20 + 4{,}60
$$

Możemy to dodać w dwóch wygodnych parach:
- $2{,}49 + 5{,}85 = 8{,}34\text{ zł}$,
- $3{,}20 + 4{,}60 = 7{,}80\text{ zł}$,
- razem: $8{,}34 + 7{,}80 = \mathbf{16{,}14\text{ zł}}$.

Franek podaje banknot **$20\text{ zł}$**. Ile reszty powinna wydać kasjerka? Masz na to dwa świetne sposoby!

```scene
model: matematyka/szyna-przecinka
title: Paragon i reszta na szynie przecinka
caption: Grosze zawsze zajmują dwie kolumny po przecinku. Licz słupek przyciskiem „Następna kolumna”.
height: 430
params: { a: 2.49, b: 5.85, dzialanie: "+" }
controls:
  - { id: zera, label: Dopisz zera, type: toggle, value: true }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 4, value: 0 }
steps:
  - title: Woda i kabanosy
    text: '$2{,}49 + 5{,}85$: setne $9 + 5 = 14$, dziesiąte $4 + 8 + 1 = 13$, jedności $2 + 5 + 1 = 8$. Razem **8,34 zł**.'
    state: { a: 2.49, b: 5.85, dzialanie: "+", ustaw: przecinek, zera: true, krok: 3 }
  - title: Banknot 20 zł
    text: 'Reszta to $20 - 16{,}14$. Do prawej? Wtedy dwudziestka stanęłaby pod groszami – to błąd!'
    state: { a: 20, b: 16.14, dzialanie: "−", ustaw: prawo, zera: false, krok: 0 }
  - title: 20 zł = 20,00 zł
    text: 'Przecinek pod przecinkiem i dwa zera na grosze: $20 = 20{,}00$.'
    state: { a: 20, b: 16.14, dzialanie: "−", ustaw: przecinek, zera: true, krok: 0 }
  - title: Rozmieniamy dziesiątkę
    text: '$0 - 4$ się nie da, a w jednościach i dziesiątych są zera. Rozmieniamy aż od dziesiątek: 1 dziesiątka, 9 jedności, 9 dziesiątych, 10 setnych.'
    state: { a: 20, b: 16.14, dzialanie: "−", ustaw: przecinek, zera: true, krok: 1 }
  - title: Reszta
    text: 'Kolejne kolumny: $9 - 1 = 8$, $9 - 6 = 3$, $1 - 1 = 0$. Reszta: **3,86 zł** – tyle samo co doliczaniem.'
    state: { a: 20, b: 16.14, dzialanie: "−", ustaw: przecinek, zera: true, krok: 4 }
parts:
  - id: przecinek
    name: Szyna przecinka
    text: 'Złote przed przecinkiem, grosze po nim – zawsze w dwóch kolumnach.'
  - id: zero
    name: Dopisane zera
    text: '$20$ zł to $20{,}00$ zł: zero groszy w każdej kolumnie.'
  - id: przeniesienie
    name: Rozmienione cyfry
    text: 'Gdy brakuje groszy, rozmieniamy większy nominał – jak dziesięciozłotówkę na drobne.'
  - id: wynik
    name: Wynik
    text: 'Sprawdź: cena + reszta = zapłacona kwota.'
```

**Sposób 1 – odejmowanie pisemne:**
Zapisujemy $20$ jako $20{,}00$ i odejmujemy $16{,}14$:
$$
20{,}00 - 16{,}14 = \mathbf{3{,}86\text{ zł}}
$$

**Sposób 2 – sprytny trik kasjera (doliczanie w górę!):**
Zamiast pożyczać przez trzy zera, po prostu **doliczaj** od $16{,}14\text{ zł}$ aż do $20\text{ zł}$ w prostych skokach:

1. Od $16{,}14\text{ zł}$ do $16{,}20\text{ zł}$ brakuje **$0{,}06\text{ zł}$** (6 groszy).
2. Od $16{,}20\text{ zł}$ do $17{,}00\text{ zł}$ brakuje **$0{,}80\text{ zł}$** (80 groszy).
3. Od $17{,}00\text{ zł}$ do $20{,}00\text{ zł}$ brakuje **$3{,}00\text{ zł}$** (3 złote).

Zbierz razem wszystkie skoki: $3\text{ zł} + 0{,}80\text{ zł} + 0{,}06\text{ zł} = \mathbf{3{,}86\text{ zł}}$! Zero pożyczania, zero pomyłek!

```callout
kind: wskazowka
title: Sprawdzaj resztę przy kasie metodą doliczania!
text: 'Doliczanie od ceny zakupów do pełnych złotówek, a potem do wręczonego banknotu jest błyskawiczne w pamięci. Przykład: płacisz $50\text{ zł}$ za zakupy za $34{,}75\text{ zł}$. Od $34{,}75$ do $35$ brakuje **$0{,}25\text{ zł}$**, od $35$ do $50$ brakuje **$15\text{ zł}$** – reszta to dokładnie **$15{,}25\text{ zł}$**!'
```

## Pułapki promocji – co naprawdę się opłaca?

W sklepie na każdym kroku kuszą kolorowe żółte karteczki: **„PROMOCJA!”**, **„Taniej o 2,50 zł!”**, **„Dwupak za 9,50 zł!”**. Matematyka pomaga nie dać się nabrać!

Zobacz dwa przykłady z półki sklepowej:

**Przykład 1 – obniżka o kwotę:**
Bidon kosztował $24{,}90\text{ zł}$, ale przeceniono go o $4{,}50\text{ zł}$. Nowa cena to:
$$
24{,}90 - 4{,}50 = \mathbf{20{,}40\text{ zł}}
$$

**Przykład 2 – wielopak kontra pojedyncza sztuka:**
Jeden sok pomarańczowy kosztuje **$4{,}60\text{ zł}$**. Obok stoi „Zestaw promocyjny: 2 soki za **$9{,}50\text{ zł}$**”. Czy ten zestaw się opłaca?
Policzmy cenę dwóch soków kupionych osobno:
$$
4{,}60 + 4{,}60 = \mathbf{9{,}20\text{ zł}}
$$

Zestaw kosztuje $9{,}50\text{ zł}$, czyli jest aż o **$0{,}30\text{ zł}$ DROŻSZY** niż dwa pojedyncze soki! Wielka naklejka „PROMOCJA” nie zawsze oznacza niższą cenę – zawsze warto sprawdzić rachunkiem!

```callout
kind: zapamietaj
text: |-
  Kiedy widzisz promocję:  
  - przy obniżce **odejmij** kwotę rabatu od starej ceny,  
  - przy dwupaku lub zestawie **dodaj ceny pojedynczych sztuk** i porównaj z ceną zestawu,  
  - pamiętaj, że kupowanie dwóch rzeczy, gdy potrzebujesz tylko jednej, nie oszczędza pieniędzy, tylko zwiększa wydatek!
```

## Twoja kolej

```reveal
title: Zadanie 1 – czy wystarczy 15 zł?
prompt: |-
  Franek chce kupić w księgarni blok rysunkowy za $4{,}80\text{ zł}$, klej za $3{,}95\text{ zł}$ oraz dwa ołówki po $1{,}90\text{ zł}$ każdy. Ma przy sobie $15\text{ zł}$.  
  a) Oszacuj w pamięci, czy $15\text{ zł}$ wystarczy.  
  b) Oblicz dokładną cenę zakupów i resztę z $15\text{ zł}$.
hint: 'W podpunkcie a) zaokrąglij każdą cenę w górę do pełnych złotówek. W b) pamiętaj o dwóch ołówkach!'
answer: |-
  a) Szacujemy w górę: blok $\approx 5\text{ zł}$, klej $\approx 4\text{ zł}$, dwa ołówki $\approx 2 + 2 = 4\text{ zł}$. Razem najwyżej $5 + 4 + 4 = 13\text{ zł}$. Pieniędzy **$15\text{ zł}$ na pewno wystarczy**!  
  b) Dokładnie: dwa ołówki to $1{,}90 + 1{,}90 = 3{,}80\text{ zł}$. Wszystkie zakupy: $4{,}80 + 3{,}95 + 3{,}80 = 8{,}75 + 3{,}80 = \mathbf{12{,}55\text{ zł}}$. Reszta (doliczaniem): od $12{,}55$ do $13{,}00$ brakuje $0{,}45\text{ zł}$, od $13$ do $15$ brakuje $2\text{ zł}$, razem **$2{,}45\text{ zł}$**.
```

```reveal
title: Zadanie 2 – która czekolada jest tańsza?
prompt: 'W sklepie „Miód” tabliczka czekolady kosztowała $6{,}40\text{ zł}$, ale przeceniono ją o $1{,}75\text{ zł}$. W sklepie „Orzech” taka sama czekolada kosztuje $4{,}80\text{ zł}$. Gdzie czekolada jest tańsza i o ile?'
hint: 'Najpierw oblicz nową cenę w sklepie „Miód” przez odejmowanie, potem porównaj obie ceny.'
answer: 'Cena w sklepie „Miód” po obniżce: $6{,}40 - 1{,}75 = \mathbf{4{,}65\text{ zł}}$. Porównujemy: $4{,}65\text{ zł} < 4{,}80\text{ zł}$. Różnica: $4{,}80 - 4{,}65 = 0{,}15\text{ zł}$. Czekolada jest tańsza w sklepie **„Miód” o $0{,}15\text{ zł}$** (15 groszy).'
```

```reveal
title: Zadanie 3 – sprawdź błąd na paragonie!
prompt: 'Zuzia kupiła notes za $8{,}50\text{ zł}$ i gumkę za $2{,}35\text{ zł}$. Zapłaciła banknotem $20\text{ zł}$, a kasjerka wydała jej $8{,}15\text{ zł}$ reszty. Czy reszta jest poprawna?'
hint: 'Policz sumę zakupów i sprawdź doliczaniem, ile powinno być reszty (albo dodaj wydaną resztę do kwoty zakupów!).'
answer: 'Suma zakupów: $8{,}50 + 2{,}35 = 10{,}85\text{ zł}$. Sprawdzamy resztę: $10{,}85 + 8{,}15 = 19{,}00\text{ zł}$, czyli brakuje dokładnie **$1\text{ zł}$**! Poprawna reszta z $20\text{ zł}$ powinna wynosić $20{,}00 - 10{,}85 = \mathbf{9{,}15\text{ zł}}$.'
```

## Sprawdź się

```quiz
title: Pięć pytań – mądre zakupy
questions:
  - question: 'Kupujesz 3 batoniki po $2{,}95\text{ zł}$ każdy. Ile wynosi najlepsze szybkie oszacowanie rachunku?'
    options:
      - text: 'około $9\text{ zł}$ (dokładniej nieco mniej niż $9\text{ zł}$)'
        correct: true
      - text: 'około $6\text{ zł}$'
        feedback: '$2{,}95\text{ zł}$ to prawie $3\text{ zł}$, a nie $2\text{ zł}$! Trzy razy $3\text{ zł}$ to $9\text{ zł}$.'
      - text: 'około $12\text{ zł}$'
      - text: 'około $7\text{ zł}$'
    explanation: 'Każdy batonik kosztuje tylko o $5\text{ gr}$ mniej niż $3\text{ zł}$, więc $3$ batoniki to $9\text{ zł} - 0{,}15\text{ zł} = 8{,}85\text{ zł}$ (około $9\text{ zł}$).'
  - question: 'Płacisz banknotem $50\text{ zł}$ za grę planszową kosztującą $36{,}40\text{ zł}$. Ile dostaniesz reszty?'
    options:
      - text: '$13{,}60\text{ zł}$'
        correct: true
      - text: '$14{,}60\text{ zł}$'
        feedback: 'Sprawdź dodawaniem: $36{,}40 + 14{,}60 = 51{,}00\text{ zł}$ – o złotówkę za dużo!'
      - text: '$13{,}40\text{ zł}$'
        feedback: 'Do pełnej złotówki od $40\text{ gr}$ brakuje $60\text{ gr}$, a nie $40\text{ gr}$.'
      - text: '$23{,}60\text{ zł}$'
    explanation: 'Doliczamy: od $36{,}40\text{ zł}$ do $37\text{ zł}$ brakuje $0{,}60\text{ zł}$, a od $37\text{ zł}$ do $50\text{ zł}$ brakuje $13\text{ zł}$. Razem $13{,}60\text{ zł}$.'
  - question: 'Plecak kosztował $89{,}90\text{ zł}$, ale w promocji jest tańszy o $14{,}50\text{ zł}$. Ile kosztuje teraz?'
    options:
      - text: '$75{,}40\text{ zł}$'
        correct: true
      - text: '$74{,}40\text{ zł}$'
        feedback: 'Odejmij osobno złotówki ($89 - 14 = 75$) i grosze ($90 - 50 = 40$).'
      - text: '$75{,}60\text{ zł}$'
      - text: '$104{,}40\text{ zł}$'
        feedback: 'Promocja obniża cenę, więc odejmujemy, a nie dodajemy!'
  - question: 'Jeden długopis kosztuje $3{,}40\text{ zł}$. W zestawie „3 sztuki w promocji” zapłacisz $9{,}90\text{ zł}$. Ile zaoszczędzisz, kupując zestaw zamiast 3 osobnych długopisów?'
    options:
      - text: '$0{,}30\text{ zł}$'
        correct: true
      - text: '$0{,}90\text{ zł}$'
      - text: 'nic – zestaw jest droższy'
        feedback: 'Policz koszt 3 osobnych sztuk: $3{,}40 + 3{,}40 + 3{,}40 = 10{,}20\text{ zł}$. Zestaw za $9{,}90\text{ zł}$ jest tańszy!'
      - text: '$1{,}30\text{ zł}$'
    explanation: 'Trzy długopisy osobno kosztują $3{,}40 + 3{,}40 + 3{,}40 = 10{,}20\text{ zł}$. Oszczędność to $10{,}20 - 9{,}90 = 0{,}30\text{ zł}$.'
  - question: 'Masz w portfelu dokładnie $10\text{ zł}$. Zaznacz wszystkie zestawy zakupów, na które Ci wystarczy pieniędzy.'
    multiple: true
    options:
      - text: 'sok $4{,}50\text{ zł}$ i kanapka $5{,}49\text{ zł}$'
        correct: true
      - text: 'dwie bułki po $1{,}80\text{ zł}$ i jogurt za $5{,}90\text{ zł}$'
        correct: true
      - text: 'książka za $7{,}60\text{ zł}$ i zakładka za $2{,}50\text{ zł}$'
        feedback: '$7{,}60 + 2{,}50 = 10{,}10\text{ zł}$ – zabraknie 10 groszy!'
      - text: 'trzy lody po $3{,}50\text{ zł}$'
        feedback: '$3{,}50 + 3{,}50 + 3{,}50 = 10{,}50\text{ zł}$ – zabraknie 50 groszy.'
    explanation: '$4{,}50 + 5{,}49 = 9{,}99\text{ zł} \le 10\text{ zł}$ oraz $1{,}80 + 1{,}80 + 5{,}90 = 9{,}50\text{ zł} \le 10\text{ zł}$.'
```

## Podsumowanie

- Przed podejściem do kasy warto **oszacować sumę zakupów**, zaokrąglając ceny w górę do pełnych złotówek (zwłaszcza ceny z końcówką `,99`).
- Resztę można liczyć pisemnie (np. $20{,}00 - 16{,}14$) albo błyskawicznie w pamięci metodą **doliczania do pełnych złotówek i do wręczonego banknotu**.
- Każdą promocję warto przeliczyć: przy obniżce odejmujemy rabat, a przy wielopaku porównujemy cenę zestawu z sumą pojedynczych sztuk.
- Sprawdzanie paragonu i reszty to codzienna supermoc matematyczna, która realnie chroni portfel!
