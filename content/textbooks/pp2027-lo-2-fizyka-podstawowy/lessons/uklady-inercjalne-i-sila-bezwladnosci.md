---
title: "Dlaczego w hamującym autobusie lecisz do przodu? Układy nieinercjalne"
requirements: ["VIII.3"]
minutes: 45
status: szkic
goals:
  - odróżnisz układ odniesienia inercjalny od nieinercjalnego na podstawie stanu ruchu tego układu,
  - wyjaśnisz dokładnie to samo zjawisko (np. hamowanie autobusu) z perspektywy obserwatora z zewnątrz oraz ze środka pojazdu,
  - zastosujesz wzór na siłę bezwładności i poprawnie określisz jej kierunek oraz zwrot względem przyspieszenia układu,
  - wytłumaczysz zaskakujące zachowanie wahadła oraz balonika z helem w przyspieszającym samochodzie.
keywords: [układ odniesienia, układ inercjalny, układ nieinercjalny, siła bezwładności, siła pozorna, przyspieszenie układu, balonik z helem]
---

## Niewidzialna ręka w hamującym autobusie

Wyobraź sobie jazdę autobusem miejskim po prostej, równej alei ze stałą prędkością $50\text{ km/h}$. Jeśli zamkniesz oczy i zatkasz uszy, niemal nie poczujesz, że pojazd w ogóle się porusza – możesz spokojnie napić się wody z butelki dokładnie tak samo, jak we własnym pokoju.

Nagle przed maskę wybiega pies i kierowca wciska hamulec do podłogi! W ułamku sekundy jakaś potężna siła rzuca Cię gwałtownie do przodu, w stronę przedniej szyby, a plecak położony na gładkiej podłodze sam z siebie sunie wzdłuż całego przejścia!

Zatrzymaj tę scenę w myślach jak klatkę z filmu i zadaj niewygodne pytanie fizyka: **KTO właściwie popchnął Cię do przodu?** Przecież za Twoimi plecami nikogo nie było, a w przejściu nie stoi żaden niewidzialny duch!

Aby rozwiązać tę zagadkę raz na zawsze, potrzebujesz jednego kluczowego narzędzia: rozróżnienia dwóch rodzajów **układów odniesienia**. Poznaj najpierw polsko-angielskie zestawienie terminów.

| Pojęcie po polsku | Po angielsku | Symbol i źródło | Znaczenie |
|---|---|---|---|
| Układ odniesienia | *Frame of reference* | – | Ciało (z zegarem i osiami), względem którego opisujemy ruch |
| Układ inercjalny | *Inertial frame of reference* | $\vec{a}_{\text{ukł}} = \vec{0}$ (z łac. *iners*, $\text{ukł}$ od *układ*) | Układ spoczywający lub jadący ze stałą prędkością po prostej |
| Układ nieinercjalny | *Non-inertial frame of reference* | $\vec{a}_{\text{ukł}} \neq \vec{0}$ | Układ przyspieszający, hamujący lub skręcający (obracający się) |
| Siła bezwładności (siła pozorna) | *Inertial force* / *Fictitious force* | $\vec{F}_{\text{b}} = -m\vec{a}_{\text{ukł}}$ ($\text{b}$ od *bezwładność*) | Poprawka wprowadzana w układzie nieinercjalnym, by prawa Newtona znów działały |

## Dwa rodzaje scen: układy inercjalne i nieinercjalne

Ruch każdego ciała opisujemy zawsze względem wybranego **układu odniesienia** (*frame of reference*) – na przykład względem chodnika, wnętrza pociągu albo tarczy wirującej karuzeli. Okazuje się jednak, że nie wszystkie układy są sobie równe pod względem praw fizyki!

- **Układ inercjalny** (*inertial frame*): porusza się ze **stałym wektorem prędkości** ($\vec{v} = \text{const}$, czyli przyspieszenie układu wynosi zero – w szczególności może po prostu spoczywać). Przykład: chodnik przy ulicy, ale również wagon szybkiego pociągu jadącego po prostym torze z idealnie stałą prędkością $160\text{ km/h}$! W takim układzie pierwsza zasada Newtona działa bez żadnego zgrzytu: jeśli żadne realne ciało nie pcha plecaka, to plecak sam nie ruszy.
- **Układ nieinercjalny** (*non-inertial frame*): porusza się z **niezerowym przyspieszeniem** ($\vec{a} \neq \vec{0}$) – czyli przyspiesza, hamuje albo skręca (obraca się). Przykład: startująca lub zatrzymująca się winda, hamujący autobus, rozpędzający się samolot na pasie startowym, kręcąca się karuzela.

```callout
kind: definicja
title: Układ inercjalny i układ nieinercjalny
text: '**Układ inercjalny** to układ odniesienia, w którym obowiązuje pierwsza zasada dynamiki Newtona (układ spoczywa lub porusza się ruchem jednostajnym prostoliniowym). Każdy układ poruszający się względem układu inercjalnego z przyspieszeniem (przyspieszający, hamujący lub obracający się) jest **układem nieinercjalnym**.'
```

```callout
kind: ciekawostka
title: Czy Ziemia jest idealnym układem inercjalnym?
text: 'Ściśle biorąc – nie! Ziemia wiruje wokół własnej osi i krąży po orbicie wokół Słońca, więc każdy punkt na jej powierzchni ma niewielkie przyspieszenie. W skali całej planety objawia się ono między innymi skręcaniem wiatrów w wielkich cyklonach (efekt Coriolisa). W codziennych zadaniach na małych dystansach przyspieszenie to jest jednak tak małe, że powierzchnię Ziemi możemy z ogromną dokładnością traktować jako układ inercjalny.'
```

## Ten sam autobus, dwa opisy: chodnik kontra wnętrze

Najważniejsza umiejętność w tym temacie to zobaczenie **dokładnie tego samego hamowania** z dwóch kamer naraz: z kamery ustawionej na chodniku oraz z kamery przykręconej do sufitu autobusu.

```steps
title: Dwa punkty widzenia na hamujący autobus
steps:
  - icon: 🚌
    title: 'Stan przed hamowaniem'
    text: 'Autobus i stojący w nim pasażer (oraz plecak na gładkiej podłodze) jadą razem w prawo ze stałą prędkością $15\text{ m/s}$ ($54\text{ km/h}$). W tej chwili autobus jest układem inercjalnym.'
  - icon: 🎥
    title: 'Kamera 1 – z chodnika (układ inercjalny)'
    text: 'Kierowca hamuje: asfalt działa na opony siłą tarcia skierowaną **w lewo**, więc autobus zwalnia (jego przyspieszenie $\vec{a}$ wskazuje **w lewo**). A co z plecakiem na śliskiej podłodze? Żadna siła pozioma nie ciągnie go w lewo! Zgodnie z **I zasadą Newtona** plecak po prostu **jedzie dalej w prawo** ze starą prędkością $15\text{ m/s}$, podczas gdy autobus wyhamowuje pod nim! **Nikt nie popchnął plecaka ani pasażera do przodu!**'
  - icon: 📷
    title: 'Kamera 2 – ze środka autobusu (układ nieinercjalny)'
    text: 'Dla kamery przykręconej do sufitu podłoga i fotele stoją w miejscu. A jednak plecak, którego nikt nie dotknął, nagle rusza z kopyta w stronę przedniej szyby! Wygląda to tak, jakby złamana została I zasada Newtona. Żeby równania mechaniki znów działały także wewnątrz autobusu, wprowadzamy **pozorną siłę bezwładności** $\vec{F}_{\text{b}}$, skierowaną **przeciwnie** do przyspieszenia autobusu – czyli do przodu!'
done: Widzę różnicę między opisem z zewnątrz i ze środka
```

Porównaj oba obrazy na schemacie:

```text
Jazda w prawo (v --->), autobus HAMUJE (przyspieszenie a <--- w lewo):

  [WIDOK Z CHODNIKA - uklad inercjalny]
    Autobus zwalnia:  <--- a (hamuje asfalt)
    Plecak na podlodze: brak sily poziomej -> leci dalej w prawo ze stara v!
    Wniosek: to autobus uciekl do tylu spod plecaka.

  [WIDOK Z WNETRZA AUTOBUSU - uklad nieinercjalny]
    Podloga "stoi", a na plecak dziala pozorna sila bezwladnosci:
      [ PLECAK ] ---- F_b = -m*a ----> (do przodu!)
    Wniosek: w ukladzie autobusu plecak przyspiesza do przodu dzieki sile F_b.
```

W układzie nieinercjalnym poruszającym się ruchem postępowym z przyspieszeniem $\vec{a}_{\text{ukł}}$ na każde ciało o masie $m$ działa **siła bezwładności** (*inertial force*):

$$
\vec{F}_{\text{b}} = -m \cdot \vec{a}_{\text{ukł}}
$$

Znak **minus** ma tutaj kluczowe znaczenie fizyczne – oznacza **zwrot przeciwny** do wektora przyspieszenia układu $\vec{a}_{\text{ukł}}$ (indeks $\text{ukł}$ przypomina, że chodzi o przyspieszenie samego pojazdu/układu, a nie o przyspieszenie plecaka względem podłogi!):
- gdy samochód **przyspiesza do przodu** ($\vec{a}$ skierowane do przodu) $\rightarrow$ siła bezwładności $\vec{F}_{\text{b}}$ wciska pasażerów **w tył** (w oparcie fotela),
- gdy samochód **hamuje** ($\vec{a}$ skierowane do tyłu) $\rightarrow$ siła bezwładności $\vec{F}_{\text{b}}$ rzuca pasażerów **do przodu** (w stronę pasów bezpieczeństwa).

```callout
kind: uwaga
title: 'Dlaczego mówimy „siła pozorna”, skoro guz na czole jest prawdziwy?'
text: 'Określenie „siła pozorna” (ang. *fictitious force*) nie oznacza, że jej skutki są urojone – w hamującym aucie pasy bezpieczeństwa naprawdę muszą Cię utrzymać! Słowo „pozorna” znaczy w fizyce coś bardzo precyzyjnego: **ta siła nie pochodzi od żadnego drugiego ciała** i **nie ma swojej pary akcji i reakcji z III zasady Newtona**. Znika natychmiast, gdy tylko przeniesiesz swój opis z wnętrza pojazdu na chodnik.'
```

## Ile waży szarpnięcie? Liczymy siłę bezwładności

Sprawdź na liczbach, jak potężna potrafi być siła bezwładności podczas codziennej jazdy.

### Przykład rozwiązany: Ruszanie i awaryjne hamowanie autobusu

```derivation
title: 'Przykład rozwiązany – Ruszanie i awaryjne hamowanie autobusu'
intro: 'W autobusie stoi osoba o masie $m = 60\text{ kg}$, a na gładkim stoliku leży telefon o masie $m_{\text{tel}} = 0{,}2\text{ kg}$. Obliczamy wartość i określamy zwrot siły bezwładności w układzie autobusu: 1) gdy autobus rusza do przodu z przyspieszeniem $a_1 = 2\text{ m/s}^2$, 2) gdy kierowca hamuje awaryjnie z opóźnieniem $a_2 = 8\text{ m/s}^2$.'
steps:
  - label: 'Krok 1 – Ruszanie: siła bezwładności dla pasażera'
    text: 'Podczas ruszania przyspieszenie $\vec{a}_1$ wskazuje do przodu, więc siła bezwładności $\vec{F}_{\text{b}1}$ jest skierowana **do tyłu**. Jej wartość wyznaczamy ze wzoru:'
    eq: 'F_{\text{b}1} = m \cdot a_1'
    op: 'Podstawiamy masę pasażera i przyspieszenie autobusu'
    why: 'Symbol $m$ pochodzi od ang. *mass* (masa), $a$ od *acceleration* (przyspieszenie układu), a $F_{\text{b}}$ oznacza siłę bezwładności (ang. *inertial force*). Podstawiamy $m = 60\text{ kg}$ oraz $a_1 = 2\text{ m/s}^2$.'
  - eq: 'F_{\text{b}1} = 60\text{ kg} \cdot 2\,\frac{\text{m}}{\text{s}^2}'
    op: 'Wykonujemy mnożenie i zapisujemy wynik w niutonach'
    why: 'Mnożymy $60 \cdot 2 = 120$. Z definicji niutona $1\text{ N} = 1\,\frac{\text{kg} \cdot \text{m}}{\text{s}^2}$, więc iloczyn jednostek daje bezpośrednio niutony ($\text{N}$).'
  - eq: 'F_{\text{b}1} = 120\text{ N}'
    note: 'Zwrot: **do tyłu** (przeciwnie do przyspieszenia ruszającego autobusu).'
    op: 'Obliczamy siłę bezwładności dla telefonu w tym samym autobusie'
    why: 'Wszystkie przedmioty w autobusie podlegają temu samemu przyspieszeniu układu $a_1 = 2\text{ m/s}^2$ – zmienia się wyłącznie masa obiektu.'
  - label: 'Krok 2 – Ruszanie: siła bezwładności dla telefonu'
    eq: 'F_{\text{b,tel}} = m_{\text{tel}} \cdot a_1'
    op: 'Podstawiamy masę telefonu $m_{\text{tel}} = 0{,}2\text{ kg}$ oraz $a_1 = 2\text{ m/s}^2$'
    why: 'Siła bezwładności jest wprost proporcjonalna do masy ciała, więc dla lekkiego telefonu wyjdzie znacznie mniejsza.'
  - eq: 'F_{\text{b,tel}} = 0{,}2\text{ kg} \cdot 2\,\frac{\text{m}}{\text{s}^2}'
    op: 'Obliczamy wartość iloczynu'
    why: 'Mnożymy $0{,}2 \cdot 2 = 0{,}4$, a jednostka $\frac{\text{kg} \cdot \text{m}}{\text{s}^2}$ to niuton ($\text{N}$).'
  - eq: 'F_{\text{b,tel}} = 0{,}4\text{ N}'
    note: 'Zwrot: **do tyłu**.'
    op: 'Przechodzimy do awaryjnego hamowania ($a_2 = 8\text{ m/s}^2$)'
    why: 'Podczas hamowania wektor przyspieszenia $\vec{a}_2$ jest skierowany do tyłu, więc siła bezwładności $\vec{F}_{\text{b}2} = -m\vec{a}_2$ działa **do przodu**.'
  - label: 'Krok 3 – Awaryjne hamowanie: siła bezwładności dla pasażera'
    eq: 'F_{\text{b}2} = m \cdot a_2'
    op: 'Podstawiamy masę pasażera $m = 60\text{ kg}$ i opóźnienie $a_2 = 8\text{ m/s}^2$'
    why: 'Opóźnienie jest cztery razy większe niż przyspieszenie przy ruszaniu, więc siła bezwładności wzrośnie czterokrotnie.'
  - eq: 'F_{\text{b}2} = 60\text{ kg} \cdot 8\,\frac{\text{m}}{\text{s}^2}'
    op: 'Wykonujemy mnożenie'
    why: 'Obliczamy $60 \cdot 8 = 480$ i zapisujemy jednostkę siły jako $\text{N}$.'
  - eq: 'F_{\text{b}2} = 480\text{ N}'
result: 'Podczas ruszania na pasażera działa do tyłu siła bezwładności $F_{\text{b}1} = 120\text{ N}$, a na telefon $F_{\text{b,tel}} = 0{,}4\text{ N}$. Podczas awaryjnego hamowania na pasażera działa do przodu siła $F_{\text{b}2} = 480\text{ N}$.'
```

**Wnioski z liczb:** Przy łagodnym ruszaniu czujesz szarpnięcie do tyłu o wartości $120\text{ N}$ (jakby ktoś poziomo ciągnął Cię za plecak o masie $12\text{ kg}$). Podczas awaryjnego hamowania siła bezwładności rośnie aż do $480\text{ N}$ – to ponad $80\%$ całego Twojego ciężaru ($60\text{ kg} \cdot 9{,}81\text{ m/s}^2 \approx 589\text{ N}$)! W czasie zderzenia opóźnienie bywa wielokrotnie większe, dlatego żadne ludzkie ręce nie są w stanie utrzymać ciała – przed wypadnięciem chronią wyłącznie pasy bezpieczeństwa.

## Zagadka dla mistrzów: w którą stronę pochyli się balonik z helem?

Wyobraź sobie samochód ze szczelnie zamkniętymi szybami. Do lusterka wstecznego przywiązano ciężką zawieszkę (wahadełko), a do podłogi przywiązano na nitce **balonik napełniony helem**, który unosi się pod sufitem.

Samochód gwałtownie **przyspiesza do przodu**!
- Co zrobi zawieszka przy lusterku? Odchyli się **do tyłu**, bo działa na nią siła bezwładności $\vec{F}_{\text{b}}$ skierowana w tył (przeciwnie do przyspieszenia $\vec{a}$).
- **A w którą stronę odchyli się balonik z helem?!**

Większość ludzi odruchowo odpowiada: „też do tyłu, jak wszystko inne w aucie!”. A tymczasem **balonik z helem pochyla się wyraźnie DO PRZODU**, w stronę przyspieszenia samochodu!

**Głębokie „dlaczego?”: niewidzialny ocean powietrza w kabinie**

Wnętrze samochodu wcale nie jest puste – wypełnia je powietrze o gęstości około $1{,}2\text{ kg/m}^3$. Hel wewnątrz balonika ma gęstość zaledwie około $0{,}18\text{ kg/m}^3$, czyli powietrze jest od niego **blisko $7$ razy gęstsze** (ma $7$ razy większą masę w każdym litrze objętości!).

Kiedy auto przyspiesza do przodu, siła bezwładności $\vec{F}_{\text{b}} = -m\vec{a}$ działa do tyłu na **wszystko** wewnątrz kabiny – w tym na samo powietrze! Ponieważ każdy litr powietrza ma $7$ razy większą masę niż litr helu, powietrze „spływa” ku tylnej szybie ze znacznie większą siłą bezwładności. Z tyłu kabiny ciśnienie powietrza minimalnie rośnie, a z przodu minimalnie spada.

Dokładnie tak samo jak cięższa woda spływa na dno basenu i wypycha lekką piłkę plażową w górę (siła wyporu!), tak tutaj gęstsze powietrze napierające do tyłu **wypycha lekki balonik z helem do przodu**!

```text
Samochod PRZYSPIESZA w prawo (a --->):

  Zawieszka (ciezsza od powietrza):     Balonik z helem (lzejszy od powietrza):
          o (punkt zaczepienia)                      ( He )
         /                                          /
        /   <-- F_b ciagnie w tyl                  /   <-- powietrze splywa w tyl
       O                                          /        i wypycha hel w PRZOD!
  Odchyla sie DO TYLU                      ------*------ (podloga)
                                           Odchyla sie DO PRZODU!
```

Możesz na to spojrzeć jeszcze prościej: w układzie przyspieszającego auta „skuteczny dół” (wypadkowy kierunek grawitacji $\vec{g}$ i przyspieszenia bezwładności $-\vec{a}_{\text{ukł}}$) wskazuje lekko **w dół i w tył**. Ciężka zawieszka zwisa w ten „skuteczny dół” (w tył), a lekki hel unosi się w przeciwną stronę – w „skuteczną górę” (w górę i **do przodu**)!

## Sprawdź oba punkty widzenia w zadaniach

```reveal
title: 'Zadanie 1: Walizka na kółkach w ruszającym pociągu'
prompt: 'Pociąg rusza ze stacji po prostym torze z przyspieszeniem $a = 1{,}5\text{ m/s}^2$. Na idealnie gładkiej podłodze wagonu stoi niezabezpieczona walizka na kółkach o masie $m = 16\text{ kg}$ (pomijamy opory toczenia). Opisz zachowanie walizki z punktu widzenia osoby stojącej na peronie oraz pasażera w wagonie. Oblicz wartość siły bezwładności działającej na walizkę w układzie wagonu.'
hint: 'Na peronie pociąg rusza pod walizką; w wagonie użyj wzoru $F_{\text{b}} = m \cdot a$.'
steps:
  - label: 'Krok 1 – Opis z peronu (układ inercjalny)'
    text: 'Na walizkę na idealnie gładkiej podłodze nie działa żadna pozioma siła. Zgodnie z I zasadą Newtona walizka **pozostaje w miejscu** względem peronu, podczas gdy podłoga pociągu odjeżdża spod niej do przodu.'
    op: 'Przechodzimy do opisu z wnętrza wagonu (układ nieinercjalny)'
    why: 'Ruszający pociąg ma niezerowe przyspieszenie $\vec{a}$ skierowane do przodu, więc w układzie wagonu wprowadzamy pozorną siłę bezwładności $\vec{F}_{\text{b}} = -m\vec{a}$, skierowaną **do tyłu**.'
  - label: 'Krok 2 – Obliczamy wartość siły bezwładności w wagonie'
    eq: 'F_{\text{b}} = m \cdot a'
    op: 'Podstawiamy masę walizki i przyspieszenie pociągu'
    why: 'Symbol $m$ pochodzi od ang. *mass* ($m = 16\text{ kg}$), a $a$ od *acceleration* ($a = 1{,}5\text{ m/s}^2$).'
  - eq: 'F_{\text{b}} = 16\text{ kg} \cdot 1{,}5\,\frac{\text{m}}{\text{s}^2}'
    op: 'Wykonujemy mnożenie i zapisujemy jednostkę w niutonach'
    why: 'Obliczamy $16 \cdot 1{,}5 = 24$, a iloczyn jednostek $\frac{\text{kg} \cdot \text{m}}{\text{s}^2}$ daje dokładnie niuton ($\text{N}$).'
  - eq: 'F_{\text{b}} = 24\text{ N}'
result: 'Z punktu widzenia osoby na peronie walizka stoi w miejscu, a pociąg rusza pod nią. W układzie wagonu na walizkę działa skierowana **do tyłu** pozorna siła bezwładności o wartości $F_{\text{b}} = 24\text{ N}$, która rozpędza ją w stronę końca wagonu.'
```

```reveal
title: 'Zadanie 2: Ostry zakręt w lewo'
prompt: 'Samochód gwałtownie skręca w lewo na skrzyżowaniu, a pasażer siedzący na tylnej kanapie czuje, że coś mocno dociska go do prawych drzwi. Wyjaśnij to zjawisko z perspektywy drona wiszącego nad skrzyżowaniem (układ inercjalny) oraz z wnętrza samochodu (układ nieinercjalny).'
hint: 'Pamiętaj, że skręcający samochód zmienia kierunek prędkości, więc ma przyspieszenie (skierowane w lewo – do środka zakrętu!).'
answer: 'Z perspektywy drona (układ inercjalny) pasażer po prostu porusza się dalej po linii prostej zgodnie ze swoją bezwładnością (I zasada Newtona), podczas gdy samochód zakręca w lewo – to prawe drzwi „najeżdżają” na pasażera i zmuszają go do skrętu! Z wnętrza samochodu (układ nieinercjalny, który przyspiesza w lewo – do środka łuku) na pasażera działa pozorna siła bezwładności skierowana w prawo (na zewnątrz zakrętu), dociskająca go do prawych drzwi.'
```

```match
title: 'Układy odniesienia i zwrot siły bezwładności'
task: 'Dopasuj każdą sytuację do odpowiedniego opisu układu lub kierunku siły bezwładności.'
pairs:
  - { left: 'Pociąg jadący prosto ze stałą prędkością $140\text{ km/h}$', right: 'Układ inercjalny ($\vec{F}_{\text{b}} = \vec{0}$)' }
  - { left: 'Samochód przyspieszający do przodu', right: 'Układ nieinercjalny – siła bezwładności działa do tyłu' }
  - { left: 'Autobus hamujący przed światłami', right: 'Układ nieinercjalny – siła bezwładności działa do przodu' }
  - { left: 'Winda ruszająca z parteru w górę', right: 'Układ nieinercjalny – siła bezwładności działa w dół (czujesz „cięższe nogi”)' }
  - { left: 'Balonik z helem w przyspieszającym aucie', right: 'Pochyla się do przodu, wypychany przez gęstsze powietrze spływające do tyłu' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Który z poniższych obiektów może służyć jako układ inercjalny?'
    options:
      - text: 'Wagon metra jadący po prostym torze z idealnie stałą prędkością $72\text{ km/h}$.'
        correct: true
      - text: 'Karuzela łańcuchowa obracająca się ze stałą szybkością.'
        feedback: 'W ruchu po okręgu nieustannie zmienia się kierunek prędkości, więc karuzela ma niezerowe przyspieszenie – jest układem nieinercjalnym.'
      - text: 'Samochód ruszający spod świateł z coraz większą prędkością.'
        feedback: 'Przyspieszający samochód ma $\vec{a} \neq \vec{0}$, więc jest układem nieinercjalnym.'
      - text: 'Winda zwalniająca przed dziesiątym piętrem.'
        feedback: 'Hamująca winda zmienia prędkość, więc jest układem nieinercjalnym.'
    explanation: 'Układ inercjalny nie musi spoczywać – wystarczy, że porusza się po linii prostej ze stałą prędkością ($\vec{a} = \vec{0}$).'
  - question: 'W tramwaju, który nagle zahamował, stojący pasażer poleciał do przodu. Jak wyjaśni to obserwator stojący na przystanku (w układzie inercjalnym)?'
    options:
      - text: 'Tramwaj wyhamował pod stopami pasażera, a jego górna część ciała z powodu bezwładności nadal poruszała się do przodu z dotychczasową prędkością.'
        correct: true
      - text: 'Na pasażera zadziałała realna siła oddziaływania od foteli popychająca go do przodu.'
        feedback: 'Fotele nie dotykają stojącego pasażera i nie działają na niego żadną siłą do przodu.'
      - text: 'W układzie przystanku pojawiła się siła bezwładności rzucająca pasażera do przodu.'
        feedback: 'Siłę bezwładności wprowadza się wyłącznie w układzie nieinercjalnym (tramwaju), nigdy w inercjalnym układzie przystanku!'
    explanation: 'W układzie inercjalnym (z przystanku) nie ma żadnej siły bezwładności – ciało pasażera po prostu zachowuje swoją prędkość zgodnie z I zasadą Newtona, gdy podłoga tramwaju zwalnia.'
  - question: 'Samochód przyspiesza do przodu z przyspieszeniem $a = 3\text{ m/s}^2$. Jaką wartość i zwrot ma siła bezwładności działająca w układzie auta na kierowcę o masie $m = 70\text{ kg}$?'
    options:
      - text: '$210\text{ N}$, skierowana do tyłu (w oparcie fotela)'
        correct: true
      - text: '$210\text{ N}$, skierowana do przodu'
        feedback: 'Wartość $210\text{ N}$ jest poprawna, ale siła bezwładności ma zawsze zwrot przeciwny do przyspieszenia układu ($\vec{F}_{\text{b}} = -m\vec{a}$), czyli do tyłu.'
      - text: '$70\text{ N}$, skierowana do tyłu'
        feedback: 'Pomnóż masę $70\text{ kg}$ przez przyspieszenie $3\text{ m/s}^2$, a otrzymasz $210\text{ N}$.'
    explanation: |
      Korzystamy ze wzoru na siłę bezwładności w układzie nieinercjalnym:

      $$
      \vec{F}_{\text{b}} = -m\vec{a}
      $$

      Obliczamy wartość siły dla $m = 70\text{ kg}$ oraz $a = 3\text{ m/s}^2$:

      $$
      F_{\text{b}} = 70\text{ kg} \cdot 3\,\frac{\text{m}}{\text{s}^2}
      $$

      $$
      F_{\text{b}} = 210\text{ N}
      $$

      Znak minus we wzorze oznacza zwrot przeciwny do przyspieszenia samochodu, czyli **do tyłu** (w oparcie fotela).
  - question: 'Dlaczego balonik napełniony helem w szczelnie zamkniętym, przyspieszającym do przodu samochodzie odchyla się w stronę przedniej szyby?'
    options:
      - text: 'Ponieważ gęstsze powietrze w kabinie podlega silniejszemu działaniu siły bezwładności do tyłu, więc „spływa” ku tyłowi i wypycha lżejszy hel do przodu.'
        correct: true
      - text: 'Ponieważ hel ma ujemną masę i siła bezwładności ciągnie go w przeciwną stronę niż zwykłe ciała.'
        feedback: 'Hel ma zupełnie zwykłą, dodatnią masę! Jego gęstość jest po prostu znacznie mniejsza niż gęstość otaczającego powietrza.'
      - text: 'Ponieważ na balonik działa wiatr wpadający przez przednią szybę.'
        feedback: 'Szyby są szczelnie zamknięte, a zresztą wiatr z przodu pchałby balonik do tyłu, nie do przodu.'
    explanation: 'To zjawisko wyporu w układzie nieinercjalnym: powietrze ma znacznie większą masę w tej samej objętości niż hel, więc mocniej przemieszcza się do tyłu, wypierając balonik z helem do przodu.'
```

## Podsumowanie

- **Układ inercjalny** spoczywa lub porusza się ze stałym wektorem prędkości ($\vec{a} = \vec{0}$); **układ nieinercjalny** przyspiesza, hamuje lub skręca ($\vec{a} \neq \vec{0}$).
- W **układzie inercjalnym** (z chodnika) w hamującym autobusie nikt Cię nie pcha – to pojazd zwalnia pod Tobą, a Twoje ciało zachowuje starą prędkość zgodnie z I zasadą Newtona.
- W **układzie nieinercjalnym** (wewnątrz pojazdu) opisujemy ten sam ruch, wprowadzając **siłę bezwładności** $\vec{F}_{\text{b}} = -m\vec{a}_{\text{ukł}}$, skierowaną zawsze **przeciwnie** do przyspieszenia układu.
- Siła bezwładności jest **siłą pozorną** (*fictitious force*) – nie pochodzi od żadnego konkretnego drugiego ciała i nie ma pary akcji i reakcji.
- W przyspieszającym aucie ciężka zawieszka odchyla się do tyłu, lecz lekki balonik z helem pochyla się **do przodu**, wypychany przez gęstsze powietrze „spływające” ku tyłowi kabiny.
