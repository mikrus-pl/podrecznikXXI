---
title: "Modele cząsteczek i kryształy molekularne"
requirements: ["II.9", "II.11", "I.3", "I.4"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i zbudujesz modele prostych cząsteczek, posługując się umownymi kolorami pierwiastków,'
  - 'porównasz model kulkowo-pręcikowy i model czaszowy, wskazując zalety każdego z nich,'
  - 'wyjaśnisz budowę kryształu molekularnego (np. lodu, cukru, suchego lodu, jodu) oraz przyczynę niskiej temperatury topnienia takich kryształów.'
keywords: [model cząsteczki, model kulkowo-pręcikowy, model czaszowy, kryształ molekularny, sublimacja]
---

## Jak zobaczyć coś miliard razy mniejszego od milimetra?

Weź do ręki kostkę lodu albo przyjrzyj się przez lupę kilku ziarenkom białego cukru. Zauważysz gładkie, równe ścianki i ostre krawędzie, jakby ktoś starannie oszlifował je na wymiar. Tymczasem pojedyncza cząsteczka wody ma średnicę niespełna $0{,}3$ nanometra – jest kilka miliardów razy mniejsza od ziarnka piasku! Nie da się jej zobaczyć ani gołym okiem, ani nawet pod szkolnym mikroskopem optycznym.

Skoro cząsteczek nie widać, skąd chemicy wiedzą, jaki mają kształt i jak układają się w kryształach? Od ponad stu lat potrafią badać ich budowę pośrednio (np. przepuszczając przez kryształy promienie rentgenowskie), a wyniki tych badań zamieniają na powiększone **modele**. Dzięki modelom niewidzialny mikroświat można wziąć do ręki, obrócić i dokładnie obejrzeć.

## Kolorowy szyfr atomów

W prawdziwym świecie atomy **nie mają kolorów** – są znacznie mniejsze niż długość fali światła widzialnego, więc światło nie odbija się od pojedynczej kulki w taki sposób jak od czerwonej piłki. Mimo to chemicy na całym świecie umówili się na wspólny kod barw. Dzięki niemu wystarczy jeden rzut oka na model w podręczniku, pracowni albo animacji komputerowej, aby natychmiast rozpoznać pierwiastki.

| Pierwiastek | Symbol | Umowny kolor modelu | Przykładowe cząsteczki |
|---|---|---|---|
| Wodór | $\text{H}$ | **biały** (małe kulki) | $\text{H}_2$, $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{CH}_4$ |
| Węgiel | $\text{C}$ | **czarny** (lub ciemnoszary) | $\text{CO}_2$, $\text{CH}_4$, $\text{C}_2\text{H}_5\text{OH}$ |
| Tlen | $\text{O}$ | **czerwony** | $\text{O}_2$, $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{SO}_2$ |
| Azot | $\text{N}$ | **niebieski** | $\text{N}_2$, $\text{NH}_3$, $\text{NO}_2$ |
| Chlor | $\text{Cl}$ | **zielony** | $\text{Cl}_2$, $\text{HCl}$ |
| Siarka | $\text{S}$ | **żółty** | $\text{SO}_2$, $\text{SO}_3$, $\text{H}_2\text{S}$ |

```callout
kind: wskazowka
title: Jak błyskawicznie odczytać wzór z modelu?
text: 'Najpierw policz kulki każdego koloru i przypisz im symbole pierwiastków według tabeli. Przykład: jedna czerwona kulka ($\text{O}$) połączona z dwiema małymi białymi kulkami ($\text{H}$) to cząsteczka wody $\text{H}_2\text{O}$. Jedna czarna ($\text{C}$) z dwiema czerwonymi ($\text{O}$) to tlenek węgla(IV) $\text{CO}_2$.'
```

## Dwa sposoby pokazywania cząsteczek: kulkowo-pręcikowy i czaszowy

```scene
model: chemia/modele-czasteczek
title: Ta sama cząsteczka w dwóch modelach
caption: 'Przełączaj model i cząsteczkę. Kształty pokazano w rzucie na płaszczyznę; kolory kulek są umowne, a pręciki to tylko symbol wiązań.'
height: 440
params: { czasteczka: h2o, model: kulkowy, ile: 1, kat: true }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: h2o
    options:
      - { value: h2o, label: 'H₂O' }
      - { value: co2, label: 'CO₂' }
      - { value: nh3, label: 'NH₃' }
      - { value: ch4, label: 'CH₄' }
      - { value: hcl, label: 'HCl' }
      - { value: so2, label: 'SO₂' }
  - id: model
    label: Model
    type: choice
    value: kulkowy
    options: [{ value: kulkowy, label: kulkowo-pręcikowy }, { value: czaszowy, label: czaszowy }]
steps:
  - title: Kulki i pręciki
    text: 'Model **kulkowo-pręcikowy** cząsteczki wody: czerwona kulka tlenu i dwie białe kulki wodoru, połączone pręcikami. Widać, że cząsteczka jest zgięta – kąt między wiązaniami to ok. $104{,}5^\circ$.'
    state: { czasteczka: h2o, model: kulkowy }
  - title: Ta sama woda w modelu czaszowym
    text: 'W modelu **czaszowym** pręciki znikają, a kule rosną i zachodzą na siebie. Tak ciasno atomy naprawdę wypełniają przestrzeń. Kąta i wiązań już tak łatwo nie odczytasz.'
    state: { czasteczka: h2o, model: czaszowy }
  - title: Prosta jak linijka
    text: 'Tlenek węgla(IV): ciemny atom węgla w środku, dwa czerwone atomy tlenu po przeciwnych stronach. Cząsteczka jest **liniowa**, a podwójne pręciki oznaczają wiązania podwójne.'
    state: { czasteczka: co2, model: kulkowy }
  - title: Niska piramidka
    text: 'Amoniak: niebieski azot na szczycie, trzy białe wodory tworzą trójkątną podstawę. Jeden z wodorów jest bliżej Ciebie, dlatego rysunek wygląda na niesymetryczny.'
    state: { czasteczka: nh3, model: kulkowy }
  - title: Czworościan
    text: 'Metan: cztery wodory rozstawione równomiernie w przestrzeni wokół węgla – jeden w górę, trzy jak nóżki statywu. To nie płaski krzyżyk!'
    state: { czasteczka: ch4, model: kulkowy }
  - title: Co widać, a czego nie
    text: 'Ten sam metan w modelu czaszowym. Dobrze widać, ile miejsca zajmuje cząsteczka, ale środkowy atom węgla prawie znika za wodorami i trudniej policzyć wiązania.'
    state: { czasteczka: ch4, model: czaszowy }
  - title: 'Zagadka: co to za cząsteczka?'
    text: 'Jedna duża zielona kulka i jedna mała biała, połączone pojedynczym pręcikiem. Odczytaj kolory i zapisz wzór sumaryczny, zanim przejdziesz dalej.'
    state: { czasteczka: hcl, model: kulkowy, zagadka: true }
  - title: Rozwiązanie
    text: 'Zielony to chlor, biały to wodór: **chlorowodór** $\text{HCl}$. Teraz Twoja kolej – obejrzyj $\text{SO}_2$ w obu modelach.'
    state: { czasteczka: hcl, model: kulkowy, zagadka: false }
parts:
  - id: model
    name: Atomy w modelu
    text: 'Każda kulka to jeden atom. Kolory są umowne: wodór – biały, tlen – czerwony, azot – niebieski, węgiel – ciemny, chlor – zielony, siarka – żółta. Wielkość kulek pokazuje, który atom jest większy.'
  - id: wiazania
    name: Wiązania (pręciki)
    text: 'Pręcik to symbol **wiązania chemicznego**. Dwa pręciki obok siebie oznaczają wiązanie podwójne, trzy – potrójne. Widać je tylko w modelu kulkowo-pręcikowym; w prawdziwej cząsteczce żadnych patyczków nie ma.'
  - id: zapis
    name: Wzór sumaryczny
    text: 'Małe cyfry na dole to **indeksy**: liczba atomów w jednej cząsteczce (brak cyfry oznacza 1). Duża liczba z przodu to **współczynnik**: liczba osobnych cząsteczek.'
  - id: licznik
    name: Liczba atomów
    text: 'Atomy każdego pierwiastka policzone na rysunku. Gdy cząsteczek jest kilka, współczynnik mnoży każdy indeks.'
  - id: stosunek
    name: Stosunek liczbowy atomów
    text: 'Ile atomów jednego pierwiastka przypada na atomy drugiego w **jednej** cząsteczce. Jeśli liczby mają wspólny dzielnik, stosunek się skraca.'
```

Czy istnieje jeden idealny model cząsteczki? Nie – tak samo jak na geografii potrzebujesz czasem mapy drogowej, a czasem mapy wysokościowej. Chemicy korzystają najczęściej z dwóch uzupełniających się rodzajów modeli.

1. **Model kulkowo-pręcikowy** przedstawia atomy jako kolorowe kulki połączone patyczkami lub sprężynkami (symbolizującymi wiązania chemiczne). Świetnie pokazuje **kolejność połączeń**, liczbę wiązań między atomami (pojedyncze, podwójne, potrójne) oraz **kąty przestrzenne**. Dzięki niemu od razu widać na przykład, że cząsteczka wody ($\text{H}_2\text{O}$) nie jest prosta jak linijka, lecz zgięta jak bumerang pod kątem ok. $104{,}5^\circ$, cząsteczka $\text{CO}_2$ jest idealnie liniowa, amoniak ($\text{NH}_3$) przypomina niską piramidkę, a metan ($\text{CH}_4$) ma kształt symetrycznego czworościanu.
2. **Model czaszowy** (nazywany też modelem wypełniającym przestrzeń) składa się ze ściętych, ściśle do siebie dociśniętych kulek – bez żadnych pręcików. W rzeczywistości między atomami nie ma bowiem pustych patyczków: ich chmury elektronowe zachodzą na siebie. Model czaszowy wiernie oddaje **prawdziwe proporcje rozmiarów atomów** i to, jak ciasno cząsteczka wypełnia przestrzeń.

| Cecha | Model kulkowo-pręcikowy | Model czaszowy (wypełniający przestrzeń) |
|---|---|---|
| Wygląd | kulki rozstawione i połączone pręcikami | ciasno stykające się, ścięte kulki bez pręcików |
| Największa zaleta | wyraźnie widać wiązania (pojedyncze, podwójne), kolejność atomów i kąty między nimi | wiernie pokazuje rzeczywisty kształt i objętość chmur elektronowych |
| Główne uproszczenie | atomy wydają się zbyt małe i odsunięte od siebie, a w naturze nie ma „patyczków” | w większych cząsteczkach trudniej policzyć wiązania i zajrzeć do środka |

```callout
kind: uwaga
title: W prawdziwych cząsteczkach nie ma patyczków!
text: 'Pręciki w modelu kulkowo-pręcikowym to tylko wygodny symbol **wiązania chemicznego** – czyli silnego oddziaływania elektrycznego utrzymującego atomy razem. W rzeczywistości chmury elektronowe sąsiednich atomów po prostu na siebie zachodzą.'
```

```flashcards
title: Rozpoznaj cząsteczkę po opisie modelu kulkowo-pręcikowego
cards:
  - { front: '1 kulka czerwona zgięta pod kątem z 2 małymi białymi kulkami', back: 'Woda – $\text{H}_2\text{O}$' }
  - { front: '1 kulka czarna w środku i po jej przeciwnych stronach 2 czerwone (linia prosta)', back: 'Tlenek węgla(IV) – $\text{CO}_2$' }
  - { front: '1 kulka niebieska na szczycie małej piramidki i 3 białe kulki u podstawy', back: 'Amoniak – $\text{NH}_3$' }
  - { front: '1 kulka czarna w środku czworościanu otoczona 4 białymi kulkami', back: 'Metan – $\text{CH}_4$' }
  - { front: '1 kulka zielona połączona pojedynczym pręcikiem z 1 małą białą kulką', back: 'Chlorowodór – $\text{HCl}$' }
  - { front: '1 kulka żółta zgięta z 2 czerwonymi kulkami', back: 'Tlenek siarki(IV) – $\text{SO}_2$' }
```

## Kryształ molekularny – regularny porządek całych cząsteczek

W gazie cząsteczki pędzą chaotycznie we wszystkie strony. W cieczy są blisko siebie, ale wciąż swobodnie przesuwają się obok siebie jak ludzie w tłumie. Co się jednak dzieje, gdy temperaturę obniżymy na tyle mocno, że substancja zamienia się w ciało stałe?

W wielu substancjach cząsteczki przestają wędrować i ustawiają się w niezwykle równym, powtarzalnym, trójwymiarowym szyku – niczym równo poukładane pudełka w wielkim magazynie. Taki właśnie układ nazywamy **kryształem molekularnym** (albo **kryształem cząsteczkowym**).

```callout
kind: definicja
title: Kryształ molekularny
text: '**Kryształ molekularny** to ciało stałe zbudowane z całych, elektrycznie obojętnych cząsteczek ułożonych w przestrzeni w sposób regularny i powtarzalny.'
```

Z kryształami molekularnymi spotykasz się niemal każdego dnia – spójrz na cztery słynne przykłady:

- **Lód ($\text{H}_2\text{O}$):** cząsteczki wody układają się w regularną, sześciokątną, ażurową sieć przypominającą plaster miodu. Między cząsteczkami zostaje sporo wolnego miejsca, dlatego lód ma mniejszą gęstość niż ciekła woda i unosi się na jej powierzchni! Ten sam sześciokątny porządek odpowiada za kształt sześcioramiennych płatków śniegu.
- **Cukier (sacharoza, $\text{C}_{12}\text{H}_{22}\text{O}_{11}$):** przezroczyste ziarenka w cukiernicy to miniaturowe kryształy, w których rzędami leżą duże, identyczne cząsteczki sacharozy.
- **Suchy lód ($\text{CO}_2$):** zamrożony tlenek węgla(IV) tworzy biały, zimny kryształ molekularny. W temperaturze pokojowej i pod normalnym ciśnieniem nie topi się w ciecz, lecz od razu przechodzi w gaz (**sublimuje**), tworząc gęstą białą mgłę znaną ze scen koncertowych.
- **Kryształy jodu ($\text{I}_2$):** ciemnoszare, metalicznie połyskujące płatki zbudowane z dwuatomowych cząsteczek jodu. Wystarczy je lekko podgrzać, a kryształ sublimuje w widowiskowe fioletowe pary.

## Dlaczego kryształy molekularne tak łatwo stopić?

Zastanów się: lód topi się już w $0\ ^\circ\text{C}$, jod w ok. $114\ ^\circ\text{C}$, a cukier w ok. $186\ ^\circ\text{C}$. W porównaniu z żelazem ($1538\ ^\circ\text{C}$) albo solą kuchenną ($801\ ^\circ\text{C}$) to bardzo niskie temperatury! Dlaczego kryształy molekularne tak łatwo poddają się ciepłu?

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: 'Lód od środka: mocne wiązania, słabe oddziaływania'
caption: 'Jedna warstwa kryształu lodu w dużym powiększeniu. Rysunek jest uproszczony: prawdziwa sieć lodu jest przestrzenna, a cząsteczki stale drgają.'
height: 440
params: { panel: molekularny, temperatura: -10 }
controls:
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 120, step: 5, value: -10, unit: '°C' }
steps:
  - title: Porządek w lodzie
    text: 'W lodzie każda cząsteczka wody ma swoje stałe miejsce. Razem tworzą regularne **sześciokąty** z pustym środkiem – stąd ażurowa budowa lodu i kształt płatków śniegu.'
    state: { temperatura: -10 }
  - title: Mocne wiązania wewnątrz
    text: 'Grube kreski łączą atom tlenu z dwoma atomami wodoru. To **wiązania wewnątrz cząsteczki** – bardzo silne.'
    state: { temperatura: -10 }
    focus: czasteczka-wody
  - title: Słabe oddziaływania między cząsteczkami
    text: 'Kropkowane linie biegną od wodoru jednej cząsteczki do tlenu sąsiedniej. To one trzymają kryształ w całości – i są **znacznie słabsze** niż wiązania w cząsteczce.'
    state: { temperatura: -10 }
    focus: oddzialywania
  - title: Ogrzewamy
    text: 'Powyżej $0\ ^\circ\text{C}$ słabe oddziaływania nie utrzymują już cząsteczek na miejscach. Porządek znika – lód zamienia się w ciekłą wodę.'
    state: { temperatura: 5 }
  - title: Co się nie zmieniło?
    text: 'Policz atomy w dowolnej cząsteczce: nadal jeden tlen i dwa wodory. Podczas topnienia **żadna cząsteczka się nie rozpadła**.'
    state: { temperatura: 5 }
    focus: czasteczka-wody
  - title: Jeszcze cieplej
    text: 'Powyżej $100\ ^\circ\text{C}$ woda wrze: cząsteczki rozbiegają się daleko od siebie i tworzą parę wodną. Wciąż są to całe cząsteczki $\text{H}_2\text{O}$.'
    state: { temperatura: 110 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak temperatury i znajdź chwilę, w której porządek lodu znika. Dlaczego wystarcza do tego tak niska temperatura?'
    state: { temperatura: -10 }
parts:
  - id: czasteczka-wody
    name: Cząsteczka wody
    text: 'Czerwony atom tlenu i dwa białe atomy wodoru połączone **mocnymi wiązaniami** (grube kreski). Cząsteczka zostaje cała w lodzie, w ciekłej wodzie i w parze. W prawdziwym lodzie sieć jest przestrzenna: wodór, który na rysunku nie ma sąsiada, trzyma cząsteczkę z warstwy obok.'
  - id: oddzialywania
    name: Oddziaływania między cząsteczkami
    text: 'Kropkowane linie: **słabe** przyciąganie między sąsiednimi cząsteczkami. To ono układa cząsteczki w ażurowe sześciokąty i to ono puszcza podczas topnienia.'
  - id: termometr
    name: Temperatura i stan skupienia
    text: 'Pod normalnym ciśnieniem lód topi się w $0\ ^\circ\text{C}$, a woda wrze w $100\ ^\circ\text{C}$.'
```

Sekret kryje się w porównaniu dwóch zupełnie różnych sił:
1. **Wiązania wewnątrz każdej cząsteczki** (trzymające atomy razem, np. $\text{H}$ z $\text{O}$ w wodzie) są **bardzo silne**.
2. **Oddziaływania między sąsiednimi cząsteczkami** w krysztale (trzymające jedną cząsteczkę $\text{H}_2\text{O}$ przy drugiej) są **znacznie słabsze**.

Kiedy ogrzewasz kostkę lodu albo cukier na patelni, dostarczona energia rozluźnia właśnie te **słabsze oddziaływania między cząsteczkami**. Cząsteczki odrywają się od swoich stałych miejsc i zaczynają swobodnie płynąć obok siebie – kryształ się topi. Same cząsteczki w środku **pozostają nienaruszone**: w roztopionej wodzie nadal pływają całe cząsteczki $\text{H}_2\text{O}$, a nie osobne gazy wodór i tlen!

```callout
kind: zapamietaj
title: Dwa poziomy sił w krysztale molekularnym
text: 'Kryształy molekularne mają zazwyczaj **niskie temperatury topnienia** (a niektóre wręcz łatwo sublimują), ponieważ oddziaływania **między** cząsteczkami są znacznie słabsze niż wiązania **wewnątrz** samych cząsteczek.'
```

```callout
kind: ciekawostka
title: Mini-warsztat w domu – własne modele cząsteczek
text: 'Aby poczuć przestrzenny kształt cząsteczek, nie potrzeba drogiego zestawu laboratoryjnego! Wystarczy kolorowa plastelina (albo żelki w różnych kolorach) i wykałaczki. Ulep małą białą parę kulek wodoru i większą czerwoną kulkę tlenu, połącz je pod wyraźnym kątem (jak szeroka litera V) – masz model $\text{H}_2\text{O}$. Następnie spróbuj ulepić liniowy $\text{CO}_2$ i piramidkę $\text{NH}_3$!'
```

## Ćwiczenia i zadania

```match
title: Połącz pojęcie lub substancję z właściwym opisem
pairs:
  - { left: 'model kulkowo-pręcikowy', right: 'dobrze widać wiązania oraz kąty między atomami' }
  - { left: 'model czaszowy', right: 'wiernie pokazuje rzeczywiste wypełnienie przestrzeni przez atomy' }
  - { left: 'kryształ lodu', right: 'regularna, ażurowa sieć cząsteczek wody o mniejszej gęstości niż ciecz' }
  - { left: 'suchy lód', right: 'kryształ molekularny zbudowany z cząsteczek tlenku węgla(IV)' }
  - { left: 'niska temperatura topnienia', right: 'skutek słabych oddziaływań między sąsiednimi cząsteczkami' }
```

```reveal
title: Zadanie 1 – jaki to związek?
prompt: 'Na stole w pracowni leżą dwa modele kulkowo-pręcikowe. Model A składa się z 2 czarnych kulek połączonych ze sobą, do których przyczepiono łącznie 6 małych białych kulek. Model B zawiera 1 żółtą kulkę połączoną z 3 czerwonymi kulkami. Podaj wzory sumaryczne substancji A i B.'
hint: 'Sprawdź umowne kolory: czarny – C, biały – H, żółty – S, czerwony – O.'
answer: '**Model A:** $2$ atomy węgla i $6$ atomów wodoru, czyli etan o wzorze $\text{C}_2\text{H}_6$. **Model B:** $1$ atom siarki i $3$ atomy tlenu, czyli tlenek siarki(VI) o wzorze $\text{SO}_3$.'
```

```reveal
title: Zadanie 2 – co pęka podczas topnienia lodu?
prompt: 'Podczas topnienia kostki lodu w $0\ ^\circ\text{C}$ powstaje ciekła woda. Czy w trakcie topnienia rozrywają się wiązania między atomami wodoru i tlenu wewnątrz cząsteczek $\text{H}_2\text{O}$? Uzasadnij odpowiedź.'
hint: 'Pomyśl, co by powstało, gdyby cząsteczki wody naprawdę rozpadły się na osobne atomy wodoru i tlenu.'
answer: '**Nie!** Wiązania wewnątrz cząsteczek $\text{H}_2\text{O}$ są bardzo silne i podczas topnienia pozostają nienaruszone. Osłabieniu ulegają jedynie znacznie słabsze **oddziaływania między sąsiednimi cząsteczkami wody**, dzięki czemu całe cząsteczki $\text{H}_2\text{O}$ mogą zacząć swobodnie się przemieszczać. Gdyby rozpadły się same cząsteczki, ze szklanki zamiast wody wydzielałyby się gazy: wodór i tlen.'
```

```reveal
title: Zadanie 3 – który model wybrać?
prompt: 'Naukowcy projektują nowy lek, którego cząsteczka musi dokładnie wpasować się kształtowo w ciasną „kieszeń” na powierzchni białka w komórce. Który rodzaj modelu – kulkowo-pręcikowy czy czaszowy – lepiej pokaże, czy lek zmieści się w tej przestrzeni? Wyjaśnij dlaczego.'
hint: 'Zastanów się, który model pokazuje rzeczywistą objętość i zewnętrzny kształt cząsteczki.'
answer: 'Lepiej sprawdzi się **model czaszowy** (wypełniający przestrzeń), ponieważ wiernie oddaje rzeczywiste rozmiary atomów i całkowitą objętość zajmowaną przez chmury elektronowe cząsteczki. Model kulkowo-pręcikowy mógłby wprowadzić w błąd, ponieważ zostawia sztuczne puste przerwy między kulkami.'
```

## Sprawdź się

```quiz
title: Sprawdź się – modele cząsteczek i kryształy molekularne
questions:
  - question: 'Jakim umownym kolorem oznacza się w modelach atomy węgla, tlenu i wodoru (w tej kolejności)?'
    options:
      - text: 'czarny, czerwony, biały'
        correct: true
      - text: 'biały, niebieski, czarny'
        feedback: 'Biały to wodór, a niebieski oznacza azot. Sprawdź jeszcze raz kolejność: węgiel, tlen, wodór.'
      - text: 'czerwony, zielony, żółty'
        feedback: 'Zielony oznacza chlor, a żółty siarkę.'
    explanation: 'W międzynarodowym kodzie kolorów: węgiel (C) jest czarny, tlen (O) czerwony, a wodór (H) biały.'
  - question: 'Która informacja jest NAJLEPIEJ widoczna na modelu kulkowo-pręcikowym, a trudniejsza do odczytania z modelu czaszowego?'
    options:
      - text: 'Liczba wiązań między atomami (np. pojedyncze lub podwójne) oraz kąty między wiązaniami.'
        correct: true
      - text: 'Prawdziwy kolor atomów widziany pod mikroskopem.'
        feedback: 'Atomy w ogóle nie mają kolorów – barwy na obu modelach są wyłącznie umowne.'
      - text: 'Dokładna objętość zajmowana przez chmury elektronowe.'
        feedback: 'Rzeczywiste wypełnienie przestrzeni lepiej pokazuje właśnie model czaszowy.'
    explanation: 'Pręciki wyraźnie uwidaczniają krotność wiązań, kolejność atomów oraz kąty między połączeniami.'
  - question: 'Co bezpośrednio buduje kryształ molekularny (np. lód lub kryształ cukru)?'
    options:
      - text: 'Całe, elektrycznie obojętne cząsteczki ułożone w regularny sposób.'
        correct: true
      - text: 'Chaotycznie wymieszane pojedyncze atomy bez żadnych wiązań.'
        feedback: 'W krysztale panuje ścisły porządek, a w krysztale molekularnym jednostkami budującymi są całe cząsteczki.'
      - text: 'Wyłącznie swobodne elektrony.'
        feedback: 'Kryształ molekularny składa się z elektrycznie obojętnych cząsteczek, a nie z samych elektronów.'
    explanation: 'Kryształ molekularny tworzy regularna sieć całych, elektrycznie obojętnych cząsteczek (np. H₂O w lodzie czy CO₂ w suchym lodzie).'
  - question: 'Dlaczego kryształy jodu (I₂) i lodu (H₂O) topią się lub sublimują w stosunkowo niskich temperaturach?'
    options:
      - text: 'Ponieważ oddziaływania między sąsiednimi cząsteczkami są znacznie słabsze niż wiązania wewnątrz cząsteczek.'
        correct: true
      - text: 'Ponieważ atomy w cząsteczkach jodu i wody w ogóle nie są ze sobą związane.'
        feedback: 'Atomy wewnątrz cząsteczek I₂ i H₂O są połączone bardzo silnymi wiązaniami!'
      - text: 'Ponieważ kryształy molekularne nie mają żadnego uporządkowania.'
        feedback: 'Każdy kryształ ma regularną budowę – o łatwości topnienia decyduje siła oddziaływań między cząsteczkami.'
    explanation: 'Rozbicie kryształu molekularnego wymaga pokonania tylko słabszych oddziaływań międzycząsteczkowych, bez rozrywania silnych wiązań wewnątrz cząsteczek.'
  - question: 'Model cząsteczki zawiera 1 kulkę niebieską połączoną z 3 małymi białymi kulkami. Jaki to związek?'
    options:
      - text: 'amoniak (NH₃)'
        correct: true
      - text: 'metan (CH₄)'
        feedback: 'Metan miałby 1 czarną kulkę (węgiel) i 4 białe (wodór).'
      - text: 'woda (H₂O)'
        feedback: 'Woda ma 1 czerwoną kulkę (tlen) i 2 białe (wodór).'
    explanation: 'Niebieski kolor oznacza azot (N), a biały wodór (H). 1 atom N i 3 atomy H tworzą cząsteczkę amoniaku NH₃.'
```

## Podsumowanie

- **Modele cząsteczek** pozwalają wyobrazić sobie kształt i budowę niewidzialnych drobin. Kolory atomów są umowne (m.in. $\text{H}$ – biały, $\text{C}$ – czarny, $\text{O}$ – czerwony, $\text{N}$ – niebieski, $\text{Cl}$ – zielony, $\text{S}$ – żółty).
- **Model kulkowo-pręcikowy** wyraźnie pokazuje połączenia i kąty między wiązaniami, natomiast **model czaszowy** wiernie oddaje rzeczywiste rozmiary atomów i wypełnienie przestrzeni.
- **Kryształ molekularny** to ciało stałe złożone z regularnie ułożonych, całych i elektrycznie obojętnych cząsteczek (przykłady: lód $\text{H}_2\text{O}$, cukier, suchy lód $\text{CO}_2$, jod $\text{I}_2$).
- Oddziaływania **między** cząsteczkami są znacznie słabsze niż wiązania **wewnątrz** cząsteczek, dlatego kryształy molekularne mają stosunkowo niskie temperatury topnienia (a niektóre łatwo sublimują), a podczas topnienia cząsteczki nie rozpadają się na atomy.
