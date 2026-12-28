---
title: "Etanol, nikotyna i kofeina pod lupą chemii: fakty naukowe kontra reklama i mity"
requirements: ["XXI.1", "XXI.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie neurochemii i receptorów, jak kofeina, nikotyna i etanol zmieniają pracę mózgu,'
  - 'zapiszesz i zinterpretujesz dwuetapowe utlenianie etanolu w wątrobie z udziałem toksycznego aldehydu octowego,'
  - 'porównasz skład i realne ryzyko zdrowotne papierosów, e-papierosów, saszetek nikotynowych, napojów energetycznych i alkoholu,'
  - 'odróżnisz rzetelne ustalenia naukowe od reklam, sponsorowanych postów i popularnych mitów zdrowotnych.'
keywords: [substancje psychoaktywne, kofeina, adenozyna, czas półtrwania, nikotyna, acetylocholina, dopamina, etanol, GABA, aldehyd octowy]
---

## Reklama sprzedaje styl życia – chemia sprawdza receptory

Spójrz na trzy obrazy, które każdego dnia przewijają się przez reklamy, filmy i media społecznościowe:
- kolorowa puszka napoju energetycznego z hasłem „doda Ci czystej energii przed egzaminem”,
- elegancki e-papieros o smaku arbuza albo dyskretna saszetka nikotynowa reklamowana jako „nowoczesna, bezdymna alternatywa”,
- romantyczna scena z „jedną lampką czerwonego wina na zdrowe serce”.

Wokół używek narosło mnóstwo haseł marketingowych i obiegowych mitów. Zamiast moralizować albo straszyć ogólnikami, podejdźmy do sprawy jak chemicy i neurobiolodzy: **sprawdźmy, co konkretna cząsteczka robi w ludzkim mózgu i wątrobie**.

```recap
title: Przypomnienie – alkohole, grupy funkcyjne i działanie leków
tabs:
  - label: Etanol i utlenianie w wątrobie
    text: |
      Etanol ($\text{C}_2\text{H}_5\text{OH}$) jest w wątrobie utleniany przez enzymy. Toksyczność alkoholi wynika nie tylko z samej cząsteczki, lecz przede wszystkim z jej produktów przemian (metabolitów).
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/alkohole-w-zyciu-i-toksycznosc
  - label: Kształt cząsteczki i receptory
    text: |
      Grupy funkcyjne i kształt przestrzenny związku organicznego decydują o tym, do jakiego białka lub receptora cząsteczka potrafi się przyłączyć.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/rozpoznawanie-grup-w-lekach-i-naturze
  - label: Dawka, metabolity i interakcje
    text: |
      Dla skutków w organizmie kluczowa jest dawka substancji czynnej, sposób jej rozkładu w wątrobie oraz możliwe interakcje z lekami (np. paracetamolem).
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/leki-i-czytanie-ulotek
```

### Jak cząsteczki sterują mózgiem? Zasada „zamka i klucza”

Komórki nerwowe (neurony) komunikują się ze sobą w miejscach styku zwanych **synapsami** za pomocą chemicznych posłańców – **neuroprzekaźników** (takich jak adenozyna, acetylocholina, dopamina, GABA czy glutaminian). Każdy neuroprzekaźnik ma ścisły kształt przestrzenny i działa jak **klucz**, który pasuje do białkowego **zamka – receptora** na błonie kolejnego neuronu.

**Substancje psychoaktywne** (związki chemiczne zmieniające pracę mózgu, nastrój, uwagę lub zachowanie) ingerują w ten system na trzy sposoby: **blokują zamek**, **udają naturalny klucz** albo **rozregulowują czułość zamków** hamujących i pobudzających. Zobacz najpierw na modelu, jak działa zwykła synapsa bez żadnych używek.

```scene
model: biologia/synapsa
title: 'Przypomnij sobie w obrazie: synapsa, klucz i zamek'
caption: 'Model nie zachowuje proporcji ani czasu. Pokazuje zwykłe przekazywanie sygnału – bez żadnej substancji z zewnątrz. Obracaj model i przybliżaj.'
height: 480
start: steps
params: { impulsy: true, czestotliwosc: 0.6, wychwyt: true, receptory: 14, tempo: 0.5 }
steps:
  - title: Dwa neurony i szczelina
    text: 'U góry zakończenie neuronu, który przekazuje sygnał, na dole neuron odbierający. Między nimi jest wąska szczelina.'
    state: { tempo: 0.35, impulsy: true, wychwyt: true, receptory: 14 }
    focus: szczelina
  - title: Klucz – neuroprzekaźnik
    text: 'Gdy dociera impuls, pęcherzyki wyrzucają do szczeliny cząsteczki **neuroprzekaźnika**. Każdy rodzaj ma swój kształt.'
    state: { tempo: 0.35, impulsy: true, wychwyt: true, receptory: 14 }
    focus: neuroprzekaznik
  - title: Zamek – receptor
    text: '**Receptor** to białko w błonie neuronu odbierającego. Przyjmuje tylko cząsteczkę o pasującym kształcie – wtedy neuron dostaje sygnał.'
    state: { tempo: 0.35, impulsy: true, wychwyt: true, receptory: 14 }
    focus: receptory
  - title: Trzy sposoby ingerencji
    text: 'Cząsteczka z zewnątrz może zająć zamek i nie wpuścić klucza, udawać klucz albo zmienić czułość zamków. Zapamiętaj ten obraz – każda z trzech substancji w tej lekcji robi jedną z tych rzeczy.'
    state: { tempo: 0.5, impulsy: true, wychwyt: true, receptory: 14 }
parts:
  - id: zakonczenie
    name: Zakończenie aksonu
    text: 'Stąd uwalniany jest neuroprzekaźnik.'
  - id: pecherzyki
    name: Pęcherzyki
    text: 'Magazyn cząsteczek neuroprzekaźnika.'
  - id: szczelina
    name: Szczelina synaptyczna
    text: 'Przestrzeń między neuronami.'
  - id: neuroprzekaznik
    name: Neuroprzekaźnik
    text: 'Cząsteczka-klucz, np. adenozyna, acetylocholina, dopamina, GABA.'
  - id: receptory
    name: Receptory
    text: 'Białka-zamki w błonie neuronu odbierającego.'
  - id: neuron-odbierajacy
    name: Neuron odbierający
    text: 'Odbiera sygnał, gdy receptory są zajęte.'
```

## 1. Kofeina – zatyczka na kontrolkę zmęczenia

### Głębokie „dlaczego?”: kofeina nie dodaje ani odrobiny energii!

W popularnym przekonaniu kawa lub napój energetyczny „ładują baterię”. To nieprawda: **sama cząsteczka kofeiny ($\text{C}_8\text{H}_{10}\text{N}_4\text{O}_2$) nie dostarcza komórkom żadnej energii chemicznej** (kalorie w słodkim „energetyku” pochodzą wyłącznie z gigantycznej ilości cukru!). Skąd więc bierze się poczucie pobudzenia?

Od momentu porannego przebudzenia Twoje neurony zużywają paliwo komórkowe – cząsteczki $\text{ATP}$. Produktem ubocznym tego zużycia jest **adenozyna**. Im dłużej pozostajesz w stanie czuwania, tym więcej adenozyny gromadzi się w przestrzeni między neuronami. Adenozyna przyczepia się do **receptorów adenozynowych** i wysyła mózgowi jasny sygnał: *poziom paliwa spada, zwalniamy obroty, czas na sen i regenerację!*

A teraz popatrz na kofeinę: jej szkielet cząsteczkowy ma kształt uderzająco podobny do fragmentu adenozyny. Kofeina wchodzi w receptor adenozynowy dokładnie tak jak **plastikowa zatyczka w gniazdku elektrycznym** – sama nie uruchamia sygnału senności, ale fizycznie blokuje dostęp prawdziwej adenozynie!

```text
  Bez kofeiny (wieczor):                   Po wypiciu kofeiny:

  [Adenozyna] ---> ( Receptor )            [Adenozyna]  X  [Kofeina]
                   (adenozyny )                         |  (zatyczka)
                        |                               v
                        v                          ( Receptor )
             Sygnal: "Zmeczenie -                  (adenozyny ) --> ZABLOKOWANY!
                      pora na sen!"
                                           Uwaga: adenozyna nadal sie gromadzi!
```

Jakie są tego konsekwencje?
- **Pożyczona czujność i „zjazd kofeinowy”:** Gdy kofeina zatyka receptory, adenozyna nie znika – dalej się produkuje i czeka w kolejce. Kiedy enzymy wątrobowe w końcu rozłożą kofeinę, cała skumulowana adenozyna naraz zalewa odblokowane receptory. Zamiast trwałej energii pojawia się nagłe, ciężkie zmęczenie.
- **Czas półtrwania $5$–$6\text{ h}$ – dlaczego popołudniowa kawa psuje sen?** Czas półtrwania ($t_{1/2}$) to czas, po którym organizm usuwa połowę przyjętej dawki. Przy $t_{1/2} = 5{,}5\text{ h}$ duża puszka napoju energetycznego ($160\text{ mg}$ kofeiny) wypita o 17:00 zostawia o 22:30 aż **$80\text{ mg}$ kofeiny** we krwi (równowartość mocnego espresso).
- **Spłycenie snu głębokiego:** Nawet jeśli zaśniesz, krążąca kofeina skraca fazę snu głębokiego, w której mózg utrwala pamięć. Rano budzisz się bez pełnej regeneracji i znów sięgasz po kofeinę.

```callout
kind: wskazowka
title: 'Bezpieczne granice i napoje energetyczne'
text: 'Europejski Urząd ds. Bezpieczeństwa Żywności (EFSA) wskazuje, że u młodzieży dawka kofeiny nie powinna przekraczać ok. $3\text{ mg}$ na kilogram masy ciała na dobę (np. dla osoby ważącej $60\text{ kg}$ to ok. $180\text{ mg}$ – z uwzględnieniem kawy, herbaty, coli i czekolady), a u zdrowych dorosłych do $400\text{ mg}$ na dobę (w ciąży do $200\text{ mg}$). Nadmiar wywołuje kołatanie serca, drżenie rąk, lęk i bezsenność. W Polsce sprzedaż napojów z dodatkiem kofeiny powyżej $150\text{ mg/l}$ lub tauryny (tzw. napojów energetycznych) osobom poniżej 18. roku życia oraz na terenie szkół jest prawnie zakazana.'
```

## 2. Nikotyna – błyskawiczne przejęcie układu nagrody

### Głębokie „dlaczego?”: jak działa nikotyna w 7 sekund?

Podczas zaciągania się dymem lub aerozolem **nikotyna ($\text{C}_{10}\text{H}_{14}\text{N}_2$)** wchłania się przez pęcherzyki płucne do krwi i dociera do mózgu już w **7–10 sekund**. Dzieje się tak dlatego, że krew z płuc płynie prosto do lewej części serca i stamtąd bezpośrednio tętnicami do mózgu, omijając wątrobę. W mózgu nikotyna działa jak podrobiony klucz: naśladuje naturalny neuroprzekaźnik **acetylocholinę** i pobudza receptory cholinergiczne.

To pobudzenie uruchamia lawinę w dwóch układach naraz:
1. **Układ nagrody w mózgu:** gwałtowny wyrzut **dopaminy** (neuroprzekaźnika wzmacniającego nawyki i poczucie nagrody) daje krótkotrwałą ulgę. Ponieważ skok jest błyskawiczny, szybko rozwija się **uzależnienie** (utrata kontroli nad sięganiem po substancję) oraz **tolerancja** – organizm przyzwyczaja się do nikotyny i do podobnego efektu potrzebuje coraz większej dawki. Po 30–60 minutach pojawia się **głód nikotynowy** (niepokój, rozdrażnienie, spadek skupienia), który kolejna dawka tylko chwilowo ucisza.
2. **Układ krążenia:** nikotyna pobudza wydzielanie **adrenaliny**, co przyspiesza bicie serca, podnosi ciśnienie tętnicze i **zwęża naczynia krwionośne** (niedotlenienie tkanek, przyspieszone uszkodzenie ścian naczyń).

Szczególnie wrażliwy jest **rozwijający się mózg młodych ludzi** (**kora przedczołowa** – obszar odpowiedzialny za planowanie i kontrolę impulsów – dojrzewa mniej więcej do 25. roku życia). Regularny kontakt z nikotyną utrwala niekorzystne połączenia nerwowe i zwiększa podatność na uzależnienia w dorosłości.

### Papierosy, e-papierosy i saszetki nikotynowe – twarde porównanie faktów

Reklamy często sugerują, że brak dymu oznacza brak zagrożenia. Zestawmy wszystkie trzy formy podania bez upiększeń:

| Cecha | Klasyczny papieros | E-papieros (waporyzator) | Saszetka nikotynowa (bezdymna) |
| :--- | :--- | :--- | :--- |
| **Mechanizm podania** | Spalanie tytoniu w temp. ok. $600$–$900^\circ\text{C}$ – wdychanie dymu. | Podgrzewanie liquidu (glikol propylenowy, glicerol, aromaty, sole nikotynowe) – wdychanie aerozolu. | Wchłanianie nikotyny przez błonę śluzową jamy ustnej (pod wargą). |
| **Obecność tlenku węgla(II) $\text{CO}$ i substancji smolistych** | **Tak** – ponad $7\,000$ związków, w tym silnie toksyczny $\text{CO}$ (blokuje hemoglobinę) i ok. 70 znanych kancerogenów. | **Brak klasycznych substancji smolistych i $\text{CO}$ ze spalania tytoniu.** | **Brak dymu, $\text{CO}$ i aerozolu płucnego.** |
| **Realne zagrożenia potwierdzone badaniami** | Skrajnie wysokie ryzyko raka płuc i innych nowotworów, zawału, udaru, POChP i silnego uzależnienia. | **Silne uzależnienie** (sole nikotynowe mają niższe $\text{pH}$, więc nie drapią w gardło i pozwalają wdychać wysokie stężenia nikotyny!), przy przegrzewaniu powstają toksyczne aldehydy (**formaldehyd, akroleina**), podrażnienie i stany zapalne płuc od aromatów oraz ślady metali z grzałki. | **Bardzo wysokie dawki nikotyny** (z jednego papierosa wchłania się ok. $1$–$2\text{ mg}$ nikotyny, podczas gdy mocne saszetki zawierają od kilku do ponad $20\text{ mg}$ w porcji!), silne uzależnienie, uszkodzenia i cofanie dziąseł, takie samo zwężanie naczyń krwionośnych i szkodliwy wpływ na rozwijający się mózg. |

Wniosek naukowy jest jednoznaczny: **mniejsza liczba substancji smolistych nie czyni produktu bezpiecznym**. Brak dymu usuwa część toksyn ze spalania, ale nie usuwa ani uzależnienia, ani szkód wywoływanych przez samą nikotynę i dodatki chemiczne.

## 3. Etanol – hamulec dla mózgu i toksyczny metabolit w wątrobie

### Głębokie „dlaczego?”: skoro etanol hamuje mózg, dlaczego niektórzy robią się głośniejsi?

**Etanol ($\text{C}_2\text{H}_5\text{OH}$)** jest pod względem farmakologicznym **depresantem** – substancją spowalniającą pracę ośrodkowego układu nerwowego. Na poziomie synaps działa dwutorowo:
- **wzmacnia układ GABA** (główny neuroprzekaźnik hamujący, czyli „pedał hamulca” mózgu),
- **tłumi układ glutaminianowy** (główny neuroprzekaźnik pobudzający, czyli „pedał gazu”).

Dlaczego więc po małej dawce alkoholu człowiek często czuje się odważniejszy i bardziej rozmowny? Ponieważ **kora przedczołowa** (obszar odpowiadający za samokontrolę i ocenę konsekwencji) zostaje **przyhamowana jako pierwsza**. Złudne poczucie rozluźnienia to początek wyłączania kontroli, a nie pobudzenie.

W miarę wzrostu stężenia etanolu we krwi wydłuża się czas reakcji, pogarsza równowaga i pojawia bełkotliwa mowa. Zablokowanie zapisu wspomnień w hipokampie wywołuje zaniki pamięci („urwany film”), a bardzo wysokie stężenie grozi śmiertelnym porażeniem ośrodka oddechowego.

### Co dzieje się z etanolem w wątrobie? Pułapka aldehydu octowego

Wątroba traktuje etanol jak truciznę i rozkłada go w dwóch etapach **utleniania** prowadzonego przez białkowe **enzymy** (w obu etapach komórki zużywają pomocniczą cząsteczkę utleniającą $\text{NAD}^+$):

$$
\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{ADH}} \text{CH}_3\text{CHO} \xrightarrow{\text{ALDH}} \text{CH}_3\text{COOH}
$$

1. Enzym **dehydrogenaza alkoholowa (ADH)** utlenia etanol do **aldehydu octowego (etanalu, $\text{CH}_3\text{CHO}$)**.
2. Enzym **dehydrogenaza aldehydowa (ALDH)** utlenia aldehyd octowy do **kwasu octowego ($\text{CH}_3\text{COOH}$)**, który komórki spalają dalej do $\text{CO}_2$ i $\text{H}_2\text{O}$.

Sedno szkodliwości alkoholu tkwi w pierwszym produkcie przemian (**metabolicie**): **aldehyd octowy jest znacznie bardziej toksyczny niż etanol**. Jako bardzo reaktywny związek łączy się z białkami i uszkadza DNA, wywołując mutacje. Dlatego Międzynarodowa Agencja Badań nad Rakiem (IARC) zalicza etanol do **grupy 1 czynników rakotwórczych (kancerogenów)** – z udowodnionym związkiem m.in. z nowotworami jamy ustnej, przełyku, wątroby, jelita grubego i piersi.

Co więcej, zużycie $\text{NAD}^+$ zaburza spalanie tłuszczów i prowadzi do stłuszczenia wątroby, a nagromadzony aldehyd octowy (obok odwodnienia) odpowiada za ból głowy i mdłości następnego dnia.

Długoterminowo regularne picie alkoholu prowadzi do zapalenia i marskości wątroby, nadciśnienia, zaburzeń rytmu serca, zaniku tkanki nerwowej i ciężkiego uzależnienia fizycznego.

```callout
kind: uwaga
title: 'Obalony mit: „jedna lampka czerwonego wina na zdrowe serce”'
text: 'Przez lata w mediach powtarzano, że niewielkie ilości czerwonego wina chronią serce dzięki przeciwutleniaczom (np. resweratrolowi). Współczesne, wielkie analizy i oficjalne stanowisko **Światowej Organizacji Zdrowia (WHO, 2023)** obaliły ten mit: **nie istnieje bezpieczna dla zdrowia dawka alkoholu**. W starszych badaniach do grupy „niepijących” często zaliczano osoby, które przestały pić z powodu poważnych chorób – co sztucznie poprawiało statystyki pijących „umiarkowanie”. Ryzyko chorób nowotworowych rośnie już od pierwszego drinka, a związki z winogron można dostarczyć, jedząc po prostu świeże winogrona – bez toksycznego etanolu!'
```

### Trzy używki w jednym zestawieniu

| Substancja (wzór) | Punkt uchwytu w mózgu | Krótkoterminowe skutki | Długoterminowe zagrożenia |
| :--- | :--- | :--- | :--- |
| **Kofeina** ($\text{C}_8\text{H}_{10}\text{N}_4\text{O}_2$) | Blokuje receptory **adenozyny** (antagonista). | Chwilowe ukrycie senności; przy dużej dawce kołatanie serca, niepokój, spłycenie snu głębokiego ($t_{1/2} \approx 5$–$6\text{ h}$). | Przewlekłe zaburzenia snu, tolerancja i objawy odstawienne (bóle głowy), nadmiar cukru w napojach energetycznych. |
| **Nikotyna** ($\text{C}_{10}\text{H}_{14}\text{N}_2$) | Naśladuje **acetylocholinę** $\to$ wyrzut **dopaminy** i adrenaliny. | Kilkusekundowe pobudzenie układu nagrody, wzrost tętna i ciśnienia, skurcz naczyń krwionośnych. | Bardzo silne uzależnienie, zaburzenie dojrzewania mózgu, choroby serca i naczyń; w dymie dodatkowo nowotwory i POChP, w e-papierosach aldehydy, w saszetkach uszkodzenia dziąseł. |
| **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) | Wzmacnia hamujący **GABA**, tłumi pobudzający **glutaminian**. | Wyłączenie samokontroli, spowolnienie refleksu, zaburzenia równowagi i pamięci, toksyczny **aldehyd octowy** w wątrobie. | Uzależnienie fizyczne, marskość wątroby, nadciśnienie, uszkodzenia układu nerwowego, wyraźny wzrost ryzyka nowotworów (grupa 1 IARC). |

## Jak odróżnić fakty naukowe od marketingu i mitów?

Reklamy używek i sponsorowane materiały w mediach społecznościowych bardzo rzadko kłamią wprost – znacznie częściej stosują **półprawdy i manipulacje**. Przejdź przez cztery filtry, które pozwalają natychmiast rozbroić taki przekaz:

```steps
title: '4-stopniowy filtr krytycznego myślenia wobec reklam używek'
steps:
  - icon: 1
    title: 'Sprawdź, kto finansuje przekaz (konflikt interesów)'
    text: 'Czy tekst pochodzi z niezależnej instytucji badawczej (np. WHO, EFSA, NIZP PZH) i recenzowanego czasopisma naukowego, czy jest postem sponsorowanym przez producenta napojów energetycznych albo wyrobów nikotynowych?'
  - icon: 2
    title: 'Zamień slogan na konkretny mechanizm i dawkę'
    text: 'Zamiast wierzyć hasłu „czysta energia i skupienie”, sprawdź etykietę i biochemię: w puszce $500\text{ ml}$ kryje się zwykle $160\text{ mg}$ kofeiny (blokada adenozyny, nie źródło energii!) i nawet $50$–$55\text{ g}$ cukru (ponad 10 łyżeczek!).'
  - icon: 3
    title: 'Uważaj na sztuczkę „mniej szkodliwe = bezpieczne”'
    text: 'Hasło „bez dymu i bez substancji smolistych” bywa prawdziwe w porównaniu z papierosem, ale pomija fakt silnego uzależnienia od nikotyny, skurczu naczyń i wdychania rozłożonych substancji z liquidu.'
  - icon: 4
    title: 'Odróżnij statystykę populacyjną od „historii o dziadku”'
    text: 'Zdanie „mój sąsiad palił i dożył 90 lat” to **dowód anegdotyczny** (i błąd przeżywalności – słyszysz tylko o wyjątkach, nie o milionach ofiar chorób odtytoniowych). Nauka ocenia ryzyko na wielotysięcznych grupach badanych przez lata.'
done: 'Masz gotowe narzędzia, by czytać przekazy o używkach krytycznie i bez manipulacji.'
```

## Zastosuj wiedzę w zadaniach

```match
title: 'Połącz substancję lub pojęcie z jej dokładnym działaniem'
task: 'Dopasuj elementy z lewej kolumny do poprawnego opisu po prawej stronie.'
pairs:
  - { left: 'Kofeina', right: 'Blokuje receptory adenozyny jak zatyczka – maskuje zmęczenie bez dostarczania energii' }
  - { left: 'Nikotyna', right: 'Naśladuje acetylocholinę, gwałtownie uwalnia dopaminę i zwęża naczynia krwionośne' }
  - { left: 'Etanol', right: 'Wzmacnia hamujący układ GABA i tłumi pobudzający glutaminian' }
  - { left: 'Aldehyd octowy ($\text{CH}_3\text{CHO}$)', right: 'Toksyczny, rakotwórczy produkt pośredni utleniania etanolu w wątrobie' }
  - { left: 'Tlenek węgla(II) ($\text{CO}$)', right: 'Trujący gaz z dymu papierosowego blokujący transport tlenu przez hemoglobinę' }
```

```reveal
title: 'Zadanie 1: Matematyka snu i czasu półtrwania kofeiny'
prompt: 'Osoba przygotowująca się do egzaminu wypija o godzinie 16:00 bardzo mocną kawę mrożoną zawierającą $200\text{ mg}$ kofeiny. Przyjmij średni czas półtrwania kofeiny w organizmie $t_{1/2} = 6\text{ h}$. Oblicz, jaka masa kofeiny pozostanie w jej krwiobiegu: (a) o godzinie 22:00 (pora zasypiania), (b) o godzinie 4:00 nad ranem. Wyjaśnij, jak wpłynie to na jakość regeneracji nocnej.'
hint: 'Każde $6\text{ h}$ zmniejsza ilość kofeiny we krwi dokładnie o połowę (dzielisz przez $2$).'
answer: |
  **(a)** Od 16:00 do 22:00 mija dokładnie $6\text{ h}$ (jeden czas półtrwania): $\frac{200\text{ mg}}{2} = 100\text{ mg}$. O 22:00 we krwi krąży wciąż **$100\text{ mg}$ kofeiny** – czyli więcej niż w filiżance mocnego espresso!

  **(b)** Od 22:00 do 4:00 mija kolejne $6\text{ h}$ (drugi czas półtrwania): $\frac{100\text{ mg}}{2} = 50\text{ mg}$. Nawet o 4:00 nad ranem w organizmie pozostaje jeszcze **$50\text{ mg}$ kofeiny** (tyle co w mocnej herbacie). Skutek: zablokowana część receptorów adenozynowych utrudnia zasypianie i wyraźnie spłyca fazę snu głębokiego, przez co mózg słabiej konsoliduje zdobytą podczas nauki wiedzę!
```

```reveal
title: 'Zadanie 2: Rozbrojenie reklamy „bezdymnej alternatywy”'
prompt: 'W sieci krąży post influencera promującego smakowe saszetki nikotynowe: *„Zero dymu, zero substancji smolistych, zero brzydkiego zapachu – idealny, czysty sposób na skupienie przed klasówką!”*. Wskaż w tej wypowiedzi: (a) jedną informację prawdziwą, (b) dwa kluczowe zagrożenia przemilczane przez reklamę, wynikające z neurochemii i fizjologii nikotyny.'
hint: 'Porównaj skład dymu papierosowego z działaniem samej cząsteczki nikotyny w mózgu i w układzie krążenia.'
answer: '**(a) Informacja prawdziwa:** Saszetki nikotynowe rzeczywiście nie podlegają spalaniu, więc nie wytwarzają dymu tytoniowego ani substancji smolistych (w przeciwieństwie do klasycznych papierosów). **(b) Przemilczane zagrożenia:** (1) Saszetki zawierają wysokie dawki **nikotyny**, która silnie uzależnia, pobudzając receptory acetylocholiny i układ nagrody, a u młodych osób zaburza prawidłowe dojrzewanie mózgu (wbrew obietnicy „idealnego skupienia”, głód nikotynowy szybko pogarsza koncentrację!). (2) Nikotyna obkurcza naczynia krwionośne, obciąża serce, a kontakt saszetki z błoną śluzową jamy ustnej prowadzi do podrażnień i cofania się dziąseł.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: chemia i neurobiologia używek'
questions:
  - question: 'Dlaczego kofeina wywołuje przejściowe poczucie czujności, mimo że nie dostarcza komórkom energii?'
    options:
      - text: 'Ma kształt podobny do adenozyny i blokuje jej receptory w mózgu, chwilowo ukrywając narastający sygnał zmęczenia.'
        correct: true
      - text: 'W komórkach nerwowych ulega bezpośredniemu spaleniu zamiast glukozy, wytwarzając ogromne ilości ATP.'
        feedback: 'Kofeina nie jest paliwem metabolicznym – nie zastępuje glukozy ani nie wytwarza ATP.'
      - text: 'Trwale niszczy całą adenozynę w mózgu, dzięki czemu sen przestaje być potrzebny.'
        feedback: 'Kofeina nie niszczy adenozyny – adenozyna nadal gromadzi się w synapsach i po rozkładzie kofeiny uderza ze zdwojoną siłą.'
    explanation: 'Kofeina działa jako antagonista receptorów adenozynowych – zakleja „kontrolkę zmęczenia”, nie usuwając samego zmęczenia.'
  - question: 'Który związek powstaje w wątrobie jako pierwszy produkt utleniania etanolu i odpowiada za silne uszkodzenia DNA oraz dużą część toksyczności alkoholu?'
    options:
      - text: 'Aldehyd octowy (etanal, $\text{CH}_3\text{CHO}$)'
        correct: true
      - text: 'Dwutlenek węgla ($\text{CO}_2$)'
        feedback: 'Dwutlenek węgla powstaje dopiero na samym końcu przemian kwasu octowego w oddychaniu komórkowym.'
      - text: 'Glicerol ($\text{C}_3\text{H}_8\text{O}_3$)'
        feedback: 'Glicerol jest alkoholem trihydroksylowym wchodzącym w skład tłuszczów i nie powstaje z utleniania etanolu.'
    explanation: 'Wątroba utlenia etanol w dwóch krokach: $\text{C}_2\text{H}_5\text{OH} \to \text{CH}_3\text{CHO} \to \text{CH}_3\text{COOH}$. Pośredni aldehyd octowy jest silnie toksyczny i rakotwórczy.'
  - question: 'Która ocena porównawcza klasycznych papierosów, e-papierosów i saszetek nikotynowych jest najbardziej zgodna ze współczesną wiedzą naukową?'
    options:
      - text: 'E-papierosy i saszetki nie zawierają substancji smolistych z dymu spalania tytoniu, ale nadal silnie uzależniają, zwężają naczynia krwionośne i szkodzą rozwijającemu się mózgowi (a e-papierosy narażają płuca na toksyczne aldehydy i aromaty).'
        correct: true
      - text: 'E-papierosy i saszetki nikotynowe są całkowicie nieszkodliwe dla zdrowia, ponieważ nie zawierają nikotyny.'
        feedback: 'Zdecydowana większość e-papierosów i wszystkie saszetki nikotynowe dostarczają wysokich dawek silnie uzależniającej nikotyny.'
      - text: 'W klasycznych papierosach jedyną szkodliwą substancją jest nikotyna, a dym jest obojętny dla płuc.'
        feedback: 'Dym ze spalania tytoniu zawiera ponad $7\,000$ związków, w tym tlenek węgla(II) i ok. 70 kancerogenów odpowiedzialnych m.in. za nowotwory płuc.'
    explanation: 'Ograniczenie dymu nie eliminuje uzależnienia ani naczyniowo-nerwowych skutków działania samej nikotyny.'
  - question: 'Co wynika z aktualnego konsensusu Światowej Organizacji Zdrowia (WHO) dotyczącego spożycia alkoholu?'
    options:
      - text: 'Nie istnieje bezpieczna dla zdrowia dawka etanolu – ryzyko nowotworów i szkód narządowych zaczyna rosnąć już od najmniejszych ilości.'
        correct: true
      - text: 'Jedna lampka czerwonego wina dziennie jest naukowo udowodnionym lekiem zalecanym profilaktycznie młodzieży i dorosłym.'
        feedback: 'Ten dawny mit został obalony – wcześniejsze obserwacje wynikały z błędów doboru grup porównawczych, a potencjalne przeciwutleniacze z winogron nie równoważą rakotwórczości etanolu.'
      - text: 'Etanol jest substancją pobudzającą, która przyspiesza refleks i poprawia koordynację ruchową.'
        feedback: 'Etanol jest depresantem: wzmacnia hamujący układ GABA, osłabia glutaminian i zawsze pogarsza refleks oraz koordynację.'
    explanation: 'Rzetelna nauka rewiduje stare hipotezy w świetle lepszych danych – dziś wiemy, że etanol jest substancją rakotwórczą bez „zdrowego progu”.'
```

## Podsumowanie

- **Kofeina** nie dodaje energii – blokuje receptory **adenozyny**, maskując narastające zmęczenie; przy czasie półtrwania ok. $5$–$6\text{ h}$ wypita późnym popołudniem niszczy regenerujący sen głęboki.
- **Nikotyna** w kilka sekund dociera do mózgu, naśladuje **acetylocholinę**, gwałtownie pobudza układ nagrody (**dopamina**) oraz zwęża naczynia krwionośne – wywołując silne uzależnienie i zaburzając dojrzewanie mózgu.
- **Papierosy** niosą dodatkowe skrajne ryzyko dymu, $\text{CO}$ i kancerogenów, ale **e-papierosy i saszetki nikotynowe** wcale nie są „bezpieczne” – nadal silnie uzależniają i uszkadzają układ krążenia, dziąsła lub płuca.
- **Etanol** jest depresantem (wzmacnia **GABA**, tłumi **glutaminian**), a w wątrobie utlenia się do toksycznego, rakotwórczego **aldehydu octowego** ($\text{CH}_3\text{CHO}$); według WHO **nie istnieje bezpieczna dawka alkoholu**.
- Aby nie dać się zmanipulować reklamie używek, zawsze sprawdzaj **źródło finansowania**, **konkretny skład i mechanizm chemiczny** oraz odróżniaj rzetelne badania populacyjne od pojedynczych anegdot i chwytliwych sloganów.
