---
title: "Struktura troficzna i stabilność ekosystemu"
requirements: ["X.11", "X.12"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz poziomy troficzne w ekosystemie (producentów, konsumentów kolejnych rzędów oraz destruentów) i określisz ich role,'
  - 'wyjaśnisz różnicę między jednokierunkowym przepływem energii (reguła 10%) a zamkniętym obiegiem materii,'
  - 'wykażesz, dlaczego rozbudowana sieć pokarmowa zwiększa stabilność ekosystemu w porównaniu z prostym łańcuchem,'
  - 'ocenisz rolę gatunków kluczowych oraz przeanalizujesz mechanizm kaskad troficznych na przykładach z przyrody.'
keywords: [ekosystem, struktura troficzna, poziomy troficzne, producenci, konsumenci, destruenci, łańcuch pokarmowy, sieć pokarmowa, przepływ energii, obieg materii, reguła 10%, gatunek kluczowy, kaskada troficzna]
---

## Jak garstka wilków zmieniła brzegi rzek w Yellowstone?

W 1995 roku do Parku Narodowego Yellowstone w Stanach Zjednoczonych przywrócono zaledwie **14 wilków**, których ludzie całkowicie wytępili tam niemal 70 lat wcześniej. Nikt nie spodziewał się, jak głęboko ta decyzja odmieni cały park.

Przez dekady bez wilków stada jeleni wapiti pasły się spokojnie w dolinach rzek i zgryzały niemal wszystkie młode pędy wierzb i osik. Po powrocie drapieżników nie tylko zmniejszyła się liczba jeleni – zmieniło się przede wszystkim ich **zachowanie**. Jelenie zaczęły unikać otwartych wąwozów i brzegów rzek, gdzie łatwo wpaść w zasadzkę. W ciągu kilkunastu lat w dolinach odrosły nadrzeczne zarośla wierzbowe, na gałęziach zagnieździły się ptaki śpiewające, a do potoków wróciły **bobry**, budujące tamy i oczka wodne dla płazów i ryb. Korzenie odrastających drzew umocniły skarpy i ograniczyły erozję brzegów!

To nie magia, lecz biologia w czystej postaci: w przyrodzie gatunki są powiązane siecią zależności pokarmowych. Zrozumienie tej sieci – **struktury troficznej ekosystemu** – pozwala przewidzieć, dlaczego usunięcie (albo powrót) jednego gatunku potrafi wstrząsnąć całym krajobrazem.

## Poziomy troficzne: kto produkuje, kto zjada, a kto sprząta?

**Ekosystem** tworzą wszystkie żyjące na danym terenie organizmy (biocenoza) wraz z nieożywionym środowiskiem – glebą, wodą, światłem i klimatem (biotopem). Miejsce organizmu w zależnościach pokarmowych (od gr. *trophe* – pokarm) nazywamy **poziomem troficznym**.

| poziom troficzny | sposób odżywiania i rola w ekosystemie | przykłady z polskich ekosystemów |
|---|---|---|
| **producenci (autotrofy)** | organizmy samożywne; wykorzystują energię słoneczną (fotosynteza), aby z $\text{CO}_2$, wody i soli mineralnych wytworzyć materię organiczną – podstawę pokarmu dla wszystkich pozostałych | drzewa, trawy, krzewy, fitoplankton (glony, sinice) |
| **konsumenci I rzędu** | roślinożercy – odżywiają się bezpośrednio producentami | mszyce, koniki polne, sarny, jelenie, zające, roślinożerny zooplankton |
| **konsumenci II rzędu** | drapieżniki (lub wszystkożercy) zjadające roślinożerców | biedronki, żaby, sikory, lisy, pająki |
| **konsumenci III i wyższych rzędów** | drapieżniki wyższego rzędu i drapieżniki szczytowe – polują na inne drapieżniki | zaskroniec, bocian, jastrząb, bielik, wilk, szczupak |
| **destruenci (reducenci)** | działają na **każdym** poziomie! Rozkładają martwą materię organiczną (liście, drewno, odchody, padlinę) z powrotem do prostych związków nieorganicznych, które ponownie pobierają rośliny | bakterie glebowe i wodne, grzyby (pleśnie, grzyby kapeluszowe) |

```callout
kind: zapamietaj
title: 'Energia płynie w jedną stronę – materia krąży w obiegu zamkniętym'
text: 'To jedna z fundamentalnych zasad ekologii. **Energia** wpływa do ekosystemu ze Słońca (przez producentów), przemieszcza się na kolejne poziomy troficzne i na każdym etapie bezpowrotnie ucieka do otoczenia w postaci ciepła (z oddychania komórkowego). Dlatego ekosystem potrzebuje ciągłej dostawy energii z zewnątrz. Natomiast **materia** (atomy węgla, azotu, fosforu, tlenu) nie znika – dzięki pracy **destruentów** wraca do gleby, wody i powietrza, skąd znów buduje ciała roślin. Bez bakterii i grzybów las utonąłby w warstwie nierozłożonych liści, a roślinom zabrakłoby soli mineralnych.'
```

## Reguła 10%: dlaczego na sawannie żyją tysiące antylop, a tylko garstka lwów?

Kiedy zając zjada kilogram koniczyny, jego masa ciała wcale nie rośnie o kilogram. Co dzieje się z ogromną większością zjedzonej energii?
- część pokarmu pozostaje niestrawiona i zostaje wydalona (korzystają z niej destruenci),
- największą część zając zużywa na bieżąco w procesie **oddychania komórkowego** (w mitochondriach) – na skurcze mięśni, bieganie, pracę serca, utrzymanie stałej temperatury ciała; ta energia rozprasza się jako **ciepło**.

Tylko niewielki ułamek – średnio **około 10%** energii zgromadzonej na jednym poziomie troficznym – zostaje wbudowany w nowe tkanki (biomasę) i staje się dostępny dla drapieżnika z kolejnego poziomu!

```scene
model: biologia/siec-pokarmowa
title: Piramida energii łąki
caption: 'Liczby z lekcji: 10 000 kJ w roślinach łąki. Szerokości stopni są w skali logarytmicznej – inaczej szczyt byłby niewidoczny. To, co nie przechodzi wyżej, w większości ucieka jako ciepło z oddychania komórkowego, a część trafia do destruentów.'
height: 470
start: steps
params: { widok: piramida, procent: 10, energia: 10000 }
steps:
  - title: Producenci
    text: 'Trawy i zioła łąki zgromadziły w swoich tkankach $10\,000\ \text{kJ}$ energii ze Słońca. To podstawa piramidy.'
    focus: poziom-0
    state: { procent: 10 }
  - title: Jeden poziom wyżej
    text: 'Owady roślinożerne zjadają rośliny, ale w ich ciałach zostaje tylko ok. $10\%$ tej energii: $1\,000\ \text{kJ}$.'
    focus: poziom-1
    state: { procent: 10 }
  - title: Gdzie jest reszta?
    text: 'Pozostałe $9\,000\ \text{kJ}$ owady zużyły w oddychaniu komórkowym (ucieka jako ciepło) albo wydaliły w niestrawionym pokarmie dla destruentów. Ta strata powtarza się na każdym poziomie.'
    focus: cieplo
    state: { procent: 10 }
  - title: Szczyt piramidy
    text: 'Żaby mają $100\ \text{kJ}$, zaskrońce $10\ \text{kJ}$, a myszołów lub bocian – zaledwie ok. $1\ \text{kJ}$. Dla kolejnego drapieżnika zostałoby $0{,}1\ \text{kJ}$ – za mało, by utrzymać populację. Dlatego łańcuchy są krótkie.'
    state: { procent: 10 }
  - title: Twoja kolej
    text: 'Przesuń suwak. Ile energii dotarłoby do myszołowa, gdyby na każdy poziom przechodziło $20\%$? A ile przy $5\%$?'
    state: { procent: 10 }
parts:
  - id: poziom-0
    name: Producenci
    text: Rośliny wiążą energię światła w fotosyntezie. Tylko przez nie energia wchodzi do ekosystemu.
  - id: poziom-1
    name: Konsumenci I rzędu
    text: Roślinożercy – tu owady roślinożerne. Dostają ok. 10% energii producentów.
  - id: poziom-2
    name: Konsumenci II rzędu
    text: Drapieżniki zjadające roślinożerców – tu żaby.
  - id: poziom-3
    name: Konsumenci III rzędu
    text: Drapieżniki polujące na inne drapieżniki – tu zaskrońce.
  - id: poziom-4
    name: Konsumenci IV rzędu
    text: Drapieżnik szczytowy łąki – myszołów albo bocian. Zostaje mu zaledwie dziesięciotysięczna część energii roślin.
  - id: poziom-5
    name: Kolejny poziom?
    text: Następny drapieżnik miałby do dyspozycji ułamek kilodżula – za mało, by przeżyła cała populacja.
  - id: cieplo
    name: Energia, która nie przechodzi wyżej
    text: Głównie ciepło z oddychania komórkowego, częściowo martwa materia i odchody dla destruentów. Energia płynie w jedną stronę – ta część już nie wraca.
controls:
  - { id: procent, label: Na kolejny poziom przechodzi, type: slider, min: 5, max: 20, step: 1, value: 10, unit: "%" }
```

Sprawdźmy ten rachunek na konkretnej **piramidzie energii** łąki:
- **Producenci (trawy i zioła):** $10\,000\ \text{kJ}$
- **Konsumenci I rzędu (owady roślinożerne):** ok. $1\,000\ \text{kJ}$ ($10\%$ z $10\,000$)
- **Konsumenci II rzędu (żaby):** ok. $100\ \text{kJ}$ ($10\%$ z $1\,000$)
- **Konsumenci III rzędu (zaskrońce):** ok. $10\ \text{kJ}$ ($10\%$ z $100$)
- **Konsumenci IV rzędu (myszołów / bocian):** zaledwie ok. $1\ \text{kJ}$!

Reguła 10% natychmiast wyjaśnia dwie zagadki przyrody:
1. **Dlaczego łańcuchy pokarmowe są krótkie** (zwykle mają tylko 3–5 ogniw)? Bo na 5. czy 6. poziomie zostaje już tak mało energii, że nie da się utrzymać żywotnej populacji kolejnego drapieżnika.
2. **Dlaczego drapieżniki szczytowe są rzadkie i potrzebują ogromnych terytoriów?** Jedna rodzina wilków albo para bielików musi „zbierać” energię z kilkudziesięciu lub kilkuset kilometrów kwadratowych lasu czy jezior.

## Od prostego łańcucha do sieci pokarmowej – skąd bierze się stabilność?

W podręcznikach rysuje się czasem prosty **łańcuch pokarmowy**:

$$
\text{trawa} \longrightarrow \text{mysz polna} \longrightarrow \text{lis}
$$

W rzeczywistości żaden z tych gatunków nie jest przywiązany wyłącznie do jednej strzałki. Mysz je nasiona traw, ziół i drobne owady. Lis poluje na myszy, norniki, zające, chrząszcze, a latem chętnie zjada borówki i jeżyny. Na tę samą mysz polują zaś lis, puszczyk, myszołów, łasica i żmija. W efekcie łańcuchy splatają się w gęstą **sieć pokarmową**.

```scene
model: biologia/siec-pokarmowa
title: Łańcuch czy sieć?
caption: 'Strzałka biegnie od pokarmu do tego, kto go zjada. Słupek w ramce to liczebność gatunku, biała kreska – stan przed chorobą. Liczby są umowne, kierunki zmian zgodne z lekcją.'
height: 460
start: steps
params: { widok: siec, siec: lancuch, choroba: false }
steps:
  - title: Ubogi łańcuch w tundrze
    text: 'Rośliny tundry → **lemingi** → lisy polarne i sowy śnieżne. Oba drapieżniki zależą od jednego gatunku ofiary.'
    state: { siec: lancuch, choroba: false }
  - title: Choroba lemingów
    text: 'Choroba dziesiątkuje lemingi. Lisy polarne i sowy śnieżne nie mają innego pokarmu, więc ich liczebność natychmiast się załamuje.'
    state: { siec: lancuch, choroba: true }
  - title: Rozbudowana sieć w lesie
    text: 'W lesie liściastym strzałek jest dużo więcej. Lis je myszy, norniki, zające, chrząszcze i borówki, a na myszy poluje kilka drapieżników naraz.'
    state: { siec: siec, choroba: false }
  - title: Ta sama choroba w sieci
    text: 'Choroba dziesiątkuje myszy. Drapieżniki **przełączają się** na inne ofiary, a norniki przejmują część roli myszy. Liczebność drapieżników spada tylko trochę – najmocniej tracą łasice, które mają najmniej ofiar.'
    state: { siec: siec, choroba: true }
  - title: Twoja kolej
    text: 'Przełączaj chorobę przyciskiem w scenie w obu ekosystemach. Który drapieżnik w lesie jest najbardziej narażony i dlaczego?'
    state: { siec: siec, choroba: false }
parts:
  - id: producenci
    name: Producenci
    text: Rośliny – podstawa każdej sieci pokarmowej.
  - id: roslinozercy
    name: Roślinożercy (konsumenci I rzędu)
    text: W tundrze jeden gatunek gryzonia, w lesie kilka gatunków o podobnej roli.
  - id: drapiezniki
    name: Drapieżniki (konsumenci II rzędu)
    text: Im więcej różnych ofiar ma drapieżnik, tym łatwiej przetrwa zniknięcie jednej z nich.
  - id: zaleznosci
    name: Kto kogo zjada
    text: Każda strzałka to jedno „zapasowe połączenie”. Po chorobie strzałki od dziesiątkowanego gatunku słabną.
controls:
  - id: siec
    label: Ekosystem
    type: choice
    value: lancuch
    options:
      - { value: lancuch, label: ubogi łańcuch }
      - { value: siec, label: rozbudowana sieć }
  - { id: choroba, label: Choroba gryzoni, type: toggle, value: false }
```

Dlaczego stopień rozbudowania sieci pokarmowej decyduje o **stabilności ekosystemu** (czyli jego zdolności do przetrwania zaburzeń, takich jak choroba, susza czy mroźna zima)?

- W **ubogim ekosystemie** o małej liczbie gatunków (np. w arktycznej tundrze albo w sadzonej przez człowieka jednorodnej monokulturze sosnowej) wiele drapieżników zależy od jednego lub dwóch gatunków ofiar. Gdy choroba zdziesiątkuje populację lemingów w tundrze, natychmiast załamuje się liczebność lisów polarnych i sów śnieżnych. Gdy pojawi się szkodnik sosny (np. brudnica mniszka), w monokulturze brakuje różnorodnych ptaków i owadów drapieżnych, które mogłyby go powstrzymać.
- W **bogatym, różnorodnym ekosystemie** (np. w wielogatunkowym lesie liściastym) sieć pokarmowa ma wiele „zapasowych połączeń”. Jeśli jeden gatunek gryzonia albo owada chwilowo zniknie, drapieżniki przełączają się na inny pokarm, a inny gatunek roślinożerny przejmuje część jego roli. Ekosystem amortyzuje wstrząs i zachowuje równowagę.

## Gatunki kluczowe i kaskady troficzne

Choć każdy gatunek ma swoją niszę, **nie wszystkie gatunki wpływają na stabilność ekosystemu z taką samą siłą**. Usunięcie jednego z pięciu gatunków podobnych traw na łące może zostać szybko zrekompensowane przez pozostałe cztery. Zniknięcie **gatunku kluczowego** potrafi jednak zawalić całą konstrukcję ekosystemu jak wyjęcie zwornika z kamiennego łuku!

```callout
kind: definicja
title: 'Gatunek kluczowy i kaskada troficzna'
text: '**Gatunek kluczowy** (ang. *keystone species*) to gatunek, którego wpływ na strukturę i funkcjonowanie ekosystemu jest nieproporcjonalnie duży w stosunku do jego liczebności lub biomasy. Zmiana liczebności gatunku kluczowego uruchamia **kaskadę troficzną** – łańcuchową reakcję (efekt domina), która rozchodzi się w dół lub w górę przez kolejne poziomy pokarmowe.'
```

```scene
model: biologia/siec-pokarmowa
title: Kaskada troficzna
caption: 'Przycisk w scenie usuwa albo przywraca gatunek kluczowy. Słupki to liczebność (umowna), biała kreska – stan z gatunkiem kluczowym. Zmiany idą poziom po poziomie, jak domino. W przyrodzie trwają lata, a nie sekundy.'
height: 470
start: steps
params: { widok: kaskada, ekosystem: yellowstone, kluczowy: false }
steps:
  - title: Yellowstone bez wilków
    text: 'Przez prawie 70 lat w parku nie było wilków. Jelenie wapiti bez obaw pasły się nad rzekami i zgryzały młode wierzby i osiki. Bobrów i ptaków śpiewających prawie nie było.'
    state: { ekosystem: yellowstone, kluczowy: false }
  - title: Powrót wilków
    text: 'W 1995 roku przywrócono wilki. Patrz, jak zmiana schodzi w dół: mniej jeleni nad rzekami, więcej wierzb, a w zaroślach wracają bobry i ptaki.'
    state: { ekosystem: yellowstone, kluczowy: true }
  - title: Liczba i zachowanie
    text: 'Jeleni ubyło, ale ważniejsze było to, że zaczęły **unikać dolin rzek**, gdzie łatwo wpaść w zasadzkę. Dlatego nadrzeczne wierzby mogły odrosnąć.'
    focus: roslinozerca
    state: { ekosystem: yellowstone, kluczowy: true }
  - title: Las wodorostów z wydrami
    text: 'U wybrzeży Pacyfiku wydry morskie polują na jeżowce. Jeżowców jest mało, więc brunatnice tworzą wysoki las – dom ryb, krabów i ślimaków.'
    state: { ekosystem: kelp, kluczowy: true }
  - title: Wydry znikają
    text: 'Bez wydr jeżowce mnożą się masowo, zgryzają brunatnice do gołej skały, a z „jeżowcowej pustyni” znikają ryby i bezkręgowce.'
    state: { ekosystem: kelp, kluczowy: false }
  - title: Twoja kolej
    text: 'Usuwaj i przywracaj gatunek kluczowy w obu ekosystemach. Zauważ, że poziomy zmieniają się **na przemian**: drapieżnik w dół, roślinożerca w górę, producent w dół.'
    state: { ekosystem: kelp, kluczowy: true }
parts:
  - id: drapieznik
    name: Gatunek kluczowy (drapieżnik)
    text: 'Wydry morskie albo wilki. Jest ich niewiele, ale ich obecność decyduje o wyglądzie całego ekosystemu.'
  - id: roslinozerca
    name: Roślinożercy
    text: Jeżowce albo jelenie wapiti. Bez drapieżnika ich liczba rośnie, a jelenie przestają unikać dolin rzek.
  - id: producent
    name: Producenci
    text: Brunatnice (kelp) albo nadrzeczne wierzby i osiki. Zgryzane przez zbyt wielu roślinożerców – znikają.
  - id: zalezne
    name: Gatunki zależne od producentów
    text: Ryby, kraby i ślimaki żyją w lesie wodorostów; bobry jedzą wierzby i budują z nich tamy, ptaki zakładają w zaroślach gniazda.
  - id: strzalki
    name: Kto kogo zjada
    text: Strzałka biegnie od pokarmu do zjadającego. Przerywana linia na dole to zależność od schronienia i budulca, nie od pokarmu.
controls:
  - id: ekosystem
    label: Ekosystem
    type: choice
    value: kelp
    options:
      - { value: kelp, label: las wodorostów }
      - { value: yellowstone, label: Yellowstone }
  - { id: kluczowy, label: Gatunek kluczowy obecny, type: toggle, value: true }
```

Poza wilkami z Yellowstone jednym z najlepiej udokumentowanych dowodów istnienia gatunków kluczowych jest historia **wydr morskich** i podwodnych lasów brunatnic (wodorostów zwanych kelpem) u wybrzeży Pacyfiku w Ameryce Północnej:

```steps
title: 'Kaskada troficzna u wybrzeży Pacyfiku: zniknięcie wydr morskich'
steps:
  - icon: 🦦
    title: '1. Stan równowagi: wydry pilnują jeżowców'
    text: 'Wydry morskie polują na roślinożerne jeżowce, utrzymując ich liczebność w ryzach. Dzięki temu na dnie rosną bujne, wysokie na kilkadziesiąt metrów lasy wodorostów (brunatnic), dające schronienie i pokarm setkom gatunków ryb, krabów i ślimaków.'
  - icon: 📉
    title: '2. Człowiek wybija gatunek kluczowy'
    text: 'W XVIII i XIX wieku intensywne polowania na cenne futra niemal całkowicie wytępiły wydry morskie na ogromnych odcinkach wybrzeża.'
  - icon: 📈
    title: '3. Eksplozja populacji jeżowców'
    text: 'Pozbawione głównego drapieżnika jeżowce rozmnożyły się masowo i pokryły dno gęstym dywanem.'
  - icon: 🏜️
    title: '4. Zagłada podwodnego lasu'
    text: 'Wygłodniałe jeżowce zgryzły podstawy wodorostów do gołej skały. Bogaty las kelpu zamienił się w tzw. „jeżowcową pustynię”, z której zniknęła większość ryb i bezkręgowców. Dopiero ścisła ochrona i powrót wydr pozwoliły lasom wodorostów się odrodzić!'
done: 'Jeden drapieżnik utrzymywał w całości cały podwodny ekosystem!'
```

Gatunkiem kluczowym nie musi być wyłącznie drapieżnik szczytowy! Równie potężną rolę pełnią:
- **inżynierowie ekosystemu**, np. **bóbr europejski** – jego tamy piętrzą wodę w drobnych ciekach, tworzą mokradła i rozlewiska, które podnoszą poziom wód gruntowych podczas suszy i stwarzają siedliska dla płazów, ważek i ptaków wodnych;
- **kluczowe zapylacze**, np. **trzmiele i dzikie pszczoły**, bez których większość roślin okrytonasiennych nie wyda owoców i nasion (podstawy pokarmu ptaków i ssaków).

## Przeanalizuj zależności w ekosystemie

```order
title: 'Kaskada troficzna po powrocie wilków do Yellowstone'
task: 'Ułóż w prawidłowej kolejności etapy zmian zaobserwowanych w Parku Narodowym Yellowstone po reintrodukcji wilków w 1995 roku.'
items:
  - 'Do parku powracają wilki – kluczowy drapieżnik szczytowy.'
  - 'Jelenie wapiti ograniczają żerowanie w otwartych dolinach rzek, gdzie łatwo wpaść w zasadzkę.'
  - 'Nad brzegami potoków odrastają młode wierzby i osiki (wzrost biomasy producentów).'
  - 'W odrastających zaroślach pojawiają się ptaki śpiewające oraz bobry, które z gałęzi budują tamy.'
  - 'Rozbudowane korzenie drzew i tamy bobrowe spowalniają nurt oraz stabilizują brzegi rzek.'
```

```reveal
title: 'Zadanie rachunkowe: Ile energii roślin potrzebuje jastrząb?'
prompt: 'W leśnym łańcuchu pokarmowym: $\text{drzewa i krzewy} \to \text{owady roślinożerne} \to \text{sikory} \to \text{jastrząb}$ na każdy kolejny poziom troficzny przechodzi średnio $10\%$ energii z poziomu poprzedniego. Oblicz, ile kilodżuli ($\text{kJ}$) energii musi znajdować się w biomasie **producentów**, aby mogła powstać biomasa jastrzębi (konsumentów III rzędu) o zawartości energii **$50\ \text{kJ}$**.'
hint: 'Cofaj się o jeden poziom troficzny naraz: na każdym kroku w dół piramidy energia jest 10 razy większa!'
answer: |
  Cofamy się o trzy poziomy w dół piramidy energii:

  - Konsumenci III rzędu (jastrzębie): $50\ \text{kJ}$
  - Konsumenci II rzędu (sikory): $50 \cdot 10 = 500\ \text{kJ}$
  - Konsumenci I rzędu (owady roślinożerne): $500 \cdot 10 = 5\,000\ \text{kJ}$
  - Producenci (drzewa i krzewy): $5\,000 \cdot 10 = 50\,000\ \text{kJ}$

  Do wytworzenia $50\ \text{kJ}$ w tkankach jastrzębi potrzeba aż **$50\,000\ \text{kJ}$** energii u producentów (tysiąc razy więcej!).
```

```match
title: 'Przyporządkuj organizm do jego roli w ekosystemie'
pairs:
  - { left: 'sinice i glony tworzące fitoplankton jeziora', right: 'producenci (autotrofy)' }
  - { left: 'grzyby i bakterie rozkładające opadłe liście w ściółce', right: 'destruenci (zamykają obieg materii)' }
  - { left: 'wydra morska kontrolująca liczebność jeżowców w lasach wodorostów', right: 'gatunek kluczowy (drapieżnik)' }
  - { left: 'bóbr budujący tamy i tworzący nowe mokradła', right: 'gatunek kluczowy (inżynier ekosystemu)' }
```

```flashcards
title: 'Kluczowe pojęcia lekcji'
cards:
  - { front: 'Na czym polega reguła 10% w piramidzie energii?', back: 'Tylko ok. 10% energii zgromadzonej na jednym poziomie troficznym przechodzi w biomasę kolejnego poziomu; reszta ulega rozproszeniu jako ciepło w oddychaniu komórkowym lub trafia do destruentów.' }
  - { front: 'Czym różni się los materii od losu energii w ekosystemie?', back: 'Energia przepływa jednokierunkowo (od Słońca przez kolejne poziomy i ucieka jako ciepło), natomiast materia krąży w zamkniętym obiegu dzięki pracy destruentów.' }
  - { front: 'Dlaczego bogata sieć pokarmowa czyni ekosystem stabilniejszym?', back: 'Gdy spadnie liczebność jednego gatunku, konsumenci mogą przełączyć się na inne źródła pokarmu, a gatunki o podobnej funkcji amortyzują zaburzenie.' }
  - { front: 'Czym jest kaskada troficzna?', back: 'Efektem domina w ekosystemie, w którym zmiana liczebności jednego poziomu (często drapieżnika kluczowego) wywołuje kolejne, naprzemienne zmiany na niższych poziomach troficznych.' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: struktura troficzna i stabilność ekosystemu'
questions:
  - question: 'Dlaczego w naturalnych ekosystemach łańcuchy pokarmowe składają się zazwyczaj z zaledwie 3–5 ogniw, a drapieżniki szczytowe występują w bardzo małej liczbie?'
    options:
      - text: 'Ponieważ na każdym przejściu między poziomami troficznymi ok. 90% energii ulega rozproszeniu (głównie jako ciepło), więc na najwyższych poziomach brakuje energii dla licznych populacji.'
        correct: true
      - text: 'Ponieważ destruenci niszczą wszystkie duże drapieżniki, zanim zdążą się rozmnożyć.'
        feedback: 'Destruenci rozkładają martwą materię organiczną i umożliwiają roślinom ponowne pobieranie soli mineralnych – nie ograniczają długości łańcucha przez polowanie na drapieżniki.'
      - text: 'Ponieważ materia w ekosystemie znika całkowicie po przejściu przez trzy organizmy.'
        feedback: 'Materia nie znika – krąży w zamkniętym obiegu. Ograniczającym czynnikiem jest jednokierunkowa utrata energii użytecznej na każdym poziomie.'
  - question: 'Co by się stało z lasem, gdyby nagle zniknęli z niego wszyscy destruenci (bakterie i grzyby rozkładające martwą materię)?'
    options:
      - text: 'Obieg materii zostałby przerwany: nagromadziłaby się martwa materia organiczna, a roślinom szybko zabrakłoby dostępnych soli mineralnych w glebie.'
        correct: true
      - text: 'Nic by się nie zmieniło, ponieważ rośliny korzystają wyłącznie ze światła słonecznego.'
        feedback: 'Fotosynteza wymaga światła i CO₂, ale do budowy białek, DNA i chlorofilu rośliny potrzebują związków azotu, fosforu i innych soli mineralnych uwalnianych przez destruentów.'
      - text: 'Liczba konsumentów I rzędu wzrosłaby dziesięciokrotnie na stałe.'
        feedback: 'Bez zwrotu pierwiastków mineralnych do gleby zahamowany zostałby wzrost roślin (producentów), co doprowadziłoby do załamania także populacji roślinożerców.'
  - question: 'W pewnym ekosystemie morskim wyłowiono niemal wszystkie duże drapieżne ryby polujące na kraby (które z kolei żywią się małymi ślimakami oczyszczającymi trawę morską z nalotu glonów). Jaki jest najbardziej prawdopodobny skutek tej kaskady troficznej?'
    options:
      - text: 'Wzrośnie liczba krabów, spadnie liczba ślimaków oczyszczających, a glony zarosną i osłabią łąki trawy morskiej.'
        correct: true
      - text: 'Spadnie liczba krabów, a łąki trawy morskiej staną się bujniejsze niż kiedykolwiek.'
        feedback: 'Prześledź efekt domina krok po kroku: mniej drapieżników krabów → WIĘCEJ krabów → MNIEJ ślimaków → więcej nalotu glonów duszącego trawę morską.'
      - text: 'Zniknięcie jednego poziomu nie wpłynie na pozostałe organizmy, ponieważ glony i trawa morska nie są zjadane przez duże ryby.'
        feedback: 'Na tym właśnie polega kaskada troficzna – wpływ drapieżnika szczytowego sięga pośrednio aż do producentów na samym dole piramidy!'
  - question: 'Który z poniższych ekosystemów będzie NAJMNIEJ odporny na nagły pojaw wyspecjalizowanego szkodnika owadziego?'
    options:
      - text: 'Jednowiekowa, jednorodna uprawa sosny (monokultura) o bardzo ubogiej sieci pokarmowej.'
        correct: true
      - text: 'Naturalny, wielogatunkowy las liściasty z bogatym podszytem, licznymi gatunkami ptaków i owadów drapieżnych.'
        feedback: 'W bogatym, zróżnicowanym lesie wiele gatunków ptaków, pająków i drapieżnych chrząszczy szybko ogranicza rozrost populacji pojedynczego gatunku owada.'
      - text: 'Naturalna łąka porośnięta kilkudziesięcioma gatunkami traw i ziół.'
        feedback: 'Wysoka różnorodność roślin i powiązanych z nimi zwierząt tworzy rozbudowaną sieć pokarmową, która utrudnia masowy atak jednego szkodnika.'
  - question: 'Które zdanie najtrafniej opisuje, czym wyróżnia się gatunek kluczowy w ekosystemie?'
    options:
      - text: 'Mimo stosunkowo niewielkiej liczebności lub biomasy odgrywa decydującą rolę w utrzymaniu struktury i bioróżnorodności całego ekosystemu.'
        correct: true
      - text: 'Jest to zawsze najliczniejszy gatunek rośliny występujący na danym obszarze.'
        feedback: 'Najliczniejszy gatunek to gatunek dominujący (edifikator), np. sosna w borze. Gatunek kluczowy (jak wydra morska, wilk czy bóbr) bywa nieliczny, ale jego wpływ jest nieproporcjonalnie ogromny.'
      - text: 'Jest to każdy gatunek obcy, który niedawno pojawił się w ekosystemie.'
        feedback: 'Nowy gatunek obcy, który wypiera rodzimą przyrodę, to gatunek inwazyjny – najczęściej niszczy stabilność ekosystemu, zamiast ją podtrzymywać.'
```

## Podsumowanie

- **Strukturę troficzną ekosystemu** tworzą **producenci** (samożywni), **konsumenci kolejnych rzędów** (roślinożercy i drapieżniki) oraz **destruenci** (bakterie i grzyby rozkładające martwą materię).
- **Przepływ energii** jest jednokierunkowy – zgodnie z **regułą 10%** na kolejny poziom przechodzi średnio zaledwie dziesiąta część energii (reszta ucieka jako ciepło), dlatego łańcuchy pokarmowe są krótkie, a drapieżniki szczytowe nieliczne.
- **Obieg materii** jest zamknięty: pierwiastki wracają do gleby, wody i powietrza dzięki pracy **destruentów**.
- Im bardziej rozbudowana **sieć pokarmowa** i wyższa bioróżnorodność, tym większa **stabilność ekosystemu** i odporność na zaburzenia.
- **Gatunki kluczowe** (np. wilki, wydry morskie, bobry, kluczowe zapylacze) wywierają nieproporcjonalnie duży wpływ na cały ekosystem – ich usunięcie lub powrót uruchamia **kaskadę troficzną**.
