---
title: "Lekooporność bakterii: ewolucja na naszych oczach"
requirements: ["IX.3", "IX.4", "IX.5"]
minutes: 45
status: szkic
goals:
  - porównasz budowę i sposób namnażania się bakterii oraz wirusów,
  - wyjaśnisz, dlaczego antybiotyki leczą zakażenia bakteryjne, a są całkowicie nieskuteczne wobec infekcji wirusowych,
  - wytłumaczysz mechanizm powstawania lekooporności bakterii jako przykład działania doboru naturalnego,
  - uzasadnisz, dlaczego przerywanie przepisanej antybiotykoterapii sprzyja powstawaniu szczepów opornych.
keywords: [bakterie, wirusy, antybiotyk, lekooporność, dobór naturalny, mutacja, infekcja bakteryjna, infekcja wirusowa]
---

## Dlaczego lekarz odmawia antybiotyku przy przeziębieniu?

Masz wysoką gorączkę, katar i ból gardła. Wiele osób myśli wtedy: „Wezmę antybiotyk, na pewno szybciej przejdzie”. Lekarz po badaniu mówi jednak stanowczo: „To infekcja wirusowa, tutaj antybiotyk nic nie pomoże, a może wręcz zaszkodzić”.

Aby zrozumieć, dlaczego ma rację i dlaczego na całym świecie rośnie problem tak zwanych **superbakterii**, trzeba porównać dwa zupełnie różne obiekty biologiczne: **bakterie** i **wirusy**.

## Bakteria a wirus: dwa zupełnie inne światy

Bakterie to pełnoprawne, żywe **komórki** (choć bez jądra komórkowego), które same przeprowadzają przemianę materii i same się dzielą. Wirusy **nie są komórkami** i w ogóle nie prowadzą własnego metabolizmu. Poza żywą komórką wirus jest bezczynną cząstką zbudowaną z materiału genetycznego (DNA lub RNA) zamkniętego w białkowej otoczce (kapsydzie).

Obejrzyj oba na jednym modelu, zanim przeczytasz tabelę.

```scene
model: biologia/bakteria-a-wirus
title: Bakteria i wirus obok siebie
caption: Model nie zachowuje proporcji ani czasu. Wirus jest powiększony (przełącznik pokazuje prawdziwą skalę), komórka człowieka byłaby kilkanaście razy większa od bakterii, a namnażanie trwa minuty i godziny, nie sekundy.
height: 480
controls:
  - id: widok
    label: Widok
    type: choice
    value: budowa
    options:
      - { value: budowa, label: budowa }
      - { value: namnazanie, label: namnażanie }
  - { id: antybiotyk, label: Antybiotyk, type: toggle, value: false }
  - { id: gospodarz, label: Komórka gospodarza, type: toggle, value: false }
  - { id: skala, label: Prawdziwe proporcje, type: toggle, value: false }
steps:
  - title: Dwa różne obiekty
    text: Po lewej **bakteria**, po prawej **wirus**. Wyglądają na podobnie małe „zarazki”, ale to dwa zupełnie inne światy.
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Bakteria to żywa komórka
    text: 'Ma **ścianę komórkową**, pod nią **błonę**, w środku **rybosomy**, które budują białka, i **DNA**. Sama pobiera pokarm, sama wytwarza energię i białka.'
    camera: [-1.75, 1.0, 3.6]
    target: [-1.75, 0.95, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Wirus nie jest komórką
    text: 'To tylko **kwas nukleinowy** (DNA albo RNA) zamknięty w białkowym **kapsydzie**. Nie ma rybosomów, nie ma błony z własną przemianą materii. Sam nie wytworzy ani jednego białka.'
    camera: [1.75, 0.6, 3.4]
    target: [1.75, 0.5, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Prawdziwe proporcje
    text: Wirus narysowaliśmy w dużym powiększeniu. Naprawdę jest kilkadziesiąt razy mniejszy od bakterii – taki jak ta kropka.
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: true }
  - title: Bakteria dzieli się sama
    text: Komórka rośnie, kopiuje swoje DNA i dzieli się na dwie. Nie potrzebuje do tego nikogo – wystarczą jej pokarm i ciepło. W dobrych warunkach robi to co 20–30 minut.
    state: { widok: namnazanie, antybiotyk: false, gospodarz: false, skala: false }
  - title: Wirus potrzebuje gospodarza
    text: Sam wirus tylko czeka. Dopiero gdy trafi na komórkę, przyczepia się do niej i wprowadza swój kwas nukleinowy. Komórka **własnymi rybosomami** buduje nowe wirusy, które potem ją opuszczają.
    state: { widok: namnazanie, antybiotyk: false, gospodarz: true, skala: false }
  - title: Antybiotyk kontra bakteria
    text: 'Fioletowe cząsteczki to antybiotyk. Jedne blokują budowę **ściany komórkowej**, inne zatrzymują **rybosomy** bakterii. Ściana pęka i bakteria ginie.'
    camera: [-1.4, 1.0, 4.4]
    target: [-1.4, 0.95, 0]
    state: { widok: budowa, antybiotyk: true, gospodarz: false, skala: false }
  - title: Antybiotyk kontra wirus
    text: W wirusie nie ma ani ściany komórkowej, ani bakteryjnych rybosomów. Cząsteczki leku odbijają się od kapsydu, a wirus dalej namnaża się w komórce gospodarza. Dlatego antybiotyk nie leczy przeziębienia ani grypy.
    state: { widok: namnazanie, antybiotyk: true, gospodarz: true, skala: false }
parts:
  - id: sciana
    name: Ściana komórkowa bakterii
    text: Sztywna osłona komórki. Wiele antybiotyków blokuje jej budowę – bez niej bakteria pęka. Komórki człowieka ściany nie mają, więc lek im nie szkodzi.
  - id: blona
    name: Błona komórkowa
    text: Oddziela wnętrze komórki od otoczenia i pilnuje, co do niej wchodzi i co wychodzi.
  - id: rybosomy
    name: Rybosomy
    text: Wytwarzają białka. Rybosomy bakterii różnią się od ludzkich – niektóre antybiotyki zatrzymują tylko te bakteryjne.
  - id: nukleoid
    name: DNA bakterii
    text: Materiał genetyczny leży wprost w cytozolu – bakteria nie ma jądra komórkowego.
  - id: kapsyd
    name: Kapsyd wirusa
    text: Białkowa otoczka chroniąca kwas nukleinowy. Niektóre wirusy (np. grypy) mają na niej jeszcze osłonkę z tłuszczów.
  - id: genom
    name: Kwas nukleinowy wirusa
    text: DNA albo RNA z przepisem na nowe wirusy. Zadziała dopiero w komórce gospodarza.
  - id: antybiotyk
    name: Antybiotyk
    text: Cząsteczki leku wycelowane w ścianę komórkową i rybosomy bakterii. W wirusie nie mają celu.
  - id: gospodarz
    name: Komórka gospodarza
    text: Komórka (np. człowieka), do której wnika wirus. To jej rybosomy i jej energia budują nowe wirusy.
```

| cecha | bakteria | wirus |
|---|---|---|
| budowa | pojedyncza żywa komórka ze ścianą komórkową, błoną, cytozolem, rybosomami i DNA | brak budowy komórkowej: kwas nukleinowy (DNA lub RNA) w otoczce białkowej (czasem z dodatkową osłonką lipidową) |
| własny metabolizm | tak, sama pobiera substancje i wytwarza białka | nie, nie produkuje własnych białek ani energii |
| sposób namnażania | samodzielny podział komórki (z jednej powstają dwie) | wnika do żywej komórki gospodarza i przejmuje jej maszynerię, zmuszając ją do produkcji kopii wirusa |
| przykłady chorób | angina paciorkowcowa, gruźlica, borelioza, salmonelloza | przeziębienie, grypa, COVID-19, ospa wietrzna, odra |
| czy działają antybiotyki | **tak** (odpowiednio dobrany antybiotyk) | **nie** – antybiotyki w ogóle nie działają na wirusy |

```callout
kind: zapamietaj
title: Dlaczego antybiotyk nie działa na wirusa?
text: 'Antybiotyki są substancjami wycelowanymi w konkretne elementy **komórki bakteryjnej**: na przykład blokują budowę ściany komórkowej bakterii albo zatrzymują pracę bakteryjnych rybosomów wytwarzających białka. Wirus **nie ma ani ściany komórkowej, ani własnych rybosomów**, więc antybiotyk nie ma w nim w co uderzyć. Przyjmowanie antybiotyku na przeziębienie lub grypę nie leczy infekcji, a przy okazji niszczy pożyteczne bakterie w naszych jelitach.'
```

## Jak powstaje lekooporność bakterii?

Ewolucja kojarzy się zwykle z milionami lat i skamieniałościami dinozaurów. U bakterii możemy ją jednak oglądać na żywo w ciągu kilku dni, ponieważ jedna bakteria potrafi dzielić się co 20–30 minut. W ciągu doby z garstki komórek powstają miliardy potomków.

Tu pojawia się najczęstsze nieporozumienie: wiele osób sądzi, że to antybiotyk „zmusza” bakterie do nauczenia się obrony albo że to ludzki organizm „uodparnia się na lek”. Oba te wyobrażenia są fałszywe. To **bakterie** stają się oporne na lek, a mechanizmem jest czysty **dobór naturalny**.

Zobacz to najpierw na modelu: kropla z gardła chorej osoby i wykres liczby bakterii w kolejnych dniach leczenia.

```scene
model: biologia/lekoopornosc
title: Antybiotyk dzień po dniu
caption: Każda pałeczka to ogromna liczba bakterii. Oporność w modelu jest częściowa – lek zabija takie bakterie, tylko dużo wolniej. Liczby są umowne.
height: 480
start: steps
params: { dzien: 0, kuracja: 7, odtwarzaj: false }
steps:
  - title: Zakażenie przed leczeniem
    text: 'W gardle namnożyły się bakterie. Prawie wszystkie są **wrażliwe** na antybiotyk (niebieskie). Kilka jest **opornych** (bursztynowe): przypadkowa mutacja sprawiła, że lek zabija je dużo wolniej. Te mutacje były, zanim ktokolwiek sięgnął po lek.'
    state: { dzien: 0, kuracja: 7, odtwarzaj: false }
  - title: Pierwsze dni z antybiotykiem
    text: Fioletowe kropki to cząsteczki leku. Wrażliwe bakterie giną masowo, a ich liczba spada poniżej progu objawów. Chora osoba czuje się lepiej. Oporne bakterie wciąż jednak żyją.
    state: { dzien: 2.5, kuracja: 7, odtwarzaj: false }
  - title: Lek odstawiony po trzech dniach
    text: 'Antybiotyk przyjmowano tylko przez 3 dni. Wrażliwych bakterii już nie ma, więc ocalałe oporne mają całe gardło dla siebie. Namnażają się i choroba wraca, ale tym razem **prawie wszystkie bakterie są oporne**.'
    state: { kuracja: 3, dzien: 10, odtwarzaj: false }
  - title: Pełna kuracja
    text: Przy siedmiodniowej kuracji lek działa wystarczająco długo, żeby zginęły także oporne bakterie. Ostatnie pojedyncze komórki usuwa układ odpornościowy. Choroba nie wraca.
    state: { kuracja: 7, dzien: 10, odtwarzaj: false }
  - title: Twoja kolej
    text: Ustaw, przez ile dni chora osoba bierze antybiotyk, i kliknij **Odtwarzaj**. Od ilu dni leczenia w tym modelu choroba już nie wraca?
    state: { dzien: 0, kuracja: 4, odtwarzaj: false }
parts:
  - id: wrazliwe
    name: Bakterie wrażliwe
    text: Antybiotyk szybko je zabija. Na początku zakażenia stanowią prawie całą populację.
  - id: oporne
    name: Bakterie oporne
    text: Mają mutację (albo gen przejęty od innej bakterii), przez którą lek działa na nie dużo słabiej. Ich potomstwo dziedziczy tę cechę.
  - id: antybiotyk
    name: Antybiotyk
    text: Fioletowe kropki pokazują stężenie leku. Rośnie w pierwszej dobie leczenia, a po odstawieniu leku spada w ciągu doby.
  - id: wykres
    name: Liczba bakterii
    text: 'Niebieskie pole to bakterie wrażliwe, bursztynowe – oporne. Fioletowa linia u góry pokazuje stężenie leku w kolejnych dniach.'
  - id: objawy
    name: Próg objawów
    text: Gdy bakterii jest więcej, chora osoba ma gorączkę i ból gardła. Poniżej progu czuje się zdrowa, choć bakterie mogą jeszcze żyć.
controls:
  - { id: kuracja, label: Dni z antybiotykiem, type: slider, min: 0, max: 7, step: 1, value: 7 }
  - { id: dzien, label: Dzień, type: slider, min: 0, max: 10, step: 0.1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```steps
title: Powstawanie lekooporności krok po kroku
steps:
  - icon: 🦠
    title: 1. Zróżnicowana populacja przed podaniem leku
    text: W organizmie chorej osoby namnażają się miliardy bakterii. Przy tak ogromnej liczbie podziałów stale zachodzą przypadkowe błędy kopiowania DNA (mutacje). Zdecydowana większość bakterii jest wrażliwa na antybiotyk, ale **nieliczne osobniki już wcześniej** – czystym przypadkiem – mają mutację (albo gen przejęty od innej bakterii), który osłabia działanie tego leku.
  - icon: 💊
    title: 2. Pojawia się presja selekcyjna (antybiotyk)
    text: Pacjent przyjmuje antybiotyk. Lek błyskawicznie zabija niemal wszystkie wrażliwe bakterie. Te nieliczne, które miały wcześniej mutację dającą oporność, przeżywają jednak jego działanie.
  - icon: 📈
    title: 3. Znikają konkurenci, mnożą się oporne
    text: Kiedy wrażliwe bakterie zginą, oporne komórki nie muszą już z nikim konkurować o pokarm i przestrzeń. Zaczynają się swobodnie dzielić, a każda komórka potomna dziedziczy gen oporności.
  - icon: ⚠️
    title: 4. Cała populacja jest teraz oporna
    text: Jeśli kuracja zostanie przerwana zbyt wcześnie (gdy objawy ustąpią, bo zginęła większość wrażliwych bakterii, ale oporne przetrwały), namnoży się populacja niemal w całości złożona z bakterii opornych. Ten sam antybiotyk przestaje działać, a oporne bakterie mogą zakazić kolejne osoby.
done: Zrozumiane!
```

```callout
kind: ciekawostka
title: Bakterie potrafią „wymieniać się notatkami”
text: 'Bakterie nie muszą przekazywać genów oporności wyłącznie własnemu potomstwu. Wiele z nich potrafi przekazywać małe koliste fragmenty DNA (plazmidy) bezpośrednio sąsiednim bakteriom – czasem nawet należącym do innego gatunku. Dlatego niepotrzebne stosowanie antybiotyków u ludzi i w hodowli zwierząt błyskawicznie przyspiesza rozprzestrzenianie się lekooporności na całym świecie.'
```

## Uporządkuj etapy i przemyśl problem

```order
task: Ułóż etapy powstawania lekoopornego szczepu bakterii we właściwej kolejności.
items:
  - W populacji bakterii zachodzą losowe mutacje, przez co pojedyncze komórki przypadkowo zyskują oporność na antybiotyk jeszcze przed jego podaniem.
  - Podanie antybiotyku zabija większość wrażliwych bakterii w populacji.
  - Bakterie posiadające korzystną mutację przeżywają działanie leku i przestają mieć konkurencję.
  - Oporne bakterie intensywnie się dzielą i przekazują geny oporności potomstwu.
  - W populacji dominują bakterie niewrażliwe na dotychczas stosowany antybiotyk.
```

```reveal
title: 'Zadanie problemowe: „Po trzech dniach czuję się już świetnie”'
prompt: 'Lekarz przepisał pacjentowi z bakteryjną anginą antybiotyk na siedem dni. Po trzech dniach gorączka spadła i ból gardła zniknął, więc pacjent odstawił lek, żeby „nie obciążać organizmu”. Wyjaśnij biologicznie, dlaczego taka decyzja była groźna zarówno dla niego, jak i dla innych osób.'
hint: 'Które bakterie giną w pierwszych dniach kuracji najszybciej, a które potrafią przetrwać niższą lub krótszą dawkę leku?'
answer: 'W pierwszych dniach giną przede wszystkim najbardziej wrażliwe bakterie, dlatego objawy choroby szybko ustępują. W organizmie mogą jednak wciąż pozostawać bakterie lekko lub średnio oporne, które do pełnego zniszczenia wymagają dłuższego, stałego stężenia leku. Przerwanie terapii w połowie działa jak idealny filtr selekcyjny: pozwala najbardziej wytrzymałym bakteriom przeżyć, odbudować populację, wywołać nawrót choroby trudniejszy do wyleczenia i przenieść oporny szczep na inne osoby.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego antybiotyki nie leczą grypy ani większości przeziębień?
    options:
      - text: Ponieważ grypę i przeziębienia wywołują wirusy, które nie mają budowy komórkowej (ściany komórkowej ani własnych rybosomów), w którą celują antybiotyki.
        correct: true
      - text: Ponieważ wirusy są znacznie większe od bakterii i antybiotyk nie może ich rozpuścić.
        feedback: Wirusy są zwykle kilkadziesiąt lub kilkaset razy mniejsze od bakterii, a przede wszystkim nie są komórkami.
      - text: Ponieważ wirusy zdążyły się już stać oporne na wszystkie antybiotyki.
        feedback: Antybiotyki nigdy nie działały na wirusy, bo z zasady atakują struktury obecne tylko w komórkach bakteryjnych.
  - question: Które zdanie poprawnie wyjaśnia, skąd biorą się bakterie oporne na antybiotyk?
    options:
      - text: Przypadkowe mutacje dające oporność powstają losowo jeszcze przed użyciem leku, a antybiotyk selekcjonuje te komórki, zabijając wrażliwych konkurentów.
        correct: true
      - text: Kontakt z antybiotykiem uczy bakterie, jak przebudować swoje DNA, aby stać się opornymi.
        feedback: Antybiotyk nie „uczy” bakterii ani nie wywołuje celowych mutacji; działa jako czynnik doboru naturalnego.
      - text: To ludzki organizm przyzwyczaja się do antybiotyku i przestaje go wchłaniać.
        feedback: Oporność jest cechą populacji bakterii, a nie organizmu człowieka.
  - question: Które zachowania pomagają spowolnić narastanie lekooporności bakterii?
    multiple: true
    options:
      - { text: stosowanie antybiotyków wyłącznie wtedy, gdy lekarz potwierdzi zakażenie bakteryjne, correct: true }
      - { text: przyjmowanie przepisanej dawki przez pełny zalecany czas, nawet po ustąpieniu objawów, correct: true }
      - { text: branie antybiotyku „na wszelki wypadek” przy każdym katarze }
      - { text: oddawanie resztek własnych antybiotyków znajomym }
    explanation: Każde niepotrzebne lub zbyt krótkie podanie antybiotyku zabija wrażliwe bakterie i daje przewagę ewolucyjną szczepom opornym.
```

## Podsumowanie

- **Bakterie** są samodzielnymi żywymi komórkami z własnym metabolizmem, natomiast **wirusy** to bezkomórkowe cząstki wymagające żywej komórki gospodarza do powielania się.
- **Antybiotyki** niszczą struktury i procesy charakterystyczne dla komórek bakteryjnych, dlatego w ogóle nie działają na wirusy.
- **Lekooporność bakterii** to podręcznikowy przykład **doboru naturalnego**: losowe mutacje dają pojedynczym bakteriom oporność, a antybiotyk usuwa ich wrażliwych konkurentów, pozwalając opornym zdominować populację.
- Odpowiedzialne stosowanie antybiotyków (wyłącznie przy infekcjach bakteryjnych i przez pełny zalecony czas) ogranicza selekcję groźnych szczepów opornych.
