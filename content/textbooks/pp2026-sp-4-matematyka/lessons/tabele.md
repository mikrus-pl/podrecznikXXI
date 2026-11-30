---
title: Czytamy tabele
requirements: ["kl4-6.5.1"]
minutes: 45
status: szkic
goals:
  - sprawnie odczytasz informacje z wierszy, kolumn i komórek tabeli,
  - porównasz ceny, koszty i promocje na podstawie cenników i paragonów,
  - wykorzystasz dane z tabeli (np. rozkładu jazdy) do podjęcia najlepszej decyzji.
keywords: [tabela, wiersz, kolumna, komórka, nagłówek, cennik, porównywanie cen, rozkład jazdy]
---

## Zamiast długiego tekstu – porządek w kratkach

Wyobraź sobie taką wiadomość na tablicy ogłoszeń przed aquaparkiem:

> „W dni powszednie bilet dwugodzinny normalny kosztuje 34 zł, ulgowy 24 zł, a rodzinny dla dwóch dorosłych i dwójki dzieci 98 zł. W weekendy bilet normalny kosztuje 42 zł, ulgowy 29 zł, natomiast rodzinny 118 zł.”

Trzeba się chwilę wczytać, żeby nie pomylić cen. A teraz spójrz na te same dane ułożone w **tabeli**:

| Rodzaj biletu (2 godziny) | Dni powszednie | Weekend |
|---|---:|---:|
| Bilet normalny | 34,00 zł | 42,00 zł |
| Bilet ulgowy (dzieci i uczniowie) | 24,00 zł | 29,00 zł |
| Bilet rodzinny (2 dorosłych + 2 dzieci) | 98,00 zł | 118,00 zł |

Wystarczy jedno spojrzenie! Od razu widać, ile kosztuje wybrany bilet i o ile drożej jest w weekend.

## Jak zbudowana jest tabela?

Tabela działa podobnie jak gra w statki: każda informacja leży dokładnie na skrzyżowaniu jednego pasa poziomego i jednego pasa pionowego.

```callout
kind: definicja
title: Wiersz, kolumna, nagłówek i komórka
text: '**Wiersz** to poziomy pas tabeli (od lewej do prawej). **Kolumna** to pionowy pas tabeli (od góry do dołu). **Nagłówki** opisują, co znajduje się w danej kolumnie lub wierszu. Miejsce przecięcia wiersza z kolumną nazywamy **komórką**.'
```

```scene
model: matematyka/uczciwa-os
title: Tabela i diagram – te same liczby
caption: Kliknij komórkę tabeli – zaświeci się jej słupek. Kliknij słupek – zaświeci się komórka.
height: 460
params: { dane: bilety, tryb: tabela, start: 0 }
controls:
  - id: dane
    label: Dane
    type: choice
    value: bilety
    options: [{ value: bilety, label: bilety }, { value: sklepy, label: sklepy }]
steps:
  - title: Te same dane, dwa obrazy
    text: 'Po lewej tabela cen biletów, po prawej diagram z tych samych liczb. Każda **komórka** tabeli to jeden **słupek**.'
    focus: tabela
    state: { dane: bilety, wybor: '' }
  - title: Wiersz i kolumna
    text: 'Wiersz „ulgowy”, kolumna „weekend” – w komórce na ich skrzyżowaniu stoi **29,00 zł**. Na diagramie to drugi słupek w grupie „ulgowy”.'
    focus: komorka
    state: { dane: bilety, wybor: '1,1' }
  - title: Największa liczba
    text: 'Najwyższy słupek to bilet rodzinny w weekend – **118,00 zł**. Na diagramie widać to od razu, w tabeli trzeba porównać liczby.'
    focus: odczyt
    state: { dane: bilety, wybor: '2,1' }
  - title: O ile drożej?
    text: 'Bilet normalny: 34 zł w tygodniu i 42 zł w weekend. Różnica: $42 - 34 = 8$ zł – słupek weekendowy jest wyższy o 8 zł.'
    state: { dane: bilety, wybor: '0,1' }
  - title: Cennik dwóch sklepów
    text: 'Kredki kosztują w „Kredce” 18,50 zł, a w „Plastusiu” 15,00 zł. Kliknij inne komórki i porównaj słupki obu sklepów.'
    state: { dane: sklepy, wybor: '3,0' }
parts:
  - id: tabela
    name: Tabela
    text: 'Wiersze to rodzaje biletów (albo produkty), kolumny – dni lub sklepy. Nagłówki mówią, co jest w środku.'
  - id: komorka
    name: Komórka
    text: Skrzyżowanie jednego wiersza i jednej kolumny – jedna liczba.
  - id: slupek
    name: Słupki
    text: 'Kolor słupka to kolumna tabeli (dni powszednie albo weekend), grupa słupków – wiersz.'
  - id: odczyt
    name: Odczyt
    text: Wartość wybranego słupka – ta sama liczba, która stoi w komórce.
  - id: os
    name: Oś
    text: Podziałka zaczyna się od zera, więc wysokości słupków uczciwie pokazują ceny.
```

```steps
title: Cztery kroki czytania każdej tabeli
steps:
  - icon: 🏷️
    title: Przeczytaj tytuł i nagłówki
    text: 'Sprawdź, czego dotyczy tabela i w jakich **jednostkach** podano liczby (np. złote, minuty, sztuki, kilometry). To chroni przed najczęstszą pomyłką.'
  - icon: 👉
    title: Znajdź właściwy wiersz
    text: 'Przesuń palec lub wzrok w dół pierwszej kolumny, aż trafisz na interesujący Cię wiersz – na przykład „Bilet ulgowy”.'
  - icon: 👇
    title: Zjedź właściwą kolumną
    text: 'Odszukaj właściwą kolumnę (np. „Weekend”) i sprawdź, w której **komórce** spotykają się wiersz i kolumna. Tu stoi liczba **29,00 zł**.'
  - icon: 🧮
    title: Porównaj lub oblicz
    text: 'Czasem odpowiedź leży gotowa w jednej komórce, a czasem trzeba dodać kilka wartości albo policzyć różnicę – tak jak przy wyborze najtańszego biletu dla całej rodziny.'
done: Teraz żadna tabela mnie nie zaskoczy!
```

## Cenniki i paragony – gdzie wyjdzie taniej?

Milena szykuje wyprawkę na zajęcia plastyczne. Potrzebuje **2 zeszytów A5**, **1 bloku technicznego**, **1 kleju w sztyfcie** oraz **1 zestawu kredek**. Spisała w tabeli ceny z dwóch sklepów obok domu:

| Produkt | Sklep „Kredka” | Sklep „Plastuś” |
|---|---:|---:|
| Zeszyt A5 (1 szt.) | 3,50 zł | 4,00 zł |
| Blok techniczny | 6,50 zł | 5,50 zł |
| Klej w sztyfcie | 4,00 zł | 4,50 zł |
| Zestaw kredek (12 kolorów) | 18,50 zł | 15,00 zł |

Na pierwszy rzut oka sklep „Kredka” wydaje się tańszy, bo ma tańsze zeszyty i tańszy klej. Policzmy jednak koszt **całego zestawu** w każdym sklepie!

```derivation
title: 'Przykład – Koszt całej wyprawki w dwóch sklepach'
intro: 'Milena kupuje $2$ zeszyty, blok techniczny, klej i kredki. Obliczmy pełny rachunek w każdym ze sklepów.'
steps:
  - label: 'Sklep „Kredka” – zapisanie całego zakupu'
    eq: '2 \cdot 3{,}50\text{ zł} + 6{,}50\text{ zł} + 4{,}00\text{ zł} + 18{,}50\text{ zł}'
    op: 'Obliczamy najpierw koszt $2$ zeszytów ($2 \cdot 3{,}50\text{ zł} = 7{,}00\text{ zł}$)'
    why: 'Zgodnie z kolejnością działań najpierw wykonujemy mnożenie, a dopiero potem dodawanie.'
  - eq: '7{,}00\text{ zł} + 6{,}50\text{ zł} + 4{,}00\text{ zł} + 18{,}50\text{ zł}'
    op: 'Dodajemy wszystkie cztery kwoty (warto połączyć $6{,}50 + 18{,}50 = 25{,}00$)'
    why: 'Dwie połówki złotówki ($50\text{ gr} + 50\text{ gr}$) dają $1\text{ zł}$, więc dodajemy potem same pełne złotówki: $7 + 4 + 25$.'
  - eq: '36{,}00\text{ zł}'
    op: 'Liczymy cały koszyk w sklepie „Plastuś”'
    why: 'Dopiero porównanie pełnych rachunków pokaże, w którym sklepie zakupy wyjdą taniej.'
  - label: 'Sklep „Plastuś” – zapisanie całego zakupu'
    eq: '2 \cdot 4{,}00\text{ zł} + 5{,}50\text{ zł} + 4{,}50\text{ zł} + 15{,}00\text{ zł}'
    op: 'Obliczamy koszt $2$ zeszytów ($2 \cdot 4{,}00\text{ zł} = 8{,}00\text{ zł}$)'
    why: 'Zamieniamy mnożenie na jedną kwotę przed zsumowaniem całego rachunku.'
  - eq: '8{,}00\text{ zł} + 5{,}50\text{ zł} + 4{,}50\text{ zł} + 15{,}00\text{ zł}'
    op: 'Dodajemy kwoty (najwygodniej połączyć $5{,}50 + 4{,}50 = 10{,}00$)'
    why: 'Dostajemy równą dziesiątkę, więc wystarczy dodać $8 + 10 + 15$.'
  - eq: '33{,}00\text{ zł}'
result: 'Całe zakupy w sklepie „Plastuś” kosztują o **$3{,}00\text{ zł}$ mniej** ($36{,}00\text{ zł} - 33{,}00\text{ zł} = 3{,}00\text{ zł}$), ponieważ kredki i blok są tam znacznie tańsze!'
```

```callout
kind: wskazowka
title: Sprawdzaj koszt całego koszyka
text: 'Sklepy często kuszą jedną bardzo tanią rzeczą, a inne produkty sprzedają drożej. Porównując oferty w tabeli, zawsze licz **łączny koszt wszystkich potrzebnych rzeczy** (i pamiętaj o liczbie sztuk!).'
```

## Tabela w podróży – rozkład jazdy

Tabele spotkasz także na przystankach i dworcach. Oto poranny rozkład jazdy autobusu linii 14:

| Przystanek | Kurs 1 | Kurs 2 | Kurs 3 | Kurs 4 |
|---|:---:|:---:|:---:|:---:|
| Dworzec | 07:15 | 07:40 | 08:10 | 08:45 |
| Szkoła | 07:28 | 07:53 | 08:23 | 08:58 |
| Park | 07:36 | 08:01 | 08:31 | 09:06 |
| Stadion | 07:45 | 08:10 | 08:40 | 09:15 |

Każda **kolumna** to jeden przejazd autobusu. Na przykład Kurs 2 odjeżdża z Dworca o `07:40`, przy Szkole jest o `07:53`, a na Stadion dojeżdża o `08:10`. Cała podróż od Dworca do Stadionu trwa dokładnie **30 minut** (sprawdź – w każdym kursie tyle samo!).

```callout
kind: uwaga
title: Sprawdź, co oznaczają wiersze, a co kolumny
text: 'W rozkładzie powyżej **kolumny** to kolejne kursy, a **wiersze** to nazwy przystanków. W innej tabeli może być odwrotnie – dlatego zawsze zacznij od przeczytania nagłówków!'
```

## Twoja kolej

```match
title: Jak szukać informacji w tabeli cennika i rozkładu?
pairs:
  - { left: 'Ile kosztuje bilet ulgowy w sobotę?', right: 'Wiersz „Bilet ulgowy”, kolumna „Weekend”' }
  - { left: 'Który sklep ma najtańsze kredki?', right: 'Porównaj liczby w wierszu „Zestaw kredek”' }
  - { left: 'Ile trwa przejazd Kursem 1 od Dworca do Stadionu?', right: 'Odejmij godzinę z góry od godziny z dołu w kolumnie „Kurs 1”' }
  - { left: 'O której odjeżdżają autobusy ze Szkoły?', right: 'Przeczytaj wszystkie komórki w wierszu „Szkoła”' }
```

```reveal
title: Zadanie 1 – rodzina w aquaparku
prompt: 'Korzystając z tabeli cennika aquaparku na początku lekcji, sprawdź, ile zaoszczędzi rodzina (2 dorosłych i 2 dzieci), kupując bilet rodzinny zamiast czterech osobnych biletów w niedzielę.'
hint: Policz sumę dwóch biletów normalnych i dwóch ulgowych w kolumnie „Weekend”, a potem porównaj z biletem rodzinnym.
steps:
  - label: 'Krok 1 – Koszt biletów normalnych i ulgowych w weekend'
    text: 'Z kolumny „Weekend” odczytujemy ceny: bilet normalny $42{,}00\text{ zł}$, ulgowy $29{,}00\text{ zł}$.'
    eq: '2 \cdot 42{,}00\text{ zł} = 84{,}00\text{ zł}, \qquad 2 \cdot 29{,}00\text{ zł} = 58{,}00\text{ zł}'
    op: 'Dodajemy oba koszty, aby poznać łączną cenę czterech osobnych biletów'
    why: 'Porównamy sumę osobnych biletów z ceną biletu rodzinnego.'
  - label: 'Krok 2 – Łączna cena czterech osobnych biletów'
    eq: '84{,}00\text{ zł} + 58{,}00\text{ zł} = 142{,}00\text{ zł}'
    op: 'Odejmujemy cenę biletu rodzinnego w weekend ($118{,}00\text{ zł}$)'
    why: 'Różnica pokaże dokładnie, ile pieniędzy zostanie w portfelu rodziny.'
  - label: 'Krok 3 – Oszczędność z biletem rodzinnym'
    eq: '142{,}00\text{ zł} - 118{,}00\text{ zł} = 24{,}00\text{ zł}'
result: '**Odpowiedź:** Kupując bilet rodzinny w niedzielę, rodzina zaoszczędzi **$24{,}00\text{ zł}$**.'
```

```reveal
title: Zadanie 2 – zdążyć na pierwszą lekcję
prompt: 'Korzystając z tabeli rozkładu jazdy linii 14, pomóż Igorowi. Lekcje zaczynają się o 08:00, a z przystanku „Szkoła” idzie się 5 minut do wejścia. Którym najpóźniejszym kursem z Dworca musi pojechać Igor, żeby się nie spóźnić?'
hint: Sprawdź w wierszu „Szkoła”, które kursy przyjeżdżają najpóźniej o 07:55.
answer: 'Igor musi wysiąść na przystanku „Szkoła” najpóźniej o 07:55. Kurs 2 przyjeżdża pod Szkołę o **07:53**, więc Igor dotrze do wejścia o 07:58 i zdąży! Najpóźniejszy dobry kurs z Dworca to **Kurs 2 (odjazd o 07:40)**.'
```

```reveal
title: Zadanie 3 – sprytne zakupy w dwóch sklepach
prompt: 'Spójrz ponownie na tabelę ze sklepami „Kredka” i „Plastuś”. Gdyby oba sklepy stały tuż obok siebie i Milena mogła kupić każdą rzecz tam, gdzie jest najtańsza, ile zapłaciłaby za cały zestaw (2 zeszyty, blok, klej, kredki)?'
hint: Z każdego wiersza wybierz mniejszą cenę i dodaj wszystkie kwoty.
steps:
  - label: 'Krok 1 – Wybór najniższej ceny z każdego wiersza'
    text: 'Wybieramy tańszy sklep dla każdego produktu: $2$ zeszyty w „Kredce” ($3{,}50\text{ zł}$ za sztukę), blok w „Plastusiu” ($5{,}50\text{ zł}$), klej w „Kredce” ($4{,}00\text{ zł}$) oraz kredki w „Plastusiu” ($15{,}00\text{ zł}$).'
    eq: '2 \cdot 3{,}50\text{ zł} = 7{,}00\text{ zł}'
    op: 'Zapisujemy sumę cen wszystkich wybranych produktów'
    why: 'Dodajemy koszt $2$ zeszytów i pozostałych trzech artykułów, żeby poznać cenę całego zestawu.'
  - label: 'Krok 2 – Suma całego zestawu'
    eq: '7{,}00\text{ zł} + 5{,}50\text{ zł} + 4{,}00\text{ zł} + 15{,}00\text{ zł}'
    op: 'Dodajemy najpierw pełne złotówki ($7 + 4 + 15 = 26$), a potem $5{,}50$'
    why: 'Połączenie samych pełnych złotówek bardzo ułatwia rachunek w głowie.'
  - eq: '26{,}00\text{ zł} + 5{,}50\text{ zł} = 31{,}50\text{ zł}'
result: '**Odpowiedź:** Kupując każdy produkt w tańszym sklepie, Milena zapłaciłaby **$31{,}50\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: Czytamy tabele
questions:
  - question: Jak nazywa się poziomy pas komórek biegnący od lewej do prawej strony tabeli?
    options:
      - text: wiersz
        correct: true
      - text: kolumna
        feedback: Kolumna biegnie pionowo – z góry na dół.
      - text: komórka
        feedback: Komórka to jedno pojedyncze okienko na skrzyżowaniu wiersza i kolumny.
      - text: legenda
  - question: W cenniku aquaparku bilet normalny w dzień powszedni kosztuje 34,00 zł, a ulgowy 24,00 zł. Ile zapłaci mama z jednym dzieckiem we wtorek?
    options:
      - text: '58,00 zł'
        correct: true
      - text: '71,00 zł'
        feedback: 71,00 zł to cena z kolumny „Weekend” (42 + 29). Wtorek to dzień powszedni!
      - text: '98,00 zł'
        feedback: Bilet rodzinny (98 zł) jest dla 4 osób, a tu idą tylko 2 osoby.
      - text: '48,00 zł'
    explanation: '$34{,}00\text{ zł} + 24{,}00\text{ zł} = 58{,}00\text{ zł}$.'
  - question: Ile minut jedzie autobus linii 14 między przystankiem „Szkoła” a przystankiem „Park” (sprawdź w dowolnym kursie z tabeli)?
    options:
      - text: '8 minut'
        correct: true
      - text: '13 minut'
        feedback: 13 minut trwa odcinek od Dworca do Szkoły.
      - text: '9 minut'
        feedback: 9 minut trwa ostatni odcinek – od Parku do Stadionu.
      - text: '30 minut'
    explanation: 'Na przykład w Kursie 1: od 07:28 do 07:36 mija dokładnie 8 minut.'
  - question: Co ile minut odjeżdżają autobusy między Kursem 2 (07:40) a Kursem 3 (08:10)?
    options:
      - text: 'co 30 minut'
        correct: true
      - text: 'co 25 minut'
        feedback: 25 minut mija między Kursem 1 (07:15) a Kursem 2 (07:40).
      - text: 'co 35 minut'
        feedback: 35 minut mija między Kursem 3 (08:10) a Kursem 4 (08:45).
      - text: 'co 70 minut'
  - question: Na co warto zwrócić uwagę przy czytaniu tabeli z cenami? Zaznacz wszystkie prawdziwe zdania.
    multiple: true
    options:
      - text: Na nagłówki kolumn i wierszy, żeby nie pomylić kolumn (np. dzień powszedni i weekend).
        correct: true
      - text: Na jednostki i liczbę sztuk (np. cena za 1 sztukę czy za cały pakiet).
        correct: true
      - text: Na łączny koszt całego zestawu, a nie tylko jednego najtańszego produktu.
        correct: true
      - text: Wystarczy spojrzeć wyłącznie na pierwszą liczbę w tabeli.
        feedback: Pierwsza liczba mówi tylko o jednym wierszu i jednej kolumnie.
```

## Podsumowanie

- Tabela porządkuje dane w poziomych **wierszach** i pionowych **kolumnach**, a pojedyncze okienko to **komórka**.
- Czytanie tabeli zaczynaj zawsze od **tytułu, nagłówków i jednostek**.
- Porównując ceny w sklepach lub cennikach, obliczaj **łączny koszt całego zakupu** (np. bilet rodzinny kontra osobne bilety albo pełny koszyk zakupów).
- W rozkładach jazdy kolumny i wiersze pozwalają błyskawicznie obliczyć czas przejazdu i wybrać najlepszy kurs.
