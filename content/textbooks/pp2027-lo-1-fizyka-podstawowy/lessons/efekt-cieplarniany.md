---
title: "Efekt cieplarniany i promieniowanie ciał"
requirements: ["V.4", "V.G1.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak temperatura ciała wpływa na rodzaj wysyłanego przez nie promieniowania elektromagnetycznego,
  - wytłumaczysz mechanizm efektu cieplarnianego na podstawie selektywnej przepuszczalności atmosfery,
  - opiszesz, jak wzrost stężenia gazów cieplarnianych przesuwa równowagę radiacyjną Ziemi,
  - wyjaśnisz zasadę działania termometru bezdotykowego oraz sposób wyznaczania temperatury gwiazd.
keywords: [efekt cieplarniany, promieniowanie cieplne, gazy cieplarniane, równowaga radiacyjna, selektywna przepuszczalność, podczerwień, termometr bezdotykowy]
---

## Zagadka zamarzniętej planety

Gdyby Ziemia nie miała atmosfery, jej średnia temperatura powierzchni wynosiłaby około **$-18^\circ\text{C}$**. Wszystkie oceany pokryłaby gruba warstwa lodu. Tymczasem w rzeczywistości średnia temperatura na naszej planecie wynosi około **$+15^\circ\text{C}$**, co pozwala na istnienie ciekłej wody i życia.

Różnica wynosi aż $33$ stopnie Celsjusza! Skąd bierze się to dodatkowe ciepło, skoro ilość światła docierającego ze Słońca jest w obu przypadkach taka sama? Odpowiedź leży w dwóch prostych faktach fizycznych o falach elektromagnetycznych.

## Fakt 1: Temperatura ciała decyduje o tym, jakie fale ono wysyła

Każde ciało o temperaturze wyższej od zera absolutnego wysyła fale elektromagnetyczne (tzw. **promieniowanie cieplne**), ponieważ ładunki w jego atomach i cząsteczkach nieustannie drgają. Im ciało jest gorętsze, tym szybciej drgają ładunki i tym **krótsze fale** (o większej częstotliwości) dominują w jego promieniowaniu.

```steps
title: Od ciepłego człowieka do białej gwiazdy
steps:
  - icon: 🌡️
    title: Ciało człowieka i powierzchnia Ziemi (ok. $15\text{–}37^\circ\text{C}$)
    text: Przy temperaturach pokojowych materia świeci niemal wyłącznie w **podczerwieni** (fale o długości około $10\,\mu\text{m}$). Nasze oczy tego światła nie widzą, ale natychmiast rejestruje je kamera termowizyjna albo termometr bezdotykowy.
  - icon: 🔥
    title: Rozgrzany metal lub żar (ok. $600\text{–}1000^\circ\text{C}$)
    text: W miarę wzrostu temperatury widmo przesuwa się ku krótszym falom i zaczyna zahaczać o **czerwień** w paśmie widzialnym. Dlatego rozgrzana płyta kuchenki najpierw grzeje niewidocznie w podczerwieni, a potem zaczyna świecić na ciemnoczerwono.
  - icon: ☀️
    title: Powierzchnia Słońca (ok. $5500^\circ\text{C}$)
    text: Słońce jest tak gorące, że najwięcej energii wysyła w **świetle widzialnym** (z maksimum w barwie żółtozielonej, co w sumie widzimy jako białe światło) oraz w bliskiej podczerwieni i nadfiolecie.
  - icon: ⭐
    title: Gorętsze gwiazdy (ponad $10\,000^\circ\text{C}$)
    text: Jeszcze gorętsze gwiazdy, takie jak Syriusz czy Rigel, przesuwają maksimum promieniowania w stronę błękitu i nadfioletu. Dzięki temu astronomowie wyznaczają temperaturę odległych gwiazd wyłącznie z analizy ich widma, bez zbliżania się do nich.
done: Zależność jest jasna!
```

```callout
kind: ciekawostka
title: Jak działa termometr bezdotykowy?
text: 'Termometr bezdotykowy (pirometr) nie wysyła żadnego „promienia mierzącego temperaturę” (czerwona kropka lasera służy wyłącznie do celowania). W środku znajduje się czujnik **podczerwieni**, który zbiera fale wysyłane przez skórę czoła lub gorący przedmiot. Im wyższa temperatura obiektu, tym silniejsze promieniowanie podczerwone o krótszych falach trafia do czujnika, a elektronika przelicza ten sygnał na stopnie Celsjusza.'
```

## Fakt 2: Atmosfera jest „przezroczysta wybiórczo”

Drugi klucz do zagadki dotyczy tego, jak ziemska atmosfera traktuje różne fale elektromagnetyczne. Atmosfera nie zatrzymuje wszystkich fal po równo. Mówimy, że ma **selektywną przepuszczalność**:

- dla **światła widzialnego** (wysyłanego przez bardzo gorące Słońce) powietrze jest niemal całkowicie przezroczyste, więc energia ze Słońca bez przeszkód dociera do powierzchni lądów i oceanów,
- dla **podczerwieni** (wysyłanej w górę przez stosunkowo chłodną powierzchnię Ziemi) atmosfera jest w dużym stopniu nieprzezroczysta, ponieważ pochłaniają ją **gazy cieplarniane** (przede wszystkim para wodna $\text{H}_2\text{O}$, dwutlenek węgla $\text{CO}_2$ i metan $\text{CH}_4$).

Zauważ, że główne składniki powietrza, czyli azot ($\text{N}_2$, 78%) i tlen ($\text{O}_2$, 21%), prawie w ogóle nie pochłaniają podczerwieni. Za zatrzymywanie ciepła odpowiadają śladowe ilości gazów, których cząsteczki zbudowane są z co najmniej trzech atomów (jak $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{CH}_4$).

## Jak działa efekt cieplarniany krok po kroku?

Połączmy oba fakty w jeden przejrzysty łańcuch przyczynowo-skutkowy.

```steps
title: Mechanizm efektu cieplarnianego i równowaga radiacyjna
steps:
  - icon: ☀️
    text: Słońce wysyła energię głównie jako **światło widzialne**. Przechodzi ono swobodnie przez atmosferę i ogrzewa powierzchnię Ziemi (część światła odbija się od chmur, śniegu i lodu).
  - icon: 🌍
    text: Ogrzana Ziemia sama zaczyna wypromieniowywać energię z powrotem w kosmos, ale ponieważ jest znacznie chłodniejsza od Słońca, wysyła ją jako **promieniowanie podczerwone**.
  - icon: 🌫️
    text: Cząsteczki **gazów cieplarnianych** w atmosferze pochłaniają znaczną część tej podczerwieni. Następnie same wypromieniowują ją we wszystkich kierunkach, a więc zarówno w górę (w kosmos), jak i **z powrotem w dół**, ku powierzchni Ziemi.
  - icon: ⚖️
    title: Równowaga radiacyjna
    text: Planeta utrzymuje stałą temperaturę wtedy, gdy ilość energii pochłanianej ze Słońca równa się ilości energii uciekającej z atmosfery w kosmos. Dzięki dodatkowej porcji podczerwieni wracającej z atmosfery powierzchnia Ziemi ustala swoją równowagę na przyjaznych $+15^\circ\text{C}$ zamiast $-18^\circ\text{C}$.
done: Rozumiem mechanizm!
```

```callout
kind: zapamietaj
title: Naturalny efekt cieplarniany a jego nasilenie
text: 'Sam **efekt cieplarniany** jest zjawiskiem naturalnym i niezbędnym do życia na Ziemi. Problem współczesnej zmiany klimatu polega na **szybkim wzroście stężenia gazów cieplarnianych** (głównie $\text{CO}_2$ ze spalania paliw kopalnych i $\text{CH}_4$). Gdy w atmosferze przybywa tych gazów, ucieczka podczerwieni w kosmos staje się trudniejsza, chwilowo więcej energii wpływa na Ziemię, niż z niej ucieka, więc planeta nagrzewa się aż do ustalenia nowej, wyższej temperatury równowagi.'
```

```callout
kind: uwaga
title: Czy szklarnia w ogrodzie działa tak samo?
text: 'Nazwa „efekt cieplarniany” pochodzi ze skojarzenia ze szklarnią, bo szkło rzeczywiście przepuszcza światło widzialne i zatrzymuje część podczerwieni. W prawdziwej ogrodowej szklarni najważniejsze jest jednak to, że szklany dach blokuje mieszanie się ciepłego powietrza z chłodnym powietrzem na zewnątrz (konwekcję). W skali całej planety powietrze nie ma dachu, więc o ogrzaniu powierzchni decyduje wyłącznie bilans promieniowania, czyli **równowaga radiacyjna**.'
```

## Uporządkuj i sprawdź rozumienie

```order
task: Ułóż etapy efektu cieplarnianego w logicznej kolejności przyczynowo-skutkowej.
items:
  - Światło widzialne ze Słońca przechodzi przez atmosferę i ogrzewa powierzchnię Ziemi.
  - Ogrzana powierzchnia Ziemi wysyła w górę promieniowanie podczerwone.
  - Cząsteczki gazów cieplarnianych pochłaniają część podczerwieni w atmosferze.
  - Atmosfera wypromieniowuje pochłoniętą energię we wszystkie strony, w tym z powrotem ku Ziemi.
  - Temperatura powierzchni Ziemi ustala się na wyższym poziomie niż bez atmosfery.
```

```reveal
title: 'Zadanie problemowe: Dwie gwiazdy na nocnym niebie'
prompt: 'W gwiazdozbiorze Oriona gołym okiem widać dwie bardzo jasne gwiazdy: czerwonopomarańczową Betelgezę oraz błękitnobiałego Rigela. Która z tych gwiazd ma znacznie wyższą temperaturę powierzchni i jak to uzasadnić?'
hint: 'Przypomnij sobie, w którą stronę przesuwa się widmo promieniowania cieplnego wraz ze wzrostem temperatury ciała.'
answer: 'Znacznie wyższą temperaturę powierzchni ma błękitnobiały **Rigel** (około $12\,000^\circ\text{C}$), podczas gdy czerwonawa Betelgeza jest chłodniejsza (około $3500^\circ\text{C}$). Im wyższa temperatura ciała, tym krótsze fale (o większej częstotliwości) przeważają w jego promieniowaniu: niebieskie światło ma większą częstotliwość niż czerwone.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego gazy cieplarniane przepuszczają energię docierającą ze Słońca, ale utrudniają ucieczkę energii z Ziemi?
    options:
      - text: Ponieważ gorące Słońce wysyła głównie światło widzialne, a chłodniejsza Ziemia wysyła podczerwień, którą gazy cieplarniane silnie pochłaniają.
        correct: true
      - text: Ponieważ gazy cieplarniane działają jak lustro jednostronne, które przepuszcza fale tylko z góry na dół.
        feedback: Gazy nie odróżniają kierunku góra–dół; reagują wyłącznie na częstotliwość (długość) fali.
      - text: Ponieważ w nocy atmosfera staje się gęstsza i nie przepuszcza żadnego światła.
  - question: Które gazy w atmosferze są głównymi gazami cieplarnianymi?
    multiple: true
    options:
      - { text: 'para wodna ($\text{H}_2\text{O}$)', correct: true }
      - { text: 'dwutlenek węgla ($\text{CO}_2$)', correct: true }
      - { text: 'metan ($\text{CH}_4$)', correct: true }
      - { text: 'azot ($\text{N}_2$)' }
    explanation: Azot i tlen stanowią 99% powietrza, ale prawie nie pochłaniają podczerwieni. Zjawisko wywołują gazy o cząsteczkach wieloatomowych, takie jak para wodna, dwutlenek węgla i metan.
  - question: Co dokładnie mierzy bezdotykowy termometr przyłożony blisko czoła?
    options:
      - text: natężenie i widmo promieniowania podczerwonego wysyłanego przez skórę
        correct: true
      - text: temperaturę powietrza pomiędzy czołem a termometrem
        feedback: Gdyby mierzył powietrze, wskazywałby temperaturę pokoju (około $21^\circ\text{C}$), a nie $36,6^\circ\text{C}$.
      - text: odbicie czerwonej wiązki lasera od skóry
        feedback: Czerwona kropka to jedynie celownik optyczny; wiele termometrów bezdotykowych w ogóle jej nie ma.
  - question: Co dzieje się z równowagą radiacyjną Ziemi, gdy rośnie stężenie dwutlenku węgla w atmosferze?
    options:
      - text: Przejściowo mniej energii ucieka w kosmos, niż dociera ze Słońca, więc planeta nagrzewa się aż do ustalenia nowej, wyższej temperatury równowagi.
        correct: true
      - text: Do Ziemi zaczyna docierać więcej światła ze Słońca.
        feedback: Ilość światła wysyłanego przez Słońce nie zależy od składu naszej atmosfery.
      - text: Średnia temperatura planety nie zmienia się, bo azot stanowi większość powietrza.
```

## Podsumowanie

- Każde ciało wysyła promieniowanie cieplne, a jego temperatura decyduje o tym, jakie fale dominują w widmie (im wyższa temperatura, tym krótsze fale i większa częstotliwość).
- **Selektywna przepuszczalność atmosfery** polega na tym, że powietrze przepuszcza światło widzialne ze Słońca, ale gazy cieplarniane ($\text{H}_2\text{O}$, $\text{CO}_2$, $\text{CH}_4$) pochłaniają podczerwień wysyłaną przez ogrzaną Ziemię.
- Pochłonięta podczerwień jest wypromieniowywana również z powrotem ku powierzchni planety, dzięki czemu średnia temperatura Ziemi wynosi ok. $+15^\circ\text{C}$ zamiast $-18^\circ\text{C}$.
- Zależność widma promieniowania od temperatury pozwala mierzyć temperaturę z daleka: zarówno termometrem bezdotykowym na Ziemi, jak i spektroskopem w przypadku odległych gwiazd.
