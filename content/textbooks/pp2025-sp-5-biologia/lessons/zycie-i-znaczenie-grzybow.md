---
title: "Jak żyją grzyby i do czego są potrzebne?"
requirements: ["II.5.4", "II.5.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jak grzyby zdobywają pokarm,'
  - 'opiszesz oddychanie grzybów i fermentację drożdży,'
  - 'przedstawisz znaczenie grzybów w przyrodzie, w tym mikoryzę i porosty,'
  - 'podasz przykłady korzyści i szkód, jakie grzyby przynoszą człowiekowi.'
keywords: [cudzożywność, rozkład szczątków, pasożyt, mikoryza, porost, oddychanie tlenowe, fermentacja, drożdże, penicylina, muchomor sromotnikowy, grzybica, skala porostowa]
---

## Grzyb najpierw trawi, potem je

Grzyb nie ma ust ani żołądka. Nie ma też chloroplastów, więc sam nie wytworzy pokarmu. Jak w takim razie się odżywia?

Strzępki grzyba wydzielają na zewnątrz **soki trawienne**. Rozkładają one pokarm wokół strzępek na drobne, rozpuszczone w wodzie cząstki. Dopiero wtedy strzępki **wchłaniają** te cząstki **całą swoją powierzchnią**.

Dlatego grzyb zawsze rośnie w swoim pokarmie albo na nim: w ściółce, w drewnie, w chlebie. Cienkie i długie strzępki mają dużą powierzchnię – mogą wchłonąć dużo pokarmu.

Grzyby zdobywają pokarm na trzy sposoby:

- **rozkładają martwe szczątki** – opadłe liście, drewno, resztki jedzenia (pieczarka, pleśnie),
- **pasożytują** – żyją kosztem żywego organizmu i mu szkodzą (huba na żywym drzewie, mączniak na liściach, grzyby wywołujące grzybicę skóry),
- **współżyją z innymi organizmami** i obie strony na tym korzystają (mikoryza, porosty).

## Grzyb i drzewo – mikoryza

Grzybiarze wiedzą, że koźlarza szuka się pod brzozami, a maślaka – pod sosnami. To nie przypadek.

```scene
model: biologia/budowa-grzybow
title: 'Mikoryza – współpraca grzyba z drzewem'
caption: 'Schemat, nie w skali. W prawdziwym lesie strzępki oplatają tysiące najcieńszych korzeni.'
height: 480
start: steps
params: { widok: kapeluszowy, mikoryza: false, koniec: false }
controls:
  - { id: mikoryza, label: Pokaż korzenie drzewa, type: toggle, value: false }
steps:
  - title: Grzybnia w ziemi
    text: 'Grzybnia rozrasta się w ziemi na wiele metrów. Jej strzępki są dużo cieńsze od najcieńszych korzeni.'
    focus: grzybnia
    state: { mikoryza: false }
  - title: Strzępki na korzeniach
    text: 'Strzępki oplatają korzenie drzewa jak gruba skarpetka. Taką współpracę grzyba z korzeniami rośliny nazywamy **mikoryzą**.'
    focus: korzenie
    state: { mikoryza: true }
  - title: Co dostaje drzewo?
    text: 'Grzybnia sięga tam, gdzie korzenie nie dotrą. Pobiera **wodę i sole mineralne** i przekazuje je drzewu.'
    focus: wymiana
    state: { mikoryza: true }
  - title: Co dostaje grzyb?
    text: 'Drzewo oddaje grzybowi część **cukrów** wytworzonych w fotosyntezie. Obie strony na tym korzystają.'
    focus: wymiana
    state: { mikoryza: true }
parts:
  - id: grzybnia
    name: Grzybnia
    text: 'Strzępki grzyba w glebie. Wchłaniają wodę i sole mineralne.'
  - id: korzenie
    name: Korzenie drzewa
    text: 'Najcieńsze korzenie oplecione strzępkami grzyba.'
  - id: wymiana
    name: Wymiana
    text: 'Woda i sole mineralne płyną od grzyba do drzewa, a cukry – od drzewa do grzyba.'
  - id: kapelusz
    name: Owocnik
    text: 'Owocnik grzyba mikoryzowego, np. koźlarza pod brzozą.'
```

Mikoryzę tworzy prawie każde drzewo w naszych lasach. Wiele z nich bez swoich grzybów rośnie słabo albo wcale.

Tak samo współpracują grzyb i glon w **poroście**. Grzyb daje glonowi wodę, sole mineralne i schronienie przed wyschnięciem. Glon daje grzybowi cukry z fotosyntezy.

## Jak grzyby oddychają?

Większość grzybów oddycha **tlenowo** – tak jak my. W strzępkach tlen pomaga uwolnić energię z cukrów.

Drożdże potrafią też żyć bez tlenu. Rozkładają wtedy cukier na alkohol i dwutlenek węgla. Ten sposób uwalniania energii to **fermentacja**.

$$
\text{cukier} \xrightarrow{\text{drożdże, bez tlenu}} \text{alkohol} + \text{dwutlenek węgla} + \text{energia}
$$

Fermentację wykorzystują piekarze. Bąbelki dwutlenku węgla spulchniają ciasto. To ten sam gaz, który w doświadczeniu z lekcji [Jak pracuje biolog?](/lekcja/pp2025-sp-5-biologia/jak-pracuje-biolog) nadmuchał balonik. Alkohol odparowuje podczas pieczenia.

## Grzyby w przyrodzie

```steps
title: 'Co robią grzyby w przyrodzie?'
steps:
  - icon: 🪵
    title: 'Rozkładają drewno i liście'
    text: 'Grzyby jako jedne z nielicznych organizmów potrafią rozłożyć twarde drewno. Razem z bakteriami zamieniają szczątki w sole mineralne dla roślin.'
  - icon: 🌳
    title: 'Żywią drzewa'
    text: 'Dzięki mikoryzie drzewa dostają więcej wody i soli mineralnych.'
  - icon: 🪨
    title: 'Zasiedlają skały'
    text: 'Porosty jako pierwsze rosną na nagich skałach. Powoli je kruszą, a ze szczątków porostów powstaje cienka warstwa gleby.'
  - icon: 🐿️
    title: 'Są pokarmem'
    text: 'Grzybami żywią się ślimaki, owady i dziki. Wiewiórki suszą grzyby na gałęziach na zimę. Renifery zimą wygrzebują spod śniegu porosty.'
  - icon: 🍃
    title: 'Wywołują choroby'
    text: 'Grzyby pasożytnicze atakują rośliny i zwierzęta. Wiatr łatwiej przewraca drzewo osłabione przez grzyba.'
done: 'Rozumiem'
```

## Grzyby a człowiek

| korzyści | szkody |
|---|---|
| jadalne owocniki: borowik, kurka, pieczarka z upraw | zatrucia grzybami trującymi, np. muchomorem sromotnikowym |
| drożdże w piekarni – chleb i ciasta | pleśń psuje jedzenie, niektóre pleśnie wytwarzają trucizny |
| sery pleśniowe, np. camembert | grzybice skóry i paznokci |
| leki: **penicylina** – pierwszy antybiotyk – z pleśni pędzlaka | choroby roślin uprawnych, np. mączniak i rdza zbóż |
| | niszczenie drewnianych belek w wilgotnych budynkach |

```callout
kind: ciekawostka
title: 'Pleśń, która ratuje życie'
text: 'W 1928 roku Aleksander Fleming zauważył, że na szalce – płaskim szklanym naczyniu – z hodowlą bakterii wyrosła pleśń. Wokół niej bakterie nie rosły. Pleśnią był pędzlak, a substancję, która niszczyła bakterie, nazwano **penicyliną**. To był pierwszy antybiotyk.'
```

```callout
kind: uwaga
title: 'Bezpieczne grzybobranie'
text: 'Zbieraj grzyby tylko z dorosłym, który dobrze je zna. Grzybów nieznanych nie zrywaj i nie próbuj – nawet kawałka. Najgroźniejszy jest **muchomor sromotnikowy**: młody bywa mylony z pieczarką. Objawy zatrucia pojawiają się dopiero po wielu godzinach, gdy trucizna już niszczy wątrobę.'
```

```callout
kind: wskazowka
title: 'Spleśniały chleb – do kosza w całości'
text: 'Plamy to tylko widoczna część pleśni – zarodnie na powierzchni. Strzępki wrastają głęboko w miękki chleb, choć ich nie widać. Dlatego nie wystarczy odkroić plamy – spleśniały chleb trzeba wyrzucić.'
```

## Porosty – strażnicy czystego powietrza

Porost nie ma korzeni. Wodę chłonie z deszczu i mgły całą plechą – razem ze wszystkim, co jest w tej wodzie rozpuszczone. Gdy w powietrzu jest dużo **dwutlenku siarki** – trującego gazu z kominów i spalin – porosty chorują i giną.

Najbardziej wrażliwe są porosty **krzaczkowate**, mniej – **listkowate**, a najodporniejsze – płaskie **skorupiaste**. Dlatego po porostach na korze drzew można ocenić czystość powietrza. Służy do tego **skala porostowa**.

```scene
model: biologia/porosty-i-miasto
title: 'Co porosty mówią o powietrzu?'
caption: 'Stężenie dwutlenku siarki na suwaku jest w umownej skali, bez jednostek. Skala porostowa jest uproszczona, a liczba plech na korze – przykładowa.'
height: 460
start: steps
params: { widok: porosty, so2: 5 }
controls:
  - { id: so2, label: Dwutlenek siarki w powietrzu, type: slider, min: 0, max: 100, step: 1, value: 5 }
steps:
  - title: Czyste powietrze
    text: 'Kora drzewa w lesie, daleko od dróg i kominów. Rosną tu porosty **krzaczkowate**, **listkowate** i **skorupiaste**.'
    state: { so2: 5 }
  - title: Krzaczkowate giną pierwsze
    text: 'Trochę więcej dwutlenku siarki – i krzaczkowate znikają. Mają najbardziej rozgałęzioną plechę, więc chłoną najwięcej wody z zanieczyszczeniami.'
    state: { so2: 30 }
  - title: Zostają skorupiaste
    text: 'Przy silnym zanieczyszczeniu na korze trzymają się już tylko płaskie **skorupiaste**.'
    state: { so2: 65 }
  - title: Pustynia porostowa
    text: 'Przy bardzo zanieczyszczonym powietrzu nie ma żadnych porostów. To **pustynia porostowa**. Przesuń suwak i sprawdź, w jakiej kolejności znikają porosty.'
    state: { so2: 95 }
parts:
  - id: krzaczkowate
    name: Porosty krzaczkowate
    text: 'Rozgałęzione, często zwisające z gałęzi. Rosną tylko przy bardzo czystym powietrzu.'
  - id: listkowate
    name: Porosty listkowate
    text: 'Plecha z płatów o odstających brzegach, np. pomarańczowy złotorost ścienny.'
  - id: skorupiaste
    name: Porosty skorupiaste
    text: 'Płaskie skorupki ściśle przylegające do kory. Wytrzymują najwięcej zanieczyszczeń.'
  - id: skala
    name: Skala porostowa
    text: 'O czystości powietrza mówi najbardziej wrażliwy porost, który jeszcze rośnie w danym miejscu.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o życie i znaczenie grzybów'
questions:
  - question: 'Jak grzyby pobierają pokarm?'
    options:
      - text: 'Wydzielają na zewnątrz soki trawienne, a potem wchłaniają rozłożony pokarm całą powierzchnią strzępek.'
        correct: true
      - text: 'Wytwarzają go w fotosyntezie.'
        feedback: 'Grzyby nie mają chloroplastów – są cudzożywne.'
      - text: 'Połykają kawałki pokarmu.'
        feedback: 'Grzyby nie mają ust ani żołądka. Trawią pokarm na zewnątrz strzępek.'
  - question: 'Na czym polega mikoryza?'
    options:
      - text: 'Grzyb daje drzewu wodę i sole mineralne, a drzewo grzybowi – cukry.'
        correct: true
      - text: 'Grzyb niszczy korzenie drzewa.'
        feedback: 'Tak robią grzyby pasożytnicze. W mikoryzie obie strony korzystają.'
      - text: 'Drzewo zjada grzybnię.'
        feedback: 'Drzewo jest samożywne – wymienia się z grzybem substancjami, a nie zjada go.'
  - question: 'Co powstaje, gdy drożdże fermentują cukier?'
    options:
      - text: 'alkohol i dwutlenek węgla'
        correct: true
      - text: 'tlen i woda'
        feedback: 'Tlen powstaje w fotosyntezie, a drożdże jej nie prowadzą.'
      - text: 'skrobia'
        feedback: 'Fermentacja rozkłada cukier – nic nie gromadzi.'
  - question: 'Zaznacz wszystkie przykłady korzyści, jakie człowiek ma z grzybów.'
    multiple: true
    options:
      - text: 'penicylina z pleśni pędzlaka'
        correct: true
      - text: 'pulchny chleb dzięki drożdżom'
        correct: true
      - text: 'jadalne owocniki, np. borowika'
        correct: true
      - text: 'grzybica stóp'
        feedback: 'Grzybica to choroba wywołana przez grzyby – to szkoda, nie korzyść.'
  - question: 'Na korze drzew w parku rosną tylko płaskie, skorupiaste porosty. Co to mówi o powietrzu?'
    options:
      - text: 'Powietrze jest dość mocno zanieczyszczone.'
        correct: true
      - text: 'Powietrze jest bardzo czyste.'
        feedback: 'Przy bardzo czystym powietrzu rosłyby też porosty krzaczkowate i listkowate.'
      - text: 'Porosty nic nie mówią o powietrzu.'
        feedback: 'Porosty chłoną wodę z deszczu razem z zanieczyszczeniami – są wskaźnikiem czystości powietrza.'
```

## Podsumowanie

- Grzyby są **cudzożywne**: wydzielają soki trawienne na zewnątrz i wchłaniają rozłożony pokarm całą powierzchnią strzępek.
- Grzyby rozkładają martwe szczątki, pasożytują albo współżyją z innymi organizmami – z drzewami w **mikoryzie**, z glonami w **porostach**.
- Większość grzybów oddycha **tlenowo**. Drożdże bez tlenu prowadzą **fermentację** – z cukru powstają alkohol i dwutlenek węgla.
- W przyrodzie grzyby rozkładają drewno i liście, żywią drzewa, zasiedlają skały i są pokarmem dla zwierząt.
- Człowiekowi grzyby dają żywność, drożdże, sery i **penicylinę**, ale też wywołują zatrucia, grzybice i choroby roślin. **Porosty** są wskaźnikiem czystości powietrza.
