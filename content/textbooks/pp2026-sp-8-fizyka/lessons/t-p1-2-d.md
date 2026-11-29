---
title: "Obserwacje nocnego nieba: gwiazdozbiory i planety"
requirements: ["p1.2.d"]
minutes: 45
status: szkic
goals:
  - 'przygotujesz wzrok i prosty sprzęt do bezpiecznych obserwacji nocnego nieba,'
  - 'odnajdziesz Gwiazdę Polarną z pomocą Wielkiego Wozu oraz rozpoznasz wybrane gwiazdozbiory sezonowe,'
  - 'odróżnisz gołym okiem planety od gwiazd oraz rozpoznasz fazy Księżyca i przelot Międzynarodowej Stacji Kosmicznej (ISS),'
  - 'poprowadzisz dziennik obserwacji i wyjaśnisz, na czym polega problem zanieczyszczenia światłem.'
keywords: [gwiazdozbiór, Gwiazda Polarna, Wielki Wóz, Orion, Trójkąt Letni, Kasjopeja, planeta, adaptacja wzroku, zanieczyszczenie światłem, ISS]
---

## Niebo, którego nie widać z oświetlonego chodnika

Wyjdź w bezchmurny wieczór z jasnego pokoju na podwórko i spójrz w górę. Przez pierwszą minutę zobaczysz może kilkanaście najjaśniejszych punktów. Łatwo wtedy machnąć ręką i uznać, że „dzisiaj nic nie widać”.

Ale jeśli odejdziesz od latarni, wyłączysz ekran telefonu i poczekasz w ciemności dwadzieścia minut, wydarzy się coś niezwykłego. Z czarnego tła zaczną wyłaniać się dziesiątki, a z dala od miasta – tysiące gwiazd. Zarys gwiazdozbiorów nabierze ostrości, a w bezksiężycową noc można dostrzec nawet delikatną, mleczną wstęgę naszej Galaktyki – Drogi Mlecznej.

Do pierwszych prawdziwych obserwacji astronomicznych nie trzeba drogiego teleskopu. Najważniejsze narzędzia to własne oczy, cierpliwość, obrotowa mapa nieba lub aplikacja (np. Stellarium) – i ewentualnie zwykła lornetka.

## Adaptacja wzroku i walka z zanieczyszczeniem światłem

Sprawdź najpierw w modelu, co dzieje się z niebem, gdy oczy przyzwyczajają się do ciemności.

```scene
model: fizyka/nocne-niebo
title: Oko w ciemności i łuna nad miastem
caption: 'Zimowe niebo nad południowym horyzontem, 15 stycznia o 22:00. Czas w ciemności płynie w modelu szybciej – 30 minut w 12 sekund. Słabe gwiazdy tła są rozmieszczone umownie, a „widać ok. … gwiazd” dotyczy całego nieba nad horyzontem.'
height: 460
params: { tryb: wzrok, widok: poludnie, pora: zima }
controls:
  - { id: luna, label: Zanieczyszczenie światłem, type: slider, min: 0, max: 100, step: 1, value: 0, unit: '%' }
  - { id: nazwy, label: Linie gwiazdozbiorów, type: toggle, value: true }
steps:
  - title: Prosto z jasnego pokoju
    text: 'Wychodzisz z oświetlonego pokoju pod ciemne niebo. Oczy nie są jeszcze gotowe: widać tylko kilka–kilkanaście najjaśniejszych punktów, np. Syriusza, Betelgezę i Rigel.'
    state: { minuty: 0, luna: 0 }
  - title: Źrenica – kilka sekund
    text: 'Źrenica rozszerza się w kilka sekund i wpuszcza więcej światła. To pomaga, ale niewiele. Kliknij w scenie **czekaj** i patrz, jak przybywa gwiazd.'
    focus: oko
    state: { minuty: 0, luna: 0 }
  - title: Pręciki – 20–30 minut
    text: 'W słabym świetle widzimy dzięki **pręcikom** w siatkówce. Odbudowa ich światłoczułego barwnika trwa 20–30 minut. Potem widać tysiące gwiazd, a nawet mleczną smugę Drogi Mlecznej.'
    state: { minuty: 0, luna: 0, czekaj: true }
  - title: Jedno zerknięcie na telefon
    text: 'Kliknij **telefon**. Białe światło ekranu w sekundę kasuje adaptację – słabe gwiazdy znikają i trzeba czekać od nowa.'
    state: { minuty: 30, luna: 0 }
  - title: Czerwona latarka
    text: 'Teraz kliknij **latarka**. Pręciki są prawie niewrażliwe na słabe czerwone światło, więc adaptacja zostaje. Dlatego mapę nieba oświetla się czerwoną latarką.'
    state: { minuty: 30, luna: 0 }
  - title: Łuna nad miastem
    text: 'Latarnie, reklamy i reflektory świecą też w górę. To światło rozprasza się w powietrzu i tworzy jasną **łunę**. Przesuń suwak: najpierw znika Droga Mleczna, potem coraz jaśniejsze gwiazdy.'
    focus: latarnia
    state: { minuty: 30, luna: 70 }
  - title: Ciemne niebo
    text: 'Z dala od latarni, po pełnej adaptacji, niebo wygląda zupełnie inaczej. Ciemne niebo to też mniej zmarnowanej energii i spokojna noc dla zwierząt.'
    state: { minuty: 30, luna: 0 }
parts:
  - id: oko
    name: Oko
    text: 'Źrenica rozszerza się w ciemności w kilka sekund. Pasek pod okiem pokazuje, jak bardzo są już gotowe pręciki – pełna adaptacja trwa 20–30 minut.'
  - id: droga-mleczna
    name: Droga Mleczna
    text: Delikatna, mleczna smuga – dysk naszej Galaktyki widziany od środka. Widać ją tylko pod ciemnym niebem i po adaptacji wzroku.
  - id: latarnia
    name: Latarnia
    text: Źle osłonięta latarnia świeci także w górę. To światło niczego nie oświetla, za to rozjaśnia niebo i marnuje energię elektryczną.
  - id: orion
    name: Orion
    text: Zimowy gwiazdozbiór z trzema gwiazdami Pasa w równej linii. Jego najjaśniejsze gwiazdy widać nawet z miasta.
  - id: syriusz
    name: Syriusz
    text: Najjaśniejsza gwiazda nocnego nieba. Widać ją nawet przez łunę dużego miasta i tuż po wyjściu z jasnego pokoju.
```

Kiedy przechodzisz z jasnego pomieszczenia w mrok, źrenice oczu rozszerzają się w kilka sekund, ale to dopiero ułamek sukcesu. W siatkówce oka znajdują się komórki zwane **pręcikami**, które odpowiadają za widzenie w słabym świetle. Odbudowa światłoczułego barwnika w pręcikach trwa około **20–30 minut** – ten proces nazywamy **adaptacją wzroku do ciemności**.

Wystarczy jedno zerknięcie na jasny, biały ekran smartfona, żeby w sekundę zresetować całą adaptację i stracić zdolność widzenia słabych gwiazd na kolejne kilkanaście minut!

- **Dlaczego czerwone światło?** Pręciki są niemal niewrażliwe na słabe światło czerwone. Dlatego astronomowie korzystają z latarek z czerwoną szybką (można okleić zwykłą latarkę czerwoną bibułką lub folią) oraz włączają **tryb nocny** (czerwony ekran) w aplikacjach astronomicznych.
- **Zanieczyszczenie światłem (*light pollution*):** źle zaprojektowane latarnie uliczne, reklamy i reflektory świecą w górę zamiast na chodnik. Ich światło rozprasza się w powietrzu, tworząc nad miastami jasną łunę, która zasłania słabsze gwiazdy, marnuje ogromne ilości energii elektrycznej i zaburza cykl dobowy nocnych zwierząt.

```callout
kind: wskazowka
title: Checklista przed wyjściem na obserwacje
text: 'Zabierz: **ciepłe ubranie** (po zachodzie Słońca temperatura spada bardzo szybko, nawet latem!), **czerwoną latarkę**, **obrotową mapę nieba** lub aplikację typu Stellarium w trybie nocnym, **notatnik i ołówek** (długopis potrafi zamarznąć na chłodzie) oraz – jeśli jest pod ręką – **lornetkę** (np. $7\times 50$ lub $10\times 50$). Na nocne obserwacje poza domem zawsze wychodź pod opieką osoby dorosłej!'
```

## Kompas na niebie – Gwiazda Polarna i gwiazdozbiory pór roku

Zanim przeczytasz instrukcję, obejrzyj niebo w modelu – najpierw nad północnym horyzontem.

```scene
model: fizyka/nocne-niebo
title: Kompas na niebie
caption: 'Niebo nad Polską (52° szerokości geograficznej) o 22:00, w połowie miesiąca. Położenia gwiazd są prawdziwe, a rysunek przypomina widok w programie planetarium. „Obracaj niebo” – 6 godzin nocy mija w 10 sekund.'
height: 460
params: { tryb: kompas }
controls:
  - id: widok
    label: Patrzysz na
    type: choice
    options: [{ value: polnoc, label: północ }, { value: poludnie, label: południe }]
    value: polnoc
  - id: pora
    label: Pora roku
    type: choice
    options: [{ value: zima, label: zima }, { value: wiosna, label: wiosna }, { value: lato, label: lato }, { value: jesien, label: jesień }]
    value: zima
  - { id: pomoc, label: Linie prowadzące, type: toggle, value: false }
  - { id: slady, label: Ślady gwiazd, type: toggle, value: true }
steps:
  - title: Patrzymy na północ
    text: 'Nad północnym horyzontem świeci **Gwiazda Polarna**. Nie jest bardzo jasna, ale wskazuje północ. Jej wysokość nad horyzontem to mniej więcej szerokość geograficzna – w Polsce ok. 50–54°.'
    focus: gwiazda-polarna
    state: { widok: polnoc, pora: zima, pomoc: false }
  - title: Wielki Wóz
    text: 'Najłatwiej zacząć od **Wielkiego Wozu**: siedem jasnych gwiazd w kształcie rondla z rączką (dyszlem). Zimą wieczorem stoi po prawej stronie Polarnej.'
    focus: wielki-woz
    state: { widok: polnoc, pora: zima, pomoc: false }
  - title: Pięć razy dalej
    text: 'Weź dwie tylne gwiazdy miski – te najdalej od dyszla. Przedłuż odcinek między nimi mniej więcej **5 razy** w stronę otwarcia miski. Pierwsza wyraźna gwiazda na tej linii to Polarna.'
    focus: wskazowka
    state: { widok: polnoc, pora: zima, pomoc: true }
  - title: Po drugiej stronie – Kasjopeja
    text: 'Idź wzrokiem dalej, na drugą stronę Polarnej. Pięć jasnych gwiazd układa się w literę **W** albo **M** – to Kasjopeja.'
    focus: kasjopeja
    state: { widok: polnoc, pora: zima, pomoc: true }
  - title: Niebo się obraca
    text: 'Ziemia obraca się wokół osi, więc niebo krąży wokół Polarnej – patrząc na północ, w lewo, przeciwnie do wskazówek zegara. Polarna prawie stoi. Wielki Wóz i Kasjopeja w Polsce nigdy nie zachodzą.'
    state: { widok: polnoc, pora: zima, pomoc: false, slady: true, obrot: true }
  - title: Wiosną o tej samej godzinie
    text: 'Z miesiąca na miesiąc o tej samej godzinie niebo jest obrócone trochę dalej. Wiosną wieczorem Wielki Wóz stoi wysoko nad Polarną, a jesienią – nisko nad horyzontem.'
    focus: wielki-woz
    state: { widok: polnoc, pora: wiosna, pomoc: false }
  - title: 'Zima na południu: Orion i Syriusz'
    text: 'Odwróćmy się na południe. Zimą króluje **Orion**: trzy gwiazdy Pasa w równej linii, wyżej czerwonawa Betelgeza, niżej niebieskobiały Rigel. Pas przedłużony w lewo i w dół prowadzi do **Syriusza**.'
    state: { widok: poludnie, pora: zima, pomoc: true }
  - title: 'Lato: Trójkąt Letni'
    text: 'Latem wysoko na niebie świeci **Trójkąt Letni**: Wega, Deneb i Altair – trzy jasne gwiazdy z trzech różnych gwiazdozbiorów. Wiosną i jesienią poszukaj Lwa i Kwadratu Pegaza – przełącz porę roku.'
    focus: trojkat-letni
    state: { widok: poludnie, pora: lato, pomoc: false }
parts:
  - id: gwiazda-polarna
    name: Gwiazda Polarna
    text: Leży prawie dokładnie nad biegunem północnym nieba, więc w ciągu nocy niemal się nie przesuwa. Wskazuje kierunek północny. Należy do Małej Niedźwiedzicy.
  - id: wysokosc
    name: Wysokość Polarnej
    text: Kąt między horyzontem a Polarną. Jest mniej więcej równy szerokości geograficznej miejsca obserwacji – w Polsce ok. 50–54°.
  - id: wielki-woz
    name: Wielki Wóz
    text: Siedem jasnych gwiazd w kształcie rondla – część gwiazdozbioru Wielkiej Niedźwiedzicy. W Polsce nigdy nie zachodzi.
  - id: wskazowka
    name: Linie prowadzące
    text: Tylna krawędź miski Wielkiego Wozu przedłużona ok. 5 razy prowadzi do Polarnej, a dalej – do Kasjopei. Zimą Pas Oriona prowadzi do Syriusza.
  - id: kasjopeja
    name: Kasjopeja
    text: Pięć jasnych gwiazd w kształcie litery W lub M, po przeciwnej stronie Polarnej niż Wielki Wóz. W Polsce nigdy nie zachodzi.
  - id: mala-niedzwiedzica
    name: Mała Niedźwiedzica
    text: Mniejszy i słabszy „wóz”. Ostatnia gwiazda jego dyszla to Gwiazda Polarna.
  - id: orion
    name: Orion
    text: Zimowy gwiazdozbiór. Trzy gwiazdy Pasa w równej linii, wyżej czerwonawa Betelgeza, niżej niebieskobiały Rigel.
  - id: syriusz
    name: Syriusz
    text: Najjaśniejsza gwiazda nocnego nieba. Zimą znajdziesz ją, przedłużając Pas Oriona w lewo i w dół.
  - id: trojkat-letni
    name: Trójkąt Letni
    text: Wega (Lutnia), Deneb (Łabędź) i Altair (Orzeł) – trzy jasne gwiazdy z trzech gwiazdozbiorów, wysoko na letnim niebie.
  - id: lew
    name: Lew
    text: Wiosenny gwiazdozbiór. Jego głowa to „sierp” zakończony jasnym Regulusem.
  - id: pegaz
    name: Kwadrat Pegaza i Andromeda
    text: Jesienią wysoko na południu – duży kwadrat czterech gwiazd, od którego odchodzi łańcuch gwiazd Andromedy.
```

Gdy Ziemia obraca się wokół własnej osi, mamy wrażenie, że całe nocne niebo krąży powoli wokół jednego nieruchomego punktu. Na półkuli północnej tuż obok tego punktu znajduje się **Gwiazda Polarna** (w gwiazdozbiorze Małej Niedźwiedzicy). Wskazuje ona dokładnie kierunek północny, a jej wysokość nad horyzontem odpowiada naszej szerokości geograficznej – w Polsce jest to zawsze około $50^\circ\text{–}54^\circ$.

**Jak znaleźć Gwiazdę Polarną w 10 sekund?**
1. Odszukaj na niebie charakterystyczny „rondel” z siedmiu jasnych gwiazd – **Wielki Wóz** (część Wielkiej Niedźwiedzicy).
2. Spójrz na dwie tylne gwiazdy „miski” wozu (najdalej od dyszla).
3. Przedłuż odcinek między nimi **około 5 razy** w górę (w stronę, w którą otwarta jest miska). Pierwsza wyraźna gwiazda na tej linii to właśnie **Gwiazda Polarna**!
4. Jeśli pójdziesz wzrokiem jeszcze dalej na drugą stronę Polarnej, zauważysz pięć jasnych gwiazd ułożonych w wyraźną literę **W** lub **M** – to gwiazdozbiór **Kasjopei**.

| Pora roku (najlepsza widoczność wieczorem) | Co warto odnaleźć? | Jak to rozpoznać na niebie? |
|---|---|---|
| Cały rok (okolice północy) | Wielki Wóz, Mała Niedźwiedzica (Gwiazda Polarna), Kasjopeja | Wielki Wóz i Kasjopeja „krążą” po przeciwnych stronach Gwiazdy Polarnej i w Polsce nigdy nie zachodzą za horyzont |
| Zima | **Orion** i najjaśniejsza gwiazda nocnego nieba – **Syriusz** | W środku Oriona leżą trzy jasne gwiazdy w równej linii (**Pas Oriona**); wyżej świeci czerwonawa Betelgeza, niżej niebieskobiały Rigel. Przedłużenie Pasa w lewo i w dół prowadzi prosto do Syriusza |
| Lato | **Trójkąt Letni** | Ogromny trójkąt trzech bardzo jasnych gwiazd należących do różnych gwiazdozbiorów: **Wegi** (Lutnia), **Deneba** (Łabędź) i **Altaira** (Orzeł) |
| Wiosna i jesień | **Lew** (wiosną), **Kwadrat Pegaza** i **Andromeda** (jesienią) | Wiosną szukaj charakterystycznego „sierpa” z jasnym Regulusem na południu; jesienią duży kwadrat czterech gwiazd, od którego odchodzi pasmo Andromedy |

```callout
kind: ciekawostka
title: Czy gwiazdy w gwiazdozbiorze są blisko siebie?
text: 'Nie! **Gwiazdozbiór** to jedynie płaski obraz widziany z Ziemi – tak jak dwa drzewa stojące na jednej linii wzroku mogą wyglądać, jakby rosły obok siebie, choć jedno jest o kilometr dalej. Gwiazdy jednego gwiazdozbioru dzielą często setki lat świetlnych w głąb Kosmosu.'
```

## Planeta, gwiazda, Księżyc czy stacja kosmiczna ISS?

```scene
model: fizyka/nocne-niebo
title: Wędrowiec na tle gwiazd
caption: 'Mapa nieba wokół Lwa: północ u góry, wschód po lewej – tak jak na niebie, gdy patrzysz na południe. Gwiazdy stoją w miejscu, a planeta co tydzień jest gdzie indziej. Ruch Marsa jest uproszczony.'
height: 440
params: { tryb: planeta, widok: planeta }
controls:
  - { id: tydzien, label: Tydzień obserwacji, type: slider, min: 0, max: 8, step: 1, value: 0 }
  - { id: nazwy, label: Linie gwiazdozbioru, type: toggle, value: true }
steps:
  - title: Wiosenny Lew
    text: 'Wiosną wieczorem na południu świeci **Lew** z jasnym Regulusem. Obok gwiazdozbioru widać jeszcze jeden jasny, pomarańczowy punkt. Gwiazda czy planeta?'
    state: { tydzien: 0 }
  - title: Kto mruga?
    text: 'Gwiazdy są tak daleko, że docierają do nas jako idealne punkty – drgające powietrze rozchwiewa ich światło i gwiazdy **mrugają**. Planeta ma maleńką tarczę, drgania się uśredniają i świeci **równo**.'
    focus: planeta
    state: { tydzien: 0, migotanie: true }
  - title: Tydzień później
    text: 'Ta sama pora, to samo miejsce, tydzień później. Gwiazdy Lwa są tam, gdzie były – a pomarańczowy punkt przesunął się w lewo, na wschód.'
    focus: planeta
    state: { tydzien: 1 }
  - title: Dziennik obserwacji
    text: 'Co tydzień zaznaczamy położenie planety względem sąsiednich gwiazd. Kropki z kolejnych tygodni układają się w drogę, która minęła Regulusa.'
    focus: dziennik
    state: { tydzien: 4 }
  - title: Wędrowiec
    text: 'Po kilku tygodniach planeta przeszła przez cały gwiazdozbiór. Stąd nazwa: greckie *planetes* to „wędrowiec”. Planeta krąży wokół Słońca, dlatego z tygodnia na tydzień widzimy ją na tle innych gwiazd.'
    state: { tydzien: 8 }
parts:
  - id: lew
    name: Lew
    text: Wiosenny gwiazdozbiór z jasnym Regulusem. Jego gwiazdy nie zmieniają wzajemnego położenia – są punktem odniesienia.
  - id: planeta
    name: Planeta (Mars)
    text: Świeci światłem odbitym od Słońca, równym blaskiem, i z tygodnia na tydzień przesuwa się na tle gwiazdozbiorów.
  - id: dziennik
    name: Wpisy z dziennika
    text: Położenia planety z kolejnych tygodni (liczby to numery tygodni). Tak astronomowie od tysięcy lat śledzą ruch planet.
```

Gołym okiem łatwo pomylić jasną planetę z gwiazdą, a przelatującą stację kosmiczną z samolotem. Wystarczy znać kilka prostych fizycznych wskazówek:

- **Gwiazdy mrugają, planety świecą spokojnie.** Gwiazdy są tak niewyobrażalnie daleko, że nawet w dużym teleskopie pozostają idealnym punktem światła – najmniejsze drgania i prądy powietrza w ziemskiej atmosferze rozchwiewają ten wąski promień (zjawisko nazywamy scyntylacją). Planety Układu Słonecznego (Wenus, Jowisz, Mars, Saturn) są znacznie bliżej i tworzą na niebie malutką tarczę; zawirowania z różnych punktów tarczy uśredniają się, więc planeta świeci równym, stabilnym blaskiem.
- **Planety „wędrują”.** Jeśli zanotujesz położenie Jowisza lub Marsa względem sąsiednich gwiazd i sprawdzisz niebo po kilku tygodniach, zauważysz, że planeta przesunęła się na tle gwiazdozbiorów (stąd greckie słowo *planetes* – „wędrowiec”).
- **Księżyc najlepiej oglądać NIE w pełni!** W czasie pełni światło Słońca pada na powierzchnię Księżyca niemal prostopadle, więc kratery prawie nie rzucają cieni, a jasna tarcza oślepia oczy. Najbardziej spektakularny widok przez lornetkę czeka w **pierwszej i ostatniej kwadrze**, tuż przy **linii terminatora** (granicy światła i cienia) – góry i kratery rzucają tam długie, ostre cienie!
- **Przelot Międzynarodowej Stacji Kosmicznej (ISS).** ISS okrąża Ziemię na wysokości około $400\ \text{km}$ z prędkością ponad $27\,000\ \text{km/h}$, odbijając światło Słońca. Wieczorem lub przed świtem wygląda jak bardzo jasny, niemygający punkt sunący gładko przez całe niebo w 3–6 minut (samolot ma migające czerwone i zielone światła pozycyjne oraz słychać jego silniki!).

```flashcards
title: Fiszki nocnego obserwatora
cards:
  - { front: 'Jak znaleźć Gwiazdę Polarną?', back: 'Odnajdź Wielki Wóz i przedłuż odcinek między dwiema tylnymi gwiazdami „miski” około 5 razy w górę.' }
  - { front: 'Jak odróżnić planetę od gwiazdy gołym okiem?', back: 'Gwiazdy wyraźnie mrugają (scyntylują), a planety (np. Wenus, Jowisz, Mars) świecą równym, spokojnym światłem i z czasem przesuwają się na tle gwiazdozbiorów.' }
  - { front: 'Kiedy najlepiej obserwować kratery Księżyca przez lornetkę?', back: 'W okolicach pierwszej lub ostatniej kwadry, wzdłuż linii terminatora (granicy dnia i nocy), gdzie kratery rzucają wyraźne cienie.' }
  - { front: 'Po czym poznać przelot stacji kosmicznej ISS?', back: 'To bardzo jasny, niemygający punkt przesuwający się płynnie i szybko przez niebo przez kilka minut (bez migających świateł samolotu).' }
  - { front: 'Co tworzy Trójkąt Letni?', back: 'Trzy jasne gwiazdy letniego nieba z trzech różnych gwiazdozbiorów: Wega (Lutnia), Deneb (Łabędź) i Altair (Orzeł).' }
  - { front: 'Dlaczego na obserwacjach używa się czerwonego światła?', back: 'Słabe światło czerwone nie niszczy chemicznej adaptacji pręcików siatkówki do ciemności.' }
```

## Dziennik obserwacji – pracuj jak astronom

Nawet najprostsza obserwacja staje się prawdziwym doświadczeniem naukowym, gdy zapiszesz ją systematycznie w **dzienniku obserwacji**. Po kilku tygodniach porównasz wpisy i zobaczysz na własne oczy, jak zmieniają się fazy Księżyca, pory wschodu gwiazdozbiorów czy położenie planet.

```steps
title: Jak przeprowadzić obserwację i prowadzić dziennik?
steps:
  - icon: ☁️
    title: '1. Prognoza i plan wieczoru'
    text: 'Sprawdź prognozę zachmurzenia oraz fazę Księżyca (do oglądania słabych gwiazd najlepiej wybrać noc blisko nowiu, a do kraterów Księżyca – okolicę kwadry). W aplikacji sprawdź, które planety lub przeloty ISS będą widoczne.'
  - icon: 🌲
    title: '2. Bezpieczne, ciemne miejsce'
    text: 'Wybierz z dorosłym opiekunem miejsce z odsłoniętym horyzontem, z dala od bezpośrednich latarni – np. ciemniejszy skraj parku, podwórko za domem lub polanę za miastem.'
  - icon: 👁️
    title: '3. Dwadzieścia minut adaptacji'
    text: 'Zgaś białe ekrany, przełącz telefon na czerwony tryb nocny i daj oczom co najmniej 15–20 minut na przyzwyczajenie się do ciemności.'
  - icon: 📓
    title: '4. Wpis w dzienniku i prosty szkic'
    text: 'Zapisz: **datę, godzinę, miejscowość, warunki (zachmurzenie, łuna od miasta)** oraz listę zauważonych obiektów. Narysuj prosty szkic – np. układ gwiazd Oriona albo kształt tarczy Księżyca i widocznych mórz księżycowych.'
  - icon: 🔍
    title: '5. Powrót za tydzień lub miesiąc'
    text: 'Powtórz obserwację z tego samego miejsca o tej samej godzinie. Sprawdź, jak obrócił się Wielki Wóz i gdzie przesunął się Księżyc lub planeta.'
done: Dziennik obserwacji rozpoczęty!
```

```reveal
title: Przykładowy wpis z dziennika obserwacji
prompt: 'Zobacz, jak wygląda krótki, ale kompletny wpis z jednej wieczornej obserwacji jesienno-zimowej.'
hint: 'Zwróć uwagę, jakie konkretne dane pomagają później powtórzyć albo porównać obserwację.'
answer: |
  - **Data i godzina:** 14 listopada, godz. 20:15 – 21:00
  - **Miejsce i warunki:** skraj łąki $3\ \text{km}$ poza miastem; niebo bezchmurne, słaba łuna przy południowym horyzoncie, temperatura $4^\circ\text{C}$.
  - **Sprzęt:** gołe oko, obrotowa mapa nieba, lornetka $10\times 50$, czerwona latarka.
  - **Obserwacje:**
    1. Odnaleziono Wielki Wóz nisko nad północnym horyzontem; po przedłużeniu tylnej krawędzi ok. 5 razy zidentyfikowano **Gwiazdę Polarną**, a wysoko nad nią wyraźną literę M – **Kasjopeję**.
    2. Na wschodzie świecił bardzo jasny, niemygający punkt – aplikacja Stellarium w trybie nocnym potwierdziła, że to **Jowisz**. Przez lornetkę opartą o łokcie udało się dostrzec obok tarczy planety trzy drobne punkciki ułożone w linii (księżyce galileuszowe!).
    3. **Księżyc** znajdował się w pierwszej kwadrze – przez lornetkę wzdłuż linii terminatora było widać wyraźne kratery z ciemnymi cieniami.
  - **Wniosek / pytanie do sprawdzenia:** Jak zmienia się położenie księżyców Jowisza już po dwóch godzinach albo następnego wieczoru?
```

```match
title: Rozpoznaj obiekt na nocnym niebie
task: Dopasuj obiekt lub zjawisko do trafnego opisu obserwacyjnego.
pairs:
  - { left: 'Gwiazda Polarna', right: 'Wskazuje kierunek północny i niemal nie zmienia położenia w ciągu nocy' }
  - { left: 'Orion', right: 'Zimowy gwiazdozbiór z trzema jasnymi gwiazdami pasa w równej linii' }
  - { left: 'Planeta (np. Jowisz lub Wenus)', right: 'Świeci spokojnym, niemygającym blaskiem i wędruje na tle gwiazdozbiorów' }
  - { left: 'Stacja kosmiczna ISS', right: 'Jasny, niemygający punkt przesuwający się płynnie przez całe niebo w kilka minut' }
  - { left: 'Zanieczyszczenie światłem', right: 'Jasna łuna nad miastami utrudniająca dostrzeżenie słabszych gwiazd' }
```

## Sprawdź się

```quiz
title: Nocne niebo bez tajemnic
questions:
  - question: 'Dlaczego podczas nocnych obserwacji nieba nie warto sprawdzać wiadomości na zwykłym, jasnym ekranie telefonu?'
    options:
      - text: 'Ponieważ białe światło ekranu natychmiast niszczy adaptację wzroku do ciemności, która buduje się przez około 20 minut.'
        correct: true
      - text: 'Ponieważ fale radiowe telefonu zasłaniają światło gwiazd.'
        feedback: 'Fale radiowe nie wpływają na widoczność gwiazd – problemem jest wyłącznie jasne światło ekranu docierające do oczu.'
      - text: 'Ponieważ ekran telefonu przyciąga chmury nad obserwatora.'
        feedback: 'Oczywiście chodzi o fizjologię naszego wzroku (pręciki siatkówki), nie o pogodę.'
    explanation: 'Pełna adaptacja pręcików wymaga 20–30 minut ciemności; w razie potrzeby korzystaj z czerwonego trybu nocnego.'

  - question: 'W jaki sposób za pomocą Wielkiego Wozu odnajdujemy na niebie Gwiazdę Polarną?'
    options:
      - text: 'Przedłużamy odcinek łączący dwie tylne gwiazdy „miski” wozu około 5 razy w stronę jej otwarcia.'
        correct: true
      - text: 'Szukamy najjaśniejszej gwiazdy całego nieba tuż przy samym horyzoncie południowym.'
        feedback: 'Gwiazda Polarna wcale nie jest najjaśniejszą gwiazdą nieba (to Syriusz) i w Polsce leży wysoko na północy.'
      - text: 'Przedłużamy dyszel wozu w dół do ziemi.'
        feedback: 'Przedłużenie krzywizny dyszla prowadzi do jasnej gwiazdy Arktur, a nie do Gwiazdy Polarnej.'
    explanation: 'Tylna krawędź Wielkiego Wozu to najprostsza kosmiczna strzałka wskazująca Gwiazdę Polarną.'

  - question: 'Dlaczego gołym okiem gwiazdy wyraźnie mrugają, a jasne planety (jak Jowisz czy Wenus) świecą równym światłem?'
    options:
      - text: 'Gwiazdy gasną i zapalają się co sekundę, a planety świecą własnym stałym ogniem.'
        feedback: 'Gwiazdy nie gasną, a planety świecą światłem odbitym od Słońca.'
      - text: 'Gwiazdy docierają jako idealny punkt łatwy do rozchwiania przez prądy powietrza, a bliższe planety mają maleńką tarczę, dla której drgania atmosfery się uśredniają.'
        correct: true
      - text: 'Planety znajdują się wewnątrz ziemskiej atmosfery, więc powietrze na nie nie wpływa.'
        feedback: 'Planety krążą w Kosmosie dziesiątki i setki milionów kilometrów poza atmosferą Ziemi.'
    explanation: 'Za migotanie gwiazd odpowiada ziemska atmosfera i znikomy rozmiar kątowy odległych gwiazd.'

  - question: 'Kiedy przez lornetkę najlepiej widać rzeźbę powierzchni Księżyca (kratery i łańcuchy górskie)?'
    options:
      - text: 'W czasie pełni, bo cała tarcza jest wtedy najjaśniej oświetlona.'
        feedback: 'Podczas pełni Słońce świeci niemal na wprost i kratery prawie nie rzucają cieni – powierzchnia wygląda płasko.'
      - text: 'W pierwszej lub ostatniej kwadrze, wzdłuż linii terminatora oddzielającej dzień od nocy.'
        correct: true
      - text: 'Podczas nowiu, gdy cała widoczna strona Księżyca jest w cieniu.'
        feedback: 'Podczas nowiu Księżyc jest na niebie blisko Słońca i jego nieoświetlonej tarczy nie widać.'
    explanation: 'Przy skośnym oświetleniu wzdłuż terminatora nawet niewysokie wały kraterów rzucają wyraźne, długie cienie.'

  - question: 'Wieczorem nad horyzontem pojawił się bardzo jasny punkt, który płynnie, bez migania przesuwa się przez niebo w ciągu kilku minut. Czym prawdopodobnie jest ten obiekt?'
    options:
      - text: 'Gwiazdą spadającą (meteorem).'
        feedback: 'Meteor przelatuje po niebie w ułamku sekundy lub maksymalnie w kilka sekund.'
      - text: 'Samolotem pasażerskim.'
        feedback: 'Samolot ma wyraźnie migające światła pozycyjne (czerwone, zielone, białe) i zwykle słychać jego szum.'
      - text: 'Sztucznym satelitą, np. Międzynarodową Stacją Kosmiczną (ISS), odbijającym światło Słońca.'
        correct: true
    explanation: 'Równy, niemygający blask i spokojny ruch po łuku trwający kilka minut to znak rozpoznawczy przelotu ISS lub innego jasnego satelity.'
```

## Podsumowanie

- Zanim zaczniesz obserwacje, daj oczom **20–30 minut adaptacji do ciemności** i korzystaj wyłącznie ze słabego **czerwonego światła**.
- **Gwiazdę Polarną** wyznaczysz, przedłużając około 5 razy tylną krawędź **Wielkiego Wozu**; po przeciwnej stronie leży litera W gwiazdozbioru **Kasjopei**.
- Niebo zmienia się z porami roku – zimą króluje **Orion** i **Syriusz**, a latem rozległy **Trójkąt Letni** (Wega, Deneb, Altair).
- **Gwiazdy mrugają**, a **planety świecą spokojnie**; kratery Księżyca najlepiej podziwiać w kwadrze przy linii terminatora, a przeloty **ISS** poznać po równym, jasnym ruchu przez niebo.
- Prowadzenie **dziennika obserwacji** (data, godzina, warunki, szkic) uczy systematyczności i pozwala dostrzec problem **zanieczyszczenia światłem**.
