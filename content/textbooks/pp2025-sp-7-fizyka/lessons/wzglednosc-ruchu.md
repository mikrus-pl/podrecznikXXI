---
title: "Ruch jest względny: układ odniesienia, tor i droga"
requirements: ["II.1", "II.2", "II.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, że ruch zawsze opisujemy względem jakiegoś ciała, i podasz przykłady względności ruchu,
  - odróżnisz tor od drogi oraz ruch prostoliniowy od krzywoliniowego,
  - pokażesz, że tor i droga zależą od tego, względem czego patrzymy,
  - przeliczysz sekundy, minuty i godziny.
keywords: [ruch, spoczynek, względność ruchu, ciało odniesienia, układ odniesienia, tor, droga, ruch prostoliniowy, ruch krzywoliniowy, jednostki czasu]
---

## Który pociąg odjeżdża?

Siedzisz w pociągu na stacji. Za oknem stoi drugi pociąg. Nagle jego wagony zaczynają przesuwać się za szybą. Przez chwilę nie wiesz: rusza Twój pociąg czy tamten?

Wystarczy spojrzeć na peron albo na latarnię. Jeśli latarnia stoi w miejscu, odjeżdża tamten pociąg. Jeśli latarnia przesuwa się za oknem – ruszył Twój.

Oko nie widzi ruchu „samego w sobie”. Widzi tylko, że coś **zmienia położenie względem czegoś innego**. Od tej obserwacji zaczyna się opis ruchu w fizyce.

## Ruch zawsze względem czegoś

Pasażer siedzi w fotelu jadącego pociągu. Czy się porusza?

- **Względem wagonu** – nie. Cały czas jest w tym samym miejscu, przy tym samym oknie.
- **Względem peronu** – tak. Oddala się od niego razem z pociągiem, na przykład z prędkością $100\ \text{km/h}$.

Obie odpowiedzi są poprawne. Różnią się tylko tym, względem czego patrzymy. Ciało, względem którego opisujemy ruch, nazywamy **ciałem odniesienia**.

```callout
kind: definicja
title: Ciało odniesienia i układ odniesienia
text: '**Ciało odniesienia** to ciało, względem którego opisujemy ruch innych ciał (peron, wagon, Ziemia). **Układ odniesienia** to ciało odniesienia razem z miarką i zegarem – tym, czym mierzymy położenie i czas.'
```

```callout
kind: zapamietaj
title: Ruch jest względny
text: 'To samo ciało może **spoczywać** względem jednego ciała i **poruszać się** względem innego. Dlatego gdy mówimy o ruchu, zawsze trzeba podać, względem czego. Gdy tego nie mówimy, zwykle mamy na myśli ruch względem Ziemi.'
```

Ty też teraz się poruszasz, choć siedzisz w ławce. Względem klasy spoczywasz. Względem osi Ziemi obracasz się razem z Polską z prędkością około $280\ \text{m/s}$ – to ponad $1000\ \text{km/h}$. A względem Słońca pędzisz razem z Ziemią po orbicie około $30\ \text{km}$ w każdej sekundzie.

## Statek Galileusza

Prawie 400 lat temu Galileusz zadał takie pytanie: statek płynie równo po spokojnym morzu. Żeglarz na szczycie masztu puszcza kamień. Gdzie kamień spadnie: u stóp masztu czy za masztem, bliżej rufy?

Wielu uczonych tamtych czasów odpowiadało: za masztem, bo zanim kamień spadnie, statek odpłynie do przodu. Sprawdź w scenie, kto ma rację.

```scene
model: fizyka/wzglednosc-ruchu
title: Kamień spada z masztu płynącego statku
caption: 'Przełącznik na górze rysunku zmienia kamerę: stoi na brzegu albo płynie ze statkiem. Jasna linia to tor kamienia od chwili upuszczenia, przerywane – tory żeglarza i obserwatora. Pomijamy opór powietrza, statek płynie ze stałą prędkością, film jest zwolniony. Przycisk „płyń” uruchamia ruch.'
height: 460
params: { tryb: statek, widok: ziemia, v: 5 }
controls:
  - id: widok
    label: Skąd patrzysz
    type: choice
    options: [{ value: ziemia, label: z brzegu }, { value: pojazd, label: ze statku }]
  - { id: v, label: Prędkość statku, type: slider, min: 0, max: 8, step: 1, value: 5, unit: m/s }
steps:
  - title: Patrzymy z brzegu
    text: 'Statek płynie równo z prędkością **5 m/s**. Żeglarz na platformie masztu trzyma kamień **10 m** nad pokładem i go puszcza. Kamera stoi na brzegu.'
    state: { widok: ziemia, v: 5 }
    focus: zeglarz
  - title: Kamień spada u stóp masztu
    text: 'Kamień ląduje u stóp masztu – dokładnie pod miejscem, w którym go puszczono. W ręce żeglarza płynął razem ze statkiem – też z prędkością 5 m/s do przodu. Po puszczeniu nic go w poziomie nie hamuje, więc przez 1,4 s spadania przesuwa się do przodu o około 7 m. Tyle samo co maszt.'
    state: { widok: ziemia, v: 5 }
    focus: kamien
  - title: Patrzymy ze statku
    text: 'Teraz kamera płynie razem ze statkiem. Statek stoi w kadrze, a brzeg z obserwatorem i boje odpływają do tyłu. Kamień spada **pionowo w dół** – tak samo jak ołówek, który upuszczasz w klasie.'
    state: { widok: pojazd, v: 5 }
    focus: kamien
  - title: Dwa różne tory
    text: 'Jasna linia to **tor** kamienia – linia, po której się poruszał. Względem statku to **odcinek pionowy**. Względem brzegu to **łuk**. Ruch jest ten sam, a tory są różne, bo patrzymy z różnych miejsc.'
    state: { widok: ziemia, v: 5 }
    focus: tor
  - title: Dwie różne drogi
    text: '**Droga** to długość toru. Względem statku kamień przebył **10,0 m**, względem brzegu – około **12,8 m**, bo przesunął się też w bok. Żeglarz względem statku stoi, a względem brzegu przepłynął ponad 7 m.'
    state: { widok: ziemia, v: 5 }
    focus: liczby
  - title: Twoja kolej
    text: 'Zmień suwakiem prędkość statku i uruchom ruch. Jak wygląda tor kamienia względem brzegu, gdy statek płynie szybciej? A jaki jest, gdy statek stoi przy brzegu (0 m/s)?'
    state: { widok: ziemia, v: 8 }
parts:
  - id: statek
    name: Statek
    text: 'Kadłub 16 m, maszt na środku. Płynie ze stałą prędkością, którą ustawiasz suwakiem.'
  - id: zeglarz
    name: Żeglarz
    text: 'Stoi na platformie masztu. Względem statku spoczywa, względem brzegu płynie razem ze statkiem.'
  - id: kamien
    name: Kamień
    text: 'Puszczony z brzegu platformy, 10 m nad pokładem. Spada przez około 1,4 s i ląduje u stóp masztu – dokładnie pod miejscem, w którym go puszczono.'
  - id: tor
    name: Tor kamienia
    text: 'Linia, po której poruszał się kamień od chwili upuszczenia. Jej kształt zależy od tego, skąd patrzymy.'
  - id: obserwator
    name: Obserwator na brzegu
    text: 'Stoi na pomoście. Względem brzegu spoczywa. Gdy kamera płynie ze statkiem, obserwator „odpływa” do tyłu.'
  - id: boje
    name: Boje
    text: 'Stoją w wodzie co 5 m. Po nich widać, jak daleko przepłynął statek względem brzegu.'
  - id: liczby
    name: Drogi
    text: 'Drogi kamienia, żeglarza i obserwatora od chwili upuszczenia kamienia – liczone względem tego, skąd patrzy kamera.'
```

## Tor i droga

Samolot na niebie zostawia białą smugę. Sanki na śniegu zostawiają ślad płóz. Taka linia pokazuje, którędy ciało się poruszało.

```callout
kind: definicja
title: Tor i droga
text: '**Tor** to linia, po której porusza się ciało. **Droga** to długość toru przebytego przez ciało. Drogę oznaczamy literą $s$ i mierzymy w metrach ($\text{m}$) albo kilometrach ($\text{km}$).'
```

Tor to **kształt** – rysunek. Droga to **liczba z jednostką**. Po kształcie toru nazywamy ruch:

- **ruch prostoliniowy** – tor jest odcinkiem prostej: winda jadąca w górę, kulka tocząca się po prostej rynience, kamień spadający względem statku;
- **ruch krzywoliniowy** – tor jest krzywą: koszyk diabelskiego młyna (okrąg), piłka rzucona do kosza (łuk), samochód na zakręcie.

Droga mówi, **ile** ciało przebyło, a nie **gdzie** się zatrzymało. Ola przebiegła jedno okrążenie bieżni i stanęła tam, gdzie zaczynała. Jej droga to $400\ \text{m}$, chociaż od startu dzieli ją $0\ \text{m}$.

## Kamyk w oponie roweru

Tor zależy od układu odniesienia także wtedy, gdy nic nie spada. Popatrz na mały kamyk, który utkwił w bieżniku opony jadącego roweru.

```scene
model: fizyka/wzglednosc-ruchu
title: Tor kamyka w oponie – z jezdni i z roweru
caption: 'Rower jedzie ze stałą prędkością 3 m/s, koło ma promień 35 cm. Przebieg trwa jeden pełny obrót koła. Jasna linia to tor kamyka, przerywana – tor osi koła. Film jest zwolniony 5 razy.'
height: 440
params: { tryb: kolo, widok: ziemia }
controls:
  - id: widok
    label: Skąd patrzysz
    type: choice
    options: [{ value: ziemia, label: z jezdni }, { value: pojazd, label: z roweru }]
steps:
  - title: Patrzymy z jezdni
    text: 'Rower rusza w prawo. Kamyk zaczyna przy samej jezdni. Kamera stoi przy drodze.'
    state: { widok: ziemia }
    focus: wentyl
  - title: Łuk z ostrymi ząbkami
    text: 'Względem jezdni kamyk rysuje łuk: wznosi się nad oś koła, a potem opada i na chwilę dotyka jezdni. Ten łuk ma swoją nazwę – **cykloida**. Oś koła w tym czasie jedzie po linii prostej.'
    state: { widok: ziemia }
    focus: tor
  - title: Patrzymy z roweru
    text: 'Kamera jedzie razem z rowerem. Rower stoi w kadrze, jezdnia przesuwa się do tyłu. Względem roweru kamyk porusza się po **okręgu**.'
    state: { widok: pojazd }
    focus: tor
  - title: Porównaj drogi
    text: 'Po jednym obrocie koła rower przejechał **2,20 m** – tyle, ile wynosi obwód koła. Kamyk przebył względem roweru też 2,20 m (okrąg), ale względem jezdni – **2,80 m**. Ten sam kamyk, w tym samym czasie, dwie różne drogi.'
    state: { widok: ziemia }
    focus: liczby
parts:
  - id: rower
    name: Rower
    text: 'Jedzie po prostej ze stałą prędkością 3 m/s. Koła mają promień 35 cm.'
  - id: wentyl
    name: Kamyk w oponie
    text: 'Tkwi w bieżniku opony przedniego koła. Na starcie dotyka jezdni.'
  - id: tor
    name: Tor kamyka
    text: 'Względem jezdni – cykloida (łuk z ostrym ząbkiem przy jezdni). Względem roweru – okrąg.'
  - id: jezdnia
    name: Jezdnia
    text: 'Kreski co 0,5 m, liczby co 1 m. Gdy kamera jedzie z rowerem, jezdnia przesuwa się do tyłu.'
  - id: liczby
    name: Drogi
    text: 'Drogi kamyka, osi koła i jezdni po jednym obrocie koła – względem tego, skąd patrzy kamera.'
```

```callout
kind: zapamietaj
title: Tor i droga zależą od układu odniesienia
text: 'Ten sam ruch opisany względem różnych ciał może mieć **różny tor** i **różną drogę**. Zanim porównasz dwa opisy ruchu, sprawdź, czy dotyczą tego samego układu odniesienia.'
```

## Czas ruchu: sekundy, minuty, godziny

Żeby opisać ruch, potrzebujemy też **czasu**. W fizyce podstawową jednostką czasu jest **sekunda** ($\text{s}$). Na co dzień używamy też minut i godzin:

$$
1\ \text{min} = 60\ \text{s}, \qquad 1\ \text{h} = 60\ \text{min} = 3600\ \text{s}
$$

Godzina ma $3600$ sekund, bo to $60$ minut po $60$ sekund. Przeliczając, pamiętaj o jednej regule: z **większej** jednostki na **mniejszą** mnożymy (liczba rośnie), z **mniejszej** na **większą** dzielimy (liczba maleje).

| zamiana | co robimy | przykład |
|---|---|---|
| $\text{h} \to \text{min}$ | mnożymy przez $60$ | $1{,}5\ \text{h} = 90\ \text{min}$ |
| $\text{min} \to \text{s}$ | mnożymy przez $60$ | $2{,}5\ \text{min} = 150\ \text{s}$ |
| $\text{h} \to \text{s}$ | mnożymy przez $3600$ | $0{,}5\ \text{h} = 1800\ \text{s}$ |
| $\text{s} \to \text{min}$ | dzielimy przez $60$ | $90\ \text{s} = 1{,}5\ \text{min}$ |
| $\text{min} \to \text{h}$ | dzielimy przez $60$ | $45\ \text{min} = 0{,}75\ \text{h}$ |
| $\text{s} \to \text{h}$ | dzielimy przez $3600$ | $900\ \text{s} = 0{,}25\ \text{h}$ |

```callout
kind: uwaga
title: Półtorej godziny to nie godzina i pięćdziesiąt minut
text: 'Godzina ma $60$ minut, a nie $100$. Dlatego $1{,}5\ \text{h}$ to $1\ \text{h}\ 30\ \text{min}$, a $0{,}2\ \text{h}$ to $12\ \text{min}$. Cyfr po przecinku nie przepisuj jako minut – zawsze mnóż przez $60$.'
```

```derivation
title: Przykład – jak długo jedzie pociąg?
intro: 'Pociąg odjeżdża o 7:48, a przyjeżdża o 9:13. Ile trwa jazda? Podaj czas w minutach, w sekundach i w godzinach.'
idea: 'Najłatwiej liczyć „do pełnej godziny”: najpierw minuty do 8:00, potem pełna godzina do 9:00, potem minuty do 9:13. Dopiero na końcu przeliczamy minuty na sekundy i godziny.'
steps:
  - eq: '7{:}48 \to 8{:}00\colon\ 12\ \text{min}'
    op: 'Pełna godzina do 9:00'
  - eq: '8{:}00 \to 9{:}00\colon\ 60\ \text{min}'
    op: 'Jeszcze kilka minut do 9:13'
  - eq: '9{:}00 \to 9{:}13\colon\ 13\ \text{min}'
    op: 'Dodajemy trzy odcinki'
  - eq: 't = 12\ \text{min} + 60\ \text{min} + 13\ \text{min} = 85\ \text{min}'
    op: 'Minuty na sekundy: mnożymy przez $60$'
  - eq: 't = 85 \cdot 60\ \text{s} = 5100\ \text{s}'
    op: 'Minuty na godziny: dzielimy przez $60$'
    why: 'Godzina to większa jednostka niż minuta, więc godzin będzie mniej niż minut – liczbę minut dzielimy przez $60$.'
  - eq: 't = 85 : 60\ \text{h} \approx 1{,}4\ \text{h}'
final: 't = 85\ \text{min} = 5100\ \text{s} \approx 1{,}4\ \text{h}'
result: 'Jazda trwa **1 h 25 min**, czyli $85\ \text{min}$, $5100\ \text{s}$ albo około $1{,}4\ \text{h}$ (zaokrąglone do dwóch cyfr znaczących).'
```

## Twoja kolej

```reveal
title: Zadanie 1 – przelicz czas
prompt: 'Przelicz: a) $2\ \text{h}\ 15\ \text{min}$ na minuty, b) $0{,}2\ \text{h}$ na minuty, c) $210\ \text{s}$ na minuty, d) $3\ \text{h}$ na sekundy.'
hint: 'Z większej jednostki na mniejszą – mnożysz. Z mniejszej na większą – dzielisz.'
parts:
  - label: 'a)'
    task: '2\ \text{h}\ 15\ \text{min}'
    steps:
      - eq: '2\ \text{h} = 2 \cdot 60\ \text{min} = 120\ \text{min}'
        op: 'Dodajemy pozostałe minuty'
      - eq: '120\ \text{min} + 15\ \text{min} = 135\ \text{min}'
    final: '2\ \text{h}\ 15\ \text{min} = 135\ \text{min}'
  - label: 'b)'
    task: '0{,}2\ \text{h}'
    steps:
      - eq: '0{,}2 \cdot 60\ \text{min} = 12\ \text{min}'
    final: '0{,}2\ \text{h} = 12\ \text{min}'
  - label: 'c)'
    task: '210\ \text{s}'
    steps:
      - eq: '210 : 60\ \text{min} = 3{,}5\ \text{min}'
    final: '210\ \text{s} = 3{,}5\ \text{min} = 3\ \text{min}\ 30\ \text{s}'
  - label: 'd)'
    task: '3\ \text{h}'
    steps:
      - eq: '3 \cdot 3600\ \text{s} = 10\,800\ \text{s}'
    final: '3\ \text{h} = 10\,800\ \text{s}'
```

```reveal
title: Zadanie 2 – kto ma rację?
prompt: 'Ania jedzie windą z parteru na 10. piętro. Bartek mówi: „Ania się porusza”. Ania odpowiada: „Nie ruszam się – stoję cały czas w tym samym miejscu”. Kto ma rację? Jaki jest tor Ani względem budynku?'
hint: 'Sprawdź, względem czego mówi każde z nich.'
answer: 'Rację mają **oboje**, bo mówią o różnych układach odniesienia. Względem kabiny windy Ania spoczywa. Względem budynku porusza się w górę. Jej tor względem budynku to **odcinek pionowy** – to ruch prostoliniowy.'
```

## Sprawdź się

```quiz
title: Względność ruchu, tor, droga i czas
questions:
  - question: 'Kierowca siedzi w jadącym autobusie. Względem czego **spoczywa**?'
    options:
      - text: 'względem fotela pasażera w tym autobusie'
        correct: true
      - text: 'względem przystanku'
        feedback: 'Przystanek stoi przy drodze, a autobus od niego odjeżdża – kierowca porusza się względem przystanku.'
      - text: 'względem drzew przy drodze'
        feedback: 'Drzewa zostają z tyłu – względem nich kierowca jedzie.'
  - question: 'Kamień spada z masztu płynącego statku. Jaki jest jego tor względem brzegu?'
    options:
      - text: 'łuk'
        correct: true
      - text: 'odcinek pionowy'
        feedback: 'Odcinek pionowy to tor względem statku. Względem brzegu kamień przesuwa się też do przodu razem ze statkiem.'
      - text: 'okrąg'
        feedback: 'Po okręgu porusza się np. kamyk w oponie względem roweru. Kamień nie krąży, tylko spada.'
  - question: 'Ola przebiegła dwa pełne okrążenia bieżni o długości 400 m i stanęła na starcie. Jaką drogę przebiegła?'
    options:
      - text: '800 m'
        correct: true
      - text: '0 m'
        feedback: 'Ola stoi w miejscu startu, ale droga to długość toru, który przebiegła – nie odległość od startu.'
      - text: '400 m'
        feedback: 'Jedno okrążenie to 400 m, a Ola przebiegła dwa.'
  - question: 'Który ruch jest prostoliniowy?'
    options:
      - text: 'winda jadąca z parteru na 5. piętro'
        correct: true
      - text: 'koszyk diabelskiego młyna'
        feedback: 'Koszyk krąży po okręgu – to ruch krzywoliniowy.'
      - text: 'piłka rzucona do kosza'
        feedback: 'Piłka leci po łuku – to ruch krzywoliniowy.'
  - question: 'Ile minut to $0{,}25\ \text{h}$?'
    options:
      - text: '15 min'
        correct: true
      - text: '25 min'
        feedback: 'Godzina ma 60 minut, a nie 100. Pomnóż: $0{,}25 \cdot 60 = 15$.'
      - text: '2,5 min'
        feedback: 'Tu tylko przesunięto przecinek. Trzeba pomnożyć przez $60$: $0{,}25 \cdot 60 = 15$.'
    explanation: 'Z godzin na minuty mnożymy przez $60$: $0{,}25 \cdot 60\ \text{min} = 15\ \text{min}$, czyli kwadrans.'
  - question: 'Ile sekund to $1\ \text{h}\ 20\ \text{min}$?'
    options:
      - text: '4800 s'
        correct: true
      - text: '120 s'
        feedback: 'To byłoby 2 minuty. Najpierw zamień wszystko na minuty: $60 + 20 = 80\ \text{min}$.'
      - text: '8000 s'
        feedback: 'Minuta ma 60 sekund, a nie 100.'
    explanation: '$1\ \text{h}\ 20\ \text{min} = 80\ \text{min}$, a $80 \cdot 60\ \text{s} = 4800\ \text{s}$.'
```

## Podsumowanie

- Ruch to zmiana położenia **względem innego ciała** – ciała odniesienia. Ciało odniesienia z miarką i zegarem to **układ odniesienia**.
- Ruch i spoczynek są **względne**: pasażer spoczywa względem wagonu, a porusza się względem peronu.
- **Tor** to linia, po której porusza się ciało; **droga** to długość tego toru. Tor i droga zależą od układu odniesienia.
- Ruch nazywamy **prostoliniowym**, gdy tor jest odcinkiem prostej, i **krzywoliniowym**, gdy tor jest krzywą.
- $1\ \text{min} = 60\ \text{s}$, $1\ \text{h} = 60\ \text{min} = 3600\ \text{s}$. Z większej jednostki na mniejszą mnożymy, z mniejszej na większą dzielimy.
