---
title: "Prawo powszechnego ciążenia: jabłko Newtona i Księżyc"
requirements: ["III.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, na czym polegało zjednoczenie fizyki ziemskiej i kosmicznej przez Izaaka Newtona,
  - zastosujesz prawo powszechnego ciążenia w obliczeniach i zadaniach proporcjonalnych,
  - wytłumaczysz geometryczny sens prawa odwrotnych kwadratów (dlaczego w mianowniku stoi $r^2$),
  - wyprowadzisz związek między stałą grawitacji $G$ a przyspieszeniem $g$ oraz wyjaśnisz doświadczenie Cavendisha.
keywords: [prawo powszechnego ciążenia, grawitacja, stała grawitacji G, prawo odwrotnych kwadratów, przyspieszenie grawitacyjne, masa, doświadczenie Cavendisha]
---

## Jabłko i Księżyc: zjednoczenie dwóch światów

Opowieść o jabłku, które spadło na głowę Izaaka Newtona w sadzie w 1666 roku, brzmi jak miła anegdota, ale zwykle pomija sedno sprawy. Ludzie widzieli spadające jabłka od dziesiątek tysięcy lat – nie trzeba było geniusza, żeby zauważyć, że owoce lecą w dół.

Prawdziwy przełom polegał na tym, że Newton **spojrzał jednocześnie na spadające jabłko i na Księżyc na niebie** i zadał pytanie, które wywróciło ówczesną naukę do góry nogami: *a co, jeśli to dokładnie ta sama siła?*

Przez całe starożytne i średniowieczne stulecia ludzie byli przekonani, że Wszechświat dzieli się na dwa zupełnie różne królestwa. Tu, na Ziemi, rzeczy ciężkie spadają, ogień unosi się w górę i wszystko się psuje. Tam, „w niebie”, ciała niebieskie krążą wiecznie po doskonałych torach według zupełnie innych, boskich reguł. Newton zburzył ten mur jednym pociągnięciem pióra: **grawitacja jest powszechna** (*universal*). Ta sama siła, która ściąga jabłko z gałęzi w sadzie, sięga na odległość $384\,000\text{ km}$ do Księżyca, zakrzywia jego tor wokół Ziemi, trzyma Ziemię przy Słońcu i spaja miliardy gwiazd w galaktyki!

## Na chłopski rozum: co przyciąga się nawzajem i dlaczego pojawia się r²?

Według Newtona **każde dwa ciała posiadające masę przyciągają się nawzajem** – bez wyjątku. Ziemia przyciąga Ciebie, ale zgodnie z III zasadą dynamiki Newtona **Ty przyciągasz Ziemię dokładnie tak samo dużą siłą** (tylko że Ziemia ma gigantyczną masę, więc nawet nie drgnie). Ba – Twój kubek z herbatą i leżący obok smartfon też się nawzajem przyciągają! Dlaczego więc nie zderzą się na biurku? Za chwilę to policzymy i zobaczysz, jak astronomicznie słaba jest ta siła między małymi przedmiotami.

Zanim zapiszemy wzór, sprawdźmy na chłopski rozum, od czego zależy siła przyciągania grawitacyjnego między dwoma ciałami:

1. **Od mas obu ciał ($M$ i $m$):** im więcej materii (masy) ma którekolwiek z ciał, tym silniejsze przyciąganie. Jeśli podwoisz masę jednego z ciał, siła wzrośnie $2\text{ razy}$. Jeśli podwoisz masy obu ciał naraz, siła wzrośnie $2 \cdot 2 = 4\text{ razy}$.
2. **Od odległości $r$ między ich środkami:** dla kulistych, jednorodnych ciał (takich jak planety czy gwiazdy) grawitacja na zewnątrz działa dokładnie tak, jakby cała masa była skupiona w ich środku. Dlatego $r$ mierzymy **od środka do środka**, a nie od powierzchni do powierzchni!

Ale tu pojawia się pytanie, na którym warto zatrzymać się dłużej: **dlaczego siła grawitacji nie maleje po prostu jak $\frac{1}{r}$, tylko aż jak $\frac{1}{r^2}$?**

### Głębokie „dlaczego?”: prawo odwrotnych kwadratów (*inverse-square law*)

Wyobraź sobie, że w środku pustego pokoju wisi mały pistolet natryskowy, który równomiernie rozpyla kropelki farby we wszystkich kierunkach przestrzeni (albo żarówka wysyłająca jednakowo światło we wszystkie strony).

W odległości $r$ od źródła cały ten strumień przechodzi przez powierzchnię wyobrażonej kuli o polu $S_1 = 4\pi r^2$. Wytnijmy z tej kuli malutkie kwadratowe „okienko” o boku $1\text{ cm}$ – wpada przez nie pewna liczba kropelek farby (albo linii pola grawitacyjnego).

A teraz cofnijmy ekran dwa razy dalej – na odległość $2r$. Linie rozchodzące się prostoliniowo ze źródła rozbiegają się zarówno wszerz (2 razy szerzej), jak i w górę i w dół (2 razy wyżej)! Ten sam strumień, który wcześniej mieścił się w jednym okienku $1\times 1$, teraz rozkłada się równomiernie na **czterech takich samych okienkach** ($2 \times 2 = 4$). Cała powierzchnia sfery wzrosła $2^2 = 4\text{ razy}$, więc na każde okienko przypada **$4\text{ razy}$ mniej** farby (lub $4\text{ razy}$ słabsze pole)! W odległości $3r$ ten sam strumień rozlewa się już na $3 \times 3 = 9$ okienek, więc słabnie **$9\text{ razy}$**!

```text
Rozchodzenie sie pola w trojwymiarowej przestrzeni (prawo odwrotnych kwadratow):

                         odleglosc r        odleglosc 2r
                                              +---+---+
                            +---+             | . | . |
  ( M ) --------------------| . |-------------|---+---|   4x wieksze pole (2 x 2),
  zrodlo                    +---+             | . | . |   wiec sila 4x slabsza!
                           pole = 1           +---+---+
                           sila = F           pole = 4
                                              sila = F/4
```

Właśnie dlatego w naszym trójwymiarowym Wszechświecie wszystkie oddziaływania rozchodzące się równomiernie z punktowego źródła – grawitacja, natężenie światła żarówki, siła elektrostatyczna Coulomba – słabną z **kwadratem odległości** ($\frac{1}{r^2}$). To czysta geometria przestrzeni 3D!

Zobacz, jak to prawo działa nad Ziemią: jabłko w pokoju i takie samo jabłko kilkaset kilometrów wyżej.

```scene
model: fizyka/dzialo-newtona
title: Jabłko przy Ziemi i na orbicie – odległość liczymy od środka
caption: 'Po lewej Ziemia i orbita w prawdziwej skali, po prawej kabina z jabłkiem o masie 0,1 kg. Scena liczy przyciąganie z prawa odwrotnych kwadratów, przyjmując przy powierzchni $9{,}8\ \text{N/kg}$ (w lekcji $9{,}81$) i promień Ziemi 6370 km. Stacja, kabina i jabłko są powiększone, a obieg – przyspieszony.'
height: 460
params: { tryb: iss }
controls:
  - id: miejsce
    label: Gdzie jest jabłko?
    type: choice
    options: [{ value: pokoj, label: przy powierzchni Ziemi }, { value: iss, label: na orbicie }]
  - { id: h, label: Wysokość orbity nad Ziemią, type: slider, min: 0, max: 2000, step: 50, value: 400, unit: km }
steps:
  - title: Jabłko Newtona
    text: 'Jabłko o masie 0,1 kg leży na wadze w pokoju. Ziemia ciągnie je w dół siłą **0,98 N** (fioletowa strzałka). Od środka Ziemi dzieli je $r = 6370\ \text{km}$ – cały promień planety.'
    state: { miejsce: pokoj, h: 400 }
  - title: 400 km wyżej
    text: 'To samo jabłko w kabinie stacji kosmicznej, 400 km nad Ziemią. Grawitacja wcale nie znikła: ciągnie jabłko siłą **0,87 N**, czyli ok. 89% tego co w pokoju. (Waga pokazuje 0 N, bo kabina spada razem z jabłkiem – wrócimy do tego w lekcji o nieważkości).'
    state: { miejsce: iss, h: 400 }
  - title: Dlaczego ubyło tak mało?
    text: 'Bo odległość liczymy **od środka** Ziemi: $r = 6370\ \text{km} + 400\ \text{km} = 6770\ \text{km}$. To tylko ok. 1,063 raza więcej niż przy powierzchni. Siła maleje z kwadratem: $1{,}063^2 \approx 1{,}13$, więc $9{,}8 : 1{,}13 \approx 8{,}7\ \text{N/kg}$. Orbita na rysunku jest cienkim paskiem tuż nad planetą – tak wygląda 400 km w prawdziwej skali.'
    state: { miejsce: iss, h: 400 }
  - title: 1000 km nad Ziemią
    text: 'Teraz $r = 7370\ \text{km}$, czyli ok. 1,16 promienia Ziemi. Kwadrat tej liczby to ok. 1,34, więc przyciąganie spada do $9{,}8 : 1{,}34 \approx 7{,}3\ \text{N/kg}$ – zostaje 75%. Fioletowa strzałka przy stacji jest wyraźnie krótsza niż przy powierzchni.'
    state: { miejsce: iss, h: 1000 }
  - title: 2000 km nad Ziemią
    text: 'Przy $r = 8370\ \text{km}$ (ok. 1,31 promienia Ziemi) to samo pole rozkłada się na sferze o powierzchni $1{,}31^2 \approx 1{,}73$ raza większej. Na każdy kilogram przypada już tylko ok. $5{,}7\ \text{N}$ (58%), a jabłko jest przyciągane siłą 0,57 N.'
    state: { miejsce: iss, h: 2000 }
  - title: A Księżyc?
    text: 'Suwak tak daleko nie sięga, ale rachunek jest ten sam. Księżyc krąży ok. 384 000 km od środka Ziemi, czyli ok. 60 promieni Ziemi. Przyciąganie jest tam $60^2 = 3600$ razy słabsze niż w sadzie: $9{,}8 : 3600 \approx 0{,}0027\ \text{N/kg}$. Newton sprawdził, że właśnie takie przyspieszenie zakrzywia tor Księżyca – jabłkiem i Księżycem rządzi ta sama siła.'
    state: { miejsce: iss, h: 2000 }
  - title: Twoja kolej
    text: 'Zanim przesuniesz suwak na 1500 km, policz: ile wynosi $r$, ile razy jest większe od promienia Ziemi i ile niutonów przypadnie na kilogram? Potem sprawdź wynik w scenie.'
    state: { miejsce: iss, h: 400 }
parts:
  - id: ziemia
    name: Ziemia
    text: 'Promień ok. 6370 km. Jednorodna kula przyciąga ciała na zewnątrz tak, jakby cała jej masa była skupiona w środku – dlatego $r$ mierzymy od środka.'
  - id: orbita
    name: Orbita
    text: 'Okrąg o promieniu $r = 6370\ \text{km} + h$. Ziemia i orbita są narysowane w tej samej skali.'
  - id: stacja
    name: Stacja kosmiczna
    text: 'Krąży wokół Ziemi bez pracujących silników. Niebieska strzałka to jej prędkość, fioletowa – siła grawitacji, która zakrzywia tor.'
  - id: g-powierzchnia
    name: Przyciąganie przy powierzchni
    text: '9,8 N na każdy kilogram masy. Strzałka zawsze celuje w środek Ziemi.'
  - id: g-orbita
    name: Przyciąganie na orbicie
    text: 'Długość strzałki jest proporcjonalna do przyciągania na wybranej wysokości. Maleje z kwadratem odległości od środka Ziemi, ale nigdzie nie spada do zera.'
  - id: kabina
    name: Kabina
    text: 'Pokój na Ziemi albo wnętrze stacji – wybierz miejsce pod rysunkiem.'
  - id: jablko
    name: Jabłko
    text: 'Masa 0,1 kg – wszędzie taka sama. Zmienia się tylko siła, z jaką przyciąga je Ziemia.'
  - id: sila-grawitacji
    name: Siła grawitacji
    text: 'Fioletowa strzałka: z taką siłą Ziemia przyciąga jabłko. Jabłko przyciąga Ziemię siłą o tej samej wartości.'
  - id: waga
    name: Waga
    text: 'Mierzy nacisk jabłka na szalkę, a nie samą grawitację. Na orbicie pokazuje 0 N, choć Ziemia nadal przyciąga jabłko.'
```

## Wzór Newtona i słowniczek liter z angielskiego

Zanim zapiszemy ścisłą postać prawa, rozszyfrujmy wszystkie litery, które za chwilę pojawią się we wzorach:

| wielkość fizyczna | nazwa angielska | symbol | źródło symbolu | jednostka SI |
|---|---|---|---|---|
| siła grawitacji | *gravitational force* | $F$ (lub $F_g$) | *Force* (siła) | $\text{N}$ (niuton) |
| stała grawitacji | *gravitational constant* | $G$ | *Gravitation* (uniwersalna stała) | $\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$ |
| masa ciała | *mass* | $M$, $m$ | *Mass* (masa) | $\text{kg}$ |
| odległość między środkami | *distance / radius* | $r$ | *Radius* (promień, odległość) | $\text{m}$ |
| promień planety | *planetary radius* | $R$ | *Radius* (duże $R$ dla planety) | $\text{m}$ |
| przyspieszenie grawitacyjne | *gravitational acceleration* | $g$ | *gravity* (lokalne przyspieszenie) | $\text{m/s}^2$ |

```callout
kind: definicja
title: Prawo powszechnego ciążenia Newtona (*Newton's law of universal gravitation*)
text: 'Każde dwa ciała punktowe (lub jednorodne kule) o masach $M$ i $m$, których środki znajdują się w odległości $r$, przyciągają się wzajemnie siłą $F$ skierowaną wzdłuż prostej łączącej ich środki. Wartość tej siły jest wprost proporcjonalna do iloczynu ich mas i odwrotnie proporcjonalna do kwadratu odległości między nimi.'
```

W zapisie matematycznym prawo powszechnego ciążenia ma postać:

$$
F = G \frac{M \cdot m}{r^2}
$$

gdzie **$G$ to stała grawitacji** (*gravitational constant*), identyczna w każdym zakątku znanego nam Wszechświata:

$$
G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}
$$

### Dlaczego stała G jest tak szokująco mała?

Zapiszmy tę liczbę w postaci zwykłego ułamka dziesiętnego, żeby naprawdę poczuć jej skalę:

$$
G \approx 0{,}000\,000\,000\,0667\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}
$$

Co oznacza ta liczba fizycznie? Jeśli ustawisz dwie jednokilogramowe kule tak, by ich środki dzielił dokładnie $1\text{ metr}$, przyciągną się siłą zaledwie $0{,}000\,000\,000\,0667\text{ N}$ – mniejszą niż ciężar drobinki kurzu! **Grawitacja jest w rzeczywistości najsłabszym ze wszystkich znanych oddziaływań podstawowych w przyrodzie.** Zwykły mały magnes z lodówki bez trudu pokonuje grawitacyjne przyciąganie całej gigantycznej planety Ziemi i utrzymuje spinacz w powietrzu!

Dlaczego więc grawitacja rządzi planetami, gwiazdami i galaktykami? Z dwóch powodów: ma **nieskończony zasięg** i **zawsze tylko przyciąga** (masa nie występuje w odmianach „dodatniej” i „ujemnej”, które by się znosiły jak ładunki elektryczne). Gdy zbierze się ogromna ilość materii – rzędu $10^{24}\text{ kg}$ dla planety czy $10^{30}\text{ kg}$ dla gwiazdy – niezliczone mikroskopijne przyciągania sumują się w kolosalną siłę!

```callout
kind: uwaga
title: 'Nie myl dużego $G$ z małym $g$!'
text: 'Duże **$G$** ($6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$) to **uniwersalna stała przyrody** – ma tę samą wartość na Ziemi, na Księżycu, na Marsie i w Galaktyce Andromedy. Małe **$g$** to **przyspieszenie grawitacyjne w konkretnym miejscu**: przy powierzchni Ziemi wynosi ok. $9{,}81\text{ m/s}^2$, na Księżycu tylko ok. $1{,}62\text{ m/s}^2$, a na powierzchni Jowisza aż ok. $24{,}8\text{ m/s}^2$.'
```

## Skąd się bierze g i dlaczego młotek i piórko w próżni spadają razem?

W szkole od dawna korzystasz ze wzoru na siłę ciężkości (siłę grawitacji przy powierzchni) $F_g = m \cdot g$. Skąd jednak bierze się to tajemnicze $g \approx 9{,}81\text{ m/s}^2$ i dlaczego ciężka kula stalowa nie spada w próżni szybciej niż lekkie piórko? Rozłóżmy to krok po kroku!

```derivation
title: 'Wyprowadzenie przyspieszenia grawitacyjnego g'
intro: 'Ciało o masie $m$ spada w próżni tuż przy powierzchni planety o masie $M$ i promieniu $R$ – w odległości $R$ od jej środka.'
task: 'g = \frac{G \cdot M}{R^2}'
idea: 'Łączymy dwa prawa. Prawo powszechnego ciążenia mówi, **jak mocno** planeta przyciąga ciało. II zasada Newtona mówi, **jakie przyspieszenie** nada mu ta siła: przyspieszenie to siła podzielona przez masę.'
steps:
  - eq: 'F_g = G \frac{M \cdot m}{R^2}'
    op: 'II zasada Newtona: $g = \frac{F_g}{m}$'
    why: 'W próżni nie ma oporu powietrza, więc grawitacja jest jedyną siłą – to ona nadaje ciału przyspieszenie swobodnego spadku $g$. Ze wzoru $F = m \cdot a$ dzielimy obie strony przez $m$.'
  - eq: 'g = \frac{F_g}{m}'
    op: 'Wstawiamy $F_g$ z prawa powszechnego ciążenia'
    why: 'Łączymy przyczynę (siłę $F_g$) ze skutkiem (przyspieszeniem $g$).'
  - eq: 'g = \frac{G \frac{M \cdot m}{R^2}}{m}'
    op: 'Skracamy masę ciała $m$ w liczniku i mianowniku'
    why: 'Kula do kręgli ma $1\,000$ razy większą masę niż piórko, więc Ziemia ciągnie ją $1\,000$ razy większą siłą. Ta sama masa daje jednak $1\,000$ razy większą **bezwładność** – kulę $1\,000$ razy trudniej rozpędzić. Oba efekty znoszą się dokładnie.'
final: 'g = \frac{G \cdot M}{R^2}'
result: 'Masa spadającego ciała $m$ całkowicie zniknęła ze wzoru – dlatego w próżni ciężki młotek i lekkie piórko spadają z dokładnie takim samym przyspieszeniem!'
```

Sprawdźmy nasz nowy wzór dla Ziemi! Masa Ziemi wynosi $M_Z \approx 5{,}97 \cdot 10^{24}\text{ kg}$, a jej średni promień $R_Z \approx 6{,}37 \cdot 10^6\text{ m}$ ($6\,370\text{ km}$):

```derivation
title: 'Sprawdzenie na liczbach – Przyspieszenie g przy powierzchni Ziemi'
intro: 'Dane: $G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$, masa Ziemi $M_Z \approx 5{,}97 \cdot 10^{24}\text{ kg}$, promień Ziemi $R_Z \approx 6{,}37 \cdot 10^6\text{ m}$. Szukane: przyspieszenie grawitacyjne $g_Z$ przy powierzchni Ziemi.'
task: 'g_Z = \frac{G \cdot M_Z}{R_Z^2}'
idea: 'Wstawiamy dane do wyprowadzonego wzoru i sprawdzamy, czy wyjdzie zmierzone doświadczalnie $9{,}81\text{ m/s}^2$. Liczby w notacji wykładniczej mnożymy osobno: części dziesiętne z częściami dziesiętnymi, potęgi dziesiątki z potęgami.'
steps:
  - eq: 'g_Z = \frac{6{,}67 \cdot 10^{-11} \cdot 5{,}97 \cdot 10^{24}}{(6{,}37 \cdot 10^6)^2}\ \frac{\text{m}}{\text{s}^2}'
    op: 'Licznik: $6{,}67 \cdot 5{,}97 \approx 39{,}82$ oraz $10^{-11} \cdot 10^{24} = 10^{13}$'
    why: 'Mnożenie można przestawiać, więc liczby mnożymy z liczbami, a potęgi z potęgami. Potęgi o tej samej podstawie mnożymy, dodając wykładniki: $-11 + 24 = 13$. Jednostki: $\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot \frac{\text{kg}}{\text{m}^2} = \frac{\text{N}}{\text{kg}} = \frac{\text{m}}{\text{s}^2}$.'
  - eq: 'g_Z \approx \frac{39{,}82 \cdot 10^{13}}{(6{,}37 \cdot 10^6)^2}\ \frac{\text{m}}{\text{s}^2} = \frac{3{,}982 \cdot 10^{14}}{(6{,}37 \cdot 10^6)^2}\ \frac{\text{m}}{\text{s}^2}'
    op: 'Mianownik: $6{,}37^2 \approx 40{,}58$ oraz $(10^6)^2 = 10^{12}$'
    why: 'Do kwadratu podnosimy cały nawias – i liczbę, i potęgę. Potęgę potęgi liczymy, mnożąc wykładniki: $6 \cdot 2 = 12$. Potem $40{,}58 \cdot 10^{12} = 4{,}058 \cdot 10^{13}$.'
  - eq: 'g_Z \approx \frac{3{,}982 \cdot 10^{14}}{4{,}058 \cdot 10^{13}}\ \frac{\text{m}}{\text{s}^2}'
    op: 'Dzielimy: $3{,}982 : 4{,}058 \approx 0{,}981$ oraz $10^{14} : 10^{13} = 10$'
    why: 'Potęgi o tej samej podstawie dzielimy, odejmując wykładniki: $14 - 13 = 1$.'
  - eq: 'g_Z \approx 0{,}981 \cdot 10\ \frac{\text{m}}{\text{s}^2}'
final: 'g_Z \approx 9{,}81\ \frac{\text{m}}{\text{s}^2}'
result: 'Rachunek z prawa powszechnego ciążenia odtwarza dokładnie zmierzoną doświadczalnie wartość $g_Z \approx 9{,}81\text{ m/s}^2$!'
```

Dokładnie znana nam z doświadczeń wartość $9{,}81\text{ m/s}^2$! A w 1971 roku podczas misji **Apollo 15** na pozbawionym atmosfery Księżycu astronauta David Scott upuścił jednocześnie geologiczny młotek i piórko sokoła – oba przedmioty uderzyły w księżycowy pył w dokładnie tej samej ułamkowej części sekundy.

Ten sam wzór daje inne $g$ na innych ciałach niebieskich – zobacz, co pokaże siłomierz z ciężarkiem o masie 1 kg.

```scene
model: fizyka/silomierz-planety
title: Jedno G, różne g – ciężarek 1 kg na czterech ciałach niebieskich
caption: 'Jednakowe ciężarki: jeden wisi na siłomierzu (zakres 30 N), drugi leży na szalce wagi z odważnikami. Scena używa zaokrąglonych wartości $g$: Ziemia $10\ \text{N/kg}$ (dokładniej $9{,}81$), Księżyc $1{,}6$, Mars $3{,}7$, Jowisz $25$ (na poziomie chmur – Jowisz nie ma twardej powierzchni). Długość fioletowej strzałki jest proporcjonalna do siły ciężkości.'
height: 460
params: { zakres: 30, dzialka: 1, co: 5, widok: waga, budowa: false, sily: true, sprezystosc: false, skalaSil: 2, zawies: true }
controls:
  - id: planeta
    label: Gdzie jesteśmy?
    type: choice
    options:
      - { value: ziemia, label: Ziemia }
      - { value: ksiezyc, label: Księżyc }
      - { value: mars, label: Mars }
      - { value: jowisz, label: Jowisz }
  - { id: masa, label: Masa ciężarka, type: slider, min: 0.1, max: 1, step: 0.1, value: 1, unit: kg }
steps:
  - title: Na Ziemi
    text: 'Ciężarek o masie **1 kg** rozciąga sprężynę siłą ok. 10 N. To właśnie $g_Z = \frac{G M_Z}{R_Z^2}$ policzone przed chwilą (scena zaokrągla $9{,}81$ do $10$): tyle niutonów przypada przy powierzchni Ziemi na każdy kilogram.'
    state: { planeta: ziemia, masa: 1 }
  - title: Na Jowiszu
    text: 'Stała $G$ jest ta sama, ale zmieniły się $M$ i $R$. Jowisz ma masę ok. 318 razy większą niż Ziemia – a siłomierz pokazuje tylko **25 N**, nie 3180 N. Dlaczego? Bo jego promień jest ok. 11,2 raza większy, więc ciężarek wisi 11,2 raza dalej od środka: $318 : 11{,}2^2 \approx 318 : 125 \approx 2{,}5$.'
    state: { planeta: jowisz, masa: 1 }
  - title: Na Marsie
    text: 'Mars ma ok. 0,107 masy Ziemi i ok. 0,53 jej promienia. Mała masa osłabia przyciąganie, mały promień je wzmacnia (powierzchnia jest bliżej środka): $0{,}107 : 0{,}53^2 \approx 0{,}107 : 0{,}28 \approx 0{,}38$. Siłomierz pokazuje **3,7 N**.'
    state: { planeta: mars, masa: 1 }
  - title: Na Księżycu
    text: 'Tu sprężyna prawie się nie rozciąga: **1,6 N**. Skąd dokładnie ta liczba – policzysz w Zadaniu 2 z masy i promienia Księżyca.'
    state: { planeta: ksiezyc, masa: 1 }
  - title: Co się nie zmieniło?
    text: 'Waga szalkowa wszędzie równoważy ciężarek tym samym odważnikiem 1 kg, bo planeta przyciąga obie szalki jednakowo. **Masa** ciężarka jest ta sama, stała $G$ też. Zmienia się tylko lokalne $g = \frac{GM}{R^2}$ – a razem z nim siła ciężkości $F_g = m \cdot g$.'
    state: { planeta: ksiezyc, masa: 1 }
    focus: waga
  - title: Twoja kolej
    text: 'Wybierz planetę i masę ciężarka. Zanim spojrzysz na siłomierz, policz w pamięci $F_g = m \cdot g$.'
    state: { planeta: mars, masa: 0.5 }
parts:
  - id: silomierz
    name: Siłomierz
    text: 'Mierzy siłę ciężkości w niutonach. Sprężyna rozciąga się tym bardziej, im większe jest lokalne $g$.'
  - id: ciezarek
    name: Ciężarek na siłomierzu
    text: 'Jego masę ustawiasz suwakiem. Nie zmienia się podczas podróży – zmienia się tylko siła, z jaką przyciąga go planeta.'
  - id: sila-ciezkosci
    name: Siła ciężkości
    text: 'Fioletowa strzałka: $F_g = m \cdot g$, gdzie $g = \frac{GM}{R^2}$ zależy od masy i promienia ciała niebieskiego.'
  - id: waga
    name: Waga szalkowa
    text: 'Porównuje masę ciężarka z masą odważników. Belka jest w poziomie, gdy masy są równe – niezależnie od $g$.'
  - id: ciezarek-na-wadze
    name: Ciężarek na wadze
    text: 'Taki sam jak ten na siłomierzu. Planeta przyciąga go tak samo jak odważniki po drugiej stronie.'
  - id: odwazniki
    name: Odważniki
    text: 'Walce o znanej masie. Ich łączna masa jest równa masie ciężarka.'
  - id: odczyt
    name: Planeta i wyniki
    text: 'Wartość $g$ w wybranym miejscu, siła ciężkości policzona ze wzoru $F_g = m \cdot g$ i masa odczytana z wagi szalkowej.'
```

```callout
kind: ciekawostka
title: 'Doświadczenie Cavendisha (1798): jak „zważono Ziemię” w ogrodowej szopie?'
text: 'Izaak Newton znał wzór $g_Z = \frac{GM_Z}{R_Z^2}$, ale miał problem: nie znał ani stałej $G$, ani masy Ziemi $M_Z$ – znał tylko ich iloczyn! Dopiero ponad sto lat później angielski fizyk **Henry Cavendish** rozwiązał zagadkę za pomocą niezwykle czułej **wagi skręceń** (*torsion balance*). Na cienkim drucie zawiesił lekką belkę z dwiema małymi ołowianymi kulkami, a obok ustawił dwie ciężkie ołowiane kule (po ok. $158\text{ kg}$ każda). Nawet mikroskopijne przyciąganie między ołowiem minimalnie skręciło drut – Cavendish odczytywał ten kąt przez lunetę z zewnątrz zamkniętego pokoju, żeby nawet ciepło jego ciała nie wywołało przeciągu! Z kąta skręcenia wyznaczył $G$, a z przekształconego wzoru $M_Z = \frac{g_Z R_Z^2}{G}$ jako pierwszy człowiek w historii „zważył” całą Ziemię.'
```

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1: Skalowanie siły grawitacji bez kalkulatora'
intro: 'Dane: dwa ciała przyciągają się siłą $F = 36\text{ N}$. Masę jednego z nich zwiększamy $2$ razy, a odległość między ich środkami – $3$ razy. Szukane: nowa siła $F''$.'
task: 'F = G \frac{M \cdot m}{r^2}'
idea: 'Nie potrzebujemy ani $G$, ani mas w kilogramach – wystarczy zobaczyć, gdzie we wzorze stoi każda wielkość. Masa jest w liczniku: ile razy większa masa, tyle razy większa siła. Odległość jest w mianowniku i to w kwadracie: $3$ razy dalej to $3 \cdot 3 = 9$ razy słabiej.'
steps:
  - eq: 'F'' = G \frac{(2M) \cdot m}{(3r)^2}'
    op: 'Podnosimy do kwadratu cały nawias: $(3r)^2 = 9 r^2$'
    why: 'Kwadrat to mnożenie przez samego siebie: $3r \cdot 3r = 9 r^2$ – do kwadratu idzie i $3$, i $r$.'
  - eq: 'F'' = G \frac{2 M m}{9 r^2}'
    op: 'Wyłączamy liczby przed ułamek'
    why: 'Ułamek $\frac{2 \cdot A}{9 \cdot B}$ to $\frac{2}{9} \cdot \frac{A}{B}$ – tak mnoży się ułamki, tylko czytamy to od końca.'
  - eq: 'F'' = \frac{2}{9} \cdot G \frac{M m}{r^2} = \frac{2}{9} \cdot F'
    op: 'Podstawiamy $F = 36\text{ N}$'
    why: 'W wyrażeniu rozpoznajemy pierwotną siłę $F$ – nie musimy znać mas, bo znamy gotowy wynik dla starych danych.'
  - eq: 'F'' = \frac{2}{9} \cdot 36\text{ N}'
    op: 'Skracamy: $36 : 9 = 4$, potem $2 \cdot 4 = 8$'
final: 'F'' = 8\text{ N}'
result: 'Siła przyciągania zmalała z $36\text{ N}$ do **$8\text{ N}$** – kwadrat odległości w mianowniku okazał się silniejszy niż podwojenie jednej z mas.'
```

```derivation
title: 'Przykład 2: Dlaczego ludzie nie przyklejają się do siebie grawitacyjnie?'
intro: 'Dane: dwie osoby o masie $m_1 = m_2 = 60\text{ kg}$ w odległości $r = 1\text{ m}$ (w uproszczeniu traktujemy je jak masy punktowe), $G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$. Szukane: siła wzajemnego przyciągania $F$.'
task: 'F = G \frac{m_1 \cdot m_2}{r^2}'
idea: 'Prawo powszechnego ciążenia działa między **każdymi** dwiema masami, nie tylko między planetami. Stała $G$ jest jednak ogromnie mała, więc dla mas codziennych przedmiotów siła wychodzi znikoma.'
steps:
  - eq: 'F = 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot \frac{60\text{ kg} \cdot 60\text{ kg}}{(1\text{ m})^2}'
    op: 'Iloczyn mas: $60 \cdot 60 = 3\,600$; jednostki się skracają'
    why: '$\text{kg} \cdot \text{kg} = \text{kg}^2$ skraca się z $\text{kg}^2$ w jednostce $G$, a $\text{m}^2$ z mianownika – z $\text{m}^2$ w liczniku. Zostają niutony. Mianownik to $1\text{ m}^2$, więc liczby nie zmienia.'
  - eq: 'F = 6{,}67 \cdot 10^{-11} \cdot 3\,600\text{ N}'
    op: 'Zapisujemy $3\,600 = 3{,}6 \cdot 10^3$'
    why: 'W notacji wykładniczej łatwiej mnożyć: liczby osobno, potęgi dziesiątki osobno.'
  - eq: 'F = 6{,}67 \cdot 3{,}6 \cdot 10^{-11} \cdot 10^3\text{ N}'
    op: 'Mnożymy: $6{,}67 \cdot 3{,}6 \approx 24{,}0$ oraz $10^{-11} \cdot 10^3 = 10^{-8}$'
    why: 'Potęgi o tej samej podstawie mnożymy, dodając wykładniki: $-11 + 3 = -8$.'
  - eq: 'F \approx 24 \cdot 10^{-8}\text{ N}'
    op: 'Poprawiamy zapis: $24 = 2{,}4 \cdot 10^1$, a $10^1 \cdot 10^{-8} = 10^{-7}$'
final: 'F \approx 2{,}4 \cdot 10^{-7}\text{ N}'
result: 'Siła wynosi zaledwie **$2{,}4 \cdot 10^{-7}\text{ N}$** ($0{,}24$ milionowej części niutona) – mniej więcej ciężar jednego drobnego ziarenka piasku! Nic dziwnego, że na co dzień nie czujemy wzajemnego przyciągania ludzi ani mebli.'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Grawitacja wysoko nad Ziemią'
prompt: 'Ile wynosi przyspieszenie grawitacyjne $g_h$ na wysokości $h = R_Z$ nad powierzchnią Ziemi (czyli ok. $6\,370\text{ km}$ nad ziemią)? Przyjmij przy powierzchni $g_Z = 9{,}81\text{ m/s}^2$.'
hint: 'Uwaga na pułapkę! Odległość $r$ zawsze mierzymy od **środka** planety. Jeśli wysokość nad powierzchnią to $h = R_Z$, to odległość od środka Ziemi wynosi $r = R_Z + h$, czyli $2R_Z$.'
idea: 'Przyspieszenie grawitacyjne $g = \frac{G M_Z}{r^2}$ zależy od odległości od **środka** Ziemi – i to w kwadracie. Zamiast podstawiać ogromne liczby, porównujemy z powierzchnią: wystarczy sprawdzić, ile razy dalej od środka jesteśmy.'
steps:
  - eq: 'g_h = \frac{G M_Z}{r^2}'
    op: 'Odległość od środka Ziemi: $r = R_Z + h = R_Z + R_Z = 2 R_Z$'
    why: 'Odległość mierzymy od **środka** Ziemi, a nie od powierzchni. Stojąc na ziemi, jesteśmy już $R_Z$ od środka – wysokość $h$ dochodzi do tego.'
  - eq: 'g_h = \frac{G M_Z}{(2 R_Z)^2}'
    op: 'Podnosimy do kwadratu cały nawias: $(2 R_Z)^2 = 4 R_Z^2$'
    why: 'Kwadrat to mnożenie przez samego siebie: $2R_Z \cdot 2R_Z = 4 R_Z^2$ – do kwadratu idzie też liczba $2$. Dwa razy dalej – cztery razy słabiej.'
  - eq: 'g_h = \frac{G M_Z}{4 R_Z^2} = \frac{1}{4} \cdot \frac{G M_Z}{R_Z^2}'
    op: 'Rozpoznajemy $\frac{G M_Z}{R_Z^2} = g_Z$ – przyspieszenie przy powierzchni'
    why: 'To ten sam wzór co dla powierzchni Ziemi ($r = R_Z$). Zamiast liczyć z $G$ i $M_Z$, korzystamy ze znanego $g_Z = 9{,}81\text{ m/s}^2$.'
  - eq: 'g_h = \frac{g_Z}{4} = \frac{9{,}81\text{ m/s}^2}{4}'
    op: 'Dzielimy: $9{,}81 : 4 \approx 2{,}45$'
final: 'g_h \approx 2{,}45\text{ m/s}^2'
result: 'Na wysokości $h = R_Z$ nad powierzchnią Ziemi przyspieszenie grawitacyjne maleje $4\text{ razy}$ i wynosi około **$2{,}45\text{ m/s}^2$**.'
```

```reveal
title: 'Zadanie 2: Przyspieszenie i ciężar na Księżycu'
prompt: 'Masa Księżyca wynosi $M_K \approx 7{,}35 \cdot 10^{22}\text{ kg}$, a jego promień $R_K \approx 1{,}74 \cdot 10^6\text{ m}$. Oblicz przyspieszenie grawitacyjne $g_K$ na powierzchni Księżyca, a następnie porównaj ciężar astronauty o masie $80\text{ kg}$ na Ziemi ($g_Z = 9{,}81\text{ m/s}^2$) i na Księżycu.'
hint: 'Użyj wzoru $g_K = \frac{GM_K}{R_K^2}$, pilnując potęg dziesiątki przy podnoszeniu $R_K$ do kwadratu: $(1{,}74 \cdot 10^6)^2 = 1{,}74^2 \cdot 10^{12}$.'
idea: 'Przyspieszenie przy powierzchni Księżyca liczymy z tego samego wzoru co dla Ziemi: $g = \frac{G M}{R^2}$. Ciężar to siła, z jaką ciało niebieskie przyciąga astronautę: $Q = m g$. Masa astronauty wszędzie jest ta sama – zmienia się tylko $g$.'
parts:
  - label: 'a) przyspieszenie $g_K$'
    task: 'g_K = \frac{G M_K}{R_K^2}'
    steps:
      - eq: 'g_K = \frac{6{,}67 \cdot 10^{-11} \cdot 7{,}35 \cdot 10^{22}}{(1{,}74 \cdot 10^6)^2}\ \frac{\text{m}}{\text{s}^2}'
        op: 'Licznik: $6{,}67 \cdot 7{,}35 \approx 49{,}02$ oraz $10^{-11} \cdot 10^{22} = 10^{11}$'
        why: 'Liczby mnożymy z liczbami, potęgi z potęgami. Potęgi o tej samej podstawie mnożymy, dodając wykładniki: $-11 + 22 = 11$. Wszystkie dane są w jednostkach SI, więc wynik wyjdzie w $\text{m/s}^2$.'
      - eq: 'g_K \approx \frac{49{,}02 \cdot 10^{11}}{(1{,}74 \cdot 10^6)^2}\ \frac{\text{m}}{\text{s}^2}'
        op: 'Mianownik: $1{,}74^2 \approx 3{,}028$ oraz $(10^6)^2 = 10^{12}$'
        why: 'Do kwadratu podnosimy i liczbę, i potęgę; potęgę potęgi liczymy, mnożąc wykładniki: $6 \cdot 2 = 12$.'
      - eq: 'g_K \approx \frac{49{,}02 \cdot 10^{11}}{3{,}028 \cdot 10^{12}}\ \frac{\text{m}}{\text{s}^2}'
        op: 'Dzielimy: $49{,}02 : 3{,}028 \approx 16{,}2$ oraz $10^{11} : 10^{12} = 10^{-1}$'
        why: 'Potęgi dzielimy, odejmując wykładniki: $11 - 12 = -1$, czyli wynik to $16{,}2 \cdot 0{,}1$ – około sześć razy mniej niż na Ziemi.'
    final: 'g_K \approx 1{,}62\text{ m/s}^2'
  - label: 'b) ciężar astronauty na Ziemi'
    task: 'Q_Z = m \cdot g_Z'
    steps:
      - eq: 'Q_Z = 80\text{ kg} \cdot 9{,}81\text{ m/s}^2'
        op: 'Mnożymy; $\text{kg} \cdot \text{m/s}^2 = \text{N}$'
        why: 'Ciężar to siła przyciągania przez planetę, więc liczymy go w niutonach, a nie w kilogramach.'
    final: 'Q_Z \approx 785\text{ N}'
  - label: 'c) ciężar astronauty na Księżycu'
    task: 'Q_K = m \cdot g_K'
    steps:
      - eq: 'Q_K = 80\text{ kg} \cdot 1{,}62\text{ m/s}^2'
        op: 'Mnożymy'
        why: 'Masa – ilość materii i miara bezwładności – się nie zmienia: wciąż $80\text{ kg}$. Mniejsze jest tylko przyspieszenie, z jakim przyciąga Księżyc, więc i ciężar jest około $6$ razy mniejszy.'
    final: 'Q_K \approx 130\text{ N}'
result: 'Przyspieszenie na Księżycu wynosi **$1{,}62\text{ m/s}^2$** (około $6$ razy mniej niż na Ziemi). Masa astronauty pozostaje równa $80\text{ kg}$, ale jego ciężar spada z około **$785\text{ N}$** na Ziemi do zaledwie **$130\text{ N}$** na Księżycu.'
```

## Połącz i utrwal pojęcia

```match
title: 'Jak zmieni się siła grawitacji $F$ między dwoma ciałami?'
pairs:
  - { left: 'Odległość $r$ rośnie $2\text{ razy}$ (masy bez zmian)', right: 'Siła maleje $4\text{ razy}$ ($\frac{1}{4}F$)' }
  - { left: 'Odległość $r$ maleje $3\text{ razy}$ (masy bez zmian)', right: 'Siła rośnie $9\text{ razy}$ ($9F$)' }
  - { left: 'Obie masy rosną $2\text{ razy}$ ($r$ bez zmian)', right: 'Siła rośnie $4\text{ razy}$ ($4F$)' }
  - { left: 'Jedna masa rośnie $4\text{ razy}$, a odległość $r$ rośnie $2\text{ razy}$', right: 'Siła pozostaje bez zmian ($F$)' }
  - { left: 'Obie masy rosną $2\text{ razy}$, a odległość $r$ maleje $2\text{ razy}$', right: 'Siła rośnie $16\text{ razy}$ ($16F$)' }
```

```flashcards
title: Słowniczek polsko-angielski – grawitacja
cards:
  - { front: 'Prawo powszechnego ciążenia', back: '*Newton''s law of universal gravitation*: $F = G\frac{Mm}{r^2}$' }
  - { front: 'Stała grawitacji ($G$)', back: '*Gravitational constant* – uniwersalna stała $G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$' }
  - { front: 'Prawo odwrotnych kwadratów', back: '*Inverse-square law* – natężenie pola maleje z kwadratem odległości ($\frac{1}{r^2}$), bo powierzchnia sfery rośnie jak $4\pi r^2$' }
  - { front: 'Przyspieszenie grawitacyjne ($g$)', back: '*Gravitational acceleration* – na powierzchni planety $g = \frac{GM}{R^2}$; nie zależy od masy spadającego ciała' }
  - { front: 'Waga skręceń Cavendisha', back: '*Torsion balance* – przyrząd, którym Henry Cavendish w 1798 r. wyznaczył $G$ i „zważył” Ziemię' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ziemia przyciąga jabłko o masie $0{,}2\text{ kg}$ siłą około $2\text{ N}$. Z jaką siłą jabłko przyciąga Ziemię?'
    options:
      - text: 'Dokładnie $2\text{ N}$ – siły grawitacji tworzą parę akcji i reakcji o równych wartościach i przeciwnych zwrotach.'
        correct: true
      - text: 'Praktycznie $0\text{ N}$, bo masa jabłka jest nieporównywalnie mniejsza od masy Ziemi.'
        feedback: 'We wzorze $F = G\frac{Mm}{r^2}$ występuje iloczyn obu mas – dla jabłka i dla Ziemi wartość siły jest identyczna! Ziemia prawie nie przyspiesza nie dlatego, że siła jest mała, lecz dlatego, że jej masa $M_Z$ jest gigantyczna.'
      - text: 'Siłą mniejszą dokładnie tyle razy, ile razy masa jabłka jest mniejsza od masy Ziemi.'
        feedback: 'To przyspieszenie Ziemi (a nie siła!) jest tyle razy mniejsze od przyspieszenia jabłka.'
  - question: 'Dwie planety oddalone o $r$ przyciągają się siłą $F$. Jeśli odległość między ich środkami wzrośnie $4\text{ razy}$, to siła przyciągania:'
    options:
      - text: 'zmaleje $16\text{ razy}$.'
        correct: true
      - text: 'zmaleje $4\text{ razy}$.'
        feedback: 'Pamiętaj o kwadracie odległości w mianowniku ($r^2$): $4^2 = 16$.'
      - text: 'zmaleje $8\text{ razy}$.'
        feedback: 'Podnosimy liczbę $4$ do drugiej potęgi ($4 \cdot 4 = 16$), a nie mnożymy przez $2$.'
      - text: 'wzrośnie $16\text{ razy}$.'
        feedback: 'Im dalej od siebie są ciała, tym słabiej się przyciągają.'
  - question: 'Na jakiej wysokości nad powierzchnią Ziemi (wyrażonej w promieniach Ziemi $R_Z$) siła grawitacji działająca na satelitę jest $9\text{ razy}$ mniejsza niż przy powierzchni?'
    options:
      - text: '$h = 2 R_Z$'
        correct: true
      - text: '$h = 3 R_Z$'
        feedback: 'Dla $h = 3 R_Z$ odległość od środka wynosi aż $4 R_Z$, więc siła spada $16\text{ razy}$. Aby zmalała $9\text{ razy}$, odległość od środka musi wynieść $3 R_Z$, czyli $h = 2 R_Z$.'
      - text: '$h = 9 R_Z$'
        feedback: 'Pamiętaj o kwadracie odległości oraz o tym, że odległość liczymy od środka Ziemi ($r = R_Z + h$).'
    explanation: |
      Aby siła zmalała $9$ razy ($3^2 = 9$), odległość od środka Ziemi musi wzrosnąć $3\text{ razy}$:

      $$
      r = 3 R_Z
      $$

      Ponieważ odległość od środka to suma promienia planety i wysokości ($r = R_Z + h$), wysokość nad powierzchnią wynosi:

      $$
      h = 3 R_Z - R_Z = 2 R_Z
      $$
  - question: 'Dlaczego w próżni ciężki kamień i lekkie piórko upuszczone z tej samej wysokości spadają dokładnie równocześnie?'
    options:
      - text: 'Bo na cięższy kamień działa proporcjonalnie większa siła grawitacji, ale ma on też proporcjonalnie większą bezwładność – masa $m$ skraca się przy obliczaniu przyspieszenia ($g = \frac{F_g}{m} = \frac{GM}{R^2}$).'
        correct: true
      - text: 'Bo w próżni na wszystkie przedmioty działa dokładnie taka sama siła grawitacji niezależnie od ich masy.'
        feedback: 'Siła grawitacji jest znacznie większa dla ciężkiego kamienia ($F_g = mg$). Jednakowe jest przyspieszenie, a nie siła!'
      - text: 'Bo w próżni nie ma grawitacji.'
        feedback: 'Grawitacja działa w próżni doskonale – w końcu próżnia dzieli Słońce od Ziemi i Ziemię od Księżyca.'
```

## Podsumowanie

- **Prawo powszechnego ciążenia Newtona** zjednoczyło fizykę ziemską i kosmiczną: każde dwa ciała o masach $M$ i $m$ przyciągają się wzajemnie siłą $F = G\frac{Mm}{r^2}$ skierowaną wzdłuż prostej łączącej ich środki.
- **Prawo odwrotnych kwadratów** ($\frac{1}{r^2}$) wynika z geometrii przestrzeni 3D: w dwukrotnie większej odległości pole rozkłada się na $4\text{ razy}$ większej powierzchni sfery ($4\pi r^2$), więc słabnie $4\text{ razy}$.
- **Stała grawitacji** $G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$ jest uniwersalna w całym Wszechświecie i bardzo mała – grawitacja staje się potężna dopiero w skali planet i gwiazd.
- **Przyspieszenie grawitacyjne** na powierzchni planety wynosi $g = \frac{GM}{R^2}$ – nie zależy od masy spadającego ciała, dlatego w próżni wszystkie ciała spadają z tym samym przyspieszeniem.
- **Henry Cavendish** (1798) za pomocą wagi skręceń zmierzył przyciąganie ołowianych kul w laboratorium, wyznaczył wartość $G$ i pozwolił po raz pierwszy obliczyć masę Ziemi.
