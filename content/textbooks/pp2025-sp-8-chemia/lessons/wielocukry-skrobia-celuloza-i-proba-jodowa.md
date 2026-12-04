---
title: "Laboratorium: skrobia, celuloza i wykrywanie skrobi jodem"
requirements: ["X.7", "X.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są wielocukry (polisacharydy) i dlaczego skrobia oraz celuloza mają wspólny wzór sumaryczny $(\text{C}_6\text{H}_{10}\text{O}_5)_n$,'
  - 'wytłumaczysz, dlaczego mimo identycznego wzoru skrobia jest pożywna i tworzy kleik, a celulozy człowiek nie trawi,'
  - 'porównasz właściwości, rolę biologiczną i zastosowania skrobi oraz celulozy,'
  - 'zaprojektujesz i opiszesz doświadczenie wykrywające skrobię w produktach spożywczych za pomocą roztworu jodu w wodnym roztworze jodku potasu ($\text{KI}$).'
keywords: [wielocukry, polisacharydy, skrobia, celuloza, kleik skrobiowy, błonnik, płyn Lugola, próba jodowa, jodek potasu]
---

## Ziemniak na talerzu i kartka w zeszycie

Połóż w wyobraźni obok siebie ugotowanego ziemniaka i zwykłą, białą kartkę z zeszytu. Wydaje się, że nie mają ze sobą nic wspólnego – ziemniak daje energię na całe popołudnie, a papieru albo źdźbła trawy człowiek w ogóle nie strawi.

A jednak chemik zapisuje główny składnik odżywczy ziemniaka (**skrobię**) oraz główny budulec kartki papieru (**celulozę**) dokładnie tym samym wzorem sumarycznym: $(\text{C}_6\text{H}_{10}\text{O}_5)_n$. Oba związki powstają z tej samej cegiełki, którą znasz z poprzedniej lekcji o [cukrach prostych i dwucukrach](/lekcja/pp2025-sp-8-chemia/cukry-proste-i-dwucukry) – z cząsteczek **glukozy**.

Jak to możliwe, że te same klocki tworzą raz miękkie, pożywne purée, a innym razem twardy pień dębu i sztywną kartkę papieru? Aby rozwikłać tę zagadkę, zajrzyjmy w głąb cząsteczek wielocukrów, a potem sprawdźmy je w laboratorium!

## Co to są wielocukry i skąd bierze się ich wzór?

Glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) to pojedynczy pierścień – mały, słodki cukier prosty. Gdy połączą się dwie takie cegiełki (glukoza i fruktoza), powstaje dwucukier – sacharoza ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$). Rośliny potrafią jednak iść znacznie dalej i spinać ze sobą **setki, a nawet tysiące cząsteczek glukozy** w jeden olbrzymi łańcuch. Tak właśnie powstają **wielocukry**.

```callout
kind: definicja
title: Wielocukry (polisacharydy)
text: '**Wielocukry (polisacharydy)** to wielkocząsteczkowe węglowodany zbudowane z setek lub tysięcy połączonych ze sobą reszt cukrów prostych – w przypadku skrobi i celulozy są to reszty **glukozy**. Ich wspólny wzór sumaryczny zapisujemy jako $(\text{C}_6\text{H}_{10}\text{O}_5)_n$, gdzie litera $n$ oznacza bardzo dużą liczbę powtarzających się ogniw (od kilkuset do kilku tysięcy).'
```

Dlaczego jednak w tym wzorze znika część atomów wodoru i tlenu? Przecież wolna glukoza ma wzór $\text{C}_6\text{H}_{12}\text{O}_6$, a w wielocukrze powtarza się fragment $\text{C}_6\text{H}_{10}\text{O}_5$. Zobaczmy to dokładnie krok po kroku!

```derivation
title: Skąd bierze się wzór wielocukru?
task: 'n\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow\ ?'
idea: 'Gdy wiele cząsteczek glukozy spina się w długi łańcuch, przy każdym nowym połączeniu odłącza się jedna cząsteczka wody ($\text{H}_2\text{O}$). W przeliczeniu na powtarzające się ogniwo łańcucha od wzoru glukozy odejmujemy więc $2$ atomy wodoru i $1$ atom tlenu.'
steps:
  - eq: '\text{C}_6\text{H}_{12}\text{O}_6'
    op: 'Odłączamy po jednej cząsteczce wody ($\text{H}_2\text{O}$) z każdego ogniwa'
    why: 'Aby dwie sąsiednie cząsteczki glukozy spięły się trwałym mostkiem tlenowym ($-\text{O}-$), jedna z nich oddaje grupę $-\text{OH}$, a druga atom $-\text{H}$ z własnej grupy $-\text{OH}$. Z tych fragmentów powstaje cząsteczka $\text{H}_2\text{O}$.'
  - eq: '\text{C: } 6,\quad \text{H: } 12 - 2 = 10,\quad \text{O: } 6 - 1 = 5 \implies \text{reszta } \text{C}_6\text{H}_{10}\text{O}_5'
    op: 'Spinamy w ten sposób bardzo dużą liczbę $n$ ogniw glukozowych'
    why: 'Dokładnie rzecz biorąc, w otwartym łańcuchu z $n$ cząsteczek glukozy powstaje $n - 1$ cząsteczek wody, a na obu końcach łańcucha pozostają pojedyncze grupy $-\text{H}$ i $-\text{OH}$. Ponieważ w skrobi i celulozie $n$ wynosi setki lub tysiące, pomijamy te końce w zapisie $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ i zapisujemy uproszczone równanie z $n\,\text{H}_2\text{O}$, w którym bilans atomów dokładnie się zgadza.'
  - eq: 'n\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow (\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O}'
final: 'n\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow (\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O}'
result: 'Każde ogniwo w łańcuchu skrobi i celulozy to reszta glukozowa $\text{C}_6\text{H}_{10}\text{O}_5$, czyli glukoza „pomniejszona” o jedną cząsteczkę wody.'
```

```callout
kind: uwaga
title: Cukry, które wcale nie są słodkie!
text: 'Słowo „cukier” kojarzy się ze słodkim smakiem, ale w chemii **cukry (węglowodany)** to cała rodzina związków o wspólnej budowie z atomów $\text{C}$, $\text{H}$ i $\text{O}$. Małe cząsteczki glukozy, fruktozy i sacharozy łatwo rozpuszczają się w ślinie i pasują do receptorów smaku słodkiego na języku. Olbrzymie łańcuchy **skrobi i celulozy** nie mieszczą się w tych receptorach – dlatego oba wielocukry są zupełnie pozbawione słodkiego smaku!'
```

## Dlaczego ten sam wzór daje tak różne substancje?

Skoro i skrobia, i celuloza składają się z identycznych ogniw $\text{C}_6\text{H}_{10}\text{O}_5$, gdzie kryje się tajemnica ich odmiennych właściwości? Odpowiedź leży w **przestrzennym sposobie połączenia ogniw glukozy** – czyli w tym, pod jakim kątem kolejne pierścienie glukozy są ze sobą spięte!

```steps
title: Dwa różne łańcuchy z tych samych klocków
steps:
  - icon: 🌀
    title: Skrobia – skręcone spirale i rozgałęzienia
    text: 'W skrobi kolejne ogniwa glukozy są zorientowane w tę samą stronę i łączą się pod łagodnym kątem. Dzięki temu łańcuch naturalnie zwija się w **spiralę (helisę)**, a część cząsteczek skrobi tworzy dodatkowo boczne **rozgałęzienia**.'
  - icon: ✂️
    title: Dlaczego człowiek trawi skrobię?
    text: 'Enzymy trawienne w ludzkiej ślinie i w jelicie cienkim działają jak precyzyjne nożyczki molekularne – ich kształt idealnie pasuje do wiązań między ogniwami skrobi. Enzymy tną długą spiralę z powrotem na pojedyncze cząsteczki **glukozy**, które trafiają do krwi i dostarczają komórkom energii.'
  - icon: 📏
    title: Celuloza – idealnie proste, sztywne nici
    text: 'W celulozie co drugie ogniwo glukozy jest obrócone o $180^\circ$ względem poprzedniego. Łańcuch nie skręca się w spiralę – jest **idealnie prosty, nierozgałęziony i sztywny**. Tysiące takich prostych nici układają się ciasno obok siebie jak belki i spinają w niezwykle wytrzymałe **włókna**.'
  - icon: 🧱
    title: Dlaczego celulozy nie trawimy – i po co nam błonnik?
    text: 'Ludzkie enzymy trawienne nie pasują do „odwróconego” połączenia w celulozie, więc nie potrafią jej pociąć na glukozę. Celuloza przechodzi przez układ pokarmowy niestrawiona jako **błonnik pokarmowy**: chłonie wodę, zwiększa objętość treści pokarmowej i pobudza jelita do sprawnej pracy. A u roślin te same sztywne włókna budują mocne **ściany komórkowe**, utrzymujące łodygi i potężne pnie drzew!'
done: Teraz wiesz, skąd bierze się różnica między ziemniakiem a kartką papieru!
```

```callout
kind: ciekawostka
title: Domowy test enzymów w ustach i sekret krów
text: 'Jeśli przez minutę dokładnie żujesz kawałek zwykłego, niesłodkiego chleba albo bułki, po chwili poczujesz lekko **słodkawy smak**. To nie złudzenie! Enzym zawarty w ślinie (amylaza ślinowa) zaczyna ciąć długie, niesłodkie łańcuchy skrobi na krótsze, słodkie fragmenty cukrowe. A dlaczego krowy i owce potrafią czerpać energię z trawy bogatej w celulozę? Same też nie produkują odpowiednich enzymów – robią to za nie miliardy pożytecznych bakterii żyjących w ich wielokomorowym żołądku!'
```

## Porównanie skrobi i celulozy

Zestawmy obok siebie najważniejsze właściwości fizyczne, role biologiczne i codzienne zastosowania obu wielocukrów. Zwróć szczególną uwagę na ich zachowanie w zimnej i gorącej wodzie!

| Cecha | Skrobia | Celuloza |
| --- | --- | --- |
| Wzór sumaryczny | $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ | $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ |
| Budowa łańcuchów | łańcuchy skręcone w **spiralę (helisę)** oraz rozgałęzione | łańcuchy **proste, nierozgałęzione**, zbite w twarde **włókna** |
| Wygląd i stan skupienia | biały, sypki proszek (złożony z mikroskopijnych ziarenek) | białe, włókniste ciało stałe (np. czysta bawełna, wata) |
| Smak i zapach | bez smaku (nie jest słodka) i bez zapachu | bez smaku i bez zapachu |
| Zachowanie w zimnej wodzie | **nie rozpuszcza się** – tworzy mętną zawiesinę, która opada na dno | **nie rozpuszcza się** (włókna tylko nasiąkają wodą) |
| Zachowanie w gorącej wodzie | ziarenka pękają, woda wnika między łańcuchy – powstaje gęsty, półprzezroczysty **kleik skrobiowy** (koloid) | **nie rozpuszcza się** i nie tworzy kleiku (włókna są zbyt ciasno spięte) |
| Trawienie przez człowieka | **trawiona** do glukozy (ważne źródło energii) | **nietrawiona** – działa jako **błonnik pokarmowy** wspomagający jelita |
| Rola u roślin | **materiał zapasowy** (magazyn energii) w bulwach, nasionach i ziarnach | **materiał budulcowy** – tworzy sztywne ściany komórkowe roślin |
| Występowanie | ziemniaki, ziarna zbóż (pszenica, żyto, kukurydza), ryż, kasze, mąka, pieczywo, makaron | drewno (ok. 50% masy), włókna bawełny (niemal czysta celuloza) i lnu, warzywa, owoce, pełne ziarna |
| Zastosowania | przemysł spożywczy (zagęszczanie kisieli, budyniów, sosów), krochmal do tkanin, kleje papiernicze, przemysł farmaceutyczny i kosmetyczny | produkcja papieru i tektury, tkanin naturalnych (bawełna, len), materiałów opatrunkowych (wata, gaza), płyt drewnopochodnych i włókien sztucznych |

## Laboratorium: jak wykryć skrobię w żywności?

W laboratorium chemicznym (a nawet w szkolnej pracowni) można w kilka sekund sprawdzić, które produkty ze sklepu naprawdę zawierają skrobię. Służy do tego słynna **próba jodowa** z użyciem **roztworu jodu ($\text{I}_2$) w wodnym roztworze jodku potasu ($\text{KI}$)**, znanego jako **płyn Lugola**.

Dlaczego nie używamy po prostu czystego jodu rozpuszczonego w zwykłej wodzie? Cząsteczki jodu ($\text{I}_2$) są niemal **nierozpuszczalne w samej wodzie** – na dnie naczynia zostałyby ciemne kryształki, a roztwór byłby bardzo słaby. Dopiero dodatek **jodku potasu ($\text{KI}$)** sprawia, że jod wiąże się z obecnymi w roztworze jonami jodkowymi i łatwo przechodzi do wody, tworząc trwałą, wyraźnie **brunatnopomarańczową (żółtobrunatną)** ciecz.

### Co naprawdę dzieje się z jodem i skrobią?

```scene
model: chemia/proba-jodowa-skrobia
title: Próba jodowa na spodeczku i w lupie
caption: 'Wybierz próbkę z tabeli doświadczenia i dodaj kroplę płynu Lugola (roztworu jodu w wodnym roztworze KI). Lupa pokazuje kilka cząsteczek – kształty są uproszczone i nie w skali.'
height: 500
markers: false
params: { probka: ziemniak, etap: 0, wniosek: true }
controls:
  - id: probka
    label: Próbka
    type: choice
    options:
      - { value: ziemniak, label: ziemniak }
      - { value: chleb, label: chleb }
      - { value: maka, label: mąka }
      - { value: ryz, label: ryż }
      - { value: jablko, label: jabłko }
      - { value: cukier, label: cukier }
      - { value: maslo, label: masło }
      - { value: bialko, label: białko jaja }
      - { value: twarog, label: twaróg }
      - { value: wata, label: wata }
      - { value: woda, label: woda (kontrola) }
steps:
  - title: Płyn Lugola na ziemniaku
    text: 'Na spodeczku plasterek ziemniaka, nad nim zakraplacz z żółtobrunatnym płynem Lugola. Naciśnij **Dodaj płyn Lugola** i obserwuj barwę kropli.'
    state: { probka: ziemniak, etap: 0, wniosek: true }
  - title: Barwa granatowoczarna
    text: 'Kropla ciemnieje do granatowoczarnej. Wynik jest dodatni: w ziemniaku jest skrobia.'
    state: { probka: ziemniak, etap: 1, wniosek: true }
    focus: plama
  - title: Jod we wnętrzu spirali
    text: 'W lupie łańcuch skrobi zwinięty w spiralę. Cząsteczki jodu wsuwają się do jej wnętrza i układają w rzędzie. Tak ułożony jod inaczej pochłania światło – dlatego widać granatową barwę.'
    state: { probka: ziemniak, etap: 1, wniosek: true }
    focus: jod
  - title: 'Wata: celuloza bez tunelu'
    text: 'Wata bawełniana to prawie czysta celuloza. Jej łańcuchy są proste i leżą ciasno obok siebie – jod nie ma gdzie się wsunąć. Barwa zostaje żółtobrunatna.'
    state: { probka: wata, etap: 1, wniosek: true }
    focus: celuloza
  - title: Próba kontrolna
    text: 'Na samej wodzie płyn Lugola zachowuje swoją wyjściową, żółtobrunatną barwę. Z nią porównujemy barwę na każdej próbce.'
    state: { probka: woda, etap: 1, wniosek: true }
    focus: plama
  - title: Twoja kolej
    text: 'Sprawdź kolejno pozostałe próbki z tabeli: chleb, mąkę, ryż, jabłko, cukier, masło, białko jaja i twaróg. Przed każdym naciśnięciem przycisku przewidź wynik.'
    state: { probka: jablko, etap: 0, wniosek: true }
parts:
  - id: probka
    name: Badana próbka
    text: 'Produkt z tabeli doświadczenia, na białym spodeczku – na białym tle łatwo porównać barwy.'
  - id: zakraplacz
    name: Płyn Lugola
    text: 'Roztwór jodu $\text{I}_2$ w wodnym roztworze jodku potasu $\text{KI}$. Ma barwę żółtobrunatną.'
  - id: plama
    name: Kropla na próbce
    text: 'Granatowoczarna – w próbce jest skrobia. Żółtobrunatna – skrobi nie ma.'
  - id: skrobia
    name: Łańcuch skrobi
    text: 'Reszty glukozy połączone w łańcuch zwinięty w spiralę. W jej wnętrzu jest wąski tunel.'
  - id: celuloza
    name: Łańcuchy celulozy
    text: 'Proste, nierozgałęzione łańcuchy; co drugie ogniwo jest obrócone. Leżą ciasno obok siebie – nie tworzą tunelu.'
  - id: jod
    name: Cząsteczki jodu
    text: 'Cząsteczka $\text{I}_2$ to dwa atomy jodu. W skrobi wsuwają się do wnętrza spirali, w innych próbkach zostają wolne.'
  - id: wynik
    name: Wynik próby
    text: 'Porównanie barwy przed i po dodaniu płynu Lugola oraz wniosek: wynik dodatni albo ujemny.'
```

Gdy kropla brunatnego płynu Lugola dotknie produktu ze skrobią, niemal natychmiast pojawia się intensywna, **ciemnogranatowa (granatowoczarna)** barwa. Skąd bierze się tak spektakularna zmiana koloru?

Pamiętasz, że łańcuchy skrobi zwijają się w **spiralę (helisę)**? Wnętrze takiej spirali tworzy mikroskopijny, pusty tunel o idealnej średnicy! Cząsteczki jodu **wślizgują się do środka tego spiralnego tunelu jak koraliki wkładane do cienkiej rurki**. Ustawione w równym rzędzie wewnątrz spirali skrobi zaczynają zupełnie inaczej pochłaniać światło – i dlatego nasze oczy widzą głęboki, ciemnogranatowy kolor!

A co się dzieje, gdy płyn Lugola wkroplisz na celulozę (np. czystą watę bawełnianą) albo do roztworu sacharozy? Celuloza składa się z **prostych, ciasnych nici bez spiralnego tunelu**, a małe cząsteczki sacharozy w ogóle nie tworzą długiego łańcucha. Jod nie ma gdzie się wsunąć – dlatego barwa pozostaje brunatnożółta!

### Projekt doświadczenia badawczego

**Problem badawczy:** Które z badanych produktów spożywczych zawierają skrobię?

**Hipoteza:** Produkty pochodzenia roślinnego bogate w mąkę, ziarna lub bulwy (ziemniak, chleb, mąka, ugotowany ryż) zawierają skrobię, więc pod wpływem roztworu jodu w wodnym roztworze $\text{KI}$ zabarwią się na ciemnogranatowo. Produkty złożone głównie z cukrów prostych i dwucukrów, tłuszczów lub białek (dojrzałe jabłko, cukier, masło, białko jaja, twaróg) nie zmienią barwy odczynnika na granatową.

**Sprzęt i odczynniki:**
- roztwór jodu ($\text{I}_2$) w wodnym roztworze jodku potasu ($\text{KI}$) – płyn Lugola w butelce z zakraplaczem (pipetą),
- białe spodeczki, szalki Petriego lub tacka ceramiczna i dwie czyste probówki,
- woda destylowana i niewielka ilość cukru (sacharozy) – do **próby kontrolnej**,
- próbki dziewięciu badanych produktów spożywczych: świeży plasterek ziemniaka, kawałek białego chleba, szczypta mąki pszennej zmieszana z odrobiną wody, łyżeczka ugotowanego ryżu, kawałek dojrzałego jabłka, kryształki cukru (sacharozy), porcja masła, odrobina białka jaja kurzego, łyżeczka naturalnego twarogu (opcjonalnie: kłębek czystej waty bawełnianej jako wzorzec celulozy),
- okulary ochronne, rękawiczki jednorazowe.

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: 🥽
    title: 1. Bezpieczeństwo na stanowisku
    text: 'Załóż okulary ochronne i rękawiczki. Roztwór jodu w $\text{KI}$ trwale barwi skórę i ubrania, a badanych produktów po zakończeniu doświadczenia **nie wolno jeść**.'
  - icon: 💧
    title: 2. Próba kontrolna (punkt odniesienia)
    text: 'Do pierwszej probówki wlej około $2\ \text{cm}^3$ czystej wody, a do drugiej tyle samo wodnego roztworu sacharozy (cukru). Dodaj po $2$–$3$ krople płynu Lugola i zapamiętaj ich wyjściową, żółtobrunatną barwę.'
  - icon: 🍽️
    title: 3. Ułożenie badanych produktów
    text: 'Na czystych, podpisanych spodeczkach lub na białej tacce rozłóż w odstępach niewielkie porcje wszystkich dziewięciu produktów: plasterek ziemniaka, chleb, mąkę z wodą, ugotowany ryż, dojrzałe jabłko, kryształki cukru, masło, białko jaja oraz twaróg.'
  - icon: 🧪
    title: 4. Wkraplanie odczynnika
    text: 'Na każdą próbkę nanieś pipetą $2$–$3$ krople brunatnego roztworu jodu w wodnym roztworze $\text{KI}$. Uważaj, aby końcówką zakraplacza nie dotykać żywności – nie przeniesiesz wtedy śladów skrobi z jednej próbki na drugą!'
  - icon: 🔍
    title: 5. Obserwacja barwy po kilkunastu sekundach
    text: 'Porównaj barwę kropli na każdym produkcie z barwą z próby kontrolnej i zanotuj wyniki w tabeli obserwacji.'
done: Zapisz obserwacje i sformułuj wniosek!
```

### Tabela obserwacji i wnioski

| Badana próbka | Barwa po dodaniu roztworu $\text{I}_2$ w $\text{KI}$ | Wynik próby jodowej | Czy produkt zawiera skrobię? |
| --- | --- | --- | --- |
| **Próba kontrolna:** czysta woda / roztwór sacharozy | żółtobrunatna (bez zmiany barwy odczynnika) | ujemny | nie (punkt odniesienia) |
| Plasterek ziemniaka | **ciemnogranatowa (granatowoczarna)** | dodatni | **tak** |
| Chleb | **ciemnogranatowa (granatowoczarna)** | dodatni | **tak** |
| Mąka pszenna (z wodą) | **ciemnogranatowa (granatowoczarna)** | dodatni | **tak** |
| Ugotowany ryż | **ciemnogranatowa (granatowoczarna)** | dodatni | **tak** |
| Dojrzałe jabłko* | żółtobrunatna (brak granatowego zabarwienia) | ujemny | nie (zawiera głównie cukry proste) |
| Cukier (sacharoza) | żółtobrunatna | ujemny | nie (to dwucukier) |
| Masło | żółtobrunatna | ujemny | nie (to głównie tłuszcz) |
| Białko jaja kurzego | żółtobrunatna | ujemny | nie (to białko i woda) |
| Naturalny twaróg | żółtobrunatna | ujemny | nie (to głównie białko i tłuszcz) |

*\*Ciekawostka laboratoryjna: niedojrzałe, twarde i kwaśne jabłko jeszcze magazynuje trochę skrobi, więc w próbie jodowej może miejscami lekko ściemnieć. Podczas dojrzewania enzymy owocu rozkładają skrobię na słodkie cukry proste (glukozę i fruktozę), dlatego dojrzałe jabłko nie daje granatowego zabarwienia!*

**Wniosek:** Hipoteza została potwierdzona. Roztwór jodu w wodnym roztworze jodku potasu ($\text{KI}$) barwi się na **ciemnogranatowo (granatowoczarnie)** wyłącznie w obecności **skrobi**. Z badanych produktów skrobię zawierają ziemniak, chleb, mąka i ugotowany ryż, natomiast dojrzałe jabłko, cukier, masło, białko jaja i twaróg skrobi nie zawierają.

```callout
kind: zapamietaj
title: Złota reguła próby jodowej
text: '**Skrobia + roztwór $\text{I}_2$ w wodnym roztworze $\text{KI}$ (płyn Lugola) → ciemnogranatowe (granatowoczarne) zabarwienie.** To szybka i pewna próba charakterystyczna, która odróżnia skrobię od cukrów prostych, dwucukrów, celulozy, białek i tłuszczów. Uwaga: jeśli testujesz celulozę na kartce papieru, użyj czystej waty bawełnianej albo bibuły filtracyjnej – do zwykłego papieru biurowego czasem dodaje się klej skrobiowy!'
```

## Poćwicz przed testem

```match
title: Połącz pojęcie lub produkt z właściwym opisem
pairs:
  - { left: 'skrobia', right: 'zapasowy wielocukier roślin o spiralnych i rozgałęzionych łańcuchach; w gorącej wodzie tworzy kleik' }
  - { left: 'celuloza', right: 'budulcowy wielocukier ścian komórkowych o prostych, sztywnych włóknach; błonnik w diecie człowieka' }
  - { left: 'płyn Lugola ($\text{I}_2$ w roztworze $\text{KI}$)', right: 'brunatny odczynnik, który w obecności skrobi zmienia barwę na ciemnogranatową' }
  - { left: 'wspólny wzór $(\text{C}_6\text{H}_{10}\text{O}_5)_n$', right: 'zapis wielocukru złożonego z $n$ reszt glukozy połączonych po odłączeniu cząsteczek wody' }
  - { left: 'próba kontrolna z wodą i sacharozą', right: 'pokazuje wyjściowy, żółtobrunatny kolor płynu Lugola, gdy w próbce nie ma skrobi' }
  - { left: 'spiralny tunel (helisa) skrobi', right: 'miejsce, do którego wślizgują się cząsteczki jodu, wywołując ciemnogranatową barwę' }
```

```reveal
title: Zadanie 1 – detektyw etykiet w sklepie spożywczym
prompt: 'Producent deklaruje, że sprzedawany przez niego jogurt naturalny składa się wyłącznie z mleka i żywych kultur bakterii – bez dodatku skrobi jako taniego zagęstnika. Zaprojektuj krótkie doświadczenie, które pozwoli sprawdzić tę deklarację. Podaj: odczynnik, próbę kontrolną, możliwe obserwacje oraz wnioski.'
hint: 'Pamiętaj, że czyste mleko nie zawiera skrobi, ale warto zestawić próbkę jogurtu z roztworem, o którym z góry wiesz, jak zareaguje z odczynnikiem.'
parts:
  - label: 'a) Odczynnik i przygotowanie próbek'
    idea: 'Skrobię wykrywamy za pomocą roztworu jodu ($\text{I}_2$) w wodnym roztworze jodku potasu ($\text{KI}$), czyli płynu Lugola.'
    steps:
      - text: 'Przygotuj trzy spodeczki: na pierwszym umieść łyżeczkę **badanego jogurtu**, a na drugim odrobinę **wody** (próba kontrolna – na pewno bez skrobi). Na trzecim spodeczku rozrób szczyptę **mąki ziemniaczanej z wodą** (próbka wzorcowa – na pewno ze skrobią).'
      - text: 'Na każdą z trzech próbek nanieś po $2$–$3$ krople płynu Lugola i obserwuj barwę.'
  - label: 'b) Możliwe obserwacje i wnioski'
    idea: 'Porównaj kolor kropli na jogurcie z obiema próbami odniesienia.'
    steps:
      - text: '**Scenariusz 1:** Krople na jogurcie pozostają **żółtobrunatne** (jak w wodzie). **Wniosek:** Jogurt nie zawiera dodanej skrobi – deklaracja producenta jest prawdziwa.'
      - text: '**Scenariusz 2:** W miejscu wkroplenia płynu Lugola jogurt zabarwia się na **ciemnogranatowo (granatowoczarnie)** (jak w próbce z mąką ziemniaczaną). **Wniosek:** Do jogurtu dodano skrobię jako zagęstnik.'
```

```reveal
title: Zadanie 2 – policz cząsteczki wody w wielocukrze
prompt: 'Wyobraź sobie krótki fragment łańcucha skrobi powstały przez połączenie $500$ cząsteczek glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$). a) Zapisz uproszczone równanie powstawania wielocukru z $n$ cząsteczek glukozy i podstaw $n = 500$. b) Wyjaśnij w dwóch zdaniach, dlaczego ten sam łańcuch może być trawiony przez człowieka jako skrobia, ale nie byłby trawiony, gdyby te same $500$ ogniw połączyło się w nić celulozy.'
hint: 'Przypomnij sobie wyprowadzenie wzoru $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ oraz to, jak ludzkie enzymy rozpoznają kształt wiązania.'
parts:
  - label: 'a) Równanie z liczbą ogniw'
    task: 'n\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow\ ? \quad (n = 500)'
    idea: 'W uproszczonym zapisie szkolnym przy połączeniu $n$ cząsteczek glukozy powstaje wielocukier $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ oraz $n$ cząsteczek wody.'
    steps:
      - eq: 'n\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow (\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O}'
        op: 'Podstawiamy $n = 500$'
        why: 'W rzeczywistym otwartym łańcuchu z $500$ ogniw powstaje $499$ cząsteczek wody. W uproszczonym wzorze $(\text{C}_6\text{H}_{10}\text{O}_5)_{500}$ pomijamy jednak dwie grupy końcowe ($-\text{H}$ i $-\text{OH}$), więc wpisujemy $500\,\text{H}_2\text{O}$, aby zgadzała się liczba atomów $\text{C}$, $\text{H}$ i $\text{O}$ po obu stronach strzałki.'
      - eq: '500\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow (\text{C}_6\text{H}_{10}\text{O}_5)_{500} + 500\,\text{H}_2\text{O}'
    final: '500\,\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow (\text{C}_6\text{H}_{10}\text{O}_5)_{500} + 500\,\text{H}_2\text{O}'
  - label: 'b) Skrobia a celuloza – różnica w trawieniu'
    idea: 'O tym, czy enzym przetnie łańcuch, decyduje przestrzenny sposób połączenia sąsiednich ogniw glukozy.'
    steps:
      - text: 'W skrobi ogniwa glukozy łączą się w spiralne i rozgałęzione łańcuchy – ludzkie enzymy trawienne w ślinie i jelicie pasują kształtem do tych połączeń i tną skrobię na glukozę.'
      - text: 'W celulozie co drugie ogniwo jest obrócone, więc powstają proste, sztywne włókna, do których wiązań ludzkie enzymy nie pasują – dlatego celuloza nie jest trawiona i działa w jelitach jako błonnik.'
```

## Sprawdź się

```quiz
title: Wielocukry, skrobia, celuloza i próba jodowa
questions:
  - question: 'Dlaczego w powtarzającym się ogniwie wielocukru $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ jest mniej atomów wodoru i tlenu niż w wolnej cząsteczce glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$)?'
    options:
      - text: 'Ponieważ podczas tworzenia wielocukru z glukozy ucieka gazowy tlen do atmosfery.'
        feedback: 'Gdyby uchodził czysty tlen, nie ubyłoby atomów wodoru. Porównaj różnicę: brakuje $2$ atomów $\text{H}$ i $1$ atomu $\text{O}$, czyli $\text{H}_2\text{O}$.'
      - text: 'Ponieważ przy łączeniu kolejnych cząsteczek glukozy w łańcuch odłączają się cząsteczki wody ($\text{H}_2\text{O}$).'
        correct: true
      - text: 'Ponieważ wielocukry nie powstają z glukozy, lecz z węgla i dwutlenku węgla.'
        feedback: 'Skrobia i celuloza są zbudowane z setek lub tysięcy połączonych reszt glukozowych.'
      - text: 'Ponieważ w wielocukrach atomy wodoru zamieniają się w atomy azotu.'
        feedback: 'Wielocukry – jak wszystkie cukry – składają się wyłącznie z węgla, wodoru i tlenu.'
    explanation: 'Każde połączenie kolejnej cząsteczki glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$) z łańcuchem wiąże się z odłączeniem cząsteczki wody ($\text{H}_2\text{O}$), dlatego w łańcuchu pozostaje fragment $\text{C}_6\text{H}_{10}\text{O}_5$.'
  - question: 'Skrobia i celuloza mają identyczny wzór sumaryczny $(\text{C}_6\text{H}_{10}\text{O}_5)_n$. Co decyduje o tym, że człowiek trawi skrobię, a celulozy nie?'
    options:
      - text: 'Celuloza zawiera trujące atomy siarki, które blokują żołądek.'
        feedback: 'Celuloza zawiera wyłącznie atomy $\text{C}$, $\text{H}$ i $\text{O}$ – wcale nie jest trująca, pełni nawet pożyteczną rolę błonnika!'
      - text: 'Skrobia jest cieczą w temperaturze pokojowej, a celuloza ciałem stałym.'
        feedback: 'Zarówno skrobia, jak i celuloza są białymi ciałami stałymi.'
      - text: 'Skrobia składa się z fruktozy, a celuloza wyłącznie ze skrobi ziemniaczanej.'
        feedback: 'Oba wielocukry są zbudowane z reszt tego samego cukru prostego – glukozy.'
      - text: 'Inny sposób połączenia ogniw glukozy: skrobia tworzy spirale rozpoznawane przez ludzkie enzymy, a celuloza tworzy proste włókna, których nasze enzymy nie potrafią rozciąć.'
        correct: true
    explanation: 'O odmiennych właściwościach skrobi i celulozy decyduje przestrzenny sposób połączenia reszt glukozowych: spiralne i rozgałęzione łańcuchy skrobi pasują do naszych enzymów, a proste, sztywne nici celulozy – nie.'
  - question: 'Jak zachowują się skrobia i celuloza po wsypaniu do gorącej wody?'
    options:
      - text: 'Skrobia tworzy gęsty, półprzezroczysty kleik skrobiowy, a celuloza nie rozpuszcza się i nie tworzy kleiku.'
        correct: true
      - text: 'Oba wielocukry natychmiast rozpuszczają się całkowicie, dając słodki, klarowny roztwór.'
        feedback: 'Tak zachowują się glukoza i sacharoza – wielocukry nie mają słodkiego smaku i nie tworzą klarownego roztworu właściwego.'
      - text: 'Celuloza tworzy kleik, a skrobia zamienia się w nierozpuszczalne włókna bawełny.'
        feedback: 'Jest dokładnie odwrotnie: to skrobia tworzy kleik w gorącej wodzie, a celuloza tworzy nierozpuszczalne włókna.'
      - text: 'Ani skrobia, ani celuloza nie reagują w żaden sposób z gorącą wodą – obie natychmiast opadają na dno jako sypki proszek.'
        feedback: 'Tak dzieje się ze skrobią tylko w zimnej wodzie! W gorącej wodzie ziarenka skrobi pękają i powstaje kleik.'
    explanation: 'W gorącej wodzie woda wnika między luźniejsze, spiralne łańcuchy skrobi, tworząc kleik skrobiowy (wykorzystywany np. przy gotowaniu kisielu). Zbite włókna celulozy nie rozpuszczają się ani w zimnej, ani w gorącej wodzie.'
  - question: 'Dlaczego w próbie jodowej wykrywającej skrobię stosuje się roztwór jodu w wodnym roztworze jodku potasu ($\text{KI}$), a nie czysty jod w samej wodzie?'
    options:
      - text: 'Ponieważ to jodek potasu sam barwi skrobię na granatowo, a jod służy tylko do konserwacji.'
        feedback: 'Granatową barwę wywołują cząsteczki jodu wnikające do spirali skrobi, nie sam jodek potasu.'
      - text: 'Ponieważ czysty jod wybucha w kontakcie z wodą destylowaną.'
        feedback: 'Jod nie wybucha w wodzie – problemem jest jego bardzo słaba rozpuszczalność.'
      - text: 'Ponieważ czysty jod słabo rozpuszcza się w wodzie, a w obecności $\text{KI}$ tworzy trwały, brunatny roztwór.'
        correct: true
      - text: 'Ponieważ roztwór $\text{KI}$ zamienia celulozę w skrobię, ułatwiając obserwację.'
        feedback: 'Jodek potasu nie zamienia celulozy w skrobię – służy wyłącznie do dobrego rozpuszczenia jodu w wodzie.'
    explanation: 'Jod ($\text{I}_2$) jest słabo rozpuszczalny w czystej wodzie. Dodatek jodku potasu ($\text{KI}$) pozwala uzyskać trwały, brunatny roztwór – płyn Lugola.'
  - question: 'Który zestaw zawiera WYŁĄCZNIE produkty, które po wkropleniu płynu Lugola zabarwią się na ciemnogranatowo?'
    options:
      - text: 'plasterek ziemniaka, cukier (sacharoza), białko jaja'
        feedback: 'Sacharoza to dwucukier, a białko jaja nie zawiera skrobi – tylko ziemniak da ciemnogranatową barwę.'
      - text: 'chleb, ugotowany ryż, mąka pszenna z wodą'
        correct: true
      - text: 'masło, twaróg, ugotowany ryż'
        feedback: 'Masło to głównie tłuszcz, a naturalny twaróg to białko i tłuszcz – oba dają wynik ujemny.'
      - text: 'dojrzałe jabłko, chleb, czysta wata bawełniana'
        feedback: 'Dojrzałe jabłko zawiera głównie cukry proste, a wata bawełniana to celuloza – bez spiral skrobi nie pojawi się granatowa barwa.'
    explanation: 'Chleb, ugotowany ryż i mąka pszenna powstają z ziaren zbóż bogatych w skrobię, dlatego wszystkie trzy dają dodatni (ciemnogranatowy) wynik próby jodowej.'
```

## Podsumowanie

- **Wielocukry (polisacharydy)** to długie łańcuchy zbudowane z setek lub tysięcy połączonych reszt glukozowych. Ponieważ przy łączeniu kolejnych cząsteczek glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$) odłączają się cząsteczki wody ($\text{H}_2\text{O}$), skrobia i celuloza mają wspólny wzór sumaryczny $(\text{C}_6\text{H}_{10}\text{O}_5)_n$.
- Mimo tego samego wzoru **skrobia** i **celuloza** różnią się **sposobem połączenia ogniw glukozy**. Skrobia tworzy spirale i rozgałęzienia, dzięki czemu jest trawiona przez ludzkie enzymy, a w gorącej wodzie tworzy **kleik skrobiowy**. Celuloza tworzy proste, sztywne włókna: nie rozpuszcza się w wodzie, buduje ściany komórkowe roślin, a w diecie człowieka działa jako nietrawiony **błonnik** wspomagający pracę jelit.
- **Skrobia** występuje m.in. w ziemniakach, zbożach, mące, chlebie i ryżu (zastosowania: zagęstniki spożywcze, krochmal, kleje), a **celuloza** w drewnie, bawełnie i lnie (zastosowania: papier, tkaniny, wata).
- **Próba jodowa:** do wykrywania skrobi używa się **roztworu jodu ($\text{I}_2$) w wodnym roztworze jodku potasu ($\text{KI}$)** (płynu Lugola). W obecności skrobi cząsteczki jodu wślizgują się do wnętrza jej spiralnych łańcuchów, wywołując charakterystyczne **ciemnogranatowe (granatowoczarne)** zabarwienie – celuloza, sacharoza, tłuszcze i białka tej barwy nie dają.
