---
title: "Układ okresowy: mapa wszystkich pierwiastków"
requirements: ["II.5", "II.2", "I.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, według jakiej zasady uporządkowane są pierwiastki w układzie okresowym (rosnąca liczba atomowa Z),'
  - 'wskażesz w układzie okresowym grupy (18 kolumn) i okresy (7 wierszy) oraz rozpoznasz główne obszary: metale, niemetale i gazy szlachetne,'
  - 'odczytasz wszystkie kluczowe informacje z pojedynczej kratki układu okresowego (symbol, nazwę, liczbę atomową Z i masę atomową).'
keywords: [układ okresowy pierwiastków, liczba atomowa, grupa, okres, metale, niemetale, gazy szlachetne, symbol chemiczny, masa atomowa]
---

## Mapa, a nie książka telefoniczna do wkuwania!

Kiedy pierwszy raz patrzysz na wiszącą w pracowni wielką tablicę z kolorowymi kratkami i 118 symbolami, łatwo pomyśleć: „O rany, czy trzeba nauczyć się tego wszystkiego na pamięć?”.

**Spokojnie – absolutnie nie!** Nikt nie uczy się na pamięć mapy Polski z nazwą każdej wsi, ale każdy potrafi z mapy odczytać, gdzie leży morze, gdzie są góry i jaką drogą dojechać nad Bałtyk. **Układ okresowy pierwiastków chemicznych** to dokładnie taka sama mapa – tylko nie kraju, lecz **wszystkich 118 znanych pierwiastków we Wszechświecie**! Co więcej, układ okresowy masz pod ręką na lekcjach i egzaminach jako swoje podstawowe narzędzie pracy.

Najbardziej niesamowite w tej mapie jest to, że **samo miejsce pierwiastka w tabeli zdradza jego charakter**: czy jest błyszczącym metalem, czy gazem, czy gwałtownie reaguje z wodą, czy wręcz przeciwnie – w ogóle nie chce wchodzić w żadne reakcje.

## Jak powstawała mapa pierwiastków?

W XIX wieku chemicy znali już ponad 60 pierwiastków, ale mieli wrażenie, że to przypadkowa zbieranina bez żadnego ładu. W 1869 roku rosyjski chemik **Dmitrij Mendelejew** zauważył, że jeśli ułoży się pierwiastki w rzędach według ich właściwości, to pewne cechy powtarzają się regularnie – **okresowo** (jak dni tygodnia w kalendarzu!). Mendelejew był tak pewny tego porządku, że zostawił w swojej tabeli puste kratki i **z góry przewidział** istnienie, masę oraz kolor nieodkrytych jeszcze pierwiastków (np. galu i germanu). Gdy kilka lat później rzeczywiście je odkryto, pasowały do jego przepowiedni niemal idealnie!

Mendelejew układał pierwiastki głównie według rosnącej masy atomowej, co czasem sprawiało drobne kłopoty (np. argon jest cięższy od potasu, ale pasuje do zupełnie innej kolumny). Dopiero w 1913 roku angielski fizyk **Henry Moseley** odkrył prawdziwy klucz do porządku w przyrodzie: **współczesny układ okresowy porządkuje pierwiastki ściśle według rosnącej liczby atomowej $Z$** (czyli liczby protonów w jądrze: $1, 2, 3, 4, \dots, 118$)!

```callout
kind: zapamietaj
title: Główna zasada porządku w układzie okresowym
text: 'Pierwiastki w układzie okresowym są ułożone **według wzrastającej liczby atomowej $Z$** – od wodoru ($Z = 1$) w lewym górnym rogu, po kolei w wierszach z lewej strony na prawą, aż do oganesonu ($Z = 118$) w prawym dolnym rogu.'
```

## Grupy i okresy – adres każdego pierwiastka

```scene
model: chemia/uklad-okresowy
title: 'Mapa pierwiastków: okresy i grupy'
caption: 'Kliknij kratkę – pod tablicą pojawi się karta pierwiastka. Kliknij numer grupy (u góry) albo okresu (z lewej), żeby go podświetlić. Na telefonie stuknij mapkę u góry – lupa pokaże powiększony fragment tablicy.'
height: 480
controls:
  - id: tryb
    label: Widok
    type: choice
    value: adres
    options: [{ value: adres, label: grupy i okresy }, { value: charakter, label: metale i niemetale }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
  - { id: sciezka, label: Ścieżka Z, type: toggle, value: false }
  - { id: graj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Od wodoru po kolei
    text: 'Pierwiastki stoją w kolejności rosnącej liczby atomowej $Z$: wodór ($Z = 1$), hel ($Z = 2$), lit ($Z = 3$)… Limonkowa ścieżka doszła do neonu ($Z = 10$). Gdy wiersz się kończy, ścieżka przeskakuje na początek następnego.'
    state: { tryb: adres, z: 10, sciezka: true, graj: false }
  - title: Aż do oganesonu
    text: 'Tak idzie ścieżka przez całą tablicę – aż do oganesonu ($Z = 118$) w prawym dolnym rogu. Przerywane odcinki to skoki do dwóch pasków pod tablicą i z powrotem. Włącz **Odtwarzaj**, żeby zobaczyć ją od początku.'
    state: { tryb: adres, z: 118, sciezka: true, graj: false }
  - title: Okres to poziomy wiersz
    text: 'Okresów jest **7**. Podświetlony okres 3 zaczyna się od sodu ($Z = 11$) i kończy na argonie ($Z = 18$) – ma 8 pierwiastków. W każdym okresie $Z$ rośnie od lewej do prawej o 1.'
    state: { tryb: adres, z: 0, sciezka: false, graj: false, okres: 3 }
  - title: Grupa to pionowa kolumna
    text: 'Grup jest **18**. Podświetlona grupa 17 to fluorowce: fluor, chlor, brom, jod… Pierwiastki z jednej kolumny tworzą rodzinę o zbliżonych właściwościach chemicznych.'
    state: { tryb: adres, z: 0, sciezka: false, graj: false, grupa: 17 }
  - title: Dwa paski pod tablicą
    text: 'Lantanowce ($Z = 57$–$71$) należą do **okresu 6**: ścieżka schodzi z baru ($Z = 56$) na pasek, przechodzi go cały i wraca do hafnu ($Z = 72$). Aktynowce ($Z = 89$–$103$) należą do okresu 7. To nie są okresy 8 i 9!'
    state: { tryb: adres, z: 72, sciezka: true, graj: false, okres: 6 }
  - title: Cztery słynne rodziny
    text: 'Litowce (grupa 1, bez wodoru), berylowce (grupa 2), fluorowce (grupa 17) i helowce, czyli gazy szlachetne (grupa 18). Każda rodzina bierze nazwę od swojego pierwszego pierwiastka: litu, berylu, fluoru i helu.'
    state: { tryb: adres, z: 0, sciezka: false, graj: false, rodziny: true }
  - title: 'Adres pierwiastka: grupa i okres'
    text: 'Sód ma adres **grupa 1, okres 3** – leży na skrzyżowaniu podświetlonej kolumny i wiersza. Karta pod tablicą zbiera to, co mówi jego kratka: $Z = 11$, symbol Na, masa atomowa $22{,}99\ \text{u}$. Teraz Twoja kolej: kliknij dowolną kratkę.'
    state: { tryb: adres, z: 11, sciezka: false, graj: false, grupa: 1, okres: 3 }
parts:
  - id: okresy
    name: Numery okresów
    text: 'Siedem poziomych wierszy, numerowanych od góry: 1–7. Kliknij numer, żeby podświetlić cały okres.'
  - id: grupy
    name: Numery grup
    text: 'Osiemnaście pionowych kolumn, numerowanych od lewej: 1–18. Kliknij numer, żeby podświetlić całą grupę.'
  - id: wodor
    name: Wodór
    text: 'Pierwszy pierwiastek mapy ($Z = 1$), w lewym górnym rogu. Stoi nad litowcami, ale jest gazem i niemetalem.'
  - id: lantanowce
    name: Lantanowce
    text: 'Piętnaście pierwiastków od lantanu ($Z = 57$) do lutetu ($Z = 71$). Należą do **okresu 6** – na dół wysunięto je tylko po to, żeby tablica nie była dwa razy szersza.'
  - id: aktynowce
    name: Aktynowce
    text: 'Piętnaście pierwiastków od aktynu ($Z = 89$) do lorensu ($Z = 103$). Należą do **okresu 7**; wszystkie są promieniotwórcze.'
  - id: kratka
    name: Karta pierwiastka
    text: 'Zbiera informacje z klikniętej kratki: symbol, polską nazwę, liczbę atomową $Z$, masę atomową, grupę i okres, a dla grup 1, 2 i 13–18 także liczbę elektronów walencyjnych.'
```

Każda kratka w układzie okresowym ma swój dokładny „adres” (jak pole na szachownicy albo skrzyżowanie ulic): numer **okresu** i numer **grupy**.

- **Okresy** to **7 poziomych wierszy** (ponumerowanych $1, 2, 3, 4, 5, 6, 7$ od góry do dołu).
  - Idąc wzdłuż okresu **od lewej do prawej**, liczba atomowa $Z$ rośnie za każdym razem o $1$.
  - W pierwszym okresie stoją tylko dwa pierwiastki: wodór ($\text{H}$, $Z = 1$) i hel ($\text{He}$, $Z = 2$). W drugim i trzecim okresie jest po 8 pierwiastków, a w kolejnych – coraz więcej.
  - Uwaga na dwa osobne paski pod główną tabelą (**lantanowce** i **aktynowce**): to nie są okresy 8 i 9! One należą do **okresu 6 i okresu 7**, a wysunięto je na dół wyłącznie z wygody, żeby tabela nie była dwa razy szersza i zmieściła się na jednej kartce.

- **Grupy** to **18 pionowych kolumn** (ponumerowanych $1, 2, 3, \dots, 18$ od lewej do prawej).
  - Pierwiastki leżące w tej samej grupie są jak jedna **rodzina chemiczna** – mają **bardzo zbliżone właściwości chemiczne**!

Poznaj cztery najsłynniejsze „rodziny” (grupy) układu okresowego:

| Numer grupy | Nazwa rodziny | Przykłady pierwiastków | Charakterystyczne właściwości |
|---|---|---|---|
| **Grupa 1** (bez wodoru) | **Litowce** (metale alkaliczne) | lit ($\text{Li}$), sód ($\text{Na}$), potas ($\text{K}$) | bardzo miękkie, lekkie metale – można je kroić nożem; gwałtownie reagują z wodą |
| **Grupa 2** | **Berylowce** (metale ziem alkalicznych) | beryl ($\text{Be}$), magnez ($\text{Mg}$), wapń ($\text{Ca}$) | aktywne, lekkie metale; związki wapnia budują kości, muszle i kredę |
| **Grupa 17** | **Fluorowce** (halogeny) | fluor ($\text{F}$), chlor ($\text{Cl}$), brom ($\text{Br}$), jod ($\text{I}$) | bardzo aktywne niemetale; chętnie łączą się z metalami, tworząc sole (np. sól kuchenna z chlorem!) |
| **Grupa 18** | **Helowce** (gazy szlachetne) | hel ($\text{He}$), neon ($\text{Ne}$), argon ($\text{Ar}$) | bezbarwne gazy – „samotniki”, prawie w ogóle nie reagują z innymi pierwiastkami |

```callout
kind: ciekawostka
title: 'Wodór – wyjątkowy lokator na samej górze'
text: 'Wodór ($\text{H}$, $Z = 1$) stoi w lewym górnym rogu nad grupą 1, bo ma $1$ proton i $1$ elektron, ale **nie jest metalem**! W normalnych warunkach jest najlżejszym gazem (niemetalem) – dlatego na wielu kolorowych tablicach ma własny kolor, inny niż lit, sód i potas poniżej niego.'
```

## Metale, niemetale i „schodki” pomiędzy nimi

```scene
model: chemia/uklad-okresowy
title: Metale, niemetale i półmetale na mapie
caption: 'Kolor kratki pokazuje charakter pierwiastka, a gruba linia – schodkową granicę między metalami a niemetalami. Kliknij kratkę, żeby zobaczyć kartę. Pierwiastki od $Z = 104$ otrzymano tylko jako pojedyncze atomy (przerywana ramka) – ich charakter jest przewidywany.'
height: 480
params: { tryb: charakter }
controls:
  - id: tryb
    label: Widok
    type: choice
    value: charakter
    options: [{ value: charakter, label: metale i niemetale }, { value: adres, label: grupy i okresy }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
steps:
  - title: Dwie wielkie krainy
    text: 'Z daleka widać dwa obszary: szare **metale** po lewej stronie i w środku oraz zielone **niemetale** w prawym górnym rogu. Fioletowa kolumna to gazy szlachetne, a żółte kratki przy schodkach – półmetale.'
    state: { tryb: charakter, z: 0 }
  - title: Metale – prawie 80% kratek
    text: 'Metale zajmują lewą i środkową część tablicy, razem z oboma paskami pod nią. Prawie wszystkie są w 20 °C ciałami stałymi o metalicznym połysku i dobrze przewodzą prąd elektryczny.'
    state: { tryb: charakter, z: 0, wyroznij: metal }
  - title: Niemetale – prawy górny róg
    text: 'Niemetale to m.in. węgiel, azot, tlen, fosfor, siarka, chlor i brom. Na ogół słabo przewodzą prąd. Do niemetali należy też samotny wodór w lewym górnym rogu.'
    state: { tryb: charakter, z: 0, wyroznij: niemetal }
  - title: Gazy szlachetne – ostatnia kolumna
    text: 'Grupa 18: hel, neon, argon, krypton, ksenon i radon. To bezbarwne gazy – „samotniki”, które prawie w ogóle nie reagują.'
    state: { tryb: charakter, z: 0, wyroznij: gaz }
  - title: Półmetale przy schodkach
    text: 'Wzdłuż schodkowej linii leżą **półmetale**: bor, krzem, german, arsen, antymon i tellur. Mają cechy pośrednie – krzem jest półprzewodnikiem, z którego robi się układy scalone.'
    state: { tryb: charakter, z: 14, wyroznij: polmetal }
  - title: Wodór – wyjątek
    text: 'Wodór stoi nad litowcami, bo ma 1 elektron – ale jest gazem i **niemetalem**. Dlatego ma tu inny kolor niż lit, sód i potas pod nim.'
    state: { tryb: charakter, z: 1, wyroznij: wodor }
  - title: Ciekły metal, ciekły niemetal
    text: 'Rtęć (Hg) to jedyny metal, który w 20 °C jest cieczą. Kliknij też brom (Br) – jedyny ciekły niemetal. Teraz Twoja kolej: sprawdź kilka kratek.'
    state: { tryb: charakter, z: 80 }
parts:
  - id: metale
    name: Metale
    text: 'Lewa i środkowa część tablicy oraz paski lantanowców i aktynowców – niemal 80% wszystkich pierwiastków. Połysk, kowalność, dobre przewodzenie prądu i ciepła.'
  - id: niemetale
    name: Niemetale
    text: 'Prawy górny róg tablicy (i wodór). Gazy, jedna ciecz (brom) albo kruche ciała stałe; na ogół słabo przewodzą prąd.'
  - id: gazy-szlachetne
    name: Gazy szlachetne
    text: 'Ostatnia kolumna, grupa 18. Bezbarwne gazy, które prawie nie wchodzą w reakcje chemiczne.'
  - id: polmetale
    name: Półmetale
    text: 'Bor, krzem, german, arsen, antymon i tellur – przy schodkowej granicy. Mają cechy pośrednie między metalami a niemetalami.'
  - id: schodki
    name: Granica schodkowa
    text: 'Ukośna linia oddziela metale (po lewej i na dole) od półmetali i niemetali (po prawej i u góry).'
  - id: wodor
    name: Wodór
    text: 'Niemetal, choć stoi w grupie 1 nad litowcami. W normalnych warunkach to najlżejszy gaz.'
```

Gdy spojrzysz na kolorową mapę układu okresowego z daleka, od razu zauważysz wielki podział na dwie wielkie krainy:

1. **Metale** – zajmują całą **lewą i środkową część** układu okresowego (to niemal **80% wszystkich pierwiastków**!). Zwykle są ciałami stałymi (wyjątek: ciekła rtęć $\text{Hg}$), mają metaliczny połysk, dobrze przewodzą prąd elektryczny i ciepło, a pod młotkiem spłaszczają się, zamiast kruszyć (są kowalne). Przykłady: żelazo ($\text{Fe}$), miedź ($\text{Cu}$), glin ($\text{Al}$), sód ($\text{Na}$), złoto ($\text{Au}$).
2. **Niemetale** – skupiają się w **prawym górnym rogu** tabeli (plus samotny wodór w lewym górnym rogu). Mogą być gazami (np. tlen $\text{O}$, azot $\text{N}$, chlor $\text{Cl}$, hel $\text{He}$), cieczą (brom $\text{Br}$) albo kruchymi ciałami stałymi (np. węgiel $\text{C}$, siarka $\text{S}$, fosfor $\text{P}$). Na ogół słabo przewodzą prąd elektryczny (wyjątkiem jest grafit – odmiana węgla!).
3. **Półmetale** – leżą wzdłuż ukośnej „schodkowej” granicy między metalami a niemetalami (np. bor $\text{B}$, krzem $\text{Si}$, german $\text{Ge}$). Mają cechy pośrednie – krzem jest na przykład półprzewodnikiem, dzięki któremu działają wszystkie smartfony i komputery!

## Jak czytać pojedynczą kratkę pierwiastka?

Każda kratka na mapie to skondensowana wizytówka pierwiastka. Rozszyfrujmy ją krok po kroku na przykładzie **sodu** (okres 3, grupa 1).

```steps
title: 'Co kryje jedna kratka układu okresowego? (Przykład: sód)'
steps:
  - icon: 🆔
    title: 'Liczba atomowa Z = 11'
    text: 'Liczba całkowita (zwykle w lewym górnym rogu kratki). Natychmiast wiesz, że w jądrze atomu sodu siedzi **$11$ protonów**, a w obojętnym atomie jest **$11$ elektronów**.'
  - icon: 🔤
    title: 'Symbol chemiczny: Na'
    text: 'Skrót od łacińskiej nazwy pierwiastka (*Natrium*). **Żelazna reguła:** pierwsza litera symbolu jest ZAWSZE wielka, a druga (jeśli występuje) ZAWSZE mała!'
  - icon: 🏷️
    title: 'Polska nazwa: sód'
    text: 'Zapisana pod symbolem – pomaga połączyć symbol łaciński z polską nazwą (np. $\text{K}$ – potas, $\text{Fe}$ – żelazo, $\text{Cu}$ – miedź, $\text{Au}$ – złoto).'
  - icon: ⚖️
    title: 'Masa atomowa: 22,99 u'
    text: 'Średnia masa atomów tego pierwiastka w przyrodzie (z uwzględnieniem wszystkich jego naturalnych izotopów), podawana w unitach ($\text{u}$). Stąd u większości pierwiastków nie jest to idealna liczba całkowita.'
  - icon: 📍
    title: 'Adres: grupa 1, okres 3'
    text: 'Sód leży w 1. kolumnie (po lewej stronie), więc od razu wiesz, że to miękki, bardzo aktywny **metal** (litowiec) – podobny z zachowania do litu nad nim i potasu pod nim!'
done: Odczytane!
```

```callout
kind: uwaga
title: 'Wielkość liter ma ogromne znaczenie: Co a CO!'
text: 'Nigdy nie zapisuj obu liter symbolu wielkimi literami! **$\text{Co}$** (wielkie C, małe o) to pierwiastek **kobalt** – twardy metal. Natomiast **$\text{CO}$** (dwie wielkie litery) to cząsteczka złożona z węgla ($\text{C}$) i tlenu ($\text{O}$) – silnie trujący gaz, zwany czadem! Jedna mała litera zmienia zupełnie znaczenie zapisu.'
```

## Podręczna mapa pierwszych 18 pierwiastków (okresy 1–3)

Przyjrzyj się pierwszemu, drugiemu i trzeciemu okresowi układu okresowego (grupy 3–12 pojawiają się dopiero od okresu 4, więc w pierwszych trzech okresach pomiędzy grupą 2 a 13 jest przerwa):

| Okres \ Grupa | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|
| **Okres 1** | $1\ \text{H}$ (wodór) | – | – | – | – | – | – | $2\ \text{He}$ (hel) |
| **Okres 2** | $3\ \text{Li}$ (lit) | $4\ \text{Be}$ (beryl) | $5\ \text{B}$ (bor) | $6\ \text{C}$ (węgiel) | $7\ \text{N}$ (azot) | $8\ \text{O}$ (tlen) | $9\ \text{F}$ (fluor) | $10\ \text{Ne}$ (neon) |
| **Okres 3** | $11\ \text{Na}$ (sód) | $12\ \text{Mg}$ (magnez) | $13\ \text{Al}$ (glin) | $14\ \text{Si}$ (krzem) | $15\ \text{P}$ (fosfor) | $16\ \text{S}$ (siarka) | $17\ \text{Cl}$ (chlor) | $18\ \text{Ar}$ (argon) |

Spójrz na tę małą tabelę – jak klarownie wszystko w niej widać!
- W każdym wierszu $Z$ rośnie o 1: $3, 4, 5, 6, 7, 8, 9, 10$.
- W kolumnie 18 stoją gazy szlachetne: hel, neon, argon.
- W kolumnie 17 stoją aktywne fluorowce: fluor i chlor.
- Węgiel ($\text{C}$) ma adres: **okres 2, grupa 14**, a tlen ($\text{O}$): **okres 2, grupa 16**.

## Ćwiczenia praktyczne

Korzystając z podręcznej mapy powyżej (albo z pełnego układu okresowego), wykonaj poniższe zadania.

```match
title: Połącz pojęcie z jego rolą w układzie okresowym
pairs:
  - { left: 'okres (1–7)', right: 'poziomy wiersz układu okresowego, w którym Z rośnie od lewej do prawej' }
  - { left: 'grupa (1–18)', right: 'pionowa kolumna gromadząca pierwiastki o zbliżonych właściwościach chemicznych' }
  - { left: 'liczba atomowa Z', right: 'liczba protonów w jądrze – decyduje o kolejności pierwiastków w tabeli' }
  - { left: 'gazy szlachetne (grupa 18)', right: 'niereaktywne gazy stojące w ostatniej kolumnie po prawej stronie' }
  - { left: 'metale', right: 'ok. 80% pierwiastków, zajmują lewą i środkową część tabeli' }
```

```reveal
title: Zadanie 1 – Odczytaj adresy z mapy
prompt: 'Korzystając z tabeli okresów 1–3, odczytaj: a) jaki pierwiastek leży w **okresie 3, grupie 16** oraz ile protonów i elektronów ma jego obojętny atom? b) jaki jest adres (numer grupy i numer okresu) **azotu** ($\text{N}$)? c) który pierwiastek ma bardziej zbliżone właściwości chemiczne do **magnezu** ($\text{Mg}$): **beryl** ($\text{Be}$) czy **glin** ($\text{Al}$)? Uzasadnij.'
answer: 'a) W okresie 3, grupie 16 leży **siarka ($\text{S}$)** o liczbie atomowej $Z = 16$ – jej obojętny atom ma **$16$ protonów** i **$16$ elektronów**. b) Azot ($\text{N}$, $Z = 7$) leży w **okresie 2, grupie 15**. c) Bardziej zbliżone właściwości do magnezu ma **beryl ($\text{Be}$)**, ponieważ leży z nim w **tej samej pionowej grupie (grupie 2)**, a pierwiastki z jednej grupy mają podobne właściwości chemiczne!'
```

```reveal
title: Zadanie 2 – Wyłap błędy w zapisie symboli
prompt: 'W notatce z lekcji zapisano nazwy i symbole pięciu pierwiastków: `NA` (sód), `CL` (chlor), `mg` (magnez), `Al` (glin), `SI` (krzem). Który z tych symboli jest zapisany poprawnie, a jak należy poprawić pozostałe cztery?'
answer: 'Poprawnie zapisany jest wyłącznie **$\text{Al}$** (glin). Pozostałe powinny mieć pierwszą literę wielką, a drugą małą: **$\text{Na}$** (sód), **$\text{Cl}$** (chlor), **$\text{Mg}$** (magnez), **$\text{Si}$** (krzem).'
```

```reveal
title: Zadanie 3 – Dlaczego masa chloru nie jest liczbą całkowitą?
prompt: 'W kratce chloru ($\text{Cl}$, $Z = 17$) widnieje masa atomowa $35{,}45\ \text{u}$. Czy to znaczy, że pojedynczy atom chloru ma ułamkową liczbę neutronów (np. $18{,}45$ neutronu)? Wyjaśnij!'
hint: 'Przypomnij sobie lekcję o izotopach chloru (${}^{35}_{17}\text{Cl}$ i ${}^{37}_{17}\text{Cl}$).'
answer: '**Nie!** Żaden atom nie może mieć ułamka neutronu ani protonu. W przyrodzie chlor występuje jako mieszanina głównie dwóch izotopów: około 75% to lżejszy ${}^{35}_{17}\text{Cl}$ ($18$ neutronów), a około 25% to cięższy ${}^{37}_{17}\text{Cl}$ ($20$ neutronów). Masa $35{,}45\ \text{u}$ z układu okresowego to po prostu **średnia ważona** mas tych naturalnych izotopów!'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: układ okresowy pierwiastków'
questions:
  - question: 'Według jakiej wielkości uporządkowane są pierwiastki we współczesnym układzie okresowym?'
    options:
      - text: 'według wzrastającej liczby atomowej Z (liczby protonów w jądrze)'
        correct: true
      - text: 'według kolejności alfabetycznej ich polskich nazw'
        feedback: 'Gdyby tabela była ułożona alfabetycznie, wodór (Z = 1) nie stałby na samym początku!'
      - text: 'według daty odkrycia pierwiastka'
        feedback: 'Złoto i żelazo znano już w starożytności, a nie stoją na początku tabeli.'
      - text: 'według gęstości pierwiastka od najlżejszego do najcięższego'
        feedback: 'Porządek wyznacza ściśle rosnąca liczba atomowa Z (1, 2, 3, ..., 118).'
  - question: 'Ile grup i ile okresów liczy współczesny układ okresowy pierwiastków?'
    options:
      - text: '18 grup (pionowych kolumn) i 7 okresów (poziomych wierszy)'
        correct: true
      - text: '7 grup i 18 okresów'
        feedback: 'Zamienione nazwy! Grupy to pionowe kolumny (jest ich 18), a okresy to poziome wiersze (jest ich 7).'
      - text: '10 grup i 10 okresów'
        feedback: 'W układzie okresowym mamy dokładnie 18 pionowych grup i 7 poziomych okresów.'
      - text: '18 grup i 9 okresów (licząc osobno lantanowce i aktynowce)'
        feedback: 'Lantanowce i aktynowce należą do okresu 6 i 7 – wysunięto je na dół tylko po to, aby tabela zmieściła się na stronie!'
  - question: 'Która para pierwiastków ma najbardziej zbliżone właściwości chemiczne?'
    options:
      - text: 'sód (Na) i potas (K) – oba leżą w grupie 1'
        correct: true
      - text: 'sód (Na) i chlor (Cl) – oba leżą w okresie 3'
        feedback: 'Sód to miękki metal, a chlor to trujący niemetal-gaz! Podobne właściwości mają pierwiastki z tej samej GRUPY (kolumny), a nie z tego samego okresu.'
      - text: 'węgiel (C) i neon (Ne) – oba leżą w okresie 2'
        feedback: 'Węgiel tworzy miliony związków, a neon jest niereaktywnym gazem szlachetnym – leżą w tym samym wierszu, ale w zupełnie innych grupach.'
      - text: 'wodór (H) i hel (He) – oba leżą w okresie 1'
        feedback: 'Wodór jest wybuchowym, palnym gazem, a hel gazem szlachetnym, który w ogóle się nie pali.'
  - question: 'W której części układu okresowego znajduje się większość METALI?'
    options:
      - text: 'w lewej i środkowej części układu okresowego'
        correct: true
      - text: 'wyłącznie w prawym górnym rogu'
        feedback: 'W prawym górnym rogu znajdują się niemetale (np. tlen, azot, fluor, chlor) oraz gazy szlachetne!'
      - text: 'wyłącznie w grupie 18'
        feedback: 'Grupa 18 to gazy szlachetne (niemetale).'
      - text: 'tylko w okresie 1'
        feedback: 'W okresie 1 są wyłącznie dwa niemetale: wodór i hel!'
  - question: 'Co oznacza zapis 8 O (tlen) w kratce układu okresowego?'
    options:
      - text: 'atom tlenu ma 8 protonów w jądrze (i 8 elektronów, gdy jest obojętny)'
        correct: true
      - text: 'tlen zawsze występuje jako 8 połączonych atomów'
        feedback: 'Liczba 8 w kratce to liczba atomowa Z (liczba protonów), a nie liczba atomów w cząsteczce (w powietrzu tlen to O₂).'
      - text: 'atom tlenu ma masę dokładnie 8 u'
        feedback: 'Liczba 8 to liczba protonów; masa atomowa tlenu wynosi ok. 16 u (bo w jądrze są jeszcze neutrony!).'
      - text: 'tlen leży w 8. okresie układu okresowego'
        feedback: 'Układ okresowy ma tylko 7 okresów – tlen leży w 2. okresie i 16. grupie.'
```

## Podsumowanie

- **Układ okresowy pierwiastków** to mapa wszystkich 118 znanych pierwiastków, ułożonych ściśle według **wzrastającej liczby atomowej $Z$** (liczby protonów).
- Tabela dzieli się na **7 poziomych okresów** oraz **18 pionowych grup**; pierwiastki z tej samej grupy mają **zbliżone właściwości chemiczne**.
- Lewą i środkową część zajmują **metale** (ok. 80% pierwiastków), prawy górny róg (plus wodór) – **niemetale**, a ostatnią kolumnę (grupę 18) – niereaktywne **gazy szlachetne**.
- Z pojedynczej kratki odczytasz **liczbę atomową $Z$**, **symbol chemiczny** (zawsze wielka pierwsza litera, mała druga!), **polską nazwę** oraz **masę atomową**.
- Układu okresowego nie trzeba wkuwać na pamięć – trzeba umieć sprawnie czytać go jak dobrą mapę!
