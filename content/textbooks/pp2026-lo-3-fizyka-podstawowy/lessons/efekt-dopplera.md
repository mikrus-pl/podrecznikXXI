---
title: "Efekt Dopplera: dlaczego syrena karetki zmienia ton, gdy nas mija?"
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz na obrazie powierzchni falowych, dlaczego ruch źródła zmienia częstotliwość odbieranej fali,
  - opiszesz, jak zmienia się częstotliwość, gdy źródło i obserwator zbliżają się do siebie albo oddalają,
  - podasz przykłady efektu Dopplera dla fal mechanicznych (dźwięk, ultradźwięki) i elektromagnetycznych (radar, światło gwiazd),
  - obliczysz częstotliwość słyszaną przed i za poruszającym się źródłem dźwięku.
keywords: [efekt Dopplera, częstotliwość, długość fali, źródło ruchome, przesunięcie ku czerwieni, przesunięcie ku fioletowi, radar, ultrasonografia dopplerowska]
---

## Karetka mija przystanek

Stoisz na przystanku. Z daleka nadjeżdża karetka z włączoną syreną. Dopóki się zbliża, syrena brzmi wysoko. W chwili, gdy Cię mija, ton wyraźnie opada – i odjeżdżająca karetka brzmi już niżej. Tymczasem kierowca przez cały czas słyszy ten sam dźwięk.

Kto słyszy „prawdziwy” ton? I Ty, i kierowca. Częstotliwość, którą odbieramy, zależy od tego, czy źródło fali i odbiorca zbliżają się do siebie, czy oddalają. To zjawisko nazywamy **efektem Dopplera**, od nazwiska austriackiego fizyka Christiana Dopplera, który opisał je w 1842 roku w Pradze. Trzy lata później Christophorus Buys Ballot sprawdził je w Holandii: muzycy grali jeden ton w wagonie jadącego pociągu, a słuchacze przy torach słyszeli, jak ten ton się zmienia.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z wcześniejszych lekcji.
tabs:
  - label: Wysokość dźwięku
    text: 'Wysokość dźwięku zależy od częstotliwości: im więcej drgań na sekundę, tym wyższy ton.'
    link: /lekcja/pp2025-sp-8-fizyka/wysokosc-dzwieku
    linkLabel: Wróć do lekcji o wysokości dźwięku (klasa VIII)
  - label: Powierzchnie falowe
    text: 'Małe źródło wysyła falę kulistą: kolejne grzbiety (zagęszczenia) rozchodzą się jako kule, a odstęp między nimi to długość fali $\lambda = \frac{v}{f}$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/powierzchnie-falowe-i-promienie
    linkLabel: Wróć do lekcji o powierzchniach falowych
```

## Grzbiety z przodu i z tyłu źródła

Popatrz na karetkę z góry. Syrena co chwilę wysyła kolejny grzbiet fali, czyli zagęszczenie powietrza. Na rysunku każdy grzbiet to okrąg. Obserwator A stoi za karetką, obserwator B – przed nią.

```scene
model: fizyka/efekt-dopplera
title: Skąd zmiana tonu?
caption: 'Widok z góry, ruch bardzo zwolniony. Okręgi to grzbiety fali dźwiękowej (zagęszczenia powietrza). Odczyty u góry pokazują częstotliwość, którą słyszą nieruchomi obserwatorzy na linii ruchu karetki.'
height: 460
params: { rodzaj: dzwiek }
controls:
  - { id: predkosc, label: Prędkość karetki, type: slider, min: 0, max: 240, step: 10, value: 100, unit: m/s }
  - { id: slady, label: Miejsca wysłania grzbietów, type: toggle, value: false }
steps:
  - title: Karetka stoi
    text: 'Syrena wysyła 680 grzbietów na sekundę. Okręgi mają wspólny środek i są równo rozstawione. Do A i do B dociera tyle samo grzbietów na sekundę – A i B słyszą 680 Hz.'
    focus: grzbiety
    state: { predkosc: 0, slady: false }
  - title: Karetka rusza
    text: 'Każdy grzbiet rozchodzi się z miejsca, w którym karetka była w chwili jego wysłania. Limonkowe kropki pokazują te miejsca – przesuwają się razem z karetką.'
    focus: slady
    state: { predkosc: 100, slady: true }
  - title: Przed karetką gęściej
    text: 'Zanim karetka wyśle następny grzbiet, sama podjedzie za poprzednim. Przed karetką grzbiety leżą bliżej siebie – długość fali jest mniejsza. Do B dociera więcej grzbietów na sekundę, więc B słyszy wyższy ton.'
    focus: obserwator-b
    state: { predkosc: 100, slady: false }
  - title: Za karetką rzadziej
    text: 'Za karetką grzbiety są rozciągnięte – długość fali jest większa. Do A dociera mniej grzbietów na sekundę: A słyszy niższy ton.'
    focus: obserwator-a
    state: { predkosc: 100, slady: false }
  - title: Prędkość dźwięku się nie zmienia
    text: 'Okręgi rosną tak samo szybko we wszystkie strony. Dźwięk biegnie w powietrzu z prędkością 340 m/s niezależnie od tego, czy karetka jedzie. Ruch źródła zmienia odstępy między grzbietami, a nie ich prędkość.'
    focus: grzbiety
    state: { predkosc: 100, slady: true }
  - title: Twoja kolej
    text: 'Zwiększaj prędkość karetki. Co dzieje się z grzbietami przed nią, gdy jej prędkość zbliża się do prędkości dźwięku?'
    state: { predkosc: 160, slady: false }
parts:
  - id: zrodlo
    name: Karetka – źródło dźwięku
    text: 'Syrena wysyła stale 680 grzbietów na sekundę. Kierowca, który jedzie razem z nią, słyszy właśnie 680 Hz.'
  - id: grzbiety
    name: Grzbiety fali
    text: 'Każdy okrąg to jedno zagęszczenie powietrza. Rośnie z prędkością dźwięku, ze środkiem tam, gdzie został wysłany.'
  - id: slady
    name: Miejsca wysłania grzbietów
    text: 'Środki kolejnych okręgów. Leżą na drodze karetki, co tyle metrów, ile karetka przejedzie w czasie jednego drgania syreny.'
  - id: obserwator-a
    name: Obserwator A (z tyłu)
    text: 'Karetka się od niego oddala. Grzbiety są rozciągnięte – słyszy niższy ton.'
  - id: obserwator-b
    name: Obserwator B (z przodu)
    text: 'Karetka się do niego zbliża. Grzbiety są ściśnięte – słyszy wyższy ton.'
```

```callout
kind: definicja
title: Efekt Dopplera
text: '**Efekt Dopplera** to zmiana częstotliwości (i długości) fali odbieranej przez obserwatora, gdy źródło fali i obserwator zbliżają się do siebie albo oddalają. Gdy się **zbliżają**, odbierana częstotliwość jest **większa** niż wysyłana. Gdy się **oddalają** – **mniejsza**. Efekt dotyczy wszystkich fal: dźwięku, fal na wodzie i fal elektromagnetycznych.'
```

## Ile wyższy ton? Rachunek z obrazka

Obraz grzbietów pozwala policzyć słyszaną częstotliwość. Wystarczy prześledzić, co dzieje się w czasie jednego drgania syreny.

```derivation
title: Częstotliwość przed jadącym źródłem
intro: 'Źródło wysyła falę o częstotliwości $f$ (okres $T = \frac{1}{f}$) i jedzie z prędkością $u$ w stronę obserwatora. Dźwięk biegnie z prędkością $v$.'
steps:
  - label: W czasie jednego okresu
    text: 'Wysłany grzbiet przebiega drogę $vT$. Źródło w tym czasie podjeżdża za nim o $uT$ i wysyła następny grzbiet.'
    eq: '\lambda'' = vT - uT = (v - u)\,T'
    op: 'Obserwator nieruchomy odbiera grzbiety, które biegną z prędkością $v$'
  - eq: 'f'' = \frac{v}{\lambda''} = \frac{v}{(v - u)\,T}'
    op: 'Podstawiamy $\frac{1}{T} = f$'
  - eq: 'f'' = f \cdot \frac{v}{v - u}'
result: 'Przed źródłem $f'' = f \cdot \frac{v}{v - u}$ (większa od $f$). Za źródłem grzbiety są rozciągnięte: $\lambda'' = (v + u)\,T$, więc $f'' = f \cdot \frac{v}{v + u}$ (mniejsza od $f$).'
```

```derivation
title: Przykład – prawdziwa karetka
task: 'f = 680\ \text{Hz},\quad u = 25\ \tfrac{\text{m}}{\text{s}}\ (90\ \tfrac{\text{km}}{\text{h}}),\quad v = 340\ \tfrac{\text{m}}{\text{s}}'
idea: 'Przed karetką dzielimy przez $v - u$, za karetką – przez $v + u$.'
parts:
  - label: 'a) Karetka nadjeżdża'
    task: 'f_{\text{przód}} = f \cdot \frac{v}{v - u}'
    steps:
      - eq: 'f_{\text{przód}} = 680\ \text{Hz} \cdot \frac{340}{315}'
      - eq: 'f_{\text{przód}} \approx 734\ \text{Hz}'
    final: 'f_{\text{przód}} \approx 734\ \text{Hz}'
  - label: 'b) Karetka odjeżdża'
    task: 'f_{\text{tył}} = f \cdot \frac{v}{v + u}'
    steps:
      - eq: 'f_{\text{tył}} = 680\ \text{Hz} \cdot \frac{340}{365}'
      - eq: 'f_{\text{tył}} \approx 633\ \text{Hz}'
    final: 'f_{\text{tył}} \approx 633\ \text{Hz}'
result: 'Gdy karetka Cię mija, ton spada o około 100 Hz – to wyraźna zmiana, którą łatwo usłyszeć.'
```

## Gdy porusza się obserwator

Efekt Dopplera pojawia się także wtedy, gdy źródło stoi, a porusza się obserwator. Rowerzysta jadący w stronę dzwoniącego dzwonka na przejeździe kolejowym wjeżdża w kolejne grzbiety fali szybciej, niż one same by do niego dotarły. Spotyka ich więcej na sekundę – słyszy wyższy ton. Gdy odjeżdża, grzbiety muszą go „gonić”, więc rowerzysta słyszy ton niższy.

Liczy się tylko to, czy odległość między źródłem a obserwatorem maleje, czy rośnie. Ruch w bok, przy którym odległość się nie zmienia, nie daje efektu Dopplera.

```callout
kind: ciekawostka
title: Bariera dźwięku
text: 'Gdy prędkość źródła zbliża się do prędkości dźwięku, grzbiety przed nim zbijają się w jedną gęstą ścianę – możesz to zobaczyć w scenie. Samolot szybszy od dźwięku wyprzedza własne grzbiety. Nakładają się one wtedy na powierzchni stożka, który ciągnie się za samolotem. Gdy ten stożek przechodzi nad nami, słyszymy głośny huk – to **grom dźwiękowy**.'
```

## Efekt Dopplera dla światła

Światło też jest falą, więc i dla niego zachodzi efekt Dopplera. Gdy gwiazda się do nas zbliża, docierające światło ma krótszą falę – jego widmo przesuwa się w stronę fioletu. Gdy się oddala, fala jest dłuższa – widmo przesuwa się w stronę czerwieni.

Światło biegnie jednak tak szybko ($c \approx 300\,000\ \text{km/s}$), że nawet gwiazdy pędzące z prędkością setek kilometrów na sekundę zmieniają jego barwę niezauważalnie. Astronomowie mierzą więc przesunięcie **linii widmowych** – ciemnych kresek, które pierwiastki zostawiają w widmie gwiazdy. Te same linie zmierzone w laboratorium służą za wzorzec.

```scene
model: fizyka/efekt-dopplera
title: Widmo zbliżającej się i oddalającej gwiazdy
caption: 'Paski u dołu to widmo gwiazdy z liniami wodoru, białe kreski nad paskiem – położenie tych samych linii w laboratorium. Prędkości gwiazdy są ogromnie przesadzone, żeby przesunięcie było widać gołym okiem.'
height: 460
params: { rodzaj: swiatlo }
controls:
  - { id: beta, label: 'Prędkość gwiazdy (część c)', type: slider, min: 0, max: 0.3, step: 0.01, value: 0.15 }
steps:
  - title: Gwiazda w spoczynku
    text: 'Gwiazda nie porusza się względem obserwatorów. Linie wodoru leżą dokładnie tam, gdzie w laboratorium – u obu obserwatorów.'
    focus: widmo-a
    state: { beta: 0 }
  - title: Gwiazda oddala się od A
    text: 'Gwiazda porusza się w prawo. A widzi grzbiety rozciągnięte, czyli dłuższe fale. Wszystkie linie przesuwają się w stronę czerwieni – to **przesunięcie ku czerwieni**.'
    focus: widmo-a
    state: { beta: 0.15 }
  - title: Gwiazda zbliża się do B
    text: 'B widzi fale ściśnięte, czyli krótsze. Linie przesuwają się w stronę fioletu.'
    focus: widmo-b
    state: { beta: 0.15 }
  - title: Szybciej – dalej
    text: 'Im większa prędkość zbliżania się albo oddalania, tym większe przesunięcie linii. Z jego wielkości astronomowie obliczają prędkość gwiazdy wzdłuż linii widzenia.'
    focus: widmo-a
    state: { beta: 0.3 }
parts:
  - id: zrodlo
    name: Gwiazda
    text: 'Źródło światła. W jej widmie są ciemne linie wodoru.'
  - id: grzbiety
    name: Grzbiety fali świetlnej
    text: 'Umowny obraz – naprawdę długość fali światła to ułamek mikrometra.'
  - id: widmo-a
    name: Widmo widziane przez A
    text: 'Gwiazda się oddala: linie przesunięte ku czerwieni (dłuższe fale).'
  - id: widmo-b
    name: Widmo widziane przez B
    text: 'Gwiazda się zbliża: linie przesunięte ku fioletowi (krótsze fale).'
```

Dla prędkości dużo mniejszych od prędkości światła rachunek jest taki sam jak dla karetki. Za oddalającym się źródłem $\lambda' = (c + u)\,T$, więc długość fali rośnie o $\Delta\lambda = uT$. Względne przesunięcie linii jest równe stosunkowi prędkości:

$$
\frac{\Delta\lambda}{\lambda} = \frac{u}{c}
$$

## Gdzie wykorzystujemy efekt Dopplera?

**Fale mechaniczne:**

- **Ultrasonografia dopplerowska** – ultradźwięki odbite od płynących krwinek wracają z inną częstotliwością. Lekarz widzi, jak szybko i w którą stronę płynie krew w naczyniach i w sercu.
- **Nietoperze** – niektóre gatunki po zmianie częstotliwości echa rozpoznają ruch owada, na przykład trzepot jego skrzydeł.
- **Codzienne dźwięki** – syreny, przejeżdżające pociągi i wyścigowe samochody słyszymy właśnie dzięki efektowi Dopplera jako charakterystyczne „iiiiuuu”.

**Fale elektromagnetyczne:**

- **Radar drogowy** – wysyła mikrofale, które odbijają się od jadącego samochodu i wracają ze zmienioną częstotliwością. Z tej zmiany urządzenie oblicza prędkość auta.
- **Radar meteorologiczny** – mierzy, jak szybko przesuwają się krople deszczu w chmurze, czyli jak wieje wiatr wewnątrz burzy.
- **Astronomia** – linie w widmach gwiazd okresowo przesuwają się raz ku czerwieni, raz ku fioletowi, gdy gwiazda krąży z towarzyszem. Tak odkryto wiele planet wokół innych gwiazd: planeta lekko „kołysze” swoją gwiazdą. Widma dalekich galaktyk są przesunięte ku czerwieni, bo galaktyki się od nas oddalają. (Dla najdalszych galaktyk dokładniejszy opis mówi, że to rozszerzanie się samej przestrzeni rozciąga fale światła.)

## Zadania

```reveal
title: Zadanie 1 – pociąg przy przejeździe
prompt: 'Pociąg jedzie z prędkością 30 m/s i trąbi z częstotliwością 400 Hz. Jaki ton słyszy osoba stojąca przy torach, gdy pociąg a) nadjeżdża, b) odjeżdża? Przyjmij prędkość dźwięku 340 m/s.'
hint: 'Nadjeżdżający pociąg ściska fale: dziel przez $v - u$. Odjeżdżający je rozciąga: dziel przez $v + u$.'
parts:
  - label: 'a) Pociąg nadjeżdża'
    task: 'f'' = f \cdot \frac{v}{v - u}'
    steps:
      - eq: 'f'' = 400\ \text{Hz} \cdot \frac{340}{310}'
      - eq: 'f'' \approx 439\ \text{Hz}'
    final: 'f'' \approx 439\ \text{Hz}'
  - label: 'b) Pociąg odjeżdża'
    task: 'f'' = f \cdot \frac{v}{v + u}'
    steps:
      - eq: 'f'' = 400\ \text{Hz} \cdot \frac{340}{370}'
      - eq: 'f'' \approx 368\ \text{Hz}'
    final: 'f'' \approx 368\ \text{Hz}'
```

```reveal
title: Zadanie 2 – prędkość gwiazdy
prompt: 'W laboratorium czerwona linia wodoru ma długość fali 656,30 nm. W widmie pewnej gwiazdy ta sama linia leży przy 656,52 nm. Czy gwiazda się zbliża, czy oddala? Oblicz, z jaką prędkością (wzdłuż linii widzenia).'
hint: 'Linia przesunęła się w stronę dłuższych fal. Skorzystaj ze wzoru $\frac{\Delta\lambda}{\lambda} = \frac{u}{c}$.'
idea: 'Fala jest dłuższa – gwiazda się oddala. Prędkość to prędkość światła pomnożona przez względne przesunięcie linii.'
steps:
  - eq: '\Delta\lambda = 656{,}52\ \text{nm} - 656{,}30\ \text{nm} = 0{,}22\ \text{nm}'
    op: 'Przekształcamy wzór: $u = c \cdot \frac{\Delta\lambda}{\lambda}$'
  - eq: 'u = 300\,000\ \tfrac{\text{km}}{\text{s}} \cdot \frac{0{,}22}{656{,}30}'
  - eq: 'u \approx 100\ \tfrac{\text{km}}{\text{s}}'
final: 'u \approx 100\ \text{km/s}'
result: 'Gwiazda **oddala się** od nas z prędkością około 100 km/s. Przesunięcie to zaledwie 0,03% długości fali – stąd potrzeba bardzo dokładnych spektrografów.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Karetka z syreną zbliża się do Ciebie. Jaki dźwięk słyszysz w porównaniu z tym, który słyszy kierowca?'
    options:
      - text: 'Wyższy, bo dociera do Ciebie więcej grzbietów fali na sekundę.'
        correct: true
      - text: 'Niższy, bo dźwięk musi dogonić karetkę.'
        feedback: 'Karetka jedzie w Twoją stronę, więc ściska grzbiety przed sobą. Odbierasz ich więcej na sekundę.'
      - text: 'Taki sam, tylko głośniejszy.'
        feedback: 'Głośność też rośnie, gdy karetka jest bliżej, ale zmienia się również wysokość tonu – to właśnie efekt Dopplera.'
      - text: 'Taki sam, bo syrena drga zawsze z tą samą częstotliwością.'
        feedback: 'Syrena drga zawsze tak samo, ale Ty odbierasz grzbiety częściej, niż są wysyłane, bo karetka podjeżdża za każdym z nich.'
  - question: 'Co się NIE zmienia, gdy źródło dźwięku jedzie w stronę nieruchomego obserwatora?'
    options:
      - text: 'Prędkość dźwięku w powietrzu.'
        correct: true
      - text: 'Długość fali przed źródłem.'
        feedback: 'Przed źródłem grzbiety leżą gęściej – długość fali maleje.'
      - text: 'Częstotliwość odbierana przez obserwatora.'
        feedback: 'Odbierana częstotliwość rośnie – to właśnie efekt Dopplera.'
      - text: 'Liczba grzbietów docierających do obserwatora w ciągu sekundy.'
        feedback: 'Ta liczba to odbierana częstotliwość – rośnie.'
    explanation: 'Prędkość dźwięku zależy od ośrodka (powietrza i jego temperatury), a nie od ruchu źródła.'
  - question: 'Rowerzysta jedzie w stronę stojącej syreny alarmowej. Jaki ton słyszy?'
    options:
      - text: 'Wyższy niż ton syreny.'
        correct: true
      - text: 'Niższy niż ton syreny.'
        feedback: 'Rowerzysta wjeżdża w kolejne grzbiety, zanim same by do niego dotarły – spotyka ich więcej na sekundę.'
      - text: 'Taki sam – syrena stoi, więc efektu nie ma.'
        feedback: 'Liczy się zbliżanie się źródła i obserwatora do siebie. Tu porusza się obserwator.'
  - question: 'Linie w widmie dalekiej galaktyki są przesunięte w stronę czerwieni. Co to oznacza?'
    options:
      - text: 'Galaktyka się od nas oddala.'
        correct: true
      - text: 'Galaktyka się do nas zbliża.'
        feedback: 'Przy zbliżaniu fale są ściśnięte, a linie przesunięte w stronę fioletu.'
      - text: 'Galaktyka składa się tylko z czerwonych gwiazd.'
        feedback: 'Przesunięcie dotyczy linii znanych pierwiastków względem ich położenia w laboratorium, a nie barwy gwiazd.'
      - text: 'Galaktyka jest bardzo gorąca.'
        feedback: 'Temperatura wpływa na barwę ciągłego widma, ale nie przesuwa linii widmowych pierwiastków.'
  - question: 'Które przykłady to efekt Dopplera dla fal elektromagnetycznych? Zaznacz wszystkie.'
    multiple: true
    options:
      - text: 'Pomiar prędkości samochodu radarem drogowym.'
        correct: true
      - text: 'Przesunięcie linii w widmie gwiazdy krążącej z towarzyszem.'
        correct: true
      - text: 'Badanie przepływu krwi ultrasonografem dopplerowskim.'
        feedback: 'To też efekt Dopplera, ale ultradźwięki są falą mechaniczną, a nie elektromagnetyczną.'
      - text: 'Zmiana tonu syreny przejeżdżającej karetki.'
        feedback: 'Dźwięk to fala mechaniczna.'
```

## Podsumowanie

- **Efekt Dopplera** to zmiana odbieranej częstotliwości, gdy źródło fali i obserwator zbliżają się do siebie (częstotliwość rośnie) albo oddalają (maleje).
- Przyczynę widać na obrazie powierzchni falowych: każdy grzbiet rozchodzi się z miejsca, w którym źródło było w chwili jego wysłania. Przed źródłem grzbiety leżą gęściej, za nim – rzadziej. Prędkość fali w ośrodku się nie zmienia.
- Dla nieruchomego obserwatora: przed źródłem $f' = f \cdot \frac{v}{v - u}$, za źródłem $f' = f \cdot \frac{v}{v + u}$.
- Efekt dotyczy też światła: widmo oddalającego się źródła przesuwa się ku czerwieni, zbliżającego się – ku fioletowi; $\frac{\Delta\lambda}{\lambda} = \frac{u}{c}$ dla prędkości małych w porównaniu z $c$.
- Zastosowania: ultrasonografia dopplerowska, radary drogowe i meteorologiczne, pomiar ruchu gwiazd i odkrywanie planet poza Układem Słonecznym.
