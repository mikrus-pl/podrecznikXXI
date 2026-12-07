---
title: "Kwasy karboksylowe: budowa, otrzymywanie, dysocjacja i wpływ podstawników na moc kwasu"
requirements: ["XVI.1", "XVI.2", "XVI.3", "XVI.5", "XVI.6"]
minutes: 50
status: recenzja
goals:
  - 'wskażesz grupę karboksylową i resztę kwasową w kwasach mono-, dikarboksylowych, nienasyconych i aromatycznych oraz wyjaśnisz wysoką temperaturę wrzenia kwasów przez ich dimeryzację,'
  - 'zapiszesz zbilansowane równania otrzymywania kwasów karboksylowych przez utlenianie alkoholi I-rzędowych, aldehydów i toluenu,'
  - 'zapiszesz równania dysocjacji kwasów karboksylowych, nazwiesz powstające aniony i obliczysz pH oraz stopień dysocjacji z użyciem stałej $K_a$,'
  - 'porównasz moc kwasów na podstawie efektu indukcyjnego podstawników i długości łańcucha węglowego oraz wyjaśnisz wyjątkowe właściwości redukujące kwasu mrówkowego.'
keywords: [kwasy karboksylowe, grupa karboksylowa, dimeryzacja, wiązania wodorowe, stała dysocjacji Ka, efekt indukcyjny, moc kwasów, kwas mrówkowy, kwas benzoesowy, kwas szczawiowy]
---

## Dlaczego trzy atomy chloru zmieniają słaby ocet w kwas prawie tak mocny jak kwas mineralny?

Kwas octowy ($\text{CH}_3\text{COOH}$) w $0{,}1\ \text{mol/dm}^3$ roztworze dysocjuje zaledwie w około $1{,}3\%$ – jest na tyle łagodny, że używamy go w kuchni do sałatek. Wystarczy jednak zastąpić w jego grupie metylowej trzy atomy wodoru trzema atomami chloru, otrzymując **kwas trichlorooctowy** ($\text{CCl}_3\text{COOH}$), a stała dysocjacji $K_a$ rośnie ponad **dwanaście tysięcy razy**! Kwas trichlorooctowy jest silnie żrący i w roztworze wodnym zachowuje się prawie jak mocny kwas nieorganiczny.

Dlaczego tak się dzieje, skoro grupa $-\text{COOH}$ w obu cząsteczkach wygląda identycznie? A dlaczego **kwas mrówkowy** ($\text{HCOOH}$) jako jedyny w całej rodzinie kwasów karboksylowych daje dodatnie próby Tollensa i Trommera jak aldehyd? W tej lekcji połączysz budowę elektronową cząsteczki z jej mocą kwasową i reaktywnością.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć podstawy budowy kwasów, wiązań wodorowych lub dysocjacji, zajrzyj do poniższych kart.'
tabs:
  - label: 'Kwasy karboksylowe (podstawa)'
    text: 'Kwas mrówkowy, octowy i wyższe kwasy tłuszczowe zawierają grupę $-\text{COOH}$ – przypomnij sobie ich nazwy zwyczajowe i podstawowe właściwości.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/kwasy-karboksylowe-i-tluszczowe
    linkLabel: 'Wróć do kwasów karboksylowych (klasa III podst.)'
  - label: 'Wiązania wodorowe i wrzenie'
    text: 'Im więcej silnych wiązań wodorowych między cząsteczkami cieczy, tym wyższa jej temperatura wrzenia – nawet przy identycznej masie molowej.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
    linkLabel: 'Wróć do wiązań wodorowych (klasa II)'
  - label: 'Dysocjacja kwasów'
    text: 'W wodzie kwasy odszczepiają kation wodoru (przekazują proton cząsteczce wody), tworząc anion reszty kwasowej i kation oksoniowy $\text{H}_3\text{O}^+$.'
    link: /lekcja/pp2025-sp-8-chemia/dysocjacja-kwasow-i-zasad
    linkLabel: 'Wróć do dysocjacji kwasów'
```

## Budowa grupy karboksylowej i klasyfikacja kwasów

**Kwasy karboksylowe** to pochodne węglowodorów zawierające jedną lub więcej **grup karboksylowych** $-\text{COOH}$ (w zapisie strukturalnym $-\text{C}(=\text{O})-\text{OH}$). Po odłączeniu atomu wodoru z grupy $-\text{OH}$ powstaje **reszta kwasowa** $\text{R}-\text{COO}-$, która po dysocjacji staje się **anionem karboksylanowym** $\text{R}-\text{COO}^-$.

Atom węgla grupy karboksylowej ma hybrydyzację **$\text{sp}^2$** (geometria płaska trygonalna, kąty zbliżone do $120^\circ$). Kluczem do kwasowości kwasów karboksylowych jest budowa powstającego po oddaniu protonu anionu $\text{R}-\text{COO}^-$: ładunek ujemny nie jest skupiony na jednym atomie tlenu, lecz ulega **delokalizacji** równomiernie na oba atomy tlenu. W rezultacie oba wiązania węgiel–tlen w anionie mają jednakową, pośrednią długość (rząd wiązania $1{,}5$), co silnie stabilizuje anion i sprawia, że kwasy karboksylowe są nieporównanie mocniejsze od alkoholi (np. $K_a(\text{CH}_3\text{COOH}) \approx 10^{-5}$, a $K_a(\text{C}_2\text{H}_5\text{OH}) \approx 10^{-16}$).

| Rodzaj kwasu karboksylowego | Przykłady (wzór półstrukturalny) | Nazwa systematyczna (i zwyczajowa) | Grupa karboksylowa / reszta kwasowa |
| :--- | :--- | :--- | :--- |
| Monokarboksylowe nasycone ($\text{C}_n\text{H}_{2n+1}\text{COOH}$) | $\text{HCOOH}$<br>$\text{CH}_3\text{COOH}$<br>$\text{CH}_3\text{CH}_2\text{COOH}$<br>$\text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}$ | kwas metanowy (mrówkowy)<br>kwas etanowy (octowy)<br>kwas propanowy (propionowy)<br>kwas butanowy (masłowy) | $\text{HCOO}-$ (metanianowa / mrówczanowa)<br>$\text{CH}_3\text{COO}-$ (etanianowa / octanowa)<br>$\text{CH}_3\text{CH}_2\text{COO}-$ (propanianowa)<br>$\text{CH}_3(\text{CH}_2)_2\text{COO}-$ (butanianowa) |
| Dikarboksylowe (dwie grupy $-\text{COOH}$) | $\text{HOOC}-\text{COOH}$<br>$\text{HOOC}-\text{CH}_2-\text{COOH}$<br>$\text{HOOC}-(\text{CH}_2)_2-\text{COOH}$ | kwas etanodiowy (szczawiowy)<br>kwas propanodiowy (malonowy)<br>kwas butanodiowy (bursztynowy) | $-\text{OOC}-\text{COO}-$ (etanodionianowa / szczawianowa) |
| Nienasycone | $\text{CH}_2=\text{CH}-\text{COOH}$<br>$\text{C}_{17}\text{H}_{33}\text{COOH}$ | kwas propenowy (akrylowy)<br>kwas *cis*-oktadek-9-enowy (oleinowy) | $\text{CH}_2=\text{CH}-\text{COO}-$ (akrylanowa)<br>$\text{C}_{17}\text{H}_{33}\text{COO}-$ (oleinianowa) |
| Aromatyczne | $\text{C}_6\text{H}_5\text{COOH}$<br>$p\text{-HOOC}-\text{C}_6\text{H}_4-\text{COOH}$ | kwas benzenokarboksylowy (benzoesowy)<br>kwas benzeno-1,4-dikarboksylowy (tereftalowy) | $\text{C}_6\text{H}_5\text{COO}-$ (benzoesanowa)<br>$-\text{OOC}-\text{C}_6\text{H}_4-\text{COO}-$ (tereftalanowa) |

## Właściwości fizyczne i dimeryzacja przez wiązania wodorowe

Dlaczego kwas octowy ($M = 60\ \text{g/mol}$) wrze dopiero w **$118\,^\circ\text{C}$**, podczas gdy mający dokładnie taką samą masę molową propan-1-ol wrze w $97\,^\circ\text{C}$, a izomeryczny ester – mrówczan metylu ($M = 60\ \text{g/mol}$) – już w $32\,^\circ\text{C}$?

Każda cząsteczka kwasu karboksylowego posiada zarówno silnie spolaryzowaną grupę $-\text{O}^{\delta-}-\text{H}^{\delta+}$ (donor wiązania wodorowego), jak i karbonylowy atom tlenu $\text{C}=\text{O}^{\delta-}$ z wolnymi parami elektronowymi (akceptor). Dzięki temu dwie cząsteczki kwasu łączą się ze sobą **jednocześnie dwoma wiązaniami wodorowymi**, tworząc bardzo trwałe cykliczne **dimery** (utrzymujące się częściowo nawet w fazie gazowej!). Obejrzyj ten efekt w scenie interaktywnej.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: 'Ta sama masa cząsteczkowa, trzy różne temperatury wrzenia'
caption: 'Porównaj mrówczan metylu, propan-1-ol i kwas octowy – wszystkie mają masę molową 60 g/mol. Kropkowane linie to wiązania wodorowe. Przesuwaj suwak temperatury. Model jest płaski i umowny: szara kulka to atom węgla razem z jego atomami wodoru.'
height: 480
params: { substancja: kwas, temperatura: 20, ladunki: true }
controls:
  - id: substancja
    label: 'Substancja (M = 60 g/mol)'
    type: choice
    options:
      - { value: ester, label: 'mrówczan metylu (ester)' }
      - { value: propanol, label: 'propan-1-ol (alkohol)' }
      - { value: kwas, label: 'kwas octowy (kwas)' }
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 200, step: 2, value: 20, unit: '°C' }
  - { id: ladunki, label: 'Ładunki δ⁺ i δ⁻', type: toggle, value: true }
steps:
  - title: 'Mrówczan metylu – brak wiązań wodorowych'
    text: 'Choć ester ma tę samą masę molową ($60\ \text{g/mol}$) i wzór sumaryczny ($\text{C}_2\text{H}_4\text{O}_2$) co kwas octowy, nie ma grupy $-\text{OH}$. Brak wiązań wodorowych sprawia, że wrze już w $32\,^\circ\text{C}$.'
    state: { substancja: ester, temperatura: 40, ladunki: true }
  - title: 'Propan-1-ol – pojedyncze mostki wodorowe'
    text: 'Alkohol ma jedną grupę $-\text{OH}$, więc jego cząsteczki łączą się pojedynczymi wiązaniami wodorowymi. Temperatura wrzenia rośnie aż do $97\,^\circ\text{C}$.'
    state: { substancja: propanol, temperatura: 20, ladunki: true }
  - title: 'Kwas octowy – cykliczne dimery!'
    text: 'Dwie cząsteczki kwasu octowego spinają się **dwoma** wiązaniami wodorowymi naraz: atom H grupy $-\text{OH}$ jednej cząsteczki trafia na tlen grupy $\text{C}=\text{O}$ drugiej – i odwrotnie. Powstają pary (dimery). Rozerwanie takich par wymaga jeszcze więcej energii – stąd $T_w = 118\,^\circ\text{C}$.'
    state: { substancja: kwas, temperatura: 20, ladunki: true }
    focus: wiazanie-wodorowe
  - title: 'Wrzenie nie rozrywa cząsteczek'
    text: 'W $130\,^\circ\text{C}$ kwas octowy jest gazem. Wiązania kowalencyjne wewnątrz cząsteczek pozostają nienaruszone. Model rozrywa wszystkie mostki, ale w prawdziwej parze kwasu octowego tuż nad temperaturą wrzenia wiele dimerów jeszcze przetrwa – stąd uwaga o fazie gazowej w tekście wyżej.'
    state: { substancja: kwas, temperatura: 130, ladunki: true }
  - title: 'Twoja kolej'
    text: 'Ustaw temperaturę na $105\,^\circ\text{C}$ i przełączaj wszystkie trzy substancje. Które z nich są już gazami, a która nadal jest cieczą?'
    state: { substancja: kwas, temperatura: 105, ladunki: true }
parts:
  - id: czasteczka
    name: 'Cząsteczka związku organicznego'
    text: 'Szare kulki to atomy węgla z przyłączonymi atomami wodoru, czerwone – tlen, jasne – wodór grupy $-\text{OH}$.'
  - id: grupa-oh
    name: 'Polarna grupa –OH'
    text: 'Silnie spolaryzowane wiązanie $\text{O}^{\delta-}-\text{H}^{\delta+}$ umożliwia tworzenie wiązań wodorowych.'
  - id: wiazanie-wodorowe
    name: 'Wiązanie wodorowe'
    text: 'W kwasie octowym dwie sąsiednie cząsteczki tworzą aż dwa równoległe mostki wodorowe (dimer).'
  - id: termometr
    name: 'Skala temperatury wrzenia'
    text: 'Porównanie temperatur wrzenia dla $M = 60\ \text{g/mol}$: ester $32\,^\circ\text{C}$, alkohol $97\,^\circ\text{C}$, kwas $118\,^\circ\text{C}$.'
  - id: odczyty
    name: 'Parametry substancji'
    text: 'Masa cząsteczkowa, liczba grup polarnych i liczba widocznych oddziaływań międzycząsteczkowych.'
```

Rozpuszczalność kwasów karboksylowych w wodzie wynika z rywalizacji dwóch fragmentów cząsteczki:
- **hydrofilowej grupy $-\text{COOH}$** (tworzącej wiązania wodorowe z wodą),
- **hydrofobowego łańcucha węglowodorowego $\text{R}-$**.

Kwasy od $\text{C}_1$ do $\text{C}_4$ (mrówkowy, octowy, propanowy, masłowy) mieszają się z wodą w każdym stosunku; począwszy od kwasu pentanowego rozpuszczalność gwałtownie maleje, a wyższe kwasy tłuszczowe (oraz kwas benzoesowy w zimnej wodzie) są praktycznie nierozpuszczalne w wodzie.

## Metody otrzymywania kwasów karboksylowych

Na poziomie rozszerzonym musisz pewnie zapisywać cztery główne drogi syntezy kwasów karboksylowych:

1. **Utlenianie alkoholi pierwszorzędowych silnymi utleniaczami** ($\text{KMnO}_4/\text{H}_2\text{SO}_4$ lub $\text{K}_2\text{Cr}_2\text{O}_7/\text{H}_2\text{SO}_4$ na gorąco):

$$
5\text{CH}_3\text{CH}_2\text{OH} + 4\text{MnO}_4^- + 12\text{H}^+ \xrightarrow{T} 5\text{CH}_3\text{COOH} + 4\text{Mn}^{2+} + 11\text{H}_2\text{O}
$$

2. **Utlenianie aldehydów** (tlenem z powietrza w obecności katalizatora, zakwaszonym $\text{KMnO}_4$, albo w próbach Tollensa i Trommera, po których zakwasza się powstałą sól):

$$
2\text{CH}_3\text{CHO} + \text{O}_2 \xrightarrow{\text{kat.},\ T} 2\text{CH}_3\text{COOH}
$$

3. **Fermentacja octowa etanolu** (utlenianie tlenem z powietrza z udziałem enzymów bakterii *Acetobacter* – tak powstaje ocet spirytusowy i winny):

$$
\text{CH}_3\text{CH}_2\text{OH} + \text{O}_2 \xrightarrow{\text{bakterie octowe}} \text{CH}_3\text{COOH} + \text{H}_2\text{O}
$$

4. **Utlenianie alkilobenzenów (np. toluenu) do kwasu benzoesowego** – silny utleniacz ($\text{KMnO}_4/\text{H}_2\text{SO}_4$ na gorąco) utlenia łańcuch boczny przyłączony do pierścienia benzenowego (o ile atom węgla przy pierścieniu ma choć jeden atom $\text{H}$), pozostawiając sam aromatyczny pierścień nienaruszony:

$$
5\text{C}_6\text{H}_5\text{CH}_3 + 6\text{MnO}_4^- + 18\text{H}^+ \xrightarrow{T} 5\text{C}_6\text{H}_5\text{COOH} + 6\text{Mn}^{2+} + 14\text{H}_2\text{O}
$$

Ponadto kwasy karboksylowe można otrzymać przez hydrolizę estrów oraz przez wypieranie ich z soli za pomocą mocniejszych kwasów mineralnych (np. $\text{C}_6\text{H}_5\text{COONa} + \text{HCl} \rightarrow \text{C}_6\text{H}_5\text{COOH}\downarrow + \text{NaCl}$).

## Dysocjacja elektrolityczna i porównywanie mocy kwasów

Rozpuszczalne w wodzie kwasy karboksylowe są na ogół **elektrolitami słabymi** (wyjątkiem są m.in. silnie halogenowane kwasy, jak $\text{CCl}_3\text{COOH}$). W ujęciu teorii Brønsteda-Lowry'ego przekazują proton cząsteczce wody:

$$
\text{CH}_3\text{COOH} + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}_3\text{O}^+
$$

Nazwę anionu tworzysz z nazwy kwasu, dodając końcówkę **`-an`** (np. $\text{HCOO}^-$ – anion metanianowy / mrówczanowy, $\text{CH}_3\text{COO}^-$ – anion etanianowy / octanowy, $\text{C}_6\text{H}_5\text{COO}^-$ – anion benzoesanowy). Kwasy dikarboksylowe, np. kwas szczawiowy, dysocjują **dwustopniowo**:

$$
\begin{aligned}
\text{HOOC}-\text{COOH} + \text{H}_2\text{O} &\rightleftharpoons \text{HOOC}-\text{COO}^- + \text{H}_3\text{O}^+ \quad (K_{a1} = 5{,}6 \cdot 10^{-2}) \\
\text{HOOC}-\text{COO}^- + \text{H}_2\text{O} &\rightleftharpoons ^-\text{OOC}-\text{COO}^- + \text{H}_3\text{O}^+ \quad (K_{a2} = 5{,}4 \cdot 10^{-5})
\end{aligned}
$$

Miarą mocy kwasu w roztworze wodnym (w stałej temperaturze $25\,^\circ\text{C}$) jest **stała dysocjacji kwasowej $K_a$** – im większa wartość $K_a$ (czyli mniejsze $\text{p}K_a = -\log K_a$), tym mocniejszy kwas:

$$
K_a = \frac{[\text{RCOO}^-]\cdot[\text{H}_3\text{O}^+]}{[\text{RCOOH}]} = \frac{c_0 \cdot \alpha^2}{1 - \alpha}
$$

### Co decyduje o mocy kwasu karboksylowego? Efekt indukcyjny

Zanim nazwiesz to zjawisko, zobacz, co atomy chloru robią z cząsteczką kwasu octowego i ile cząsteczek oddaje proton w roztworze.

```scene
model: chemia/kwasy-karboksylowe-efekt-indukcyjny
title: Podstawnik a moc kwasu karboksylowego
caption: 'Niebieskie groty na wiązaniach pokazują, w którą stronę przesuwa się gęstość elektronowa (ich wielkość jest umowna). Kropki to 100 cząsteczek kwasu w roztworze o stężeniu 0,10 mol/dm³ – zapełnione oddały proton. Stopień dysocjacji i pH są liczone ze stałej dysocjacji tak jak w przykładzie 2 niżej.'
height: 500
markers: false
params: { kwas: octowy }
controls:
  - id: kwas
    label: Kwas
    type: choice
    options:
      - { value: mrowkowy, label: 'HCOOH' }
      - { value: octowy, label: 'CH₃COOH' }
      - { value: propanowy, label: 'C₂H₅COOH' }
      - { value: chlorooctowy, label: 'CH₂ClCOOH' }
      - { value: dichlorooctowy, label: 'CHCl₂COOH' }
      - { value: trichlorooctowy, label: 'CCl₃COOH' }
      - { value: 2-chlorobutanowy, label: 'kwas 2-chlorobutanowy' }
      - { value: 4-chlorobutanowy, label: 'kwas 4-chlorobutanowy' }
steps:
  - title: Kwas octowy – punkt odniesienia
    text: 'W roztworze o stężeniu $0{,}10\ \text{mol/dm}^3$ proton oddaje tylko około $1$ cząsteczka na $100$ ($\alpha = 1{,}34\%$). Grot na wiązaniu $\text{C}-\text{C}$ wskazuje, że grupa $-\text{CH}_3$ lekko przesuwa gęstość elektronową w stronę grupy $-\text{COOH}$.'
    state: { kwas: octowy }
  - title: Jeden atom chloru
    text: 'Chlor jest bardziej elektroujemny od węgla. Przyciąga elektrony wiązania $\text{C}-\text{Cl}$, a za nimi – coraz słabiej – elektrony kolejnych wiązań $\sigma$, aż do grupy $-\text{COOH}$. Wiązanie $\text{O}-\text{H}$ jest silniej spolaryzowane, a ładunek ujemny powstającego anionu rozkłada się na większy fragment cząsteczki. Stała $K_a$ rośnie ok. $78$ razy, a $\alpha$ – z $1{,}34\%$ do $11{,}2\%$.'
    state: { kwas: chlorooctowy }
  - title: Trzy atomy chloru
    text: 'Każdy kolejny atom chloru dokłada swoje przyciąganie. W kwasie trichlorooctowym proton oddaje około $75$ cząsteczek na $100$ – kwas zachowuje się prawie jak mocny kwas nieorganiczny, a jego $K_a$ jest ponad $12$ tysięcy razy większa niż kwasu octowego.'
    state: { kwas: trichlorooctowy }
  - title: Chlor tuż przy grupie –COOH
    text: 'W kwasie 2-chlorobutanowym atom chloru jest przy węglu sąsiadującym z grupą karboksylową. Efekt jest prawie taki sam jak w kwasie chlorooctowym: $K_a$ ok. $93$ razy większa niż kwasu butanowego.'
    state: { kwas: 2-chlorobutanowy }
  - title: Ten sam chlor trzy wiązania dalej
    text: 'W kwasie 4-chlorobutanowym chlor dzielą od grupy $-\text{COOH}$ trzy wiązania. Groty maleją z każdym wiązaniem i do grupy karboksylowej dociera niewiele – $K_a$ jest tylko dwa razy większa niż kwasu butanowego.'
    state: { kwas: 4-chlorobutanowy }
  - title: Grupy alkilowe działają odwrotnie
    text: 'W kwasie propanowym grupa etylowa przesuwa gęstość elektronową w stronę grupy $-\text{COOH}$ – wiązanie $\text{O}-\text{H}$ jest słabiej spolaryzowane. Dlatego $K_a$ maleje: kwas propanowy jest słabszy od octowego, a ten od mrówkowego, który grupy alkilowej nie ma wcale.'
    state: { kwas: propanowy }
  - title: Twoja kolej
    text: 'Zanim wybierzesz $\text{CHCl}_2\text{COOH}$, przewidź: ile cząsteczek na $100$ odda proton – bliżej $11$ czy bliżej $75$? Sprawdź, a potem porównaj kwas mrówkowy z octowym.'
    state: { kwas: chlorooctowy }
parts:
  - id: czasteczka
    name: Wzór strukturalny
    text: 'Wszystkie atomy cząsteczki: węgiel grafitowy, tlen czerwony, wodór jasny, chlor zielony.'
  - id: podstawnik
    name: Atomy chloru
    text: 'Podstawnik silnie elektroujemny – przyciąga elektrony wiązań σ (efekt $-I$).'
  - id: grupa-karboksylowa
    name: Grupa karboksylowa
    text: 'Tu odchodzi proton: im silniej spolaryzowane wiązanie $\text{O}-\text{H}$ i im trwalszy anion $\text{RCOO}^-$, tym mocniejszy kwas.'
  - id: przesuniecie
    name: Przesunięcie gęstości elektronowej
    text: 'Groty wskazują kierunek przesunięcia elektronów wiązań σ. Efekt indukcyjny słabnie z każdym kolejnym wiązaniem.'
  - id: roztwor
    name: 100 cząsteczek w roztworze
    text: 'Zapełnione kropki to cząsteczki, które oddały proton cząsteczce wody ($\text{RCOO}^- + \text{H}_3\text{O}^+$).'
  - id: liczby
    name: Stała dysocjacji, α i pH
    text: 'Gdy $c_0/K_a \ge 400$, scena liczy $[\text{H}_3\text{O}^+] = \sqrt{K_a c_0}$; w przeciwnym razie rozwiązuje równanie kwadratowe – tak jak w przykładzie 2.'
  - id: skala
    name: Skala stałej dysocjacji
    text: 'Oś logarytmiczna: każda podziałka to dziesięć razy większa $K_a$. Szary znacznik – kwas octowy (dla pochodnych kwasu butanowego – kwas butanowy).'
```

Kwas jest tym mocniejszy, im łatwiej odrywa się proton $\text{H}^+$ z wiązania $\text{O}-\text{H}$ oraz im lepiej rozproszony (ustabilizowany) jest ładunek ujemny w anionie $\text{R}-\text{COO}^-$. Decyduje o tym **efekt indukcyjny** podstawników przyłączonych do grupy $-\text{COOH}$:

1. **Grupy alkilowe (efekt $+I$, elektronodonorowy):** łańcuch węglowodorowy „dopycha” gęstość elektronową w stronę grupy karboksylowej. Zmniejsza to polaryzację wiązania $\text{O}-\text{H}$ i zwiększa gęstość ładunku ujemnego w anionie $\text{R}-\text{COO}^-$ (destabilizuje go). Dlatego wraz z wydłużaniem łańcucha moc kwasu **maleje**: $\text{HCOOH} > \text{CH}_3\text{COOH} > \text{CH}_3\text{CH}_2\text{COOH}$.
2. **Podstawniki silnie elektroujemne (efekt $-I$, elektronoakceptorowy):** atomy fluorowców ($\text{F}$, $\text{Cl}$, $\text{Br}$) lub grupa nitrowa ($-\text{NO}_2$) silnie przyciągają gęstość elektronową ku sobie wzdłuż wiązań $\sigma$. Zwiększa to polaryzację wiązania $\text{O}-\text{H}$ (proton łatwiej odchodzi) i rozprasza ładunek ujemny w anionie (stabilizuje go). Moc kwasu **rośnie tym bardziej**, im:
   - wyższa elektroujemność podstawnika ($\text{F} > \text{Cl} > \text{Br} > \text{I}$),
   - większa liczba podstawników elektroujemnych ($\text{CCl}_3\text{COOH} > \text{CHCl}_2\text{COOH} > \text{CH}_2\text{ClCOOH} > \text{CH}_3\text{COOH}$),
   - bliżej grupy $-\text{COOH}$ znajduje się podstawnik (kwas 2-chlorobutanowy jest znacznie mocniejszy niż 4-chlorobutanowy, bo efekt indukcyjny szybko słabnie z odległością!).

| Kwas | Wzór | Stała dysocjacji $K_a$ ($25\,^\circ\text{C}$, tablice CKE) | Porównanie mocy |
| :--- | :--- | :--- | :--- |
| Kwas trichlorooctowy | $\text{CCl}_3\text{COOH}$ | $2{,}2 \cdot 10^{-1}$ | najsilniejszy w tym zestawieniu (3 atomy $\text{Cl}$, silny efekt $-I$) |
| Kwas chlorooctowy | $\text{CH}_2\text{ClCOOH}$ | $1{,}4 \cdot 10^{-3}$ | ok. $78\times$ mocniejszy niż octowy |
| Kwas mrówkowy | $\text{HCOOH}$ | $1{,}8 \cdot 10^{-4}$ | $10\times$ mocniejszy niż octowy (brak grupy alkilowej $+I$) |
| Kwas benzoesowy | $\text{C}_6\text{H}_5\text{COOH}$ | $6{,}3 \cdot 10^{-5}$ | mocniejszy niż octowy (pierścień fenylowy z węglami $\text{sp}^2$ słabo wyciąga elektrony) |
| Kwas octowy | $\text{CH}_3\text{COOH}$ | $1{,}8 \cdot 10^{-5}$ | typowy słaby kwas organiczny |
| Kwas propanowy | $\text{CH}_3\text{CH}_2\text{COOH}$ | $1{,}3 \cdot 10^{-5}$ | słabszy od octowego (dłuższy łańcuch $+I$) |
| Kwas węglowy ($K_{a1}$) | $\text{H}_2\text{CO}_3$ | $4{,}5 \cdot 10^{-7}$ | słabszy od wszystkich powyższych kwasów karboksylowych! |
| Fenol | $\text{C}_6\text{H}_5\text{OH}$ | $1{,}3 \cdot 10^{-10}$ | znacznie słabszy nawet od $\text{H}_2\text{CO}_3$ |

**Obowiązkowe doświadczenie: doświadczalne porównywanie mocy kwasów.** Moc dwóch kwasów można porównać w laboratorium na dwa sposoby:
- mierząc pH (lub barwę uniwersalnego papierka / oranżu metylowego) w **równomolowych** roztworach obu kwasów – niższe pH oznacza mocniejszy kwas;
- wykorzystując **reakcję wypierania słabszego kwasu z jego soli**: mocniejszy kwas wypiera słabszy z jego soli. Przykładowo kwas octowy w reakcji z $\text{NaHCO}_3$ powoduje burzliwe wydzielanie pęcherzyków $\text{CO}_2$ (dowód, że $\text{CH}_3\text{COOH}$ jest mocniejszy niż $\text{H}_2\text{CO}_3$), a kwas solny ($\text{HCl}$) wypiera słabszy, słabo rozpuszczalny kwas benzoesowy z wodnego roztworu benzoesanu sodu w postaci białego osadu ($\text{C}_6\text{H}_5\text{COO}^- + \text{H}^+ \rightarrow \text{C}_6\text{H}_5\text{COOH}\downarrow$).

## Wyjątkowe właściwości redukujące kwasu mrówkowego

Przyjrzyj się uważnie wzorowi strukturalnemu kwasu mrówkowego:

$$
\text{H}-\overset{\text{O}}{\overset{\parallel}{\text{C}}}-\text{OH}
$$

Po prawej stronie widać grupę karboksylową $-\text{COOH}$, ale po lewej – ukrytą **grupę aldehydową $\text{H}-\text{C}(=\text{O})-$**! Stopień utlenienia atomu węgla w kwasie mrówkowym wynosi **$+2$** (a nie $+3$, jak w grupie $-\text{COOH}$ kwasu octowego czy benzoesowego). Dlatego **kwas mrówkowy jako jedyny kwas monokarboksylowy ma silne właściwości redukujące**:

1. **Daje dodatnią próbę Tollensa** (lustro srebrowe w środowisku zasadowym – węgiel utlenia się z $+2$ do $+4$ w $\text{CO}_3^{2-}$):

$$
\text{HCOOH} + 2[\text{Ag(NH}_3)_2]^+ + 4\text{OH}^- \xrightarrow{T} \text{CO}_3^{2-} + 2\text{Ag}\downarrow + 4\text{NH}_3 + 3\text{H}_2\text{O}
$$

2. **Daje dodatnią próbę Trommera** (ceglastoczerwony osad $\text{Cu}_2\text{O}$ na gorąco w środowisku zasadowym):

$$
\text{HCOOH} + 2\text{Cu(OH)}_2 + 2\text{OH}^- \xrightarrow{T} \text{CO}_3^{2-} + \text{Cu}_2\text{O}\downarrow + 4\text{H}_2\text{O}
$$

3. **Odbarwia zakwaszony wodny roztwór manganianu(VII) potasu** z wydzieleniem pęcherzyków $\text{CO}_2$ (to szybka metoda odróżnienia $\text{HCOOH}$ od $\text{CH}_3\text{COOH}$, który nie reaguje z $\text{KMnO}_4/\text{H}^+$!):

$$
5\text{HCOOH} + 2\text{MnO}_4^- + 6\text{H}^+ \longrightarrow 5\text{CO}_2\uparrow + 2\text{Mn}^{2+} + 8\text{H}_2\text{O}
$$

```callout
kind: zapamietaj
title: 'Jak odróżnić kwas mrówkowy od kwasu octowego na maturze?'
text: 'Wystarczy dodać **zakwaszony roztwór $\text{KMnO}_4$** (fioletowy roztwór odbarwi się i wydzielą się pęcherzyki $\text{CO}_2$ wyłącznie w probówce z $\text{HCOOH}$) albo wykonać **próbę Tollensa lub Trommera** (tylko $\text{HCOOH}$ da wynik dodatni – pamiętaj o neutralizacji nadmiarem zasady przed próbą!).'
```

## Wyprowadzenia i przykłady maturalne

```derivation
title: 'Przykład 1 – Bilans elektronowo-jonowy utleniania toluenu do kwasu benzoesowego'
task: '\text{C}_6\text{H}_5\text{CH}_3 + \text{MnO}_4^- + \text{H}^+ \xrightarrow{T} \text{C}_6\text{H}_5\text{COOH} + \text{Mn}^{2+} + \text{H}_2\text{O}'
idea: 'Ustal stopień utlenienia atomu węgla w grupie $-\text{CH}_3$ ($-3$) oraz w grupie $-\text{COOH}$ ($+3$) – różnica to aż $6$ elektronów na cząsteczkę toluenu!'
steps:
  - label: 'Półreakcja utleniania toluenu'
    text: 'Węgiel grupy metylowej zmienia stopień utlenienia z $-3$ na $+3$, oddając $6\ \text{e}^-$. Dodajemy $2\text{H}_2\text{O}$ po lewej (bilans tlenu) i $6\text{H}^+$ po prawej (bilans wodoru i ładunku):'
    eq: '\text{C}_6\text{H}_5\text{CH}_3 + 2\text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_5\text{COOH} + 6\text{H}^+ + 6\text{e}^-'
    op: 'Zapisujemy półreakcję redukcji jonów $\text{MnO}_4^-$ w środowisku kwasowym'
  - eq: '\text{MnO}_4^- + 8\text{H}^+ + 5\text{e}^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}'
    op: 'Wyrównujemy liczbę elektronów: $\text{NWW}(6, 5) = 30$ (mnożymy pierwsze równanie przez $5$, drugie przez $6$)'
    why: 'W toluenie utlenia się wyłącznie atom węgla grupy metylowej; atomy węgla pierścienia benzenowego nie zmieniają stopni utlenienia.'
  - eq: '5\text{C}_6\text{H}_5\text{CH}_3 + 10\text{H}_2\text{O} + 6\text{MnO}_4^- + 48\text{H}^+ \longrightarrow 5\text{C}_6\text{H}_5\text{COOH} + 30\text{H}^+ + 6\text{Mn}^{2+} + 24\text{H}_2\text{O}'
    op: 'Skracamy powtarzające się jony $\text{H}^+$ i cząsteczki $\text{H}_2\text{O}$ po obu stronach'
  - eq: '5\text{C}_6\text{H}_5\text{CH}_3 + 6\text{MnO}_4^- + 18\text{H}^+ \xrightarrow{T} 5\text{C}_6\text{H}_5\text{COOH} + 6\text{Mn}^{2+} + 14\text{H}_2\text{O}'
final: '5\text{C}_6\text{H}_5\text{CH}_3 + 6\text{MnO}_4^- + 18\text{H}^+ \xrightarrow{T} 5\text{C}_6\text{H}_5\text{COOH} + 6\text{Mn}^{2+} + 14\text{H}_2\text{O}'
result: 'Bilans ładunku: lewa strona $-6 + 18 = +12$, prawa strona $6 \cdot (+2) = +12$. Bilans atomów tlenu: $24 = 10 + 14$.'
```

```derivation
title: 'Przykład 2 – Obliczenie pH i stopnia dysocjacji kwasu octowego i chlorooctowego'
intro: 'Oblicz stopień dysocjacji $\alpha$ oraz pH wodnych roztworów o stężeniu $c_0 = 0{,}10\ \text{mol/dm}^3$ w $25\,^\circ\text{C}$ dla: (a) kwasu octowego ($K_a = 1{,}8 \cdot 10^{-5}$) oraz (b) kwasu chlorooctowego ($K_a = 1{,}4 \cdot 10^{-3}$).'
parts:
  - label: 'a) Kwas octowy (CH₃COOH, Ka = 1,8 · 10⁻⁵)'
    task: '\text{pH},\ \alpha =\ ? \quad \text{dla}\ c_0 = 0{,}10\ \text{mol/dm}^3,\ K_a = 1{,}8 \cdot 10^{-5}'
    idea: 'Sprawdź warunek uproszczenia $c_0 / K_a \ge 400$ – tutaj jest spełniony, więc możesz użyć prostego wzoru $\alpha = \sqrt{K_a / c_0}$.'
    steps:
      - eq: '\frac{c_0}{K_a} = \frac{0{,}10}{1{,}8 \cdot 10^{-5}} \approx 5556 > 400'
        op: 'Warunek spełniony ($1 - \alpha \approx 1$), obliczamy $[\text{H}_3\text{O}^+]$'
      - eq: '[\text{H}_3\text{O}^+] = \sqrt{K_a \cdot c_0} = \sqrt{1{,}8 \cdot 10^{-5} \cdot 0{,}10} = \sqrt{1{,}8 \cdot 10^{-6}} \approx 1{,}34 \cdot 10^{-3}\ \text{mol/dm}^3'
        op: 'Obliczamy stopień dysocjacji $\alpha$ oraz pH'
      - eq: '\alpha = \frac{1{,}34 \cdot 10^{-3}\ \text{mol/dm}^3}{0{,}10\ \text{mol/dm}^3} \cdot 100\% = 1{,}34\%, \qquad \text{pH} = -\log(1{,}34 \cdot 10^{-3}) \approx 2{,}87'
    final: '\alpha = 1{,}34\%, \quad \text{pH} = 2{,}87'
  - label: 'b) Kwas chlorooctowy (CH₂ClCOOH, Ka = 1,4 · 10⁻³)'
    task: '\text{pH},\ \alpha =\ ? \quad \text{dla}\ c_0 = 0{,}10\ \text{mol/dm}^3,\ K_a = 1{,}4 \cdot 10^{-3}'
    idea: 'Tutaj $c_0 / K_a < 400$, więc NIE wolno pominąć $-x$ w mianowniku – rozwiąż pełne równanie kwadratowe!'
    steps:
      - eq: '\frac{c_0}{K_a} = \frac{0{,}10}{1{,}4 \cdot 10^{-3}} \approx 71{,}4 < 400'
        op: 'Układamy pełne wyrażenie na $K_a$, oznaczając $x = [\text{H}_3\text{O}^+]$'
        why: 'Zastosowanie wzoru uproszczonego dałoby wynik zawyżony (błąd ok. $6\%$), ponieważ kwas chlorooctowy jest wyraźnie mocniejszy od octowego.'
      - eq: '1{,}4 \cdot 10^{-3} = \frac{x^2}{0{,}10 - x} \implies x^2 + 1{,}4 \cdot 10^{-3} x - 1{,}4 \cdot 10^{-4} = 0'
        op: 'Obliczamy wyróżnik $\Delta$ i dodatni pierwiastek $x$'
      - eq: '\Delta = (1{,}4 \cdot 10^{-3})^2 + 4 \cdot 1{,}4 \cdot 10^{-4} = 5{,}6196 \cdot 10^{-4}, \qquad \sqrt{\Delta} \approx 2{,}371 \cdot 10^{-2}'
        op: 'Wyznaczamy stężenie jonów $\text{H}_3\text{O}^+$'
      - eq: 'x = \frac{-1{,}4 \cdot 10^{-3} + 2{,}371 \cdot 10^{-2}}{2} \approx 1{,}12 \cdot 10^{-2}\ \text{mol/dm}^3'
        op: 'Wyznaczamy stopień dysocjacji i pH'
      - eq: '\alpha = \frac{1{,}12 \cdot 10^{-2}}{0{,}10} \cdot 100\% = 11{,}2\%, \qquad \text{pH} = -\log(1{,}12 \cdot 10^{-2}) \approx 1{,}95'
    final: '\alpha = 11{,}2\%, \quad \text{pH} = 1{,}95'
result: 'Jeden atom chloru (efekt $-I$) podniósł stopień dysocjacji z $1{,}34\%$ aż do $11{,}2\%$ i obniżył pH niemal o całą jednostkę (z $2{,}87$ do $1{,}95$).'
```

```derivation
title: 'Przykład 3 – Stechiometria utleniania kwasu mrówkowego przez KMnO₄'
intro: 'Próbkę roztworu kwasu mrówkowego utleniono całkowicie w środowisku kwasowym za pomocą $40{,}0\ \text{cm}^3$ roztworu $\text{KMnO}_4$ o stężeniu $0{,}10\ \text{mol/dm}^3$. Oblicz masę kwasu mrówkowego w próbce oraz objętość wydzielonego $\text{CO}_2$ w warunkach normalnych.'
task: 'm(\text{HCOOH}),\ V(\text{CO}_2) =\ ? \quad \text{dla}\ V(\text{KMnO}_4) = 40{,}0\ \text{cm}^3,\ c = 0{,}10\ \text{mol/dm}^3'
idea: 'Z równania $5\text{HCOOH} + 2\text{MnO}_4^- + 6\text{H}^+ \rightarrow 5\text{CO}_2\uparrow + 2\text{Mn}^{2+} + 8\text{H}_2\text{O}$ odczytaj stosunek $n(\text{HCOOH}) : n(\text{MnO}_4^-) = 5 : 2$.'
steps:
  - eq: 'n(\text{MnO}_4^-) = 0{,}10\ \text{mol/dm}^3 \cdot 0{,}040\ \text{dm}^3 = 0{,}0040\ \text{mol}'
    op: 'Z proporcji stechiometrycznej wyznaczamy liczbę moli $\text{HCOOH}$ oraz $\text{CO}_2$'
  - eq: 'n(\text{HCOOH}) = n(\text{CO}_2) = \frac{5}{2} \cdot 0{,}0040\ \text{mol} = 0{,}010\ \text{mol}'
    op: 'Obliczamy masę kwasu mrówkowego ($M(\text{HCOOH}) = 46\ \text{g/mol}$)'
  - eq: 'm(\text{HCOOH}) = 0{,}010\ \text{mol} \cdot 46\ \text{g/mol} = 0{,}46\ \text{g}'
    op: 'Obliczamy objętość $\text{CO}_2$ w warunkach normalnych ($V_m = 22{,}4\ \text{dm}^3/\text{mol}$)'
  - eq: 'V(\text{CO}_2) = 0{,}010\ \text{mol} \cdot 22{,}4\ \text{dm}^3/\text{mol} = 0{,}224\ \text{dm}^3 = 224\ \text{cm}^3'
final: 'm(\text{HCOOH}) = 0{,}46\ \text{g}, \quad V(\text{CO}_2) = 224\ \text{cm}^3'
```

## Ćwiczenia do samodzielnego rozwiązania

```reveal
title: 'Ćwiczenie 1 – Uzasadnienie różnicy mocy trzech kwasów'
prompt: 'Uszereguj kwasy: kwas 2-chlorobutanowy, kwas 3-chlorobutanowy oraz kwas butanowy w kolejności rosnącej mocy kwasowej i krótko uzasadnij tę kolejność.'
hint: 'Zastanów się, jak silny jest efekt indukcyjny $-I$ atomu chloru w zależności od jego odległości od grupy $-\text{COOH}$.'
answer: |
  Kolejność rosnącej mocy kwasowej:
  **kwas butanowy < kwas 3-chlorobutanowy < kwas 2-chlorobutanowy**.

  **Uzasadnienie:** Atom chloru jako pierwiastek silnie elektroujemny wywołuje ujemny efekt indukcyjny ($-I$), odciągając gęstość elektronową od grupy karboksylowej, co ułatwia odszczepienie protonu i stabilizuje anion karboksylanowy. Efekt indukcyjny przenosi się wzdłuż wiązań $\sigma$ i szybko słabnie wraz z odległością, dlatego atom chloru w położeniu $\text{C2}$ (bezpośrednio przy grupie $-\text{COOH}$) wzmacnia kwas znacznie silniej niż w położeniu $\text{C3}$. Kwas butanowy nie zawiera chloru, więc jest najsłabszy.
```

```reveal
title: 'Ćwiczenie 2 – Wyznaczanie stałej dysocjacji z pomiaru pH'
prompt: 'Wodny roztwór kwasu mrówkowego o stężeniu $0{,}20\ \text{mol/dm}^3$ ma w temperaturze $25\,^\circ\text{C}$ wartość $\text{pH} = 2{,}22$. Oblicz stałą dysocjacji $K_a$ kwasu mrówkowego na podstawie tego pomiaru (przyjmij $10^{-2{,}22} \approx 6{,}0 \cdot 10^{-3}$).'
hint: 'Z wartości pH wyznacz $[\text{H}_3\text{O}^+] = [\text{HCOO}^-]$, a stężenie niezdysocjowanego kwasu oblicz jako $c_0 - [\text{H}_3\text{O}^+]$.'
idea: 'Podstaw równowagowe stężenia wszystkich drobin bezpośrednio do wyrażenia na $K_a$.'
steps:
  - eq: '[\text{H}_3\text{O}^+] = [\text{HCOO}^-] = 10^{-2{,}22} \approx 6{,}0 \cdot 10^{-3}\ \text{mol/dm}^3'
    op: 'Obliczamy równowagowe stężenie niezdysocjowanych cząsteczek $\text{HCOOH}$'
  - eq: '[\text{HCOOH}] = 0{,}20\ \text{mol/dm}^3 - 0{,}0060\ \text{mol/dm}^3 = 0{,}194\ \text{mol/dm}^3'
    op: 'Obliczamy stałą dysocjacji $K_a$'
  - eq: 'K_a = \frac{(6{,}0 \cdot 10^{-3})^2}{0{,}194} = \frac{3{,}6 \cdot 10^{-5}}{0{,}194} \approx 1{,}86 \cdot 10^{-4}'
final: 'K_a \approx 1{,}9 \cdot 10^{-4}'
result: 'Wynik jest zgodny z wartością tablicową CKE ($1{,}8 \cdot 10^{-4}$).'
```

```reveal
title: 'Ćwiczenie 3 – Bilans próby Trommera dla kwasu mrówkowego'
prompt: 'Zapisz zbilansowane równanie jonowe próby Trommera dla kwasu mrówkowego w środowisku zasadowym (nadmiar $\text{OH}^-$), pamiętając o utlenieniu węgla aż do anionu $\text{CO}_3^{2-}$.'
hint: 'Kwas mrówkowy oddaje $2\ \text{e}^-$ (węgiel $+2 \to +4$), a dwie jednostki $\text{Cu(OH)}_2$ przyjmują $2\ \text{e}^-$, tworząc $1\ \text{Cu}_2\text{O}$.'
idea: 'Dobierz liczbę jonów $\text{OH}^-$ po lewej tak, aby zgadzał się ładunek z $\text{CO}_3^{2-}$ po prawej, a potem zbilansuj wodę.'
steps:
  - label: 'Półreakcja utleniania kwasu mrówkowego'
    eq: '\text{HCOOH} + 4\text{OH}^- \longrightarrow \text{CO}_3^{2-} + 3\text{H}_2\text{O} + 2\text{e}^-'
    op: 'Półreakcja redukcji $\text{Cu(OH)}_2$'
  - eq: '2\text{Cu(OH)}_2 + 2\text{e}^- \longrightarrow \text{Cu}_2\text{O}\downarrow + 2\text{OH}^- + \text{H}_2\text{O}'
    op: 'Sumujemy obie półreakcje i skracamy $2\text{OH}^-$ oraz $2\text{e}^-$'
  - eq: '\text{HCOOH} + 2\text{Cu(OH)}_2 + 2\text{OH}^- \xrightarrow{T} \text{CO}_3^{2-} + \text{Cu}_2\text{O}\downarrow + 4\text{H}_2\text{O}'
final: '\text{HCOOH} + 2\text{Cu(OH)}_2 + 2\text{OH}^- \xrightarrow{T} \text{CO}_3^{2-} + \text{Cu}_2\text{O}\downarrow + 4\text{H}_2\text{O}'
```

```order
title: 'Ułóż związki od NAJMOCNIEJSZEGO do NAJSŁABSZEGO kwasu (w 25 °C)'
task: 'Przesuń wzory tak, aby u góry znalazł się kwas o największej stałej $K_a$, a na dole najsłabszy kwas.'
items:
  - '$\text{CCl}_3\text{COOH}$ (kwas trichlorooctowy)'
  - '$\text{CH}_2\text{ClCOOH}$ (kwas chlorooctowy)'
  - '$\text{HCOOH}$ (kwas mrówkowy)'
  - '$\text{CH}_3\text{COOH}$ (kwas octowy)'
  - '$\text{H}_2\text{CO}_3$ (kwas węglowy)'
  - '$\text{C}_6\text{H}_5\text{OH}$ (fenol)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – budowa, otrzymywanie i moc kwasów karboksylowych'
questions:
  - question: 'Dlaczego temperatura wrzenia kwasu octowego ($118\,^\circ\text{C}$) jest wyższa niż temperatura wrzenia propan-1-olu ($97\,^\circ\text{C}$), mimo identycznej masy molowej ($60\ \text{g/mol}$)?'
    options:
      - text: 'Kwas octowy ma większą gęstość, co bezpośrednio podnosi temperaturę wrzenia.'
        feedback: 'Gęstość sama w sobie nie jest przyczyną – wspólną przyczyną obu zjawisk są oddziaływania międzycząsteczkowe.'
      - text: 'Cząsteczki kwasu octowego tworzą trwałe cykliczne dimery połączone jednocześnie dwoma silnymi wiązaniami wodorowymi.'
        correct: true
      - text: 'Kwas octowy w stanie ciekłym ulega całkowitej dysocjacji na jony.'
        feedback: 'Bezwodny kwas octowy (lodowaty) prawie wcale nie przewodzi prądu – budują go obojętne cząsteczki tworzące dimery.'
      - text: 'Propan-1-ol nie tworzy wiązań wodorowych.'
        feedback: 'Alkohole tworzą wiązania wodorowe, jednak słabsze i nie w postaci tak trwałych cyklicznych dimerów jak kwasy karboksylowe.'
    explanation: 'Każda para cząsteczek kwasu karboksylowego spina się dwoma wiązaniami wodorowymi w cykliczny dimer, co wymaga dostarczenia znacznie większej energii do odparowania cieczy.'
  - question: 'Który z poniższych kwasów ma w $25\,^\circ\text{C}$ najmniejszą wartość $\text{pH}$ w roztworze o stężeniu $0{,}05\ \text{mol/dm}^3$?'
    options:
      - text: '$\text{CH}_3\text{CH}_2\text{COOH}$'
        feedback: 'Dłuższy łańcuch alkilowy (efekt $+I$) osłabia moc kwasu.'
      - text: '$\text{CH}_3\text{COOH}$'
        feedback: 'Grupa $-\text{CH}_3$ osłabia kwas w porównaniu z kwasem mrówkowym i halogenokwasami.'
      - text: '$\text{CH}_2\text{BrCOOH}$'
        feedback: 'Brom wywołuje efekt $-I$, ale fluor ma znacznie większą elektroujemność niż brom.'
      - text: '$\text{CH}_2\text{FCOOH}$'
        correct: true
    explanation: 'Najmniejsze pH ma roztwór najmocniejszego kwasu. Fluor jest najbardziej elektroujemnym pierwiastkiem, więc jego ujemny efekt indukcyjny ($-I$) najsilniej stabilizuje anion $\text{CH}_2\text{FCOO}^-$.'
  - question: 'Jaki jest produkt główny utleniania etylobenzenu ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$) gorącym, zakwaszonym roztworem $\text{KMnO}_4$?'
    options:
      - text: 'kwas benzoesowy ($\text{C}_6\text{H}_5\text{COOH}$) oraz $\text{CO}_2$'
        correct: true
      - text: 'kwas fenylooctowy ($\text{C}_6\text{H}_5\text{CH}_2\text{COOH}$)'
        feedback: 'Silne utlenianie alkilobenzenów rozrywa łańcuch boczny aż do atomu węgla bezpośrednio związanego z pierścieniem.'
      - text: 'fenol ($\text{C}_6\text{H}_5\text{OH}$)'
        feedback: 'Łańcuch alkilowy nie odrywa się całkowicie – węgiel benzylowy utlenia się do grupy $-\text{COOH}$.'
      - text: 'reakcja nie zachodzi, bo pierścień aromatyczny jest odporny na utlenianie'
        feedback: 'Pierścień jest odporny, ale łańcuch boczny (mający atomy $\text{H}$ przy węglu benzylowym) ulega utlenieniu.'
    explanation: 'Każdy łańcuch alkilowy przy pierścieniu benzenowym posiadający co najmniej jeden atom wodoru przy węglu benzylowym utlenia się pod wpływem gorącego $\text{KMnO}_4/\text{H}^+$ do grupy $-\text{COOH}$ (powstaje kwas benzoesowy).'
  - question: 'Do dwóch nieopisanych probówek zawierających wodne roztwory kwasu mrówkowego i kwasu octowego dodano zakwaszonego roztworu $\text{KMnO}_4$ i lekko ogrzano. Co zaobserwowano?'
    options:
      - text: 'W obu probówkach roztwór odbarwił się bez wydzielania gazu.'
        feedback: 'Kwas octowy nie ulega utlenieniu w tych warunkach, a z kwasu mrówkowego wydziela się gazowy $\text{CO}_2$.'
      - text: 'Tylko w probówce z kwasem mrówkowym fioletowy roztwór odbarwił się i wydzieliły się pęcherzyki bezbarwnego gazu.'
        correct: true
      - text: 'Tylko w probówce z kwasem octowym wytrącił się brunatny osad.'
        feedback: 'Kwas octowy nie reaguje z $\text{KMnO}_4/\text{H}^+$, a w środowisku kwasowym $\text{MnO}_4^-$ redukuje się do bezbarwnych jonów $\text{Mn}^{2+}$, nie do $\text{MnO}_2$.'
      - text: 'W obu probówkach nie zaobserwowano żadnych zmian.'
        feedback: 'Kwas mrówkowy ma ukrytą grupę aldehydową i jest silnym reduktorem.'
    explanation: 'Kwas mrówkowy redukuje fioletowe jony $\text{MnO}_4^-$ (w środowisku kwasowym) do bezbarwnych jonów $\text{Mn}^{2+}$, sam utleniając się do $\text{CO}_2\uparrow$. Kwas octowy nie wykazuje takich właściwości.'
  - question: 'Która reakcja NIE zajdzie w roztworze wodnym (kierunek niezgodny ze wzrostem mocy kwasów)?'
    options:
      - text: '$\text{CH}_3\text{COOH} + \text{NaHCO}_3 \rightarrow \text{CH}_3\text{COONa} + \text{CO}_2\uparrow + \text{H}_2\text{O}$'
        feedback: 'Ta reakcja zachodzi bardzo sprawnie, bo kwas octowy jest mocniejszy niż $\text{H}_2\text{CO}_3$.'
      - text: '$\text{HCOOH} + \text{CH}_3\text{COONa} \rightarrow \text{HCOONa} + \text{CH}_3\text{COOH}$'
        feedback: 'Kwas mrówkowy ($K_a = 1{,}8\cdot 10^{-4}$) jest 10 razy mocniejszy niż octowy ($1{,}8\cdot 10^{-5}$), więc wypiera go z soli.'
      - text: '$\text{C}_6\text{H}_5\text{OH} + \text{CH}_3\text{COONa} \rightarrow \text{C}_6\text{H}_5\text{ONa} + \text{CH}_3\text{COOH}$'
        correct: true
      - text: '$\text{CO}_2 + \text{H}_2\text{O} + \text{C}_6\text{H}_5\text{ONa} \rightarrow \text{C}_6\text{H}_5\text{OH} + \text{NaHCO}_3$'
        feedback: 'Kwas węglowy ($K_{a1} = 4{,}5\cdot 10^{-7}$) jest mocniejszy niż fenol ($1{,}3\cdot 10^{-10}$), więc wypiera fenol z fenolanu sodu.'
    explanation: 'Fenol ($K_a = 1{,}3\cdot 10^{-10}$) jest o pięć rzędów wielkości słabszym kwasem niż kwas octowy ($K_a = 1{,}8\cdot 10^{-5}$), dlatego nie może wyprzeć kwasu octowego z octanu sodu.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Budowa i właściwości fizyczne:** grupa $-\text{COOH}$ ma węgiel $\text{sp}^2$; zdolność do tworzenia cyklicznych **dimerów** przez dwa wiązania wodorowe tłumaczy bardzo wysokie temperatury wrzenia kwasów karboksylowych.
  - **Otrzymywanie:** silne utlenianie alkoholi I-rzędowych, utlenianie aldehydów, fermentacja octowa etanolu oraz utlenianie alkilobenzenów (np. toluenu $\to$ kwas benzoesowy).
  - **Moc kwasów:** grupy alkilowe ($+I$) osłabiają kwas wraz z długością łańcucha, natomiast podstawniki elektroujemne ($-I$, np. $\text{F}, \text{Cl}$) silnie zwiększają jego moc: $\text{CCl}_3\text{COOH} > \text{CH}_2\text{ClCOOH} > \text{HCOOH} > \text{CH}_3\text{COOH} > \text{CH}_3\text{CH}_2\text{COOH} > \text{H}_2\text{CO}_3 > \text{C}_6\text{H}_5\text{OH}$.
  - **Kwas mrówkowy ($\text{HCOOH}$):** jako jedyny kwas karboksylowy zawiera fragment aldehydowy, dlatego daje dodatnie próby Tollensa i Trommera oraz odbarwia zakwaszony $\text{KMnO}_4$ z wydzieleniem $\text{CO}_2$.
```
