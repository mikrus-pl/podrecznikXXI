---
title: "Wysoki czy niski? Wysokość dźwięku"
requirements: ["VIII.6", "VIII.7", "VIII.8.b"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, od jakiej wielkości fizycznej zależy wysokość dźwięku, a od jakiej głośność,
  - przewidzisz zmianę wysokości dźwięku dla linijki, struny gitary, kamertonu i butelek z wodą,
  - 'wymienisz zakres słyszalności człowieka (20–20 000 Hz) oraz podasz przykłady infradźwięków i ultradźwięków.'
keywords: [wysokość dźwięku, częstotliwość, głośność, amplituda, kamerton, infradźwięki, ultradźwięki, zakres słyszalności]
---

## Pisk komara i basowy grzmot

Wyobraź sobie dwa zupełnie różne dźwięki w letni wieczór: cienki, dokuczliwy pisk komara tuż przy uchu oraz głęboki, niski bas dochodzący z gitary basowej albo dalekiego grzmotu. Oba docierają do ucha przez to samo powietrze, z tą samą prędkością $340\ \text{m/s}$. Skąd więc ucho natychmiast rozpoznaje, że jeden dźwięk jest **wysoki** (cienki, piskliwy), a drugi **niski** (gruby, basowy)?

Odpowiedź da najprostsze doświadczenie w szkole – wystarczy zwykła plastikowa linijka i brzeg ławki!

1. Dociśnij mocno linijkę do ławki tak, żeby za jej krawędź wystawało ok. $20\ \text{cm}$. Pstryknij wystający koniec. Zobaczysz stosunkowo wolne drgania i usłyszysz **niski** dźwięk (brzęczenie).
2. Teraz wsuń linijkę głębiej na ławkę, tak aby wystawało tylko $10\ \text{cm}$, i znów pstryknij. Końcówka drga teraz **znacznie szybciej**, a ucho natychmiast słyszy wyraźnie **wyższy** ton!

## Wysokość dźwięku zależy od częstotliwości

Doświadczenie z linijką odkrywa kluczową zasadę akustyki: **wysokość dźwięku zależy od częstotliwości drgań źródła (i fali dźwiękowej)**.

- **Większa częstotliwość** (szybsze drgania, więcej cykli w $1\ \text{s}$) → **dźwięk wyższy**.
- **Mniejsza częstotliwość** (wolniejsze drgania, mniej cykli w $1\ \text{s}$) → **dźwięk niższy**.

Zobacz to na kamertonach różnej wielkości – w zwolnionym tempie.

```scene
model: fizyka/wysokosc-i-glosnosc
title: Kamerton – im szybciej drga, tym wyższy dźwięk
caption: 'Ruch jest zwolniony 340 razy, a cząsteczki powietrza ogromnie powiększone. Limonkowa linia to wykres fali – jej grzbiety leżą dokładnie nad zagęszczeniami powietrza.'
height: 460
params: { tryb: fala, zrodlo: kamerton, amplituda: 60, klamry: brak, wskazniki: wysokosc }
controls:
  - { id: czestotliwosc, label: Częstotliwość f, type: slider, min: 220, max: 680, step: 4, value: 440, unit: Hz }
  - { id: gra, label: Kamerton drga, type: toggle, value: false }
steps:
  - title: Kamerton czeka
    text: Miedziane widełki to **kamerton**. Obok pasek z trzema metrami powietrza – cząsteczki stoją spokojnie, a wykres fali nad nimi jest płaski. Cisza.
    state: { gra: false, czestotliwosc: 440 }
  - title: Wzorcowe 440 Hz
    text: 'Uderzony kamerton drga $440$ razy na sekundę. Każde wychylenie ramion ściska powietrze – w prawo biegną zagęszczenia, a wykres rysuje nad nimi grzbiety. Wskaźnik u dołu pokazuje, jak wysoki jest dźwięk.'
    state: { gra: true, czestotliwosc: 440 }
  - title: Większy kamerton – 256 Hz
    text: 'Dłuższe ramiona drgają **wolniej**. Zagęszczenia wychodzą rzadziej, więc na pasku leżą dalej od siebie. Ucho słyszy dźwięk **niższy**.'
    state: { gra: true, czestotliwosc: 256 }
  - title: Mniejszy kamerton – 512 Hz
    text: 'Krótkie ramiona drgają **szybciej** – dwa razy szybciej niż przed chwilą. Zagęszczenia tłoczą się jedno za drugim. Dźwięk jest **wyższy**.'
    state: { gra: true, czestotliwosc: 512 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak częstotliwości. Zwróć uwagę – zagęszczenia niskiego i wysokiego dźwięku biegną po pasku **tak samo szybko**, zmienia się tylko ich odstęp. Możesz też włączyć cichy **dźwięk** przyciskiem w rogu sceny.'
    state: { gra: true }
parts:
  - id: zrodlo
    name: Kamerton
    text: Stalowe widełki, które po uderzeniu drgają zawsze z tą samą częstotliwością. Im krótsze ramiona, tym szybciej drgają. W modelu ich wychylenie jest mocno powiększone.
  - id: powietrze
    name: Powietrze przy kamertonie
    text: Trzy metry powietrza w ogromnym powiększeniu. Limonkowe pasma to **zagęszczenia** – biegną w prawo, a cząsteczki tylko kołyszą się w miejscu.
  - id: wykres
    name: Wykres fali
    text: Pokazuje, jak mocno ściśnięte jest powietrze w każdym miejscu paska. **Grzbiet** leży nad zagęszczeniem, **dolina** nad rozrzedzeniem.
  - id: wysokosc
    name: Wysokość dźwięku
    text: Im większa częstotliwość drgań, tym dalej w prawo stoi znacznik – i tym wyższy ton słyszy ucho.
```

Muzycy i fizycy dokładnie mierzą częstotliwość każdego dźwięku. Na przykład standardowy **kamerton** stroikowy ma wygrawerowaną liczbę **$440\ \text{Hz}$** – jego ramiona wykonują $440$ pełnych drgań na sekundę, wytwarzając wzorcowy dźwięk $a^1$, do którego stroi się orkiestry na całym świecie! Krótszy, mniejszy kamerton drga szybciej (np. $512\ \text{Hz}$) i brzmi wyżej, a większy i dłuższy drga wolniej (np. $256\ \text{Hz}$) i brzmi niżej.

```callout
kind: definicja
title: Wysokość dźwięku
text: '**Wysokość dźwięku** to cecha pozwalająca odróżnić dźwięki niskie (basowe) od wysokich (piskliwych). Zależy ona wyłącznie od **częstotliwości fali dźwiękowej ($f$)** – im większa częstotliwość, tym wyższy dźwięk.'
```

## Częsta pułapka: wysokość to NIE głośność!

W codziennej mowie zdarza się powiedzieć „podkręć muzykę wyżej”, gdy mamy na myśli „zrób głośniej”. W fizyce to **dwie zupełnie różne cechy dźwięku**, które zależą od dwóch różnych wielkości!

Sprawdź to na jednej strunie – masz dwa osobne suwaki.

```scene
model: fizyka/wysokosc-i-glosnosc
title: Jedna struna, dwa suwaki – wysokość i głośność
caption: 'Suwak częstotliwości skraca strunę palcem, suwak amplitudy mówi, jak mocno ją szarpnięto. Wychylenie struny jest narysowane w powiększeniu, a ruch zwolniony 340 razy.'
height: 470
params: { tryb: fala, zrodlo: struna }
controls:
  - { id: czestotliwosc, label: Częstotliwość f, type: slider, min: 220, max: 680, step: 4, value: 220, unit: Hz }
  - { id: amplituda, label: Amplituda A, type: slider, min: 0, max: 100, step: 5, value: 25, unit: "%" }
  - { id: gra, label: Struna drga, type: toggle, value: false }
steps:
  - title: Struna czeka
    text: Z lewej napięta **struna**. Obok pasek powietrza, nad nim wykres fali, a pod spodem dwa wskaźniki – wysokości i głośności dźwięku. Na razie cisza.
    state: { gra: false, czestotliwosc: 220, amplituda: 25, klamry: brak }
  - title: Delikatne szarpnięcie
    text: 'Struna wychyla się tylko trochę – ma **małą amplitudę** $A$. Zagęszczenia powietrza są słabe, grzbiety wykresu niskie. Dźwięk jest **cichy**.'
    state: { gra: true, czestotliwosc: 220, amplituda: 25, klamry: A }
  - title: Mocne szarpnięcie
    text: 'Ta sama struna, ale **duża amplituda**. Zagęszczenia są mocniejsze, grzbiety wyższe – dźwięk jest **głośny**. Spójrz na rytm i odstępy zagęszczeń – nie zmieniły się. To wciąż **ten sam ton**.'
    state: { gra: true, czestotliwosc: 220, amplituda: 90, klamry: A }
  - title: Krótsza struna
    text: 'Palec dociska strunę w połowie długości. Krótsza struna drga **dwa razy szybciej**, zagęszczenia leżą dwa razy gęściej – dźwięk jest **wyższy**. Wskaźnik głośności ani drgnął.'
    state: { gra: true, czestotliwosc: 440, amplituda: 90, klamry: A }
  - title: Wysoki i cichy
    text: Duża częstotliwość, malutka amplituda – jak **pisk komara**. Wysokość i głośność to dwie osobne sprawy.
    state: { gra: true, czestotliwosc: 680, amplituda: 15, klamry: A }
  - title: Niski i głośny
    text: Mała częstotliwość, duża amplituda – jak **dudnienie wielkiego bębna**.
    state: { gra: true, czestotliwosc: 220, amplituda: 100, klamry: A }
  - title: Twoja kolej
    text: Ustaw dźwięk niski i cichy, a potem wysoki i głośny. Który suwak zmienia odstęp zagęszczeń, a który ich siłę? Możesz też włączyć cichy **dźwięk** przyciskiem w rogu sceny.
    state: { gra: true, klamry: obie }
parts:
  - id: zrodlo
    name: Struna
    text: Drga między palcem a mostkiem. Im krótsza drgająca część, tym większa częstotliwość – połowa długości to dwa razy szybsze drgania. Mocniejsze szarpnięcie zmienia tylko wychylenie.
  - id: wykres
    name: Wykres fali
    text: Pokazuje, jak mocno ściśnięte jest powietrze wzdłuż paska. **Wysokość** grzbietów mówi o głośności, a ich **odstęp** – o wysokości dźwięku.
  - id: amplituda
    name: Amplituda
    text: 'Klamra $A$ sięga od poziomu spokojnego powietrza (przerywana linia) do szczytu grzbietu. Większa amplituda to **głośniejszy** dźwięk.'
  - id: dlugosc-fali
    name: Długość fali
    text: 'Odstęp od zagęszczenia do następnego zagęszczenia. Klamra mierzy go na pasku – wychodzi $\lambda = \frac{v}{f}$ dla $v = 340\ \text{m/s}$.'
  - id: powietrze
    name: Powietrze
    text: Trzy metry powietrza przy strunie. Limonkowe pasma to zagęszczenia – im większa amplituda, tym wyraźniejsze, a im większa częstotliwość, tym gęściej ułożone.
  - id: wysokosc
    name: Wysokość dźwięku
    text: Zależy tylko od **częstotliwości** – znacznik przesuwa się, gdy zmieniasz długość struny.
  - id: glosnosc
    name: Głośność dźwięku
    text: Zależy od **amplitudy** – znacznik przesuwa się, gdy zmieniasz siłę szarpnięcia.
```

Weź ponownie tę samą linijkę (nie zmieniaj wystającej długości!) albo szarpnij jedną strunę gitary:
- Jeśli szarpniesz ją **delikatnie**, wychyli się tylko trochę (**mała amplituda $A$**) – dźwięk będzie **cichy**.
- Jeśli szarpniesz tę samą strunę **mocno**, wychyli się daleko (**duża amplituda $A$**) – dźwięk będzie **głośny**, bo fala niesie więcej energii.

Czy zmieniła się przy tym wysokość dźwięku (czy zagrano inną nutę)? **Nie!** Częstotliwość $f$ pozostała taka sama, więc to nadal ten sam ton – tylko głośniejszy!

| Cecha dźwięku | Od czego zależy? | Jak ją zmienić na gitarze? |
|---|---|---|
| **Wysokość dźwięku** (niski ↔ wysoki) | **częstotliwość drgań $f$** | skrócić strunę palcem na progu, wybrać cieńszą strunę lub mocniej ją napiąć |
| **Głośność dźwięku** (cichy ↔ głośny) | **amplituda drgań $A$** (i energia fali) | szarpnąć tę samą strunę mocniej lub słabiej |

```callout
kind: uwaga
title: Pisk komara a ryk subwoofera
text: 'Dźwięk może być jednocześnie **bardzo wysoki i bardzo cichy** – jak pisk komara (duża częstotliwość, malutka amplituda). Może też być **bardzo niski i bardzo głośny** – jak dudnienie wielkiego bębna (mała częstotliwość, duża amplituda). Nigdy nie myl wysokości z głośnością!'
```

## Gitara i słynna zagadka butelek z wodą

Przyjrzyj się gitarze – to prawdziwe laboratorium fal! Wszystkie jej struny mają podobną długość, a jednak brzmią inaczej. Od czego zależy wysokość dźwięku struny?

- **Długość:** im **krótsza** drgająca część struny (gdy przyciskasz ją palcem na progu), tym szybsze drgania i **wyższy** dźwięk.
- **Grubość (masa):** struny **cieńsze i lżejsze** drgają szybciej i dają **wyższe** tony niż grube, ciężkie struny basowe.
- **Napięcie:** im **mocniej napięta** struna (gdy kręcisz kluczem na główce gitary), tym szybciej wraca do położenia równowagi i brzmi **wyżej**.

### Zagadka trzech butelek: dmuchanie czy stukanie?

Postaw obok siebie trzy identyczne szklane butelki:
- **Butelka A** – prawie pusta (mało wody, dużo powietrza),
- **Butelka B** – napełniona do połowy,
- **Butelka C** – prawie pełna (dużo wody, mało powietrza).

Teraz sprawdź dwa sposoby grania na tych samych butelkach – kolejność dźwięków od najniższego do najwyższego będzie... **zupełnie odwrotna**! Dlaczego? W fizyce zawsze warto zadać pytanie: **co właściwie drga?**

Zagraj najpierw w modelu i ułóż butelki od najniższego do najwyższego tonu – osobno dla każdego sposobu.

```scene
model: fizyka/wysokosc-i-glosnosc
title: Trzy butelki – stuknij albo dmuchnij
caption: 'Kliknij „▶” pod butelką, żeby ją zagrać (dźwięk włączysz przyciskiem w rogu sceny). Częstotliwości są orientacyjne – policzone dla butelki 0,5 l.'
height: 470
params: { tryb: butelki }
controls:
  - id: sposob
    label: Sposób grania
    type: choice
    options: [{ value: stuknij, label: stuknij łyżeczką }, { value: dmuchnij, label: dmuchnij w szyjkę }]
  - { id: wodaA, label: Woda w butelce A, type: slider, min: 10, max: 90, step: 10, value: 20, unit: "%" }
  - { id: wodaB, label: Woda w butelce B, type: slider, min: 10, max: 90, step: 10, value: 50, unit: "%" }
  - { id: wodaC, label: Woda w butelce C, type: slider, min: 10, max: 90, step: 10, value: 80, unit: "%" }
steps:
  - title: Trzy butelki
    text: Butelka **A** jest prawie pusta, **B** napełniona do połowy, **C** prawie pełna. Nad wodą w każdej zostało powietrze (kropki). Zgadnij, zanim klikniesz „▶” – która zabrzmi **najniżej** po stuknięciu łyżeczką?
    state: { sposob: stuknij, wodaA: 20, wodaB: 50, wodaC: 80, skala: false, codrga: false }
  - title: Stukamy łyżeczką
    text: Po stuknięciu drga **szkło razem z wodą** (limonkowy obrys). W butelce C wody jest najwięcej, więc cały układ jest najcięższy i drga **najwolniej**. Na skali u dołu C stoi najniżej, a A najwyżej.
    state: { sposob: stuknij, wodaA: 20, wodaB: 50, wodaC: 80, graj: CBA }
  - title: Dmuchamy w szyjkę
    text: Teraz szkło prawie nie drga – drga **słup powietrza** nad wodą (limonkowe pole, klamra pokazuje jego długość). W butelce C słup jest najkrótszy, więc drga **najszybciej**. Kolejność na skali się **odwróciła**!
    state: { sposob: dmuchnij, wodaA: 20, wodaB: 50, wodaC: 80, graj: ABC }
  - title: Jedna reguła
    text: W obu przypadkach to, co lżejsze albo krótsze, drga szybciej i brzmi wyżej. Trzeba tylko zapytać – **co właściwie drga?** Przełączaj sposób grania i patrz, co zmienia kolor.
    state: { sposob: stuknij, wodaA: 20, wodaB: 50, wodaC: 80 }
  - title: Twoja kolej
    text: Dolej albo odlej wody suwakami tak, żeby przy dmuchaniu wszystkie trzy butelki grały **ten sam ton**. Potem ustaw je tak, żeby przy stukaniu ton rósł od A do C.
    state: { sposob: dmuchnij }
parts:
  - id: butelka
    name: Szklana butelka
    text: Trzy jednakowe butelki. Po stuknięciu łyżeczką drgają ich szklane ścianki – razem z wodą, która je obciąża.
  - id: woda
    name: Woda
    text: Przy **stukaniu** jest dodatkowym ciężarem dla szkła – więcej wody to wolniejsze drgania i niższy ton. Przy **dmuchaniu** tylko skraca słup powietrza.
  - id: slup-powietrza
    name: Słup powietrza
    text: Powietrze zamknięte między wodą a wylotem szyjki. Gdy dmuchasz w poprzek szyjki, to ono drga – im krótszy słup, tym szybciej i tym wyższy ton.
  - id: sposob
    name: Łyżeczka albo dmuchnięcie
    text: Dwa sposoby pobudzania tej samej butelki. Łyżeczka wprawia w drgania szkło z wodą, a strumień powietrza nad szyjką – słup powietrza w środku.
  - id: skala
    name: Skala wysokości tonu
    text: Im dalej w prawo, tym wyższy ton. Skala porównuje butelki tylko w obrębie jednego sposobu grania – stukane szkło brzmi w ogóle dużo wyżej niż dmuchane powietrze.
```

```steps
title: Rozwiązujemy zagadkę butelek z wodą
steps:
  - icon: 🥄
    title: 1. Stukanie łyżeczką w bok butelki
    text: 'Gdy stukasz w szkło, drga **cała butelka razem z wodą w środku**. W butelce C jest najwięcej wody – cały układ jest najcięższy, więc drga **najwolniej** i wydaje **najniższy** dźwięk! Najwyżej brzmi prawie pusta butelka A.'
  - icon: 💨
    title: 2. Dmuchanie w poprzek szyjki butelki
    text: 'Gdy dmuchasz nad szyjką (jak we flet), szkło prawie nie drga – drga **słup powietrza** zamknięty w butelce! W butelce C zostało najmniej miejsca nad wodą, więc słup powietrza jest **najkrótszy**. Krótszy słup drga **najszybciej** – butelka C wydaje teraz **najwyższy** dźwięk!'
  - icon: 💡
    title: 3. Jedna reguła wyjaśnia oba zjawiska!
    text: 'W obu przypadkach działa ta sama fizyka: mniejszy, lżejszy lub krótszy drgający obiekt ma **większą częstotliwość** i daje **wyższy dźwięk**. Trzeba tylko sprawdzić, czy drga szkło z wodą, czy samo powietrze!'
done: Świetna zagadka – teraz wszystko jest jasne!
```

```callout
kind: wskazowka
title: Sprawdź to w kuchni!
text: 'Weź trzy jednakowe szklanki lub butelki, nalej do nich różne ilości wody i najpierw delikatnie stuknij każdą drewnianą łyżką, a potem (w przypadku butelek) dmuchnij poziomo nad krawędzią szyjki. Usłyszysz na własne uszy, jak melodia odwraca się do góry nogami!'
```

## Czego człowiek nie słyszy? Infradźwięki i ultradźwięki

Czy ludzkie ucho potrafi usłyszeć drgania o dowolnej częstotliwości? Spróbuj szybko machać dłonią przed twarzą – wykonujesz może $3\text{–}5$ drgań na sekundę ($3\text{–}5\ \text{Hz}$). Wytwarzasz falę w powietrzu, ale nic nie słyszysz!

Zdrowe ludzkie ucho odbiera fale dźwiękowe o częstotliwościach mniej więcej od **$20\ \text{Hz}$ do $20\ 000\ \text{Hz}$** ($20\ \text{kHz}$). To nasz **zakres słyszalności** (z wiekiem górna granica stopniowo się obniża). Ale przyroda wcale nie kończy się tam, gdzie kończy się ludzki słuch!

| Zakres częstotliwości | Nazwa | Przykłady w przyrodzie i technice |
|---|---|---|
| poniżej $20\ \text{Hz}$ | **infradźwięki** | komunikacja słoni i wielorybów na wiele kilometrów, trzęsienia ziemi, fale oceaniczne |
| $20\ \text{Hz}\text{–}20\ 000\ \text{Hz}$ | **dźwięki słyszalne** | mowa ludzka, śpiew ptaków, muzyka, odgłosy codzienności |
| powyżej $20\ 000\ \text{Hz}$ | **ultradźwięki** | echolokacja nietoperzy i delfinów, gwizdki dla psów (psy słyszą do ok. $45\ 000\ \text{Hz}$), medyczne badanie **USG** |

```callout
kind: ciekawostka
title: Jak nietoperze i lekarze „widzą” dźwiękiem?
text: 'Nietoperz w locie wysyła krótkie piski ultradźwiękowe (nawet $40\ 000\text{–}100\ 000\ \text{Hz}$) i nasłuchuje ich echa odbitego od owadów i gałęzi. Na dokładnie tej samej zasadzie działa **ultrasonograf (USG)** w szpitalu: wysyła w głąb ciała niesłyszalne, zupełnie bezpieczne ultradźwięki, a komputer z powracających ech układa na ekranie obraz serca, nerek albo rozwijającego się dziecka!'
```

## Ćwiczenia i zadania

```match
title: Połącz zjawisko z odpowiednim pojęciem fizycznym
pairs:
  - { left: 'wysoki dźwięk fletu', right: 'duża częstotliwość drgań f' }
  - { left: 'bardzo głośne uderzenie w bęben', right: 'duża amplituda drgań A' }
  - { left: 'dźwięki słoni o częstotliwości 15 Hz', right: 'infradźwięki (poniżej 20 Hz)' }
  - { left: 'badanie USG i echolokacja nietoperza', right: 'ultradźwięki (powyżej 20 000 Hz)' }
  - { left: 'wzorcowy kamerton 440 Hz', right: '440 pełnych drgań w 1 sekundzie (dźwięk słyszalny)' }
```

```reveal
title: 'Zadanie 1 – gitara: wysokość czy głośność?'
prompt: 'Podczas gry na gitarze wykonano trzy czynności: (a) szarpnięto tę samą strunę dwa razy mocniej, (b) dociśnięto strunę palcem w połowie gryfu, skracając jej drgającą część, (c) mocniej naciągnięto strunę kluczem. W których sytuacjach zmieniła się **wysokość** dźwięku, a w której **głośność**?'
hint: 'Zapytaj siebie w każdym przypadku: czy zmieniła się częstotliwość drgań, czy tylko ich amplituda?'
answer: '**(a)** Zmieniła się tylko **głośność** (większa amplituda drgań), wysokość dźwięku pozostała taka sama. **(b)** i **(c)** Zmieniła się **wysokość** dźwięku – w obu przypadkach struna drga szybciej (większa częstotliwość), więc dźwięk jest **wyższy**.'
```

```reveal
title: Zadanie 2 – trzy butelki na stole
prompt: 'Na stole stoją trzy jednakowe butelki: A (wypełniona wodą w $20\%$), B (w $50\%$) i C (w $80\%$). Ustaw je w kolejności od dźwięku **najniższego** do **najwyższego**: (1) gdy dmuchasz w poprzek szyjki, (2) gdy delikatnie stukasz w ściankę łyżeczką.'
hint: 'Przy dmuchaniu drga słup powietrza (krótszy = wyższy ton). Przy stukaniu drga szkło z wodą (cięższe = niższy ton).'
answer: '**(1) Dmuchanie (drga powietrze):** od najniższego do najwyższego to **A → B → C** (w C jest najkrótszy słup powietrza, więc drga najszybciej). **(2) Stukanie (drga szkło z wodą):** dokładnie odwrotnie – **C → B → A** (w C jest najwięcej wody, więc drga najwolniej).'
```

```reveal
title: Zadanie 3 – czy człowiek to usłyszy?
prompt: 'Źródło I wykonuje $50$ drgań w czasie $5\ \text{s}$. Źródło II (kamerton) wykonuje $220$ drgań w czasie $0{,}5\ \text{s}$. Oblicz częstotliwości obu źródeł i sprawdź, które z nich usłyszy człowiek.'
hint: 'Oblicz częstotliwość ze wzoru $f = \frac{N}{t}$ i porównaj wynik z zakresem słyszalności człowieka ($20\text{–}20\ 000\ \text{Hz}$).'
intro: 'Dane: źródło I – $N_1 = 50$ drgań w czasie $t_1 = 5\ \text{s}$; źródło II (kamerton) – $N_2 = 220$ drgań w czasie $t_2 = 0{,}5\ \text{s}$; człowiek słyszy dźwięki od $20\ \text{Hz}$ do $20\ 000\ \text{Hz}$. Szukane: częstotliwości $f_1$ i $f_2$ oraz to, które źródło usłyszy człowiek.'
idea: 'Częstotliwość mówi, ile pełnych drgań źródło wykonuje **w ciągu jednej sekundy**: liczbę drgań dzielimy przez czas, $f = \frac{N}{t}$. Wynik porównujemy z zakresem słyszalności człowieka.'
parts:
  - label: 'a) Źródło I'
    task: 'f_1 = \frac{N_1}{t_1}'
    steps:
      - eq: 'f_1 = \frac{50}{5\ \text{s}}'
        op: 'Dzielimy $50$ przez $5$'
        why: '$50$ drgań rozłożonych równo na $5$ sekund to po $10$ drgań w każdej sekundzie. „Drgania na sekundę” to herce: $\frac{1}{\text{s}} = \text{Hz}$.'
      - eq: 'f_1 = 10\ \text{Hz}'
        op: 'Porównujemy z dolną granicą słyszalności'
        why: 'Człowiek słyszy dopiero od $20\ \text{Hz}$. Wolniejsze drgania to **infradźwięki** – ucho ich nie odbiera.'
    final: 'f_1 = 10\ \text{Hz} < 20\ \text{Hz}'
  - label: 'b) Źródło II (kamerton)'
    task: 'f_2 = \frac{N_2}{t_2}'
    steps:
      - eq: 'f_2 = \frac{220}{0{,}5\ \text{s}}'
        op: 'Dzielimy przez $0{,}5$, czyli mnożymy przez $2$'
        why: 'Pół sekundy to połowa sekundy. W całej sekundzie kamerton zdąży wykonać dwa razy tyle drgań co w pół sekundy: $2 \cdot 220 = 440$.'
      - eq: 'f_2 = 440\ \text{Hz}'
        op: 'Porównujemy z zakresem słyszalności'
        why: '$440\ \text{Hz}$ leży między $20\ \text{Hz}$ a $20\ 000\ \text{Hz}$, więc ucho odbiera ten dźwięk – to wzorcowy, wyraźnie słyszalny dźwięk $a^1$.'
    final: '20\ \text{Hz} < f_2 = 440\ \text{Hz} < 20\ 000\ \text{Hz}'
result: 'Źródło I ma częstotliwość $f_1 = 10\ \text{Hz}$ (infradźwięk – człowiek go **nie usłyszy**). Źródło II ma częstotliwość $f_2 = 440\ \text{Hz}$, więc człowiek **usłyszy** wyraźny dźwięk (wzorcowe $a^1$).'
```

## Sprawdź się

```quiz
title: Sprawdź się – wysokość dźwięku
questions:
  - question: 'Od jakiej wielkości fizycznej zależy wysokość dźwięku?'
    options:
      - text: 'od częstotliwości drgań'
        correct: true
      - text: 'od amplitudy drgań'
        feedback: 'Amplituda odpowiada za głośność dźwięku, a nie za jego wysokość.'
      - text: 'wyłącznie od prędkości dźwięku w powietrzu'
        feedback: 'Zarówno wysokie, jak i niskie dźwięki biegną w powietrzu z tą samą prędkością ok. 340 m/s.'
    explanation: 'Wysokość dźwięku zależy od częstotliwości: większa częstotliwość oznacza wyższy ton.'
  - question: 'Dwa głośniki wydają dźwięki o takiej samej wysokości, ale pierwszy gra znacznie głośniej niż drugi. Czym różnią się ich drgania?'
    options:
      - text: 'Membrana pierwszego głośnika drga z większą amplitudą, ale z tą samą częstotliwością.'
        correct: true
      - text: 'Membrana pierwszego głośnika drga z większą częstotliwością.'
        feedback: 'Gdyby częstotliwość była większa, dźwięk byłby wyższy – a w zadaniu oba dźwięki mają tę samą wysokość.'
      - text: 'Fala z pierwszego głośnika biegnie szybciej w powietrzu.'
        feedback: 'Głośne i ciche dźwięki biegną w tym samym powietrzu z taką samą prędkością.'
    explanation: 'Ta sama wysokość oznacza tę samą częstotliwość, a większa głośność oznacza większą amplitudę drgań.'
  - question: 'Skrócenie wystającej za brzeg ławki części plastikowej linijki sprawia, że po pstryknięciu...'
    options:
      - text: 'drga szybciej i wydaje wyższy dźwięk'
        correct: true
      - text: 'drga wolniej i wydaje niższy dźwięk'
        feedback: 'Krótsza linijka (podobnie jak krótsza struna) drga z większą częstotliwością.'
      - text: 'zawsze wydaje tylko głośniejszy dźwięk o tej samej wysokości'
        feedback: 'Zmiana długości linijki zmienia częstotliwość, a więc wysokość dźwięku.'
    explanation: 'Krótszy odcinek linijki ma większą częstotliwość drgań, dlatego dźwięk jest wyższy.'
  - question: 'Dźwięk o częstotliwości 35 000 Hz to...'
    options:
      - text: 'ultradźwięk – niesłyszalny dla człowieka, ale słyszalny np. dla psa i nietoperza'
        correct: true
      - text: 'infradźwięk – zbyt niski dla ludzkiego ucha'
        feedback: 'Infradźwięki mają częstotliwość poniżej 20 Hz. 35 000 Hz leży wysoko ponad 20 000 Hz!'
      - text: 'zwykły głośny pisk słyszalny dla każdego człowieka'
        feedback: 'Górna granica ludzkiego słuchu to około 20 000 Hz.'
    explanation: 'Fale dźwiękowe o częstotliwości powyżej 20 000 Hz to ultradźwięki.'
  - question: 'Gdy do butelki dolejemy więcej wody i dmuchniemy w poprzek jej szyjki, dźwięk stanie się...'
    options:
      - text: 'wyższy, ponieważ skrócił się drgający słup powietrza'
        correct: true
      - text: 'niższy, ponieważ butelka stała się cięższa'
        feedback: 'Tak byłoby przy stukaniu w bok butelki! Przy dmuchaniu w szyjkę drga słup powietrza nad wodą.'
      - text: 'taki sam jak wcześniej'
        feedback: 'Zmiana długości słupa powietrza wyraźnie zmienia częstotliwość drgań.'
    explanation: 'Więcej wody w butelce oznacza krótszy słup powietrza, który drga z wyższą częstotliwością – dźwięk staje się wyższy.'
```

## Podsumowanie

- **Wysokość dźwięku** zależy od **częstotliwości** drgań ($f$): szybsze drgania dają wyższy ton, wolniejsze – niższy.
- **Głośność dźwięku** zależy od **amplitudy** drgań ($A$) i energii fali – to zupełnie inna cecha niż wysokość!
- Krótsza, cieńsza lub mocniej napięta struna drga szybciej i wydaje **wyższy** dźwięk.
- W butelkach z wodą przy **stukaniu** drga szkło z wodą (więcej wody = niższy dźwięk), a przy **dmuchaniu** drga słup powietrza (więcej wody = krótszy słup = wyższy dźwięk).
- Człowiek słyszy dźwięki w zakresie ok. **$20\text{–}20\ 000\ \text{Hz}$**. Poniżej $20\ \text{Hz}$ leżą **infradźwięki**, a powyżej $20\ 000\ \text{Hz}$ – **ultradźwięki**.
