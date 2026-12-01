---
title: "Jak szerzą się choroby zakaźne"
requirements: ["II.2.2", "II.3.3", "III.3.6", "III.11.6", "IV.3"]
minutes: 45
status: szkic
goals:
  - 'wymienisz cztery główne grupy czynników chorobotwórczych i wyjaśnisz, dlaczego antybiotyki działają tylko na bakterie,'
  - 'opiszesz pięć dróg zakażenia (kropelkową, pokarmową, kontaktową, przez krew i wektorową), podasz przykłady chorób i sposoby przerywania łańcucha zakażenia,'
  - 'przedstawisz zasady odpowiedzialnej profilaktyki chorób przenoszonych drogą płciową.'
keywords: [choroby zakaźne, czynniki chorobotwórcze, wirusy, bakterie, grzyby, pasożyty, antybiotyk, droga kropelkowa, droga pokarmowa, droga kontaktowa, droga przez krew, droga wektorowa, profilaktyka chorób przenoszonych drogą płciową, HPV]
---

## Dlaczego grypą można się zarazić, a alergią – nie?

Gdy jedna osoba w autobusie kichnie, po kilku dniach katar albo gorączkę może mieć kilkoro innych pasażerów. Tymczasem jeśli kolega z ławki ma alergię na pyłki albo złamaną rękę, nikt się od niego nie zarazi.

Różnica tkwi w przyczynie. **Choroby zakaźne** wywołują **czynniki chorobotwórcze (patogeny)** – mikroskopijne drobnoustroje lub pasożyty, które potrafią przenosić się z jednego organizmu na drugi. Zrozumienie, kim są ci intruzi i którędy wnikają do ciała, pozwala skutecznie zablokować im drogę.

## Cztery grupy czynników chorobotwórczych

Wszystkie choroby zakaźne wywołuje jedna z czterech głównych grup patogenów:

| Grupa patogenów | Jak są zbudowane i jak działają? | Przykłady wywoływanych chorób |
| --- | --- | --- |
| **Wirusy** | Nie mają budowy komórkowej – to fragment materiału genetycznego (DNA lub RNA) w białkowej otoczce; aby się namnażać, muszą wniknąć do żywej komórki gospodarza | Grypa, COVID-19, ospa wietrzna, odra, WZW A, WZW B, WZW C, HIV, HPV, kleszczowe zapalenie mózgu (KZM) |
| **Bakterie** | Mikroskopijne organizmy jednokomórkowe bez jądra komórkowego (większość bakterii w przyrodzie jest pożyteczna, ale część wywołuje choroby) | Angina paciorkowcowa, gruźlica, salmonelloza, borelioza, tężec, kiła |
| **Grzyby** | Organizmy jedno- lub wielokomórkowe; chorobotwórcze grzyby szczególnie dobrze rozwijają się w ciepłych i wilgotnych miejscach na skórze lub błonach śluzowych | Grzybica stóp i paznokci, grzybica skóry, kandydoza |
| **Pasożyty** (protisty i zwierzęta pasożytnicze) | Żyją w ciele lub na powierzchni ciała gospodarza, czerpiąc z niego pokarm i osłabiając go | Malaria (protist), toksoplazmoza (protist), owsica, tasiemczyca, świerzb, wszawica |

Dwie najczęstsze grupy – bakterie i wirusy – zobacz obok siebie i sprawdź, na którą z nich działa antybiotyk.

```scene
model: biologia/bakteria-a-wirus
title: Bakteria i wirus obok siebie
caption: 'Model nie zachowuje proporcji: wirus jest kilkadziesiąt razy mniejszy od bakterii, a komórka człowieka – kilkanaście razy większa od bakterii. Namnażanie trwa minuty i godziny, nie sekundy.'
height: 460
start: steps
params: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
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
steps:
  - title: Dwa różne drobnoustroje
    text: 'Po lewej **bakteria**, po prawej **wirus**. Oba wywołują choroby zakaźne, ale są zbudowane zupełnie inaczej.'
    state: { widok: budowa, antybiotyk: false, gospodarz: false }
  - title: Bakteria to komórka
    text: 'Ma **ścianę komórkową**, pod nią **błonę**, w środku **rybosomy** i **DNA** – ale nie ma jądra komórkowego. Sama się odżywia i sama się dzieli.'
    camera: [-1.75, 1.0, 3.6]
    target: [-1.75, 0.95, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false }
  - title: Wirus nie jest komórką
    text: 'To tylko **materiał genetyczny** (DNA lub RNA) w białkowej otoczce. Nie ma ani ściany komórkowej, ani rybosomów.'
    camera: [1.75, 0.6, 3.4]
    target: [1.75, 0.5, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false }
  - title: Wirus potrzebuje gospodarza
    text: 'Sam wirus się nie namnaża. Musi wniknąć do żywej komórki, a ta **własnymi rybosomami** buduje nowe wirusy, które potem ją opuszczają.'
    state: { widok: namnazanie, antybiotyk: false, gospodarz: true }
  - title: Antybiotyk niszczy bakterie
    text: 'Fioletowe cząsteczki to antybiotyk. Uszkadza **ścianę komórkową** albo zatrzymuje **rybosomy** bakterii – bakteria ginie.'
    camera: [-1.4, 1.0, 4.4]
    target: [-1.4, 0.95, 0]
    state: { widok: budowa, antybiotyk: true, gospodarz: false }
  - title: Na wirusa antybiotyk nie działa
    text: 'Wirus nie ma ani ściany, ani bakteryjnych rybosomów – lek nie ma w co trafić, a wirus dalej namnaża się w komórce gospodarza. Dlatego antybiotyk nie leczy grypy ani przeziębienia.'
    state: { widok: namnazanie, antybiotyk: true, gospodarz: true }
parts:
  - id: sciana
    name: Ściana komórkowa bakterii
    text: 'Sztywna osłona komórki bakterii. Wiele antybiotyków blokuje jej budowę – bez niej bakteria pęka. Komórki człowieka nie mają ściany, więc taki lek im nie szkodzi.'
  - id: blona
    name: Błona komórkowa
    text: Oddziela wnętrze komórki od otoczenia.
  - id: rybosomy
    name: Rybosomy
    text: Wytwarzają białka. Rybosomy bakterii różnią się od ludzkich – niektóre antybiotyki zatrzymują tylko te bakteryjne.
  - id: nukleoid
    name: DNA bakterii
    text: Materiał genetyczny bakterii leży wprost w cytoplazmie – bakteria nie ma jądra komórkowego.
  - id: kapsyd
    name: Białkowa otoczka wirusa
    text: Chroni materiał genetyczny wirusa. Niektóre wirusy (np. grypy) mają na niej jeszcze osłonkę z tłuszczów.
  - id: genom
    name: Materiał genetyczny wirusa
    text: DNA albo RNA z przepisem na nowe wirusy. Działa dopiero w komórce gospodarza.
  - id: antybiotyk
    name: Antybiotyk
    text: Lek wycelowany w ścianę komórkową i rybosomy bakterii. W wirusie nie ma w co trafić.
  - id: gospodarz
    name: Komórka gospodarza
    text: Żywa komórka (np. człowieka), do której wnika wirus. To jej rybosomy budują nowe wirusy.
```

```callout
kind: uwaga
title: Antybiotyki działają WYŁĄCZNIE na bakterie!
text: '**Antybiotyk** niszczy komórki bakteryjne lub hamuje ich podziały. Nie działa na wirusy, dlatego branie antybiotyku na przeziębienie, grypę czy COVID-19 nic nie daje, a dodatkowo niszczy pożyteczne bakterie jelitowe. Niewłaściwe stosowanie antybiotyków albo przerywanie leczenia wcześniej, niż zalecił lekarz, przyspiesza powstawanie bakterii opornych (**lekooporność**).'
```

## Pięć dróg zakażenia – jak przerwać łańcuch?

Aby choroba zakaźna mogła się rozprzestrzeniać, musi zadziałać **łańcuch zakażenia**: od źródła zakażenia (np. chorej osoby lub skażonej żywności), przez określoną drogę przenoszenia, aż do wrót zakażenia (np. nosa, ust, skaleczonej skóry) podatnego organizmu. Wystarczy przerwać jedno ogniwo tego łańcucha, aby zatrzymać chorobę!

```steps
title: Jak przerwać łańcuch zakażenia?
steps:
  - icon: 🎯
    title: '1. Źródło zakażenia'
    text: 'Osoba chora, nosiciel albo skażona woda, żywność czy zwierzę. Przerwanie ogniwa: izolacja chorego, leczenie, bezpieczne przechowywanie jedzenia.'
  - icon: 🛤️
    title: '2. Droga przenoszenia'
    text: 'Sposób, w jaki patogen przemieszcza się do kolejnej osoby (jedna z 5 dróg zakażenia). Przerwanie ogniwa: mycie rąk, wietrzenie, sterylne narzędzia, ochrona przed kleszczami.'
  - icon: 🛡️
    title: '3. Podatny organizm'
    text: 'Człowiek, do którego dociera patogen. Przerwanie ogniwa: **szczepienia ochronne**, dbanie o odporność (sen, odżywianie) oraz ochrona skóry i błon śluzowych.'
done: Rozumiem zasadę łańcucha zakażenia
```

Zobacz, jak drobnoustrój pokonuje każdą z pięciu dróg i co go zatrzymuje.

```scene
model: biologia/drogi-zakazenia
title: Pięć dróg zakażenia i jak je przerwać
caption: 'Schemat: rozmiary i odległości są umowne. Klikaj sposoby ochrony pod rysunkiem i patrz, w którym ogniwie łańcucha zatrzymują drobnoustrój. Każdy z nich bardzo zmniejsza ryzyko zakażenia, ale żaden nie działa w 100% – dlatego łączymy kilka.'
height: 480
start: steps
params: { droga: kropelkowa, ochrona: [] }
controls:
  - id: droga
    label: Droga zakażenia
    type: choice
    value: kropelkowa
    options:
      - { value: kropelkowa, label: kropelkowa }
      - { value: pokarmowa, label: pokarmowa }
      - { value: kontaktowa, label: kontaktowa }
      - { value: krew, label: przez krew }
      - { value: wektorowa, label: wektorowa }
steps:
  - title: Łańcuch zakażenia
    text: 'Chora osoba kaszle. Drobnoustroje (różowe) lecą w kropelkach śliny do **nosa i ust** zdrowej osoby. To trzy ogniwa łańcucha: **źródło** (chory) → **droga** (powietrze) → **podatna osoba**.'
    state: { droga: kropelkowa, ochrona: [] }
  - title: Przerwij u źródła
    text: 'Chory zakłada **maseczkę**. Kropelki zatrzymują się tuż przy jego ustach – łańcuch pęka na pierwszym ogniwie. Podobnie działa **izolacja**: chory zostaje w domu i nie spotyka zdrowych osób.'
    state: { droga: kropelkowa, ochrona: [maseczka] }
  - title: Przerwij w drodze
    text: 'Okno jest otwarte. Świeże powietrze rozrzedza i wywiewa kropelki z drobnoustrojami, więc do zdrowej osoby trafia ich dużo mniej. To **wietrzenie**.'
    state: { droga: kropelkowa, ochrona: [wietrzenie] }
  - title: Przerwij u podatnej osoby
    text: 'Zdrowa osoba jest zaszczepiona (niebieska obwódka), więc jej układ odpornościowy zna już tego wirusa. Drobnoustroje docierają do nosa, ale **przeciwciała** szybko je unieszkodliwiają (szare kółka).'
    state: { droga: kropelkowa, ochrona: [szczepienie] }
  - title: 'Droga pokarmowa: dwa tory'
    text: 'Bakterie salmonelli są na surowym mięsie i jajach, a wirus WZW A – na brudnych rękach. Oba trafiają do **ust**. **Dokładne gotowanie** zabija bakterie w jedzeniu, ale wirus z rąk wciąż przechodzi.'
    state: { droga: pokarmowa, ochrona: [gotowanie] }
  - title: Każdy tor ma swoją ochronę
    text: 'Dopiero **mycie rąk mydłem** przed jedzeniem zamyka drugi tor. Jeden sposób ochrony nie wystarcza na wszystko – dlatego łączymy kilka.'
    state: { droga: pokarmowa, ochrona: [gotowanie, mycie-rak] }
  - title: Kleszcz i dwie choroby
    text: 'Kleszcz z zakażonego zwierzęcia niesie wirusa **KZM** i bakterie **boreliozy**. Szczepionka chroni tylko przed KZM – na boreliozę szczepionki nie ma. Bakterie boreliozy przechodzą zwykle dopiero po wielu godzinach, więc chroni przed nimi **szybkie usunięcie kleszcza**. Wyłącz jedną z tych ochron i zobacz, co się zmieni.'
    state: { droga: wektorowa, ochrona: [usuniecie, szczepienie-kzm] }
  - title: Twoja kolej
    text: 'Na basenie i podczas zabawy na dworze grożą dwie różne choroby. Włączaj sposoby ochrony tak, żeby zatrzymać i grzybicę, i tężec. Potem wybierz pod sceną drogę **przez krew**: przed którą chorobą chroni tam szczepienie, a co zatrzymuje obie?'
    state: { droga: kontaktowa, ochrona: [] }
parts:
  - id: zrodlo
    name: Źródło zakażenia
    text: 'Skąd pochodzi drobnoustrój: chora osoba (także taka, która nie ma jeszcze objawów), skażone jedzenie, brudne ręce, ziemia albo zakażone zwierzę.'
  - id: przenoszenie
    name: Droga przenoszenia
    text: 'Którędy drobnoustrój wędruje: w kropelkach śliny, z jedzeniem, po mokrej podłodze, na cudzej igle albo w kleszczu. W tym ogniwie łańcuch przerywają m.in. wietrzenie, sterylne narzędzia i repelent.'
  - id: wrota
    name: Wrota zakażenia
    text: 'Miejsce, przez które drobnoustrój wnika do ciała: nos i usta, skóra stóp, rana, ukłucie. Przerywana obwódka robi się różowa, gdy drobnoustrój dotrze do celu.'
  - id: osoba
    name: Podatna osoba
    text: 'Człowiek, który może się zakazić. Niebieska obwódka oznacza osobę zaszczepioną – jej układ odpornościowy jest przygotowany na jedną, konkretną chorobę.'
  - id: drobnoustroje
    name: Drobnoustroje
    text: 'Różowe: wirusy (kulki z wypustkami), bakterie (pałeczki), bakterie boreliozy (spiralki) i grzyby. Szare i przerywane – unieszkodliwione. Naprawdę są tysiące razy mniejsze.'
  - id: ochrona
    name: Sposoby ochrony
    text: 'Kliknij, żeby włączyć albo wyłączyć. Inne sposoby z lekcji: mycie warzyw i owoców, picie czystej wody, osobne deski do surowego mięsa, własny ręcznik i maszynka, rękawiczki przy opatrywaniu cudzej rany, oglądanie ciała po powrocie z lasu, moskitiery w tropikach.'
```

Medycyna wyróżnia **pięć głównych dróg zakażenia**. Każdej z nich odpowiadają konkretne, bardzo skuteczne zasady ochrony:

| Droga zakażenia | Jak dochodzi do zakażenia? | Przykłady chorób | Jak przerwać łańcuch zakażenia? |
| --- | --- | --- | --- |
| **1. Droga kropelkowa** | Drobne kropelki śliny i wydzieliny rozpraszane w powietrzu podczas kaszlu, kichania lub mówienia | **Grypa, COVID-19, ospa wietrzna, odra, gruźlica** | Zostawanie w domu w czasie choroby, wietrzenie pomieszczeń, kasłanie w zgięcie łokcia, maseczka przy objawach infekcji, szczepienia |
| **2. Droga pokarmowa** | Zjedzenie skażonego, źle umytego lub zepsutego pokarmu, wypicie zanieczyszczonej wody, przeniesienie patogenów z brudnych rąk do ust | **Salmonelloza, WZW A, zatrucia pokarmowe, owsica** | Mycie rąk mydłem po wyjściu z toalety i przed jedzeniem, dokładne mycie warzyw i owoców, picie czystej wody, dokładna obróbka termiczna mięsa i jaj, osobne deski do surowego mięsa |
| **3. Droga kontaktowa** | Bezpośredni dotyk chorej skóry, wspólne ręczniki, klapki, grzebienie lub zabrudzenie skaleczonej skóry ziemią | **Grzybica skóry i stóp, świerzb, wszawica, tężec** (przez rany) | Używanie wyłącznie własnego ręcznika i przyborów higienicznych, noszenie klapek na basenie, dokładne przemywanie i odkażanie ran, szczepienie przeciw tężcowi |
| **4. Droga przez krew** | Kontakt uszkodzonej skóry lub błon śluzowych z zakażoną krwią – np. przez niesterylne igły, narzędzia do tatuażu czy piercingu, używanie cudzej maszynki do golenia | **WZW B, WZW C, HIV** | Wyłącznie sterylne lub jednorazowe narzędzia w gabinetach medycznych, kosmetycznych i tatuażu; rękawiczki przy opatrywaniu cudzej rany; własna maszynka i nożyczki; szczepienie przeciw WZW B |
| **5. Droga wektorowa** | Przenoszenie patogenów przez zwierzęta zwane **wektorami** (najczęściej stawonogi, takie jak kleszcze i komary) podczas ukłucia | **Borelioza** i **kleszczowe zapalenie mózgu – KZM** (kleszcze); **malaria** (komary w strefie tropikalnej) | Długie nogawki i jasne ubranie w lesie oraz na łące, preparaty odstraszające (repelenty), dokładne oglądanie ciała po powrocie, szybkie usunięcie kleszcza pęsetą, szczepienie przeciw KZM, moskitiery w tropikach |

```callout
kind: zapamietaj
title: Dwie różne choroby od kleszcza!
text: 'Kleszcze w Polsce przenoszą m.in. dwie zupełnie różne choroby: **boreliozę** (wywoływaną przez **bakterie** – nie ma na nią szczepionki, ale leczy się ją antybiotykami; częstym wczesnym objawem jest powiększające się zaczerwienienie, tzw. rumień wędrujący) oraz **kleszczowe zapalenie mózgu – KZM** (wywoływane przez **wirusa** – nie ma na nie leku przyczynowego, ale istnieje bardzo skuteczna **szczepionka**!).'
```

## Profilaktyka chorób przenoszonych drogą płciową

Część chorób zakaźnych – wywoływanych przez wirusy (np. **HIV, HPV, WZW B**) oraz bakterie (np. kiła, chlamydioza) – przenosi się przez bliskie kontakty seksualne, podczas których dochodzi do zetknięcia błon śluzowych i płynów ustrojowych. Wiele z nich przez długi czas **nie daje wyraźnych objawów**, dlatego osoba zakażona może nawet nie wiedzieć, że przenosi patogen.

Rozmowa o ich profilaktyce to zwykła, rzeczowa część troski o zdrowie – dokładnie taka sama jak wiedza o kleszczach czy myciu rąk. Jak wygląda skuteczna ochrona?

```steps
title: Cztery filary profilaktyki chorób przenoszonych drogą płciową
steps:
  - icon: 🧭
    title: '1. Wiedza i odpowiedzialne decyzje'
    text: 'Dojrzałe podejście do relacji, brak ulegania presji otoczenia, szacunek dla własnych granic i unikanie ryzykownych, przypadkowych kontaktów znacząco ograniczają ryzyko zakażenia.'
  - icon: 💉
    title: '2. Szczepienia ochronne (HPV i WZW B)'
    text: 'Przed niektórymi groźnymi wirusami można zabezpieczyć się z dużym wyprzedzeniem! Szczepienie przeciw **WZW B** otrzymuje się już w niemowlęctwie, a bezpłatne szczepienie przeciw **HPV** (wirusowi brodawczaka ludzkiego) jest zalecane zarówno dziewczętom, jak i chłopcom w wieku nastoletnim.'
  - icon: 🛡️
    title: '3. Ochrona barierowa'
    text: 'W dorosłym życiu konsekwentne stosowanie środków barierowych (prezerwatyw) znacząco zmniejsza ryzyko przeniesienia HIV oraz większości innych zakażeń drogą płciową.'
  - icon: 🩺
    title: '4. Regularne badania i wczesna konsultacja lekarska'
    text: 'Jeśli wystąpią niepokojące objawy albo ryzykowna sytuacja, warto bez wstydu wykonać badania profilaktyczne (wiele punktów oferuje je bezpłatnie i anonimowo) i skonsultować się z lekarzem – wczesne leczenie chroni zdrowie własne i innych.'
done: Rozumiem zasady profilaktyki
```

```callout
kind: ciekawostka
title: Szczepionka, która chroni przed rakiem
text: 'Wirus **HPV** jest główną przyczyną raka szyjki macicy oraz części innych nowotworów u kobiet i mężczyzn. Szczepionka przeciw HPV daje układowi odpornościowemu tarczę ochronną jeszcze przed pierwszym kontaktem z wirusem – dlatego najlepiej przyjąć ją właśnie w młodym wieku.'
```

## Poćwicz w praktyce

Sprawdź, jaki typ patogenu wywołuje wybrane choroby – i czy zadziała na nie antybiotyk!

```flashcards
title: Fiszki – wirus, bakteria, grzyb czy pasożyt?
cards:
  - { front: 'Grypa i COVID-19', back: '**Wirusy** (droga kropelkowa). Antybiotyk NIE działa! Pomagają szczepienia, odpoczynek i izolacja.' }
  - { front: 'Borelioza', back: '**Bakteria** przenoszona przez kleszcze (droga wektorowa). Można ją skutecznie leczyć **antybiotykiem**.' }
  - { front: 'Kleszczowe zapalenie mózgu (KZM)', back: '**Wirus** przenoszony przez kleszcze (droga wektorowa). Antybiotyk NIE działa – chroni **szczepionka** przeciw KZM!' }
  - { front: 'Salmonelloza', back: '**Bakterie** z rodzaju Salmonella (droga pokarmowa, np. surowe jaja i niedogotowane mięso).' }
  - { front: 'Grzybica stóp', back: '**Grzyby** chorobotwórcze (droga kontaktowa – np. chodzenie boso po mokrej podłodze na basenie). Leczy się ją lekami przeciwgrzybiczymi.' }
  - { front: 'Malaria i owsica', back: '**Pasożyty**: malarię wywołuje protist przenoszony przez komary (droga wektorowa), a owsicę – nicień (droga pokarmowa / brudne ręce).' }
```

Dopasuj każdą chorobę zakaźną do właściwej drogi zakażenia.

```match
title: Choroba i jej droga zakażenia
pairs:
  - { left: 'grypa i ospa wietrzna', right: 'droga kropelkowa' }
  - { left: 'salmonelloza i WZW A', right: 'droga pokarmowa' }
  - { left: 'grzybica stóp i świerzb', right: 'droga kontaktowa' }
  - { left: 'WZW B i WZW C', right: 'droga przez krew' }
  - { left: 'borelioza i malaria', right: 'droga wektorowa (przez stawonogi)' }
```

```reveal
title: Sytuacja z wycieczki – kleszcz na skórze
prompt: 'Po powrocie z popołudniowego spaceru w lesie zauważasz kleszcza wbitego w skórę łydki. Ktoś radzi, żeby posmarować go masłem albo kremem, żeby „sam wyszedł”. Dlaczego to bardzo zły pomysł i jak należy postąpić prawidłowo?'
hint: 'Pomyśl, co robi duszący się kleszcz, gdy posmaruje się go tłuszczem.'
answer: 'Smarowanie kleszcza masłem, kremem czy alkoholem zatyka jego otwory oddechowe. Duszący się kleszcz wymiotuje wtedy treścią jelitową prosto do ranki, co **gwałtownie zwiększa ryzyko zakażenia** boreliozą lub KZM! Prawidłowy sposób to chwycenie kleszcza cienką pęsetą (lub specjalnym przyrządem z apteki) jak najbliżej skóry i wyciągnięcie go jednym pewnym ruchem pionowo w górę, a następnie odkażenie miejsca ukłucia i obserwowanie skóry przez kilka tygodni.'
```

## Sprawdź się

```quiz
title: Pięć pytań o chorobach zakaźnych i profilaktyce
questions:
  - question: Którą z poniższych chorób lekarz może skutecznie leczyć antybiotykiem?
    options:
      - { text: 'anginę paciorkowcową lub boreliozę (choroby bakteryjne)', correct: true }
      - { text: 'grypę (chorobę wirusową)', feedback: 'Grypę wywołują wirusy, na które antybiotyki w ogóle nie działają.' }
      - { text: 'COVID-19 (chorobę wirusową)', feedback: 'COVID-19 wywołuje koronawirus – antybiotyki działają wyłącznie na bakterie.' }
      - { text: 'grzybicę stóp (chorobę grzybiczą)', feedback: 'Grzybicę leczy się lekami przeciwgrzybiczymi, a nie antybiotykami.' }
  - question: Jaką drogą zakażenia przenoszą się borelioza, kleszczowe zapalenie mózgu (KZM) oraz malaria?
    options:
      - { text: 'drogą wektorową (przez stawonogi – kleszcze lub komary)', correct: true }
      - { text: 'drogą kropelkową', feedback: 'Te choroby nie przenoszą się przez kaszel ani kichanie.' }
      - { text: 'drogą pokarmową', feedback: 'Przenoszą je zwierzęta będące wektorami, czyli głównie kleszcze i komary.' }
  - question: Jakie codzienne nawyki najlepiej przerywają łańcuch zakażenia drogą pokarmową (np. salmonellozy i WZW A)?
    options:
      - { text: 'Mycie rąk po toalecie i przed jedzeniem, mycie owoców i warzyw oraz właściwa obróbka termiczna mięsa i jaj.', correct: true }
      - { text: 'Noszenie długich spodni w lesie i używanie repelentów.', feedback: 'To ochrona przed drogą wektorową (kleszczami i komarami).' }
      - { text: 'Zakładanie klapek pod prysznicem na basenie.', feedback: 'Klapki chronią przed drogą kontaktową (np. grzybicą stóp).' }
  - question: Dlaczego narzędzia w gabinetach medycznych, kosmetycznych i studiach tatuażu muszą być jednorazowe albo dokładnie sterylizowane?
    options:
      - { text: 'Ponieważ chroni to przed zakażeniem chorobami przenoszonymi przez krew, takimi jak WZW B, WZW C i HIV.', correct: true }
      - { text: 'Ponieważ zapobiega to zakażeniu grypą i odrą.', feedback: 'Grypa i odra przenoszą się drogą kropelkową, a nie przez narzędzia mające kontakt z krwią.' }
      - { text: 'Wyłącznie ze względów estetycznych.', feedback: 'Sterylność narzędzi to kluczowa bariera przed groźnymi wirusami przenoszonymi przez krew.' }
  - question: Które działania należą do profilaktyki chorób przenoszonych drogą płciową? Zaznacz wszystkie poprawne odpowiedzi.
    multiple: true
    options:
      - { text: 'Szczepienia ochronne przeciw HPV i WZW B.', correct: true }
      - { text: 'Odpowiedzialne decyzje, unikanie ryzykownych kontaktów oraz ochrona barierowa.', correct: true }
      - { text: 'Wykonywanie badań profilaktycznych i konsultacja z lekarzem w razie wątpliwości.', correct: true }
      - { text: 'Przyjmowanie antybiotyków „na zapas” bez konsultacji z lekarzem.', feedback: 'Branie antybiotyków bez wskazań lekarskich nie chroni przed zakażeniami wirusowymi i szkodzi zdrowiu.' }
```

## Podsumowanie

- Choroby zakaźne wywołują cztery grupy czynników chorobotwórczych: **wirusy, bakterie, grzyby i pasożyty**; **antybiotyki działają wyłącznie na bakterie**.
- Patogeny szerzą się **pięcioma drogami zakażenia**: **kropelkową** (grypa, COVID-19, ospa wietrzna, gruźlica), **pokarmową** (salmonelloza, WZW A), **kontaktową** (grzybica, świerzb, tężec), **przez krew** (WZW B, WZW C, HIV) i **wektorową** (borelioza i KZM od kleszczy, malaria od komarów).
- Każdej drodze zakażenia można skutecznie zapobiegać przez odpowiednie nawyki higieniczne, sterylność narzędzi, ochronę przed stawonogami i szczepienia.
- Skuteczna profilaktyka **chorób przenoszonych drogą płciową** opiera się na rzetelnej wiedzy, odpowiedzialnych wyborach, **szczepieniach (HPV, WZW B)**, ochronie barierowej oraz badaniach profilaktycznych.
