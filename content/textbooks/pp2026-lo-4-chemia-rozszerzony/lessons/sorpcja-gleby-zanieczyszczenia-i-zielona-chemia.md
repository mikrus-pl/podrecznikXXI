---
title: "Ochrona środowiska i zielona chemia: sorpcja gleby, zanieczyszczenia powietrza i wód oraz recykling"
requirements: ["XXII.1", "XXII.2", "XXII.3", "XXII.4"]
minutes: 45
status: recenzja
goals:
  - 'rozróżnisz pięć rodzajów sorpcji glebowej, zaplanujesz badanie odczynu i sorpcji gleby oraz zapiszesz równania wapnowania gleb kwaśnych,'
  - 'wyjaśnisz mechanizmy chemiczne powstawania kwaśnych opadów, smogu londyńskiego i fotochemicznego, efektu cieplarnianego, dziury ozonowej oraz eutrofizacji wód,'
  - 'porównasz trzy rodzaje recyklingu tworzyw sztucznych (materiałowy, surowcowy, energetyczny),'
  - 'zastosujesz zasady zielonej chemii i obliczysz ekonomię atomową ($\text{AE}$) wybranych syntez chemicznych.'
keywords: [sorpcja gleby, wapnowanie, kwaśne opady, smog londyński, smog fotochemiczny, efekt cieplarniany, dziura ozonowa, freony, eutrofizacja, recykling, zielona chemia, ekonomia atomowa]
---

## Zamiast sprzątać po faktach – chemia, która nie tworzy odpadów

Przez długie dekady przemysł chemiczny rozwiązywał problem zanieczyszczeń „na końcu rury”: najpierw powstawały toksyczne odpady i kwaśne spaliny, a dopiero potem budowano kosztowne filtry i oczyszczalnie. Współczesna **zielona chemia** odwraca tę logikę – uczy projektować reakcje tak, aby niemal każdy atom substratów trafiał do pożądanego produktu, a nie do powietrza, wody czy gleby. Aby jednak mądrze chronić środowisko, trzeba najpierw zrozumieć, jak działają naturalne bufory Ziemi (jak gleba) oraz jakie reakcje chemiczne stoją za smogiem, dziurą ozonową i eutrofizacją.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja łączy wcześniejsze wiadomości o atmosferze i tworzywach w pełny obraz chemii środowiska i obliczeń zielonej chemii.'
tabs:
  - label: 'Kwaśne opady i zakwaszanie'
    text: 'Tlenki $\text{SO}_2$ i $\text{NO}_x$ reagują z wodą w atmosferze, tworząc kwasy obniżające $\text{pH}$ deszczu poniżej $5{,}6$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/kwasne-opady-i-zakwaszanie-oceanow
    linkLabel: 'Wróć do kwaśnych opadów (klasa I)'
  - label: 'Pyły PM10 i PM2,5'
    text: 'Drobne cząstki stałe zawieszone w powietrzu przenoszą na swojej powierzchni metale ciężkie i związki rakotwórcze w głąb układu oddechowego.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/pyly-pm-i-monitoring-powietrza
    linkLabel: 'Wróć do pyłów zawieszonych (klasa I)'
  - label: 'Recykling polimerów'
    text: 'Polimery syntetyczne nie ulegają łatwej biodegradacji, dlatego kluczowa jest segregacja i właściwy dobór metody recyklingu.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/tworzywa-sztuczne-i-srodowisko
    linkLabel: 'Wróć do tworzyw i środowiska (klasa III)'
  - label: 'Ozon i dziura ozonowa'
    text: 'Ozon w stratosferze pochłania szkodliwe promieniowanie UV, a związki chlorowcoorganiczne (freony) niszczą tę warstwę.'
    link: /lekcja/pp2025-sp-7-chemia/ozon-i-dziura-ozonowa
    linkLabel: 'Wróć do ozonu (klasa VII)'
```

## Sorpcja glebowa i regulacja odczynu gleby

**Sorpcja glebowa** to zdolność gleby do pochłaniania i zatrzymywania gazów, cieczy, jonów, cząsteczek związków chemicznych oraz zawiesin. Dzięki niej gleba działa jak gigantyczny naturalny filtr i magazyn: zatrzymuje składniki pokarmowe (zapobiegając ich wymywaniu z nawozów do wód gruntowych) oraz unieruchamia część metali ciężkich.

Wyróżniamy **pięć rodzajów sorpcji glebowej**:

| Rodzaj sorpcji | Mechanizm zatrzymywania | Przykład w przyrodzie lub rolnictwie |
| :--- | :--- | :--- |
| **Mechaniczna** | Zatrzymywanie większych cząstek stałych i zawiesin w porach między ziarnami gleby (działanie jak sito). | Oczyszczanie mętnej wody opadowej przesiąkającej przez warstwy gleby i piasku. |
| **Fizyczna (adsorpcja)** | Przyciąganie całych, obojętnych elektrycznie cząsteczek na powierzchni koloidów glebowych siłami van der Waalsa. | Zatrzymywanie pary wodnej, tlenu, $\text{CO}_2$ oraz obojętnych cząsteczek pestycydów. |
| **Chemiczna** | Powstawanie trudno rozpuszczalnych związków (strącanie osadów) w wyniku reakcji chemicznych jonów. | Wiązanie rozpuszczalnych fosforanów(V) przez jony $\text{Ca}^{2+}$, $\text{Fe}^{3+}$ lub $\text{Al}^{3+}$: $3\,\text{Ca}^{2+} + 2\,\text{PO}_4^{3-} \to \text{Ca}_3(\text{PO}_4)_2\downarrow$. |
| **Wymienna (jonowa)** | Wymiana kationów ($\text{Ca}^{2+}, \text{Mg}^{2+}, \text{K}^+, \text{NH}_4^+, \text{H}^+$) między roztworem glebowym a ujemnie naładowanym kompleksem sorpcyjnym (próchnica, minerały ilaste). | Pobieranie $\text{K}^+$ z nawozu potasowego przez kompleks glebowy w zamian za uwolnienie $\text{Ca}^{2+}$: $[\text{gleba}]\text{Ca}^{2+} + 2\,\text{K}^+ \rightleftharpoons [\text{gleba}]2\,\text{K}^+ + \text{Ca}^{2+}$. |
| **Biologiczna** | Pobieranie i wbudowywanie substancji przez korzenie roślin oraz mikroorganizmy glebowe. | Asymilacja jonów $\text{NO}_3^-$ i $\text{PO}_4^{3-}$ przez rośliny; wiązanie azotu przez bakterie brodawkowe. |

```callout
kind: wskazowka
title: 'Jak doświadczalnie zbadać kwasowość i sorpcję gleby? (XXII.1)'
text: |
  1. **Badanie odczynu gleby:** próbkę gleby wytrząsamy z wodą destylowaną (lub z $1\ \text{mol/dm}^3$ roztworem $\text{KCl}$, który wypiera jony $\text{H}^+$ z kompleksu sorpcyjnego – pomiar kwasowości wymiennej), przesączamy i mierzymy $\text{pH}$ pehametrem lub papierkiem wskaźnikowym.
  2. **Badanie sorpcji:** przez dwie kolumny (lejki z sączkiem) wypełnione jednakową ilością gleby piaszczystej oraz próchniczo-gliniastej przepuszczamy roztwór barwnika (np. błękitu metylenowego) lub roztwór soli miedzi(II) ($\text{CuSO}_4$). Przesącz spod gleby bogatej w próchnicę i iły jest wyraźnie bledszy (lub bezbarwny) – dowód silniejszej sorpcji kompleksu próchniczego!
```

### Regulacja odczynu gleby – wapnowanie

Większość gleb w Polsce ma odczyn kwaśny ($\text{pH} < 5{,}5$), co pogarsza przyswajanie fosforu i uwalnia toksyczne dla korzeni jony glinu $\text{Al}^{3+}$. Aby podnieść $\text{pH}$ gleby, stosuje się **wapnowanie** – dodawanie nawozów wapniowych: **węglanu wapnia** ($\text{CaCO}_3$ – kreda nawozowa, wapień mielony; łagodne działanie na glebach lekkich) albo **tlenku wapnia** ($\text{CaO}$ – wapno palone; silniejsze działanie na glebach ciężkich, gliniastych):

$$
\text{CaCO}_3 + 2\,\text{H}^+ \rightarrow \text{Ca}^{2+} + \text{H}_2\text{O} + \text{CO}_2\uparrow
$$

$$
\text{CaO} + 2\,\text{H}^+ \rightarrow \text{Ca}^{2+} + \text{H}_2\text{O}
$$

**Ważna reguła rolnicza:** wapnowania nie wolno prowadzić jednocześnie z nawożeniem obornikiem ani nawozami amonowymi (np. $\text{NH}_4\text{NO}_3$, $(\text{NH}_4)_2\text{SO}_4$), ponieważ w środowisku zasadowym jony amonowe przechodzą w lotny amoniak ($\text{NH}_4^+ + \text{OH}^- \to \text{NH}_3\uparrow + \text{H}_2\text{O}$), powodując stratę azotu!

## Główne zanieczyszczenia powietrza, wód i klimatu

### 1. Kwaśne opady (pH < 5,6)

Naturalny, niezanieczyszczony deszcz jest lekko kwaśny ($\text{pH} \approx 5{,}6$) z powodu rozpuszczania atmosferycznego $\text{CO}_2$. O **kwaśnych opadach** mówimy dopiero wtedy, gdy $\text{pH} < 5{,}6$ wskutek emisji $\text{SO}_2$ (spalanie zasiarczonego węgla i ropy) oraz tlenków azotu $\text{NO}_x$ (transport, elektrownie). Zobacz mechanizm powstawania kwasów w kropli deszczu:

```scene
model: chemia/kwasne-opady-i-ocean
title: 'Kropla deszczu pod lupą: jak tlenki kwasowe obniżają pH opadów'
caption: 'Model drobinowy: kółka to atomy (C – grafitowy, S – żółty, O – czerwony, H – jasny). Przełączaj tlenek między CO₂ (deszcz naturalny) a SO₂ (kwaśny opad) i obserwuj dysocjację.'
height: 470
params: { widok: kropla }
controls:
  - id: tlenek
    label: Tlenek
    type: choice
    value: CO2
    options: [{ value: CO2, label: 'CO₂' }, { value: SO2, label: 'SO₂' }]
steps:
  - title: Naturalny deszcz i CO₂
    text: 'Kropla czystego deszczu rozpuszcza atmosferyczny $\text{CO}_2$. Kliknij w scenie **Rozpuść w kropli**.'
    state: { tlenek: CO2, faza: start }
  - title: Słaby kwas węglowy
    text: '$\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3$. Reakcja jest odwracalna, a powstały kwas jest bardzo słaby.'
    state: { tlenek: CO2, faza: kwas }
  - title: Deszcz czysty ma pH ≈ 5,6
    text: 'Niewielka część cząsteczek $\text{H}_2\text{CO}_3$ dysocjuje na $\text{H}^+$ i $\text{HCO}_3^-$, co ustala naturalne $\text{pH}$ deszczu na ok. $5{,}6$.'
    state: { tlenek: CO2, faza: jony }
  - title: Emisja SO₂ ze spalania paliw kopalnych
    text: 'Przełączamy tlenek na $\text{SO}_2$ (powstający ze spalania siarki zawartej w węglu). Kliknij **Rozpuść w kropli**.'
    state: { tlenek: SO2, faza: start }
  - title: Kwas siarkowy(IV) obniża pH poniżej 5,6
    text: '$\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$, a w powietrzu $\text{SO}_2$ utlenia się także do $\text{SO}_3$, dając mocny kwas $\text{H}_2\text{SO}_4$. Deszcz staje się kwaśnym opadem ($\text{pH} \approx 3\text{–}4{,}5$).'
    state: { tlenek: SO2, faza: jony }
  - title: Twoja kolej
    text: 'Porównaj oba tlenki i zapisz w zeszycie równanie reakcji $\text{NO}_2$ z wodą, które również przyczynia się do powstawania kwaśnych opadów.'
    state: { tlenek: CO2, faza: start }
parts:
  - id: kropla
    name: Kropla deszczu
    text: 'Środowisko wodne, w którym rozpuszczają się gazy kwasotwórcze z atmosfery.'
  - id: tlenek
    name: Tlenek kwasowy
    text: '$\text{CO}_2$ (naturalny składnik) albo antropogeniczny $\text{SO}_2$ (źródło kwaśnych opadów).'
  - id: kwas
    name: Cząsteczka kwasu
    text: '$\text{H}_2\text{CO}_3$ lub znacznie mocniejszy $\text{H}_2\text{SO}_3$ (a po utlenieniu także $\text{H}_2\text{SO}_4$).'
  - id: jon-wodorowy
    name: Kation H⁺
    text: 'Decyduje o kwasowości opadu – niszczy igliwie, zakwasza jeziora i roztwarza budowle z wapienia ($\text{CaCO}_3$).'
  - id: rownania
    name: Równania reakcji
    text: 'Synteza tlenku, reakcja z wodą oraz pierwszy etap dysocjacji kwasu.'
```

Oprócz kwasów siarki ($\text{H}_2\text{SO}_3$, $\text{H}_2\text{SO}_4$), kwaśne opady tworzy dwutlenek azotu w reakcji dysproporcjonowania z wodą:

$$
2\,\text{NO}_2 + \text{H}_2\text{O} \rightarrow \text{HNO}_3 + \text{HNO}_2
$$

Skutki kwaśnych opadów to m.in. zakwaszanie gleb i jezior, uwalnianie toksycznych jonów $\text{Al}^{3+}$, uszkodzenie lasów oraz niszczenie zabytków z wapienia i marmuru ($\text{CaCO}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{CaSO}_4 + \text{H}_2\text{O} + \text{CO}_2\uparrow$).

### 2. Dwa rodzaje smogu – londyński kontra Los Angeles

| Cecha | Smog kwaśny (londyński / zimowy) | Smog fotochemiczny (typu Los Angeles / letni) |
| :--- | :--- | :--- |
| **Warunki pogodowe** | Niska temperatura, wysoka wilgotność (mgła), bezwietrzna pogoda, inwersja temperatur (jesień–zima). | Wysoka temperatura, **silne promieniowanie słoneczne (UV)**, bezwietrzna pogoda (lato). |
| **Główne źródło** | Spalanie węgla i drewna (tzw. niska emisja – domowe piece) oraz elektrownie. | Intensywny **ruch samochodowy** (spaliny silników spalinowych). |
| **Skład chemiczny** | $\text{SO}_2$, pyły $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$, sadza, $\text{CO}$, benzopiren. | Tlenki azotu ($\text{NO}_x$), lotne węglowodory, **ozon troposferyczny ($\text{O}_3$)**, aldehydy, nadtlenek acetylu (PAN). |
| **Charakter chemiczny** | Redukujący i kwasowy. | Silnie **utleniający** (drażni oczy i drogi oddechowe). |

### 3. Efekt cieplarniany, dziura ozonowa i eutrofizacja wód

- **Efekt cieplarniany:** naturalne zjawisko utrzymujące średnią temperaturę Ziemi wokół $+15\,^\circ\text{C}$ (bez niego byłoby ok. $-18\,^\circ\text{C}$). Gazy cieplarniane ($\text{H}_2\text{O}$, $\text{CO}_2$, $\text{CH}_4$, $\text{N}_2\text{O}$, freony) przepuszczają promieniowanie widzialne Słońca, ale pochłaniają promieniowanie podczerwone (IR) wypromieniowywane przez nagrzaną powierzchnię Ziemi. Gwałtowny wzrost emisji $\text{CO}_2$ i $\text{CH}_4$ z działalności człowieka potęguje ten efekt, prowadząc do globalnego ocieplenia.
- **Niszczenie warstwy ozonowej (dziura ozonowa):** w stratosferze ozon ($\text{O}_3$) pochłania zabójcze promieniowanie UV-B i UV-C. Emitowane dawniej **freony** (CFC, np. $\text{CF}_2\text{Cl}_2$ z chłodnictwa i aerozoli) w stratosferze pod wpływem UV rozpadają się z uwolnieniem rodników chloru $\text{Cl}^\bullet$, które **katalitycznie** rozkładają ozon:

$$
\text{CF}_2\text{Cl}_2 \xrightarrow{h\nu\ (\text{UV})} \text{CF}_2\text{Cl}^\bullet + \text{Cl}^\bullet
$$

$$
\text{Cl}^\bullet + \text{O}_3 \rightarrow \text{ClO}^\bullet + \text{O}_2 \qquad\text{oraz}\qquad \text{ClO}^\bullet + \text{O}^\bullet \rightarrow \text{Cl}^\bullet + \text{O}_2
$$

Ponieważ rodnik $\text{Cl}^\bullet$ odtwarza się w drugim kroku (działa jak katalizator!), jeden atom chloru potrafi zniszczyć nawet $100\,000$ cząsteczek ozonu! *(Pamiętaj o różnicy: ozon **stratosferyczny** chroni życie przed UV, natomiast ozon **troposferyczny** przy powierzchni ziemi jest toksycznym składnikiem smogu fotochemicznego!)*
- **Eutrofizacja (przeżyźnienie) wód:** spływ nadmiaru biogenów – przede wszystkim **azotanów(V)** ($\text{NO}_3^-$) i **fosforanów(V)** ($\text{PO}_4^{3-}$) z nawozów rolniczych oraz niedostatecznie oczyszczonych ścieków – wywołuje gwałtowny zakwit glonów i sinic. Gdy biomasa obumiera i opada na dno, bakterie rozkładają ją z ogromnym zużyciem rozpuszczonego tlenu, co prowadzi do **przyduchy** (deficytu $\text{O}_2$) i masowego wymierania ryb oraz innych organizmów wodnych.

## Recykling tworzyw sztucznych i 12 zasad zielonej chemii

Aby ograniczać zaśmiecanie środowiska niebiodegradowalnymi polimerami, stosuje się trzy rodzaje **recyklingu**:
1. **Recykling materiałowy (mechaniczny):** segregacja, mycie, rozdrobnienie i ponowne przetopienie tworzywa na nowe wyroby (np. granulat PET z butelek na włókna polarowe). Najbardziej pożądany dla czystych, jednorodnych frakcji.
2. **Recykling surowcowy (chemiczny):** rozkład chemiczny łańcuchów polimerowych (depolimeryzacja, hydroliza, glikoliza, piroliza) z powrotem do monomerów lub surowców petrochemicznych do ponownej syntezy.
3. **Recykling energetyczny (odzysk energii):** kontrolowane spalanie zabrudzonych lub zmieszanych odpadów (nienadających się do recyklingu materiałowego) w specjalistycznych spalarniach z nowoczesnym oczyszczaniem spalin, wytwarzające prąd i ciepło. *(Nigdy nie wolno spalać tworzyw, szczególnie PCW, w domowych piecach – powstają trujące $\text{HCl}$ i rakotwórcze dioksyny!)*

### 12 zasad zielonej chemii i ekonomia atomowa

Paul Anastas i John Warner sformułowali **12 zasad zielonej chemii** – kodeks projektowania czystych, bezpiecznych i zrównoważonych procesów przemysłowych:
1. Zapobieganie powstawaniu odpadów (lepiej im zapobiegać niż je utylizować).
2. **Ekonomia atomowa** (maksymalne wykorzystanie atomów substratów w produkcie końcowym).
3. Projektowanie mniej niebezpiecznych syntez.
4. Projektowanie bezpieczniejszych produktów chemicznych.
5. Bezpieczniejsze rozpuszczalniki (np. woda, nadkrytyczny $\text{CO}_2$ zamiast toksycznych rozpuszczalników chlorowcowych).
6. Efektywność energetyczna (prowadzenie reakcji w temperaturze i ciśnieniu zbliżonych do otoczenia).
7. Wykorzystywanie surowców odnawialnych (biomasy zamiast ropy).
8. Ograniczanie zbędnych etapów i pochodnych blokujących.
9. **Kataliza** (selektywne katalizatory zamiast nadmiarowych reagentów stechiometrycznych).
10. Projektowanie produktów ulegających biodegradacji (np. polilaktyd PLA).
11. Monitorowanie procesu w czasie rzeczywistym.
12. Minimalizowanie ryzyka awarii chemicznych (wybuchów, pożarów, wycieków).

```callout
kind: definicja
title: 'Ekonomia atomowa (AE – Atom Economy)'
text: |
  **Ekonomia atomowa ($\text{AE}$)** określa, jaki procent masy wszystkich substratów (zgodnie ze stechiometrią równania reakcji) zostaje wbudowany w **pożądany produkt główny**:
  $$
  \text{AE} = \frac{M_{\text{produktu głównego}}}{\sum M_{\text{substratów}}} \cdot 100\%
  $$
  (z uwzględnieniem współczynników stechiometrycznych!). Reakcje **addycji** i **izomeryzacji** mają idealną ekonomię atomową **$\text{AE} = 100\%$** (brak produktów ubocznych). Pamiętaj: $\text{AE}$ zależy wyłącznie od **równania reakcji**, a nie od jej wydajności eksperymentalnej!
```

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Obliczanie ekonomii atomowej dwóch metod otrzymywania etanolu'
intro: 'Porównaj ekonomię atomową ($\text{AE}$) dwóch przemysłowych/laboratoryjnych metod syntezy etanolu ($\text{C}_2\text{H}_5\text{OH}$, $M = 46\ \text{g/mol}$): a) katalitycznego uwodnienia etenu ($\text{C}_2\text{H}_4$, $M = 28\ \text{g/mol}$), b) zasadowej hydrolizy chloroetanu ($\text{C}_2\text{H}_5\text{Cl}$, $M = 64{,}5\ \text{g/mol}$) za pomocą $\text{NaOH}$ ($M = 40\ \text{g/mol}$).'
parts:
  - label: 'a) Metoda A: addycja wody do etenu'
    task: '\text{AE}_{\text{A}}\text{ dla }\text{C}_2\text{H}_4 + \text{H}_2\text{O} \xrightarrow{\text{H}_3\text{PO}_4} \text{C}_2\text{H}_5\text{OH}'
    idea: 'Reakcja addycji nie tworzy żadnego produktu ubocznego – wszystkie atomy substratów trafiają do etanolu.'
    steps:
      - eq: '\sum M_{\text{substratów}} = M(\text{C}_2\text{H}_4) + M(\text{H}_2\text{O}) = 28\ \frac{\text{g}}{\text{mol}} + 18\ \frac{\text{g}}{\text{mol}} = 46\ \frac{\text{g}}{\text{mol}}'
        op: 'Podstawiamy do wzoru na ekonomię atomową'
      - eq: '\text{AE}_{\text{A}} = \frac{46\ \text{g/mol}}{46\ \text{g/mol}} \cdot 100\% = 100\%'
    final: '\text{AE}_{\text{A}} = 100\%'
  - label: 'b) Metoda B: substytucja nukleofilowa w chloroetanie'
    task: '\text{AE}_{\text{B}}\text{ dla }\text{C}_2\text{H}_5\text{Cl} + \text{NaOH} \rightarrow \text{C}_2\text{H}_5\text{OH} + \text{NaCl}'
    idea: 'Ponad połowa masy substratów ucieka do produktu ubocznego ($\text{NaCl}$, $M = 58{,}5\ \text{g/mol}$), co drastycznie obniża ekonomię atomową.'
    steps:
      - eq: '\sum M_{\text{substratów}} = M(\text{C}_2\text{H}_5\text{Cl}) + M(\text{NaOH}) = 64{,}5\ \frac{\text{g}}{\text{mol}} + 40{,}0\ \frac{\text{g}}{\text{mol}} = 104{,}5\ \frac{\text{g}}{\text{mol}}'
        op: 'Obliczamy udział masy etanolu ($46{,}0\ \text{g/mol}$) w sumie mas substratów'
      - eq: '\text{AE}_{\text{B}} = \frac{46{,}0\ \text{g/mol}}{104{,}5\ \text{g/mol}} \cdot 100\% \approx 44{,}0\%'
    final: '\text{AE}_{\text{B}} \approx 44{,}0\%'
result: 'Metoda A ($\text{AE} = 100\%$, proces katalityczny bez odpadów solnych) spełnia zasady zielonej chemii nieporównywalnie lepiej niż metoda B ($\text{AE} = 44{,}0\%$).'
```

```derivation
title: 'Przykład 2 – Stechiometria odsiarczania spalin metodą wapienną'
intro: 'W elektrowni węglowej spaliny oczyszcza się z tlenku siarki(IV) ($\text{SO}_2$) za pomocą zawiesiny mielonego wapienia ($\text{CaCO}_3$) w obecności powietrza: $2\,\text{CaCO}_3 + 2\,\text{SO}_2 + \text{O}_2 \rightarrow 2\,\text{CaSO}_4 + 2\,\text{CO}_2$. Oblicz masę $\text{CaCO}_3$ potrzebną do związania $64\ \text{kg}$ $\text{SO}_2$ oraz masę powstającego bezwodnego siarczanu(VI) wapnia ($\text{CaSO}_4$). ($M_{\text{SO}_2} = 64\ \text{g/mol}$, $M_{\text{CaCO}_3} = 100\ \text{g/mol}$, $M_{\text{CaSO}_4} = 136\ \text{g/mol}$).'
task: 'm(\text{CaCO}_3) = ?,\quad m(\text{CaSO}_4) = ?'
idea: 'Z równania wynika stechiometryczny stosunek molowy $1\,\text{mol SO}_2 : 1\,\text{mol CaCO}_3 : 1\,\text{mol CaSO}_4$. Wyznacz liczbę kilomoli $\text{SO}_2$ i przelicz na masy.'
steps:
  - eq: 'n(\text{SO}_2) = \frac{64\ \text{kg}}{64\ \text{kg/kmol}} = 1{,}0\ \text{kmol}\ (= 1000\ \text{mol})'
    op: 'Z równania reakcji $n(\text{CaCO}_3) = n(\text{CaSO}_4) = n(\text{SO}_2) = 1{,}0\ \text{kmol}$'
  - eq: 'm(\text{CaCO}_3) = 1{,}0\ \text{kmol} \cdot 100\ \frac{\text{kg}}{\text{kmol}} = 100\ \text{kg}'
    op: 'Obliczamy masę produktu ubocznego – bezwodnego siarczanu(VI) wapnia (który po uwodnieniu trafia do budownictwa jako pełnowartościowy gips!)'
  - eq: 'm(\text{CaSO}_4) = 1{,}0\ \text{kmol} \cdot 136\ \frac{\text{kg}}{\text{kmol}} = 136\ \text{kg}'
final: 'm(\text{CaCO}_3) = 100\ \text{kg},\quad m(\text{CaSO}_4) = 136\ \text{kg}'
```

```derivation
title: 'Przykład 3 – Porównanie zdolności odkwaszającej wapna palonego (CaO) i kredy (CaCO₃)'
intro: 'Oblicz, ile moli kationów $\text{H}^+$ w kwaśnej glebie może zobojętnić $100\ \text{kg}$ czystego $\text{CaO}$ ($M = 56\ \text{g/mol}$), a ile $100\ \text{kg}$ czystego $\text{CaCO}_3$ ($M = 100\ \text{g/mol}$).'
task: 'n(\text{H}^+)\text{ dla }100\ \text{kg CaO vs }100\ \text{kg CaCO}_3'
idea: 'Zarówno $1\ \text{mol CaO}$, jak i $1\ \text{mol CaCO}_3$ wiążą po $2\ \text{mol H}^+$, ale $\text{CaO}$ ma znacznie mniejszą masę molową, więc w $100\ \text{kg}$ mieści się go więcej moli.'
steps:
  - eq: 'n(\text{CaO}) = \frac{100\,000\ \text{g}}{56\ \text{g/mol}} \approx 1786\ \text{mol} \implies n_1(\text{H}^+) = 2 \cdot 1786\ \text{mol} = 3572\ \text{mol}'
    op: 'Analogicznie liczymy dla $100\ \text{kg}$ węglanu wapnia'
  - eq: 'n(\text{CaCO}_3) = \frac{100\,000\ \text{g}}{100\ \text{g/mol}} = 1000\ \text{mol} \implies n_2(\text{H}^+) = 2 \cdot 1000\ \text{mol} = 2000\ \text{mol}'
final: '\text{CaO: }3572\ \text{mol H}^+;\quad \text{CaCO}_3\text{: }2000\ \text{mol H}^+'
result: 'Ta sama masa $\text{CaO}$ ma niemal $1{,}8$-krotnie wyższą zdolność odkwaszającą niż $\text{CaCO}_3$, dlatego wapno palone stosuje się ostrożnie i głównie na ciężkich glebach gliniastych.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Rozpoznawanie rodzajów sorpcji glebowej'
prompt: 'Dopasuj rodzaj sorpcji glebowej do każdej z czterech sytuacji: a) zatrzymywanie drobin mułu w porach gleby, b) pobieranie jonów $\text{NO}_3^-$ przez korzenie pszenicy, c) strącanie nierozpuszczalnego $\text{FePO}_4$ w kwaśnej glebie, d) zastąpienie jonów $\text{Ca}^{2+}$ na koloidach próchnicy przez jony $\text{K}^+$ z nawozu.'
hint: 'Przypomnij sobie pięć typów: mechaniczna (sito), fizyczna (adsorpcja cząsteczek), chemiczna (osad), wymienna (wymiana jonów na kompleksie) i biologiczna (organizmy żywe).'
idea: 'Każda z czterech sytuacji ilustruje inny mechanizm zatrzymywania substancji w glebie.'
steps:
  - eq: '\text{a) mechaniczna;\quad b) biologiczna;\quad c) chemiczna;\quad d) wymienna (jonowa)}'
final: '\text{a) mechaniczna, b) biologiczna, c) chemiczna, d) wymienna}'
```

```reveal
title: 'Ćwiczenie 2 – Ekonomia atomowa otrzymywania etanolu w fermentacji alkoholowej'
prompt: 'Oblicz ekonomię atomową ($\text{AE}$) procesu otrzymywania bioetanolu przez fermentację alkoholową glukozy: $\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$. ($M_{\text{glukozy}} = 180\ \text{g/mol}$, $M_{\text{etanolu}} = 46\ \text{g/mol}$). Zastanów się, dlaczego mimo stosunkowo niskiej $\text{AE}$ proces ten wpisuje się w zieloną chemię.'
hint: 'Pamiętaj o współczynniku $2$ przed wzorem etanolu w liczniku wzoru na $\text{AE}$!'
idea: 'Podziel masę $2\ \text{mol}$ etanolu przez masę $1\ \text{mol}$ glukozy; zwróć uwagę na inne zasady zielonej chemii (surowiec odnawialny, biokataliza enzymatyczna, łagodne warunki).'
steps:
  - eq: '\text{AE} = \frac{2 \cdot M(\text{C}_2\text{H}_5\text{OH})}{M(\text{C}_6\text{H}_{12}\text{O}_6)} \cdot 100\% = \frac{2 \cdot 46\ \text{g/mol}}{180\ \text{g/mol}} \cdot 100\%'
    op: 'Wykonujemy dzielenie'
  - eq: '\text{AE} = \frac{92}{180} \cdot 100\% \approx 51{,}1\%'
final: '\text{AE} \approx 51{,}1\%'
result: 'Choć niemal połowa masy przechodzi w $\text{CO}_2$, fermentacja wykorzystuje surowce odnawialne (biomasę), naturalne katalizatory (enzymy), środowisko wodne i niską temperaturę – spełniając wiele innych zasad zielonej chemii.'
```

```reveal
title: 'Ćwiczenie 3 – Dlaczego nie wolno łączyć wapnowania z saletrą amonową?'
prompt: 'Rolnik zwapnował pole wapnem palonym ($\text{CaO}$), a następnego dnia rozsiał nawóz zawierający azotan(V) amonu ($\text{NH}_4\text{NO}_3$). Zapisz równania reakcji wyjaśniające, dlaczego doszło do dużej straty azotu z pola.'
hint: 'W wilgotnej glebie $\text{CaO}$ przechodzi w zasadę $\text{Ca(OH)}_2$, a jony $\text{OH}^-$ wypierają słabą, lotną zasadę z soli amonowej.'
idea: 'Najpierw zapisz reakcję $\text{CaO}$ z wodą, a następnie jonowe równanie reakcji $\text{NH}_4^+$ z $\text{OH}^-$.'
steps:
  - eq: '\text{CaO} + \text{H}_2\text{O} \rightarrow \text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{OH}^-'
    op: 'Jony $\text{OH}^-$ reagują z jonami amonowymi $\text{NH}_4^+$ z nawozu'
  - eq: '\text{NH}_4^+ + \text{OH}^- \rightarrow \text{NH}_3\uparrow + \text{H}_2\text{O}'
final: '\text{Ulatnia się gazowy amoniak }\text{NH}_3\uparrow\text{, co obniża wartość nawozową pola}'
```

## Utrwalenie zależności

```order
title: 'Łańcuch przyczynowo-skutkowy eutrofizacji jeziora'
task: 'Ułóż etapy procesu eutrofizacji wód w poprawnej kolejności (od przyczyny na górze do skutku końcowego na dole).'
items:
  - 'Spływ nadmiaru jonów azotanowych(V) ($\text{NO}_3^-$) i fosforanowych(V) ($\text{PO}_4^{3-}$) z pól i ścieków do jeziora.'
  - 'Masowy zakwit glonów i sinic w powierzchniowej warstwie wody, ograniczający dostęp światła do głębszych warstw.'
  - 'Obumieranie ogromnej ilości biomasy roślinnej, opadanie na dno i jej intensywny tlenowy rozkład przez bakterie.'
  - 'Drastyczny spadek stężenia rozpuszczonego tlenu (przyducha) oraz wymieranie ryb i zwierząt dennych.'
```

```match
title: 'Dopasuj globalny problem środowiskowy do głównej przyczyny chemicznej'
pairs:
  - left: 'Kwaśne opady ($\text{pH} < 5{,}6$)'
    right: 'Emisja $\text{SO}_2$ i $\text{NO}_x$ tworzących z wodą kwasy siarkowe i azotowe'
  - left: 'Smog fotochemiczny (Los Angeles)'
    right: 'Reakcje $\text{NO}_x$ i węglowodorów pod wpływem UV prowadzące do ozonu troposferycznego $\text{O}_3$'
  - left: 'Dziura ozonowa'
    right: 'Katalityczny rozkład stratosferycznego $\text{O}_3$ przez rodniki $\text{Cl}^\bullet$ uwalniane z freonów (CFC)'
  - left: 'Eutrofizacja wód'
    right: 'Nadmiar związków biogennych ($\text{NO}_3^-$ i $\text{PO}_4^{3-}$) powodujący zakwit glonów i przyduchę'
  - left: 'Wzmocnienie efektu cieplarnianego'
    right: 'Pochłanianie promieniowania podczerwonego (IR) przez rosnące stężenia $\text{CO}_2$ i $\text{CH}_4$'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – sorpcja gleby, środowisko i zielona chemia'
questions:
  - question: 'Który rodzaj sorpcji glebowej odpowiada za zatrzymywanie kationów nawozowych ($\text{K}^+$, $\text{NH}_4^+$, $\text{Ca}^{2+}$) przez ujemnie naładowane cząstki próchnicy i minerałów ilastych?'
    options:
      - text: 'sorpcja wymienna (jonowa)'
        correct: true
      - text: 'sorpcja mechaniczna'
        feedback: 'Sorpcja mechaniczna polega wyłącznie na fizycznym odfiltrowaniu dużych zawiesin w porach gleby.'
      - text: 'sorpcja chemiczna'
        feedback: 'Sorpcja chemiczna polega na strącaniu trudno rozpuszczalnych osadów (np. fosforanów wapnia i żelaza).'
      - text: 'sorpcja biologiczna'
        feedback: 'Sorpcja biologiczna to wbudowywanie pierwiastków w komórki roślin i mikroorganizmów.'
    explanation: 'Kompleks sorpcyjny gleby (próchnica i iły) ma ładunek ujemny i odwracalnie wymienia kationy z roztworem glebowym.'
  - question: 'Który zestaw cech prawidłowo opisuje **smog fotochemiczny (typu Los Angeles)**?'
    options:
      - text: 'Powstaje w słoneczne, gorące dni głównie ze spalin samochodowych ($\text{NO}_x$, węglowodory) i zawiera silnie utleniający ozon troposferyczny ($\text{O}_3$).'
        correct: true
      - text: 'Powstaje zimą przy mgle ze spalania węgla i składa się głównie z $\text{SO}_2$ oraz sadzy.'
        feedback: 'To charakterystyka smogu kwaśnego (londyńskiego), a nie fotochemicznego.'
      - text: 'Powstaje wyłącznie w stratosferze pod wpływem freonów i zwiększa dawkę promieniowania UV.'
        feedback: 'Freony niszczą ozon w stratosferze (dziura ozonowa), natomiast smog fotochemiczny tworzy szkodliwy ozon tuż przy ziemi (w troposferze).'
      - text: 'Jest wywoływany spływem fosforanów(V) z pól uprawnych do rzek.'
        feedback: 'Spływ fosforanów(V) i azotanów(V) wywołuje eutrofizację wód, a nie smog fotochemiczny.'
    explanation: 'Smog fotochemiczny zachodzi z udziałem światła słonecznego (UV), tlenków azotu i węglowodorów ze spalin, generując ozon troposferyczny i nadtlenki organiczne.'
  - question: 'Dlaczego niewielka ilość freonów (np. $\text{CF}_2\text{Cl}_2$) w stratosferze potrafi zniszczyć ogromną liczbę cząsteczek ozonu ($\text{O}_3$)?'
    options:
      - text: 'Rodniki chloru $\text{Cl}^\bullet$ uwalniane pod wpływem UV działają jak katalizator – odtwarzają się w cyklu reakcji z $\text{O}_3$ i $\text{O}^\bullet$.'
        correct: true
      - text: 'Każda cząsteczka freonu rozpuszcza się w wodzie deszczowej, tworząc kwas solny.'
        feedback: 'Freony są bardzo trwałe i nierozpuszczalne w wodzie – właśnie dlatego nie wymywa ich deszcz i docierają aż do stratosfery!'
      - text: 'Freony pochłaniają tlen z atmosfery, przez co rośliny przestają produkować ozon.'
        feedback: 'Ozon stratosferyczny nie jest produkowany przez rośliny, lecz powstaje z $\text{O}_2$ pod wpływem UV; freony przyspieszają jego rozkład.'
      - text: 'Freony zamieniają ozon bezpośrednio w dwutlenek węgla.'
        feedback: 'Produktem katalitycznego rozkładu ozonu jest zwykły tlen cząsteczkowy ($\text{O}_2$), a nie $\text{CO}_2$.'
    explanation: 'W cyklu $\text{Cl}^\bullet + \text{O}_3 \to \text{ClO}^\bullet + \text{O}_2$ oraz $\text{ClO}^\bullet + \text{O}^\bullet \to \text{Cl}^\bullet + \text{O}_2$ rodnik chloru regeneruje się i może rozłożyć dziesiątki tysięcy cząsteczek $\text{O}_3$.'
  - question: 'Przetwarzanie zużytych butelek PET przez depolimeryzację (glikolizę lub hydrolizę) z powrotem do monomerów służących do produkcji nowego polimeru to przykład:'
    options:
      - text: 'recyklingu surowcowego (chemicznego).'
        correct: true
      - text: 'recyklingu materiałowego (mechanicznego).'
        feedback: 'Recykling materiałowy polega na fizycznym rozdrobnieniu i przetopieniu tworzywa bez zrywania wiązań chemicznych w łańcuchu polimeru.'
      - text: 'recyklingu energetycznego.'
        feedback: 'Recykling energetyczny to spalanie odpadów z odzyskiem energii cieplnej lub elektrycznej.'
      - text: 'biodegradacji kompostowej.'
        feedback: 'PET nie ulega szybkiej biodegradacji w kompoście – depolimeryzacja jest sterowanym procesem chemicznym.'
    explanation: 'Rozbicie łańcucha polimeru na monomery lub surowce chemiczne definiuje recykling surowcowy (chemiczny).'
  - question: 'Który typ reakcji chemicznej charakteryzuje się z definicji **ekonomią atomową równą $100\%$** (niezależnie od wydajności eksperymentalnej)?'
    options:
      - text: 'reakcja addycji, w której powstaje wyłącznie jeden produkt (np. $\text{C}_2\text{H}_4 + \text{H}_2\text{O} \rightarrow \text{C}_2\text{H}_5\text{OH}$)'
        correct: true
      - text: 'reakcja estryfikacji kwasu octowego etanolem (powstaje także woda)'
        feedback: 'Wydzielenie produktu ubocznego ($\text{H}_2\text{O}$) sprawia, że masa produktu głównego jest mniejsza od sumy mas substratów ($\text{AE} \approx 83\%$).'
      - text: 'reakcja substytucji chloru w chloroetanie za pomocą $\text{NaOH}$ (powstaje $\text{NaCl}$)'
        feedback: 'Powstawanie soli ubocznej ($\text{NaCl}$) obniża ekonomię atomową do ok. $44\%$.'
      - text: 'reakcja eliminacji $\text{HBr}$ z bromoetanu za pomocą $\text{KOH}$ (powstają $\text{KBr}$ i $\text{H}_2\text{O}$)'
        feedback: 'Produkty uboczne ($\text{KBr}$ i $\text{H}_2\text{O}$) zabierają większość masy substratów.'
    explanation: 'Ekonomia atomowa wynosi $100\%$ wtedy i tylko wtedy, gdy wszystkie atomy substratów wchodzą w skład jednego, pożądanego produktu (jak w addycji, polimeryzacji addycyjnej lub izomeryzacji).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Sorpcja glebowa** obejmuje pięć mechanizmów: mechaniczną, fizyczną, chemiczną, **wymienną** (kluczową dla nawożenia) i biologiczną; zakwaszone gleby odkwasza się przez **wapnowanie** ($\text{CaCO}_3$ lub $\text{CaO}$, z zachowaniem odstępu od nawozów amonowych).
  - Najważniejsze zagrożenia środowiskowe to: **kwaśne opady** ($\text{SO}_2$, $\text{NO}_x$, $\text{pH} < 5{,}6$), dwa rodzaje **smogu** (zimowy londyński z $\text{SO}_2$/pyłami vs letni fotochemiczny z $\text{NO}_x$/$\text{O}_3$), wzmocnienie **efektu cieplarnianego** (IR + $\text{CO}_2$/$\text{CH}_4$), **dziura ozonowa** (katalityczne $\text{Cl}^\bullet$ z freonów) oraz **eutrofizacja wód** ($\text{NO}_3^-$, $\text{PO}_4^{3-}$ $\rightarrow$ zakwit $\rightarrow$ przyducha).
  - Gospodarka tworzywami wykorzystuje recykling **materiałowy**, **surowcowy** i **energetyczny**.
  - **12 zasad zielonej chemii** promuje zapobieganie odpadom, katalizę, surowce odnawialne i wysoką **ekonomię atomową** ($\text{AE} = \frac{M_{\text{prod. gł.}}}{\sum M_{\text{substr.}}} \cdot 100\%$, równą $100\%$ dla reakcji addycji).
```
