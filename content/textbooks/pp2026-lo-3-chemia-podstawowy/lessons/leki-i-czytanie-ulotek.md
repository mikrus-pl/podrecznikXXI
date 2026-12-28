---
title: "Chemia w domowej apteczce: jak działają leki na zgagę, węgiel aktywny, witaminy i leki przeciwbólowe?"
requirements: ["XXI.1", "XXI.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie cząsteczek mechanizmy działania środków na zgagę, węgla aktywnego, preparatów witaminowych oraz leków przeciwbólowych i przeciwgorączkowych,'
  - 'zapiszesz równania reakcji zobojętniania kwasu solnego w żołądku przez węglan wapnia i wodorotlenek magnezu,'
  - 'odróżnisz adsorpcję od absorpcji, witaminy rozpuszczalne w wodzie od rozpuszczalnych w tłuszczach oraz lek bez recepty (OTC) od suplementu diety,'
  - 'przeanalizujesz ulotkę produktu leczniczego pod kątem substancji czynnej, dawkowania, interakcji i działań niepożądanych.'
keywords: [substancja czynna, zobojętnianie, adsorpcja, węgiel aktywny, witaminy, hiperwitaminoza, lek OTC, suplement diety, prostaglandyny, NLPZ]
---

## Magiczna tabletka? Nie – czysta chemia i fizyka!

Otwórz w myślach domową apteczkę. Na jednej półce stoją tabletki na zgagę, kapsułki z węglem, kulki z witaminą D w oleju, saszetki na grypę i leki przeciwbólowe. Z perspektywy pacjenta działają podobnie: połykasz tabletkę, popijasz wodą i po pół godzinie objaw słabnie.

W rzeczywistości **żaden lek nie ma radaru ani nie „wie”, gdzie boli**. W każdej tabletce najważniejsza jest **substancja czynna** – konkretny związek chemiczny wywołujący działanie lecznicze. Towarzyszą jej **substancje pomocnicze** (np. skrobia, celuloza, stearynian magnezu), które nie leczą, lecz nadają tabletce kształt, smak lub ułatwiają jej rozpuszczenie w żołądku.

Każda substancja czynna podlega prawom chemii i fizyki. Jedna wchodzi w zwykłą reakcję kwas–zasada w żołądku, druga wiąże toksyny na swojej powierzchni bez wchłaniania do krwi, a trzecia blokuje konkretny enzym w komórkach. Rozłóżmy na czynniki pierwsze cztery główne grupy preparatów z domowej apteczki.

```recap
title: Przypomnienie – skala pH, polarność i grupy funkcyjne w lekach
tabs:
  - label: Skala pH i zobojętnianie
    text: |
      Skala pH opisuje odczyn roztworu wodnego ($\text{pH} < 7$ to odczyn kwasowy, $\text{pH} = 7$ – obojętny). W reakcji zobojętniania zasada wiąże jony $\text{H}^+$ kwasu, tworząc wodę i sól.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/skala-ph-i-odczyn-roztworow-soli
  - label: Polarność i rozpuszczalność
    text: |
      Zasada „podobne rozpuszcza się w podobnym” sprawia, że cząsteczki z polarnymi grupami (np. $-\text{OH}$) rozpuszczają się w wodzie, a cząsteczki z długimi fragmentami niepolarnymi – w tłuszczach.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
  - label: Grupy funkcyjne w lekach
    text: |
      Budowa cząsteczki leku – w tym jej grupy funkcyjne – decyduje o rozpuszczalności, wchłanianiu i sposobie oddziaływania z białkami organizmu.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/rozpoznawanie-grup-w-lekach-i-naturze
```

## 1. Środki na zgagę i nadkwasotę – reakcja zobojętniania w żołądku

### Głębokie „dlaczego?”: skąd bierze się pieczenie w przełyku?

Twój żołądek wypełnia sok żołądkowy zawierający **kwas solny ($\text{HCl}$)** o bardzo niskim $\text{pH}$ ($1{,}5\text{–}2{,}0$). Kwas ten zabija bakterie z jedzenia i uruchamia **enzymy** (wyspecjalizowane białka przyspieszające reakcje chemiczne, tu: trawiące białka pokarmowe). Przed samotrawieniem chroni żołądek gruba warstwa zasadowego śluzu.

Problem pojawia się przy **refluksie**, czyli cofaniu się kwaśnej treści żołądka w górę do przełyku, który nie ma tak grubej warstwy śluzu. Jony wodorowe $\text{H}^+$ drażnią wtedy błonę śluzową i wywołują piekącą **zgagę**.

Jak szybko zmniejszyć stężenie jonów $\text{H}^+$? Podając substancję o charakterze zasadowym (środek zobojętniający, zwany **antacidum**), która wiąże kwas w **reakcji zobojętniania** – reakcji kwasu z zasadą lub węglanem dającej wodę i sól oraz podnoszącej pH.

Przypomnij sobie mechanizm zobojętniania na modelu drobinowym.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Przypomnij sobie w obrazie: zasada wiąże jony H⁺'
caption: 'Model: w zlewce jest kwas solny, a wkraplana zasada to NaOH. Leki na zgagę zawierają inne zasadowe substancje (dalej w lekcji), ale istota jest ta sama: ubywa jonów H⁺. Liczby drobin są umowne. To ilustracja reakcji, a nie wskazówka dawkowania.'
height: 460
params: { widok: zobojetnianie, wskaznik: brak, kierunek: zasada-do-kwasu }
controls:
  - { id: krople, label: Wkroplone krople zasady, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: Kwas solny
    text: 'W lupie widać jony $\text{H}^+$ – to one drażnią ściankę przełyku. Odczyn jest silnie kwasowy.'
    state: { krople: 0, wkraplanie: false, sol: false }
    focus: jon-h
  - title: Pierwsza kropla zasady
    text: 'Każdy jon $\text{OH}^-$ z kropli łączy się z jednym jonem $\text{H}^+$ w cząsteczkę wody. Jonów $\text{H}^+$ ubyło.'
    state: { krople: 1, wkraplanie: false, sol: false }
    focus: woda
  - title: Coraz mniej jonów H⁺
    text: 'Po kolejnych kroplach wolnych jonów $\text{H}^+$ jest coraz mniej, pH rośnie.'
    state: { krople: 3, wkraplanie: false, sol: false }
    focus: skala
  - title: Zobojętnienie
    text: 'Gdy liczba dodanych jonów $\text{OH}^-$ zrówna się z liczbą jonów $\text{H}^+$, zostaje woda i jony soli.'
    state: { krople: 5, wkraplanie: false, sol: true }
    focus: sol
parts:
  - id: jon-h
    name: Jony H⁺
    text: 'Odpowiadają za kwasowy odczyn soku żołądkowego.'
  - id: jon-oh
    name: Jony OH⁻
    text: 'Pochodzą z zasady. Każdy wiąże jeden jon $\text{H}^+$.'
  - id: woda
    name: Woda
    text: 'Produkt reakcji $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$.'
  - id: sol
    name: Jony soli
    text: 'Zostają w roztworze – w zobojętnianiu nie biorą udziału.'
  - id: skala
    name: Skala pH
    text: 'Pokazuje odczyn roztworu po każdej kropli.'
```

Najczęściej stosowane substancje czynne w lekach na zgagę to:
- **węglan wapnia ($\text{CaCO}_3$)** – ten sam związek, który tworzy kredę i marmur, tyle że farmaceutycznie czysty,
- **wodorotlenek magnezu ($\text{Mg(OH)}_2$)** oraz **wodorotlenek glinu ($\text{Al(OH)}_3$)**,
- **wodorowęglan sodu ($\text{NaHCO}_3$)** – znany z kuchni jako soda oczyszczona.

Zobacz, co dzieje się na poziomie równań chemicznych. Gdy połykasz lub ssiesz tabletkę z węglanem wapnia, zachodzi reakcja:

$$
\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow
$$

Kwas solny zamienia się w rozpuszczalną sól (chlorek wapnia), wodę i gazowy dwutlenek węgla (stąd po takich tabletkach czasem pojawia się odbijanie). Z kolei wodorotlenki metali, takie jak wodorotlenek magnezu lub glinu, zobojętniają kwas **bez wydzielania gazu**:

$$
\text{Mg(OH)}_2 + 2\text{HCl} \to \text{MgCl}_2 + 2\text{H}_2\text{O}
$$

$$
\text{Al(OH)}_3 + 3\text{HCl} \to \text{AlCl}_3 + 3\text{H}_2\text{O}
$$

Dlaczego producenci leków często łączą $\text{Mg(OH)}_2$ i $\text{Al(OH)}_3$ w jednej tabletce lub zawiesinie? Bo ich działania niepożądane wzajemnie się równoważą: sole magnezu mają tendencję do rozluźniania stolca (działają lekko przeczyszczająco), a sole glinu – do wywoływania zaparć (u osób z chorobami nerek preparaty te wymagają jednak konsultacji lekarskiej).

Z kolei popularna soda oczyszczona (wodorowęglan sodu) również szybko reaguje z kwasem solnym:

$$
\text{NaHCO}_3 + \text{HCl} \to \text{NaCl} + \text{H}_2\text{O} + \text{CO}_2\uparrow
$$

Nie poleca się jej jednak do częstego leczenia zgagi. Dostarcza dużych ilości jonów $\text{Na}^+$ (niekorzystnych przy nadciśnieniu) oraz uwalnia dużo $\text{CO}_2$. Co więcej, gwałtowny skok $\text{pH}$ pobudza wydzielanie gastryny i zmusza żołądek do produkcji jeszcze większej ilości kwasu (efekt odbicia).

## 2. Węgiel aktywny – fizyczna pułapka o powierzchni stadionu

### Głębokie „dlaczego?”: jak zwykły węgiel łapie toksyny?

Węgiel aktywny (leczniczy) podaje się przy biegunkach, zatruciach pokarmowych i niektórych zatruciach lekami. Zaskakujący fakt: **węgiel aktywny w ogóle nie wchłania się z przewodu pokarmowego do krwi i nie wchodzi w reakcję chemiczną z toksynami!** Działa wyłącznie na drodze **zjawiska fizycznego** zwanego **adsorpcją**.

Zwykły kawałek węgla drzewnego ma stosunkowo gładką powierzchnię. Gdy jednak surowiec węglowy (np. drewno lub łupiny orzecha kokosowego) podda się działaniu pary wodnej w temperaturze ok. $800$–$1\,000^\circ\text{C}$, w jego wnętrzu powstaje niewyobrażalnie gęsta sieć mikroskopijnych kanałów i mikroporów – jak w ultradrobnej gąbce.

```text
  Powierzchnia zwyklego kawalka wegla:     Powierzchnia wegla aktywnego (mikropory):

       ___________________                   __   ___   _   __   ___   _
      |                   |                 |  |_|   |_| |_|  |_|   |_| |
      |   mala powierzchnia                 |  _  mikropory wiaza czasteczki
      |___________________|                 |_| |_|_   _   _| |_|_   _|_|
                                                    |_| |_|       |_|
      --> malo miejsc wiazacych             --> 1 g ma powierzchnie 500-2000 m^2!
                                                (dawka kilku gramow = boisko pilkarskie!)
```

Skala tego zjawiska robi ogromne wrażenie: **1 gram węgla aktywnego ma powierzchnię rozwiniętą od ok. $500$ do nawet $2\,000$–$3\,000\text{ m}^2$** (czyli kilku kortów tenisowych, a przy pojedynczej dawce leczniczej kilku gramów – powierzchnię pełnowymiarowego **boiska do piłki nożnej**!).

Gdy toksyny bakteryjne, gazy jelitowe lub szkodliwe związki organiczne napotkają tę powierzchnię, przywierają do ścianek porów. Utrzymują je tam słabe **oddziaływania międzycząsteczkowe (siły van der Waalsa)**, czyli przyciągania elektryczne działające między stykającymi się powierzchniami. Węgiel przechodzi przez jelita w całości i usuwa związane toksyny z organizmu.

Warto jednak wiedzieć, czego węgiel aktywny **nie wiąże skutecznie**: drobnych jonów nieorganicznych, mocnych kwasów i zasad, soli metali (np. żelaza czy litu) oraz alkoholi (etanolu, metanolu). Cząsteczki te silniej oddziałują z wodą niż z niepolarnymi ściankami węgla. W każdym podejrzeniu ciężkiego zatrucia należy natychmiast wezwać pomoc medyczną (numer 112), a nie polegać wyłącznie na domowej apteczce.

```callout
kind: definicja
title: 'Adsorpcja to nie absorpcja! Zapamiętaj jedną literę'
text: '**Adsorpcja** (przez **d** – jak *do powierzchni*) to powierzchniowe wiązanie cząsteczek gazu lub substancji rozpuszczonej na granicy faz ciała stałego (jak muchy przylepione do lepu na ścianie). **Absorpcja** (przez **b** – jak *w głąb*) to wchłanianie jednej substancji w całą objętość drugiej (jak woda wsiąkająca w gąbkę albo składniki odżywcze wchłaniane przez kosmki jelitowe do krwi).'
```

```callout
kind: uwaga
title: 'Pułapka apteczki: węgiel aktywny nie rozróżnia trucizny od leku!'
text: 'Powierzchnia węgla aktywnego jest ślepa – równie chętnie zaadsorbuje toksynę bakteryjną, jak i połkniętą równocześnie tabletkę antybiotyku, leku przeciwbólowego, leku na serce czy antykoncepcji hormonalnej. Jeśli musisz przyjąć inne leki, zachowaj **co najmniej 2 godziny odstępu** przed albo po przyjęciu węgla aktywnego i w razie wątpliwości skonsultuj się z lekarzem lub farmaceutą!'
```

## 3. Preparaty witaminowe – woda kontra tłuszcz oraz lek kontra suplement

### Głębokie „dlaczego?”: po co witaminie D kapsułka z olejem?

Z poprzednich lekcji chemii organicznej znasz złotą zasadę: **podobne rozpuszcza się w podobnym**. Cząsteczki polarne (bogate w grupy $-\text{OH}$ czy $-\text{NH}_2$, tworzące wiązania wodorowe z wodą) świetnie rozpuszczają się w wodzie. Cząsteczki zbudowane głównie z długich, niepolarnych łańcuchów lub pierścieni węglowodorowych wolą tłuszcze. Ta sama reguła dzieli wszystkie witaminy na dwie zupełnie odmienne rodziny:

1. **Witaminy rozpuszczalne w wodzie (witamina C oraz witaminy z grupy B: $\text{B}_1, \text{B}_2, \text{B}_6, \text{B}_{12}$, kwas foliowy):**
   - Mają polarne grupy funkcyjne, więc łatwo rozpuszczają się w osoczu krwi i w środowisku wodnym komórek (dlatego witaminę C kupisz jako tabletkę musującą do wody).
   - Organizm na ogół **nie tworzy ich dużych zapasów** (ważnym wyjątkiem jest witamina $\text{B}_{12}$ magazynowana w wątrobie). Gdy przyjmiesz dawkę większą, niż organizm potrzebuje, nerki po prostu odfiltrują nadmiar i wydalą go z moczem. Trudniej je więc przedawkować niż witaminy tłuszczowe, ale trzeba je regularnie dostarczać w diecie – a przyjmowanie ich w ogromnych, niepotrzebnych dawkach również bywa szkodliwe (np. wielogramowe dawki witaminy C podrażniają przewód pokarmowy i mogą sprzyjać kamicy nerkowej, a przewlekły nadmiar $\text{B}_6$ uszkadza nerwy).
2. **Witaminy rozpuszczalne w tłuszczach (A, D, E, K – łatwy skrót: „ADEK”):**
   - W ich strukturze dominują duże fragmenty niepolarne (hydrofobowe, czyli odpychające wodę). Dlatego w jelicie wchłaniają się prawidłowo dopiero w obecności tłuszczów z posiłku – stąd kapsułki z witaminą D w oleju roślinnym.
   - Nie są łatwo wydalane z moczem, więc ich nadmiar **kumuluje się w wątrobie i tkance tłuszczowej**. Przyjmowanie dużych dawek bez badań krwi i porady lekarza grozi **hiperwitaminozą** – stanem zatrucia organizmu nadmiarem witaminy (np. nadmiar witaminy D podnosi wapń we krwi i uszkadza nerki, a witaminy A uszkadza wątrobę).

### Lek bez recepty (OTC) czy suplement diety? To nie to samo!

Na aptecznej półce dwa opakowania witaminy D lub magnezu mogą wyglądać identycznie. Różni je jednak napis drobnym drukiem: **„produkt leczniczy” (lek OTC – ang. *Over-The-Counter*, czyli bez recepty)** kontra **„suplement diety”**. Z punktu widzenia prawa i bezpieczeństwa to dwa zupełnie różne światy:

| Cecha | Produkt leczniczy (lek OTC) | Suplement diety |
| :--- | :--- | :--- |
| **Status prawny i cel** | Lek – ma udowodnione działanie lecznicze lub zapobiegawcze wobec chorób. | Środek spożywczy (żywność) – służy jedynie do uzupełniania normalnej diety. |
| **Kto dopuszcza do obrotu?** | Urząd Rejestracji Produktów Leczniczych (URPL) lub procedury europejskie (EMA) po ocenie dokumentacji i badań. | Wystarczy zgłoszenie do Głównego Inspektoratu Sanitarnego (GIS), bez badań klinicznych. |
| **Kontrola jakości i dawki** | Ścisła kontrola farmaceutyczna każdej serii – gwarantowana ilość substancji czynnej aż do końca ważności. | Brak obowiązku rutynowych badań stabilności i uwalniania każdej serii przed sprzedażą. |
| **Informacja dla pacjenta** | Obowiązkowa, szczegółowa **ulotka** z dawkowaniem, przeciwwskazaniami, interakcjami i działaniami niepożądanymi. | Etykieta żywieniowa; nie wolno przypisywać mu właściwości leczenia chorób. |

## 4. Leki przeciwbólowe i przeciwgorączkowe – wyłączanie chemicznego alarmu

### Głębokie „dlaczego?”: jak tabletka wycisza ból i zbija gorączkę?

Gdy skaleczysz palec albo zaatakuje Cię wirus grypy, uszkodzone lub zainfekowane komórki uwalniają kwas arachidonowy z własnych błon komórkowych. Następnie w komórkach do pracy wkraczają specjalne enzymy – **cyklooksygenazy (w skrócie COX)**. Przekształcają one ten kwas tłuszczowy w **prostaglandyny** – cząsteczki pełniące rolę chemicznego systemu alarmowego. Prostaglandyny:
- uwrażliwiają zakończenia nerwowe na ból,
- wywołują obrzęk i zaczerwienienie (stan zapalny),
- w mózgu (w podwzgórzu) przestawiają „termostat” organizmu wyżej – pojawia się gorączka.

Leki przeciwbólowe i przeciwgorączkowe działają jak **blokada enzymu COX**: przerywają produkcję prostaglandyn, wyciszając alarm bólowy i obniżając gorączkę. Te same prostaglandyny pełnią też jednak zadania ochronne – pobudzają ściany żołądka do wydzielania śluzu i regulują przepływ krwi w nerkach.

W toksykologii graniczną szkodliwość substancji opisuje się czasem **dawką śmiertelną ($\text{LD}_{50}$)** (dawką powodującą zgon połowy badanej grupy organizmów). Dla bezpieczeństwa pacjenta kluczowy jest jednak znacznie niższy, podany w ulotce **limit dawki dobowej**, bo już jego przekroczenie potrafi uszkodzić wątrobę lub nerki (np. przez toksyczne **metabolity** – produkty przemian leku w wątrobie). Zobacz najważniejsze różnice trzech popularnych leków:

| Substancja czynna | Działanie | Jak działa i na co szczególnie uważać? |
| :--- | :--- | :--- |
| **Paracetamol** | Przeciwbólowe, przeciwgorączkowe (prawie brak działania przeciwzapalnego w tkankach) | Hamuje aktywność COX głównie w ośrodkowym układzie nerwowym, nie blokując ochronnych prostaglandyn w żołądku – więc **nie podrażnia żołądka**. W wątrobie część dawki zamienia się w toksyczny metabolit neutralizowany przez zapasy glutationu. **Przedawkowanie (dla zdrowego dorosłego $> 50\text{ kg}$ ponad $4\text{ g}$ na dobę, a przy niższej masie ciała lub chorobach wątroby jeszcze mniej) albo połączenie z alkoholem** wyczerpuje glutation i prowadzi do ciężkiego, nawet śmiertelnego uszkodzenia wątroby! |
| **Ibuprofen** (grupa **NLPZ** – niesteroidowe leki przeciwzapalne) | Przeciwbólowe, przeciwgorączkowe, **przeciwzapalne** | Hamuje enzymy COX w całym organizmie – świetnie zwalcza stan zapalny (np. ból zęba, mięśni), ale osłabia warstwę śluzu w żołądku i naczynia nerkowe. Grozi **podrażnieniem błony śluzowej, zgagą, a przy długim stosowaniu wrzodami i krwawieniem z żołądka** oraz uszkodzeniem nerek (szczególnie przy odwodnieniu!). W ulotkach zaleca się zwykle przyjmowanie w trakcie lub po posiłku; maksymalna dawka dobowa OTC dla dorosłych bez konsultacji z lekarzem to $1\,200\text{ mg}$. |
| **Kwas acetylosalicylowy** (aspiryna, grupa **NLPZ**) | Przeciwbólowe, przeciwgorączkowe, **przeciwzapalne**, hamuje krzepnięcie (nieodwracalnie blokuje COX w płytkach krwi) | Podobnie jak ibuprofen podrażnia żołądek i wyraźnie wydłuża czas krwawienia. **Przeciwwskazany u dzieci poniżej 12. roku życia** (a w wielu zaleceniach i preparatach także u młodzieży do 16. roku życia bez wyraźnego zlecenia lekarza) w infekcjach wirusowych z powodu ryzyka rzadkiego, ale bardzo groźnego **zespołu Reye’a** (ostrego uszkodzenia wątroby i mózgu). |

```callout
kind: uwaga
title: 'Ważna zasada bezpieczeństwa: ta lekcja to chemia, nie porada medyczna!'
text: 'Powyższe informacje wyjaśniają wyłącznie mechanizmy chemiczne i nie stanowią porady lekarskiej. Bezpieczna dawka leku zależy od wieku, masy ciała, stanu wątroby i nerek oraz innych przyjmowanych leków. **Przed zażyciem jakiegokolwiek preparatu zawsze przeczytaj ulotkę dołączoną do opakowania, a w razie wątpliwości, gorączki trwającej ponad 3 dni lub chorób przewlekłych skonsultuj się z lekarzem albo farmaceutą.**'
```

## Warsztat czytania ulotki: pułapka podwójnej dawki

Jednym z najczęstszych i najgroźniejszych błędów popełnianych w domach podczas sezonu grypowego jest **nieświadome przedawkowanie paracetamolu**. Dlaczego do niego dochodzi? Bo ten sam związek chemiczny sprzedaje się pod dziesiątkami różnych **nazw handlowych** (tabletki na ból głowy, gorące saszetki na przeziębienie, syropy, czopki).

```text
   Saszetka "KatarStop" (nazwa handlowa)      Tabletka "BolMin" (nazwa handlowa)
   +-----------------------------------+      +--------------------------------+
   | Substancja czynna:                |      | Substancja czynna:             |
   |  * PARACETAMOL  1000 mg  <--------+------+---> PARACETAMOL  500 mg        |
   |  * fenylefryna   12,2 mg          |      |                                |
   |  * witamina C    100 mg           |      |                                |
   +-----------------------------------+      +--------------------------------+
                  \                                       /
                   +--> Razem w jednym dniu latwo przekroczyc 4000 mg (4 g)!
```

Przejdź krok po kroku przez 5 punktów obowiązkowej kontroli, którą warto wykonać za każdym razem, gdy bierzesz nowy lek z apteczki:

```steps
title: Jak czytać ulotkę leku w 5 krokach?
steps:
  - icon: 1
    title: 'Szukaj nazwy substancji czynnej, nie nazwy reklamowej'
    text: 'Pod dużą nazwą handlową na opakowaniu oraz w punkcie 1 i 6 ulotki (*Zawartość opakowania*) zawsze widnieje właściwa nazwa chemiczna (np. *paracetamolum*, *ibuprofenum*, *calcii carbonas*). Jeśli dwa różne preparaty zawierają tę samą substancję czynną, **ich dawki się sumują**!'
  - icon: 2
    title: 'Sprawdź dawkę jednorazową, maksymalną dobową i czas stosowania'
    text: 'Zwróć uwagę na jednostkę ($\text{mg}$ czy $\mu\text{g}$), minimalny odstęp między dawkami (np. co 4–6 godzin), **limit dobowy** (dla paracetamolu u zdrowego dorosłego o masie powyżej $50\text{ kg}$ to maksymalnie $4\,000\text{ mg} = 4\text{ g}$ na dobę; u dzieci i osób o mniejszej masie dawkę wyznacza się ściśle wg wagi i ulotki!) oraz maksymalny czas stosowania bez wizyty u lekarza (zwykle 3 dni).'
  - icon: 3
    title: 'Przeczytaj przeciwwskazania (punkt 2 ulotki)'
    text: 'Sprawdź, kto **nie może** brać tego leku – np. dzieci poniżej 12. roku życia (a w części preparatów do 16. r.ż.) w przypadku kwasu acetylosalicylowego, osoby z chorobą wrzodową żołądka przy ibuprofenie czy osoby z niewydolnością wątroby przy paracetamolu.'
  - icon: 4
    title: 'Sprawdź interakcje z innymi lekami, jedzeniem i alkoholem'
    text: '**Interakcje** to wzajemny wpływ dwóch substancji przyjętych jednocześnie, który osłabia lek lub nasila jego toksyczność. Przykłady: **węgiel aktywny** blokuje wchłanianie innych leków (min. 2 h odstępu), **alkohol** nasila toksyczność paracetamolu dla wątroby, a leki **NLPZ** zwykle bierze się z posiłkiem.'
  - icon: 5
    title: 'Zwróć uwagę na działania niepożądane i skonsultuj wątpliwości'
    text: 'Częstość działań niepożądanych w ulotce (np. *rzadko* = u 1 do 10 osób na $10\,000$) pokazuje realny bilans korzyści i ryzyka. W razie jakichkolwiek wątpliwości zapytaj lekarza lub farmaceutę! Przeterminowanych leków nie wyrzucaj do kosza ani toalety – oddaj je do specjalnego pojemnika w aptece.'
done: 'Ulotka opanowana! Teraz umiesz uniknąć najgroźniejszych błędów w apteczce.'
```

## Sprawdź swoje zrozumienie w praktyce

```match
title: 'Połącz preparat z jego mechanizmem działania lub kluczową przestrogą'
task: 'Dopasuj elementy z lewej kolumny do poprawnego opisu po prawej.'
pairs:
  - { left: 'Węglan wapnia ($\text{CaCO}_3$)', right: 'Zobojętnia kwas solny w żołądku z wydzieleniem $\text{CO}_2$' }
  - { left: 'Wodorotlenek magnezu ($\text{Mg(OH)}_2$)', right: 'Zobojętnia $\text{HCl}$ do soli i wody bez wydzielania gazu' }
  - { left: 'Węgiel aktywny', right: 'Fizyczna adsorpcja toksyn (i innych leków!) na porowatej powierzchni' }
  - { left: 'Witaminy A, D, E, K', right: 'Rozpuszczalne w tłuszczach – nadmiar kumuluje się i grozi hiperwitaminozą' }
  - { left: 'Paracetamol', right: 'Oszczędza żołądek w zalecanych dawkach, ale przedawkowanie lub połączenie z alkoholem uszkadza wątrobę' }
  - { left: 'Kwas acetylosalicylowy', right: 'Hamuje enzymy COX i płytki krwi; przeciwwskazany u dzieci poniżej 12. roku życia' }
```

```reveal
title: 'Zadanie 1: Detektyw ulotkowy – ukryte przedawkowanie'
prompt: 'Dorosły pacjent o masie $75\text{ kg}$ z wysoką gorączką i katarem przyjął w ciągu jednej doby: 3 saszetki gorącego napoju na przeziębienie (każda zawiera $1\,000\text{ mg}$ paracetamolu i $100\text{ mg}$ witaminy C) oraz dodatkowo 3 tabletki przeciwbólowe innej marki (każda zawiera $500\text{ mg}$ paracetamolu). Oblicz łączną dobową dawkę paracetamolu, porównaj ją z maksymalną dawką dobową dla zdrowego dorosłego ($4\text{ g}$) i wskaż, który narząd jest najbardziej zagrożony.'
hint: 'Zsumuj masę tej samej substancji czynnej ze wszystkich preparatów i przelicz miligramy na gramy ($1\,000\text{ mg} = 1\text{ g}$).'
idea: 'Różne nazwy handlowe mogą kryć tę samą substancję czynną. Dla organizmu liczy się jej łączna masa, więc dawki ze wszystkich preparatów dodajemy, a wynik porównujemy z limitem w tej samej jednostce.'
steps:
  - eq: 'm_{\text{paracetamol}} = 3 \cdot 1\,000\text{ mg} + 3 \cdot 500\text{ mg}'
    op: 'Liczymy dawkę z każdego preparatu'
    why: 'Paracetamol z saszetek i z tabletek to ta sama substancja – trafia do tej samej krwi i jest przerabiany w tej samej wątrobie. Nie ma znaczenia, z którego opakowania pochodzi.'
  - eq: 'm_{\text{paracetamol}} = 3\,000\text{ mg} + 1\,500\text{ mg} = 4\,500\text{ mg}'
    op: 'Zamieniamy miligramy na gramy'
    why: 'Limit podano w gramach, a $1\,000\text{ mg} = 1\text{ g}$ – dzielimy więc przez $1\,000$. Dopiero w tej samej jednostce liczby da się porównać.'
  - eq: 'm_{\text{paracetamol}} = 4{,}5\text{ g}'
    op: 'Odejmujemy limit dobowy $4{,}0\text{ g}$'
    why: '$4\text{ g}$ to górna bezpieczna dawka dobowa dla zdrowego dorosłego o masie powyżej $50\text{ kg}$ – pacjent waży $75\text{ kg}$, więc ten limit go dotyczy.'
final: '4{,}5\text{ g} - 4{,}0\text{ g} = 0{,}5\text{ g ponad limit}'
result: 'Pacjent przyjął **$4{,}5\text{ g}$ paracetamolu**, czyli **przekroczył maksymalną bezpieczną dawkę dobową ($4{,}0\text{ g}$) o $500\text{ mg}$**, mimo stosowania preparatów o różnych nazwach handlowych. Najbardziej zagrożonym narządem jest **wątroba** – nadmiar paracetamolu wyczerpuje jej zapasy glutationu, przez co toksyczny metabolit niszczy komórki wątrobowe (w takiej sytuacji należy niezwłocznie skonsultować się z lekarzem lub pogotowiem!). Witaminy C było łącznie $3 \cdot 100\text{ mg} = 300\text{ mg}$ – to ilość bezpieczna, bo rozpuszcza się w wodzie, a jej nadmiar wydalają nerki.'
```

```reveal
title: 'Zadanie 2: Zgaga, zatrucie i równania chemiczne'
prompt: 'Dwie osoby sięgają po leki bez recepty. Osoba A ma silną zgagę i przyjmuje zawiesinę z wodorotlenkiem magnezu ($\text{Mg(OH)}_2$). Osoba B ma biegunkę po zjedzeniu nieświeżej sałatki, a jednocześnie boli ją głowa – chce połknąć razem 4 kapsułki węgla aktywnego i tabletkę ibuprofenu. (a) Zapisz równanie reakcji zachodzącej w żołądku osoby A. (b) Wyjaśnij, jaki błąd chce popełnić osoba B i jak powinna postąpić.'
hint: 'W (a) pamiętaj o współczynniku 2 przed $\text{HCl}$ i $\text{H}_2\text{O}$. W (b) pomyśl o tym, jak działa adsorpcja.'
parts:
  - label: '(a) zobojętnianie kwasu w żołądku osoby A'
    steps:
      - eq: '\text{Mg(OH)}_2 + 2\,\text{HCl}'
        op: 'Wodorotlenek zobojętnia kwas solny: powstają sól i woda'
        why: 'Każdy jon $\text{OH}^-$ łączy się z jednym jonem $\text{H}^+$ z kwasu w cząsteczkę wody. $\text{Mg(OH)}_2$ ma dwie grupy $\text{OH}$, więc wiąże dwie cząsteczki $\text{HCl}$ i daje dwie cząsteczki wody, a jon $\text{Mg}^{2+}$ łączy się z dwoma jonami $\text{Cl}^-$. Kwasu ubywa, $\text{pH}$ w żołądku rośnie i pieczenie ustępuje – bez wydzielania gazowego $\text{CO}_2$.'
    final: '\text{Mg(OH)}_2 + 2\,\text{HCl} \to \text{MgCl}_2 + 2\,\text{H}_2\text{O}'
  - label: '(b) błąd osoby B'
    steps:
      - text: 'Węgiel aktywny ma ogromną, porowatą powierzchnię, do której przyczepiają się cząsteczki z jelita – bez wybierania, czy to toksyna bakteryjna, czy lek.'
        op: 'Ibuprofen połknięty razem z węglem też się do niego przyczepi'
        why: 'Lek związany na powierzchni węgla (zaadsorbowany) nie wchłonie się do krwi i nie zadziała – zostanie wydalony razem z węglem. Dlatego oba preparaty trzeba rozdzielić w czasie.'
    final: '\text{co najmniej 2 godziny odstępu między węglem a innym lekiem}'
result: '**(a)** Zachodzi reakcja $\text{Mg(OH)}_2 + 2\,\text{HCl} \to \text{MgCl}_2 + 2\,\text{H}_2\text{O}$. **(b)** Osoba B **nie powinna połykać ibuprofenu razem z węglem aktywnym** – między węglem a innymi lekami trzeba zachować **co najmniej $2$ godziny odstępu**, a dobór leku przy zatruciu pokarmowym (zwłaszcza gdy pojawia się odwodnienie, wymioty lub ryzyko obciążenia wątroby) należy skonsultować z lekarzem lub farmaceutą i sprawdzić w ulotce.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: chemia w domowej apteczce'
questions:
  - question: 'Które stwierdzenie najdokładniej wyjaśnia, dlaczego węgiel aktywny skutecznie pomaga przy niektórych zatruciach pokarmowych?'
    options:
      - text: 'Węgiel aktywny nie wchłania się do krwi, lecz dzięki gigantycznej porowatej powierzchni fizycznie adsorbuje cząsteczki toksyn i usuwa je z przewodu pokarmowego.'
        correct: true
      - text: 'Węgiel aktywny wchłania się do krwi i neutralizuje toksyny w wątrobie w reakcji zobojętniania.'
        feedback: 'Węgiel aktywny w ogóle nie przenika ze światła jelit do krwiobiegu i nie przeprowadza reakcji zobojętniania.'
      - text: 'Węgiel aktywny reaguje chemicznie z kwasem solnym w żołądku, tworząc gazowy dwutlenek węgla.'
        feedback: 'Węgiel w warunkach panujących w żołądku jest chemicznie obojętny – z $\text{HCl}$ z wydzieleniem $\text{CO}_2$ reagują węglany, np. $\text{CaCO}_3$.'
    explanation: 'Węgiel aktywny działa poprzez zjawisko fizyczne zwane adsorpcją – jego gęsta sieć mikroporów daje powierzchnię rzędu setek i tysięcy $\text{m}^2$ w jednym gramie.'
  - question: 'Dlaczego niekontrolowane przyjmowanie bardzo dużych dawek witaminy D lub A niesie znacznie wyższe ryzyko toksycznej hiperwitaminozy niż nadmiar witaminy C?'
    options:
      - text: 'Witaminy A i D są rozpuszczalne w tłuszczach, więc ich nadmiar nie jest łatwo wydalany z moczem i kumuluje się w wątrobie oraz tkance tłuszczowej.'
        correct: true
      - text: 'Witaminy A i D są silnymi kwasami, które natychmiast trawią błonę śluzową żołądka.'
        feedback: 'Przyczyną hiperwitaminozy A i D nie jest ich kwasowość, lecz słaba rozpuszczalność w wodzie i magazynowanie w organizmie.'
      - text: 'Organizm w ogóle nie potrzebuje witamin A i D, więc każda ich ilość jest trucizną.'
        feedback: 'Witaminy A i D są niezbędne do prawidłowego funkcjonowania organizmu (m.in. wzroku, kości i odporności) – szkodliwy jest dopiero ich duży nadmiar.'
    explanation: 'Witaminy z grupy ADEK mają niepolarny charakter, wchłaniają się z tłuszczami i odkładają w tkankach, podczas gdy rozpuszczalne w wodzie witaminy C i większość witamin z grupy B są na bieżąco wydalane z moczem.'
  - question: 'Które równanie poprawnie opisuje reakcję zobojętniania kwasu żołądkowego po zażyciu tabletki z węglanem wapnia?'
    options:
      - text: '$\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$'
        correct: true
      - text: '$\text{CaCO}_3 + \text{HCl} \to \text{CaCl} + \text{H}_2\text{CO}_3$'
        feedback: 'Wapń jest dwuwartościowy (tworzy $\text{CaCl}_2$), potrzebne są 2 cząsteczki $\text{HCl}$, a nietrwały kwas węglowy rozpada się od razu na $\text{H}_2\text{O}$ i $\text{CO}_2$.'
      - text: '$\text{CaCO}_3 + 2\text{HCl} \to \text{Ca(OH)}_2 + \text{Cl}_2 + \text{CO}_2$'
        feedback: 'W reakcji węglanu z kwasem solnym powstaje chlorek metalu, woda i dwutlenek węgla – nigdy toksyczny chlor $\text{Cl}_2$.'
    explanation: 'Każda jednostka $\text{CaCO}_3$ wiąże dwa jony $\text{H}^+$ z dwóch cząsteczek $\text{HCl}$, dając sól ($\text{CaCl}_2$), wodę i gazowy $\text{CO}_2$.'
  - question: 'Która zasada bezpieczeństwa w stosowaniu leków przeciwbólowych i przeciwgorączkowych jest PRAWDZIWA?'
    options:
      - text: 'Kwasu acetylosalicylowego (aspiryny) nie wolno podawać dzieciom poniżej 12. roku życia w infekcjach wirusowych z powodu ryzyka zespołu Reye’a, a paracetamolu nie wolno łączyć z alkoholem ani dublować w lekach złożonych.'
        correct: true
      - text: 'Ibuprofen nigdy nie wpływa na żołądek, ponieważ działa wyłącznie w mózgu.'
        feedback: 'To paracetamol oszczędza żołądek; ibuprofen jako lek z grupy NLPZ hamuje ochronne prostaglandyny w błonie śluzowej żołądka i może ją podrażniać.'
      - text: 'Suplement diety z apteki przechodzi identyczne badania kliniczne skuteczności i taką samą rejestrację w URPL jak lek bez recepty (OTC).'
        feedback: 'Suplement diety podlega prawu żywnościowemu (GIS), nie wymaga badań klinicznych skuteczności i nie służy do leczenia chorób.'
    explanation: 'Świadome korzystanie z apteczki wymaga sprawdzania substancji czynnej, grupy ryzyka (np. wieku i chorób towarzyszących) oraz statusu preparatu (lek OTC vs suplement diety).'
```

## Podsumowanie

- **Środki na zgagę** ($\text{CaCO}_3$, $\text{Mg(OH)}_2$, $\text{Al(OH)}_3$, $\text{NaHCO}_3$) działają w żołądku przez prostą reakcję **zobojętniania** kwasu solnego ($\text{HCl}$), podnosząc $\text{pH}$ treści żołądkowej.
- **Węgiel aktywny** działa fizycznie poprzez **adsorpcję** na swojej ogromnej, mikroporowatej powierzchni – wiąże toksyny i usuwa je z przewodu pokarmowego, ale jednocześnie wiąże inne leki (wymaga co najmniej 2 godzin odstępu!).
- **Witaminy C i z grupy B** są rozpuszczalne w wodzie (nadmiar wydalany z moczem), natomiast **witaminy A, D, E i K** rozpuszczają się w tłuszczach i mogą kumulować się w organizmie aż do toksycznej **hiperwitaminozy**.
- **Produkt leczniczy (lek OTC)** ma potwierdzoną skuteczność i ścisłą kontrolę jakości (URPL), podczas gdy **suplement diety** jest traktowany prawnie jak żywność (GIS) i nie służy do leczenia chorób.
- **Leki przeciwbólowe** (paracetamol, ibuprofen, kwas acetylosalicylowy) hamują wytwarzanie sygnałowych prostaglandyn, ale różnią się profilami bezpieczeństwa – dlatego zawsze sprawdzaj w ulotce **substancję czynną**, dawkę dobową, przeciwwskazania i interakcje!
