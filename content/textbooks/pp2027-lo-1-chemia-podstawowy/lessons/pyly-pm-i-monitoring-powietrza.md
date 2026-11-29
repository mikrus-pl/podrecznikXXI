---
title: "Pyły PM10 i PM2,5 oraz projekt monitoringu powietrza i klimatu"
requirements: ["I.10", "S1.1", "S1.2"]
minutes: 45
status: szkic
goals:
  - 'podzielisz zanieczyszczenia pyłowe na naturalne i antropogeniczne oraz precyzyjnie zinterpretujesz zapisy PM10 i PM2,5,'
  - 'zaproponujesz konkretne działania ograniczające emisję pyłów antropogenicznych w skali domu, miasta i przemysłu,'
  - 'zaplanujesz i przeprowadzisz dwa doświadczenia edukacyjne: lokalny monitoring jakości powietrza (S1.1) oraz analizę historycznych danych emisji CO₂ i klimatu z oceną wiarygodności źródeł (S1.2).'
keywords: [pył zawieszony, PM10, PM2.5, niska emisja, smog, inwersja termiczna, monitoring jakości powietrza, krzywa Keelinga, rdzenie lodowe, wiarygodność źródeł]
---

## Czerwony alarm na ekranie telefonu w mroźny wieczór

Jest mroźny, bezwietrzny styczniowy wieczór. Powietrze pachnie dymem z kominów, wokół ulicznych latarni widać gęstą, mleczną poświatę, a aplikacja pogodowa w telefonie wyświetla ostrzeżenie: **„$\text{PM}_{2{,}5}$: $130\ \mu\text{g/m}^3$ – unikaj aktywności na zewnątrz!”**.

Co właściwie oznaczają tajemnicze symbole **$\text{PM}_{10}$** i **$\text{PM}_{2{,}5}$**? Dlaczego w tym samym mieście w ciepły, wietrzny wtorek czujniki pokazują zielone światło, a w bezwietrzną, mroźną sobotę biją na alarm? W tej lekcji najpierw poznasz chemię i fizykę pyłów zawieszonych, a potem przejdziesz do **dwóch praktycznych projektów badawczych roku bazowego** (`S1.1` i `S1.2`), w których samodzielnie przeanalizujesz prawdziwe dane ze swojej okolicy i ze światowych obserwatoriów klimatycznych!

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

Liczby w zapisach **$\text{PM}_{10}$** oraz **$\text{PM}_{2{,}5}$** nie mówią o składzie chemicznym ani o stężeniu pyłu – informują o jego **maksymalnej wielkości**, mierzonej w **mikrometrach ($\mu\text{m}$)**, gdzie $1\ \mu\text{m} = 10^{-6}\ \text{m}$ (jedna tysięczna milimetra):

- **$\text{PM}_{10}$** – pył zawieszony złożony z cząstek o średnicy aerodynamicznej **nie większej niż $10\ \mu\text{m}$** ($\le 10\ \mu\text{m}$).
  - Większość grubszych cząstek tej frakcji zatrzymuje się w nosie, gardle i górnych drogach oddechowych oraz oskrzelach. Wywołuje podrażnienie gardła, kaszel, stany zapalne oskrzeli i nasila objawy astmy.
- **$\text{PM}_{2{,}5}$** – drobna frakcja pyłu zawieszonego o średnicy aerodynamicznej **nie większej niż $2{,}5\ \mu\text{m}$** ($\le 2{,}5\ \mu\text{m}$).
  - Uwaga: wszystkie cząstki $\text{PM}_{2{,}5}$ mieszczą się także w kategorii $\text{PM}_{10}$! Są tak niewyobrażalnie drobne, że omijają naturalne filtry w nosie i oskrzelach, docierają głęboko do **pęcherzyków płucnych**, a stamtąd mogą przenikać wprost do **krwiobiegu**. Zwiększają ryzyko chorób płuc, zawałów serca, udarów oraz przenoszą na swojej powierzchni toksyczne metale ciężkie i związki rakotwórcze.

Aby wyobrazić sobie tę skalę, porównaj cząstki pyłów z grubością ludzkiego włosa (50–70 μm):

```text
  Ludzki wlos (ok. 60 um):      [============================================================]
  Pylek roslin (ok. 30 um):     [==============================]
  Pyl PM10 (<= 10 um):          [==========]   <- ok. 5-7 razy cienszy od wlosa (oskrzela)
  Pyl PM2,5 (<= 2,5 um):        [==]           <- ponad 20 razy cienszy od wlosa (krwiobieg!)
```

### Jak skutecznie ograniczać emisję pyłów antropogenicznych?

Walka ze smogiem pyłowym nie wymaga magii, lecz konsekwentnego łączenia działań w trzech skalach:

- **W skali domu i szkoły:** wymiana starych pieców bezklasowych („kopciuchów”) na pompy ciepła, ciepło sieciowe lub nowoczesne niskoemisyjne źródła, **termomodernizacja** budynków (dobrze ocieplony dom spala znacznie mniej paliwa!), bezwzględny zakaz spalania odpadów, plastiku i wilgotnego drewna.
- **W skali miasta i transportu:** rozwój szybkiego transportu zbiorowego i tras rowerowych, strefy czystego transportu, regularne czyszczenie ulic na mokro (ogranicza ponowne wzbijanie pyłu przez koła aut), sadzenie pasów zieleni miejskiej.
- **W skali przemysłu:** montaż i rygorystyczny nadzór nad **elektrofiltrami**, filtrami workowymi i odpylaczami cyklonowymi w elektrowniach oraz fabrykach, a także zraszanie hałd i placów budowy.

---

## Projekt badawczy 1 (S1.1): Lokalny monitoring jakości powietrza

Czas zamienić teorię w prawdziwe badanie terenowe! W ramach doświadczenia edukacyjnego `S1.1` zbadasz jakość powietrza w swojej miejscowości lub regionie przez wybrany okres (najlepiej **7–14 dni**) i sprawdzisz, jak stężenie pyłów koreluje z pogodą oraz porą dnia.

```steps
title: Plan realizacji projektu S1.1 krok po kroku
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

```callout
kind: ciekawostka
title: Dlaczego w mroźny, bezwietrzny wieczór smog wisi „pod przykrywką”?
text: 'Normalnie powietrze przy ziemi jest cieplejsze i unosi się w górę, rozpraszając dym. Czasem jednak zimą powstaje **inwersja termiczna**: ciężkie, lodowate powietrze zalega przy samej ziemi (zwłaszcza w dolinach i kotlinach), a nad nim leży warstwa cieplejszego powietrza. Ta górna warstwa działa jak szklana pokrywka na garnku – blokuje pionowe mieszanie powietrza i więzi pyły z kominów tuż nad dachami domów.'
```

**Wzór tabeli do dziennika pomiarowego (`S1.1`):**

| Data | Godzina | $\text{PM}_{10}$ ($\mu\text{g/m}^3$) | $\text{PM}_{2{,}5}$ ($\mu\text{g/m}^3$) | Temp. ($^\circ\text{C}$) | Wiatr ($\text{km/h}$) | Opady / uwagi (np. mgła) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| 12.01 | 07:30 | $68$ | $49$ | $-4$ | $5$ | brak, lekki szron |
| 12.01 | 14:00 | $34$ | $22$ | $+1$ | $14$ | brak, słonecznie |
| 12.01 | 21:00 | $118$ | $86$ | $-6$ | $2$ | bezwietrznie, czuć dym |

---

## Projekt badawczy 2 (S1.2): Historyczne dane o emisji CO₂ i klimacie

Drugie doświadczenie edukacyjne roku bazowego (`S1.2`) łączy chemię środowiska z umiejętnością pracy z długimi seriami danych oraz **krytyczną oceną wiarygodności źródeł** z pierwszego rozdziału podręcznika.

Twoim zadaniem jest wyszukanie, przetworzenie i zinterpretowanie danych historycznych pokazujących:
1. jak zmieniała się antropogeniczna emisja i stężenie **$\text{CO}_2$** w atmosferze (wyrażane w **ppm** – liczbie cząsteczek $\text{CO}_2$ na milion cząsteczek powietrza),
2. jak zmieniały się wybrane **wskaźniki klimatu**: średnia temperatura powierzchni Ziemi, temperatura wód oceanicznych albo zasięg i grubość pokrywy lodowej (lodowców górskich i lodu morskiego w Arktyce).

Skąd naukowcy znają stężenie $\text{CO}_2$ sprzed stu, a nawet kilkuset tysięcy lat? Z dwóch uzupełniających się metod:
- **Od 1958 roku – bezpośrednie pomiary instrumentalne (krzywa Keelinga):** amerykański chemik Charles David Keeling rozpoczął precyzyjne pomiary $\text{CO}_2$ w obserwatorium na wulkanie **Mauna Loa na Hawajach**, z dala od fabryk i wielkich miast. Wykres pokazuje zarówno nieprzerwany trend wzrostowy (z ok. $315\ \text{ppm}$ w 1958 r. do ponad $420\ \text{ppm}$ obecnie), jak i regularne coroczne „ząbki piły” (latem na półkuli północnej rośliny intensywnie pochłaniają $\text{CO}_2$ w fotosyntezie, a zimą oddychanie i rozkład materii podnoszą jego stężenie!).
- **Wcześniejsze tysiąclecia – rdzenie lodowe z Antarktydy i Grenlandii:** kiedy pada śnieg i zamienia się w gruby lądolód, w lodzie zamykają się maleńkie pęcherzyki powietrza z danej epoki. Wiercąc kilkukilometrowe rdzenie lodowe, chemicy mierzą skład powietrza aż **$800\ 000$ lat wstecz**! Przed rewolucją przemysłową stężenie $\text{CO}_2$ przez tysiące lat utrzymywało się na stabilnym poziomie około **$280\ \text{ppm}$**.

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

W internecie obok rzetelnych baz naukowych krąży mnóstwo wykresów zmanipulowanych lub wyrwanych z kontekstu. W raporcie `S1.2` zawsze wyraźnie podawaj źródło każdego wykresu i oceń je według poniższych kryteriów:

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
title: 'Zadanie analityczne (trening S1.1): Rozszyfruj trzy dni pomiarowe'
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
title: 'Zadanie analityczne (trening S1.2): Sprawdź twierdzenie z internetu'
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
- Projekt **`S1.1`** pozwala zbadać na realnych danych (GIOŚ / czujniki lokalne) korelację stężenia pyłów z temperaturą, wiatrem, inwersją termiczną i porą dnia.
- Projekt **`S1.2`** łączy analizę historycznych danych $\text{CO}_2$ (rdzenie lodowe, krzywa Keelinga) i klimatu z krytyczną weryfikacją źródeł (NOAA, NASA, IMGW-PIB, IPCC).
