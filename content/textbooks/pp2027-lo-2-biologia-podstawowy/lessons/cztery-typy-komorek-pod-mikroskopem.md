---
title: "Komórka bakteryjna, roślinna, grzybowa i zwierzęca: jak je odróżnić pod mikroskopem?"
requirements: ["III.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz za pomocą stosunku powierzchni do objętości, dlaczego komórki bakteryjne są tak małe, a komórki eukariotyczne potrzebują wewnętrznych przedziałów (organelli),
  - porównasz budowę i funkcjonowanie komórek bakteryjnych, roślinnych, grzybowych oraz zwierzęcych,
  - rozpoznasz wszystkie cztery typy komórek na obrazie mikroskopowym za pomocą klucza cech diagnostycznych,
  - wyjaśnisz, dlaczego grzyby pod względem ewolucyjnym i biochemicznym są bliższe zwierzętom niż roślinom.
keywords: [komórka prokariotyczna, komórka eukariotyczna, nukleoid, mureina, celuloza, chityna, glikogen, stosunek powierzchni do objętości]
---

## Cztery preparaty bez etykiet

Wyobraź sobie, że na stole laboratoryjnym leżą cztery niepodpisane szkiełka mikroskopowe: wymaz z jogurtu naturalnego, cienki skrawek liścia moczarki kanadyjskiej, kropla zawiesiny drożdży piekarskich oraz wymaz z wewnętrznej strony ludzkiego policzka.

Wszystkie cztery pochodzą z organizmów żywych, które oddychają, budują białka na rybosomach, zapisują informację w DNA i otaczają się błoną białkowo-lipidową. A jednak pod mikroskopem wyglądają jak cztery zupełnie różne światy: od ledwo dostrzegalnych kropeczek w jogurcie, przez zielone „cegiełki” liścia i pączkujące owale drożdży, aż po płaskie, nieregularne „sadzone jajka” nabłonka policzka.

Zanim poznasz klucz do ich bezbłędnego rozpoznawania, zadaj sobie najbardziej fundamentalne pytanie biologii komórki: **dlaczego te cztery plany budowy aż tak się różnią – począwszy od samej wielkości?**

## Głębokie dlaczego: matematyka małych bakterii i wielkich eukariontów

Przeciętna bakteria ma średnicę około $1\text{–}2\,\mu\text{m}$ (mikrometry – tysięczne części milimetra). Typowa komórka roślinna lub zwierzęca jest $10$ do $100$ razy większa ($10\text{–}100\,\mu\text{m}$). Dlaczego bakterie od ponad $3{,}5$ miliarda lat pozostają mikroskopijne, nie wykształciły jądra komórkowego, a mimo to zasiedliły każdą niszę na Ziemi – od wrzących źródeł głębinowych po lody Antarktydy?

Tajemnica tkwi w prostej geometrii: w **stosunku powierzchni ($S$) do objętości ($V$)**.

Komórka pobiera pokarm oraz tlen i wyrzuca odpady wyłącznie przez swoją **powierzchnię** (błonę komórkową). Natomiast to, ile pokarmu zużywa i ile odpadów produkuje, zależy od jej **objętości** (ilości cytoplazmy).

```derivation
title: 'Porównanie stosunku powierzchni do objętości (S/V)'
intro: 'Porównajmy dwa uproszczone modele komórek w kształcie sześcianu: małą komórkę (model bakterii, $a_1 = 1\,\mu\text{m}$) oraz komórkę o boku $10$ razy dłuższym (model eukarionta, $a_2 = 10\,\mu\text{m}$).'
steps:
  - label: 'Krok 1 – Powierzchnia i objętość małej komórki ($a_1 = 1\,\mu\text{m}$)'
    text: 'Dla sześcianu o krawędzi $a$ pole powierzchni wynosi $S = 6a^2$, a objętość $V = a^3$.'
    eq: 'S_1 = 6 \cdot (1\,\mu\text{m})^2 = 6\,\mu\text{m}^2'
    op: 'Obliczamy objętość małej komórki ze wzoru $V = a^3$'
    why: 'Sześcian ma $6$ jednakowych kwadratowych ścian (stąd $S = 6a^2$), natomiast ilość cytoplazmy we wnętrzu komórki odpowiada jego objętości ($V = a^3$).'
  - eq: 'V_1 = (1\,\mu\text{m})^3 = 1\,\mu\text{m}^3'
    op: 'Dzielimy powierzchnię $S_1$ przez objętość $V_1$'
    why: 'Stosunek $\frac{S}{V}$ pokazuje, ile powierzchni błony komórkowej („okien” do wymiany substancji) przypada na każdy $1\,\mu\text{m}^3$ cytoplazmy.'
  - eq: '\frac{S_1}{V_1} = \frac{6\,\mu\text{m}^2}{1\,\mu\text{m}^3} = 6\,\mu\text{m}^{-1}'
    op: 'Zwiększamy krawędź $10$-krotnie ($a_2 = 10\,\mu\text{m}$) i liczymy nową powierzchnię'
    why: 'Porównujemy model bakterii z modelem komórki eukariotycznej o dziesięciokrotnie większym wymiarze liniowym.'
  - label: 'Krok 2 – Powierzchnia i objętość dużej komórki ($a_2 = 10\,\mu\text{m}$)'
    eq: 'S_2 = 6 \cdot (10\,\mu\text{m})^2 = 600\,\mu\text{m}^2'
    note: 'Powierzchnia urosła $100$ razy.'
    op: 'Obliczamy objętość dużej komórki ze wzoru $V = a^3$'
    why: 'Powierzchnia rośnie jak kwadrat krawędzi ($10^2 = 100$), ale objętość rośnie znacznie szybciej – jak jej sześcian ($10^3 = 1\,000$).'
  - eq: 'V_2 = (10\,\mu\text{m})^3 = 1\,000\,\mu\text{m}^3'
    note: 'Objętość urosła aż $1\,000$ razy!'
    op: 'Wyznaczamy stosunek $\frac{S}{V}$ dla dużej komórki'
    why: 'Dzielimy nową powierzchnię wymiany substancji przez nową, tysiąckrotnie większą objętość cytoplazmy.'
  - eq: '\frac{S_2}{V_2} = \frac{600\,\mu\text{m}^2}{1\,000\,\mu\text{m}^3} = 0{,}6\,\mu\text{m}^{-1}'
result: 'Po $10$-krotnym zwiększeniu krawędzi stosunek $\frac{S}{V}$ spadł z $6\,\mu\text{m}^{-1}$ do $0{,}6\,\mu\text{m}^{-1}$, czyli dokładnie **$10$ razy**.'
```

Zobacz, co się właśnie stało! Gdy krawędź komórki rośnie $10$-krotnie, na każdy mikrometr sześcienny wnętrza przypada **$10$ razy mniej błony „załadunkowej”**, a droga, którą cząsteczka musi pokonać dyfuzją do środka komórki, wydłuża się $10$-krotnie!

- **Dlatego strategia bakterii jest genialnie szybka:** przy ogromnym stosunku $S/V$ dyfuzja przez całą bakterię trwa ułamki milisekundy. Bakteria nie potrzebuje sieci korytarzy ani oddzielnego jądra – jej kolisty chromosom leży wprost w cytoplazmie, więc rybosomy budują białka natychmiast, jeszcze w trakcie odczytywania DNA. W dobrych warunkach pałeczka okrężnicy (*Escherichia coli*) dzieli się co **$20$ minut**!
- **Dlatego duże komórki eukariotyczne potrzebowały organelli błoniastych:** gdyby komórka o średnicy $50\,\mu\text{m}$ była jednym pustym workiem, substancje docierałyby do środka za wolno, a przeciwstawne reakcje (np. budowa białek i ich trawienie) niszczyłyby się nawzajem. Eukarionty rozwiązały ten problem przez **kompartmentację** – podzieliły wnętrze błonami na wyspecjalizowane „pokoje” (jądro, retikulum, mitochondria, chloroplasty, lizosomy, wakuole) i uruchomiły aktywny transport wewnątrzkomórkowy.

```callout
kind: definicja
title: Komórka prokariotyczna i eukariotyczna
text: '**Komórka prokariotyczna** (np. bakteryjna) nie ma wyodrębnionego jądra komórkowego otoczonego otoczką jądrową ani wewnętrznych organelli błoniastych; jej materiał genetyczny tworzy kolistą cząsteczkę DNA w obszarze zwanym **nukleoidem**. **Komórka eukariotyczna** (roślinna, grzybowa, zwierzęca oraz komórki protistów) ma DNA zamknięte w **jądrze komórkowym** z podwójną otoczką oraz rozbudowany system organelli błoniastych.'
```

## Cztery plany komórkowe pod lupą

```scene
model: biologia/cztery-komorki
title: Cztery plany komórkowe obok siebie
caption: 'Modele bez skali: komórka bakterii jest naprawdę ok. 10 razy mniejsza od pozostałych. Kolory są umowne. Kliknięcie struktury podświetla ją we wszystkich komórkach naraz – od razu widać, która komórka jej nie ma.'
height: 520
start: steps
controls:
  - { id: ruch, label: Ruch cytoplazmy, type: toggle, value: true }
  - { id: etykiety, label: Podpisy komórek, type: toggle, value: true }
steps:
  - title: Cztery preparaty
    text: 'U góry komórka **zwierzęca** i **roślinna**, na dole **grzybowa** (drożdże) i **bakteryjna**. Zanim przeczytasz opisy, poszukaj trzech cech, po których da się je odróżnić.'
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: 'Pierwsze pytanie: czy jest jądro?'
    text: 'Trzy komórki mają **jądro** otoczone błoną. Bakteria go nie ma – to komórka **prokariotyczna**.'
    focus: jadro
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: DNA bakterii
    text: 'Materiał genetyczny bakterii leży wprost w cytoplazmie jako **nukleoid**. Nie ma tu też mitochondriów ani innych organelli z błon.'
    focus: nukleoid
    camera: [2.1, -1.0, 3.3]
    target: [1.7, -1.35, 0]
  - title: 'Drugie pytanie: czy jest ściana?'
    text: 'Ścianę komórkową mają trzy komórki, ale każda z innego związku: bakteria z **mureiny**, roślina z **celulozy**, grzyb z **chityną**. Komórka zwierzęca ściany nie ma – stąd jej nieregularny kształt.'
    focus: sciana
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
  - title: 'Trzecie pytanie: czy są chloroplasty?'
    text: 'Zielone **chloroplasty** i jedna wielka **wakuola** to znaki rozpoznawcze komórki roślinnej. Uwaga: komórki korzenia czy bulwy chloroplastów nie mają, a dalej są roślinne – zdradza je ściana z celulozy i wakuola.'
    focus: chloroplasty
    camera: [2.15, 1.75, 4.4]
    target: [1.75, 1.3, 0]
  - title: Grzyb – ani roślina, ani zwierzę
    text: 'Komórka drożdży ma ścianę i wakuolę jak roślina, ale nie ma chloroplastów. Z boku widać pączek – tak drożdże się rozmnażają.'
    camera: [-1.45, -0.95, 3.6]
    target: [-1.6, -1.3, 0]
  - title: Twoja kolej
    text: 'Przejdź do trybu „Odkrywaj” i klikaj struktury po kolei. Dla każdej powiedz, w których z czterech komórek występuje.'
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
parts:
  - id: sciana
    name: Ściana komórkowa
    text: 'U **bakterii** z mureiny, u **roślin** z celulozy, u **grzybów** z chityną. Komórka zwierzęca jej nie ma.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Mają je komórki roślin, grzybów i zwierząt (eukariotyczne). Bakteria ma zamiast niego nukleoid.'
  - id: nukleoid
    name: Nukleoid i plazmidy
    text: 'Kolisty chromosom bakterii leżący w cytoplazmie, bez otoczki. Plazmidy to małe, koliste cząsteczki DNA.'
  - id: chloroplasty
    name: Chloroplasty
    text: 'Tylko w komórce roślinnej. Zielone, soczewkowate ziarna widoczne już w mikroskopie świetlnym.'
  - id: wakuola
    name: Wakuola
    text: 'W komórce roślinnej jedna, duża, centralna. U grzybów jedna lub kilka mniejszych. W komórce zwierzęcej brak dużej wakuoli.'
  - id: mitochondria
    name: Mitochondria
    text: 'W komórkach roślin, grzybów i zwierząt. Bakterie ich nie mają.'
  - id: rybosomy
    name: Rybosomy
    text: 'We wszystkich czterech komórkach. U bakterii mniejsze (70S), w cytoplazmie eukariontów większe (80S).'
  - id: blona
    name: Błona komórkowa
    text: 'Mają ją wszystkie komórki – oddziela wnętrze od otoczenia i kontroluje transport.'
  - id: rzeska
    name: Wić bakterii
    text: 'Występuje u części bakterii; obraca się i napędza komórkę.' 
```

### 1. Komórka bakteryjna – minimalistyczna maszyna wyścigowa

- **Co widać pod mikroskopem świetlnym:** Nawet przy dużym powiększeniu ($400\times\text{–}1\,000\times$, często z olejkiem immersyjnym) bakterie wyglądają jak drobniutkie punkty (**ziarniaki**), krótkie pałeczki (**pałeczki, laseczki**) lub spiralne niteczki (**krętki, śrubowce**). **Nie zobaczysz** w nich jądra ani organelli.
- **Budowa pod powierzchnią:** Komórka bakteryjna ma błonę komórkową oraz (u niemal wszystkich gatunków) wytrzymałą **ścianę komórkową z mureiny (peptydoglikanu)**, często dodatkowo osłoniętą śluzową otoczką. Wewnątrz znajduje się obszar **nukleoidu** z kolistym chromosomem (genoforem), a często także drobne koliste cząsteczki DNA zwane **plazmidami** (często niosą geny oporności na antybiotyki!). Za syntezę białek odpowiadają mniejsze niż u eukariontów **rybosomy 70S**. Enzymy oddychania tlenowego leżą bezpośrednio w błonie komórkowej (oraz jej wpukleniach), zastępując brakujące mitochondria, a u sinic fotosyntezę prowadzą błony tylakoidów.

### 2. Komórka roślinna – słoneczna cegiełka pod ciśnieniem

- **Co widać pod mikroskopem świetlnym:** Bardzo wyraźna już przy powiększeniu $100\times\text{–}400\times$. Komórki ściśle przylegają do siebie i mają **regularny, geometryczny kształt** (prostokąty, sześciokąty) wyznaczony przez grubą, sztywną **ścianę komórkową z celulozy**. W komórkach nadziemnych natychmiast rzucają się w oczy liczne zielone, soczewkowate ziarna – **chloroplasty**. Środek dojrzałej komórki wypełnia jedna **ogromna, przezroczysta centralna wakuola** (czasem zabarwiona na fioletowo lub czerwono, np. w skórce cebuli), która spycha jądro i cytoplazmę na sam brzeg, pod ścianę.
- **Budowa pod powierzchnią:** Ma wszystkie klasyczne organelle eukariotyczne (jądro, mitochondria, siateczkę śródplazmatyczną, aparat Golgiego, **rybosomy 80S** w cytoplazmie oraz 70S w mitochondriach i chloroplastach). Materiałem zapasowym jest **skrobia** odkładana w plastydach. Zamiast typowych lizosomów enzymy trawiące przechowuje wakuola.

### 3. Komórka grzybowa – niespodziewany kuzyn zwierząt

- **Co widać pod mikroskopem świetlnym:** Zależnie od gatunku zobaczysz albo pojedyncze, owalne komórki **drożdży** (ok. $5\text{–}10\,\mu\text{m}$, często z charakterystycznymi „pączkami” podziału), albo długie, rozgałęzione nitki – **strzępki** (u pleśni i grzybów kapeluszowych), podzielone poprzecznymi ściankami lub stanowiące wielojądrowe komórczaki. Komórka ma wyraźną **ścianę komórkową** i widoczne **wakuole**, ale **nigdy nie ma chloroplastów**!
- **Budowa pod powierzchnią:** Sztywną ścianę buduje **chityna** (azotowy wielocukier, z którego powstają też pancerze owadów i skorupiaków). Ma jądro (lub wiele jąder), mitochondria, aparat Golgiego, rybosomy 80S (oraz 70S w mitochondriach) i wakuole. Materiałem zapasowym jest **glikogen** (i krople tłuszczu) – nigdy skrobia!

```callout
kind: ciekawostka
title: Dlaczego grzyby są bliższe zwierzętom niż roślinom?
text: 'Przez stulecia grzyby zaliczano do roślin, bo rosną w ziemi i mają ścianę komórkową. Współczesna biologia molekularna obaliła ten podział! Grzyby i zwierzęta mają wspólnego ewolucyjnego przodka młodszego niż wspólny przodek roślin i zwierząt. Łączy je cudzożywność (brak plastydów), ten sam wielocukier zapasowy (**glikogen**) oraz obecność **chityny** (w ścianie grzybów i w pancerzach stawonogów). Ściana komórkowa grzybów i roślin to zatem przykład podobieństwa funkcjonalnego, ale z całkiem innego budulca!'
```

### 4. Komórka zwierzęca – elastyczny mistrz ruchu i specjalizacji

- **Co widać pod mikroskopem świetlnym:** W preparacie nabłonka jamy ustnej (wybarwionym np. błękitem metylenowym) zobaczysz płaskie, **nieregularne, miękko zaokrąglone komórki** (jak rozlane płatki), pozbawione grubego geometrycznego „muru”. Wyraźne, ciemniej wybarwione **jądro komórkowe** leży zwykle blisko środka, ponieważ nie ma wielkiej centralnej wakuoli, która by je spychała na bok. Brak też jakichkolwiek chloroplastów.
- **Budowa pod powierzchnią:** **Brak ściany komórkowej** daje elastyczność – komórki mogą zmieniać kształt, pełzać (np. leukocyty), kurczyć się (mięśnie) i pochłaniać cząstki pokarmu w całości (fagocytoza). Wewnątrz działają liczne **lizosomy** (ośrodki trawienia), drobne pęcherzyki (zamiast dużej wakuoli centralnej), **centriole** organizujące podział komórki (nieobecne u roślin nasiennych i większości grzybów), mitochondria i rybosomy 80S (oraz 70S w mitochondriach). Materiałem zapasowym jest **glikogen** oraz tłuszcze.

## Wielka tabela porównawcza czterech typów komórek

| Cecha budowy lub funkcji | Komórka bakteryjna | Komórka roślinna | Komórka grzybowa | Komórka zwierzęca |
|---|---|---|---|---|
| **Typ organizacji** | prokariotyczna | eukariotyczna | eukariotyczna | eukariotyczna |
| **Typowy rozmiar** | $1\text{–}5\,\mu\text{m}$ | $20\text{–}100\,\mu\text{m}$ | $5\text{–}20\,\mu\text{m}$ (strzępki dłuższe) | $10\text{–}30\,\mu\text{m}$ |
| **Jądro komórkowe z otoczką** | brak (**nukleoid**, kolisty DNA) | obecne (często przy brzegu) | obecne (jedno lub wiele) | obecne (zwykle w centrum) |
| **Ściana komórkowa** | obecna (**mureina**) | obecna (**celuloza**) | obecna (**chityna**) | **brak** |
| **Chloroplasty / plastydy** | brak (u sinic błony tylakoidów) | **obecne** | **brak** | **brak** |
| **Wakuole** | brak | **jedna duża centralna** | obecne (jedna lub kilka) | brak dużej (tylko drobne pęcherzyki) |
| **Mitochondria, ER, aparat Golgiego** | **brak** | obecne | obecne | obecne |
| **Lizosomy** | brak | brak (rolę pełni wakuola) | brak typowych (rolę pełni wakuola) | **obecne** |
| **Rybosomy w cytoplazmie** | mniejsze (**70S**) | większe (**80S**) | większe (**80S**) | większe (**80S**) |
| **Główny cukier zapasowy** | glikogen (i inne związki) | **skrobia** | **glikogen** | **glikogen** |
| **Kształt pod mikroskopem** | mikroskopijne kuleczki, pałeczki, spirale | regularne geometryczne „cegiełki” | pączkujące owale lub nitkowate strzępki | nieregularny, elastyczny, zmienny |

## Klucz rozpoznawania komórek pod mikroskopem

Gdy patrzysz w okular mikroskopu albo na mikrofotografię na sprawdzianie, zadawaj po kolei trzy proste pytania:

```text
           [ PATRZYSZ NA KOMORKE POD MIKROSKOPEM ]
                              |
       Czy jest wyraznie wieksza (5-100 um) i ma cechy
           eukarionta (jadro, wakuole lub organella)?
                /                           \
              NIE                           TAK
              /                               \
   [ KOMORKA BAKTERYJNA ]         Czy ma sztywna sciane komorkowa
   (drobniutkie punkty,           (wyrazny, gruby kontur)?
    paleczki lub spirale,            /                      \
    brak jadra i wakuol)           NIE                      TAK
                                   /                          \
                        [ KOMORKA ZWIERZECA ]      Czy zawiera plastydy
                        (elastyczny ksztalt,       (np. zielone chloroplasty)
                         jadro blisko srodka,      lub tworzy geometryczna
                         brak sciany i duzej       tkanke z wielka wakuola?
                         wakuoli)                     /                \
                                                    TAK                NIE
                                                    /                    \
                                        [ KOMORKA ROSLINNA ]     [ KOMORKA GRZYBOWA ]
                                        (celuloza, chloroplasty, (chityna, brak chloroplastow,
                                         duza centralna wakuola)  paczkujace drozdze lub
                                                                  nitkowate strzepki)
```

```callout
kind: uwaga
title: Pułapka „komórki roślinnej bez chloroplastów”
text: 'Czy **każda** komórka roślinna musi mieć zielone chloroplasty? Nie! Komórki podziemnej cebuli albo korzenia rosną w ciemności, więc nie potrzebują fotosyntezy i nie mają chloroplastów. Poznasz je jednak bez trudu po **geometrycznym układzie „cegiełek”**, grubej **ścianie celulozowej** i ogromnej **centralnej wakuoli**, która spycha jądro komórkowe pod samą ścianę (a w skórce fioletowej cebuli barwi wnętrze na purpurowo).'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Zagadkowa komórka spod mikroskopu elektronowego'
prompt: 'Na zdjęciu z mikroskopu elektronowego widzisz komórkę o średnicy $8\,\mu\text{m}$. Ma wyraźną ścianę komórkową, dobrze wyodrębnione jądro otoczone otoczką, liczne mitochondria, aparat Golgiego, dwie wakuole oraz ziarna glikogenu w cytoplazmie. Brak w niej jakichkolwiek plastydów. Z jakiej grupy organizmów pochodzi ta komórka? Wyklucz po kolei trzy pozostałe typy.'
hint: 'Sprawdź kolejno: obecność jądra i mitochondriów (wyklucza jeden typ), obecność ściany (wyklucza drugi typ) oraz brak plastydów w połączeniu z glikogenem (rozstrzyga między dwoma ostatnimi).'
answer: 'To **komórka grzybowa** (np. komórka drożdży). Wykluczamy: (1) **bakterię** – bo widoczne są jądro z otoczką, mitochondria i aparat Golgiego; (2) **komórkę zwierzęcą** – bo obecna jest wyraźna ściana komórkowa i wakuole; (3) **komórkę roślinną** – bo materiałem zapasowym jest **glikogen** zamiast skrobi oraz brak plastydów (dodatkowo rozmiar $8\,\mu\text{m}$ i kilka wakuol dobrze pasują do drożdży).'
```

```reveal
title: 'Zadanie 2: Oblicz zmianę stosunku S/V dla sześcianu o boku 20 mikrometrów'
prompt: 'Dla komórki sześciennej o boku $a = 2\,\mu\text{m}$ oblicz stosunek powierzchni do objętości ($S/V$), a następnie porównaj go z komórką o boku $a = 20\,\mu\text{m}$. Ile razy zmalał stosunek $S/V$ po dziesięciokrotnym zwiększeniu boku?'
hint: 'Użyj wzorów $S = 6a^2$ oraz $V = a^3$. Zauważ, że ułamek $\frac{6a^2}{a^3}$ upraszcza się do $\frac{6}{a}$!'
steps:
  - label: 'Krok 1 – Powierzchnia i objętość komórki o boku $a_1 = 2\,\mu\text{m}$'
    text: 'Korzystamy ze wzoru na pole powierzchni sześcianu $S = 6a^2$:'
    eq: 'S_1 = 6 \cdot (2\,\mu\text{m})^2 = 24\,\mu\text{m}^2'
    op: 'Obliczamy objętość mniejszej komórki ze wzoru $V = a^3$'
    why: 'Pole powierzchni zależy od kwadratu krawędzi ($2^2 = 4$), a objętość od jej sześcianu ($2^3 = 8$).'
  - eq: 'V_1 = (2\,\mu\text{m})^3 = 8\,\mu\text{m}^3'
    op: 'Dzielimy pole powierzchni $S_1$ przez objętość $V_1$'
    why: 'Wyznaczamy początkowy stosunek $\frac{S}{V}$, aby móc go porównać z większą komórką.'
  - eq: '\frac{S_1}{V_1} = \frac{24\,\mu\text{m}^2}{8\,\mu\text{m}^3} = 3\,\mu\text{m}^{-1}'
    op: 'Powtarzamy rachunek dla komórki o boku $a_2 = 20\,\mu\text{m}$'
    why: 'Krawędź wzrosła $10$-krotnie (z $2\,\mu\text{m}$ do $20\,\mu\text{m}$), sprawdzamy wpływ tego wzrostu na $\frac{S}{V}$.'
  - label: 'Krok 2 – Powierzchnia i objętość komórki o boku $a_2 = 20\,\mu\text{m}$'
    eq: 'S_2 = 6 \cdot (20\,\mu\text{m})^2 = 2\,400\,\mu\text{m}^2'
    op: 'Obliczamy objętość większej komórki'
    why: 'Powierzchnia wzrosła $100$ razy (z $24$ do $2\,400\,\mu\text{m}^2$), lecz objętość wzrośnie aż $1\,000$ razy.'
  - eq: 'V_2 = (20\,\mu\text{m})^3 = 8\,000\,\mu\text{m}^3'
    op: 'Wyznaczamy stosunek $\frac{S}{V}$ dla większej komórki'
    why: 'Dzielimy nową powierzchnię błony przez nową objętość cytoplazmy.'
  - eq: '\frac{S_2}{V_2} = \frac{2\,400\,\mu\text{m}^2}{8\,000\,\mu\text{m}^3} = 0{,}3\,\mu\text{m}^{-1}'
    op: 'Obliczamy iloraz obu stosunków'
    why: 'Dzielenie wartości początkowej przez końcową daje krotność spadku – potwierdza to skrócony wzór $\frac{S}{V} = \frac{6}{a}$.'
  - label: 'Krok 3 – Porównanie wyników'
    eq: '\frac{3\,\mu\text{m}^{-1}}{0{,}3\,\mu\text{m}^{-1}} = 10'
result: 'Po $10$-krotnym zwiększeniu boku stosunek $S/V$ **zmalał dokładnie $10$ razy** (z $3\,\mu\text{m}^{-1}$ do $0{,}3\,\mu\text{m}^{-1}$). To dlatego duże komórki nie mogą polegać wyłącznie na biernej dyfuzji przez zewnętrzną błonę.'
```

```match
title: Dopasuj cechę diagnostyczną do właściwego typu komórki
pairs:
  - { left: 'brak otoczki jądrowej, kolisty DNA w nukleoidzie, ściana z mureiny', right: 'komórka bakteryjna' }
  - { left: 'ściana celulozowa, chloroplasty, duża centralna wakuola, zapas skrobi', right: 'komórka roślinna' }
  - { left: 'ściana chitynowa, wakuole, brak plastydów, zapas glikogenu', right: 'komórka grzybowa' }
  - { left: 'brak ściany komórkowej, elastyczny kształt, lizosomy, centriole', right: 'komórka zwierzęca' }
```

## Sprawdź się

```quiz
title: Sprawdź się – cztery typy komórek
questions:
  - question: 'Dlaczego bakterie mimo braku mitochondriów i jądra komórkowego potrafią rosnąć i dzielić się znacznie szybciej niż komórki eukariotyczne?'
    options:
      - text: 'Dzięki mikroskopijnym rozmiarom mają bardzo wysoki stosunek powierzchni do objętości ($S/V$), co zapewnia błyskawiczną wymianę substancji z otoczeniem i ekspresową dyfuzję wewnątrz komórki.'
        correct: true
      - text: 'Ponieważ mają znacznie większą objętość niż komórki zwierzęce, więc gromadzą więcej zapasów.'
        feedback: 'Jest dokładnie odwrotnie – bakterie są $10\text{–}100$ razy mniejsze od komórek eukariotycznych i właśnie mały rozmiar jest źródłem ich szybkiego tempa metabolizmu.'
      - text: 'Ponieważ ich ściana z celulozy aktywnie pompuje gotowe białka ze środowiska.'
        feedback: 'Po pierwsze, ściana bakteryjna zbudowana jest z mureiny, a nie z celulozy; po drugie, białka powstają wewnątrz komórki na rybosomach 70S.'
    explanation: 'Wysoki stosunek powierzchni do objętości sprawia, że każda cząsteczka pokarmu trafia z błony w głąb komórki bakteryjnej w ułamku milisekundy, bez konieczności budowania skomplikowanej sieci wewnętrznych organelli.'
  - question: 'W preparacie mikroskopowym uczeń obserwuje wydłużone, nitkowate komórki z wyraźną grubą ścianą komórkową, kilkoma jądrami i drobnymi wakuolami. W komórkach nie ma żadnych zielonych ziaren ani ziaren skrobi, wykryto natomiast glikogen. Co obserwuje uczeń?'
    options:
      - text: 'Komórki strzępek grzyba.'
        correct: true
      - text: 'Komórki bakteryjne z jogurtu.'
        feedback: 'Bakterie nie mają jąder komórkowych ani wakuol, a ich rozmiary są znacznie mniejsze.'
      - text: 'Komórki mięśniowe zwierzęcia.'
        feedback: 'Komórki zwierzęce nie mają ściany komórkowej ani wakuol.'
      - text: 'Komórki miękiszu liścia rośliny.'
        feedback: 'Komórki roślinne magazynują skrobię (nie glikogen), a miękisz liścia obfituje w zielone chloroplasty.'
    explanation: 'Połączenie ściany komórkowej, jąder, wakuol, nitkowatej budowy strzępek, braku plastydów oraz glikogenu jako materiału zapasowego jednoznacznie wskazuje na komórkę grzybową.'
  - question: 'Która lista poprawnie przypisuje główny składnik ściany komórkowej kolejno do: bakterii, grzyba i rośliny?'
    options:
      - text: 'mureina – chityna – celuloza'
        correct: true
      - text: 'celuloza – mureina – chityna'
        feedback: 'Kolejność jest pomieszana: celuloza buduje ścianę roślin, mureina – bakterii, a chityna – grzybów.'
      - text: 'chityna – celuloza – glikogen'
        feedback: 'Glikogen nie buduje ściany komórkowej, lecz jest cukrem zapasowym zwierząt i grzybów.'
    explanation: 'Każda z trzech grup mających ścianę komórkową korzysta z innego polimeru: bakterie z mureiny (peptydoglikanu), grzyby z chityny, a rośliny z celulozy.'
  - question: 'Dlaczego komórki nabłonka ludzkiego policzka mają pod mikroskopem nieregularny, pofalowany brzeg i jądro położone blisko środka, a komórki skórki cebuli mają kształt prostokątów z jądrem przyciśniętym do boku?'
    options:
      - text: 'Komórki policzka są komórkami zwierzęcymi bez sztywnej ściany i bez wielkiej centralnej wakuoli, natomiast komórki cebuli są roślinne – kształt nadaje im ściana celulozowa, a środek wypełnia duża wakuola.'
        correct: true
      - text: 'Komórki policzka są prokariotyczne, dlatego ich jądro swobodnie pływa w środku.'
        feedback: 'Komórki człowieka są eukariotyczne – komórki prokariotyczne w ogóle nie mają wyodrębnionego jądra.'
      - text: 'Komórki cebuli mają ścianę z chityny, która przyciąga jądro do brzegu.'
        feedback: 'Ściana cebuli zbudowana jest z celulozy (nie chityny), a jądro odpycha na brzeg rozrośnięta centralna wakuola.'
    explanation: 'Brak ściany komórkowej i brak dużej wakuoli to główne powody, dla których komórka zwierzęca pod mikroskopem wygląda zupełnie inaczej niż komórka roślinna.'
```

## Podsumowanie

- Małe **komórki bakteryjne** zawdzięczają błyskawiczny metabolizm i podziały ogromnemu **stosunkowi powierzchni do objętości ($S/V$)**; większe **komórki eukariotyczne** rekompensują mniejszy stosunek $S/V$ wewnętrznym podziałem na **organella błoniaste**.
- **Komórka bakteryjna (prokariotyczna)** ma **nukleoid** (kolisty DNA bez otoczki jądrowej), ścianę z **mureiny**, małe rybosomy **70S** i brak organelli błoniastych.
- **Komórka roślinna** wyróżnia się geometrycznym kształtem, ścianą z **celulozy**, **plastydami** (m.in. chloroplastami), dużą **centralną wakuolą** i **skrobią** jako materiałem zapasowym.
- **Komórka grzybowa** ma ścianę z **chityny** i wakuole, ale **nie ma plastydów** i magazynuje **glikogen** – biochemicznie i ewolucyjnie grzyby są bliższe zwierzętom niż roślinom.
- **Komórka zwierzęca** nie ma ściany komórkowej (stąd elastyczny kształt) ani dużej wakuoli centralnej, posiada natomiast **lizosomy**, **centriole** oraz zapas **glikogenu**.
