---
title: "Wartość energetyczna, lodówka i pompa ciepła"
requirements: ["III.5", "III.7"]
minutes: 45
status: szkic
goals:
  - 'przeliczysz wartość energetyczną żywności i paliw między dżulami, kaloriami i kilokaloriami,'
  - 'porównasz paliwa pod względem wartości opałowej, sprawności i realnego kosztu energii,'
  - 'wyjaśnisz zasadę działania lodówki, klimatyzatora i pompy ciepła w czterech etapach obiegu czynnika,'
  - 'uzasadnisz, dlaczego otwarta lodówka ogrzewa pokój oraz dlaczego pompa ciepła daje 3–4 kWh ciepła z 1 kWh prądu.'
keywords: [wartość energetyczna, kilokaloria, wartość opałowa, lodówka, czynnik chłodniczy, parownik, sprężarka, skraplacz, pompa ciepła, COP]
---

## Dwie zagadki z domowej kuchni

Rozejrzyj się po zwykłej kuchni – kryją się w niej dwie świetne łamigłówki z fizyki energii:

1. Biorąc do ręki czekoladowy baton, widzisz na etykiecie napis: `2090 kJ / 500 kcal`. W codziennych rozmowach mówimy „ten baton ma 500 kalorii” – a tymczasem z punktu widzenia fizyki ma ich aż **pół miliona**! Skąd ta rozbieżność i ile minut jazdy na rowerze zużywa energię takiego batona?
2. W upalny lipcowy dzień ktoś wpada na pomysł, żeby otworzyć szeroko drzwi lodówki i w ten sposób schłodzić zamkniętą kuchnię. Po godzinie okazuje się, że w pomieszczeniu zrobiło się… **jeszcze cieplej**! Dlaczego?

Rozbroimy obie zagadki, zaczynając od energii ukrytej w jedzeniu i paliwach, a kończąc na niezwykłym obiegu w lodówce i pompie ciepła.

## Wartość energetyczna żywności i paliw

Zarówno nasz organizm, jak i silnik samochodu albo kocioł w domu korzystają z **energii chemicznej** uwalnianej podczas reakcji utleniania (spalania). Jej miarą jest **wartość energetyczna** (w przypadku paliw nazywana często **wartością opałową**).

W układzie SI energię mierzymy w dżulach ($\text{J}$), kilodżulach ($\text{kJ}$) i megadżulach ($\text{MJ}$). W dietetyce tradycyjnie przetrwała jednak stara jednostka ciepła – **kaloria** ($\text{cal}$), zdefiniowana dawniej jako ilość ciepła potrzebna do ogrzania $1\ \text{g}$ wody o $1\ ^\circ\text{C}$.

```callout
kind: definicja
title: Przeliczanie kalorii, kilokalorii i dżuli
text: |
  Związek między kaloriami a dżulami wynosi:

  $$
  1\ \text{cal} \approx 4{,}19\ \text{J}
  $$

  Dla kilokalorii ($1\ \text{kcal} = 1000\ \text{cal}$):

  $$
  1\ \text{kcal} \approx 4{,}19\ \text{kJ}
  $$

  W szybkich rachunkach pamięciowych można mnożyć kilokalorie przez $4{,}2$, aby uzyskać kilodżule.
```

```callout
kind: uwaga
title: Pułapka potocznych „kalorii” na etykietach!
text: 'Kiedy ktoś mówi, że dziennie potrzebuje „2000 kalorii”, ma w rzeczywistości na myśli **2000 kilokalorii** ($2000\ \text{kcal} \approx 8380\ \text{kJ}$, czyli ok. $8{,}4\ \text{MJ}$)! Prawdziwe $2000\ \text{cal}$ to zaledwie $8{,}4\ \text{kJ}$ – energia małego kawałka jabłka. Na opakowaniach zawsze sprawdzaj przedrostek **kcal** i wartość w **kJ**.'
```

### Jak czytać etykietę produktu?

```derivation
title: 'Przykład – ile minut ruchu zużywa energię czekoladowego batona?'
intro: 'Dane: baton o masie $50\ \text{g}$ ma wartość energetyczną $E = 1050\ \text{kJ}$ (ok. $250\ \text{kcal}$). Wydatek energii (z uwzględnieniem sprawności mięśni): spokojny marsz ok. $15\ \text{kJ/min}$, energiczna jazda rowerem ok. $30\ \text{kJ/min}$, szybki bieg ok. $45\ \text{kJ/min}$. Szukane: przybliżony czas „spalania” energii batona przy każdej aktywności.'
idea: 'Wydatek energii mówi, ile kilodżuli organizm zużywa w każdej minucie. Pytamy, ile takich minut potrzeba, żeby zużyć całe $1050\ \text{kJ}$ – energię batona dzielimy przez wydatek na minutę.'
parts:
  - label: 'a) spokojny marsz (ok. $15\ \text{kJ/min}$)'
    steps:
      - eq: 't_1 = \frac{1050\ \text{kJ}}{15\ \text{kJ/min}}'
        op: 'Dzielimy; kilodżule się skracają'
        why: 'Co minutę ubywa $15\ \text{kJ}$, więc liczymy, ile razy $15$ mieści się w $1050$. Dzielenie przez $\frac{\text{kJ}}{\text{min}}$ to mnożenie przez $\frac{\text{min}}{\text{kJ}}$ – kilodżule znikają, zostają minuty.'
    final: 't_1 = 70\ \text{min}'
  - label: 'b) energiczna jazda rowerem (ok. $30\ \text{kJ/min}$)'
    steps:
      - eq: 't_2 = \frac{1050\ \text{kJ}}{30\ \text{kJ/min}}'
        op: 'Dzielimy'
        why: 'Wydatek jest dwa razy większy niż przy marszu, więc energia batona wystarcza na dwa razy krótszy czas.'
    final: 't_2 = 35\ \text{min}'
  - label: 'c) szybki bieg (ok. $45\ \text{kJ/min}$)'
    steps:
      - eq: 't_3 = \frac{1050\ \text{kJ}}{45\ \text{kJ/min}}'
        op: 'Dzielimy i zaokrąglamy do pełnych minut'
        why: '$1050 : 45 = 23{,}3\ldots$ – dzielenie nie wychodzi równo. Wydatki podano „około”, więc dokładność do minuty w zupełności wystarcza.'
    final: 't_3 \approx 23\ \text{min}'
result: 'Energia jednego batona ($1050\ \text{kJ}$) odpowiada ok. $70\ \text{min}$ marszu, $35\ \text{min}$ energicznej jazdy na rowerze albo $23\ \text{min}$ szybkiego biegu.'
```

Zauważ, że nawet leżąc zupełnie bez ruchu, ludzki organizm zużywa około $70\text{–}90\ \text{W}$ (podstawowa przemiana materii na pracę mózgu, serca i utrzymanie $36{,}6\ ^\circ\text{C}$) – czyli świeci ciepłem mniej więcej jak dawna stuwatowa żarówka!

### Wartość opałowa i opłacalność paliw

W technice i ogrzewaniu domów porównujemy paliwa za pomocą **wartości opałowej** – liczby megadżuli energii uwalnianej ze spalenia $1\ \text{kg}$ (lub $1\ \text{m}^3$) paliwa:

| Paliwo | Orientacyjna wartość opałowa | Co warto wiedzieć? |
| --- | --- | --- |
| **Benzyna / olej napędowy** | $43\text{–}44\ \text{MJ/kg}$ | Bardzo duża gęstość energii – wygodne w transporcie |
| **Gaz ziemny** | ok. $48\ \text{MJ/kg}$ (ok. $36\ \text{MJ/m}^3$) | Wysoka sprawność kotłów kondensacyjnych (powyżej $90\%$) |
| **Węgiel kamienny** | $24\text{–}28\ \text{MJ/kg}$ | Duża emisja $\text{CO}_2$ i pyłów w starszych piecach |
| **Pellet drzewny (suchy)** | $17\text{–}19\ \text{MJ/kg}$ | Mała wilgotność, zautomatyzowane podawanie, wysoka sprawność |
| **Suche drewno opałowe** | $14\text{–}16\ \text{MJ/kg}$ | Świeże, mokre drewno ma niemal o połowę mniejszą wartość opałową! |

Dlaczego mokre drewno grzeje tak słabo? Bo zanim woda uwięziona w polanach zamieni się w parę i wyleci kominem, pochłania ogromne **ciepło parowania** ($2260\ \text{kJ/kg}$)! A przy porównywaniu kosztów ogrzewania nigdy nie patrzymy wyłącznie na cenę za tonę paliwa – liczy się **koszt jednego użytecznego megadżula** (czyli uwzględniamy zarówno wartość opałową, jak i sprawność pieca).

## Jak działa lodówka? Sztuczka z parowaniem i ciśnieniem

Wiemy już, że ciepło samo z siebie płynie **wyłącznie z ciała cieplejszego do chłodniejszego**. W kuchni panuje $+22\ ^\circ\text{C}$, a w środku lodówki $+4\ ^\circ\text{C}$. Jakim cudem lodówka zmusza ciepło, by płynęło „pod prąd” – z zimnego wnętrza na zewnątrz, do ciepłej kuchni?

Sekret opiera się na dwóch genialnie wykorzystanych faktach z fizyki:
1. **Parowanie pochłania wielkie ilości ciepła**, a **skraplanie tyle samo ciepła oddaje**.
2. **Temperatura wrzenia zależy od ciśnienia**: specjalny **czynnik chłodniczy** krążący w szczelnych rurkach lodówki przy **niskim ciśnieniu** wrze już w temperaturze np. $-20\ ^\circ\text{C}$ (jest więc znacznie zimniejszy od jedzenia w lodówce!), a po silnym **sprężeniu** jego temperatura rośnie do $+50\ ^\circ\text{C}$ (jest więc znacznie cieplejszy od powietrza w kuchni!).

Dzięki temu w obu miejscach ciepło płynie całkowicie **naturalnie z cieplejszego do chłodniejszego**! Tyle że potrzebna jest **sprężarka zasilana prądem**, aby podnosić ciśnienie czynnika.

```scene
model: fizyka/obieg-lodowki
title: Obieg czynnika w lodówce
caption: 'Pełne kropki – ciekły czynnik, puste kółka – gaz; niebieskie są zimne, pomarańczowe gorące. Grubość strzałek odpowiada ilości energii. Liczby energii są przykładowe: sprężarka o mocy $100\ \text{W}$ pracuje przez godzinę i przenosi dwa razy więcej ciepła, niż zużywa prądu.'
height: 470
start: steps
params: { tryb: lodowka, odtwarzaj: false }
controls:
  - id: tryb
    label: Lodówka
    type: choice
    value: lodowka
    options:
      - { value: lodowka, label: drzwi zamknięte }
      - { value: otwarta, label: drzwi otwarte }
  - { id: odtwarzaj, label: Obieg bez przerwy, type: toggle, value: false }
steps:
  - title: Zamknięta pętla
    text: 'Czynnik chłodniczy krąży w szczelnych rurkach. Lewa strona to wnętrze lodówki ($+4\ ^\circ\text{C}$), prawa – kuchnia ($+22\ ^\circ\text{C}$). Ten sam czynnik raz jest cieczą, raz gazem.'
    state: { tryb: lodowka }
  - title: 1. Parownik
    text: 'Pod niskim ciśnieniem ciekły czynnik wrze już w $-20\ ^\circ\text{C}$ – jest zimniejszy od jedzenia. Ciepło $Q_{\text{zimne}}$ płynie więc samo z wnętrza lodówki do czynnika, a ciecz zamienia się w gaz.'
    focus: parownik
    state: { tryb: lodowka }
  - title: 2. Sprężarka
    text: 'Zasilana prądem sprężarka wykonuje pracę $W$: ściska gaz. Jego ciśnienie i temperatura rosną do ok. $+50\ ^\circ\text{C}$.'
    focus: sprezarka
    state: { tryb: lodowka }
  - title: 3. Skraplacz
    text: 'Gorący gaz jest cieplejszy od powietrza w kuchni, więc oddaje mu ciepło $Q_{\text{ciepłe}}$ i skrapla się w ciecz. To dlatego kratka z tyłu lodówki jest ciepła.'
    focus: skraplacz
    state: { tryb: lodowka }
  - title: 4. Zawór rozprężny
    text: 'Ciecz przeciska się przez wąską rurkę do obszaru niskiego ciśnienia, gwałtownie się ochładza i wraca do parownika. Obieg się zamyka.'
    focus: zawor
    state: { tryb: lodowka }
  - title: Bilans energii
    text: 'Do czynnika wpływa ciepło z wnętrza i praca sprężarki, a wszystko wypływa przez skraplacz: $Q_{\text{zimne}} + W = Q_{\text{ciepłe}}$. Pasek ciepłego ciepła jest równy sumie dwóch pozostałych.'
    state: { tryb: lodowka }
  - title: Drzwi otwarte
    text: 'Teraz parownik zabiera ciepło z powietrza **kuchni**, a skraplacz oddaje do tej samej kuchni więcej – o pracę $W$. Netto kuchnia zyskuje energię: otwarta lodówka działa jak grzejnik.'
    state: { tryb: otwarta }
parts:
  - id: parownik
    name: Parownik
    text: 'Rurki we wnętrzu lodówki. Czynnik wrze tu pod niskim ciśnieniem w ok. $-20\ ^\circ\text{C}$ i pobiera ciepło $Q_{\text{zimne}}$.'
  - id: sprezarka
    name: Sprężarka
    text: 'Silnik zasilany prądem ściska gazowy czynnik – jego ciśnienie i temperatura rosną.'
  - id: skraplacz
    name: Skraplacz
    text: 'Kratka z tyłu lodówki. Gorący gaz oddaje ciepło $Q_{\text{ciepłe}}$ do kuchni i skrapla się.'
  - id: zawor
    name: Zawór rozprężny
    text: 'Wąskie przewężenie (rurka kapilarna). Za nim ciśnienie spada, a czynnik gwałtownie się ochładza.'
  - id: czynnik
    name: Czynnik chłodniczy
    text: 'Krąży w zamkniętej pętli. Po lewej stronie (niskie ciśnienie) jest zimny, po prawej (wysokie ciśnienie) gorący.'
  - id: q-zimne
    name: Ciepło pobrane Q zimne
    text: 'Ciepło płynie z cieplejszego wnętrza do zimniejszego czynnika – zupełnie samo, bez łamania żadnych praw.'
  - id: q-cieple
    name: Ciepło oddane Q ciepłe
    text: 'Ciepło płynie z gorącego czynnika do chłodniejszej kuchni. Jest go więcej niż Q zimne – o pracę sprężarki.'
  - id: praca
    name: Praca sprężarki W
    text: 'Energia elektryczna z gniazdka. Bez niej czynnik nie wróciłby na stronę wysokiego ciśnienia.'
  - id: bilans
    name: Bilans energii
    text: '$Q_{\text{zimne}} + W = Q_{\text{ciepłe}}$ – zasada zachowania energii.'
```

```steps
title: Cztery etapy obiegu w lodówce (i w pompie ciepła)
steps:
  - icon: ❄️
    title: 1. Parownik (wewnątrz lodówki – niskie ciśnienie)
    text: 'Bardzo zimny, ciekły czynnik chłodniczy przepływa przez rurki w ściance lodówki. Ponieważ ma niskie ciśnienie, wrze i paruje w temperaturze poniżej zera, pobierając ciepło $Q_{\text{zimne}}$ z produktów w środku.'
  - icon: ⚙️
    title: 2. Sprężarka (kompresor na dole – zasilana prądem)
    text: 'Gazowy czynnik trafia do sprężarki, która wykonuje pracę mechaniczną $W_{\text{prąd}}$: gwałtownie ściska gaz. Jego ciśnienie i temperatura mocno rosną (np. do $50\text{–}60\ ^\circ\text{C}$).'
  - icon: 🔥
    title: 3. Skraplacz (kratka z tyłu lodówki – wysokie ciśnienie)
    text: 'Gorący gaz jest teraz dużo cieplejszy od powietrza w kuchni, więc oddaje ciepło $Q_{\text{ciepłe}}$ do pokoju i skrapla się z powrotem w ciecz (dlatego kratka z tyłu lodówki jest ciepła w dotyku!).'
  - icon: 🔽
    title: 4. Zawór rozprężny (cienka rurka kapilarna)
    text: 'Ciekły czynnik przeciska się przez wąskie przewężenie do obszaru niskiego ciśnienia. Gwałtownie się rozpręża i ochładza, po czym wraca do parownika – obieg zamyka się i zaczyna od nowa.'
done: Rozumiem zamknięty obieg czynnika chłodniczego
```

### Rozwiązanie zagadki z otwartą lodówką!

Zapiszmy bilans energetyczny lodówki zgodnie z zasadą zachowania energii. Do układu wpływają dwie porcje energii: ciepło zabrane z wnętrza lodówki ($Q_{\text{zimne}}$) oraz energia elektryczna napędzająca sprężarkę ($W_{\text{prąd}}$). Cała ta energia musi opuścić lodówkę przez gorący skraplacz z tyłu:

$$
Q_{\text{ciepłe}} = Q_{\text{zimne}} + W_{\text{prąd}}
$$

Gdy otworzysz drzwi lodówki w zamkniętej kuchni, parownik zabiera z powietrza kuchni $Q_{\text{zimne}}$, ale kilka chwil później skraplacz z tyłu oddaje do **tego samego pokoju** aż $Q_{\text{zimne}} + W_{\text{prąd}}$! Oznacza to, że po zsumowaniu kuchnia otrzymuje netto dodatkową dawkę ciepła równą $W_{\text{prąd}}$ – **otwarta lodówka działa jak grzejnik elektryczny i ogrzewa pokój!**

## Klimatyzator i pompa ciepła – ta sama maszyna, różne cele

Gdy znasz już obieg lodówki, natychmiast rozumiesz dwa inne kluczowe urządzenia XXI wieku:

- **Klimatyzator** to po prostu lodówka z rozdzielonymi końcami: zimny **parownik** chłodzi powietrze w pokoju, a gorący **skraplacz** wystawiono **na zewnątrz budynku** (stąd gorące powietrze dmuchające z jednostki zewnętrznej na ścianie bloku!).
- **Pompa ciepła** do ogrzewania domu wykorzystuje dokładnie ten sam czterostopniowy obieg, tylko odwracamy cel. Zimny **parownik** stoi **na zewnątrz** (w powietrzu albo w gruncie pod ogrodem) i pobiera z otoczenia energię $Q_{\text{zimne}}$ nawet przy mrozie $-10\ ^\circ\text{C}$ – pamiętaj, że w skali Kelvina to wciąż aż $263\ \text{K}$! Gorący **skraplacz** jest **w środku domu** i oddaje całe ciepło do ogrzewania podłogowego lub grzejników!

```scene
model: fizyka/obieg-lodowki
title: Pompa ciepła zimą
caption: 'Ten sam obieg co w lodówce: parownik stoi na zewnątrz, skraplacz grzeje wodę w podłogówce ($35\ ^\circ\text{C}$). Model uproszczony – COP przyjęto jako połowę wartości dla maszyny idealnej; prawdziwe pompy mają trochę inne liczby.'
height: 470
start: steps
params: { tryb: pompa, tZew: 0, odtwarzaj: false }
controls:
  - { id: tZew, label: Temperatura na zewnątrz, type: slider, min: -20, max: 15, step: 1, value: 0, unit: "°C" }
  - { id: odtwarzaj, label: Obieg bez przerwy, type: toggle, value: false }
steps:
  - title: Lodówka odwrócona
    text: 'Zimny **parownik** stoi teraz na dworze, a gorący **skraplacz** – w domu. Na dworze jest $0\ ^\circ\text{C}$, ale czynnik w parowniku jest jeszcze zimniejszy, więc ciepło z powietrza i tak do niego płynie.'
    state: { tZew: 0 }
  - title: Bilans na 1 kWh prądu
    text: 'Za $1\ \text{kWh}$ prądu sprężarka „przepompowuje” do domu ok. $2{,}3\ \text{kWh}$ ciepła z powietrza. Razem dom dostaje ok. $3{,}3\ \text{kWh}$ – zasada zachowania energii jest spełniona.'
    focus: bilans
    state: { tZew: 0 }
  - title: Współczynnik COP
    text: '$\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$ mówi, ile kWh ciepła daje $1\ \text{kWh}$ prądu. Zwykły grzejnik elektryczny ma „COP” równe $1$.'
    state: { tZew: 0 }
  - title: Siarczysty mróz
    text: 'Przy $-20\ ^\circ\text{C}$ ciepło trzeba „przepchnąć” pod dużo wyższą górkę – COP spada do ok. $2{,}3$. Pompa wciąż jest ponad dwa razy lepsza od grzejnika, ale zużywa więcej prądu.'
    state: { tZew: -20 }
  - title: Łagodna zima
    text: 'Przy $+7\ ^\circ\text{C}$ różnica temperatur jest mniejsza i COP rośnie do ok. $3{,}8$.'
    state: { tZew: 7 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak temperatury na zewnątrz. Jak zmienia się COP, gdy robi się coraz zimniej? Dlaczego pompy gruntowe (grunt ma cały rok ok. $+8\ ^\circ\text{C}$) lepiej znoszą mrozy?'
    state: { tZew: -5 }
parts:
  - id: parownik
    name: Parownik na zewnątrz
    text: 'Czynnik wrze w temperaturze niższej niż powietrze na dworze, więc pobiera z niego ciepło nawet przy mrozie.'
  - id: skraplacz
    name: Skraplacz w domu
    text: 'Oddaje ciepło wodzie w ogrzewaniu podłogowym lub grzejnikach.'
  - id: sprezarka
    name: Sprężarka
    text: 'Zużywa prąd. Im większa różnica temperatur między dworem a domem, tym więcej pracy na każdą kWh ciepła.'
  - id: q-zimne
    name: Ciepło z otoczenia
    text: 'Energia wewnętrzna powietrza na zewnątrz – pompa jej nie tworzy, tylko przenosi do domu.'
  - id: q-cieple
    name: Ciepło do domu
    text: 'Suma ciepła z zewnątrz i pracy sprężarki.'
  - id: bilans
    name: Bilans i COP
    text: '$Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$ oraz $\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$.'
```

```callout
kind: zapamietaj
title: Jak pompa ciepła daje 3–4 kWh ciepła z 1 kWh prądu i NIE łamie zasady zachowania energii?
text: |
  Zwykły grzejnik elektryczny zamienia $1\ \text{kWh}$ prądu w $1\ \text{kWh}$ ciepła. Tymczasem nowoczesna pompa ciepła za każdą zużytą **$1\ \text{kWh}$ prądu** dostarcza do domu aż **$3\text{–}4\ \text{kWh}$ ciepła**!

  To wcale nie jest perpetuum mobile! Pompa ciepła **nie tworzy** energii z niczego – ona zużywa $1\ \text{kWh}$ prądu do napędzenia sprężarki, aby **przepompować** z powietrza lub gruntu na zewnątrz dodatkowe $2\text{–}3\ \text{kWh}$ energii wewnętrznej:

  $$
  Q_{\text{ciepłe}} = Q_{\text{zimne}} + W_{\text{prąd}}
  $$

  Na przykład dla $Q_{\text{zimne}} = 3\ \text{kWh}$ oraz $W_{\text{prąd}} = 1\ \text{kWh}$ dom otrzymuje:

  $$
  3\ \text{kWh} + 1\ \text{kWh} = 4\ \text{kWh}
  $$

  Stosunek dostarczonego ciepła do zużytej energii elektrycznej nazywamy **współczynnikiem wydajności COP** ($\text{COP} = \frac{Q_{\text{ciepłe}}}{W_{\text{prąd}}}$, zwykle $3\text{–}4$).
```

Dlaczego podczas siarczystego mrozu ($-20\ ^\circ\text{C}$) powietrzna pompa ciepła zużywa więcej prądu niż przy $+5\ ^\circ\text{C}$? Im większa różnica temperatur między dworem a wnętrzem domu, tym ciężej musi pracować sprężarka, żeby „przepchnąć” ciepło pod bardziej stromą górkę – dlatego współczynnik COP maleje. Pompy gruntowe (czerpiące ciepło z głębokości, gdzie ziemia cały rok ma ok. $+8\ ^\circ\text{C}$) są na mrozy znacznie bardziej odporne!

## Ćwiczenia i zadania

```order
task: Ułóż elementy obiegu czynnika chłodniczego w lodówce we właściwej kolejności – zaczynając od momentu, gdy czynnik pobiera ciepło z jedzenia.
items:
  - 'Parownik: zimny ciekły czynnik paruje pod niskim ciśnieniem, odbierając ciepło z wnętrza lodówki.'
  - 'Sprężarka: ściska gazowy czynnik, mocno podnosząc jego ciśnienie i temperaturę.'
  - 'Skraplacz: gorący gaz oddaje ciepło do kuchni i skrapla się w ciecz.'
  - 'Zawór rozprężny: obniża ciśnienie cieczy, powodując jej silne ochłodzenie przed powrotem do parownika.'
```

```reveal
title: 'Zadanie 1: Posiłek w kilodżulach i minuty na rowerze'
prompt: 'Obiad ma wartość energetyczną $600\ \text{kcal}$. a) Przelicz tę energię na kilodżule i megadżule (przyjmij $1\ \text{kcal} = 4{,}19\ \text{kJ}$). b) Ile minut energicznej jazdy rowerem (wydatek energetyczny $30\ \text{kJ/min}$) odpowiada energii tego posiłku?'
hint: 'Pomnóż $600$ przez $4{,}19$, a wynik podziel przez $30\ \text{kJ/min}$.'
intro: 'Dane: $E = 600\ \text{kcal}$, przyjmujemy $1\ \text{kcal} \approx 4{,}19\ \text{kJ}$, wydatek przy energicznej jeździe rowerem $30\ \text{kJ/min}$. Szukane: a) energia w kilodżulach i megadżulach, b) czas jazdy $t$.'
idea: 'Kilokaloria i kilodżul to dwie jednostki tej samej wielkości – energii – tak jak złote i grosze to dwie jednostki pieniędzy. Czas jazdy to energia podzielona przez to, ile kilodżuli organizm zużywa w minucie.'
parts:
  - label: 'a) kilodżule i megadżule'
    steps:
      - eq: 'E = 600 \cdot 4{,}19\ \text{kJ}'
        op: 'Mnożymy'
        why: 'Każda kilokaloria to $4{,}19\ \text{kJ}$, a $600$ kilokalorii to $600$ takich porcji – dlatego liczbę kilokalorii mnożymy przez $4{,}19$.'
      - eq: 'E = 2514\ \text{kJ}'
        op: 'Zamieniamy na megadżule – dzielimy przez $1000$'
        why: 'Kilo to tysiąc, mega to milion – więc $1\ \text{MJ} = 1000\ \text{kJ}$. Megadżuli jest $1000$ razy mniej niż kilodżuli.'
    final: 'E = 2514\ \text{kJ} \approx 2{,}51\ \text{MJ}'
  - label: 'b) minuty na rowerze'
    task: 't = \frac{E}{30\ \text{kJ/min}}'
    steps:
      - eq: 't = \frac{2514\ \text{kJ}}{30\ \text{kJ/min}}'
        op: 'Dzielimy; kilodżule się skracają'
        why: 'W każdej minucie jazdy organizm zużywa $30\ \text{kJ}$. Pytamy, ile takich minut potrzeba na $2514\ \text{kJ}$.'
      - eq: 't = 83{,}8\ \text{min}'
        op: 'Zamieniamy na godziny i minuty'
        why: 'Godzina ma $60\ \text{min}$: $83{,}8\ \text{min} = 60\ \text{min} + 23{,}8\ \text{min}$, czyli około $1$ godziny i $24$ minut.'
    final: 't = 83{,}8\ \text{min} \approx 1\ \text{h}\ 24\ \text{min}'
result: 'a) Obiad dostarcza $2514\ \text{kJ}$, czyli ok. $2{,}51\ \text{MJ}$. b) Odpowiada to $83{,}8\ \text{min}$, czyli około **1 godzinie i 24 minutom** energicznej jazdy na rowerze.'
```

```reveal
title: 'Zadanie 2: Grzejnik elektryczny czy pompa ciepła?'
prompt: 'Do ogrzania domu w mroźny dzień potrzeba $Q = 42\ \text{kWh}$ ciepła. Oblicz, ile energii elektrycznej (w $\text{kWh}$) zużyje: a) zwykły grzejnik elektryczny (sprawność $100\%$), b) pompa ciepła pracująca tego dnia ze współczynnikiem $\text{COP} = 3{,}5$. Ile energii pompa ciepła pobrała „za darmo” z otoczenia?'
hint: 'Dla pompy ciepła użyj $\text{COP} = \frac{Q_{\text{ciepłe}}}{W_{\text{prąd}}}$ oraz bilansu $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W_{\text{prąd}}$.'
intro: 'Dane: potrzebne ciepło $Q_{\text{ciepłe}} = 42\ \text{kWh}$, sprawność grzejnika $100\%$, współczynnik pompy ciepła $\text{COP} = 3{,}5$. Szukane: energia elektryczna zużyta przez grzejnik i przez pompę ($W_{\text{prąd}}$) oraz ciepło pobrane z otoczenia $Q_{\text{zimne}}$.'
idea: 'Grzejnik zamienia prąd w ciepło – ile prądu, tyle ciepła. Pompa ciepła działa jak lodówka: prąd napędza sprężarkę, która przepompowuje ciepło z chłodnego otoczenia do domu. $\text{COP}$ mówi, ile razy więcej ciepła dostaje dom, niż pompa pobiera energii elektrycznej.'
parts:
  - label: 'a) zwykły grzejnik elektryczny'
    steps:
      - eq: 'W_{\text{grzejnik}} = Q_{\text{ciepłe}}'
        op: 'Podstawiamy potrzebne ciepło'
        why: 'Sprawność $100\%$ oznacza, że cała energia elektryczna zamienia się w ciepło w stosunku $1 : 1$ – grzejnik pobiera tyle prądu, ile ciepła oddaje.'
    final: 'W_{\text{grzejnik}} = 42\ \text{kWh}'
  - label: 'b) pompa ciepła'
    steps:
      - eq: '\text{COP} = \frac{Q_{\text{ciepłe}}}{W_{\text{prąd}}}'
        op: 'Mnożymy obie strony przez $W_{\text{prąd}}$'
        why: 'Szukana energia elektryczna stoi w mianowniku. Mnożenie obu stron przez nią wyciąga ją stamtąd – równość zostaje zachowana.'
      - eq: '\text{COP} \cdot W_{\text{prąd}} = Q_{\text{ciepłe}}'
        op: 'Dzielimy obie strony przez $\text{COP}$'
        why: 'Sens: każda kilowatogodzina prądu daje domowi $3{,}5\ \text{kWh}$ ciepła. Pytamy, ile kilowatogodzin prądu trzeba na $42\ \text{kWh}$ ciepła – stąd dzielenie przez $3{,}5$.'
      - eq: 'W_{\text{prąd}} = \frac{Q_{\text{ciepłe}}}{\text{COP}}'
        op: 'Podstawiamy dane'
        why: '$\text{COP}$ to stosunek dwóch energii, więc jest liczbą bez jednostki – wynik zostaje w $\text{kWh}$.'
      - eq: 'W_{\text{prąd}} = \frac{42\ \text{kWh}}{3{,}5}'
        op: 'Dzielimy'
        why: '$42 : 3{,}5 = 420 : 35 = 12$ – obie liczby mnożymy przez $10$, a iloraz się nie zmienia.'
    final: 'W_{\text{prąd}} = 12\ \text{kWh}'
  - label: 'Ciepło pobrane z otoczenia'
    steps:
      - eq: 'Q_{\text{ciepłe}} = Q_{\text{zimne}} + W_{\text{prąd}}'
        op: 'Odejmujemy $W_{\text{prąd}}$ od obu stron'
        why: 'Zasada zachowania energii: ciepło, które trafia do domu, składa się z energii prądu i z ciepła zabranego z powietrza lub gruntu na zewnątrz. Brakująca część nie powstaje z niczego – zostaje przepompowana z otoczenia.'
      - eq: 'Q_{\text{zimne}} = Q_{\text{ciepłe}} - W_{\text{prąd}}'
        op: 'Podstawiamy'
      - eq: 'Q_{\text{zimne}} = 42\ \text{kWh} - 12\ \text{kWh}'
    final: 'Q_{\text{zimne}} = 30\ \text{kWh}'
result: 'a) Grzejnik elektryczny zużyje **$42\ \text{kWh}$** prądu. b) Pompa ciepła pobierze z sieci tylko **$12\ \text{kWh}$** ($3{,}5$ razy mniej), a pozostałe **$30\ \text{kWh}$** przepompuje z powietrza lub gruntu na zewnątrz domu.'
```

```reveal
title: 'Zadanie 3: Dlaczego nie stawiamy lodówki tuż przy piekarniku?'
prompt: 'Instrukcje obsługi lodówek przestrzegają, aby nie stawiać lodówki obok grzejnika ani piekarnika i zostawiać kilka centymetrów wolnej przestrzeni za tylną ścianką. Wyjaśnij fizyczną przyczynę tego zalecenia.'
hint: 'Pomyśl o pracy skraplacza z tyłu lodówki oraz o różnicy temperatur między skraplaczem a powietrzem w kuchni.'
answer: 'Ciepło zabrane z wnętrza lodówki musi zostać oddane do pokoju przez **skraplacz** (kratkę z tyłu). Jeśli z tyłu nie ma swobodnej konwekcji powietrza albo powietrze wokół lodówki jest gorące od piekarnika czy kaloryfera, skraplacz znacznie gorzej oddaje ciepło. Ponadto większa różnica temperatur sprawia, że więcej ciepła przenika przez ścianki z powrotem do środka. W efekcie sprężarka musi pracować częściej i dłużej, zużywając znacznie więcej prądu i szybciej się zużywając!'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Na etykiecie soku widnieje napis: „Wartość energetyczna w $100\ \text{ml}$: $45\ \text{kcal}$”. Ile to w przybliżeniu kilodżuli?'
    options:
      - text: 'Około $189\ \text{kJ}$'
        correct: true
      - text: 'Około $11\ \text{kJ}$'
        feedback: 'Jedna kilokaloria to $4{,}19\ \text{kJ}$, więc mnożymy, a nie dzielimy: $45 \cdot 4{,}19 \approx 189\ \text{kJ}$.'
      - text: 'Około $45\ \text{kJ}$'
        feedback: 'Kilokaloria jest ponad czterokrotnie większa od kilodżula ($1\ \text{kcal} \approx 4{,}19\ \text{kJ}$).'
      - text: 'Około $189\ \text{J}$'
        feedback: 'Uważaj na przedrostek „kilo”: $45\ \text{kcal}$ to około $189\ \text{kJ}$, czyli aż $189\,000\ \text{J}$, a nie $189\ \text{J}$.'
  - question: 'Co się stanie ze średnią temperaturą w szczelnie zamkniętym pokoju, jeśli otworzymy na godzinę drzwi włączonej do gniazdka lodówki?'
    options:
      - text: 'Temperatura w pokoju wzrośnie, ponieważ lodówka oddaje z tyłu całe ciepło pobrane ze środka plus energię elektryczną zużytą przez sprężarkę.'
        correct: true
      - text: 'Temperatura wyraźnie spadnie, bo z lodówki wyleci zimne powietrze.'
        feedback: 'Chłodny podmuch czuć tylko tuż przed drzwiczkami – z tyłu lodówka jednocześnie oddaje **więcej** ciepła, niż pochłonęła z przodu!'
      - text: 'Temperatura nie zmieni się ani o ułamek stopnia.'
        feedback: 'Sprężarka ciągle pobiera z gniazdka energię elektryczną, która w całości zamienia się ostatecznie w ciepło w pokoju.'
      - text: 'Lodówka natychmiast się wyłączy i zamarznie.'
        feedback: 'Przeciwnie – termostat będzie widział wysoką temperaturę w środku i sprężarka będzie pracowała bez przerwy, jeszcze mocniej grzejąc pokój.'
  - question: 'W którym elemencie lodówki czynnik chłodniczy **pobiera** ciepło z przechowywanej żywności?'
    options:
      - text: 'W parowniku (gdzie ciecz paruje pod niskim ciśnieniem).'
        correct: true
      - text: 'W skraplaczu z tyłu lodówki.'
        feedback: 'W skraplaczu gorący czynnik **oddaje** ciepło do powietrza w kuchni.'
      - text: 'W sprężarce (kompresorze).'
        feedback: 'Sprężarka ściska i podgrzewa gazowy czynnik, nie chłodzi produktów.'
      - text: 'W kablu zasilającym.'
        feedback: 'Kabel dostarcza energię elektryczną do sprężarki.'
  - question: 'Pompa ciepła zużyła $1\ \text{kWh}$ energii elektrycznej i dostarczyła do ogrzewania domu $3{,}5\ \text{kWh}$ ciepła. Czy łamie to zasadę zachowania energii?'
    options:
      - text: 'Nie, ponieważ $1\ \text{kWh}$ pochodzi z sieci elektrycznej, a brakujące $2{,}5\ \text{kWh}$ zostało przepompowane z powietrza lub gruntu na zewnątrz.'
        correct: true
      - text: 'Tak, jest to współczesny przykład perpetuum mobile o sprawności $350\%$.'
        feedback: 'Pompa ciepła nie wytwarza energii z niczego – przenosi istniejącą energię wewnętrzną z otoczenia do budynku.'
      - text: 'Nie, ponieważ pompa ciepła spala wewnątrz ukryte paliwo kopalne.'
        feedback: 'Pompa ciepła nie spala żadnego paliwa – korzysta wyłącznie z prądu i energii otoczenia.'
      - text: 'Tak, dlatego pompy ciepła działają tylko w lato.'
        feedback: 'Pompy ciepła działają sprawnie również zimą i są w pełni zgodne ze wszystkimi prawami termodynamiki.'
  - question: 'Dlaczego spalanie świeżego, wilgotnego drewna daje w piecu znacznie mniej użytecznego ciepła niż spalanie takiej samej masy suchego drewna?'
    options:
      - text: 'Duża część energii ze spalania zużywana jest na odparowanie wody zawartej w drewnie (bardzo duże ciepło parowania wody).'
        correct: true
      - text: 'Woda w drewnie zmniejsza przyspieszenie grawitacyjne w kominie.'
        feedback: 'Grawitacja nie ma tu żadnego związku – decyduje ogromne ciepło parowania wody ($2260\ \text{kJ/kg}$).'
      - text: 'Mokre drewno ma większą wartość opałową, ale nie mieści się w piecu.'
        feedback: 'Wartość opałowa wilgotnego drewna jest wyraźnie niższa niż suchego.'
      - text: 'Woda w piecu zamienia się w energię jądrową.'
        feedback: 'W piecu zachodzi zwykłe parowanie fizyczne, które pochłania ciepło.'
```

## Podsumowanie

- **Wartość energetyczna** żywności i **wartość opałowa** paliw wyrażają ilość energii chemicznej uwalnianej podczas utleniania; $1\ \text{kcal} = 1000\ \text{cal}$ (czyli ok. $4{,}19\ \text{kJ}$).
- Przy ocenie opłacalności paliw liczy się nie sama cena kilograma, lecz koszt jednego użytecznego megadżula (z uwzględnieniem wartości opałowej, wilgotności i sprawności urządzenia).
- **Lodówka, klimatyzator i pompa ciepła** działają według tego samego obiegu: **parownik** (pobiera ciepło przy niskim ciśnieniu) → **sprężarka** (podnosi ciśnienie i temperaturę) → **skraplacz** (oddaje ciepło przy wysokim ciśnieniu) → **zawór rozprężny** (obniża ciśnienie).
- Z bilansu $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W_{\text{prąd}}$ wynika, że otwarta lodówka **ogrzewa** zamknięty pokój.
- **Pompa ciepła** dostarcza $3\text{–}4\ \text{kWh}$ ciepła z $1\ \text{kWh}$ prądu ($\text{COP} = 3\text{–}4$), nie łamiąc zasady zachowania energii, ponieważ przepompowuje istniejącą energię wewnętrzną z powietrza lub gruntu na zewnątrz.
