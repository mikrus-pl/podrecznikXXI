---
title: "Kondensator: magazyn ładunku i energii"
requirements: ["VI.4", "VI.5.b"]
minutes: 45
status: szkic
goals:
  - opiszesz kondensator jako dwa przewodniki naładowane ładunkami o jednakowej wartości i przeciwnych znakach, między którymi jest napięcie,
  - wyjaśnisz, od czego zależy pojemność kondensatora, i obliczysz ładunek ze wzoru Q = C · U,
  - obliczysz energię zgromadzoną w kondensatorze i wyjaśnisz, dlaczego lampa błyskowa daje tak dużą moc,
  - przeprowadzisz i opiszesz rozładowanie kondensatora (dioda, lampa błyskowa, iskra) oraz przemiany energii w jego trakcie.
keywords: [kondensator, okładki, pojemność, farad, napięcie, energia kondensatora, rozładowanie, lampa błyskowa, iskra, butelka lejdejska]
---

## Skąd lampa błyskowa bierze tyle energii naraz?

Lampa błyskowa w aparacie fotograficznym działa na dwie małe baterie o napięciu 1,5 V. Po włączeniu słychać cichy, narastający pisk, który trwa kilka sekund. Potem wystarczy nacisnąć spust: błysk trwa około jednej tysięcznej sekundy, ale przez tę chwilę lampa świeci jaśniej niż wszystkie lampy w pokoju razem.

Dwie małe baterie nie potrafią oddać tak dużej mocy. Energia musi być najpierw zbierana przez kilka sekund, a potem oddana w jednej chwili. Urządzenie, które ją zbiera i przechowuje, to **kondensator**. Na tej lekcji zobaczysz, jak jest zbudowany, co dzieje się w nim podczas ładowania i gdzie mieści się zgromadzona energia.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia będą potrzebne w tej lekcji.
tabs:
  - label: Ładunek się nie tworzy
    text: 'Ładunek elektryczny nie powstaje z niczego – elektrony tylko przechodzą z jednego ciała na drugie. Jeśli jedno ciało zyska ładunek $-Q$, drugie straci tyle samo elektronów i będzie miało ładunek $+Q$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/elektryzowanie-i-zachowanie-ladunku
    linkLabel: Wróć do lekcji o elektryzowaniu ciał
  - label: Pole jednorodne
    text: 'Między dwiema równoległymi płytkami naładowanymi przeciwnie pole elektryczne jest prawie jednorodne: linie pola są równoległe i równo rozstawione. Im gęstsze linie, tym silniejsze pole.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/pole-elektrostatyczne-i-klatka-faradaya
    linkLabel: Wróć do lekcji o polu elektrostatycznym
```

## Dwie płytki i izolator między nimi

Najprostszy kondensator to dwie metalowe płytki ustawione naprzeciw siebie, w niewielkiej odległości. Płytki się nie stykają – oddziela je powietrze albo inny izolator. Płytki nazywamy **okładkami** kondensatora.

Podłączmy okładki do baterii i zobaczmy, co się dzieje z elektronami. W scenie możesz przełączać obwód przyciskami pod rysunkiem albo klikając wyłączniki.

```scene
model: fizyka/kondensator
title: Ładowanie i rozładowanie kondensatora
caption: 'Niebieskie kropki to swobodne elektrony w przewodach – ruszają się tylko wtedy, gdy płynie prąd. Okładki narysowano jako płaskie płytki; w prawdziwym kondensatorze są zwinięte w rulon. Ruch jest bardzo zwolniony.'
height: 470
controls:
  - id: obwod
    label: Obwód
    type: choice
    options: [{ value: ladowanie, label: ładowanie (bateria) }, { value: odlaczony, label: odłączony }, { value: rozladowanie, label: rozładowanie (żarówka) }]
  - { id: napiecie, label: Napięcie baterii, type: slider, min: 1.5, max: 12, step: 0.5, value: 9, unit: V }
  - { id: powierzchnia, label: Powierzchnia okładek, type: slider, min: 1, max: 3, step: 0.5, value: 1, unit: "×" }
  - { id: odstep, label: Odstęp okładek, type: slider, min: 1, max: 3, step: 0.5, value: 1, unit: "×" }
steps:
  - title: Dwie obojętne okładki
    text: 'Każda okładka ma tyle samo elektronów, ile protonów, więc jest obojętna. Między okładkami nie ma pola, a napięcie wynosi 0 V.'
    focus: okladki
    state: { obwod: odlaczony, poczatek: pusty, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Bateria przepycha elektrony
    text: 'Zamykamy obwód z baterią. Biegun dodatni wciąga elektrony z lewej okładki, a biegun ujemny wpycha elektrony na prawą. Lewa okładka zostaje z ładunkiem $+Q$, prawa ma $-Q$. Przez izolator między okładkami nie przechodzi żaden elektron.'
    focus: elektrony
    state: { obwod: ladowanie, poczatek: pusty, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Prąd sam ustaje
    text: 'Im więcej ładunku na okładkach, tym większe napięcie między nimi. Gdy dorówna napięciu baterii (9 V), bateria nie ma już „siły”, żeby przepchnąć kolejne elektrony. Prąd ustaje.'
    focus: napiecie
    state: { obwod: ladowanie, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Pole między okładkami
    text: 'Odłączamy baterię. Ładunek nie ma którędy odpłynąć, więc zostaje na okładkach. Między nimi jest pole elektryczne – prawie jednorodne. Każda linia pola zaczyna się na jednym „+” i kończy na jednym „−”.'
    focus: pole
    state: { obwod: odlaczony, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Większe okładki – więcej ładunku
    text: 'Te same 9 V, ale okładki dwa razy większe. Ładunek jest dwa razy większy, choć napięcie się nie zmieniło. Taki kondensator ma większą **pojemność**.'
    focus: okladki
    state: { obwod: ladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 2, odstep: 1 }
  - title: Rozładowanie przez żarówkę
    text: 'Łączymy okładki przez żarówkę. Elektrony wracają z prawej okładki na lewą, a żarówka błyska. Napięcie spada, prąd słabnie i po chwili zanika. Energia z kondensatora (limonkowy pasek) przeszła do żarówki (żółty pasek).'
    focus: zarowka
    state: { obwod: rozladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Twoja kolej
    text: 'Bateria jest podłączona. Powoli zwiększaj odstęp okładek. Co dzieje się z ładunkiem, a co z napięciem? Dokąd płyną elektrony?'
    state: { obwod: ladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
parts:
  - id: okladki
    name: Okładki
    text: 'Dwa przewodniki ustawione naprzeciw siebie. Po naładowaniu mają ładunki o jednakowej wartości i przeciwnych znakach: $+Q$ i $-Q$.'
  - id: izolator
    name: Izolator
    text: 'Powietrze albo cienka warstwa tworzywa między okładkami. Nie przepuszcza elektronów – dlatego ładunek zostaje na okładkach.'
  - id: pole
    name: Pole elektryczne
    text: 'Między okładkami pole jest prawie jednorodne. W nim mieści się energia naładowanego kondensatora.'
  - id: napiecie
    name: Napięcie między okładkami
    text: 'Rośnie razem z ładunkiem. Ładowanie kończy się, gdy dorówna napięciu baterii.'
  - id: bateria
    name: Bateria
    text: 'Przepycha elektrony z jednej okładki na drugą. Sama nie „wkłada” do kondensatora nowego ładunku – tylko go przenosi.'
  - id: elektrony
    name: Elektrony w przewodach
    text: 'Swobodne elektrony są w przewodach zawsze. Ruszają się tylko wtedy, gdy płynie prąd.'
  - id: wylacznik
    name: Wyłączniki
    text: 'Górny łączy kondensator z baterią (ładowanie), dolny – z żarówką (rozładowanie). Kliknij, żeby przełączyć.'
  - id: zarowka
    name: Żarówka
    text: 'Podczas rozładowania płynie przez nią prąd. Energia pola zamienia się w światło i ciepło.'
  - id: energia
    name: Paski energii
    text: 'Ile energii jest w kondensatorze i ile oddał żarówce. Ich suma się nie zmienia.'
```

```callout
kind: definicja
title: Kondensator
text: '**Kondensator** to układ dwóch przewodników (**okładek**) oddzielonych izolatorem. Naładowany kondensator ma na okładkach ładunki o jednakowej wartości i przeciwnych znakach, $+Q$ i $-Q$, a między okładkami jest **napięcie** $U$ i pole elektryczne. Kondensator przechowuje ładunek i **energię**.'
```

Zauważ, że kondensator jako całość wciąż jest obojętny: $+Q$ i $-Q$ dają razem zero. Bateria nie tworzy ładunku – przenosi elektrony z jednej okładki na drugą. To zasada zachowania ładunku w działaniu.

## Pojemność: ile ładunku na jeden wolt

W scenie widać prostą zależność: gdy dwa razy zwiększysz napięcie baterii, na okładkach zbierze się dwa razy więcej ładunku. Ładunek jest wprost proporcjonalny do napięcia. Iloraz $Q / U$ jest więc dla danego kondensatora stały – nazywamy go **pojemnością** kondensatora.

$$
C = \frac{Q}{U}
$$

Jednostką pojemności jest **farad** (F), od nazwiska Michaela Faradaya: $1\ \text{F} = 1\ \frac{\text{C}}{\text{V}}$. To ogromna jednostka. Zwykłe kondensatory mają pojemności rzędu mikrofaradów ($1\ \mu\text{F} = 10^{-6}\ \text{F}$) albo pikofaradów ($1\ \text{pF} = 10^{-12}\ \text{F}$).

Od czego zależy pojemność? Zobacz to krok po kroku.

```steps
title: Dlaczego większe i bliższe okładki mieszczą więcej ładunku?
steps:
  - title: Napięcie to pole razy odległość
    text: 'Między okładkami pole jest jednorodne, więc napięcie to natężenie pola razy odstęp okładek: $U = E \cdot d$.'
  - title: Pole zależy od gęstości ładunku
    text: 'Natężenie pola zależy od tego, jak gęsto ładunek pokrywa okładkę. Ten sam ładunek na dwa razy większej okładce leży dwa razy rzadziej – pole jest dwa razy słabsze.'
  - title: Większe okładki
    text: 'Słabsze pole daje mniejsze napięcie. Żeby napięcie znów zrównało się z napięciem baterii, bateria dosyła więcej ładunku. Większe okładki – większa pojemność.'
  - title: Mniejszy odstęp
    text: 'Ten sam ładunek i to samo pole, ale krótsza droga $d$ – napięcie $U = E \cdot d$ jest mniejsze. Bateria znowu dosyła ładunek. Bliżej ustawione okładki – większa pojemność.'
  - title: Izolator też ma znaczenie
    text: 'Gdy między okładki wsuniemy tworzywo albo ceramikę zamiast powietrza, ładunki w cząsteczkach izolatora lekko się przesuwają (izolator się polaryzuje) i częściowo osłabiają pole. Napięcie spada, więc pojemność rośnie.'
done: Rozumiem
```

Prawdziwe kondensatory wykorzystują wszystkie trzy sposoby. Dwa długie paski cienkiej folii aluminiowej, przedzielone jeszcze cieńszą warstwą izolatora, zwija się w rulon. Okładki mają wtedy dużą powierzchnię, są bardzo blisko siebie, a cały kondensator mieści się w dłoni.

```derivation
title: Przykład – ładunek na kondensatorze
task: 'C = 470\ \mu\text{F},\quad U = 9\ \text{V},\quad Q = ?'
idea: 'Przekształć definicję pojemności: ładunek to pojemność razy napięcie. Mikrofarady zamień na farady.'
steps:
  - eq: 'Q = C \cdot U'
    op: 'Podstawiamy $C = 470 \cdot 10^{-6}\ \text{F}$'
  - eq: 'Q = 470 \cdot 10^{-6}\ \text{F} \cdot 9\ \text{V} = 4230 \cdot 10^{-6}\ \text{C}'
    op: 'Zapisujemy w milikulombach'
  - eq: 'Q \approx 4{,}23 \cdot 10^{-3}\ \text{C} = 4{,}23\ \text{mC}'
final: 'Q \approx 4{,}23\ \text{mC}'
result: 'Na dodatniej okładce brakuje elektronów o łącznym ładunku 4,23 mC, a na ujemnej jest ich tyle samo w nadmiarze.'
```

## Gdzie mieści się energia?

Ładowanie kondensatora wymaga pracy. Pierwsze elektrony bateria przenosi łatwo, bo napięcie między okładkami jest jeszcze zerowe. Każda następna porcja jest odpychana przez ładunek, który już zebrał się na okładce – napięcie rośnie. Ostatnią porcję trzeba przenieść przy pełnym napięciu $U$.

Ta praca nie ginie. Zostaje zgromadzona w polu elektrycznym między okładkami. Przy rozładowaniu pole znika, a energia wraca do obwodu – na przykład jako światło i ciepło żarówki.

```derivation
title: Energia naładowanego kondensatora
intro: 'Napięcie podczas ładowania rośnie równomiernie od 0 do $U$, bo jest proporcjonalne do ładunku. Średnio każda porcja ładunku jest więc przenoszona przy napięciu $\frac{U}{2}$.'
steps:
  - eq: 'E = Q \cdot U_{\text{śr}}'
    op: 'Podstawiamy średnie napięcie $U_{\text{śr}} = \frac{U}{2}$'
    why: 'Praca przy przenoszeniu ładunku to ładunek razy napięcie. Napięcie zmienia się podczas ładowania, więc bierzemy jego średnią.'
  - eq: 'E = \frac{1}{2} Q U'
    op: 'Podstawiamy $Q = C \cdot U$'
  - eq: 'E = \frac{1}{2} C U^2'
result: 'Energia rośnie z **kwadratem** napięcia: kondensator naładowany do dwa razy większego napięcia ma cztery razy więcej energii (dwa razy więcej ładunku, przenoszonego przy dwa razy większym napięciu).'
```

```callout
kind: zapamietaj
title: Kondensator w trzech wzorach
text: 'Pojemność: $C = \frac{Q}{U}$, jednostka 1 F = 1 C/V. Pojemność rośnie, gdy okładki są większe, bliżej siebie, a między nimi zamiast powietrza jest tworzywo albo ceramika. Energia naładowanego kondensatora: $E = \frac{1}{2} Q U = \frac{1}{2} C U^2$.'
```

Teraz możesz rozwiązać zagadkę lampy błyskowej. Mały układ elektroniczny podnosi napięcie baterii do około 300 V – to jego pisk słychać przy ładowaniu. Kondensator lampy ma pojemność około 200 µF.

```derivation
title: Przykład – energia i moc błysku
task: 'C = 200\ \mu\text{F},\quad U = 300\ \text{V},\quad t = 1\ \text{ms}'
idea: 'Najpierw policz energię kondensatora ze wzoru $E = \frac{1}{2} C U^2$. Moc to energia podzielona przez czas, w którym została oddana.'
parts:
  - label: 'a) Energia'
    task: 'E = \frac{1}{2} C U^2'
    steps:
      - eq: 'E = \frac{1}{2} \cdot 200 \cdot 10^{-6}\ \text{F} \cdot (300\ \text{V})^2'
        op: 'Liczymy: $300^2 = 90\,000$'
      - eq: 'E = 100 \cdot 10^{-6} \cdot 90\,000\ \text{J} = 9\ \text{J}'
    final: 'E = 9\ \text{J}'
  - label: 'b) Średnia moc błysku'
    task: 'P = \frac{E}{t}'
    steps:
      - eq: 'P = \frac{9\ \text{J}}{0{,}001\ \text{s}}'
      - eq: 'P = 9000\ \text{W} = 9\ \text{kW}'
    final: 'P = 9\ \text{kW}'
result: 'Baterie dają moc około 1–2 W, więc 9 J zbierają przez kilka sekund. Kondensator oddaje tę energię w tysięczną część sekundy – z mocą tysięcy watów.'
```

## Doświadczenie: dokąd odpływa energia kondensatora?

**Problem badawczy.** Czy kondensator naładowany do wyższego napięcia odda więcej energii? Jak to zobaczyć bez miernika energii?

**Hipoteza.** Kondensator naładowany do 9 V ma cztery razy więcej energii niż naładowany do 4,5 V. Dioda zasilana z niego będzie więc świecić jaśniej i dłużej.

**Potrzebne:** kondensator elektrolityczny 4700 µF o napięciu znamionowym co najmniej 16 V, baterie 4,5 V i 9 V, dioda świecąca (LED) z opornikiem 470 Ω połączonym szeregowo, przewody z krokodylkami, stoper.

```steps
title: Przebieg doświadczenia
steps:
  - title: Bezpieczeństwo
    text: 'Kondensator elektrolityczny ma oznaczone nóżki „+” i „−”. Podłącz go zgodnie z oznaczeniami i nie przekraczaj napięcia znamionowego – odwrotnie podłączony albo przeładowany może się nagrzać i pęknąć. Nigdy nie rozkręcaj zasilaczy, lamp błyskowych ani kuchenek mikrofalowych: ich kondensatory bywają naładowane do groźnego napięcia także po odłączeniu od sieci.'
  - title: Ładowanie
    text: 'Połącz kondensator z baterią 4,5 V na kilka sekund (dodatnia nóżka do bieguna dodatniego). Odłącz baterię.'
  - title: Rozładowanie
    text: 'Połącz nóżki kondensatora przez diodę z opornikiem (anoda diody od strony „+”). Włącz stoper. Zmierz, jak długo dioda wyraźnie świeci.'
  - title: Powtórz przy 9 V
    text: 'Naładuj kondensator z baterii 9 V i powtórz pomiar. Każdy pomiar wykonaj trzy razy i oblicz średnią.'
  - title: Obserwacje
    text: 'Przy 9 V dioda świeci jaśniej i dłużej niż przy 4,5 V. Jasność stopniowo maleje – napięcie kondensatora spada razem z ładunkiem.'
  - title: Wniosek
    text: 'Kondensator naładowany do wyższego napięcia gromadzi więcej energii: ze wzoru $E = \frac{1}{2} C U^2$ wychodzi 0,048 J przy 4,5 V i 0,19 J przy 9 V. Podczas rozładowania energia pola elektrycznego zamienia się w energię prądu, a w diodzie i oporniku – w światło i ciepło.'
done: Gotowe
```

**Co, jeśli wynik wyjdzie inaczej?** Czas świecenia nie rośnie cztery razy – i tak ma być. Dioda gaśnie, zanim kondensator całkiem się rozładuje, bo do świecenia potrzebuje napięcia około 2 V. Część energii zostaje więc w kondensatorze, a część zamienia się w ciepło w oporniku. Gdy dioda w ogóle nie świeci, sprawdź jej kierunek i połączenia. Można też wykonać to samo doświadczenie z małą żarówką zamiast diody.

**Pokaz z iskrą.** Nauczyciel może naładować kondensatory maszyny elektrostatycznej. Są to najczęściej **butelki lejdejskie** – szklane naczynia oklejone folią metalową od środka i z zewnątrz. Gdy kulki elektrod zbliżą się na kilka centymetrów, między nimi z trzaskiem przeskakuje iskra. Energia pola zamienia się w światło, dźwięk i ciepło rozgrzanego powietrza. Taki kondensator zbudował w 1745 roku Ewald Georg von Kleist w Kamieniu Pomorskim, a niezależnie od niego Pieter van Musschenbroek w Lejdzie – od tego miasta pochodzi nazwa butelki.

## Gdzie spotkasz kondensatory?

- **Lampa błyskowa** – zbiera energię przez kilka sekund i oddaje ją w ułamku milisekundy.
- **Defibrylator** – kondensator gromadzi około 150–200 J i oddaje je w kilka milisekund, żeby przywrócić prawidłową pracę serca.
- **Ekran dotykowy** – palec zmienia pojemność maleńkich kondensatorów pod szybą, a telefon wykrywa, gdzie ją zmienił.
- **Pamięć operacyjna komputera (RAM)** – jeden bit to mikroskopijny kondensator: naładowany albo pusty.
- **Superkondensatory** – mają pojemności nawet tysięcy faradów. Zbierają energię przy hamowaniu tramwaju i oddają ją przy ruszaniu.

## Zadania

```reveal
title: Zadanie 1 – defibrylator
prompt: 'Przyjmij, że kondensator defibrylatora naładowano do napięcia 2000 V i zgromadził energię 200 J. Oblicz jego pojemność.'
hint: 'Przekształć wzór $E = \frac{1}{2} C U^2$ tak, żeby wyznaczyć $C$.'
idea: 'Pomnóż obie strony wzoru przez $2$ i podziel przez $U^2$.'
steps:
  - eq: 'E = \frac{1}{2} C U^2'
    op: 'Wyznaczamy $C$'
  - eq: 'C = \frac{2E}{U^2}'
    op: 'Podstawiamy dane'
  - eq: 'C = \frac{2 \cdot 200\ \text{J}}{(2000\ \text{V})^2} = \frac{400}{4\,000\,000}\ \text{F}'
  - eq: 'C = 1 \cdot 10^{-4}\ \text{F} = 100\ \mu\text{F}'
final: 'C = 100\ \mu\text{F}'
```

```reveal
title: Zadanie 2 – odsuwamy okładki
prompt: 'Kondensator naładowano z baterii i odłączono. Potem odsunięto jego okładki dwa razy dalej od siebie. Co się stało z ładunkiem, pojemnością, napięciem i energią kondensatora? Skąd wzięła się zmiana energii?'
hint: 'Po odłączeniu baterii ładunek nie ma dokąd odpłynąć. Pole między okładkami zależy od gęstości ładunku na okładkach.'
answer: 'Ładunek się nie zmienił – nie miał którędy odpłynąć. Pojemność zmalała dwa razy, bo jest odwrotnie proporcjonalna do odstępu okładek. Napięcie $U = \frac{Q}{C}$ wzrosło dwa razy: pole między okładkami jest takie samo, ale droga $d$ dwa razy dłuższa. Energia $E = \frac{1}{2} Q U$ także wzrosła dwa razy. Ten przyrost pochodzi z pracy rąk: okładki o przeciwnych ładunkach przyciągają się, więc żeby je rozsunąć, trzeba je ciągnąć.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jakie ładunki są na okładkach naładowanego kondensatora?'
    options:
      - text: 'Jednakowe co do wartości i przeciwnych znaków: $+Q$ i $-Q$.'
        correct: true
      - text: 'Na obu okładkach ładunek dodatni.'
        feedback: 'Bateria przenosi elektrony z jednej okładki na drugą: jedna traci elektrony, druga je zyskuje.'
      - text: 'Na jednej okładce ładunek $Q$, druga jest obojętna.'
        feedback: 'Elektrony, które opuściły jedną okładkę, trafiły na drugą. Obie mają ładunek o tej samej wartości.'
      - text: 'Różne – zależnie od tego, która okładka jest większa.'
        feedback: 'Bateria tylko przenosi elektrony, więc ile ubyło na jednej okładce, tyle przybyło na drugiej.'
    explanation: 'Ładunek nie powstaje z niczego. Kondensator jako całość pozostaje obojętny: $+Q + (-Q) = 0$.'
  - question: 'Dlaczego prąd ładowania kondensatora po pewnym czasie sam ustaje?'
    options:
      - text: 'Napięcie między okładkami rośnie i w końcu dorównuje napięciu baterii.'
        correct: true
      - text: 'Bateria się rozładowuje.'
        feedback: 'Bateria oddaje tylko niewielką część swojej energii. Prąd ustaje nawet przy całkiem nowej baterii.'
      - text: 'Elektrony przechodzą przez izolator i ładunki się wyrównują.'
        feedback: 'Izolator nie przepuszcza elektronów – dlatego ładunek zostaje na okładkach.'
      - text: 'Okładki się nagrzewają i przestają przewodzić.'
        feedback: 'Okładki są z metalu i dobrze przewodzą. Prąd ustaje, bo nie ma już różnicy napięć, która by go napędzała.'
  - question: 'Ten sam kondensator naładowano raz do napięcia $U$, a raz do napięcia $2U$. Ile razy więcej energii zgromadził za drugim razem?'
    options:
      - text: '4 razy więcej'
        correct: true
      - text: '2 razy więcej'
        feedback: 'Dwa razy większy jest ładunek. Ale ten ładunek przenoszono przy dwa razy większym średnim napięciu, więc energia rośnie jeszcze raz dwa razy.'
      - text: 'Tyle samo – pojemność się nie zmieniła.'
        feedback: 'Pojemność jest ta sama, ale energia zależy też od napięcia: $E = \frac{1}{2} C U^2$.'
      - text: '8 razy więcej'
        feedback: 'Energia zależy od kwadratu napięcia, a nie od sześcianu.'
    explanation: 'Ze wzoru $E = \frac{1}{2} C U^2$: gdy napięcie rośnie 2 razy, energia rośnie $2^2 = 4$ razy.'
  - question: 'Jak zwiększyć pojemność kondensatora płaskiego? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - text: 'Użyć większych okładek.'
        correct: true
      - text: 'Zbliżyć okładki do siebie.'
        correct: true
      - text: 'Wsunąć między okładki płytkę z tworzywa zamiast powietrza.'
        correct: true
      - text: 'Podłączyć baterię o wyższym napięciu.'
        feedback: 'Wyższe napięcie da więcej ładunku, ale iloraz $\frac{Q}{U}$, czyli pojemność, się nie zmieni. Pojemność zależy od budowy kondensatora.'
  - question: 'Dlaczego w lampie błyskowej potrzebny jest kondensator, skoro można by zasilić lampę wprost z baterii?'
    options:
      - text: 'Baterie dają małą moc. Kondensator zbiera energię powoli, a oddaje ją w bardzo krótkim czasie, czyli z dużą mocą.'
        correct: true
      - text: 'Kondensator wytwarza energię z niczego, więc błysk jest jaśniejszy.'
        feedback: 'Kondensator nie wytwarza energii – tylko ją przechowuje. Cała energia błysku pochodzi z baterii.'
      - text: 'Kondensator zamienia prąd stały w przemienny.'
        feedback: 'Tu kondensator służy jako magazyn energii, a nie do zmiany rodzaju prądu.'
      - text: 'Bez kondensatora bateria by wybuchła.'
        feedback: 'Problemem jest mała moc baterii, a nie jej bezpieczeństwo.'
```

## Podsumowanie

- **Kondensator** to dwa przewodniki (okładki) oddzielone izolatorem. Po naładowaniu mają ładunki $+Q$ i $-Q$, a między nimi jest napięcie $U$ i prawie jednorodne pole elektryczne.
- Bateria nie tworzy ładunku – przenosi elektrony z jednej okładki na drugą. Ładowanie kończy się, gdy napięcie kondensatora dorówna napięciu baterii.
- **Pojemność** $C = \frac{Q}{U}$ (w faradach) rośnie, gdy okładki są większe, bliżej siebie, a między nimi zamiast powietrza jest tworzywo albo ceramika.
- Energia naładowanego kondensatora mieści się w polu między okładkami: $E = \frac{1}{2} C U^2$.
- Przy rozładowaniu energia pola zamienia się w światło i ciepło (żarówka, dioda, lampa błyskowa) albo w światło, dźwięk i ciepło iskry. Kondensator oddaje energię szybko, więc z dużą mocą.
