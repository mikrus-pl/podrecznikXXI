---
title: "Laboratorium: otrzymywanie i właściwości wodoru"
requirements: ["6.12"]
minutes: 45
status: szkic
goals:
  - 'otrzymasz (lub opiszesz otrzymywanie) wodoru w laboratorium oraz wyjaśnisz, jak prawidłowo go zebrać,'
  - 'wymienisz i zbadasz właściwości fizyczne wodoru (stan skupienia, barwę, rozpuszczalność w wodzie, gęstość względem powietrza),'
  - 'wymienisz i zbadasz właściwości chemiczne wodoru (zapach, palność oraz charakterystyczny wynik próby z płonącym łuczywkiem),'
  - 'zapiszesz i zbilansujesz cząsteczkowe równania rozkładu wody pod wpływem prądu elektrycznego oraz spalania wodoru.'
keywords: [wodór, elektroliza wody, spalanie wodoru, mieszanina piorunująca, gęstość, właściwości fizyczne, właściwości chemiczne, próba łuczywka]
---

## Dlaczego baloników dla dzieci nie napełnia się wodorem?

Na każdym festynie sprzedawcy trzymają pęki kolorowych balonów, które same rwą się w niebo. Wypełnia się je **helem** – gazem lżejszym od powietrza. Ale w układzie okresowym istnieje gaz jeszcze lżejszy od helu, w dodatku znacznie tańszy i najbardziej rozpowszechniony we Wszechświecie (buduje Słońce i gwiazdy!). To **wodór** ($\text{H}_2$).

Skoro wodór unosi balony jeszcze lepiej niż hel, dlaczego absolutnie nikt nie napełnia nim baloników dla dzieci? Wystarczy jedna mała iskra, żeby przekonać się o jego niezwykłej właściwości chemicznej. W tej lekcji otrzymamy bezpieczną, niewielką próbkę wodoru w laboratorium i sprawdzimy wszystkie jego właściwości krok po kroku.

## Jak otrzymać wodór w pracowni chemicznej?

Wodór nie występuje na Ziemi w czystej postaci w dużych ilościach – jest związany w wodzie ($\text{H}_2\text{O}$), kwasach i związkach organicznych. Aby go uwolnić w pracowni, najczęściej stosujemy jedną z dwóch metod:

1. **Elektroliza wody** – w specjalnym naczyniu (np. aparacie Hofmanna lub prostym zestawie z elektrodami) przepuszczamy prąd stały przez wodę z niewielkim dodatkiem elektrolitu. Woda rozkłada się na gazowy wodór i gazowy tlen:

$$
\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2
$$

```scene
model: chemia/elektroliza-i-wodor
title: Aparat Hofmanna – dwa razy więcej wodoru
caption: 'Woda z odrobiną elektrolitu, prąd stały z zasilacza – pokaz w pracowni pod opieką nauczyciela. Kulki w rurkach to umowny model: na każde 2,5 cm³ gazu przypada w modelu jedna cząsteczka (w tych samych warunkach równe objętości gazów zawierają tyle samo cząsteczek).'
height: 460
params: { widok: elektroliza }
controls:
  - { id: drobiny, label: Pokaż drobiny, type: toggle, value: true }
steps:
  - title: Aparat gotowy
    text: 'Boczne rurki są całkiem wypełnione wodą z odrobiną elektrolitu, krany u góry są zamknięte. Na dole każdej rurki jest elektroda połączona z zasilaczem.'
    state: { etap: start }
  - title: Włącz prąd
    text: 'Kliknij **Włącz prąd** i patrz na pęcherzyki. Ten sam przycisk wyłącza prąd – pomiar możesz zatrzymać w dowolnej chwili.'
    state: { etap: start }
  - title: 'Katoda (−): wodór'
    text: 'Po stronie katody pęcherzyków jest dwa razy więcej. Gaz zbiera się u góry lewej rurki i wypycha wodę w dół – to **wodór**.'
    focus: wodor
    state: { etap: praca }
  - title: 'Anoda (+): tlen'
    text: 'W prawej rurce, nad anodą, zbiera się **tlen**. Gazu przybywa tu wolniej.'
    focus: tlen
    state: { etap: praca }
  - title: 'Objętości 2 : 1'
    text: 'Porównaj odczyty: wodoru jest zawsze dwa razy więcej niż tlenu. Tak mówi równanie – z 2 cząsteczek wody powstają **2 cząsteczki $\text{H}_2$** i **1 cząsteczka $\text{O}_2$**. Policz kulki w obu rurkach.'
    state: { etap: koniec }
  - title: Twoja kolej
    text: 'Włącz prąd i wyłącz go w dowolnej chwili. Odczytaj obie objętości i podziel większą przez mniejszą. Czy wynik zależy od tego, kiedy wyłączysz prąd?'
    state: { etap: start }
parts:
  - id: katoda
    name: 'Katoda (−)'
    text: 'Elektroda połączona z ujemnym biegunem zasilacza. Wydzielają się przy niej pęcherzyki wodoru.'
  - id: anoda
    name: 'Anoda (+)'
    text: 'Elektroda połączona z dodatnim biegunem zasilacza. Wydzielają się przy niej pęcherzyki tlenu.'
  - id: wodor
    name: Wodór w lewej rurce
    text: 'Bezbarwny gaz. Gromadzi się u góry rurki i wypycha wodę w dół; jego objętość odczytujemy na podziałce.'
  - id: tlen
    name: Tlen w prawej rurce
    text: 'Bezbarwny gaz. Jego objętość jest zawsze o połowę mniejsza niż objętość wodoru.'
  - id: stosunek
    name: Stosunek objętości
    text: 'Objętość wodoru do objętości tlenu jak $2 : 1$ – tak jak współczynniki przy $\text{H}_2$ i $\text{O}_2$ w równaniu.'
  - id: zbiornik
    name: Zbiornik środkowy
    text: 'Woda wypychana przez gazy z bocznych rurek podnosi się w środkowej rurce.'
  - id: zasilacz
    name: Zasilacz prądu stałego
    text: 'Dostarcza energii elektrycznej potrzebnej do rozkładu wody.'
  - id: rownanie
    name: Równanie elektrolizy
    text: '$\text{2 H}_2\text{O} \xrightarrow{\text{prąd}} \text{2 H}_2 + \text{O}_2$ – rozkład wody pod wpływem prądu elektrycznego.'
```

Spójrz na współczynniki stechiometryczne w tym równaniu! Z każdych **2 cząsteczek wody** powstają **2 cząsteczki wodoru** i tylko **1 cząsteczka tlenu**. Właśnie dlatego podczas elektrolizy w rurce z wodorem zbiera się **dokładnie dwa razy większa objętość gazu** niż w rurce z tlenem!

2. **Reakcja aktywnego metalu z rozcieńczonym kwasem** – bardzo szybka metoda pokazowa (wykonywana pod opieką nauczyciela!). Do probówki z kilkoma granulkami cynku lub kawałkiem wstążki magnezowej wlewamy niewielką ilość rozcieńczonego kwasu chlorowodorowego (solnego). Metal natychmiast zaczyna intensywnie musować – uwalniają się liczne pęcherzyki bezbarwnego wodoru (obok soli, która pozostaje rozpuszczona w roztworze).

```callout
kind: uwaga
title: BHP przy pracy z wodorem – mieszanina piorunująca!
text: 'Wodór zmieszany z powietrzem (tlenem) tworzy **mieszaninę piorunującą**, która zapala się wybuchowo nawet od drobnej iskry! Dlatego w pracowni: 1) zakładamy okulary ochronne, 2) zbieramy wodór wyłącznie w małych ilościach (jedna probówka), 3) **zawsze odsuwamy** probówkę z badanym wodorem od naczynia, w którym wodór dopiero się wydziela, zanim zbliżymy płonące łuczywko.'
```

## Laboratorium: zbieramy wodór i badamy jego właściwości

Jak złapać gaz, którego w ogóle nie widać? Trzeba wykorzystać dwie jego kluczowe właściwości fizyczne:
- gęstość wodoru wynosi około $0{,}09\ \text{g/dm}^3$, podczas gdy gęstość powietrza to około $1{,}29\ \text{g/dm}^3$ – wodór jest aż **około 14 razy lżejszy od powietrza** i błyskawicznie ucieka w górę! Dlatego zbieramy go do **probówki odwróconej dnem do góry** (wypycha powietrze w dół);
- wodór jest **bardzo słabo rozpuszczalny w wodzie**, więc można go też zbierać **nad wodą** (w probówce wypełnionej wodą i odwróconej wylotem pod powierzchnią wody w krystalizatorze).

**Cel doświadczenia:** Otrzymanie wodoru oraz zbadanie jego właściwości fizycznych (stan skupienia, barwa, rozpuszczalność w wodzie, gęstość względem powietrza) i chemicznych (zapach, palność).

**Sprzęt i odczynniki:**
- zestaw do elektrolizy wody **lub** probówka z rurką odprowadzającą, korek, granulki cynku (lub magnezu) i rozcieńczony kwas chlorowodorowy,
- dwie czyste probówki do zbierania gazu, statyw, krystalizator z wodą (opcjonalnie przy zbieraniu nad wodą),
- drewniane łuczywko i zapałki,
- okulary ochronne.

```scene
model: chemia/elektroliza-i-wodor
title: Wodór z cynku i kwasu – zbieranie i próba z łuczywkiem
caption: 'Przebieg doświadczenia i obserwacje. Wykonuje się je tylko w pracowni, pod opieką nauczyciela, w okularach ochronnych. Kulki w probówce to umowny model drobin: białe pary – wodór, niebieskie – azot, czerwone – tlen z powietrza. W prawdziwej probówce gazu nie widać.'
height: 480
params: { widok: laboratorium }
controls:
  - id: zbieranie
    label: Zbieranie gazu
    type: choice
    value: powietrze
    options: [{ value: powietrze, label: dnem do góry }, { value: woda, label: nad wodą }]
steps:
  - title: Cynk i kwas
    text: 'W probówce leżą granulki cynku. Kliknij **Dolej kwasu** – rozcieńczony kwas solny reaguje z metalem i pojawiają się pęcherzyki bezbarwnego gazu. To wodór; rurką płynie do drugiej probówki.'
    state: { etap: start, zbieranie: powietrze }
  - title: Wodór wypiera powietrze w dół
    text: 'Probówka zbierająca jest odwrócona **dnem do góry**. Wodór jest ok. 14 razy lżejszy od powietrza – gromadzi się u góry, a powietrze wypycha w dół, przez wylot.'
    focus: zbieranie
    state: { etap: zbieranie, zbieranie: powietrze }
  - title: Albo nad wodą
    text: 'Wodór można też zbierać do probówki pełnej wody, odwróconej w krystalizatorze. Kliknij **Dolej kwasu**: pęcherzyki wypychają wodę z probówki, bo wodór prawie nie rozpuszcza się w wodzie.'
    state: { etap: start, zbieranie: woda }
  - title: Pełna probówka wygląda na pustą
    text: 'Probówka jest pełna wodoru, a nic w niej nie widać – wodór to **bezbarwny gaz**. Kulki pokazuje tylko model.'
    state: { etap: zebrany, zbieranie: powietrze }
  - title: Najpierw odsuń, potem łuczywko
    text: 'Zasada bezpieczeństwa: probówkę z wodorem **odsuwamy od naczynia, w którym gaz się wydziela**, i trzymamy dnem do góry. Dopiero wtedy kliknij **Zbliż łuczywko**.'
    state: { etap: zebrany, zbieranie: powietrze }
  - title: '„Szczeknięcie” i kropelki wody'
    text: 'Słychać krótkie **„szczeknięcie”** – mieszanina wodoru z tlenem z powietrza spala się u wylotu probówki. Na ściankach osiadają kropelki wody: $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$.'
    state: { etap: koniec, zbieranie: powietrze }
parts:
  - id: reakcja
    name: Cynk i rozcieńczony kwas solny
    text: 'Aktywny metal reaguje z kwasem: wydziela się wodór, a sól zostaje rozpuszczona w roztworze. Kwas jest żrący – pracujemy w okularach.'
  - id: rurka
    name: Rurka odprowadzająca
    text: 'Prowadzi gaz z probówki, w której zachodzi reakcja, do probówki zbierającej.'
  - id: zbieranie
    name: Probówka zbierająca
    text: 'Trzymana dnem do góry (wodór jest lżejszy od powietrza) albo napełniona wodą i odwrócona w krystalizatorze (wodór bardzo słabo rozpuszcza się w wodzie).'
  - id: luczywko
    name: Próba z łuczywkiem
    text: 'Płonące łuczywko zbliżamy do wylotu probówki dopiero po odsunięciu jej od źródła gazu. Charakterystyczne „szczeknięcie” świadczy o wodorze.'
  - id: bhp
    name: Bezpieczeństwo
    text: 'Wodór jest palny, a jego mieszanina z powietrzem (tlenem) zapala się wybuchowo od drobnej iskry. Okulary ochronne, mała porcja gazu, ogień z dala od naczynia z wydzielającym się wodorem.'
  - id: obserwacje
    name: Obserwacje
    text: 'Co widać na każdym etapie: pęcherzyki bezbarwnego gazu, „pusta” probówka, „szczeknięcie”, kropelki wody na szkle.'
```

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: 🫧
    title: 1. Wytworzenie i zebranie gazu
    text: 'Odbierz wydzielający się wodór do suchej probówki trzymanej **dnem do góry** (albo do probówki z wodą odwróconej nad krystalizatorem). Gdy w krystalizatorze pęcherzyki przechodzą przez wodę i wypychają ją z probówki, widać od razu, że gaz praktycznie się w wodzie nie rozpuszcza.'
  - icon: 👀
    title: 2. Obserwacja stanu skupienia i barwy
    text: 'Przyjrzyj się probówce z zebranym wodorem – wciąż trzymaj ją **wylotem w dół** (zatkaj palcem lub korkiem przy przenoszeniu). Gaz w środku jest całkowicie przezroczysty i niewidoczny.'
  - icon: 👃
    title: 3. Sprawdzenie zapachu (ostrożnie!)
    text: 'Odetkaj na sekundę probówkę z dala od ognia i delikatnym ruchem dłoni skieruj odrobinę gazu w stronę nosa (nigdy nie wąchaj prosto nad wylotem!). Nie wyczujesz żadnego zapachu.'
  - icon: 🔥
    title: 4. Próba palności z płonącym łuczywkiem
    text: 'Odsunąwszy probówkę z wodorem na bezpieczną odległość od źródła gazu, trzymaj ją **dnem do góry** i ostrożnie zbliż do jej wylotu płonące drewniane łuczywko.'
  - icon: 💧
    title: 5. Obserwacja dźwięku i ścianek probówki
    text: 'Usłyszysz charakterystyczny, krótki odgłos przypominający **„szczeknięcie”** lub głośne **„pyk”** (cichy wybuch mieszaniny wodoru z tlenem u wylotu probówki), a wnętrze probówki delikatnie zaparuje – pojawią się mikroskopijne kropelki wody!'
done: Uporządkuj obserwacje i równania
```

### Karta właściwości wodoru (podsumowanie obserwacji)

| Grupa właściwości | Badana cecha | Obserwacja / wniosek dla wodoru ($\text{H}_2$) |
| --- | --- | --- |
| **Właściwości fizyczne** | stan skupienia (warunki normalne) | **gaz** |
| **Właściwości fizyczne** | barwa | **bezbarwny** |
| **Właściwości fizyczne** | rozpuszczalność w wodzie | **bardzo słabo rozpuszczalny w wodzie** (można go zbierać nad wodą) |
| **Właściwości fizyczne** | gęstość względem powietrza | **ok. 14 razy mniejsza od gęstości powietrza** (najlżejszy gaz – zbieramy dnem probówki do góry!) |
| **Właściwości chemiczne** | zapach | **bezwonny** |
| **Właściwości chemiczne** | palność | **palny** (pali się bladoniebieskim płomieniem; z tlenem tworzy wybuchową mieszaninę piorunującą – w próbie z łuczywkiem daje charakterystyczne „szczeknięcie”); sam wodór **nie podtrzymuje spalania** |

## Lustrzane równania wody i wodoru

Spójrz na mgiełkę, która osiadła na chłodnych ściankach probówki tuż po „szczeknięciu” płonącego wodoru. Skąd się tam wzięła? Kiedy wodór spala się w tlenie z powietrza, jego atomy łączą się z atomami tlenu i powstaje **wyłącznie woda** (w postaci pary wodnej, która skrapla się na szkle):

$$
\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}
$$

Zestaw teraz ze sobą oba równania z tej lekcji!

```callout
kind: zapamietaj
title: Dwa lustrzane równania chemii wodoru
text: '1. **Rozkład wody pod wpływem prądu elektrycznego (elektroliza):** $\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2$ (proces wymaga dostarczenia energii elektrycznej). 2. **Spalanie wodoru w tlenie:** $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ (proces uwalnia dużo energii, a jedynym produktem jest czysta woda – zero $\text{CO}_2$, zero $\text{SO}_2$, zero sadzy!).'
```

Zauważ jedną niezwykle ważną konsekwencję tego równania: gdy spalasz węgiel, benzynę, propan albo etanol, zawsze powstaje dwutlenek węgla ($\text{CO}_2$), bo te paliwa zawierają atomy węgla. W cząsteczce wodoru ($\text{H}_2$) **nie ma ani jednego atomu węgla ani siarki**, dlatego przy jego spalaniu powstaje tylko czysta para wodna!

```callout
kind: ciekawostka
title: Dlaczego sterowce przestały latać na wodorze?
text: 'Na początku XX wieku gigantyczne pasażerskie sterowce wypełniano wodorem, bo miał największą siłę nośną i był tańszy od helu. W 1937 roku podczas lądowania w USA doszło do zapłonu wodoru na słynnym sterowcu „Hindenburg” – cały statek spłonął w niewiele ponad pół minuty. Od tamtej pory w sterowcach i balonikach stosuje się wyłącznie niepalny **hel**.'
```

## Utrwal właściwości i równania

```flashcards
title: Fiszki laboratoryjne – wodór (H₂)
cards:
  - { front: 'Dlaczego wodór zbieramy w probówce odwróconej dnem do góry?', back: 'Ponieważ ma gęstość ok. 14 razy mniejszą od powietrza – ucieka pionowo w górę i wypiera cięższe powietrze ku dołowi.' }
  - { front: 'Jaka właściwość fizyczna pozwala zbierać wodór nad wodą?', back: 'Wodór jest bardzo słabo rozpuszczalny w wodzie – pęcherzyki przechodzą przez wodę i wypychają ją z probówki.' }
  - { front: 'Jak brzmi wynik próby palności wodoru z płonącym łuczywkiem?', back: 'Słychać charakterystyczne „szczeknięcie” (cichy wybuch mieszaniny piorunującej), a na ściankach probówki skrapla się para wodna.' }
  - { front: 'Zapisz równanie elektrolizy wody.', back: '$\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2$' }
  - { front: 'Zapisz równanie spalania wodoru i nazwij jedyny produkt.', back: '$\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ – jedynym produktem jest woda (para wodna).' }
  - { front: 'Dlaczego przy elektrolizie wody powstaje 2 razy większa objętość wodoru niż tlenu?', back: 'Z równania $\text{2 H}_2\text{O} \to \text{2 H}_2 + \text{O}_2$ widać, że na 1 cząsteczkę tlenu przypadają 2 cząsteczki wodoru.' }
```

```reveal
title: Zadanie 1 – zagadka dwóch rurek w aparacie Hofmanna
prompt: 'Podczas elektrolizy wody w aparacie Hofmanna w lewej rurce zebrało się $24\ \text{cm}^3$ bezbarwnego gazu, a w prawej $12\ \text{cm}^3$ bezbarwnego gazu. a) Który gaz znajduje się w lewej rurce, a który w prawej? Uzasadnij za pomocą równania reakcji. b) Jak doświadczalnie potwierdzić tożsamość gazu z lewej rurki?'
hint: 'Porównaj stosunek objętości $24 : 12$ ze współczynnikami przy $\text{H}_2$ i $\text{O}_2$ w równaniu elektrolizy.'
answer: 'a) Stosunek objętości gazów wynosi $24 : 12 = 2 : 1$. Z równania $\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2$ wynika, że powstaje **2 razy więcej cząsteczek wodoru niż tlenu**, więc w lewej rurce ($24\ \text{cm}^3$) znajduje się **wodór**, a w prawej ($12\ \text{cm}^3$) – **tlen**. b) Aby potwierdzić obecność wodoru, należy zebrać porcję gazu z lewej rurki do probówki odwróconej dnem do góry i zbliżyć do wylotu płonące łuczywko – usłyszymy charakterystyczne **„szczeknięcie”** (zapłon mieszaniny piorunującej).'
```

```reveal
title: Zadanie 2 – błąd podczas zbierania gazu
prompt: 'Podczas badania właściwości wodoru ktoś postawił probówkę z zebranym wodorem na chwilę **dnem do dołu** (otworem w górę) na statywie, a dopiero po minucie zbliżył płonące łuczywko – i nie usłyszał żadnego „szczeknięcia”. Dlaczego doświadczenie się nie udało?'
hint: 'Porównaj gęstość wodoru z gęstością powietrza.'
answer: 'Wodór ma gęstość ok. **14 razy mniejszą od gęstości powietrza**. Gdy probówka stanęła wylotem do góry, lekki wodór błyskawicznie wypłynął z niej ku sufitowi, a jego miejsce zajęło zwykłe powietrze – dlatego po minucie w probówce nie było już gazu palnego.'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę: otrzymywanie i właściwości wodoru'
questions:
  - question: Jak należy trzymać probówkę podczas zbierania wodoru w powietrzu i dlaczego?
    options:
      - text: Dnem do góry (wylotem w dół), ponieważ wodór ma gęstość znacznie mniejszą od gęstości powietrza i unosi się w górę.
        correct: true
      - text: Dnem do dołu (wylotem w górę), ponieważ wodór jest cięższy od powietrza i opada na dno probówki.
        feedback: Wodór to najlżejszy znany gaz – jest ok. 14 razy lżejszy od powietrza, więc z otwartej probówki ustawionej dnem do dołu uciekłby w ułamku sekundy!
      - text: Poziomo, ponieważ gęstość wodoru jest identyczna jak gęstość powietrza.
        feedback: Gęstość wodoru ($0{,}09\ \text{g/dm}^3$) jest ok. 14 razy mniejsza niż powietrza ($1{,}29\ \text{g/dm}^3$).
      - text: Nie ma to żadnego znaczenia, bo wodór natychmiast skrapla się na szkle.
        feedback: W temperaturze pokojowej wodór jest gazem (skrapla się dopiero w ok. $-253^\circ\text{C}$!).
  - question: Który zestaw cech prawidłowo opisuje wodór w warunkach normalnych?
    options:
      - text: bezbarwny, bezwonny, palny gaz, bardzo słabo rozpuszczalny w wodzie, znacznie lżejszy od powietrza
        correct: true
      - text: żółtozielony, duszący, niepalny gaz cięższy od powietrza
        feedback: Taki opis pasuje do chloru, a nie do wodoru! Wodór jest bezbarwny, bezwonny, palny i najlżejszy ze wszystkich gazów.
      - text: bezbarwny gaz bardzo dobrze rozpuszczalny w wodzie, gaszący ogień
        feedback: Wodór jest bardzo słabo rozpuszczalny w wodzie (można go zbierać nad wodą) i jest gazem palnym.
      - text: bezbarwna ciecz o charakterystycznym zapachu alkoholu
        feedback: To opis etanolu lub metanolu, natomiast wodór w warunkach normalnych jest gazem bez zapachu.
  - question: Które równanie poprawnie przedstawia rozkład wody pod wpływem prądu elektrycznego?
    options:
      - text: '$\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2$'
        correct: true
      - text: '$\text{H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{H}_2 + \text{O}$'
        feedback: Pamiętaj, że cząsteczka tlenu jest dwuatomowa ($\text{O}_2$), więc po lewej stronie musimy mieć 2 cząsteczki wody!
      - text: '$\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$'
        feedback: To równanie spalania wodoru, czyli procesu odwrotnego do elektrolizy wody!
      - text: '$\text{H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{H}_2 + \text{O}_2$'
        feedback: Policz atomy tlenu po obu stronach – po lewej jest 1 atom tlenu, a po prawej 2. Równanie wymaga zbilansowania!
  - question: Co powstaje jako JEDYNY produkt spalania wodoru w tlenie?
    options:
      - text: Woda (para wodna, $\text{H}_2\text{O}$)
        correct: true
      - text: Dwutlenek węgla i woda ($\text{CO}_2$ i $\text{H}_2\text{O}$)
        feedback: W cząsteczce wodoru ($\text{H}_2$) nie ma atomów węgla, więc nie może powstać dwutlenek węgla!
      - text: Tlenek siarki(IV) ($\text{SO}_2$)
        feedback: W reakcji uczestniczą tylko wodór i tlen – brak w nich atomów siarki.
      - text: Czysty węgiel (sadza)
        feedback: Spalanie wodoru jest całkowicie czyste – jedynym produktem jest $\text{H}_2\text{O}$.
  - question: Co oznacza charakterystyczny odgłos „szczeknięcia” po zbliżeniu płonącego łuczywka do wylotu probówki z wodorem?
    options:
      - text: Gwałtowne spalenie mieszaniny wodoru z tlenem z powietrza (mieszaniny piorunującej).
        correct: true
      - text: Gwałtowne zamarzanie pary wodnej na szkle probówki.
        feedback: Podczas spalania wodoru wydziela się ciepło, więc nic nie zamarza – słychać mikroskopijny wybuch mieszaniny wodoru z tlenem.
      - text: Rozkład szkła probówki pod wpływem płomienia łuczywka.
        feedback: Szkło nie ulega rozkładowi – dźwięk pochodzi ze spalenia mieszaniny wodoru z powietrzem u wylotu probówki.
      - text: Ucieczkę dwutlenku węgla z probówki.
        feedback: W tej reakcji nie powstaje dwutlenek węgla.
```

## Podsumowanie

- Wodór ($\text{H}_2$) to **bezbarwny, bezwonny, palny gaz**, bardzo słabo rozpuszczalny w wodzie i około **14 razy lżejszy od powietrza** – dlatego zbieramy go w probówce odwróconej **dnem do góry** lub nad wodą.
- Charakterystyczną próbą wykrywania wodoru jest zbliżenie płonącego łuczywka do wylotu probówki: słychać krótkie **„szczeknięcie”** (spalenie mieszaniny piorunującej), a na szkle skrapla się **para wodna**.
- Elektroliza wody przebiega zgodnie z równaniem: $\text{2 H}_2\text{O} \xrightarrow{\text{prąd elektryczny}} \text{2 H}_2 + \text{O}_2$ (objętość wodoru jest dwa razy większa niż objętość tlenu).
- Spalanie wodoru przebiega według równania: $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ – jedynym produktem tej czystej reakcji jest woda.
