---
title: "Pyły PM10 i PM2,5 oraz projekt monitoringu powietrza i klimatu"
requirements: ["I.10", "S1.1", "S1.2"]
minutes: 45
status: szkic
goals:
  - 'podzielisz zanieczyszczenia pyłowe na naturalne i antropogeniczne oraz precyzyjnie zinterpretujesz zapisy PM10 i PM2,5,'
  - 'zaproponujesz konkretne działania ograniczające emisję pyłów antropogenicznych w skali domu, miasta i przemysłu,'
  - 'zaplanujesz i przeprowadzisz dwa projekty badawcze: lokalny monitoring jakości powietrza oraz analizę historycznych danych emisji CO₂ i klimatu z oceną wiarygodności źródeł.'
keywords: [pył zawieszony, PM10, PM2.5, niska emisja, smog, inwersja termiczna, monitoring jakości powietrza, krzywa Keelinga, rdzenie lodowe, wiarygodność źródeł]
---

## Czerwony alarm na ekranie telefonu w mroźny wieczór

Jest mroźny, bezwietrzny styczniowy wieczór. Powietrze pachnie dymem z domowych kominów, wokół ulicznych latarni widać gęstą, mleczną poświatę, a aplikacja pogodowa w telefonie ostrzega przed bardzo wysokim zapyleniem i radzi unikać wysiłku na zewnątrz. Na ekranie pojawiają się komunikaty z tajemniczymi skrótami $\text{PM}_{10}$ oraz $\text{PM}_{2{,}5}$ i wartościami w mikrogramach na metr sześcienny ($\mu\text{g/m}^3$).

Zrozumienie, czym są drobne pyły zawieszone i dlaczego pogoda potrafi gwałtownie zmieniać ich stężenie, pozwala chronić zdrowie płuc i układu krążenia oraz świadomie oceniać raporty środowiskowe. Wiedza z tej lekcji przygotuje Cię do dwóch praktycznych projektów: lokalnego monitoringu jakości powietrza oraz krytycznej analizy danych klimatycznych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija wiedzę o składzie atmosfery i emisjach zanieczyszczeń. Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie wcześniejsze zagadnienia.'
tabs:
  - label: 'Składniki powietrza i źródła zanieczyszczeń'
    text: 'Powietrze to mieszanina gazów głównych ($\text{N}_2$, $\text{O}_2$, $\text{Ar}$, $\text{CO}_2$) oraz zmiennych domieszek. Źródła zanieczyszczeń dzielimy na naturalne oraz antropogeniczne (wywołane przez człowieka).'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o składzie powietrza'
  - label: 'Emisja CO₂, SO₂ i NOₓ w środowisku'
    text: 'Spalanie paliw kopalnych i transport uwalniają tlenki kwasowe ($\text{CO}_2$, $\text{SO}_2$, $\text{NO}_x$), które wywołują kwaśne opady i zakwaszanie oceanów.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/kwasne-opady-i-zakwaszanie-oceanow
    linkLabel: 'Wróć do lekcji o kwaśnych opadach'
```

## Pyły zawieszone: źródła naturalne kontra antropogeniczne

**Pył zawieszony** (ang. *Particulate Matter*, stąd skrót **PM**) to mieszanina mikroskopijnych cząstek ciał stałych i kropelek cieczy unoszących się w powietrzu przez wiele godzin, a nawet dni. Ponieważ są tak lekkie, nie opadają od razu na ziemię – wędrują z wiatrem i trafiają prosto do naszych dróg oddechowych.

Podobnie jak w przypadku gazów, źródła pyłów dzielimy na **naturalne** (niezależne od człowieka) oraz **antropogeniczne** (powstające wskutek naszej działalności):

| Kategoria | Przykładowe źródła pyłów zawieszonych | Co trafia do powietrza? |
| :--- | :--- | :--- |
| **Naturalne** | rośliny i grzyby | pyłki kwiatowe, zarodniki grzybów |
| **Naturalne** | pustynie i suche gleby | pył mineralny (np. pył saharyjski docierający aż nad Polskę!) |
| **Naturalne** | morza i oceany | drobinki aerozolu morskiego (kryształki soli z rozbryzgujących się fal) |
| **Naturalne** | wulkany i naturalne pożary | popioły wulkaniczne, sadza i dym z pożarów lasów |
| **Antropogeniczne** | **niska emisja** (domowe piece i kotły na węgiel, drewno oraz spalane odpady) | sadza, popiół, drobne cząstki węgla, związki rakotwórcze (np. benzo[a]piren) |
| **Antropogeniczne** | transport drogowy | nie tylko spaliny z rur wydechowych, lecz także pył ze **ścierania opon, klocków hamulcowych i asfaltu** oraz wtórne unoszenie kurzu z jezdni |
| **Antropogeniczne** | przemysł i energetyka | pyły z hut, cementowni, kopalni odkrywkowych, elektrowni |
| **Antropogeniczne** | place budów i rolnictwo | pył cementowy i budowlany, pył glebowy z prac polowych |

```callout
kind: uwaga
title: Pułapka językowa – „niska emisja” NIE znaczy „mała emisja”!
text: 'Określenie **niska emisja** pochodzi od **niskiej wysokości kominów** (poniżej $40\ \text{m}$ – kominy domów jednorodzinnych, kamienic i rury wydechowe samochodów). W Polsce to właśnie domowe piece na paliwa stałe odpowiadają za największą część zimowego smogu pyłowego. Ponieważ dym uwalniany jest nisko nad ziemią, nie zdąży się rozproszyć i gromadzi się dokładnie na wysokości naszych dróg oddechowych.'
```

## PM10 i PM2,5: dlaczego rozmiar cząstki decyduje o naszym zdrowiu?

Do mierzenia niezwykle małych drobin pyłu milimetr jest jednostką zbyt dużą. Naukowcy używają więc **mikrometra ($\mu\text{m}$)**, czyli jednej tysięcznej milimetra ($1\ \mu\text{m} = 10^{-6}\ \text{m}$). Dla porównania ludzki włos ma grubość około $50$–$70\ \mu\text{m}$.

Liczby w zapisach **$\text{PM}_{10}$** i **$\text{PM}_{2{,}5}$** **nie oznaczają** składu chemicznego ani stężenia pyłu w powietrzu. Informują one wyłącznie o **maksymalnej średnicy aerodynamicznej** (czyli skutecznym rozmiarze w locie) cząstek wyrażonym w mikrometrach:

- **$\text{PM}_{10}$** – pył zawieszony złożony z cząstek o średnicy **nie większej niż $10\ \mu\text{m}$** ($\le 10\ \mu\text{m}$). Grubsze z nich zatrzymują się w nosie, gardle i oskrzelach, wywołując kaszel, podrażnienie oraz zaostrzenie astmy.
- **$\text{PM}_{2{,}5}$** – najdrobniejsza frakcja pyłu o średnicy **nie większej niż $2{,}5\ \mu\text{m}$** ($\le 2{,}5\ \mu\text{m}$). Każda cząstka $\text{PM}_{2{,}5}$ należy więc również do kategorii $\text{PM}_{10}$.

Cząstki $\text{PM}_{2{,}5}$ omijają naturalne filtry w nosie i oskrzelach, docierają głęboko do **pęcherzyków płucnych**, a stamtąd mogą przenikać do **krwiobiegu**. Zwiększają ryzyko chorób płuc, zawałów serca i udarów, a na swojej powierzchni przenoszą toksyczne metale ciężkie i związki rakotwórcze. Zobacz te różnice skali w poniższym modelu:

```scene
model: chemia/pyly-pm
title: 'Jak małe są pyły PM10 i PM2,5?'
caption: 'Wszystkie koła narysowano w jednej skali. Włos ma 50–70 µm grubości (tu 60 µm); ziarnko drobnego piasku dodano dla porównania. Pasek na dole pokazuje w uproszczeniu, jak głęboko docierają cząstki.'
height: 470
params: { widok: rozmiar }
controls:
  - { id: pokaz, label: Pokaż kolejno, type: slider, min: 1, max: 5, step: 1, value: 5 }
steps:
  - title: Zacznij od włosa
    text: 'Przekrój ludzkiego włosa: ok. $60\ \mu\text{m}$. Mikrometr ($\mu\text{m}$) to tysięczna część milimetra – sam włos ledwo widać gołym okiem.'
    state: { pokaz: 1 }
  - title: PM10
    text: '$\text{PM}_{10}$ to cząstki o średnicy **nie większej niż $10\ \mu\text{m}$** – ok. 6 razy mniejsze niż grubość włosa. Liczba w nazwie mówi o rozmiarze cząstek, a nie o ich stężeniu.'
    state: { pokaz: 2 }
  - title: PM2,5
    text: '$\text{PM}_{2{,}5}$ – cząstki **nie większe niż $2{,}5\ \mu\text{m}$**, ok. 24 razy mniejsze niż grubość włosa. Każda z nich należy też do frakcji $\text{PM}_{10}$.'
    state: { pokaz: 3 }
  - title: Dla porównania
    text: 'W tej samej skali pyłek roślin (ok. $30\ \mu\text{m}$) i drobne ziarnko piasku (ok. $90\ \mu\text{m}$). Ziarnka piasku szybko opadają, a drobny pył unosi się w powietrzu godzinami, nawet dniami.'
    state: { pokaz: 4 }
  - title: Jak głęboko docierają?
    text: 'Większe cząstki frakcji $\text{PM}_{10}$ zatrzymują się głównie w nosie, gardle i oskrzelach. $\text{PM}_{2{,}5}$ omijają te naturalne filtry, docierają do pęcherzyków płucnych i mogą przenikać do krwi.'
    state: { pokaz: 5 }
    focus: drogi-oddechowe
parts:
  - id: wlos
    name: Włos
    text: 'Grubość ludzkiego włosa to ok. 50–70 µm. W scenie – 60 µm, jak w porównaniu w tekście lekcji.'
  - id: pm10
    name: Pył PM10
    text: 'Cząstki o średnicy aerodynamicznej $\le 10\ \mu\text{m}$. Grubsze z nich zatrzymują się w nosie, gardle i oskrzelach – drażnią i wywołują kaszel.'
  - id: pm25
    name: Pył PM2,5
    text: 'Drobna frakcja, $\le 2{,}5\ \mu\text{m}$. Dociera do pęcherzyków płucnych i może przenikać do krwiobiegu; na swojej powierzchni przenosi m.in. metale ciężkie i związki rakotwórcze.'
  - id: pylek
    name: Pyłek roślin
    text: 'Naturalne źródło pyłów. Ziarno pyłku ma ok. $30\ \mu\text{m}$ – jest większe od cząstek $\text{PM}_{10}$.'
  - id: piasek
    name: Ziarnko piasku
    text: 'Drobny piasek ma ok. $90\ \mu\text{m}$ – szybko opada i nie unosi się długo w powietrzu.'
  - id: drogi-oddechowe
    name: Drogi oddechowe
    text: 'Uproszczony obraz: im mniejsza cząstka, tym głębiej wnika. Najdrobniejsze docierają aż do pęcherzyków płucnych, a stamtąd mogą trafić do krwi.'
```

Aby jeszcze lepiej utrwalić tę skalę, porównaj grubość cząstek pyłów z ludzkim włosem na prostym schemacie:

```text
  Ludzki wlos (ok. 60 um):      [============================================================]
  Pylek roslin (ok. 30 um):     [==============================]
  Pyl PM10 (<= 10 um):          [==========]   <- ok. 5-7 razy cienszy od wlosa (oskrzela)
  Pyl PM2,5 (<= 2,5 um):        [==]           <- ponad 20 razy cienszy od wlosa (krwiobieg!)
```

### Jak skutecznie ograniczać emisję pyłów antropogenicznych?

Walka ze smogiem pyłowym wymaga konsekwentnego łączenia działań w trzech skalach:

- **W skali domu i szkoły:** wymiana starych pieców bezklasowych („kopciuchów”) na pompy ciepła, ciepło sieciowe lub nowoczesne niskoemisyjne źródła. Równie ważna jest **termomodernizacja** (ocieplenie budynku zmniejszające zużycie paliwa) oraz bezwzględny zakaz spalania odpadów, plastiku i mokrego drewna.
- **W skali miasta i transportu:** rozwój sprawnego transportu zbiorowego i tras rowerowych, strefy czystego transportu, regularne czyszczenie ulic na mokro (ogranicza wtórne wzbijanie kurzu przez koła aut) oraz sadzenie pasów zieleni miejskiej.
- **W skali przemysłu:** stosowanie i kontrola **elektrofiltrów** (urządzeń wyłapujących cząstki pyłu ze spalin za pomocą pola elektrycznego), filtrów workowych i odpylaczy cyklonowych, a także zraszanie hałd i placów budowy.

---

## Projekt badawczy 1: Lokalny monitoring jakości powietrza

Czas zamienić teorię w badanie terenowe. W pierwszym projekcie zbadasz jakość powietrza w swojej miejscowości przez wybrany okres (najlepiej **7–14 dni**) i sprawdzisz **korelację** między zapyleniem a pogodą. **Korelacja** oznacza współwystępowanie zmian dwóch wielkości (np. spadek prędkości wiatru i wzrost stężenia pyłu), choć sama w sobie nie dowodzi jeszcze, że jedna wielkość bezpośrednio powoduje drugą.

Jednym z kluczowych zjawisk pogodowych wzmacniających smog jest **inwersja termiczna**. Zazwyczaj powietrze przy ziemi jest cieplejsze niż wyżej, więc swobodnie unosi się i rozprasza dym. Podczas inwersji ten układ się odwraca: ciężkie, zimne powietrze zalega w dolinie przy ziemi, a leżąca nad nim cieplejsza warstwa działa jak pokrywka blokująca pionowe mieszanie i więzi dym tuż nad dachami.

```steps
title: Plan realizacji projektu 1 krok po kroku
steps:
  - icon: 📍
    title: 'Krok 1: Wybierz źródło danych i okres pomiaru'
    text: 'Wybierz oficjalną stację pomiarową **GIOŚ** (*powietrze.gios.gov.pl*) najbliższą szkoły albo sieć czujników lokalnych (np. Airly, LookO2) lub szkolny czujnik pyłów. Ustal z osobą prowadzącą przedział czasu (np. $10$ lub $14$ kolejnych dni) i 2–3 stałe godziny odczytu (np. 7:30, 14:00, 21:00).'
  - icon: 📋
    title: 'Krok 2: Dokumentuj stężenia pyłów i pogodę'
    text: 'Dla każdego punktu czasowego zapisuj w arkuszu kalkulacyjnym: datę, godzinę, stężenie $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$ (w $\mu\text{g/m}^3$), temperaturę powietrza ($^\circ\text{C}$), prędkość wiatru ($\text{km/h}$ lub $\text{m/s}$) oraz opady (brak / deszcz / śnieg).'
  - icon: 📈
    title: 'Krok 3: Sporządź wykresy i poszukaj korelacji'
    text: 'Narysuj wykres zmian $\text{PM}_{2{,}5}$ i $\text{PM}_{10}$ w czasie (z zaznaczonymi normami dobowymi WHO lub UE) oraz porównaj go z wykresem temperatury i prędkości wiatru. Zwróć uwagę na godziny poranne i wieczorne oraz na dni bezwietrzne i mroźne.'
  - icon: 🔍
    title: 'Krok 4: Zinterpretuj wyniki i uwzględnij ograniczenia pomiaru'
    text: 'Sprawdź, czy silny wiatr i deszcz gwałtownie oczyszczają powietrze oraz czy spadek temperatury nasila emisję z pieców. Pamiętaj o krytycznej ocenie przyrządów: tanie czujniki optyczne (laserowe) mogą zawyżać wyniki podczas gęstej mgły i bardzo wysokiej wilgotności (kropelki wody udają pył!).'
  - icon: 📄
    title: 'Krok 5: Przygotuj raport z rekomendacjami'
    text: 'Opracuj zwięzły raport (cel, źródło danych, wykresy, wnioski dotyczące korelacji z pogodą i porą dnia oraz 2–3 konkretne propozycje działań dla swojej gminy lub szkoły).'
done: Plan monitoringu gotowy!
```

```scene
model: chemia/pyly-pm
title: 'Inwersja termiczna: smog pod „pokrywką”'
caption: 'Schemat doliny z domami ogrzewanymi piecami. Wykres po prawej pokazuje jakościowo, jak zmienia się temperatura powietrza z wysokością (bez liczb).'
height: 460
params: { widok: inwersja }
controls:
  - { id: inwersja, label: Inwersja termiczna, type: toggle, value: false }
steps:
  - title: Zwykły dzień
    text: 'Zwykle przy ziemi jest cieplej niż wyżej – linia na wykresie po prawej przechyla się w stronę zimna. Ciepłe powietrze z dymem unosi się, miesza i pył się rozprasza.'
    state: { inwersja: false }
  - title: Mroźny, bezwietrzny wieczór
    text: 'Lodowate, ciężkie powietrze zalega przy samej ziemi, a wyżej leży cieplejsza warstwa. Na wykresie temperatura najpierw **rośnie** z wysokością – to inwersja.'
    state: { inwersja: true }
    focus: profil-temperatury
  - title: Pokrywka na garnku
    text: 'Cieplejsza warstwa blokuje pionowe mieszanie powietrza. Dym z niskich kominów rozpływa się pod nią i zostaje na wysokości naszych dróg oddechowych.'
    state: { inwersja: true }
    focus: warstwa-ciepla
  - title: Twoja kolej
    text: 'Przełączaj inwersję i porównaj, gdzie zbiera się dym. W jakiej porze roku i dnia spodziewasz się najwyższych odczytów czujników w dolinie?'
    state: { inwersja: false }
parts:
  - id: kominy
    name: Niska emisja
    text: 'Kominy domów jednorodzinnych i kamienic (niższe niż $40\ \text{m}$). Dym uchodzi nisko nad ziemią – to „niska emisja”, a nie „mała emisja”.'
  - id: dym
    name: Dym z pyłem
    text: 'Sadza, popiół i drobne cząstki z pieców. Gdy powietrze się miesza, dym rozprasza się wysoko; przy inwersji zostaje przy ziemi.'
  - id: profil-temperatury
    name: Temperatura a wysokość
    text: 'Oś pionowa – wysokość, pozioma – temperatura. Zwykle wyżej jest zimniej. Przy inwersji przy ziemi jest najzimniej, a temperatura rośnie aż do ciepłej warstwy.'
  - id: warstwa-ciepla
    name: Cieplejsza warstwa
    text: 'Warstwa cieplejszego powietrza nad zimnym. Jak pokrywka na garnku więzi pył z kominów tuż nad dachami domów – zwłaszcza w dolinach i kotlinach.'
```

```callout
kind: ciekawostka
title: Dlaczego w mroźny, bezwietrzny wieczór smog wisi „pod przykrywką”?
text: 'Normalnie powietrze przy ziemi jest cieplejsze i unosi się w górę, rozpraszając dym. Czasem jednak zimą powstaje **inwersja termiczna**: ciężkie, lodowate powietrze zalega przy samej ziemi (zwłaszcza w dolinach i kotlinach), a nad nim leży warstwa cieplejszego powietrza. Ta górna warstwa działa jak szklana pokrywka na garnku – blokuje pionowe mieszanie powietrza i więzi pyły z kominów tuż nad dachami domów.'
```

```scene
model: chemia/pyly-pm
title: 'Dziennik pomiarów na wykresie'
caption: 'Słupki to trzy wiersze dziennika z tabeli poniżej. Przerywane linie – zalecenia WHO (2021) dla średniej dobowej: PM10 45 µg/m³, PM2,5 15 µg/m³. Pojedynczy odczyt godzinowy porównujemy z nimi tylko orientacyjnie. Kliknij kolumnę, żeby ją wybrać.'
height: 470
params: { widok: czujnik }
controls:
  - id: odczyt
    label: Odczyt
    type: choice
    value: 0
    options: [{ value: 0, label: '07:30' }, { value: 1, label: '14:00' }, { value: 2, label: '21:00' }]
steps:
  - title: Trzy odczyty jednego dnia
    text: 'Tak wyglądają na wykresie trzy wiersze dziennika z 12 stycznia. Żółte słupki to $\text{PM}_{10}$, różowe – $\text{PM}_{2{,}5}$, oba w $\mu\text{g/m}^3$. Pod wykresem – temperatura i wiatr z tych samych godzin.'
    state: { odczyt: 0 }
  - title: Linie zaleceń
    text: 'Przerywane linie to zalecenia WHO dla średniej dobowej: $45\ \mu\text{g/m}^3$ dla $\text{PM}_{10}$ i $15\ \mu\text{g/m}^3$ dla $\text{PM}_{2{,}5}$. Rano oba słupki są nad swoimi liniami.'
    state: { odczyt: 0 }
    focus: normy-who
  - title: Popołudnie
    text: 'O 14:00: $\text{PM}_{10}$ $34$, $\text{PM}_{2{,}5}$ $22\ \mu\text{g/m}^3$. Zapisz, jaka była wtedy temperatura i jak mocno wiało.'
    state: { odczyt: 1 }
  - title: Wieczór
    text: 'O 21:00 $\text{PM}_{2{,}5}$ wynosi $86\ \mu\text{g/m}^3$ – ok. $5{,}7$ razy więcej, niż zaleca WHO. W uwagach dziennika: bezwietrznie, czuć dym.'
    state: { odczyt: 2 }
  - title: Twoja kolej
    text: 'Klikaj kolumny i zestaw każdy odczyt z temperaturą i wiatrem. Jaką prawidłowość widzisz? Sprawdzisz ją w zadaniu poniżej i na danych z własnej okolicy.'
    state: { odczyt: 2 }
parts:
  - id: wykres
    name: Wykres stężeń
    text: 'Stężenie pyłu w mikrogramach na metr sześcienny powietrza ($\mu\text{g/m}^3$). Każda kolumna to jeden odczyt: $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$ z tej samej godziny.'
  - id: normy-who
    name: Zalecenia WHO
    text: 'Poziomy zalecane przez Światową Organizację Zdrowia dla średniej z całej doby. W raporcie projektu podaj, z jakich norm korzystasz (WHO albo UE).'
  - id: pogoda
    name: Pogoda
    text: 'Temperatura i prędkość wiatru zapisane razem ze stężeniami – bez nich nie znajdziesz korelacji.'
```

**Wzór tabeli do dziennika pomiarowego:**

| Data | Godzina | $\text{PM}_{10}$ ($\mu\text{g/m}^3$) | $\text{PM}_{2{,}5}$ ($\mu\text{g/m}^3$) | Temp. ($^\circ\text{C}$) | Wiatr ($\text{km/h}$) | Opady / uwagi (np. mgła) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| 12.01 | 07:30 | $68$ | $49$ | $-4$ | $5$ | brak, lekki szron |
| 12.01 | 14:00 | $34$ | $22$ | $+1$ | $14$ | brak, słonecznie |
| 12.01 | 21:00 | $118$ | $86$ | $-6$ | $2$ | bezwietrznie, czuć dym |

---

## Projekt badawczy 2: Historyczne dane o emisji CO₂ i klimacie

Drugi projekt badawczy łączy chemię środowiska z umiejętnością pracy z długimi seriami danych oraz **krytyczną oceną wiarygodności źródeł** z pierwszego rozdziału podręcznika.

Twoim zadaniem jest wyszukanie, przetworzenie i zinterpretowanie danych historycznych pokazujących:
1. jak zmieniała się antropogeniczna emisja i stężenie **$\text{CO}_2$** w atmosferze (wyrażane w **ppm** – liczbie cząsteczek $\text{CO}_2$ na milion cząsteczek powietrza),
2. jak zmieniały się wybrane **wskaźniki klimatu**: średnia temperatura powierzchni Ziemi, temperatura wód oceanicznych albo zasięg i grubość pokrywy lodowej (lodowców górskich i lodu morskiego w Arktyce).

Zanim sięgniesz po dane, przypomnij sobie mechanizm **efektu cieplarnianego**. Powierzchnia Ziemi nagrzewa się od Słońca i oddaje energię w postaci niewidzialnego promieniowania podczerwonego. Gazy cieplarniane (takie jak para wodna i $\text{CO}_2$) pochłaniają część tej podczerwieni i odsyłają ją z powrotem ku Ziemi – im więcej $\text{CO}_2$ w atmosferze, tym cieplejsza ustala się równowaga klimatyczna.

```scene
model: fizyka/efekt-cieplarniany
title: 'Więcej CO₂ – cieplejsza Ziemia'
caption: 'Model z lekcji fizyki: jedna warstwa atmosfery, fale nie w skali, sekunda w modelu to wiele lat. „Więcej CO₂” to mniej więcej dwa razy tyle co przed epoką przemysłową; liczby są orientacyjne.'
height: 480
controls:
  - id: gazy
    label: Gazy cieplarniane
    type: choice
    options: [{ value: brak, label: brak }, { value: naturalnie, label: naturalna ilość }, { value: wiecej, label: więcej CO₂ }]
    value: naturalnie
  - { id: podczerwien, label: Pokaż podczerwień, type: toggle, value: true }
steps:
  - title: Naturalna równowaga
    text: 'Przy naturalnej ilości pary wodnej i $\text{CO}_2$ (ok. $280\ \text{ppm}$ przed epoką przemysłową) Ziemia oddaje w kosmos tyle energii, ile dostaje od Słońca. **Bilans** wynosi zero, a średnia temperatura to ok. $+15\ ^\circ\text{C}$.'
    focus: bilans
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: CO₂ zatrzymuje podczerwień
    text: 'Cząsteczki trójatomowe – $\text{CO}_2$ i para wodna – pochłaniają podczerwień wysyłaną przez powierzchnię i oddają ją w losową stronę, także w dół. Dwuatomowe $\text{N}_2$ i $\text{O}_2$ jej nie zatrzymują.'
    focus: gazy
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: Dokładamy CO₂
    text: 'Spalanie paliw kopalnych podniosło stężenie $\text{CO}_2$ z ok. $280$ do ponad $420\ \text{ppm}$. W modelu dokładamy więcej – ok. dwa razy tyle co na początku. Mniej podczerwieni ucieka, bilans staje się chwilowo **dodatni**.'
    focus: bilans
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: wiecej, podczerwien: true }
  - title: Nowa, cieplejsza równowaga
    text: 'Powierzchnia nagrzewa się, aż bilans znów wynosi zero – przy wyższej temperaturze (w modelu ok. $+18\ ^\circ\text{C}$). W projekcie badawczym 2 sprawdzisz na prawdziwych danych, jak razem zmieniały się stężenie $\text{CO}_2$ i średnia temperatura.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: wiecej, podczerwien: true }
parts:
  - id: slonce
    name: Słońce
    text: 'Źródło energii dla Ziemi – głównie światło widzialne.'
  - id: powierzchnia
    name: Powierzchnia Ziemi
    text: 'Pochłania światło i wysyła podczerwień – tym więcej, im jest cieplejsza.'
  - id: azot-tlen
    name: Azot i tlen
    text: 'Cząsteczki dwuatomowe ($\text{N}_2$, $\text{O}_2$), razem ok. 99% powietrza. Podczerwieni prawie nie pochłaniają.'
  - id: gazy
    name: Gazy cieplarniane
    text: 'Para wodna, $\text{CO}_2$, metan. Pochłaniają podczerwień i część energii oddają z powrotem w dół.'
  - id: termometr
    name: Termometr
    text: 'Średnia temperatura powierzchni. Zmienia się stopniowo, aż ustali się nowa równowaga.'
  - id: bilans
    name: Bilans energii
    text: 'Różnica między energią przychodzącą od Słońca a uciekającą w kosmos. Dodatni bilans – planeta się ogrzewa.'
```

Skąd naukowcy znają stężenie $\text{CO}_2$ sprzed stu, a nawet kilkuset tysięcy lat? Korzystają z dwóch uzupełniających się metod. **Krzywa Keelinga** to wykres ciągłych, bezpośrednich pomiarów stężenia $\text{CO}_2$ prowadzonych od 1958 roku w obserwatorium na wulkanie **Mauna Loa na Hawajach** (z dala od fabryk i wielkich miast). Wykres pokazuje długofalowy wzrost (z ok. $315\ \text{ppm}$ w 1958 r. do ponad $420\ \text{ppm}$ obecnie) oraz coroczne wahania sezonowe wywołane fotosyntezą roślin na półkuli północnej.

Starsze epoki badamy dzięki **rdzeniom lodowym** – długim walcom lodu wywierconym z lądolodów Antarktydy i Grenlandii. Zamarzający śnieg zamyka w sobie maleńkie pęcherzyki dawnego powietrza, więc analiza takiego lodu pozwala odtworzyć skład atmosfery aż **$800\ 000$ lat wstecz**. Przed rewolucją przemysłową stężenie $\text{CO}_2$ utrzymywało się przez tysiące lat w okolicach **$280\ \text{ppm}$**.

```timeline
title: Kluczowe punkty w historii danych o CO₂ i klimacie
events:
  - year: 1750
    label: 'Przed rewolucją przemysłową (~280 ppm)'
    text: 'Dane z pęcherzyków powietrza w rdzeniach lodowych Antarktydy wskazują stabilne stężenie $\text{CO}_2$ w okolicach $280\ \text{ppm}$.'
  - year: 1896
    label: 'Obliczenia Svante Arrheniusa'
    text: 'Szwedzki chemik i noblista jako pierwszy wyliczył ilościowo, jak wzrost stężenia $\text{CO}_2$ ze spalania węgla może podnosić średnią temperaturę Ziemi.'
  - year: 1958
    label: 'Początek krzywej Keelinga (~315 ppm)'
    text: 'Charles Keeling uruchamia ciągłe, niezwykle dokładne pomiary $\text{CO}_2$ w obserwatorium Mauna Loa na Hawajach.'
  - year: 1988
    label: 'Powstanie IPCC'
    text: 'ONZ powołuje Międzyrządowy Zespół ds. Zmian Klimatu, który syntetyzuje tysiące recenzowanych badań z całego świata.'
  - year: 2015
    label: 'Przekroczenie progu 400 ppm'
    text: 'Średnie globalne stężenie $\text{CO}_2$ w atmosferze na stałe przekracza $400\ \text{ppm}$ – poziom niewidziany na Ziemi od milionów lat.'
  - year: 2024
    label: 'Ponad 420 ppm i rekordy temperatur'
    text: 'Stężenie $\text{CO}_2$ przekracza $420\ \text{ppm}$ (ponad $50\%$ więcej niż przed epoką przemysłową), a dane NOAA i NASA potwierdzają najcieplejszą dekadę w historii pomiarów.'
```

### Jak oceniać wiarygodność źródeł danych klimatycznych?

W internecie obok rzetelnych baz naukowych krąży mnóstwo wykresów zmanipulowanych lub wyrwanych z kontekstu. W raporcie z projektu 2 zawsze wyraźnie podawaj źródło każdego wykresu i oceń je według poniższych kryteriów:

| Wiarygodne źródła danych (warto cytować!) | Sygnały ostrzegawcze – możliwe manipulacje (sprawdź dwa razy!) |
| :--- | :--- |
| **NOAA** (Global Monitoring Laboratory – krzywa Keelinga, dane oceaniczne) | brak podanego autora, instytucji, metodologii pomiaru lub linku do surowych danych |
| **NASA** (Global Climate Change / Vital Signs – temperatura, lód morski, poziom mórz) | **wybieranie „wisienek” (*cherry-picking*)** – pokazywanie krótkiego wycinka 5–7 lat zamiast wieloletniego trendu ($30+$ lat) |
| **IMGW-PIB** (Instytut Meteorologii i Gospodarki Wodnej – dane klimatyczne dla Polski) | **mylenie pogody z klimatem** (np. „wczoraj spadł śnieg, więc nie ma globalnego ocieplenia”) |
| **IPCC** (raporty syntetyczne) oraz **GIOŚ** (jakość powietrza w Polsce) | zniekształcona skala wykresu (np. ucięta lub sztucznie rozciągnięta oś bez oznaczenia) |
| **Our World in Data** (przejrzyste wizualizacje z linkami do pierwotnych baz, np. Global Carbon Project) | tekst emocjonalny, spiskowy lub sponsorowany, powołujący się na anonimowych „ekspertów” zamiast recenzowanych publikacji |

## Ćwiczenia analityczne (trening przed raportem)

```match
title: Połącz termin lub źródło z jego właściwym opisem
pairs:
  - { left: 'Pył $\text{PM}_{2{,}5}$', right: 'cząstki o średnicy $\le 2{,}5\ \mu\text{m}$, mogące docierać do pęcherzyków płucnych i krwiobiegu' }
  - { left: 'Niska emisja', right: 'zanieczyszczenia uwalniane z niskich kominów (do $40\ \text{m}$) i transportu' }
  - { left: 'Pył saharyjski i aerozol morski', right: 'przykłady naturalnych zanieczyszczeń pyłowych' }
  - { left: 'Krzywa Keelinga (Mauna Loa)', right: 'ciągły zapis pomiarów stężenia $\text{CO}_2$ w atmosferze od 1958 roku' }
  - { left: 'Rdzenie lodowe z Antarktydy', right: 'źródło historycznych danych o składzie powietrza sprzed setek tysięcy lat' }
```

```reveal
title: 'Zadanie analityczne (trening do projektu 1): Rozszyfruj trzy dni pomiarowe'
prompt: |
  Zespół uczniowski zebrał w styczniu trzy pomiary o godzinie 20:00 ze stacji GIOŚ w tym samym mieście:
  - Dzień 1: $\text{PM}_{2{,}5} = 18\ \mu\text{g/m}^3$, temperatura $+4^\circ\text{C}$, wiatr $28\ \text{km/h}$, przelotny deszcz.
  - Dzień 2: $\text{PM}_{2{,}5} = 52\ \mu\text{g/m}^3$, temperatura $-1^\circ\text{C}$, wiatr $10\ \text{km/h}$, bez opadów.
  - Dzień 3: $\text{PM}_{2{,}5} = 135\ \mu\text{g/m}^3$, temperatura $-9^\circ\text{C}$, wiatr $2\ \text{km/h}$, bez opadów.

  Sformułuj dwa wnioski dotyczące korelacji stężenia pyłów z warunkami pogodowymi.
hint: 'Porównaj, jak zmienia się stężenie $\text{PM}_{2{,}5}$, gdy spada temperatura oraz gdy słabnie wiatr i ustają opady.'
answer: 'Wniosek 1: **Spadek temperatury powietrza koreluje z gwałtownym wzrostem stężenia $\text{PM}_{2{,}5}$**, ponieważ podczas silnego mrozu mieszkańcy intensywniej ogrzewają budynki w piecach na paliwa stałe (rośnie niska emisja). Wniosek 2: **Silny wiatr i opady deszczu drastycznie obniżają stężenie pyłów** (wiatr rozprasza zanieczyszczenia, a krople deszczu wymywają je z powietrza), podczas gdy cisza wiatrowa (Dzień 3) sprzyja kumulacji smogu przy ziemi.'
```

```reveal
title: 'Zadanie analityczne (trening do projektu 2): Sprawdź twierdzenie z internetu'
prompt: 'W mediach społecznościowych ktoś zamieszcza fragment krzywej Keelinga obejmujący tylko pół roku – od maja do września – na którym linia stężenia $\text{CO}_2$ lekko opada, i podpisuje wykres: „Patrzcie, poziom $\text{CO}_2$ spada, naukowcy nas okłamują!”. Jakie zjawisko przyrodnicze wykorzystano tu do manipulacji i jaki błąd poznawczy lub logiczny tu widać?'
hint: 'Przypomnij sobie, co robi roślinność na półkuli północnej od wiosny do jesieni i jak nazywa się wycinanie wygodnego fragmentu danych.'
answer: 'To klasyczny przykład manipulacji danymi przez wybiórcze dobranie okresu (**cherry-picking**). Między majem a wrześniem na półkuli północnej (gdzie znajduje się większość lądów i lasów Ziemi) trwa pełnia sezonu wegetacyjnego, więc rośliny intensywnie pochłaniają $\text{CO}_2$ w fotosyntezie i krzywa Keelinga tworzy coroczny sezonowy dołek. Już jesienią i zimą stężenie znów rośnie wyżej niż rok wcześniej – pełny wieloletni trend od 1958 roku jest jednoznacznie rosnący.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co dokładnie oznacza zapis PM2,5 w komunikacie o jakości powietrza?'
    options:
      - text: 'Pył zawieszony złożony z cząstek o średnicy aerodynamicznej nie większej niż $2{,}5\ \mu\text{m}$.'
        correct: true
      - text: 'Stężenie pyłów wynoszące dokładnie $2{,}5\ \mu\text{g/m}^3$.'
        feedback: 'Liczba $2{,}5$ określa maksymalny rozmiar cząstki w mikrometrach ($\mu\text{m}$), a nie jej stężenie w metrze sześciennym.'
      - text: 'Pył złożony z cząstek większych niż $2{,}5\ \text{mm}$.'
        feedback: 'Jednostką jest mikrometr ($\mu\text{m}$ – milionowa część metra), a znak nierówności brzmi „nie większych niż”, czyli $\le 2{,}5\ \mu\text{m}$.'
  - question: 'Dlaczego pył PM2,5 jest groźniejszy dla zdrowia niż grubsze frakcje pyłu (np. cząstki o średnicy 8–10 μm)?'
    options:
      - text: 'Ponieważ omija naturalne bariery górnych dróg oddechowych, dociera aż do pęcherzyków płucnych i może przenikać do krwiobiegu.'
        correct: true
      - text: 'Ponieważ jest cięższy i szybciej opada na chodniki.'
        feedback: 'Jest dokładnie odwrotnie – mniejsze cząstki $\text{PM}_{2{,}5}$ unoszą się w powietrzu znacznie dłużej niż cięższe ziarna pyłu.'
      - text: 'Ponieważ składa się wyłącznie z czystego dwutlenku węgla.'
        feedback: 'Dwutlenek węgla jest gazem, a pył $\text{PM}_{2{,}5}$ to mikroskopijne cząstki stałe i kropelki cieczy.'
  - question: 'Który zestaw zawiera WYŁĄCZNIE antropogeniczne źródła pyłów zawieszonych?'
    options:
      - text: 'domowe piece węglowe, ścieranie opon i klocków hamulcowych, cementownie'
        correct: true
      - text: 'wybuchy wulkanów, pyłki roślin, ścieranie opon'
        feedback: 'Wulkany i pyłki roślin są źródłami naturalnymi.'
      - text: 'aerozol morski, pył saharyjski, domowe kominki'
        feedback: 'Aerozol morski i pył saharyjski to źródła naturalne.'
  - question: 'Jakie dwie informacje o stężeniu CO₂ można odczytać bezpośrednio z wieloletniej krzywej Keelinga (Mauna Loa, od 1958 r.)?'
    options:
      - text: 'Długofalowy trend rosnący (od ok. $315\ \text{ppm}$ do ponad $420\ \text{ppm}$) oraz regularne roczne wahania sezonowe związane z cyklem roślinności.'
        correct: true
      - text: 'Stały poziom $280\ \text{ppm}$ bez żadnych wahań od 1958 roku.'
        feedback: 'Poziom ok. $280\ \text{ppm}$ panował przed rewolucją przemysłową (znamy go z rdzeni lodowych), a od 1958 r. krzywa wyraźnie rośnie.'
      - text: 'Wyłącznie poziom zapylenia $\text{PM}_{10}$ na Hawajach.'
        feedback: 'Krzywa Keelinga dotyczy stężenia gazowego dwutlenku węgla ($\text{CO}_2$), a nie pyłów zawieszonych.'
  - question: 'Które z poniższych działań rzeczywiście ograniczają emisję pyłów antropogenicznych w miastach?'
    multiple: true
    options:
      - { text: 'wymiana starych pieców węglowych oraz termomodernizacja budynków', correct: true }
      - { text: 'rozwój transportu zbiorowego i czyszczenie ulic na mokro', correct: true }
      - { text: 'stosowanie elektrofiltrów i filtrów workowych w przemyśle', correct: true }
      - { text: 'palenie suchych plastikowych butelek w celu dogrzania domu' }
    explanation: 'Spalanie jakichkolwiek odpadów z tworzyw sztucznych uwalnia ogromne ilości toksycznych pyłów i rakotwórczych związków – jest nielegalne i skrajnie szkodliwe dla zdrowia.'
```

## Podsumowanie

- Zanieczyszczenia pyłowe (**pyły zawieszone PM**) dzielą się na **naturalne** (pyłki roślin, pył glebowy i saharyjski, aerozol morski, popioły wulkaniczne) oraz **antropogeniczne** (niska emisja z domowych pieców, ścieranie opon i hamulców, spaliny, przemysł, budowy).
- **$\text{PM}_{10}$** oznacza cząstki o średnicy aerodynamicznej $\le 10\ \mu\text{m}$ (docierają do górnych dróg oddechowych i oskrzeli), a **$\text{PM}_{2{,}5}$** oznacza cząstki o średnicy $\le 2{,}5\ \mu\text{m}$ (docierają do pęcherzyków płucnych i przenikają do krwiobiegu).
- Emisję pyłów antropogenicznych ograniczają: likwidacja „kopciuchów”, termomodernizacja budynków, transport zbiorowy, mycie ulic na mokro oraz filtry przemysłowe.
- **Projekt badawczy 1** pozwala zbadać na realnych danych (GIOŚ / czujniki lokalne) korelację stężenia pyłów z temperaturą, wiatrem, inwersją termiczną i porą dnia.
- **Projekt badawczy 2** łączy analizę historycznych danych $\text{CO}_2$ (rdzenie lodowe, krzywa Keelinga) i klimatu z krytyczną weryfikacją źródeł (NOAA, NASA, IMGW-PIB, IPCC).
