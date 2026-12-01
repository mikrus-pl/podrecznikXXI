---
title: "Wodorotlenki i zasady: związki jonowe metali"
requirements: ["VI.1", "VI.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę jonową wodorotlenków jako związków kationów metalu i anionów wodorotlenkowych OH⁻,'
  - 'zapiszesz wzór sumaryczny wodorotlenku na podstawie nazwy (z poprawnym użyciem nawiasów) oraz podasz nazwę na podstawie wzoru,'
  - 'odróżnisz pojęcia wodorotlenek i zasada oraz wskażesz, które wodorotlenki tworzą zasady.'
keywords: [wodorotlenek, zasada, związek jonowy, kation metalu, anion wodorotlenkowy, grupa wodorotlenkowa, wzór sumaryczny wodorotlenku, wartościowość metalu]
---

## Co łączy mydło, wapno w sadzie i środek do rur?

Kiedy myjesz ręce mydłem, czujesz charakterystyczną śliskość. Wiosną w sadach widać pnie drzew pomalowane na biało wapnem gaszonym. Z kolei gdy w kuchni zatka się zlew, dorośli sięgają po specjalne białe granulki do udrażniania rur, na których widnieje ostry znak ostrzegawczy: substancja żrąca!

Za właściwości wszystkich tych substancji odpowiada inna wielka rodzina związków chemicznych – **wodorotlenki**. Mają one budowę zupełnie inną niż poznane przed chwilą kwasy. Jeśli kwasy (jako czyste substancje) składają się z pojedynczych cząsteczek, to wodorotlenki w stanie stałym tworzą **kryształy jonowe**!

## Budowa jonowa wodorotlenków – kation metalu i anion OH⁻

Zacznij od obrazu: jeden kation metalu i tyle anionów $\text{OH}^-$, ile wynosi jego ładunek.

```scene
model: chemia/dysocjacja
title: 'Wodorotlenek: kation metalu i aniony OH⁻'
caption: 'Scena pokazuje jeden kation metalu i przypadające na niego aniony. W prawdziwym krysztale takich jonów są miliardy, ułożone w regularną sieć. Wielkości jonów są umowne.'
height: 440
params: { jony: true, rownanie: false, rozpad: false }
controls:
  - id: zwiazek
    label: Wodorotlenek
    type: choice
    options: [{ value: naoh, label: 'NaOH' }, { value: koh, label: 'KOH' }, { value: caoh2, label: 'Ca(OH)₂' }, { value: aloh3, label: 'Al(OH)₃' }, { value: cuoh2, label: 'Cu(OH)₂' }, { value: feoh3, label: 'Fe(OH)₃' }]
steps:
  - title: Dwa jony
    text: 'Wodorotlenek sodu: fioletowy **kation** $\text{Na}^+$ i jeden **anion wodorotlenkowy** $\text{OH}^-$. Plus i minus się równoważą – związek jest obojętny.'
    state: { zwiazek: naoh }
  - title: Anion z dwóch atomów
    text: 'Anion $\text{OH}^-$ to tlen i wodór związane na stałe. Cała para niesie **jeden** ładunek ujemny, dlatego grupa $\text{OH}$ ma wartościowość I.'
    state: { zwiazek: naoh }
    focus: grupa-oh
  - title: 'Ładunek 2+ potrzebuje dwóch anionów'
    text: 'Kation wapnia ma ładunek $2+$. Żeby go zrównoważyć, potrzeba **dwóch** anionów $\text{OH}^-$. Stąd nawias i dwójka we wzorze $\text{Ca(OH)}_2$.'
    state: { zwiazek: caoh2 }
  - title: 'Ładunek 3+ – trzy aniony'
    text: 'Glin tworzy kation $\text{Al}^{3+}$, więc wokół niego stoją **trzy** aniony $\text{OH}^-$: $\text{Al(OH)}_3$.'
    state: { zwiazek: aloh3 }
  - title: Liczba za nawiasem zdradza metal
    text: 'We wzorze $\text{Cu(OH)}_2$ są dwie grupy $\text{OH}$, więc miedź ma tu wartościowość II. Miedź ma zmienną wartościowość, dlatego podajemy ją w nazwie: wodorotlenek miedzi**(II)**.'
    state: { zwiazek: cuoh2 }
  - title: Twoja kolej
    text: 'Wybierz pod sceną $\text{KOH}$ i $\text{Fe(OH)}_3$. Zanim klikniesz, powiedz, ile anionów $\text{OH}^-$ zobaczysz przy kationie.'
    state: { zwiazek: koh }
parts:
  - id: metal
    name: Kation metalu
    text: 'Jon dodatni. Liczba przy plusie to jego ładunek – taka sama jak wartościowość metalu.'
  - id: grupa-oh
    name: Anion wodorotlenkowy
    text: 'Atom tlenu i atom wodoru związane na stałe. Cała para ma ładunek $1-$, dlatego grupa $\text{OH}$ ma zawsze wartościowość I.'
  - id: woda
    name: Zlewka z wodą
    text: 'Woda rozdziela jony tylko tych wodorotlenków, które się w niej rozpuszczają.'
  - id: osad
    name: Osad
    text: 'Wodorotlenek, który nie rozpuszcza się w wodzie, opada na dno. Jony zostają razem, więc **zasada nie powstaje**.'
  - id: rownanie
    name: Podpis pod zlewką
    text: 'Jony tworzące wodorotlenek i wartościowość metalu albo to, co stało się z wodorotlenkiem w wodzie.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Wodorotlenki metali 1. i 2. grupy oraz ich roztwory niszczą skórę i oczy. Pracuje się z nimi w okularach ochronnych i rękawicach.'
```

Przypomnijmy od zera, czym jest **związek jonowy**. Zamiast pojedynczych, oddzielnych cząsteczek mamy w nim ciasno ułożoną, regularną sieć naprzemiennych drobin obdarzonych ładunkiem elektrycznym:

- **kationów** – jonów o ładunku **dodatnim** (w wodorotlenkach są to zawsze **kationy metalu**, np. $\text{Na}^+$, $\text{Ca}^{2+}$, $\text{Al}^{3+}$),
- **anionów** – jonów o ładunku **ujemnym** (w wodorotlenkach są to zawsze **aniony wodorotlenkowe** $\text{OH}^-$).

Anion wodorotlenkowy $\text{OH}^-$ składa się z jednego atomu tlenu i jednego atomu wodoru związanych ze sobą na stałe, a cała taka para niesie pojedynczy ładunek ujemny ($1-$). Dlatego mówimy, że **grupa wodorotlenkowa $\text{OH}$ jest zawsze jednowartościowa (wartościowość I)**.

Ponieważ cały kryształ wodorotlenku musi być **elektrycznie obojętny** (suma ładunków dodatnich musi dokładnie równoważyć sumę ładunków ujemnych), liczba anionów $\text{OH}^-$ przypadających na jeden kation metalu równa się dokładnie ładunkowi tego kationu – czyli **wartościowości metalu** $n$:

$$
\text{M(OH)}_n
$$

gdzie $\text{M}$ to symbol metalu, a $n$ to jego wartościowość (równa liczbie ładunków dodatnich kationu $\text{M}^{n+}$).

```callout
kind: definicja
title: Wodorotlenek
text: '**Wodorotlenki** to związki chemiczne o **budowie jonowej**, zbudowane z **kationów metalu** ($\text{M}^{n+}$) oraz **anionów wodorotlenkowych** ($\text{OH}^-$). Ich ogólny wzór sumaryczny zapisujemy jako $\text{M(OH)}_n$, gdzie $n$ oznacza wartościowość metalu.'
```

```callout
kind: uwaga
title: 'Dlaczego nawiasy w $\text{Ca(OH)}_2$ są absolutnie konieczne?'
text: 'Jeśli metal ma wartościowość I (np. sód $\text{Na}$), do jednego kationu $\text{Na}^+$ pasuje tylko jeden anion $\text{OH}^-$, więc nie piszemy jedynki ani nawiasu: $\text{NaOH}$. Kiedy jednak wartościowość metalu jest większa niż I (np. wapń $\text{Ca}^{2+}$ potrzebuje dwóch anionów $\text{OH}^-$), musimy ująć całą grupę w nawias: **$\text{Ca(OH)}_2$**. Błędny zapis „$\text{CaOH}_2$” oznaczałby jeden atom tlenu i dwa atomy wodoru zamiast dwóch całych grup $\text{OH}$!'
```

## Jak zapisać wzór wodorotlenku z nazwy i nazwę ze wzoru?

Żeby bezbłędnie pisać wzory i nazwy wodorotlenków, wystarczy zajrzeć do układu okresowego pierwiastków i pamiętać dwie krótkie zasady o wartościowości metali:

1. **Metale o stałej wartościowości** – w nazwie **nie podajemy** cyfry rzymskiej:
   - **grupa 1** ($\text{Li}$, $\text{Na}$, $\text{K}$) – zawsze wartościowość **I** ($\text{Li}^+$, $\text{Na}^+$, $\text{K}^+$),
   - **grupa 2** ($\text{Mg}$, $\text{Ca}$, $\text{Ba}$) – zawsze wartościowość **II** ($\text{Mg}^{2+}$, $\text{Ca}^{2+}$, $\text{Ba}^{2+}$),
   - **glin** z grupy 13 ($\text{Al}$) – zawsze wartościowość **III** ($\text{Al}^{3+}$).
2. **Metale o zmiennej wartościowości** (np. miedź $\text{Cu}$, żelazo $\text{Fe}$) – w nazwie **musimy podać** ich wartościowość cyfrą rzymską w nawiasie, zaraz po nazwie metalu, bez spacji przed nawiasem:
   - $\text{Cu(OH)}_2$ – **wodorotlenek miedzi(II)**,
   - $\text{Fe(OH)}_3$ – **wodorotlenek żelaza(III)** (istnieje też wodorotlenek żelaza(II) $\text{Fe(OH)}_2$!).

```steps
title: Wzór sumaryczny wodorotlenku w czterech krokach
steps:
  - icon: 1️⃣
    title: Zapisz symbol metalu i grupę OH
    text: 'Dla wodorotlenku glinu zapisujesz obok siebie symbol metalu i grupę wodorotlenkową: $\text{Al}$ oraz $\text{OH}$.'
  - icon: 2️⃣
    title: Ustal wartościowość metalu
    text: 'Glin leży w 13. grupie układu okresowego, więc ma stałą wartościowość **III** (tworzy kation $\text{Al}^{3+}$). Grupa $\text{OH}$ ma zawsze wartościowość **I** (anion $\text{OH}^-$).'
  - icon: 3️⃣
    title: Dopasuj liczbę grup OH do ładunku metalu
    text: 'Aby zrównoważyć ładunek $3+$ jednego kationu $\text{Al}^{3+}$, potrzeba dokładnie **trzech** anionów $\text{OH}^-$.'
  - icon: 4️⃣
    title: Postaw nawias, gdy indeks wynosi 2 lub 3
    text: 'Zapisujesz gotowy wzór: $\text{Al(OH)}_3$. (Gdy wartościowość metalu wynosi I, jak w $\text{KOH}$, nie stawiasz ani nawiasu, ani jedynki!)'
done: 'A w drugą stronę? Liczba za nawiasem przy grupie $\text{OH}$ od razu zdradza wartościowość metalu!'
```

Sprawdźmy ten mechanizm na dziewięciu najczęściej spotykanych wodorotlenkach:

| Wzór sumaryczny | Nazwa wodorotlenku | Jony tworzące związek | Grupa metalu w układzie okresowym | Czy tworzy zasadę w wodzie? |
|---|---|---|---|---|
| $\text{LiOH}$ | wodorotlenek litu | $\text{Li}^+$, $\text{OH}^-$ | 1. grupa | tak (dobrze rozpuszczalny) |
| $\text{NaOH}$ | wodorotlenek sodu | $\text{Na}^+$, $\text{OH}^-$ | 1. grupa | tak (bardzo dobrze rozpuszczalny) |
| $\text{KOH}$ | wodorotlenek potasu | $\text{K}^+$, $\text{OH}^-$ | 1. grupa | tak (bardzo dobrze rozpuszczalny) |
| $\text{Mg(OH)}_2$ | wodorotlenek magnezu | $\text{Mg}^{2+}$, $2\,\text{OH}^-$ | 2. grupa | tak (bardzo słabo rozpuszczalny, ale roztwór jest zasadą) |
| $\text{Ca(OH)}_2$ | wodorotlenek wapnia | $\text{Ca}^{2+}$, $2\,\text{OH}^-$ | 2. grupa | tak (słabo rozpuszczalny – tworzy wodę wapienną) |
| $\text{Ba(OH)}_2$ | wodorotlenek baru | $\text{Ba}^{2+}$, $2\,\text{OH}^-$ | 2. grupa | tak (rozpuszczalny) |
| $\text{Al(OH)}_3$ | wodorotlenek glinu | $\text{Al}^{3+}$, $3\,\text{OH}^-$ | 13. grupa | **nie** (praktycznie nierozpuszczalny) |
| $\text{Fe(OH)}_3$ | wodorotlenek żelaza(III) | $\text{Fe}^{3+}$, $3\,\text{OH}^-$ | 8. grupa | **nie** (praktycznie nierozpuszczalny) |
| $\text{Cu(OH)}_2$ | wodorotlenek miedzi(II) | $\text{Cu}^{2+}$, $2\,\text{OH}^-$ | 11. grupa | **nie** (praktycznie nierozpuszczalny) |

## Wodorotlenek a zasada – czy to to samo?

W codziennej mowie te dwa słowa bywają mylone, ale w chemii różnica między nimi jest krystalicznie wyraźna i bardzo ważna!

Sprawdź to najpierw w scenie: wsyp wodorotlenek do wody i patrz, co dzieje się z jonami.

```scene
model: chemia/dysocjacja
title: 'Wodorotlenek czy zasada? Wsyp do wody'
caption: 'Model jednej porcji jonów. Wodorotlenki glinu, miedzi(II) i żelaza(III) są praktycznie nierozpuszczalne; wodorotlenek wapnia rozpuszcza się słabo. Barwy osadów: $\text{Cu(OH)}_2$ niebieski, $\text{Fe(OH)}_3$ rdzawobrązowy, $\text{Al(OH)}_3$ biały.'
height: 440
params: { jony: true, rownanie: false }
controls:
  - id: zwiazek
    label: Wodorotlenek
    type: choice
    options: [{ value: naoh, label: 'NaOH' }, { value: koh, label: 'KOH' }, { value: caoh2, label: 'Ca(OH)₂' }, { value: aloh3, label: 'Al(OH)₃' }, { value: cuoh2, label: 'Cu(OH)₂' }, { value: feoh3, label: 'Fe(OH)₃' }]
  - { id: rozpad, label: Wsyp do wody, type: toggle, value: false }
steps:
  - title: Suchy wodorotlenek sodu
    text: 'Stały $\text{NaOH}$: jony $\text{Na}^+$ i $\text{OH}^-$ trzymają się razem. To **wodorotlenek**, jeszcze nie zasada. Zwróć uwagę na znak – jest żrący.'
    state: { zwiazek: naoh, rozpad: false }
  - title: W wodzie jony się rozchodzą
    text: 'Wodorotlenek sodu rozpuścił się, a jony pływają osobno. Taki roztwór to **zasada sodowa** $\text{NaOH(aq)}$ – nazwa nad zlewką się zmieniła.'
    state: { zwiazek: naoh, rozpad: true }
  - title: Wodorotlenek miedzi(II)
    text: 'Teraz $\text{Cu(OH)}_2$. Budowa jest podobna: kation $\text{Cu}^{2+}$ i dwa aniony $\text{OH}^-$. Jak myślisz, co stanie się w wodzie?'
    state: { zwiazek: cuoh2, rozpad: false }
  - title: Niebieski osad na dnie
    text: 'Wodorotlenek miedzi(II) **nie rozpuszcza się**. Opada na dno jako niebieski osad, a jony zostają razem. To wodorotlenek, ale **nie zasada**.'
    state: { zwiazek: cuoh2, rozpad: true }
  - title: Wodorotlenek wapnia
    text: 'Wodorotlenek metalu 2. grupy. Rozpuszcza się słabo, ale to, co przeszło do roztworu, rozpada się na $\text{Ca}^{2+}$ i dwa $\text{OH}^-$. Powstaje zasada wapniowa, czyli **woda wapienna**.'
    state: { zwiazek: caoh2, rozpad: true }
  - title: Spoza 1. i 2. grupy
    text: 'Wodorotlenek żelaza(III) zachowuje się jak wodorotlenek miedzi(II): rdzawy osad, żadnej zasady.'
    state: { zwiazek: feoh3, rozpad: true }
  - title: Twoja kolej
    text: 'Przewidź, co stanie się z $\text{KOH}$ i z $\text{Al(OH)}_3$. Potem wybierz je pod sceną i wsyp do wody.'
    state: { zwiazek: koh, rozpad: false }
parts:
  - id: metal
    name: Kation metalu
    text: 'Jon dodatni. Liczba przy plusie to jego ładunek – taka sama jak wartościowość metalu.'
  - id: grupa-oh
    name: Anion wodorotlenkowy
    text: 'Atom tlenu i atom wodoru związane na stałe. Cała para ma ładunek $1-$, dlatego grupa $\text{OH}$ ma zawsze wartościowość I.'
  - id: woda
    name: Zlewka z wodą
    text: 'Woda rozdziela jony tylko tych wodorotlenków, które się w niej rozpuszczają.'
  - id: osad
    name: Osad
    text: 'Wodorotlenek, który nie rozpuszcza się w wodzie, opada na dno. Jony zostają razem, więc **zasada nie powstaje**.'
  - id: rownanie
    name: Podpis pod zlewką
    text: 'Jony tworzące wodorotlenek i wartościowość metalu albo to, co stało się z wodorotlenkiem w wodzie.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Wodorotlenki metali 1. i 2. grupy oraz ich roztwory niszczą skórę i oczy. Pracuje się z nimi w okularach ochronnych i rękawicach.'
```

Wsyp do jednej zlewki z wodą kilka białych granulek wodorotlenku sodu ($\text{NaOH}$), a do drugiej – odrobinę niebieskiego, galaretowatego osadu wodorotlenku miedzi(II) ($\text{Cu(OH)}_2$). Po zamieszaniu zobaczysz ogromną różnicę:
- wodorotlenek sodu błyskawicznie **rozpuści się w wodzie**, tworząc klarowny, śliski w dotyku roztwór – **zasadę sodową** $\text{NaOH(aq)}$,
- wodorotlenek miedzi(II) **nie rozpuści się** – jego niebieski osad po prostu opadnie na dno zlewki.

```callout
kind: definicja
title: Zasada
text: '**Zasady** to **wodne roztwory** wodorotlenków metali **1. i 2. grupy** układu okresowego pierwiastków chemicznych (np. zasada sodowa $\text{NaOH(aq)}$, zasada potasowa $\text{KOH(aq)}$, zasada wapniowa $\text{Ca(OH)}_2\text{(aq)}$).'
```

Zależność między wodorotlenkami a zasadami najłatwiej zapamiętać za pomocą prostego schematu:

```text
+-----------------------------------------------------------------------+
|  WSZYSTKIE WODOROTLENKI (związki stałe o budowie jonowej)             |
|  np. Cu(OH)2, Fe(OH)3, Al(OH)3  --> nierozpuszczalne w wodzie         |
|                                     (NIE tworzą zasad!)               |
|                                                                       |
|   +---------------------------------------------------------------+   |
|   |  WODOROTLENKI METALI 1. I 2. GRUPY (po rozpuszczeniu w wodzie)|   |
|   |  NaOH(aq), KOH(aq), LiOH(aq), Ca(OH)2(aq), Ba(OH)2(aq)...     |   |
|   |  ==> TWORZĄ ZASADY!                                           |   |
|   +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
```

```callout
kind: zapamietaj
title: Jedno zdanie, które rozwiązuje każdą pułapkę na sprawdzianie
text: '**Każda zasada powstaje z wodorotlenku (rozpuszczonego w wodzie), ale nie każdy wodorotlenek tworzy zasadę!** Nierozpuszczalne wodorotlenki metali spoza 1. i 2. grupy – jak $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$ czy $\text{Al(OH)}_3$ – są wodorotlenkami, lecz **nie są zasadami**.'
```

```callout
kind: ciekawostka
title: 'Wodorotlenki z 2. grupy – rozpuszczalność ma swoje stopnie'
text: 'Wodorotlenki 1. grupy ($\text{LiOH}$, $\text{NaOH}$, $\text{KOH}$) rozpuszczają się w wodzie znakomicie. W 2. grupie rozpuszczalność rośnie w dół grupy: $\text{Ba(OH)}_2$ rozpuszcza się dobrze, $\text{Ca(OH)}_2$ słabo (jego klarowny roztwór nazywamy **wodą wapienną**), a $\text{Mg(OH)}_2$ w wodzie rozpuszcza się w znikomej ilości – ale nawet ta odrobina, która przechodzi do roztworu, nadaje mu odczyn zasadowy.'
```

## Trening wzorów, nazw i zasad

Sprawdź, jak sprawnie przechodzisz od nazwy do wzoru i z powrotem.

```match
title: Połącz wzór sumaryczny z poprawną nazwą wodorotlenku
pairs:
  - { left: '$\text{KOH}$', right: 'wodorotlenek potasu' }
  - { left: '$\text{Ca(OH)}_2$', right: 'wodorotlenek wapnia' }
  - { left: '$\text{Al(OH)}_3$', right: 'wodorotlenek glinu' }
  - { left: '$\text{Cu(OH)}_2$', right: 'wodorotlenek miedzi(II)' }
  - { left: '$\text{Fe(OH)}_3$', right: 'wodorotlenek żelaza(III)' }
  - { left: '$\text{Ba(OH)}_2$', right: 'wodorotlenek baru' }
```

```reveal
title: 'Zadanie 1: Zapisz wzory sumaryczne z nazw'
prompt: 'Zapisz wzory sumaryczne następujących wodorotlenków i wskaż, które z nich po rozpuszczeniu w wodzie utworzą zasady: a) wodorotlenek litu, b) wodorotlenek magnezu, c) wodorotlenek żelaza(II), d) wodorotlenek glinu, e) wodorotlenek baru.'
hint: 'Lit leży w 1. grupie (I), magnez i bar w 2. grupie (II), glin w 13. grupie (III), a wartościowość żelaza podano w nawiasie (II). Pamiętaj o nawiasach przy $n > 1$!'
answer: 'a) $\text{LiOH}$ (1. grupa – tworzy zasadę), b) $\text{Mg(OH)}_2$ (2. grupa – tworzy zasadę, choć słabo się rozpuszcza), c) $\text{Fe(OH)}_2$ (8. grupa – nierozpuszczalny, nie tworzy zasady), d) $\text{Al(OH)}_3$ (13. grupa – nierozpuszczalny, nie tworzy zasady), e) $\text{Ba(OH)}_2$ (2. grupa – tworzy zasadę).'
```

```reveal
title: 'Zadanie 2: Nazwij wodorotlenki i znajdź błąd ucznia'
prompt: 'Podaj poprawne nazwy związków: $\text{NaOH}$, $\text{Fe(OH)}_3$, $\text{Cu(OH)}_2$, $\text{Mg(OH)}_2$. Następnie wyjaśnij, jakie **dwa błędy** popełniono w zapisie „wodorotlenek wapnia(II) ma wzór $\text{CaOH}_2$”.'
hint: 'Sprawdź, czy wapń ma stałą czy zmienną wartościowość, oraz przyjrzyj się brakowi nawiasów wokół grupy $\text{OH}$.'
answer: 'Poprawne nazwy: $\text{NaOH}$ – wodorotlenek sodu; $\text{Fe(OH)}_3$ – wodorotlenek żelaza(III); $\text{Cu(OH)}_2$ – wodorotlenek miedzi(II); $\text{Mg(OH)}_2$ – wodorotlenek magnezu. Dwa błędy w zapisie: 1) wapń leży w 2. grupie i ma stałą wartościowość II, więc w nazwie **nie dopisujemy** cyfry rzymskiej (poprawnie: **wodorotlenek wapnia**); 2) we wzorze brakuje nawiasów wokół grupy $\text{OH}$ – poprawny wzór to **$\text{Ca(OH)}_2$**.'
```

```flashcards
title: Szybka powtórka przed quizem
cards:
  - { front: 'Z jakich jonów składa się każdy wodorotlenek?', back: 'Z **kationów metalu** ($\text{M}^{n+}$) oraz **anionów wodorotlenkowych** ($\text{OH}^-$).' }
  - { front: 'Jaką wartościowość ma grupa wodorotlenkowa $\text{OH}$?', back: 'Zawsze **I** (ładunek anionu to $1-$).' }
  - { front: 'Kiedy we wzorze wodorotlenku stawiamy nawiasy wokół $\text{OH}$?', back: 'Gdy wartościowość metalu jest większa niż I (czyli $n = 2$ lub $n = 3$, np. $\text{Ca(OH)}_2$, $\text{Al(OH)}_3$).' }
  - { front: 'Czym jest zasada?', back: 'Wodnym roztworem wodorotlenku metalu 1. lub 2. grupy układu okresowego (np. $\text{NaOH(aq)}$, $\text{KOH(aq)}$, $\text{Ca(OH)}_2\text{(aq)}$).' }
  - { front: 'Czy $\text{Cu(OH)}_2$ jest zasadą?', back: 'Nie! Miedź nie należy do 1. ani 2. grupy – $\text{Cu(OH)}_2$ jest praktycznie nierozpuszczalnym wodorotlenkiem, więc nie tworzy zasady.' }
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o wodorotlenkach i zasadach
questions:
  - question: 'Jaką budowę wewnętrzną mają stałe wodorotlenki, np. $\text{NaOH}$ i $\text{Ca(OH)}_2$?'
    options:
      - text: 'Budowę jonową – składają się z kationów metalu oraz anionów wodorotlenkowych $\text{OH}^-$.'
        correct: true
      - text: 'Budowę cząsteczkową – składają się z obojętnych cząsteczek metalu i wody.'
        feedback: 'Wodorotlenki nie są mieszaniną metalu z wodą ani kryształami molekularnymi – tworzą kryształy jonowe z kationów metalu i anionów $\text{OH}^-$.'
      - text: 'Składają się z kationów wodoru $\text{H}^+$ i anionów tlenkowych.'
        feedback: 'Kationy $\text{H}^+$ są charakterystyczne dla kwasów, a nie wodorotlenków.'
  - question: 'Który zestaw wzorów wodorotlenków jest w 100% poprawny?'
    options:
      - text: '$\text{KOH}$, $\text{Mg(OH)}_2$, $\text{Fe(OH)}_3$'
        correct: true
      - text: '$\text{K(OH)}_1$, $\text{MgOH}_2$, $\text{Fe(OH)}_3$'
        feedback: 'Indeksu 1 nigdy nie piszemy (poprawnie $\text{KOH}$), a przy $\text{Mg(OH)}_2$ nawiasy wokół grupy $\text{OH}$ są obowiązkowe.'
      - text: '$\text{KOH}$, $\text{Mg(OH)}_2$, $\text{Al(OH)}_2$'
        feedback: 'Glin leży w 13. grupie i ma wartościowość III, więc jego wodorotlenek ma wzór $\text{Al(OH)}_3$.'
  - question: 'Jak brzmi poprawna nazwa związku o wzorze $\text{Cu(OH)}_2$?'
    options:
      - text: 'wodorotlenek miedzi(II)'
        correct: true
      - text: 'wodorotlenek miedzi'
        feedback: 'Miedź może przyjmować różne wartościowości (I lub II), dlatego cyfra rzymska w nawiasie jest w nazwie konieczna.'
      - text: 'dwuwodorotlenek miedzi'
        feedback: 'W systematycznym nazewnictwie wodorotlenków nie używamy przedrostków typu „dwu-”, lecz podajemy wartościowość metalu cyfrą rzymską w nawiasie.'
  - question: 'Które zdanie o wodorotlenkach i zasadach jest prawdziwe?'
    options:
      - text: 'Zasady to wodne roztwory wodorotlenków metali 1. i 2. grupy układu okresowego.'
        correct: true
      - text: 'Każdy wodorotlenek po wsypaniu do wody staje się zasadą.'
        feedback: 'Wiele wodorotlenków (np. $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$, $\text{Al(OH)}_3$) nie rozpuszcza się w wodzie i nie tworzy zasad.'
      - text: 'Zasada to inna nazwa stałego, suchego wodorotlenku glinu.'
        feedback: 'Wodorotlenek glinu nie rozpuszcza się w wodzie, a zasada to zawsze roztwór wodny wodorotlenku metalu 1. lub 2. grupy.'
  - question: 'Ile anionów wodorotlenkowych $\text{OH}^-$ przypada na jeden kation metalu w krysztale wodorotlenku żelaza(III)?'
    options:
      - text: 'Trzy, ponieważ kation $\text{Fe}^{3+}$ ma ładunek $3+$, a każdy anion $\text{OH}^-$ ma ładunek $1-$.'
        correct: true
      - text: 'Jeden, bo grupa $\text{OH}$ jest jednowartościowa.'
        feedback: 'Właśnie dlatego, że $\text{OH}^-$ ma ładunek $1-$, potrzeba aż trzech takich anionów, by zrównoważyć ładunek $3+$ kationu żelaza(III).'
      - text: 'Dwa, ponieważ w większości wodorotlenków indeks wynosi 2.'
        feedback: 'O liczbie grup $\text{OH}$ decyduje zawsze wartościowość metalu – tutaj III.'
```

## Podsumowanie

- **Wodorotlenki** to związki o **budowie jonowej**, złożone z **kationów metalu** ($\text{M}^{n+}$) i **anionów wodorotlenkowych** ($\text{OH}^-$).
- Grupa $\text{OH}$ ma zawsze wartościowość **I**, dlatego wzór ogólny wodorotlenku to $\text{M(OH)}_n$, gdzie $n$ jest wartościowością metalu.
- Przy wartościowości metalu większej od I grupę $\text{OH}$ zawsze bierzemy w nawias ($\text{Ca(OH)}_2$, $\text{Al(OH)}_3$, $\text{Fe(OH)}_3$); przy wartościowości I nie piszemy nawiasu ani jedynki ($\text{NaOH}$, $\text{KOH}$, $\text{LiOH}$).
- W nazwach wodorotlenków metali o stałej wartościowości (grupy 1., 2. oraz glin) nie podajemy cyfry rzymskiej; dla metali o zmiennej wartościowości (np. $\text{Cu}$, $\text{Fe}$) cyfra rzymska w nawiasie jest obowiązkowa.
- **Zasady** to wodne roztwory wodorotlenków metali **1. i 2. grupy** układu okresowego. Każda zasada pochodzi z wodorotlenku, ale nierozpuszczalne wodorotlenki (np. $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$, $\text{Al(OH)}_3$) zasad nie tworzą.
