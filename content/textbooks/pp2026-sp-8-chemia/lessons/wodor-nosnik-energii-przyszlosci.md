---
title: "Wodór jako nośnik energii: szanse i wyzwania"
requirements: ["6.13"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz różnicę między źródłem energii a nośnikiem energii na przykładzie wodoru,'
  - 'porównasz główne metody otrzymywania wodoru (m.in. wodór zielony i wodór szary) pod względem wpływu na klimat,'
  - 'wyjaśnisz, dlaczego magazynowanie i transport wodoru stanowią duże wyzwanie fizyczne i chemiczne,'
  - 'przedstawisz rzetelny bilans zalet, wad i najbardziej sensownych zastosowań wodoru w transformacji energetycznej.'
keywords: [wodór, nośnik energii, zielony wodór, szary wodór, elektroliza, ogniwo paliwowe, magazynowanie wodoru, kruchość wodorowa, moduł klimatyczny]
---

## Z rury wydechowej leci czysta woda – czy to już koniec problemu z klimatem?

Wyobraź sobie miejski autobus, na którego boku widnieje wielki napis: *„Napęd wodorowy – z rury wydechowej wydobywa się tylko para wodna”*. Brzmi niemal jak cud: tankujesz gaz, jedziesz bez spalin, bez smogu i bez emisji dwutlenku węgla!

A jednak każdy uważny chemik zadaje natychmiast jedno fundamentalne pytanie: **skąd właściwie wziąć ten wodór?** W przeciwieństwie do węgla, ropy naftowej czy gazu ziemnego, na Ziemi nie ma wielkich podziemnych kopalń gotowego, czystego wodoru ($\text{H}_2$). Prawie cały wodór na naszej planecie jest już silnie związany chemicznie – w wodzie ($\text{H}_2\text{O}$) albo w węglowodorach (np. w metanie $\text{CH}_4$). Żeby go uwolnić, trzeba najpierw **włożyć sporo energii**.

## Źródło energii czy nośnik energii?

To najważniejsze rozróżnienie całej lekcji. Pomyśl o akumulatorze w telefonie albo o naciągniętej sprężynie w zegarku. Czy akumulator sam z siebie „produkuje” energię? Nie – najpierw trzeba go naładować prądem z gniazdka. Akumulator tylko **przenosi i przechowuje** energię z jednego miejsca i czasu w drugie.

Dokładnie tak samo działa wodór!

```scene
model: chemia/elektroliza-i-wodor
title: Wodór – energię trzeba najpierw włożyć
caption: 'Łańcuch wodoru od źródła energii do koła auta. Jasny pas to energia, pomarańczowe odnogi – ciepło, które ucieka po drodze. Lekcja podaje liczby tylko na początku i na końcu łańcucha; podział strat między etapy jest orientacyjny.'
height: 480
params: { widok: cykl, droga: wodor, wodor: zielony, straty: true }
controls:
  - id: wodor
    label: Skąd wodór
    type: choice
    value: zielony
    options: [{ value: zielony, label: 'z OZE (zielony)' }, { value: szary, label: 'z gazu ziemnego (szary)' }]
steps:
  - title: Na początku jest prąd z OZE
    text: 'Pierwotnym źródłem energii jest tu wiatr i słońce. Kliknij **Puść energię** i patrz, jak energia płynie w dół łańcucha.'
    state: { wodor: zielony, straty: true, etap: start }
  - title: Elektrolizer robi wodór
    text: 'Prąd rozkłada wodę na wodór i tlen. Energia elektryczna zostaje zapisana jako **energia chemiczna** wodoru – wodór jest jej **nośnikiem**.'
    focus: wytwarzanie
    state: { wodor: zielony, straty: true }
  - title: Przechowanie i przewóz
    text: 'Wodór można przechować i przewieźć – w autach spręża się go do 700 barów. Dzięki temu energię z wietrznego dnia można zużyć w innym miejscu i czasie.'
    focus: magazyn
    state: { wodor: zielony, straty: true }
  - title: Ogniwo paliwowe oddaje prąd
    text: 'W ogniwie paliwowym wodór reaguje z tlenem z powietrza **bez płomienia**. Energia chemiczna zamienia się bezpośrednio w prąd, a jedynym produktem jest woda.'
    focus: ogniwo-paliwowe
    state: { wodor: zielony, straty: true }
  - title: Zielony wodór – bez CO₂
    text: 'Przy produkcji z prądu z OZE nie powstaje $\text{CO}_2$, a z rury auta leci tylko woda.'
    state: { wodor: zielony, straty: false }
  - title: Szary wodór – CO₂ w fabryce
    text: 'Ten sam autobus, ale wodór zrobiony z gazu ziemnego. Na ulicy nadal tylko woda – za to w fabryce wodoru powstaje bardzo dużo $\text{CO}_2$.'
    focus: co2
    state: { wodor: szary }
  - title: Twoja kolej
    text: 'Przełączaj pochodzenie wodoru. Które ogniwa łańcucha się zmieniają, a które zostają takie same? Gdzie w każdym przypadku powstaje $\text{CO}_2$?'
    state: { wodor: zielony, straty: false }
parts:
  - id: zrodlo
    name: Pierwotne źródło energii
    text: 'Skąd bierze się energia na początku łańcucha: prąd z wiatru i słońca albo gaz ziemny (paliwo kopalne).'
  - id: wytwarzanie
    name: Wytwarzanie wodoru
    text: 'Elektrolizer rozkłada wodę prądem: $\text{2 H}_2\text{O} \to \text{2 H}_2 + \text{O}_2$. Wodór szary powstaje inaczej – z metanu i gorącej pary wodnej, z dużą emisją $\text{CO}_2$.'
  - id: magazyn
    name: Magazyn i transport
    text: 'Wodór jest bardzo lekki, więc do auta spręża się go do 700 barów w grubych zbiornikach. Sprężanie i przewóz też kosztują energię.'
  - id: ogniwo-paliwowe
    name: Ogniwo paliwowe
    text: 'Wodór reaguje tu z tlenem z powietrza bez płomienia: energia chemiczna zamienia się bezpośrednio w prąd, a jedynym produktem jest woda.'
  - id: odbiornik
    name: Silnik i koła
    text: 'Silnik elektryczny zamienia prąd w ruch auta. Z rury wydechowej leci tylko para wodna.'
  - id: energia
    name: Pas energii
    text: 'Szerokość pasa pokazuje, ile energii zostało na danym etapie – na początku $100\ \text{kWh}$.'
  - id: straty
    name: Ciepło – straty
    text: 'Na każdym etapie część energii zamienia się w ciepło, którego nie da się już wykorzystać.'
  - id: co2
    name: Emisja CO₂
    text: 'Wodór zielony powstaje bez emisji $\text{CO}_2$; przy produkcji szarego powstaje ok. 9–10 kg $\text{CO}_2$ na każdy 1 kg wodoru.'
```

```callout
kind: definicja
title: Nośnik energii a źródło energii
text: '**Pierwotne źródło energii** występuje gotowe w przyrodzie (np. promieniowanie słoneczne, wiatr, płynąca woda, węgiel, uran). **Nośnik energii** to substancja lub postać energii, którą najpierw musimy wytworzyć, wkładając energię z innego źródła, aby móc ją przechować, przetransportować i użyć później. **Wodór ($\text{H}_2$) jest nośnikiem energii**, a nie gotowym źródłem energii z kopalni.'
```

Z tego płynie niezwykle ważny wniosek klimatyczny: **wodór jest tylko tak czysty dla klimatu, jak czysta była energia zużyta do jego wyprodukowania**. Jeśli użyjemy brudnego procesu z dużą emisją $\text{CO}_2$, to autobus wodorowy na ulicy rzeczywiście nie będzie dymił – ale gigantyczna chmura $\text{CO}_2$ trafi do atmosfery już w fabryce wodoru!

## „Kolory” wodoru – jak go otrzymujemy?

W rzeczywistości gazowy wodór jest zawsze **bezbarwny**. W energetyce używa się jednak umownych „kolorów”, aby błyskawicznie wskazać, **z czego i jakim kosztem dla klimatu** został wytworzony.

| Umowny „kolor” | Jak powstaje? | Emisja CO₂ przy produkcji | Znaczenie dziś i w przyszłości |
| --- | --- | --- | --- |
| **Wodór szary** | Z gazu ziemnego (metanu $\text{CH}_4$) w reakcji z gorącą parą wodną (tzw. reforming parowy). | **Bardzo duża** (ok. 9–10 kg $\text{CO}_2$ na każdy 1 kg wodoru!) | Dziś stanowi **ponad 90%** światowej produkcji – jest najtańszy, ale szkodzi klimatowi. |
| **Wodór niebieski** | Także z gazu ziemnego, lecz większość powstałego $\text{CO}_2$ wychwytuje się i zatłacza pod ziemię. | Mniejsza niż przy szarym, ale nie zerowa (część gazów ucieka). | Rozwiązanie przejściowe – droższe od szarego i zależne od paliw kopalnych. |
| **Wodór zielony** | Z **elektrolizy wody** zasilanej prądem z **odnawialnych źródeł energii (OZE)** – wiatru i słońca. | **Brak emisji $\text{CO}_2$** przy samej produkcji! | Kluczowy cel dla klimatu – dziś drogi, ale koszty elektrolizerów i OZE stopniowo maleją. |
| **Wodór różowy / fioletowy** | Z elektrolizy wody zasilanej prądem z **elektrowni jądrowej**. | **Brak emisji $\text{CO}_2$** przy samej produkcji! | Stabilna produkcja wodoru niezależnie od pogody (tam, gdzie działają reaktory jądrowe). |

```callout
kind: uwaga
title: Nie daj się zmylić „kolorom”!
text: 'Zielony wodór nie jest zielony, a szary nie jest szary – każdy czysty wodór ($\text{H}_2$) jest tak samo bezbarwnym gazem. „Kolor” to wyłącznie etykieta pochodzenia, która mówi, czy podczas produkcji wyemitowano dwutlenek węgla.'
```

## Jak wydobyć energię z wodoru? Spalanie i ogniwo paliwowe

Gdy mamy już zgromadzony wodór, możemy odzyskać zawartą w nim energię chemiczną na dwa główne sposoby:
1. **Spalanie wodoru** (np. w specjalnych turbinach gazowych lub piecach przemysłowych): $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ – powstaje bardzo wysoka temperatura i czysta para wodna.
2. **Ogniwo paliwowe** (stosowane np. w autobusach, pociągach i ciężarówkach wodorowych): zachodzi w nim ta sama sumaryczna reakcja wodoru z tlenem, ale **bez płomienia** – jak w „odwróconym elektrolizerze”! **Energia chemiczna zamienia się bezpośrednio w energię elektryczną**, która napędza cichy silnik elektryczny, a z rury wylatuje czysta woda.

## Dlaczego magazynowanie i transport wodoru są takie trudne?

Na papierze 1 kilogram wodoru wygląda imponująco: zawiera około **$120\ \text{MJ}$ energii**, czyli niemal **trzy razy więcej niż 1 kilogram benzyny** (ok. $44\ \text{MJ}$)! Skoro wodór ma tyle energii w jednym kilogramie, dlaczego zbiorniki wodorowe nie są malutkie i tanie?

Tu do gry wchodzi gęstość, którą znasz z poprzedniej lekcji. Wodór jest tak nieprawdopodobnie lekki, że **1 kilogram wodoru** pod zwykłym ciśnieniem i w temperaturze pokojowej zajmuje aż **około $11\,000\ \text{dm}^3$ (ponad $11\ \text{m}^3$)** – tyle, ile spory pokój! Żeby zmieścić kilka kilogramów wodoru w pojeździe albo przesłać go na duże odległości, inżynierowie muszą pokonać trzy potężne przeszkody:

1. **Ogromne ciśnienie albo ekstremalny mróz:**
   - **Sprężanie:** w samochodach i autobusach wodór spręża się do ciśnienia **350–700 barów** (700 barów to siedemset razy więcej niż ciśnienie atmosferyczne i ponad trzysta razy więcej niż w oponie rowerowej!). Wymaga to grubych, bardzo drogich zbiorników z włókna węglowego, a samo sprężanie pochłania sporo dodatkowej energii.
   - **Skraplanie:** aby zamienić wodór w ciecz, trzeba go schłodzić aż do **$-253^\circ\text{C}$** (zaledwie 20 stopni powyżej zera absolutnego!). Skroplenie zjada aż ok. 30% energii samego wodoru, a mimo najlepszych termosów kriogenicznych część gazu i tak powoli odparowuje.
   - **Związanie chemiczne:** naukowcy rozwijają też bezpieczniejsze magazynowanie wodoru w postaci związków chemicznych (np. wodorków metali lub ciekłego amoniaku $\text{NH}_3$), z których wodór odzyskuje się u odbiorcy.
2. **Uciekające miniaturowe cząsteczki i kruchość stali:** cząsteczka $\text{H}_2$ jest **najmniejszą cząsteczką ze wszystkich gazów**. Łatwo przenika przez mikroskopijne nieszczelności w zaworach i uszczelkach, które bez trudu zatrzymałyby gaz ziemny. Co więcej, atomy wodoru potrafią wnikać w głąb zwykłej stali i osłabiać ją – to zjawisko nazywamy **kruchością wodorową**. Dlatego rurociągów do gazu ziemnego nie da się po prostu bez przeróbek napełnić czystym wodorem.
3. **Bezpieczeństwo pożarowe:** wodór zapala się bardzo łatwo w szerokim zakresie stężeń w powietrzu, a jego płomień w świetle dziennym jest niemal niewidoczny. Z drugiej strony ma jedną cechę sprzyjającą bezpieczeństwu na otwartym powietrzu: w razie wycieku błyskawicznie ucieka pionowo w górę i rozprasza się, zamiast zalegać przy ziemi jak cięższy od powietrza propan-butan.

```scene
model: chemia/elektroliza-i-wodor
title: Ze 100 kWh – ile dojedzie do kół?
caption: 'Jasny pas to energia, pomarańczowe odnogi – ciepło, które ucieka na kolejnych etapach. Liczby na początku i na końcu pochodzą z lekcji; podział strat między etapy jest orientacyjny.'
height: 480
params: { widok: cykl, wodor: zielony, straty: true }
controls:
  - id: droga
    label: Droga energii
    type: choice
    value: wodor
    options: [{ value: wodor, label: przez wodór }, { value: bateria, label: prosto do baterii }]
  - { id: porownaj, label: Porównaj obie drogi, type: toggle, value: false }
steps:
  - title: 100 kWh z wiatru
    text: 'Zaczynamy od $100\ \text{kWh}$ prądu z turbiny wiatrowej. Kliknij **Puść energię**.'
    state: { droga: wodor, porownaj: false, etap: start }
  - title: Ciepło ucieka na każdym etapie
    text: 'Elektrolizer, sprężanie do 700 barów i przewóz, ogniwo paliwowe, silnik – przy każdej przemianie część energii zamienia się w ciepło. To pomarańczowe odnogi.'
    focus: straty
    state: { droga: wodor, porownaj: false }
  - title: Do kół – mniej niż jedna trzecia
    text: 'Z $100\ \text{kWh}$ do kół auta na wodór dociera zwykle tylko $30$–$35\ \text{kWh}$.'
    focus: energia
    state: { droga: wodor, porownaj: false }
  - title: Prosto do baterii
    text: 'Ten sam prąd ładuje akumulator auta elektrycznego. Etapów jest mniej, więc i strat mniej: do kół dociera ok. $70$–$75\ \text{kWh}$. Kliknij **Puść energię**.'
    state: { droga: bateria, porownaj: false, etap: start }
  - title: Obie drogi obok siebie
    text: 'Słupki u dołu porównują obie drogi. Dlatego w zwykłych autach osobowych wygrywają dziś baterie, a zielony wodór warto oszczędzać tam, gdzie baterie nie dają rady.'
    focus: porownanie
    state: { droga: wodor, porownaj: true }
  - title: Twoja kolej
    text: 'Przełączaj drogę energii. O ile kilowatogodzin więcej dociera do kół przy ładowaniu baterii niż przy drodze przez wodór?'
    state: { droga: bateria, porownaj: true }
parts:
  - id: zrodlo
    name: Prąd z OZE
    text: 'Na początku obu dróg jest tyle samo energii: $100\ \text{kWh}$ prądu z wiatru i słońca.'
  - id: wytwarzanie
    name: Elektrolizer
    text: 'Rozkłada wodę na wodór i tlen. Już tu część energii zamienia się w ciepło.'
  - id: magazyn
    name: Sprężanie i transport
    text: 'Sprężenie wodoru do 700 barów i przewiezienie go na stację też zużywa energię.'
  - id: ogniwo-paliwowe
    name: Ogniwo paliwowe
    text: 'Zamienia energię chemiczną wodoru z powrotem w prąd – i przy tym też się grzeje.'
  - id: siec
    name: Sieć i ładowarka
    text: 'Droga bez wodoru: prąd płynie przewodami do ładowarki, a ta ładuje akumulator.'
  - id: akumulator
    name: Akumulator
    text: 'Przechowuje energię w aucie elektrycznym. Ładowanie i rozładowanie to niewielkie straty.'
  - id: odbiornik
    name: Silnik i koła
    text: 'Tu kończy się droga energii. W obu autach napęd jest elektryczny.'
  - id: straty
    name: Ciepło – straty
    text: 'Pomarańczowe odnogi: energia, która zamieniła się w ciepło i rozproszyła w otoczeniu.'
  - id: energia
    name: Pas energii
    text: 'Szerokość pasa to energia, która została na danym etapie. Na końcu: $30$–$35\ \text{kWh}$ (wodór) albo $70$–$75\ \text{kWh}$ (bateria).'
  - id: porownanie
    name: Porównanie dróg
    text: 'Ile z $100\ \text{kWh}$ dociera do kół: przez wodór $30$–$35\ \text{kWh}$, prosto do baterii $70$–$75\ \text{kWh}$.'
```

```callout
kind: ciekawostka
title: Auto na baterie czy auto na wodór – gdzie ucieka energia?
text: 'Wyobraź sobie $100\ \text{kWh}$ prądu z turbiny wiatrowej. Jeśli wpuścisz ten prąd prosto do akumulatora auta elektrycznego, po stratach w sieci, ładowarce i silniku do kół dotrze około **70–75 kWh**. A jeśli z tych samych $100\ \text{kWh}$ najpierw zrobisz wodór w elektrolizerze, potem go sprężysz do 700 barów, przewieziesz na stację i zamienisz z powrotem w prąd w ogniwie paliwowym, do kół dotrze zwykle tylko **30–35 kWh**! Dlatego w zwykłych autach osobowych wygrywają dziś baterie, a zielony wodór oszczędzamy tam, gdzie baterie nie dają rady.'
```

## Uczciwy bilans: zalety oraz wady i wyzwania wodoru

| Zalety zielonego wodoru | Wady i wyzwania gospodarki wodorowej |
| --- | --- |
| **Czyste wykorzystanie:** w ogniwie paliwowym i przy spalaniu w tlenie powstaje wyłącznie woda ($\text{H}_2\text{O}$) – zero $\text{CO}_2$, $\text{SO}_2$ i pyłów. | **Duże straty energetyczne:** w całym łańcuchu (prąd $\to$ elektroliza $\to$ sprężanie $\to$ ogniwo paliwowe) tracimy ponad połowę pierwotnej energii elektrycznej. |
| **Bardzo wysoka energia z 1 kg paliwa:** ok. $120\ \text{MJ/kg}$ (niemal 3 razy więcej niż benzyna z tej samej masy). | **Trudne i drogie magazynowanie oraz transport:** potrzebne ciśnienie ok. 700 barów lub skraplanie w $-253^\circ\text{C}$; ryzyko wycieków i **kruchość wodorowa** stali. |
| **Magazynowanie sezonowe OZE:** pozwala zamienić letnie lub wietrzne nadwyżki prądu w zapas paliwa na zimę. | **Wysoki koszt i mała skala dziś:** zielony wodór jest wciąż znacznie droższy od szarego, a ponad 90% obecnej produkcji pochodzi z emisyjnego gazu ziemnego. |
| **Niezastąpiony w ciężkim przemyśle i długim transporcie:** huty stali (zastąpienie koksu węglowego), produkcja nawozów, statki oceaniczne, ciężkie pociągi i lotnictwo – tam, gdzie akumulatory byłyby zbyt ciężkie. | **Brak gotowej infrastruktury:** budowa sieci elektrolizerów, specjalnych rurociągów i stacji tankowania wymaga ogromnych inwestycji i wysokich standardów bezpieczeństwa. |

```callout
kind: wskazowka
title: 'Mądre myślenie o klimacie: właściwe narzędzie do właściwego zadania!'
text: 'W transformacji energetycznej nie istnieje jedno „magiczne” paliwo do wszystkiego. Tam, gdzie można użyć prądu bezpośrednio (pociągi na liniach zelektryfikowanych, pompy ciepła, samochody miejskie na baterie), prąd z sieci jest najbardziej efektywny. **Zielony wodór** jest bezcenny tam, gdzie prądu nie da się użyć wprost: w **hutach stali**, **przemyśle chemicznym**, **żegludze oceanicznej**, **ciężkim transporcie dalekodystansowym** oraz jako **sezonowy magazyn nadwyżek z OZE**.'
```

## Uporządkuj i przeanalizuj

```order
task: Ułóż etapy drogi energii w gospodarce opartej na zielonym wodorze – od wiatru aż po czystą parę wodną.
items:
  - Energia mechaniczna wiatru obraca łopaty turbiny wiatrowej i wytwarza prąd elektryczny
  - Elektrolizer rozkłada wodę pod wpływem prądu z OZE na zielony wodór i tlen
  - Wodór zostaje sprężony (np. do 700 barów) i przetransportowany do odbiorcy
  - W ogniwie paliwowym wodór reaguje z tlenem, wytwarzając prąd napędzający silnik i czystą parę wodną
```

```match
title: Połącz pojęcie związane z wodorem z właściwym opisem
pairs:
  - { left: 'wodór zielony', right: 'powstaje przez elektrolizę wody zasilaną prądem z OZE – bez emisji CO₂' }
  - { left: 'wodór szary', right: 'powstaje z gazu ziemnego z dużą emisją CO₂ – dominuje w dzisiejszym przemyśle' }
  - { left: 'ogniwo paliwowe', right: 'zamienia energię chemiczną wodoru bezpośrednio w prąd i czystą wodę' }
  - { left: 'kruchość wodorowa', right: 'osłabianie i pękanie zwykłej stali pod wpływem wnikających atomów wodoru' }
  - { left: '−253 °C', right: 'bardzo niska temperatura potrzebna do skroplenia gazowego wodoru' }
  - { left: 'nośnik energii', right: 'substancja przechowująca energię włożoną wcześniej z innego źródła' }
```

```reveal
title: Zadanie 1 – pułapka „ekologicznego” autobusu
prompt: 'Miasto kupiło flotę autobusów wodorowych, ale tankuje je najtańszym na rynku **wodorem szarym**. Czy te autobusy poprawiają jakość powietrza na ulicach miasta? A czy rzeczywiście chronią klimat całej planety przed emisją $\text{CO}_2$? Uzasadnij obie odpowiedzi.'
hint: 'Oddziel miejsce, w którym autobus jedzie, od miejsca, w którym wyprodukowano paliwo.'
answer: 'Na samych ulicach miasta jakość powietrza **rzeczywiście się poprawia**, bo z rury wydechowej autobusu wydobywa się tylko para wodna (brak pyłów, $\text{SO}_2$ i lokalnego smogu). Jednak **dla klimatu całej planety zysk jest minimalny lub żaden**, ponieważ produkcja wodoru szarego z gazu ziemnego uwalnia ogromne ilości $\text{CO}_2$ już w zakładzie chemicznym. Prawdziwą korzyść klimatyczną daje dopiero przejście na **wodór zielony** (z OZE) lub bezemisyjny wodór z energetyki jądrowej.'
```

```reveal
title: Zadanie 2 – gdzie lepiej wykorzystać $1\ \text{MWh}$ prądu z wiatru?
prompt: 'Masz do dyspozycji $1\ \text{MWh}$ energii elektrycznej z morskiej farmy wiatrowej. Masz dwa pomysły: A) naładować bezpośrednio samochody osobowe z bateriami, B) wyprodukować zielony wodór do zasilenia pieca w hucie stali, w którym dotychczas spalano węgiel. Wyjaśnij, dlaczego w samochodach osobowych lepiej sprawdza się bezpośrednie ładowanie, a zielony wodór warto kierować przede wszystkim do hut i ciężkiego przemysłu.'
hint: 'Porównaj straty energetyczne po drodze oraz sprawdź, czy hutę stali da się łatwo zasilić zwykłą baterią.'
answer: 'W samochodach osobowych ładowanie baterii bezpośrednio prądem z sieci ma **znacznie mniejsze straty energii** (do kół trafia ok. 70–75% prądu, a przy pośrednictwie wodoru tylko ok. 30–35%). Natomiast w **hucie stali** wodór zastępuje węgiel zarówno jako źródło wysokiej temperatury, jak i reagent chemiczny (usuwający tlen z rudy żelaza) – tam zwykłe baterie nie wystarczą, więc skierowanie cennego zielonego wodoru do przemysłu daje największą realną redukcję emisji $\text{CO}_2$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę: wodór jako nośnik energii'
questions:
  - question: Dlaczego wodór nazywamy NOŚNIKIEM energii, a nie pierwotnym źródłem energii?
    options:
      - text: Ponieważ na Ziemi nie ma wielkich złóż wolnego wodoru – trzeba najpierw włożyć energię z innego źródła, aby go wyprodukować (np. rozłożyć wodę).
        correct: true
      - text: Ponieważ wodór nie potrafi wydzielać żadnej energii podczas spalania.
        feedback: Przeciwnie – 1 kg wodoru uwalnia niemal 3 razy więcej energii niż 1 kg benzyny! Chodzi o to, że najpierw trzeba włożyć energię, żeby czysty $\text{H}_2$ otrzymać.
      - text: Ponieważ wodór można transportować wyłącznie w stanie stałym.
        feedback: Wodór transportuje się zazwyczaj jako sprężony gaz albo skroploną ciecz, a nośnikiem nazywamy go dlatego, że magazynuje energię z innego źródła.
      - text: Ponieważ wodór występuje wyłącznie w atmosferze Marsa.
        feedback: Na Ziemi wodoru jest mnóstwo – np. w oceanach ($\text{H}_2\text{O}$) – tyle że jest związany chemicznie i wymaga nakładu energii do uwolnienia.
  - question: Jak powstaje tak zwany „wodór zielony”?
    options:
      - text: Przez elektrolizę wody zasilaną energią elektryczną ze źródeł odnawialnych (np. wiatru i słońca).
        correct: true
      - text: Przez wydobycie gotowego gazu z kopalni węgla brunatnego.
        feedback: Z paliw kopalnych nie powstaje wodór zielony – jego produkcja z gazu ziemnego daje wodór szary.
      - text: Przez spalanie gazu ziemnego z jednoczesnym uwolnieniem $\text{CO}_2$ do atmosfery.
        feedback: To opis produkcji wodoru szarego, który ma bardzo wysoki ślad węglowy!
      - text: Przez dodanie zielonego barwnika do zwykłego gazu ziemnego.
        feedback: „Kolory” wodoru są wyłącznie umowne – gaz zawsze jest bezbarwny, a nazwa „zielony” oznacza brak emisji $\text{CO}_2$ dzięki OZE.
  - question: Które z poniższych zjawisk utrudniają magazynowanie i transport wodoru?
    multiple: true
    options:
      - text: Bardzo mała gęstość wodoru – wymaga sprężania do ok. 700 barów albo skraplania w $-253^\circ\text{C}$.
        correct: true
      - text: Bardzo małe cząsteczki $\text{H}_2$ łatwo uciekają przez mikroszczeliny i mogą powodować kruchość zwykłej stali.
        correct: true
      - text: Wodór ma tak wysoką gęstość, że zbiorniki są zbyt ciężkie z powodu samej masy gazu.
        feedback: Jest dokładnie odwrotnie – wodór to najlżejszy pierwiastek! Problemem jest jego ogromna objętość, która wymusza ciężkie, grubościenne zbiorniki wysokociśnieniowe.
      - text: Wodór rozpuszcza się natychmiast w szkle i plastiku w temperaturze pokojowej.
        feedback: Wodór nie rozpuszcza szkła – problemem są jego mikroskopijne rozmiary cząsteczki, skrajne ciśnienia lub temperatury oraz kruchość wodorowa metali.
    explanation: Mała gęstość (ogromna objętość), konieczność stosowania ekstremalnych ciśnień lub temperatur oraz kruchość wodorowa stali to główne wyzwania inżynieryjne gospodarki wodorowej.
  - question: Jaką główną wadę ma łańcuch „prąd z wiatru → elektroliza → magazynowanie wodoru → ogniwo paliwowe w aucie osobowym” w porównaniu z bezpośrednim ładowaniem baterii?
    options:
      - text: Duże straty energetyczne na każdym etapie – do kół trafia znacznie mniejsza część początkowej energii prądu niż w aucie bateryjnym.
        correct: true
      - text: Ogniwo paliwowe emituje duże ilości tlenku siarki(IV) i sadzy.
        feedback: W ogniwie paliwowym powstaje wyłącznie czysta woda – problemem nie są spaliny na ulicy, tylko straty energii i koszt całego łańcucha!
      - text: Wodór ma mniejszą energię w 1 kg niż węgiel kamienny.
        feedback: Wodór ma bardzo dużą energię na jednostkę masy (ok. $120\ \text{MJ/kg}$ – ponad 4 razy więcej niż węgiel).
      - text: Ogniwa paliwowe działają tylko w temperaturze powyżej $1000^\circ\text{C}$.
        feedback: Ogniwa paliwowe w pojazdach pracują w niskich temperaturach (poniżej $100^\circ\text{C}$).
  - question: W którym z wymienionych zastosowań zielony wodór ma największy sens dla ochrony klimatu?
    options:
      - text: W hutnictwie stali, żegludze oceanicznej i sezonowym magazynowaniu nadwyżek energii z farm wiatrowych i słonecznych.
        correct: true
      - text: W ogrzewaniu czajników w domach, które są już podłączone do sieci elektrycznej.
        feedback: Gdy mamy już prąd w gniazdku, zamiana go w wodór i z powrotem w ciepło oznaczałaby niepotrzebne straty energii!
      - text: W zastąpieniu helu w balonikach na festynach.
        feedback: Wodór jest wybuchowo palny, więc nie wolno go stosować w balonikach!
      - text: W zasilaniu małych latarek zamiast zwykłych akumulatorków.
        feedback: W drobnej elektronice bezkonkurencyjne są proste, sprawne akumulatory.
```

## Podsumowanie

- **Wodór ($\text{H}_2$) jest nośnikiem energii**, a nie gotowym źródłem z kopalni – jego wpływ na klimat zależy od tego, w jaki sposób został wytworzony.
- **Wodór zielony** (z elektrolizy wody zasilanej OZE) nie powoduje emisji $\text{CO}_2$, natomiast dominujący dziś **wodór szary** (z gazu ziemnego) wiąże się z bardzo dużą emisją dwutlenku węgla.
- Magazynowanie i przesył wodoru są trudne ze względu na jego bardzo małą gęstość (konieczność sprężania do ok. **700 barów** albo skraplania w **$-253^\circ\text{C}$**), przenikanie miniaturowych cząsteczek przez uszczelnienia oraz **kruchość wodorową** stali.
- Choć łańcuch wodorowy wiąże się ze **stratami energetycznymi** i wysokimi kosztami, zielony wodór ma kluczową rolę tam, gdzie zwykłe baterie nie wystarczą: w **hutnictwie, przemyśle chemicznym, transporcie morskim i ciężkim oraz w długoterminowym magazynowaniu nadwyżek z OZE**.
