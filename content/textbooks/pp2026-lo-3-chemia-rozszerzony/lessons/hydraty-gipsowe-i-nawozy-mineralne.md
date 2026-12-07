---
title: "Hydraty gipsowe, wiązanie zaprawy gipsowej oraz nawozy mineralne i obliczenia składu"
requirements: ["XI.5", "XI.6"]
minutes: 45
status: recenzja
goals:
  - zapiszesz wzory skały gipsowej ($\text{CaSO}_4\cdot 2\text{H}_2\text{O}$), gipsu palonego ($(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$) oraz anhydrytu ($\text{CaSO}_4$) i równania prażenia oraz wiązania zaprawy gipsowej,
  - wyjaśnisz różnice we właściwościach fizycznych hydratów i soli bezwodnych oraz zaprojektujesz doświadczenie z ogrzewaniem hydratu,
  - sklasyfikujesz nawozy naturalne i mineralne (azotowe, fosforowe, potasowe, wieloskładnikowe i wapniowe) oraz przewidzisz ich wpływ na pH gleby na podstawie hydrolizy soli,
  - wykonasz obliczenia stechiometryczne składu hydratów oraz zawartości składników pokarmowych w nawozach wyrażonej jako $\%\text{N}$, $\%\text{P}_2\text{O}_5$ i $\%\text{K}_2\text{O}$.
keywords: [hydraty, woda krystalizacyjna, skała gipsowa, gips palony, anhydryt, wiązanie gipsu, nawozy mineralne, saletra amonowa, mocznik, superfosfat, hydroliza soli, przelicznik tlenkowy]
---

## Dlaczego gips ortopedyczny robi się ciepły i twardnieje w kilkanaście minut, a na worku nawozu widnieje zapis „NPK 15-15-15”?

Kiedy chirurg zakłada opatrunek gipsowy na złamaną rękę, pacjent po kilku minutach czuje przyjemne ciepło, a miękki bandaż zmienia się w sztywny pancerz. Nie ma w tym nic ze schnięcia wody – wręcz przeciwnie, woda zostaje **chemicznie wbudowana w sieć krystaliczną soli**. Z kolei na każdym worku nawozu mineralnego znajdziesz procenty w pozornie dziwnej postaci: azot jako $\%\text{N}$, ale fosfor już jako $\%\text{P}_2\text{O}_5$, a potas jako $\%\text{K}_2\text{O}$ – mimo że w nawozie nie ma ani tlenku fosforu(V), ani tlenku potasu! W tej lekcji opanujesz chemię hydratów gipsowych, klasyfikację i wpływ nawozów na odczyn gleby oraz wszystkie obliczenia maturalne z nimi związane.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć obliczenia stechiometryczne, nazewnictwo soli albo skalę pH, otwórz wybraną zakładkę.'
tabs:
  - label: Masa molowa i stechiometria
    text: 'W masie molowej hydratu zawsze doliczasz masę wody krystalizacyjnej, np. $M(\text{CaSO}_4\cdot 2\text{H}_2\text{O}) = M(\text{CaSO}_4) + 2\cdot M(\text{H}_2\text{O})$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Wróć do masy molowej i stechiometrii'
  - label: Wzory i nazwy soli
    text: 'Nawozy mineralne to w większości sole (azotany(V), siarczany(VI), chlorki, diwodorofosforany(V)) – poprawny wzór soli jest punktem wyjścia do obliczeń.'
    link: /lekcja/pp2025-sp-8-chemia/sole-budowa-wzory-nazwy
    linkLabel: 'Wróć do wzorów i nazw soli'
  - label: Skala pH i odczyn
    text: 'Rośliny uprawne mają ścisłe wymagania co do pH gleby (zwykle $5{,}5\text{–}7{,}0$); hydroliza kationów $\text{NH}_4^+$ zakwasza glebę, a wapnowanie ją odkwasza.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
    linkLabel: 'Wróć do skali pH i wskaźników'
```

## 1. Hydraty a sole bezwodne – rola wody krystalizacyjnej

**Hydraty (sole uwodnione)** to krystaliczne związki chemiczne zawierające w swojej sieci krystalicznej ściśle określoną, stechiometryczną liczbę cząsteczek wody – nazywanej **wodą krystalizacyjną**. Kropka we wzorze (np. $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$) **nie** oznacza mnożenia ani zwykłego zamoczenia proszku: hydrat w dotyku jest całkowicie suchym ciałem stałym, ale woda krystalizacyjna tworzy wiązania koordynacyjne z kationami metalu lub wiązania wodorowe z anionami, przez co decyduje o budowie sieci i barwie kryształu!

- **Pięciowodny siarczan(VI) miedzi(II)** ($\text{CuSO}_4\cdot 5\text{H}_2\text{O}$, witriol miedziowy) jest **intensywnie niebieski** (jony $[\text{Cu(H}_2\text{O)}_4]^{2+}$). Podczas ogrzewania traci wodę krystalizacyjną i zamienia się w **biały** bezwodny $\text{CuSO}_4$ – po dodaniu kropli wody natychmiast ponownie niebieszczeje (świetny test na obecność śladów wody w cieczach organicznych!).
- **Sześciowodny chlorek kobaltu(II)** ($\text{CoCl}_2\cdot 6\text{H}_2\text{O}$) jest **różowoczerwony**, a bezwodny $\text{CoCl}_2$ – **niebieski** (wskaźnik wilgotności w pochłaniaczach).

```callout
kind: wskazowka
title: 'Doświadczenie obowiązkowe: ogrzewanie hydratów i weryfikacja przewidywań'
text: |
  W suchej probówce zamocowanej niemal poziomo (z wylotem lekko pochylonym w dół, aby skroplona woda nie spłynęła na gorące dno i nie pękło szkło!) ogrzewaj ostrożnie niebieskie kryształki $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ (albo biały proszek $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$):
  - **Obserwacje:** na chłodniejszych ściankach u wylotu probówki skraplają się bezbarwne kropelki wody (w przypadku $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ kryształy dodatkowo tracą niebieską barwę i stają się białym proszkiem). Masa stałej pozostałości jest mniejsza niż masa wyjściowego hydratu.
  - **Wniosek:** pod wpływem ogrzewania hydraty odszczepiają wodę krystalizacyjną, przechodząc w sole mniej uwodnione lub bezwodne (proces odwracalny dla większości hydratów).
```

## 2. Rodzina związków gipsowych: skała gipsowa, gips palony i anhydryt

Siarczan(VI) wapnia występuje w trzech kluczowych odmianach różniących się zawartością wody krystalizacyjnej. Zobacz najpierw, co dzieje się z próbką skały gipsowej podczas prażenia i z gipsem palonym zarobionym wodą:

```scene
model: chemia/gips-prazenie-i-wiazanie
title: Prażenie i wiązanie gipsu
caption: 'Próbka z Przykładu 1: 0,200 mola CaSO₄·2H₂O. U góry masa próbki w zależności od temperatury prażenia, na dole wycinek kryształu (4 jednostki CaSO₄ i ich woda krystalizacyjna). Temperatury przejść są przybliżone.'
height: 500
controls:
  - { id: temperatura, label: Temperatura prażenia, type: slider, min: 20, max: 300, step: 5, value: 20, unit: "°C" }
  - { id: woda, label: Zarób wodą po ostygnięciu, type: toggle, value: false }
steps:
  - title: Skała gipsowa – woda w krysztale
    text: 'Próbka waży 34,44 g. Na każdą jednostkę $\text{CaSO}_4$ przypadają dwie cząsteczki wody wbudowane w sieć krystaliczną. Proszek jest suchy – ta woda jest częścią kryształu, a nie wilgocią.'
    state: { temperatura: 20, woda: false }
  - title: 'Prażenie w 120–180 °C'
    text: 'Masa spada do 29,02 g i dalej się nie zmienia. Odeszły trzy czwarte wody: na dwie jednostki $\text{CaSO}_4$ została jedna cząsteczka $\text{H}_2\text{O}$. To gips palony $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$.'
    state: { temperatura: 180, woda: false }
  - title: Stała masa
    text: 'Na wykresie widać „schody” i półki. Woda krystalizacyjna nie ulatuje stopniowo jak z mokrego piasku, tylko porcjami, przy określonych temperaturach – dlatego hydrat praży się do stałej masy, a ubytek masy to masa odparowanej wody.'
    state: { temperatura: 195, woda: false }
    focus: wykres
  - title: Przegrzanie
    text: 'Powyżej 200 °C odchodzi reszta wody i zostaje anhydryt $\text{CaSO}_4$ – 27,22 g, jak w Przykładzie 1. Ubytek masy, 7,22 g, to cała woda krystalizacyjna.'
    state: { temperatura: 280, woda: false }
  - title: Wiązanie gipsu palonego
    text: 'Gips palony zarobiony wodą przyłącza ją z powrotem i znów powstaje $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$. Reakcja jest egzotermiczna – dlatego opatrunek gipsowy się ogrzewa.'
    state: { temperatura: 180, woda: true }
  - title: Twoja kolej
    text: 'Ustaw 280 °C i zarób próbkę wodą. Dlaczego przepalony gips nie nadaje się na szybko wiążącą zaprawę?'
    state: { temperatura: 20, woda: false }
parts:
  - id: masa
    name: Wzór i masa próbki
    text: 'Wzór odmiany, która jest w tej chwili w probówce, i masa próbki (0,200 mola $\text{CaSO}_4$).'
  - id: wykres
    name: Masa a temperatura
    text: 'Krzywa prażenia: półki stałej masy dla $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$, $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$ i $\text{CaSO}_4$, między nimi skoki – odchodzi kolejna porcja wody.'
  - id: krysztal
    name: Wycinek kryształu
    text: 'Jony $\text{Ca}^{2+}$, $\text{SO}_4^{2-}$ i woda krystalizacyjna: 2, ½ albo 0 cząsteczek $\text{H}_2\text{O}$ na jedną jednostkę $\text{CaSO}_4$.'
```

| Nazwa zwyczajowa i systematyczna | Wzór chemiczny | Masa molowa $M$ | Właściwości i zastosowania |
| :--- | :--- | :--- | :--- |
| **Skała gipsowa** (gips krystaliczny, dihydrat siarczanu(VI) wapnia) | $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ | $172{,}2\ \text{g/mol}$ | Miękki minerał (2 w skali Mohsa); czyste odmiany to **alabaster** (rzeźbiarstwo) i przejrzysty **selenit**. Surowiec do produkcji gipsu palonego i regulator czasu wiązania cementu. |
| **Gips palony** (gips budowlany/modelowy, półhydrat siarczanu(VI) wapnia) | $(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O}$ lub $\text{CaSO}_4 \cdot \frac{1}{2}\text{H}_2\text{O}$ | $290{,}3\ \text{g/mol}$ (dla $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$) lub $145{,}15\ \text{g/mol}$ (dla $\text{CaSO}_4\cdot\frac{1}{2}\text{H}_2\text{O}$) | Biały proszek chciwie wiążący wodę; gładzie, płyty kartonowo-gipsowe, odlewy rzeźbiarskie, opatrunki ortopedyczne, formy dentystyczne. |
| **Anhydryt** (bezwodny siarczan(VI) wapnia) | $\text{CaSO}_4$ | $136{,}1\ \text{g/mol}$ | Minerał naturalny albo „gips przepalony” (otrzymany w zbyt wysokiej temperaturze); bardzo powoli lub wcale nie wiąże wody (stosowany do posadzek anhydrytowych i jako surowiec chemiczny). |

Prześledź krok po kroku pełny cykl przemian gipsu – od wydobycia skały do stwardniałego odlewu:

```steps
title: 'Od skały gipsowej do twardego odlewu – termiczny rozkład i wiązanie gipsu'
steps:
  - title: 'Etap 1: Ostrożne prażenie skały gipsowej (120–180 °C)'
    text: 'Rozdrobnioną skałę gipsową ogrzewa się w ściśle kontrolowanej temperaturze. Uwalnia się dokładnie $\frac{3}{4}$ wody krystalizacyjnej i powstaje **gips palony**: $2(\text{CaSO}_4 \cdot 2\text{H}_2\text{O}) \xrightarrow{120\text{–}180\,^\circ\text{C}} (\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} + 3\text{H}_2\text{O}\uparrow$.'
  - title: 'Uwaga technologiczna: przegrzanie (powyżej 200–400 °C)'
    text: 'Zbyt wysoka temperatura usuwa resztę wody i daje **anhydryt** ($\text{CaSO}_4$): $(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} \xrightarrow{>200\,^\circ\text{C}} 2\text{CaSO}_4 + \text{H}_2\text{O}\uparrow$. Taki „martwy gips” nie nadaje się już na szybko wiążącą zaprawę gipsową.'
  - title: 'Etap 2: Zarobienie gipsu palonego wodą i wiązanie zaprawy gipsowej'
    text: 'Po wymieszaniu gipsu palonego z wodą zachodzi proces odwrotny – **hydratacja** (wiązanie zaprawy gipsowej): $(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} + 3\text{H}_2\text{O} \longrightarrow 2(\text{CaSO}_4 \cdot 2\text{H}_2\text{O})$. Reakcja jest **egzotermiczna** ($\Delta H < 0$ – stąd ciepło wyczuwalne w opatrunku!) i towarzyszy jej niewielki wzrost objętości (ok. $1\%$), dzięki czemu gęsta sieć splątanych igiełek dihydratu idealnie wypełnia najdrobniejsze detale formy.'
done: 'Zaprawa wapienna twardnieje dzięki CO₂ z powietrza (i wydziela wodę), a gipsowa – dzięki przyłączeniu wody (CO₂ nie jest jej potrzebny)'
```

## 3. Nawozy naturalne i mineralne (sztuczne) – klasyfikacja i wpływ na pH gleby

Rośliny do prawidłowego wzrostu potrzebują **makroelementów** (najważniejsze w nawożeniu to triada **N, P, K** – azot dla przyrostu masy zielonej i białek, fosfor dla systemu korzeniowego, kwitnienia i kwasów nukleinowych/ATP, potas dla gospodarki wodnej i odporności – oraz **Ca, Mg, S**) oraz **mikroelementów** ($\text{Fe}, \text{Mn}, \text{Zn}, \text{Cu}, \text{B}, \text{Mo}$).

- **Nawozy naturalne (organiczne)** – pochodzenia roślinnego lub zwierzęcego: **obornik, gnojowica, kompost, nawozy zielone**. Dostarczają próchnicy, poprawiają strukturę i pojemność wodną gleby, uwalniają składniki powoli.
- **Nawozy mineralne (sztuczne)** – związki nieorganiczne (oraz syntetyczny mocznik) produkowane przemysłowo; zawierają ściśle określone, wysokie stężenia przyswajalnych jonów i działają szybko.

### Klasyfikacja najważniejszych nawozów mineralnych

| Grupa nawozów | Przykłady (nazwa handlowa, chemiczna i wzór) | Uwagi chemiczne i wpływ na odczyn (pH) gleby |
| :--- | :--- | :--- |
| **Azotowe (N)** | **Mocznik** (karbamid): $\text{CO(NH}_2)_2$ ($46{,}7\%\ \text{N}$)<br>**Saletra amonowa** (azotan(V) amonu): $\text{NH}_4\text{NO}_3$ ($35{,}0\%\ \text{N}$)<br>**Siarczan(VI) amonu**: $(\text{NH}_4)_2\text{SO}_4$ ($21{,}2\%\ \text{N}$)<br>**Saletra sodowa / wapniowa**: $\text{NaNO}_3$, $\text{Ca(NO}_3)_2$<br>**Saletrzak**: $\text{NH}_4\text{NO}_3$ z dodatkiem dolomitu/wapienia | Najwyższe stężenie azotu ma **mocznik**! Sole amonowe ($\text{NH}_4\text{NO}_3$, $(\text{NH}_4)_2\text{SO}_4$) **zakwaszają glebę** wskutek hydrolizy kationowej i nitryfikacji:<br>$\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$<br>W saletrzaku dodatek $\text{CaCO}_3/\text{MgCO}_3$ neutralizuje ten efekt. |
| **Fosforowe (P)** | **Superfosfat prosty**: mieszanina $\text{Ca(H}_2\text{PO}_4)_2 + 2\text{CaSO}_4$<br>**Superfosfat podwójny (potrójny)**: $\text{Ca(H}_2\text{PO}_4)_2$ (bez balastu gipsu!) | Naturalny fosforyt $\text{Ca}_3(\text{PO}_4)_2$ jest nierozpuszczalny w wodzie, więc przerabia się go kwasem na dobrze rozpuszczalny diwodorofosforan(V) wapnia:<br>$\text{Ca}_3(\text{PO}_4)_2 + 2\text{H}_2\text{SO}_4 \to \text{Ca(H}_2\text{PO}_4)_2 + 2\text{CaSO}_4$ (prosty)<br>$\text{Ca}_3(\text{PO}_4)_2 + 4\text{H}_3\text{PO}_4 \to 3\text{Ca(H}_2\text{PO}_4)_2$ (podwójny).<br>Jon $\text{H}_2\text{PO}_4^-$ lekko **zakwasza** roztwór wodny: $\text{H}_2\text{PO}_4^- + \text{H}_2\text{O} \rightleftharpoons \text{HPO}_4^{2-} + \text{H}_3\text{O}^+$. |
| **Potasowe (K)** | **Sól potasowa**: chlorek potasu $\text{KCl}$<br>**Siarczan(VI) potasu**: $\text{K}_2\text{SO}_4$ | Sole mocnych kwasów i mocnej zasady – w wodzie **odczyn obojętny** (nie hydrolizują). $\text{K}_2\text{SO}_4$ stosuje się pod rośliny wrażliwe na chlorki (np. ziemniaki, tytoń, krzewy owocowe). |
| **Wieloskładnikowe (NPK)** | **Fosforan(V) amonu**: $\text{NH}_4\text{H}_2\text{PO}_4$ lub $(\text{NH}_4)_2\text{HPO}_4$ (NP)<br>**Saletra potasowa**: $\text{KNO}_3$ (NK)<br>Mieszanki granulowane **NPK** | Dostarczają $2$ lub $3$ makroelementy naraz. $\text{NH}_4\text{H}_2\text{PO}_4$ zakwasza glebę ($\text{NH}_4^+$ i $\text{H}_2\text{PO}_4^-$); $\text{KNO}_3$ ma odczyn obojętny. |
| **Wapniowe (odkwaszające)** | **Wapno nawozowe**: mielony wapień $\text{CaCO}_3$, wapno palone $\text{CaO}$, wapno gaszone $\text{Ca(OH)}_2$, dolomit $\text{CaMg(CO}_3)_2$ | **Odkwaszają glebę** (podnoszą pH) – reagują z jonami $\text{H}_3\text{O}^+$ w zakwaszonej glebie (dla węglanów również hydroliza anionowa $\text{CO}_3^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{HCO}_3^- + \text{OH}^-$). |

```callout
kind: uwaga
title: 'Złota zasada rolnicza (częste pytanie CKE!): dlaczego nie wolno mieszać nawozów amonowych z wapnem?'
text: |
  Jeśli wysiejesz jednocześnie saletrę amonową ($\text{NH}_4\text{NO}_3$) lub siarczan(VI) amonu ($(\text{NH}_4)_2\text{SO}_4$) oraz wapno palone/gaszone ($\text{CaO}$, $\text{Ca(OH)}_2$), zasadowe jony $\text{OH}^-$ wyprą słabą i lotną zasadę – **amoniak $\text{NH}_3$**, powodując ogromne straty azotu do atmosfery:
  $$
  2\text{NH}_4^+ + 2\text{OH}^- \longrightarrow 2\text{NH}_3\uparrow + 2\text{H}_2\text{O}
  $$
  Z podobnego powodu nie miesza się superfosfatu z wapnem – rozpuszczalny $\text{Ca(H}_2\text{PO}_4)_2$ cofa się wtedy do trudno przyswajalnego, nierozpuszczalnego $\text{Ca}_3(\text{PO}_4)_2$!
```

## 4. Przeliczanie składu hydratów i nawozów (%N, %P₂O₅, %K₂O) – przykłady krok po kroku

W rolnictwie i na egzaminie maturalnym zawartość składników pokarmowych podaje się w tradycyjnej konwencji:
- **azot** jako czysty pierwiastek: $\%\text{N}$,
- **fosfor** w przeliczeniu na tlenek fosforu(V): $\%\text{P}_2\text{O}_5$ (kluczowy bilans atomów: **$2\ \text{mole}\ \text{P} \equiv 1\ \text{mol}\ \text{P}_2\text{O}_5$**!),
- **potas** w przeliczeniu na tlenek potasu: $\%\text{K}_2\text{O}$ (kluczowy bilans atomów: **$2\ \text{mole}\ \text{K} \equiv 1\ \text{mol}\ \text{K}_2\text{O}$**!).

```derivation
title: 'Przykład 1 – Wyznaczanie wzoru hydratu gipsowego z ubytku masy podczas prażenia'
intro: 'Próbkę hydratu siarczanu(VI) wapnia o masie $34{,}44\ \text{g}$ wyprażono całkowicie w temperaturze $350\,^\circ\text{C}$ aż do uzyskania stałej masy bezwodnego $\text{CaSO}_4$, która wyniosła $27{,}22\ \text{g}$. Ustal wzór tego hydratu ($\text{CaSO}_4 \cdot n\text{H}_2\text{O}$). Przyjmij $M_{\text{CaSO}_4} = 136{,}1\ \text{g/mol}$, $M_{\text{H}_2\text{O}} = 18{,}0\ \text{g/mol}$.'
task: 'n\ \text{we wzorze}\ \text{CaSO}_4 \cdot n\text{H}_2\text{O}\ \text{przy}\ m_{\text{hydratu}} = 34{,}44\ \text{g},\ m_{\text{CaSO}_4} = 27{,}22\ \text{g}'
idea: 'Ubytek masy to dokładnie masa odparowanej wody krystalizacyjnej. Oblicz liczbę moli bezwodnego $\text{CaSO}_4$ oraz liczbę moli $\text{H}_2\text{O}$, a potem znajdź ich stosunek.'
steps:
  - label: 'Krok 1 – Masa odparowanej wody krystalizacyjnej'
    eq: 'm(\text{H}_2\text{O}) = m_{\text{hydratu}} - m(\text{CaSO}_4) = 34{,}44\ \text{g} - 27{,}22\ \text{g} = 7{,}22\ \text{g}'
    op: 'Przeliczamy masy bezwodnej soli i wody na mole'
  - label: 'Krok 2 – Liczby moli obu składników'
    eq: 'n(\text{CaSO}_4) = \frac{27{,}22\ \text{g}}{136{,}1\ \text{g/mol}} = 0{,}200\ \text{mol}'
    op: 'Liczymy liczbę moli wody'
  - eq: 'n(\text{H}_2\text{O}) = \frac{7{,}22\ \text{g}}{18{,}0\ \text{g/mol}} \approx 0{,}401\ \text{mol}'
    op: 'Dzielimy mole wody przez mole soli bezwodnej'
  - label: 'Krok 3 – Stosunek molowy $n$'
    eq: 'n = \frac{n(\text{H}_2\text{O})}{n(\text{CaSO}_4)} = \frac{0{,}401\ \text{mol}}{0{,}200\ \text{mol}} \approx 2{,}00'
final: '\text{CaSO}_4 \cdot 2\text{H}_2\text{O}'
result: 'Badaną próbką była skała gipsowa – dwuwodny siarczan(VI) wapnia $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$.'
```

```derivation
title: 'Przykład 2 – Zawartość azotu (%N) w saletrzaku i porównanie z mocznikiem'
intro: 'Porównaj zawartość procentową azotu w: a) czystym moczniku $\text{CO(NH}_2)_2$, b) saletrzaku zawierającym $78{,}0\%$ masowych $\text{NH}_4\text{NO}_3$ (reszta to niezawierający azotu dolomit). Przyjmij $M_{\text{N}} = 14{,}0\ \text{g/mol}$, $M_{\text{CO(NH}_2)_2} = 60{,}0\ \text{g/mol}$, $M_{\text{NH}_4\text{NO}_3} = 80{,}0\ \text{g/mol}$.'
parts:
  - label: 'a) Czysty mocznik $\text{CO(NH}_2)_2$'
    task: '\%\text{N}\ \text{w}\ \text{CO(NH}_2)_2'
    idea: 'W $1\ \text{molu}$ mocznika znajdują się $2\ \text{mole}$ atomów azotu ($2 \cdot 14{,}0\ \text{g} = 28{,}0\ \text{g}$).'
    steps:
      - eq: '\%\text{N} = \frac{2 \cdot M_{\text{N}}}{M_{\text{CO(NH}_2)_2}} \cdot 100\% = \frac{2 \cdot 14{,}0\ \text{g/mol}}{60{,}0\ \text{g/mol}} \cdot 100\% \approx 46{,}7\%'
    final: '\%\text{N}_{\text{mocznik}} \approx 46{,}7\%'
  - label: 'b) Saletrzak ($78{,}0\%\ \text{NH}_4\text{NO}_3$)'
    task: '\%\text{N}\ \text{w saletrzaku o czystości}\ 78{,}0\%\ \text{NH}_4\text{NO}_3'
    idea: 'Najpierw policz $\%\text{N}$ w czystej saletrze amonowej $\text{NH}_4\text{NO}_3$ (też $2$ atomy $\text{N}$ we wzorze!), a potem pomnóż przez udział saletry $0{,}780$.'
    steps:
      - eq: '\%\text{N}_{\text{czysta saletra}} = \frac{2 \cdot 14{,}0\ \text{g/mol}}{80{,}0\ \text{g/mol}} \cdot 100\% = 35{,}0\%'
        op: 'Uwzględniamy, że saletra stanowi $78{,}0\%$ masy nawozu'
        why: 'W $100\ \text{g}$ saletrzaku jest $78{,}0\ \text{g}$ czystego $\text{NH}_4\text{NO}_3$, z czego $35{,}0\%$ stanowi azot.'
      - eq: '\%\text{N}_{\text{saletrzak}} = 35{,}0\% \cdot 0{,}780 = 27{,}3\%'
    final: '\%\text{N}_{\text{saletrzak}} = 27{,}3\%'
```

```derivation
title: 'Przykład 3 – Przeliczanie na formę tlenkową: %P₂O₅ w superfosfacie i %K₂O w soli potasowej'
intro: 'Oblicz: a) maksymalną teoretyczną zawartość $\%\text{P}_2\text{O}_5$ w czystym diwodorofosforanie(V) wapnia $\text{Ca(H}_2\text{PO}_4)_2$ (składnik czynny superfosfatu podwójnego), b) zawartość $\%\text{K}_2\text{O}$ w handlowej soli potasowej zawierającej $85{,}0\%$ masowych $\text{KCl}$. Przyjmij $M_{\text{Ca(H}_2\text{PO}_4)_2} = 234{,}0\ \text{g/mol}$, $M_{\text{P}_2\text{O}_5} = 142{,}0\ \text{g/mol}$, $M_{\text{KCl}} = 74{,}5\ \text{g/mol}$, $M_{\text{K}_2\text{O}} = 94{,}2\ \text{g/mol}$.'
parts:
  - label: 'a) $\%\text{P}_2\text{O}_5$ w czystym $\text{Ca(H}_2\text{PO}_4)_2$'
    task: '\%\text{P}_2\text{O}_5\ \text{w}\ \text{Ca(H}_2\text{PO}_4)_2'
    idea: 'Porównaj liczbę atomów fosforu: $1\ \text{mol}\ \text{Ca(H}_2\text{PO}_4)_2$ zawiera dokładnie $2\ \text{mole}\ \text{P}$, czyli dokładnie tyle samo co $1\ \text{mol}\ \text{P}_2\text{O}_5$!'
    steps:
      - eq: '1\ \text{mol}\ \text{Ca(H}_2\text{PO}_4)_2 \equiv 2\ \text{mole}\ \text{P} \equiv 1\ \text{mol}\ \text{P}_2\text{O}_5'
        op: 'Dzielimy masę molową równoważnej ilości $\text{P}_2\text{O}_5$ przez masę molową soli'
        why: 'Mimo że w soli nie ma tlenku $\text{P}_2\text{O}_5$, przelicznik tlenkowy pyta, ile gramów $\text{P}_2\text{O}_5$ zawierałoby tę samą liczbę atomów fosforu co $100\ \text{g}$ nawozu.'
      - eq: '\%\text{P}_2\text{O}_5 = \frac{142{,}0\ \text{g/mol}}{234{,}0\ \text{g/mol}} \cdot 100\% \approx 60{,}7\%'
    final: '\%\text{P}_2\text{O}_5 \approx 60{,}7\%'
  - label: 'b) $\%\text{K}_2\text{O}$ w soli potasowej ($85{,}0\%\ \text{KCl}$)'
    task: '\%\text{K}_2\text{O}\ \text{w nawozie z}\ 85{,}0\%\ \text{KCl}'
    idea: 'W $1\ \text{molu}\ \text{K}_2\text{O}$ są $2\ \text{mole}\ \text{K}$, więc do jego odpowiednika potrzeba aż $2\ \text{moli}\ \text{KCl}$ ($2 \cdot 74{,}5\ \text{g} = 149{,}0\ \text{g}$).'
    steps:
      - eq: '2\ \text{mole}\ \text{KCl} \equiv 2\ \text{mole}\ \text{K} \equiv 1\ \text{mol}\ \text{K}_2\text{O}'
        op: 'Liczymy zawartość $\%\text{K}_2\text{O}$ w czystym $\text{KCl}$'
      - eq: '\%\text{K}_2\text{O}_{\text{czysty KCl}} = \frac{94{,}2\ \text{g/mol}}{2 \cdot 74{,}5\ \text{g/mol}} \cdot 100\% = \frac{94{,}2}{149{,}0} \cdot 100\% \approx 63{,}2\%'
        op: 'Mnożymy przez udział $\text{KCl}$ w nawozie ($0{,}850$)'
      - eq: '\%\text{K}_2\text{O}_{\text{nawóz}} = 63{,}2\% \cdot 0{,}850 \approx 53{,}7\%'
    final: '\%\text{K}_2\text{O} \approx 53{,}7\%'
```

## 5. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Prażenie skały gipsowej do gipsu palonego'
prompt: 'Jaką masę gipsu palonego $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$ otrzymasz w wyniku ostrożnego wyprażenia $344{,}4\ \text{kg}$ czystej skały gipsowej $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$ w temperaturze $150\,^\circ\text{C}$, jeśli proces przebiega ze $100\%$ wydajnością? Przyjmij $M(\text{CaSO}_4\cdot 2\text{H}_2\text{O}) = 172{,}2\ \text{g/mol}$, $M((\text{CaSO}_4)_2\cdot\text{H}_2\text{O}) = 290{,}3\ \text{g/mol}$.'
hint: 'Zapisz równanie $2(\text{CaSO}_4\cdot 2\text{H}_2\text{O}) \to (\text{CaSO}_4)_2\cdot\text{H}_2\text{O} + 3\text{H}_2\text{O}\uparrow$ i zauważ, że z $2\ \text{kmoli}$ skały gipsowej powstaje $1\ \text{kmol}$ gipsu palonego.'
idea: 'Oblicz liczbę kilomoli skały gipsowej, podziel przez $2$ i pomnóż przez masę molową $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$.'
steps:
  - eq: 'n(\text{CaSO}_4\cdot 2\text{H}_2\text{O}) = \frac{344{,}4\ \text{kg}}{172{,}2\ \text{kg/kmol}} = 2{,}00\ \text{kmol}'
    op: 'Z równania prażenia otrzymujemy połowę tej liczby kilomoli półhydratu'
  - eq: 'n((\text{CaSO}_4)_2\cdot\text{H}_2\text{O}) = \frac{1}{2} \cdot 2{,}00\ \text{kmol} = 1{,}00\ \text{kmol}'
    op: 'Przeliczamy na masę'
  - eq: 'm((\text{CaSO}_4)_2\cdot\text{H}_2\text{O}) = 1{,}00\ \text{kmol} \cdot 290{,}3\ \frac{\text{kg}}{\text{kmol}} = 290{,}3\ \text{kg}'
final: 'm((\text{CaSO}_4)_2\cdot\text{H}_2\text{O}) = 290{,}3\ \text{kg}'
result: 'Różnica mas ($344{,}4\ \text{kg} - 290{,}3\ \text{kg} = 54{,}1\ \text{kg} \approx 3{,}00\ \text{kmol}\ \text{H}_2\text{O}$) to masa odparowanej wody.'
```

```reveal
title: 'Zadanie 2 – Ile superfosfatu prostego potrzeba na pole?'
prompt: 'Na worku superfosfatu prostego podano gwarantowaną zawartość przyswajalnego fosforu: $19{,}0\%\ \text{P}_2\text{O}_5$. Oblicz: a) ile kilogramów czystego pierwiastka fosforu ($\text{P}$) dostarczy wysianie $200\ \text{kg}$ tego nawozu, b) ile wynosi procent masowy samego $\text{Ca(H}_2\text{PO}_4)_2$ w tym superfosfacie. Przyjmij $M_{\text{P}} = 31{,}0\ \text{g/mol}$, $M_{\text{P}_2\text{O}_5} = 142{,}0\ \text{g/mol}$, $M_{\text{Ca(H}_2\text{PO}_4)_2} = 234{,}0\ \text{g/mol}$.'
hint: 'W $200\ \text{kg}$ nawozu znajduje się równoważnik $200 \cdot 0{,}190 = 38{,}0\ \text{kg}\ \text{P}_2\text{O}_5$. Przelicz go na masę $\text{P}$ (ułamek $\frac{62{,}0}{142{,}0}$) oraz na masę $\text{Ca(H}_2\text{PO}_4)_2$ (stosunek molowy $1:1$).'
parts:
  - label: 'a) Masa pierwiastka fosforu ($\text{P}$)'
    task: 'm(\text{P})\ \text{w}\ 200\ \text{kg nawozu}\ (19{,}0\%\ \text{P}_2\text{O}_5)'
    idea: 'Wyznacz równoważną masę $\text{P}_2\text{O}_5$, a następnie pomnóż przez udział masowy fosforu w tlenku $\text{P}_2\text{O}_5$ ($\frac{2\cdot 31{,}0}{142{,}0}$).'
    steps:
      - eq: 'm_{\text{rów}}(\text{P}_2\text{O}_5) = 200\ \text{kg} \cdot 0{,}190 = 38{,}0\ \text{kg}'
        op: 'Przeliczamy masę $\text{P}_2\text{O}_5$ na masę atomów fosforu'
      - eq: 'm(\text{P}) = 38{,}0\ \text{kg} \cdot \frac{62{,}0\ \text{g/mol}}{142{,}0\ \text{g/mol}} \approx 16{,}6\ \text{kg}'
    final: 'm(\text{P}) \approx 16{,}6\ \text{kg}'
  - label: 'b) Procent masowy $\text{Ca(H}_2\text{PO}_4)_2$ w nawozie'
    task: '\%\text{Ca(H}_2\text{PO}_4)_2\ \text{przy}\ 19{,}0\%\ \text{P}_2\text{O}_5'
    idea: 'Ponieważ $1\ \text{mol}\ \text{P}_2\text{O}_5$ odpowiada dokładnie $1\ \text{molowi}\ \text{Ca(H}_2\text{PO}_4)_2$, w $100\ \text{g}$ nawozu masa soli wynosi $19{,}0\ \text{g} \cdot \frac{234{,}0}{142{,}0}$.'
    steps:
      - eq: 'm(\text{Ca(H}_2\text{PO}_4)_2)\ \text{w}\ 100\ \text{g nawozu} = 19{,}0\ \text{g} \cdot \frac{234{,}0\ \text{g/mol}}{142{,}0\ \text{g/mol}} \approx 31{,}3\ \text{g}'
    final: '\%\text{Ca(H}_2\text{PO}_4)_2 \approx 31{,}3\%'
```

```reveal
title: 'Zadanie 3 – Wybór nawozu pod uprawę na kwaśnej glebie'
prompt: 'Badanie gleby wykazało $\text{pH} = 4{,}8$ (gleba silnie kwaśna). Rolnik chce jesienią poprawić odczyn gleby, a wiosną zasilić azotem rośliny lubiące odczyn zbliżony do obojętnego. Wybierz odpowiednie substancje spośród: $(\text{NH}_4)_2\text{SO}_4$, $\text{CaCO}_3$, $\text{NH}_4\text{NO}_3$, $\text{Ca(NO}_3)_2$ i uzasadnij, dlaczego zabiegów wapnowania i nawożenia solami amonowymi nie wolno wykonywać jednocześnie.'
hint: 'Sprawdź, które substancje hydrolizują zasadowo, które kwasowo, a które obojętnie – oraz jaki gaz wydziela się z jonów $\text{NH}_4^+$ w środowisku zasadowym.'
answer: |
  - **Do jesiennego odkwaszenia gleby:** mielony wapień **$\text{CaCO}_3$** (reaguje z kwasami glebowymi: $\text{CaCO}_3 + 2\text{H}_3\text{O}^+ \to \text{Ca}^{2+} + 3\text{H}_2\text{O} + \text{CO}_2\uparrow$).
  - **Do wiosennego nawożenia azotem bez ponownego zakwaszania:** saletra wapniowa **$\text{Ca(NO}_3)_2$** (sól mocnej zasady i mocnego kwasu – nie ulega hydrolizie kwasowej, w przeciwieństwie do $(\text{NH}_4)_2\text{SO}_4$ i $\text{NH}_4\text{NO}_3$, które zakwaszają glebę przez hydrolizę $\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$).
  - **Zakaz mieszania z wapnem:** jednoczesne zastosowanie nawozów amonowych i wapna powoduje ulatnianie się gazowego amoniaku ($\text{NH}_4^+ + \text{OH}^- \to \text{NH}_3\uparrow + \text{H}_2\text{O}$) i straty azotu.
```

## 6. Utrwalenie – hydraty i nawozy w praktyce

```match
title: 'Połącz substancję z jej wzorem lub charakterystyczną cechą'
pairs:
  - left: 'Skała gipsowa (alabaster, selenit)'
    right: '$\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ – surowiec do prażenia'
  - left: 'Gips palony (półhydrat)'
    right: '$(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O}$ – egzotermicznie wiąże wodę'
  - left: 'Mocznik (karbamid)'
    right: '$\text{CO(NH}_2)_2$ – najwyższa zawartość azotu ($46{,}7\%\ \text{N}$)'
  - left: 'Superfosfat prosty'
    right: 'Mieszanina $\text{Ca(H}_2\text{PO}_4)_2 + 2\text{CaSO}_4$'
  - left: 'Siarczan(VI) amonu $(\text{NH}_4)_2\text{SO}_4$'
    right: 'Nawóz azotowy silnie zakwaszający glebę (hydroliza $\text{NH}_4^+$)'
  - left: 'Siarczan(VI) potasu $\text{K}_2\text{SO}_4$'
    right: 'Bezchlorkowy nawóz potasowy dla roślin wrażliwych na $\text{Cl}^-$'
```

```flashcards
title: 'Fiszki – równania i przeliczniki, które warto mieć w głowie'
cards:
  - front: 'Równanie wiązania (twardnienia) zaprawy gipsowej'
    back: '$(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} + 3\text{H}_2\text{O} \longrightarrow 2(\text{CaSO}_4 \cdot 2\text{H}_2\text{O})$ ($\Delta H < 0$)'
  - front: 'Różnica między superfosfatem prostym a podwójnym'
    back: 'Prosty zawiera balast gipsu ($\text{Ca(H}_2\text{PO}_4)_2 + 2\text{CaSO}_4$); podwójny to niemal czysty $\text{Ca(H}_2\text{PO}_4)_2$ otrzymany działaniem $\text{H}_3\text{PO}_4$ na fosforyt.'
  - front: 'Kluczowy bilans atomów przy przeliczaniu na $\%\text{P}_2\text{O}_5$ i $\%\text{K}_2\text{O}$'
    back: '$2\ \text{mole}\ \text{P} \equiv 1\ \text{mol}\ \text{P}_2\text{O}_5$ oraz $2\ \text{mole}\ \text{K} \equiv 1\ \text{mol}\ \text{K}_2\text{O}$.'
  - front: 'Dlaczego nie miesza się $\text{NH}_4\text{NO}_3$ z wapnem $\text{Ca(OH)}_2$?'
    back: 'Zachodzi reakcja $\text{NH}_4^+ + \text{OH}^- \to \text{NH}_3\uparrow + \text{H}_2\text{O}$ – azot ucieka do powietrza jako gazowy amoniak.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – hydraty gipsowe i nawozy mineralne'
questions:
  - question: 'Które równanie poprawnie opisuje proces **wiązania (twardnienia) zaprawy gipsowej**?'
    options:
      - text: '$(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} + 3\text{H}_2\text{O} \longrightarrow 2(\text{CaSO}_4 \cdot 2\text{H}_2\text{O})$'
        correct: true
      - text: '$\text{CaSO}_4 \cdot 2\text{H}_2\text{O} \longrightarrow \text{CaSO}_4 + 2\text{H}_2\text{O}$'
        feedback: 'To równanie opisuje całkowite odwodnienie (przepalenie) skały gipsowej do anhydrytu.'
      - text: '$\text{Ca(OH)}_2 + \text{CO}_2 \longrightarrow \text{CaCO}_3 + \text{H}_2\text{O}$'
        feedback: 'To równanie twardnienia zaprawy wapiennej, a nie gipsowej.'
      - text: '$(\text{CaSO}_4)_2 \cdot \text{H}_2\text{O} + \text{CO}_2 \longrightarrow 2\text{CaCO}_3 + \text{H}_2\text{SO}_4$'
        feedback: 'Zaprawa gipsowa nie reaguje z $\text{CO}_2$ – jej wiązanie to hydratacja półhydratu do dihydratu.'
    explanation: 'Gips palony ($(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$) przyłącza $3$ cząsteczki wody w reakcji egzotermicznej, przechodząc z powrotem w twardą sieć kryształów dihydratu $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$.'
  - question: 'Który z wymienionych czystych związków chemicznych ma **najwyższą zawartość procentową azotu** ($\text{N}$)?'
    options:
      - text: 'Mocznik $\text{CO(NH}_2)_2$'
        correct: true
      - text: 'Saletra amonowa $\text{NH}_4\text{NO}_3$'
        feedback: 'Saletra amonowa ma $35{,}0\%\ \text{N}$, natomiast mocznik aż $46{,}7\%\ \text{N}$ (ta sama liczba $2$ atomów $\text{N}$, ale mniejsza masa molowa: $60$ wobec $80\ \text{g/mol}$).'
      - text: 'Siarczan(VI) amonu $(\text{NH}_4)_2\text{SO}_4$'
        feedback: 'Siarczan(VI) amonu zawiera tylko $21{,}2\%\ \text{N}$ (duża masa molowa $132\ \text{g/mol}$).'
      - text: 'Saletra sodowa $\text{NaNO}_3$'
        feedback: 'Saletra sodowa ma tylko $1$ atom azotu na $85\ \text{g/mol}$, czyli ok. $16{,}5\%\ \text{N}$.'
    explanation: 'Każda z pierwszych trzech substancji ma po $2$ atomy $\text{N}$ w jednostce wzoru, więc największe $\%\text{N}$ ma ta o najmniejszej masie molowej – mocznik ($\frac{28}{60} \approx 46{,}7\%$).'
  - question: 'Który nawóz spośród poniższych najsilniej **zakwasza glebę** wskutek hydrolizy kationowej w roztworze glebowym?'
    options:
      - text: '$(\text{NH}_4)_2\text{SO}_4$'
        correct: true
      - text: '$\text{CaCO}_3$'
        feedback: 'Węglan wapnia służy do odkwaszania (wapnowania) gleby – podnosi jej pH.'
      - text: '$\text{KCl}$'
        feedback: 'Chlorek potasu jest solą mocnego kwasu i mocnej zasady – jego wodny roztwór ma odczyn obojętny.'
      - text: '$\text{KNO}_3$'
        feedback: 'Azotan(V) potasu nie ulega hydrolizie i ma odczyn obojętny.'
    explanation: 'Siarczan(VI) amonu jest solą słabej zasady ($\text{NH}_3\cdot\text{H}_2\text{O}$) i mocnego kwasu ($\text{H}_2\text{SO}_4$), więc jony $\text{NH}_4^+$ hydrolizują z wytworzeniem jonów $\text{H}_3\text{O}^+$ (dodatkowo bakterie nitryfikacyjne utleniają $\text{NH}_4^+$ do $\text{HNO}_3$).'
  - question: 'Czysty siarczan(VI) potasu ($\text{K}_2\text{SO}_4$, $M = 174{,}3\ \text{g/mol}$) stosowany jako nawóz potasowy odpowiada w przeliczeniu tlenkowym ($M_{\text{K}_2\text{O}} = 94{,}2\ \text{g/mol}$) zawartości $\%\text{K}_2\text{O}$ równej około:'
    options:
      - text: '$54{,}0\%$'
        correct: true
      - text: '$27{,}0\%$'
        feedback: 'Nie dziel przez $2$! W $1\ \text{molu}\ \text{K}_2\text{SO}_4$ są już $2\ \text{mole}\ \text{K}$, dokładnie tyle co w $1\ \text{molu}\ \text{K}_2\text{O}$.'
      - text: '$44{,}9\%$'
        feedback: '$44{,}9\%$ to zawartość czystego pierwiastka potasu ($\frac{78{,}2}{174{,}3}$), a pytanie dotyczy formy tlenkowej $\%\text{K}_2\text{O}$!'
      - text: '$63{,}2\%$'
        feedback: '$63{,}2\%$ to zawartość $\%\text{K}_2\text{O}$ w czystym chlorku potasu $\text{KCl}$, a nie w $\text{K}_2\text{SO}_4$.'
    explanation: 'Ponieważ $1\ \text{mol}\ \text{K}_2\text{SO}_4 \equiv 2\ \text{mole}\ \text{K} \equiv 1\ \text{mol}\ \text{K}_2\text{O}$, otrzymujemy $\%\text{K}_2\text{O} = \frac{94{,}2}{174{,}3}\cdot 100\% \approx 54{,}0\%$.'
  - question: 'Jaką zmianę zaobserwujesz podczas delikatnego ogrzewania niebieskich kryształków $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ w suchej probówce?'
    options:
      - text: 'Kryształy stają się białym proszkiem, a na chłodniejszych ściankach probówki skrapla się bezbarwna ciecz (woda).'
        correct: true
      - text: 'Kryształy topią się bez zmiany barwy na niebieską ciecz.'
        feedback: 'Hydrat odszczepia wodę krystalizacyjną i przechodzi w biały, bezwodny $\text{CuSO}_4$.'
      - text: 'Wydziela się drażniący gaz $\text{SO}_2$, a osad czernieje.'
        feedback: 'Rozkład termiczny samego $\text{CuSO}_4$ do czarnego $\text{CuO}$ wymaga bardzo wysokich temperatur ($>650\,^\circ\text{C}$), a nie delikatnego ogrzewania hydratu.'
      - text: 'Nie zachodzą żadne widoczne zmiany, bo woda krystalizacyjna nie paruje.'
        feedback: 'Woda krystalizacyjna uwalnia się podczas ogrzewania hydratów.'
    explanation: 'Ogrzewanie $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ usuwa wodę krystalizacyjną, niszcząc niebieskie jony $[\text{Cu(H}_2\text{O)}_4]^{2+}$ i dając biały bezwodny $\text{CuSO}_4$ oraz parę wodną skraplającą się na ściankach.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Hydraty** zawierają stechiometryczną wodę krystalizacyjną, która wpływa na ich strukturę i barwę (np. niebieski $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ $\leftrightarrow$ biały $\text{CuSO}_4$).
  - **Cykl gipsowy:** prażenie skały gipsowej $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$ w $120\text{–}180\,^\circ\text{C}$ daje gips palony $(\text{CaSO}_4)_2\cdot\text{H}_2\text{O}$, który z wodą wiąże egzotermicznie z powrotem w dihydrat; przegrzanie prowadzi do nieaktywnego anhydrytu $\text{CaSO}_4$.
  - **Nawozy mineralne** dzielimy na azotowe ($\text{CO(NH}_2)_2$, $\text{NH}_4\text{NO}_3$, $(\text{NH}_4)_2\text{SO}_4$), fosforowe (superfosfat prosty i podwójny z $\text{Ca(H}_2\text{PO}_4)_2$), potasowe ($\text{KCl}$, $\text{K}_2\text{SO}_4$), wieloskładnikowe (NPK) i wapniowe ($\text{CaCO}_3$, $\text{CaO}$).
  - **Odczyn gleby i obliczenia:** sole amonowe zakwaszają glebę (hydroliza $\text{NH}_4^+$) i nie wolno ich mieszać z wapnem (ucieczka $\text{NH}_3$). Zawartość składników przeliczamy przez bilans atomów: $2\text{P} \equiv \text{P}_2\text{O}_5$ oraz $2\text{K} \equiv \text{K}_2\text{O}$.
```
