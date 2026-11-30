---
title: "Chemia w domowej apteczce: jak działają leki na zgagę, węgiel aktywny, witaminy i leki przeciwbólowe?"
requirements: ["V.10"]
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

Otwórz w myślach domową apteczkę. Na jednej półce stoją obok siebie białe tabletki do ssania na zgagę, czarne kapsułki z węglem, przezroczyste kulki z witaminą D w oleju, kolorowe saszetki „na grypę” i tabletki przeciwbólowe. Z perspektywy pacjenta wszystkie wyglądają podobnie: połykasz tabletkę, popijasz wodą i po pół godzinie objaw znika.

Można odnieść wrażenie, że lek po prostu „wie”, gdzie boli albo gdzie pali. W rzeczywistości **żaden lek nie ma rozumu ani magicznego radaru**. Każda substancja czynna trafia do organizmu i zachowuje się ściśle według praw chemii i fizyki: jedna wchodzi w zwykłą reakcję kwas–zasada w żołądku, druga w ogóle nie wchłania się do krwi i działa jak mikroskopijny lep na toksyny, a trzecia wpasowuje się w konkretny enzym komórkowy jak klucz, który blokuje zamek.

Rozłóżmy na czynniki pierwsze cztery najważniejsze grupy preparatów z domowej apteczki i zobaczmy, co tak naprawdę dzieje się w organizmie po ich zażyciu.

## 1. Środki na zgagę i nadkwasotę – reakcja zobojętniania w żołądku

### Głębokie „dlaczego?”: skąd bierze się pieczenie w przełyku?

Twój żołądek to miniaturowy reaktor wypełniony sokiem żołądkowym zawierającym **kwas solny ($\text{HCl}$)** o bardzo niskim $\text{pH}$ – w granicach $1{,}5$–$2{,}0$. Ten silny kwas ma dwa zadania: zabija groźne bakterie trafiające z jedzeniem oraz aktywuje enzymy rozkładające białka (przekształca nieaktywny pepsynogen w trawiącą białka pepsynę). Ściany żołądka chroni przed samotrawieniem gruba warstwa zasadowego śluzu.

Problem zaczyna się wtedy, gdy kwaśna treść żołądka cofnie się w górę do przełyku (tzw. refluks) albo gdy kwasu wydziela się za dużo. Przełyk nie ma tak grubej osłony śluzowej – jony wodorowe $\text{H}^+$ natychmiast podrażniają jego delikatną błonę śluzową i receptory bólowe. To właśnie to chemiczne podrażnienie odczuwasz jako piekącą **zgagę**.

Jak szybko zmniejszyć stężenie jonów $\text{H}^+$ w żołądku? Wystarczy wrzucić do niego substancję o charakterze zasadowym (tzw. **antacidum**, środek zobojętniający), która zwiąże kwas w zwykłej **reakcji zobojętniania**!

Tę reakcję znasz – przypomnij ją sobie na modelu drobinowym.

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

Nie poleca się jej jednak do częstego leczenia zgagi: dostarcza dużych ilości jonów $\text{Na}^+$ (niekorzystnych przy nadciśnieniu), uwalnia dużo $\text{CO}_2$, a gwałtowny skok $\text{pH}$ pobudza wydzielanie hormonu gastryny i zmusza żołądek do jeszcze intensywniejszego wydzielania kwasu (tzw. efekt odbicia).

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

Gdy toksyny bakteryjne, gazy jelitowe lub niektóre szkodliwe związki organiczne napotkają tę gigantyczną powierzchnię, przywierają do ścianek porów dzięki słabym oddziaływaniom międzycząsteczkowym (siłom van der Waalsa). Węgiel przechodzi przez jelita w całości i usuwa związane ze sobą toksyny na zewnątrz organizmu. Warto jednak wiedzieć, czego węgiel aktywny **nie wiąże skutecznie**: słabo adsorbuje drobne jony nieorganiczne, mocne kwasy i zasady, sole metali (np. żelaza czy litu) oraz alkohole (etanol, metanol), ponieważ te cząsteczki silniej oddziałują z wodą niż z niepolarnymi ściankami porów węgla. W każdym podejrzeniu ciężkiego zatrucia należy niezwłocznie wezwać pomoc medyczną (numer 112), a nie polegać wyłącznie na preparatach z apteczki!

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
   - W ich strukturze dominują duże fragmenty niepolarne (hydrofobowe). Dlatego w jelicie wchłaniają się prawidłowo dopiero w obecności tłuszczów z posiłku (stąd miękkie kapsułki z witaminą D zawieszoną w oleju roślinnym!).
   - Nie są łatwo wydalane z moczem – ich nadmiar **kumuluje się w wątrobie i tkance tłuszczowej**. Przyjmowanie wielkich dawek „na wszelki wypadek” bez badań krwi i konsultacji lekarskiej może prowadzić do groźnej **hiperwitaminozy** (np. nadmiar witaminy D podnosi poziom wapnia we krwi i uszkadza nerki, a nadmiar witaminy A uszkadza wątrobę i jest toksyczny dla płodu).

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

Leki przeciwbólowe i przeciwgorączkowe działają jak **blokada enzymu COX**: przerywają produkcję prostaglandyn, wyciszając alarm bólowy i obniżając gorączkę. Niestety te same prostaglandyny mają w organizmie też pokojowe zadania – między innymi pobudzają ściany żołądka do wydzielania ochronnego śluzu oraz regulują przepływ krwi przez nerki! Z tego prostego faktu biochemicznego wynikają najważniejsze różnice i zagrożenia trzech najpopularniejszych leków:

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
    text: 'Ulotka ostrzega przed groźnymi połączeniami: **węgiel aktywny** blokuje wchłanianie innych leków (wymaga min. 2 h odstępu), **alkohol** dramatycznie nasila toksyczność paracetamolu dla wątroby, a leki z grupy **NLPZ** zaleca się zwykle przyjmować z posiłkiem.'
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
steps:
  - label: 'Krok 1 – Zsumowanie dawek paracetamolu z obu preparatów'
    text: 'Dodajemy masę paracetamolu z $3$ saszetek (po $1\,000\text{ mg}$) i z $3$ tabletek (po $500\text{ mg}$):'
    eq: 'm_{\text{paracetamol}} = 3 \cdot 1\,000\text{ mg} + 3 \cdot 500\text{ mg}'
    op: 'Obliczamy dawki pochodzące z każdego preparatu osobno'
    why: 'Dwa produkty o różnych nazwach handlowych zawierają tę samą substancję czynną, dlatego ich dawki się sumują.'
  - eq: 'm_{\text{paracetamol}} = 3\,000\text{ mg} + 1\,500\text{ mg}'
    op: 'Dodajemy obie porcje'
    why: 'Łączymy masę paracetamolu z saszetek ($3\,000\text{ mg}$) i z tabletek ($1\,500\text{ mg}$), uzyskując łączną dawkę dobową w miligramach.'
  - eq: 'm_{\text{paracetamol}} = 4\,500\text{ mg}'
    op: 'Przeliczamy miligramy na gramy ($1\,000\text{ mg} = 1\text{ g}$)'
    why: 'Maksymalny limit dobowy podano w gramach ($4\text{ g}$), więc dzielimy wynik przez $1\,000$, aby porównać wartości w tej samej jednostce.'
  - label: 'Krok 2 – Przeliczenie na gramy i porównanie z limitem'
    eq: 'm_{\text{paracetamol}} = 4{,}5\text{ g}'
    op: 'Obliczamy przekroczenie maksymalnej dawki dobowej ($4{,}0\text{ g}$)'
    why: 'Porównujemy przyjętą dawkę z górnym bezpiecznym limitem dla zdrowego dorosłego o masie powyżej $50\text{ kg}$.'
  - eq: '4{,}5\text{ g} - 4{,}0\text{ g} = 0{,}5\text{ g}'
    note: 'Przekroczenie wynosi $0{,}5\text{ g}$ ($500\text{ mg}$). Łączna dawka witaminy C to $3 \cdot 100\text{ mg} = 300\text{ mg}$ – ta ilość jest bezpieczna, ponieważ witamina C rozpuszcza się w wodzie i jej nadmiar wydalają nerki.'
result: 'Pacjent przyjął **$4{,}5\text{ g}$ paracetamolu**, czyli **przekroczył maksymalną bezpieczną dawkę dobową ($4{,}0\text{ g}$) o $500\text{ mg}$**, mimo stosowania preparatów o różnych nazwach handlowych. Najbardziej zagrożonym narządem jest **wątroba** – nadmiar paracetamolu wyczerpuje jej zapasy glutationu, przez co toksyczny metabolit niszczy komórki wątrobowe (w takiej sytuacji należy niezwłocznie skonsultować się z lekarzem lub pogotowiem!).'
```

```reveal
title: 'Zadanie 2: Zgaga, zatrucie i równania chemiczne'
prompt: 'Dwie osoby sięgają po leki bez recepty. Osoba A ma silną zgagę i przyjmuje zawiesinę z wodorotlenkiem magnezu ($\text{Mg(OH)}_2$). Osoba B ma biegunkę po zjedzeniu nieświeżej sałatki, a jednocześnie boli ją głowa – chce połknąć razem 4 kapsułki węgla aktywnego i tabletkę ibuprofenu. (a) Zapisz równanie reakcji zachodzącej w żołądku osoby A. (b) Wyjaśnij, jaki błąd chce popełnić osoba B i jak powinna postąpić.'
hint: 'W (a) pamiętaj o współczynniku 2 przed $\text{HCl}$ i $\text{H}_2\text{O}$. W (b) pomyśl o tym, jak działa adsorpcja.'
steps:
  - label: 'Część (a) – Reakcja zobojętniania w żołądku osoby A'
    text: 'Wodorotlenek magnezu zobojętnia kwas solny obecny w soku żołądkowym, tworząc chlorek magnezu i wodę:'
    eq: '\text{Mg(OH)}_2 + 2\,\text{HCl} \to \text{MgCl}_2 + 2\,\text{H}_2\text{O}'
    note: 'Kwas solny zostaje zużyty, więc $\text{pH}$ treści żołądkowej rośnie i pieczenie ustępuje – bez wydzielania gazowego $\text{CO}_2$.'
    op: 'Sprawdzamy dobór współczynników i przechodzimy do części (b)'
    why: 'Jedna jednostka $\text{Mg(OH)}_2$ zawiera dwie grupy wodorotlenkowe $\text{OH}^-$, dlatego wiąże dokładnie $2$ cząsteczki $\text{HCl}$, tworząc $2$ cząsteczki wody oraz chlorek dwuwartościowego magnezu ($\text{MgCl}_2$).'
  - label: 'Część (b) – Błąd osoby B i bezpieczne postępowanie'
    text: 'Osoba B **nie powinna połykać ibuprofenu razem z węglem aktywnym**. Węgiel aktywny działa nieselektywnie – zaadsorbuje cząsteczki ibuprofenu na swojej porowatej powierzchni tak samo jak toksyny bakteryjne, przez co lek przeciwbólowy nie wchłonie się do krwi i nie zadziała.'
result: '**(a)** Zachodzi reakcja $\text{Mg(OH)}_2 + 2\,\text{HCl} \to \text{MgCl}_2 + 2\,\text{H}_2\text{O}$. **(b)** Między węglem aktywnym a innymi lekami trzeba zachować **co najmniej $2$ godziny odstępu**, a dobór leku przy zatruciu pokarmowym (zwłaszcza gdy pojawia się odwodnienie, wymioty lub ryzyko obciążenia wątroby) należy skonsultować z lekarzem lub farmaceutą i sprawdzić w ulotce.'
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
