---
title: "Jądro atomowe, izotopy i promieniowanie jądrowe"
requirements: ["VI.3", "VI.4", "VI.5"]
minutes: 45
status: szkic
goals:
  - 'opiszesz budowę jądra atomowego za pomocą liczby atomowej Z i liczby masowej A oraz wyjaśnisz pojęcie izotopów,'
  - 'porównasz naturę, zdolność jonizacji i przenikliwość promieniowania alfa, beta minus oraz gamma,'
  - 'zapiszesz i uzupełnisz równania rozpadów alfa oraz beta minus, korzystając z zasad zachowania liczby nukleonów i ładunku,'
  - 'wymienisz źródła naturalnego promieniowania tła oraz trzy podstawowe zasady ochrony radiologicznej.'
keywords: [jądro atomowe, nukleony, proton, neutron, liczba atomowa, liczba masowa, izotopy, promieniotwórczość, promieniowanie alfa, promieniowanie beta, promieniowanie gamma, ochrona radiologiczna]
---

## Ziarnko grochu na środku stadionu

Wyobraź sobie wielki stadion piłkarski – cały obiekt od murawy po najwyższe rzędy trybun reprezentuje rozmiary pojedynczego atomu. Gdzie znajduje się **jądro atomowe**? Na samym środku boiska leży maleńkie ziarnko grochu! Elektrony tworzą rozległą chmurę sięgającą krawędzi trybun, a niemal cała reszta atomu to pusta przestrzeń.

A teraz najbardziej zaskakujący fakt: w tym drobnym ziarnku grochu skupione jest **ponad $99{,}9\%$ całej masy atomu**! Gdyby udało się ścisnąć samą materię jądrową (bez pustej przestrzeni elektronowej) do rozmiarów zwykłej kostki do gry, ważyłaby ona setki milionów ton. Właśnie w tym miniaturowym, niesamowicie gęstym centrum kryją się zjawiska fizyki jądrowej – od naturalnej promieniotwórczości skał po energię gwiazd.

## Z czego zbudowane jest jądro? Liczby Z, A oraz izotopy

Jądro atomowe składa się z cząstek nazywanych wspólnie **nukleonami**. Należą do nich dwa rodzaje cząstek o bardzo zbliżonej masie:

- **Protony** – mają elementarny ładunek elektryczny dodatni ($+e$). Ich liczba w jądrze to **liczba atomowa $Z$**. Liczba $Z$ działa jak numer identyfikacyjny pierwiastka: każdy atom z $6$ protonami w jądrze to węgiel, każdy z $2$ protonami to hel, a każdy z $92$ protonami to uran. Jeśli zmieni się $Z$, zmienia się sam pierwiastek!
- **Neutrony** – są elektrycznie obojętne (ładunek $0$). Ich liczbę oznaczamy przez $N$. Po co w jądrze neutrony, skoro nie mają ładunku? Dodatnie protony silnie się od siebie odpychają elektrostatycznie. Neutrony dokładają przyciągające, potężne (choć bardzo krótkozasięgowe) **oddziaływanie jądrowe silne**, dzięki któremu jądro nie rozpada się natychmiast na kawałki.

Łączną liczbę wszystkich nukleonów (protonów i neutronów razem) nazywamy **liczbą masową $A$**:

$$A = Z + N \qquad \text{czyli liczba neutronów to} \qquad N = A - Z$$

Skład dowolnego jądra zapisujemy skrótowo w postaci symbolu ${}^A_Z\text{X}$, gdzie $\text{X}$ to symbol chemiczny pierwiastka. Na przykład:

- ${}^{12}_{\ 6}\text{C}$ – jądro węgla-12: zawiera $Z = 6$ protonów oraz $N = 12 - 6 = 6$ neutronów,
- ${}^{235}_{\ 92}\text{U}$ – jądro uranu-235: zawiera $Z = 92$ protony oraz $N = 235 - 92 = 143$ neutrony.

Często zdarza się, że jądra tego samego pierwiastka (mające dokładnie tyle samo protonów $Z$) różnią się liczbą neutronów $N$, a więc i liczbą masową $A$. Takie odmiany nazywamy **izotopami**.

- **Izotopy wodoru ($Z = 1$):** zwykły wodór (prot ${}^1_1\text{H}$ – $0$ neutronów), **deuter** (${}^2_1\text{H}$ – $1$ neutron) oraz promieniotwórczy **tryt** (${}^3_1\text{H}$ – $2$ neutrony).
- **Izotopy węgla ($Z = 6$):** stabilny węgiel-12 (${}^{12}_{\ 6}\text{C}$, ok. $98{,}9\%$ węgla w przyrodzie) oraz promieniotwórczy węgiel-14 (${}^{14}_{\ 6}\text{C}$), który pozwala archeologom wyznaczać wiek dawnych kości i drewna metodą datowania radiowęglowego.

```callout
kind: definicja
title: Izotopy
text: '**Izotopy** to atomy tego samego pierwiastka chemicznego, których jądra zawierają **tę samą liczbę protonów ($Z$)**, lecz **różną liczbę neutronów ($N$)**, a więc mają różne liczby masowe ($A$). Ponieważ mają tyle samo elektronów, ich właściwości chemiczne są praktycznie identyczne, ale ich właściwości jądrowe (np. stabilność) mogą się diametralnie różnić.'
```

## Promieniotwórczość i trzy oblicza promieniowania: α, β⁻ oraz γ

Nie każda kombinacja protonów i neutronów tworzy trwałe jądro. Gdy jądro jest bardzo ciężkie (wszystkie pierwiastki powyżej ołowiu, $Z > 82$) albo gdy stosunek liczby neutronów do protonów jest niekorzystny, jądro staje się **nietrwałe (promieniotwórcze)**. Dąży wtedy samoistnie do stabilniejszego stanu, wyrzucając z siebie cząstkę albo nadmiar energii. Proces ten nazywamy **rozpadem promieniotwórczym**, a wysyłane cząstki lub fale to **promieniowanie jądrowe**.

Wyróżniamy trzy podstawowe rodzaje promieniowania jądrowego – różnią się one drastycznie budową, zdolnością do wybijania elektronów z atomów (jonizacji) oraz tym, jak łatwo je zatrzymać:

| Rodzaj promieniowania | Czym jest fizycznie? | Zapis | Ładunek | Jonizacja materii | Przenikliwość i skuteczna osłona |
| --- | --- | --- | --- | --- | --- |
| **Alfa ($\alpha$)** | Strumień jąder helu ($2$ protony + $2$ neutrony) | ${}^4_2\text{He}$ | $+2e$ | Bardzo silna | Bardzo mała – zatrzymuje zwykła **kartka papieru** lub warstwa naskórka |
| **Beta minus ($\beta^-$)** | Strumień bardzo szybkich elektronów z jądra | ${}^{\ 0}_{-1}\text{e}$ | $-e$ | Średnia | Średnia – przenika przez papier, zatrzymuje **kilka milimetrów aluminium** lub pleksi |
| **Gamma ($\gamma$)** | Wysokoenergetyczne fale elektromagnetyczne (fotony) | $\gamma$ | $0$ | Słabsza bezpośrednio, lecz dociera głęboko | Bardzo duża – osłabia dopiero gruba warstwa **ołowiu** lub **betonu** |

Zwróć uwagę na bardzo ważny wniosek dotyczący **promieniowania $\alpha$**: z zewnątrz organizmu jest ono najłatwiejsze do zatrzymania (nie przebije nawet martwej warstwy naskórka ani ubrania). Jeśli jednak izotop emitujący cząstki $\alpha$ dostanie się **do wnętrza ciała** (np. z wdychanym powietrzem albo jedzeniem), jego ciężkie cząstki oddają całą swoją energię tuż obok żywych komórek, powodując silną jonizację i poważne uszkodzenia biologiczne.

## Równania rozpadów jądrowych – dwie proste zasady zachowania

Zapisywanie przemian jądrowych nie wymaga zgadywania ani pamięciowego uczenia się dziesiątek reakcji. W każdym rozpadzie obowiązują dwie żelazne reguły:

1. **Zasada zachowania liczby nukleonów ($A$):** suma górnych indeksów po lewej stronie strzałki musi być równa sumie górnych indeksów po prawej stronie.
2. **Zasada zachowania ładunku elektrycznego ($Z$):** suma dolnych indeksów po lewej stronie musi być równa sumie dolnych indeksów po prawej stronie.

### Rozpad alfa (α)

Jądro wyrzuca cząstkę $\alpha$ (${}^4_2\text{He}$), więc jego liczba masowa maleje o $4$, a liczba atomowa maleje o $2$ (powstaje pierwiastek przesunięty o dwa miejsca w lewo w układzie okresowym):

$${}^A_Z\text{X} \longrightarrow {}^{A-4}_{Z-2}\text{Y} + {}^4_2\text{He}$$

**Przykład:** rozpad radu-226 w gaz szlachetny radon-222:

$${}^{226}_{\ 88}\text{Ra} \longrightarrow {}^{222}_{\ 86}\text{Rn} + {}^4_2\text{He}$$

Sprawdź sumy: góra $226 = 222 + 4$, dół $88 = 86 + 2$. Wszystko się zgadza!

### Rozpad beta minus (β⁻)

Skąd w jądrze bierze się elektron, skoro w jądrze są tylko protony i neutrony? W rozpadzie $\beta^-$ **jeden z neutronów przekształca się w proton** oraz wylatujący z ogromną prędkością elektron (i niewidoczną tu lekką cząstkę – antyneutrino elektronowe). Łączna liczba nukleonów $A$ się nie zmienia, ale liczba protonów $Z$ **rośnie o $1$** (pierwiastek przesuwa się o jedno miejsce w prawo w układzie okresowym):

$${}^A_Z\text{X} \longrightarrow {}^{A}_{Z+1}\text{Y} + {}^{\ 0}_{-1}\text{e}$$

**Przykład:** rozpad węgla-14 w azot-14 (wykorzystywany w datowaniu archeologicznym):

$${}^{14}_{\ 6}\text{C} \longrightarrow {}^{14}_{\ 7}\text{N} + {}^{\ 0}_{-1}\text{e}$$

Sprawdź sumy: góra $14 = 14 + 0$, dół $6 = 7 + (-1)$. Rachunek jest idealnie zgodny!

```callout
kind: zapamietaj
title: Co zmienia emisja promieniowania gamma?
text: 'Promieniowanie **$\gamma$** towarzyszy często rozpadom $\alpha$ lub $\beta^-$, gdy nowo powstałe jądro znajduje się w stanie wzbudzonym i pozbywa się nadmiaru energii w postaci fotonu. Emisja kwantu $\gamma$ **nie zmienia ani liczby masowej $A$, ani liczby atomowej $Z$** – pierwiastek i izotop pozostają dokładnie takie same.'
```

## Naturalne promieniowanie tła i ochrona radiologiczna

Słowo „promieniowanie” bywa w mediach używane do straszenia, dlatego warto znać fakty. Promieniowanie jonizujące towarzyszy życiu na Ziemi od jej narodzin. Każdego dnia na każdego z nas działa **naturalne promieniowanie tła**, pochodzące z kilku źródeł:

- **kosmosu** (promieniowanie kosmiczne docierające przez atmosferę – jego natężenie rośnie w górach i na pokładzie samolotu),
- **skorupy ziemskiej i materiałów budowlanych** (naturalne ślady uranu, toru i potasu w skałach takich jak granit, a także naturalny gaz **radon** gromadzący się czasem w niewietrzonych piwnicach),
- **pożywienia i własnego ciała** (każdy banan, ziemniak czy ludzki szkielet zawiera śladowe ilości naturalnego promieniotwórczego potasu ${}^{40}\text{K}$ oraz węgla ${}^{14}\text{C}$).

Organizmy żywe przez miliardy lat ewolucji wykształciły skuteczne mechanizmy naprawy DNA przy typowych, małych dawkach tła. Niebezpieczne stają się dopiero **duże dawki** promieniowania jonizującego, które mogą wybić zbyt wiele elektronów z cząsteczek w komórkach i uszkodzić materiał genetyczny.

Dlatego w pracowniach naukowych, szpitalach (np. przy badaniach RTG i tomografii) oraz w przemyśle obowiązują **trzy złote zasady ochrony radiologicznej**:

```steps
title: Trzy zasady ochrony radiologicznej
steps:
  - icon: ⏱️
    title: Czas – jak najkrócej
    text: 'Pochłonięta dawka jest proporcjonalna do czasu przebywania przy źródle. Im krótsza ekspozycja, tym mniejsze ryzyko.'
  - icon: 📏
    title: Odległość – jak najdalej
    text: 'Natężenie promieniowania ze źródła punktowego maleje proporcjonalnie do kwadratu odległości: dwa razy większa odległość oznacza cztery razy słabsze promieniowanie!'
  - icon: 🛡️
    title: Osłona – dopasowana do promieniowania
    text: 'Między człowiekiem a źródłem umieszcza się barierę pochłaniającą dany rodzaj promieniowania – na przykład ołowiany fartuch podczas prześwietlenia zęba albo gruby beton wokół reaktora.'
done: Znam zasady ochrony radiologicznej!
```

```callout
kind: ciekawostka
title: Skala dawek w codziennym życiu
text: 'Dawkę promieniowania pochłoniętą przez organizm (uwzględniającą wrażliwość tkanek) mierzy się w siwertach ($\text{Sv}$) lub częściej w mikrosiwertach ($\mu\text{Sv}$, czyli milionowych częściach siwerta). Zjedzenie jednego banana daje około $0{,}1\ \mu\text{Sv}$, lot samolotem przez Atlantyk około $40\ \mu\text{Sv}$, pojedyncze zdjęcie RTG klatki piersiowej około $100\ \mu\text{Sv}$, a przeciętna **roczna dawka ze źródeł naturalnych w Polsce** wynosi około $2500\ \mu\text{Sv}$ ($2{,}5\ \text{mSv}$). Naturalnego tła nie trzeba się bać – ale nie należy lekceważyć niepotrzebnych dużych dawek.'
```

## Poćwicz zapisy jądrowe i rozpady

```flashcards
title: Jądro i promieniowanie – szybki trening
cards:
  - { front: 'Ile protonów i neutronów ma jądro ${}^{16}_{\ 8}\text{O}$?', back: 'Protony: $Z = 8$. Neutrony: $N = A - Z = 16 - 8 = 8$.' }
  - { front: 'Czym różnią się izotopy ${}^{12}_{\ 6}\text{C}$ i ${}^{14}_{\ 6}\text{C}$?', back: 'Oba mają po $6$ protonów (to wciąż węgiel), ale węgiel-12 ma $6$ neutronów, a węgiel-14 ma $8$ neutronów.' }
  - { front: 'Co zatrzyma promieniowanie $\alpha$, co $\beta^-$, a co $\gamma$?', back: '$\alpha$ – kartka papieru; $\beta^-$ – cienka blacha aluminiowa; $\gamma$ – gruba warstwa ołowiu lub betonu.' }
  - { front: 'Jak zmieniają się $A$ i $Z$ w rozpadzie $\beta^-$?', back: 'Liczba masowa $A$ nie zmienia się, a liczba atomowa $Z$ rośnie o $1$ (neutron zamienia się w proton i elektron).' }
```

```reveal
title: 'Zadanie 1: Uzupełnij równanie rozpadu alfa uranu-238'
prompt: 'Jądro uranu-238 ulega rozpadowi $\alpha$, przekształcając się w jądro toru ($\text{Th}$): ${}^{238}_{\ 92}\text{U} \longrightarrow {}^A_Z\text{Th} + {}^4_2\text{He}$. Wyznacz liczby $A$ i $Z$ powstałego jądra toru oraz określ, ile ma ono neutronów.'
hint: 'Zastosuj zasadę zachowania liczby nukleonów (górne indeksy) i ładunku (dolne indeksy), a potem policz $N = A - Z$.'
answer: '1. Z zasady zachowania liczby nukleonów: $238 = A + 4 \Rightarrow A = 234$. 2. Z zasady zachowania ładunku: $92 = Z + 2 \Rightarrow Z = 90$. Otrzymujemy pełne równanie: ${}^{238}_{\ 92}\text{U} \longrightarrow {}^{234}_{\ 90}\text{Th} + {}^4_2\text{He}$. 3. Liczba neutronów w jądrze toru-234 wynosi $N = 234 - 90 = 144$.'
```

```reveal
title: 'Zadanie 2: Uzupełnij równanie rozpadu beta minus jodu-131'
prompt: 'Promieniotwórczy izotop jodu-131 (${}^{131}_{\ 53}\text{I}$), stosowany w medycynie do leczenia schorzeń tarczycy, ulega rozpadowi $\beta^-$, zamieniając się w jądro ksenonu ($\text{Xe}$): ${}^{131}_{\ 53}\text{I} \longrightarrow {}^A_Z\text{Xe} + {}^{\ 0}_{-1}\text{e}$. Wyznacz liczby $A$ i $Z$ powstałego jądra ksenonu.'
hint: 'Pamiętaj o znaku minus przy dolnym indeksie elektronu: $53 = Z + (-1)$.'
answer: '1. Górne indeksy: $131 = A + 0 \Rightarrow A = 131$. 2. Dolne indeksy: $53 = Z - 1 \Rightarrow Z = 54$. Pełne równanie rozpadu ma postać: ${}^{131}_{\ 53}\text{I} \longrightarrow {}^{131}_{\ 54}\text{Xe} + {}^{\ 0}_{-1}\text{e}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jądro izotopu potasu zapisano symbolem ⁴⁰₁₉K. Ile protonów i ile neutronów znajduje się w tym jądrze?
    options:
      - text: 19 protonów i 21 neutronów
        correct: true
      - text: 40 protonów i 19 neutronów
        feedback: Liczba protonów to dolny indeks Z = 19, a górny indeks A = 40 to suma protonów i neutronów.
      - text: 21 protonów i 19 neutronów
        feedback: Liczbą protonów jest dolna liczba atomowa Z = 19; neutronów jest N = 40 − 19 = 21.
  - question: Co łączy wszystkie izotopy tego samego pierwiastka?
    options:
      - text: Identyczna liczba protonów w jądrze (ta sama liczba atomowa Z).
        correct: true
      - text: Identyczna liczba neutronów w jądrze.
        feedback: Izotopy różnią się właśnie liczbą neutronów (a przez to także liczbą masową A).
      - text: To, że wszystkie izotopy każdego pierwiastka są promieniotwórcze.
        feedback: Większość spotykanych na co dzień izotopów (np. węgiel-12, tlen-16, wodór-1) jest całkowicie stabilna.
  - question: Które z wymienionych rodzajów promieniowania jądrowego ma NAJWIĘKSZĄ przenikliwość i wymaga grubych osłon z ołowiu lub betonu?
    options:
      - text: promieniowanie gamma (γ)
        correct: true
      - text: promieniowanie alfa (α)
        feedback: Cząstki alfa są ciężkie i silnie jonizujące, ale zatrzymuje je zwykła kartka papieru.
      - text: promieniowanie beta minus (β⁻)
        feedback: Elektrony beta mają większą przenikliwość niż alfa, ale zatrzymuje je już kilkumilimetrowa płyta aluminiowa.
  - question: W wyniku rozpadu alfa z jądra polonu-210 (²¹⁰₈₄Po) powstaje stabilny izotop ołowiu (Pb). Jakie liczby A i Z ma to jądro ołowiu?
    options:
      - text: 'A = 206, Z = 82'
        correct: true
      - text: 'A = 210, Z = 85'
        feedback: 'To byłby wynik rozpadu $\beta^-$, natomiast w rozpadzie $\alpha$ ubywają $4$ nukleony i $2$ protony.'
      - text: 'A = 208, Z = 80'
        feedback: 'Cząstka alfa to ${}^4_2\text{He}$, więc od górnej liczby odejmujemy $4$, a od dolnej $2$.'
  - question: Które stwierdzenia dotyczące promieniowania i ochrony radiologicznej są prawdziwe?
    multiple: true
    options:
      - { text: 'Trzy podstawowe zasady ochrony radiologicznej to ograniczanie czasu, zwiększanie odległości oraz stosowanie odpowiedniej osłony.', correct: true }
      - { text: 'Naturalne promieniowanie tła pochodzi m.in. z kosmosu, skał i śladowych izotopów w pożywieniu.', correct: true }
      - { text: 'Cząstki alfa są słabo przenikliwe z zewnątrz, ale bardzo groźne, gdy ich źródło dostanie się do wnętrza organizmu.', correct: true }
      - { text: 'W rozpadzie gamma jądro zmienia się w inny pierwiastek chemiczny.' }
    explanation: Emisja fotonu gamma nie zmienia liczby protonów Z ani nukleonów A, więc pierwiastek pozostaje ten sam. Pozostałe trzy zdania są poprawne.
```

## Podsumowanie

- Jądro atomowe zajmuje mikroskopijną część objętości atomu, ale skupia ponad $99{,}9\%$ jego masy; budują je **nukleony**: dodatnie **protony** (liczba atomowa $Z$ określająca pierwiastek) oraz obojętne **neutrony** ($N = A - Z$).
- **Izotopy** to odmiany tego samego pierwiastka o jednakowej liczbie protonów $Z$, lecz różnej liczbie neutronów $N$ (np. ${}^1_1\text{H}$, ${}^2_1\text{H}$, ${}^3_1\text{H}$ albo ${}^{12}_{\ 6}\text{C}$ i ${}^{14}_{\ 6}\text{C}$).
- Promieniowanie jądrowe występuje głównie jako cząstki **$\alpha$** (jądra helu, silnie jonizujące, zatrzymuje papier), **$\beta^-$** (szybkie elektrony, zatrzymuje cienkie aluminium) oraz fotony **$\gamma$** (fale elektromagnetyczne, osłabia gruby ołów lub beton).
- W każdym równaniu rozpadu jądrowego zachowana jest łączna **liczba nukleonów ($A$)** oraz całkowity **ładunek elektryczny ($Z$)**; w rozpadzie $\alpha$ wartości maleją o $(4, 2)$, w rozpadzie $\beta^-$ wartość $A$ nie zmienia się, a $Z$ rośnie o $1$.
- Małe dawki **naturalnego promieniowania tła** towarzyszą nam na co dzień; przed dużymi dawkami chronią trzy zasady ochrony radiologicznej: **czas, odległość i osłona**.
