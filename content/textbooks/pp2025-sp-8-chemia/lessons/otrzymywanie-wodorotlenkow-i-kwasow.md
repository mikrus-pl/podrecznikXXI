---
title: "Laboratorium: jak otrzymać wodorotlenek i kwas"
requirements: ["VI.2"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz doświadczenia, w których otrzymasz wodorotlenek rozpuszczalny w wodzie (NaOH, Ca(OH)₂) i trudno rozpuszczalny (Cu(OH)₂),'
  - 'zaplanujesz otrzymywanie kwasu beztlenowego (HCl) i tlenowego (H₃PO₄),'
  - 'zapiszesz równania tych reakcji w formie cząsteczkowej,'
  - 'sprawdzisz wskaźnikiem, czy w naczyniu powstała zasada albo kwas.'
keywords: [otrzymywanie wodorotlenków, otrzymywanie kwasów, metal aktywny, tlenek metalu, tlenek niemetalu, kwas beztlenowy, kwas tlenowy, osad, fenoloftaleina, oranż metylowy]
---

## Skąd wziąć wodorotlenek, którego nie ma na półce?

W pracowni stoją słoiki z wodorotlenkiem sodu i z wapnem. Ale co zrobić, gdy potrzebny jest wodorotlenek miedzi(II), a słoika z nim nie ma – albo gdy chcesz pokazać, skąd w ogóle bierze się kwas?

Chemik nie zgaduje. Ma kilka sprawdzonych przepisów: z czego zacząć, co dodać i po czym poznać, że się udało. Dziś poznasz pięć takich przepisów – trzy na wodorotlenki i dwa na kwasy.

Do sprawdzania wyników przydadzą się wskaźniki z [lekcji o skali pH](/lekcja/pp2025-sp-8-chemia/laboratorium-skala-ph-i-wskazniki). Fenoloftaleina barwi się na malinowo w zasadach. Oranż metylowy w wodzie jest żółty, a w kwasie – czerwony.

## Pięć przepisów w skrócie

```steps
title: Z czego otrzymać wodorotlenek, a z czego kwas?
steps:
  - title: Metal aktywny + woda
    text: 'Sód, potas i wapń reagują z wodą. Powstaje wodorotlenek i wodór. Tak otrzymasz np. $\text{NaOH}$.'
  - title: Tlenek metalu aktywnego + woda
    text: 'Tlenek sodu albo tlenek wapnia łączą się z wodą w wodorotlenek. Tak otrzymasz np. $\text{Ca(OH)}_2$.'
  - title: Sól + zasada
    text: 'Gdy metal ani jego tlenek nie reagują z wodą (miedź, żelazo), bierzemy rozpuszczalną sól tego metalu i dodajemy zasadę. Wypada osad wodorotlenku, np. $\text{Cu(OH)}_2$.'
  - title: Niemetal + wodór, potem woda
    text: 'Wodór łączy się z chlorem w gazowy chlorowodór. Chlorowodór rozpuszczony w wodzie to kwas chlorowodorowy – **kwas beztlenowy**.'
  - title: Tlenek niemetalu + woda
    text: 'Tlenek fosforu(V) reaguje z wodą i daje kwas fosforowy(V) – **kwas tlenowy**. Tak samo powstają $\text{H}_2\text{SO}_3$, $\text{H}_2\text{SO}_4$ i $\text{H}_2\text{CO}_3$.'
done: Zobaczmy te reakcje w pracowni.
```

## Pięć doświadczeń w jednej pracowni

Najpierw obejrzyj wszystkie doświadczenia w scenie. Każde zaczyna się od tego, co widać w naczyniu, a kończy na równaniu reakcji.

```scene
model: chemia/otrzymywanie-wodorotlenkow-i-kwasow
title: 'Od substratów do wodorotlenku i kwasu'
caption: 'Wybierz doświadczenie pod rysunkiem i naciśnij przycisk w scenie. Ilości, tempo i barwy wskaźników są przybliżone. Doświadczenia z sodem, chlorowodorem i fosforem wykonuje tylko nauczyciel – jako pokaz pod wyciągiem.'
height: 470
params: { metoda: na, etap: 0 }
controls:
  - id: metoda
    label: Doświadczenie
    type: choice
    options: [{ value: na, label: 'Na + woda' }, { value: cao, label: 'CaO + woda' }, { value: cu, label: 'CuSO₄ + NaOH' }, { value: hcl, label: 'HCl (gaz) + woda' }, { value: p4o10, label: 'P₄O₁₀ + woda' }]
steps:
  - title: Sód i woda z fenoloftaleiną
    text: 'W krystalizatorze jest woda z kilkoma kroplami fenoloftaleiny – bezbarwna. Nauczyciel kładzie na wodę kawałek sodu wielkości ziarnka grochu. Naciśnij **Wrzuć sód**.'
    state: { metoda: na, etap: 0 }
  - title: Sód znika, woda jest malinowa
    text: 'Sód topi się w srebrzystą kulkę, szybko porusza się po wodzie i znika. Wydziela się wodór. Malinowa barwa mówi, że w wodzie są jony $\text{OH}^-$ – powstała zasada sodowa.'
    state: { metoda: na, etap: 1 }
    focus: wskaznik
  - title: Wapno palone i woda
    text: 'Tlenek wapnia, czyli wapno palone, zalewamy wodą. Mieszanina się ogrzewa i bieleje. Fenoloftaleina barwi się na malinowo – powstał wodorotlenek wapnia.'
    state: { metoda: cao, etap: 1 }
  - title: Gdy metal nie reaguje z wodą
    text: 'Miedź i tlenek miedzi(II) z wodą nie reagują. Bierzemy więc rozpuszczalną sól miedzi – niebieski siarczan(VI) miedzi(II) – i dodajemy zasadę sodową. Naciśnij **Dodaj NaOH**.'
    state: { metoda: cu, etap: 0 }
  - title: Niebieski osad
    text: 'Wypada niebieski, galaretowaty osad – wodorotlenek miedzi(II). Jest praktycznie nierozpuszczalny w wodzie, więc zasady nie tworzy.'
    state: { metoda: cu, etap: 1 }
    focus: produkt
  - title: Kwas beztlenowy z gazu
    text: 'Chlorowodór powstaje z wodoru i chloru. Wprowadzony rurką do wody rozpuszcza się w niej. Oranż metylowy zmienia barwę z żółtej na czerwoną – powstał kwas.'
    state: { metoda: hcl, etap: 1 }
    focus: rownanie
  - title: Kwas tlenowy z tlenku
    text: 'W kolbie z odrobiną wody spalono fosfor. Biały dym to tlenek fosforu(V). Naciśnij **Wstrząśnij** i patrz, co dzieje się z dymem i z barwą wody.'
    state: { metoda: p4o10, etap: 0 }
parts:
  - id: naczynie
    name: Naczynie z wodą
    text: 'Krystalizator, zlewka, probówka albo kolba. W wodzie jest wskaźnik, który pokaże, czy powstała zasada albo kwas.'
  - id: odczynnik
    name: Co dodajemy
    text: 'Drugi substrat: kawałek sodu, wapno palone, zasada z pipety, chlorowodór z rurki albo dym tlenku fosforu(V).'
  - id: wskaznik
    name: Wskaźnik
    text: 'Fenoloftaleina: bezbarwna → malinowa, gdy powstaje zasada. Oranż metylowy: żółty → czerwony, gdy powstaje kwas.'
  - id: produkt
    name: Produkt
    text: 'Wzór, nazwa i to, czy wodorotlenek rozpuszcza się w wodzie, albo rodzaj kwasu: beztlenowy czy tlenowy.'
  - id: obserwacje
    name: Obserwacje
    text: 'To, co widać, słychać i czuć: gaz, osad, ciepło, zmiana barwy. Obserwacja to jeszcze nie wniosek.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Zapis cząsteczkowy. Strzałka w górę ↑ oznacza gaz, strzałka w dół ↓ – osad.'
```

```callout
kind: zapamietaj
title: Jak zaplanować doświadczenie
text: '**Problem badawczy** (pytanie) → **hipoteza** (przewidywana odpowiedź) → **odczynniki i sprzęt** → **przebieg** → **obserwacje** (co widać) → **wniosek** (co z tego wynika) i równanie reakcji. Jeśli wynik nie zgadza się z hipotezą, nie poprawiasz obserwacji. Szukasz przyczyny i powtarzasz doświadczenie.'
```

## Wodorotlenki rozpuszczalne: NaOH i Ca(OH)₂

### Doświadczenie 1. Sód i woda (pokaz nauczyciela)

**Problem badawczy:** Czy z sodu i wody można otrzymać wodorotlenek sodu?

**Hipoteza:** Sód reaguje z wodą. Powstaje wodorotlenek sodu, który rozpuszcza się w wodzie i tworzy zasadę.

**Odczynniki i sprzęt:** krystalizator z wodą, fenoloftaleina, sód (przechowywany pod warstwą nafty), nóż, pinceta, bibuła, szyba ochronna.

**Przebieg:** Do wody w krystalizatorze dodaj kilka kropli fenoloftaleiny. Nauczyciel odcina kawałek sodu wielkości ziarnka grochu, osusza go bibułą i pincetą kładzie na wodę.

**Obserwacje:** Sód pływa po wodzie, topi się w srebrzystą kulkę i szybko się porusza. Słychać syczenie, wydziela się gaz. Kulka maleje i znika, a woda barwi się na malinowo.

**Wniosek:** Sód reaguje z wodą. Powstają wodorotlenek sodu i wodór. Malinowa barwa fenoloftaleiny potwierdza, że powstała zasada.

$$
2\,\text{Na} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{NaOH} + \text{H}_2\uparrow
$$

Dlaczego sód tak gwałtownie reaguje? Atom sodu bardzo łatwo oddaje swój jedyny elektron walencyjny. Elektrony przechodzą na cząsteczki wody: z wody uwalnia się wodór, a zostają jony $\text{OH}^-$. Razem z jonami $\text{Na}^+$ tworzą zasadę sodową. Reakcja wydziela dużo ciepła – dlatego sód się topi.

Tak samo reagują z wodą potas (jeszcze gwałtowniej) i wapń (spokojniej, bo wapń jest mniej aktywny):

$$
\begin{gathered}
2\,\text{K} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{KOH} + \text{H}_2\uparrow \\
\text{Ca} + 2\,\text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2 + \text{H}_2\uparrow
\end{gathered}
$$

```callout
kind: uwaga
title: Sód tylko w pokazie
text: 'Sód reaguje z wodą gwałtownie, a większy kawałek może się zapalić i rozprysnąć. Doświadczenie wykonuje wyłącznie nauczyciel, z bardzo małym kawałkiem metalu, za szybą ochronną. Uczniowie stoją w okularach ochronnych, w bezpiecznej odległości.'
```

### Doświadczenie 2. Wapno palone i woda

**Problem badawczy:** Czy z tlenku wapnia i wody powstanie wodorotlenek wapnia?

**Hipoteza:** Tlenek wapnia łączy się z wodą w wodorotlenek wapnia. Roztwór będzie miał odczyn zasadowy.

**Odczynniki i sprzęt:** tlenek wapnia (wapno palone), woda, zlewka, bagietka, fenoloftaleina, okulary ochronne i rękawice.

**Przebieg:** Do zlewki wsyp łyżeczkę tlenku wapnia. Dolej trochę wody i zamieszaj bagietką. Dotknij ścianki zlewki. Na koniec dodaj 2–3 krople fenoloftaleiny.

**Obserwacje:** Zlewka się ogrzewa. Powstaje biała, mętna ciecz. Fenoloftaleina barwi się na malinowo.

**Wniosek:** Tlenek wapnia reaguje z wodą i wydziela się przy tym ciepło. Powstaje wodorotlenek wapnia:

$$
\text{CaO} + \text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2
$$

Wodorotlenek wapnia rozpuszcza się w wodzie **słabo**. Tylko mała jego część przechodzi do roztworu – reszta tworzy białą zawiesinę, czyli mleko wapienne. Po przesączeniu zostaje klarowny roztwór: woda wapienna.

Tak samo reaguje z wodą tlenek sodu:

$$
\text{Na}_2\text{O} + \text{H}_2\text{O} \longrightarrow 2\,\text{NaOH}
$$

## Wodorotlenek trudno rozpuszczalny: Cu(OH)₂

### Doświadczenie 3. Sól miedzi i zasada sodowa

Miedź nie reaguje z wodą. Tlenek miedzi(II) – czarny proszek – też się w niej nie rozpuszcza i z nią nie reaguje. Dwa pierwsze przepisy tu nie działają.

**Problem badawczy:** Jak otrzymać wodorotlenek miedzi(II), skoro miedź i jej tlenek nie reagują z wodą?

**Hipoteza:** Po zmieszaniu roztworu soli miedzi(II) z zasadą sodową wytrąci się osad wodorotlenku miedzi(II).

**Odczynniki i sprzęt:** roztwór siarczanu(VI) miedzi(II) $\text{CuSO}_4$ (niebieski), rozcieńczona zasada sodowa, probówka, pipeta, okulary ochronne i rękawice.

**Przebieg:** Do probówki wlej ok. $2\ \text{cm}^3$ roztworu siarczanu(VI) miedzi(II). Pipetą dodawaj kroplami zasadę sodową. Odstaw probówkę na minutę.

**Obserwacje:** Pojawia się niebieski, galaretowaty osad. Osad opada na dno, a roztwór nad nim blednie.

**Wniosek:** Powstał wodorotlenek miedzi(II) – substancja praktycznie nierozpuszczalna w wodzie:

$$
\text{CuSO}_4 + 2\,\text{NaOH} \longrightarrow \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4
$$

Skąd osad? W roztworze siarczanu(VI) miedzi(II) są jony $\text{Cu}^{2+}$, a w zasadzie sodowej jony $\text{OH}^-$. Po zmieszaniu spotykają się i łączą w związek, który nie rozpuszcza się w wodzie – wypada z roztworu. Więcej o takich reakcjach dowiesz się na lekcji o [reakcjach strąceniowych](/lekcja/pp2025-sp-8-chemia/reakcje-straceniowe).

```callout
kind: wskazowka
title: Gdy wynik wyjdzie inaczej
text: 'Osad nie pojawił się? Sprawdź, czy zasada nie była zbyt rozcieńczona i czy wkroplono jej wystarczająco dużo. Osad sczerniał? Probówka była ciepła – wodorotlenek miedzi(II) po ogrzaniu rozkłada się na czarny tlenek miedzi(II) i wodę. Powtórz doświadczenie na zimno.'
```

## Kwas beztlenowy i kwas tlenowy

### Doświadczenie 4. Chlorowodór i woda (pokaz nauczyciela)

Kwas chlorowodorowy otrzymuje się w dwóch etapach. Najpierw powstaje gaz – chlorowodór. W przemyśle chlor spala się w wodorze:

$$
\text{H}_2 + \text{Cl}_2 \longrightarrow 2\,\text{HCl}
$$

Potem chlorowodór rozpuszcza się w wodzie. Jego wodny roztwór to kwas chlorowodorowy, czyli kwas solny. Ten drugi etap nauczyciel pokazuje w pracowni.

**Problem badawczy:** Czy roztwór chlorowodoru w wodzie jest kwasem?

**Hipoteza:** Chlorowodór rozpuszcza się w wodzie, a roztwór ma odczyn kwasowy.

**Odczynniki i sprzęt:** chlorowodór z wytwornicy gazu, rurka odprowadzająca, zlewka z wodą, oranż metylowy; praca pod wyciągiem.

**Przebieg:** Do wody dodaj kilka kropli oranżu metylowego. Wylot rurki z chlorowodorem zanurz płytko w wodzie.

**Obserwacje:** Pęcherzyki gazu znikają tuż przy wylocie rurki. Oranż metylowy zmienia barwę z żółtej na czerwoną.

**Wniosek:** Chlorowodór bardzo dobrze rozpuszcza się w wodzie. Powstał kwas chlorowodorowy – kwas beztlenowy, bo w cząsteczce $\text{HCl}$ nie ma tlenu.

```callout
kind: wskazowka
title: Gdy woda cofa się do rurki
text: 'Chlorowodór rozpuszcza się w wodzie tak szybko, że gaz w rurce „znika”, a woda zostaje wessana do środka. To nie błąd w obserwacji, tylko dowód bardzo dobrej rozpuszczalności chlorowodoru. Dlatego wylot rurki trzyma się tuż przy powierzchni wody albo nad nią, w lejku.'
```

Tak samo otrzymuje się inne kwasy beztlenowe. Wodór łączy się z siarką w siarkowodór $\text{H}_2\text{S}$, a jego roztwór w wodzie to kwas siarkowodorowy.

### Doświadczenie 5. Tlenek fosforu(V) i woda (pokaz nauczyciela)

**Problem badawczy:** Czy z tlenku fosforu(V) i wody powstaje kwas?

**Hipoteza:** Tlenek fosforu(V) reaguje z wodą. Powstaje kwas fosforowy(V), więc oranż metylowy zmieni barwę na czerwoną.

**Odczynniki i sprzęt:** fosfor czerwony, łyżka do spalań, palnik, kolba z korkiem, woda z oranżem metylowym; praca pod wyciągiem.

**Przebieg:** Na dno kolby wlej trochę wody z oranżem metylowym. Nauczyciel zapala fosfor na łyżce do spalań i wkłada go do kolby. Kolba wypełnia się białym dymem. Po zgaśnięciu fosforu kolbę zamyka się korkiem i wstrząsa.

**Obserwacje:** Fosfor spala się jasnym płomieniem, powstaje biały dym. Po wstrząśnięciu dym znika, a oranż metylowy zmienia barwę z żółtej na czerwoną.

**Wniosek:** Biały dym to tlenek fosforu(V). Reaguje on z wodą i powstaje kwas fosforowy(V) – kwas tlenowy:

$$
\begin{gathered}
4\,\text{P} + 5\,\text{O}_2 \longrightarrow \text{P}_4\text{O}_{10} \\
\text{P}_4\text{O}_{10} + 6\,\text{H}_2\text{O} \longrightarrow 4\,\text{H}_3\text{PO}_4
\end{gathered}
$$

```callout
kind: ciekawostka
title: P₄O₁₀ czy P₂O₅?
text: 'Cząsteczka tlenku fosforu(V) naprawdę zawiera 4 atomy fosforu i 10 atomów tlenu: $\text{P}_4\text{O}_{10}$. W klasie VII ten tlenek zapisywano najprostszym wzorem $\text{P}_2\text{O}_5$. Wtedy równanie wygląda tak: $\text{P}_2\text{O}_5 + 3\,\text{H}_2\text{O} \longrightarrow 2\,\text{H}_3\text{PO}_4$. Oba zapisy są poprawne – stosunek atomów jest ten sam.'
```

Według tego samego przepisu – tlenek niemetalu i woda – powstają inne kwasy tlenowe:

| Tlenek niemetalu | Równanie reakcji z wodą | Kwas |
|---|---|---|
| tlenek siarki(IV) | $\text{SO}_2 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{SO}_3$ | kwas siarkowy(IV) |
| tlenek siarki(VI) | $\text{SO}_3 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{SO}_4$ | kwas siarkowy(VI) |
| tlenek węgla(IV) | $\text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{CO}_3$ | kwas węglowy |
| tlenek azotu(V) | $\text{N}_2\text{O}_5 + \text{H}_2\text{O} \longrightarrow 2\,\text{HNO}_3$ | kwas azotowy(V) |

```callout
kind: zapamietaj
title: Pięć przepisów w jednej ramce
text: '**Wodorotlenek rozpuszczalny:** metal aktywny + woda (wydziela się wodór) albo tlenek metalu aktywnego + woda. **Wodorotlenek trudno rozpuszczalny:** sól tego metalu + zasada (wypada osad). **Kwas beztlenowy:** wodór + niemetal, potem gaz rozpuszczamy w wodzie. **Kwas tlenowy:** tlenek niemetalu + woda. Zasadę wykrywa fenoloftaleina (malinowa), kwas – oranż metylowy (czerwony).'
```

## Poćwicz

```reveal
title: Zadanie 1 – wodorotlenek potasu na dwa sposoby
prompt: 'Zapisz równania reakcji otrzymywania wodorotlenku potasu: a) z potasu i wody, b) z tlenku potasu $\text{K}_2\text{O}$ i wody.'
parts:
  - label: 'a)'
    task: '\text{K} + \text{H}_2\text{O} \longrightarrow\ ?'
    idea: 'Potas jest metalem aktywnym, jak sód: z wodą daje wodorotlenek $\text{KOH}$ i wodór $\text{H}_2$.'
    steps:
      - eq: '\text{K} + \text{H}_2\text{O} \longrightarrow \text{KOH} + \text{H}_2'
        op: 'Uzgadniamy wodór: bierzemy dwie cząsteczki wody'
        why: 'Po prawej są $3$ atomy H ($1$ w $\text{KOH}$ i $2$ w $\text{H}_2$). Dwie cząsteczki wody dają $4$ atomy H: wystarczy na $2\,\text{KOH}$ i jedną cząsteczkę $\text{H}_2$.'
      - eq: '\text{K} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{KOH} + \text{H}_2'
        op: 'Uzgadniamy potas: po prawej są $2$ atomy K'
      - eq: '2\,\text{K} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{KOH} + \text{H}_2\uparrow'
    final: '2\,\text{K} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{KOH} + \text{H}_2\uparrow'
  - label: 'b)'
    task: '\text{K}_2\text{O} + \text{H}_2\text{O} \longrightarrow\ ?'
    idea: 'Tlenek metalu aktywnego łączy się z wodą w wodorotlenek; w tlenku są $2$ atomy potasu, więc powstają $2$ cząsteczki $\text{KOH}$.'
    steps:
      - eq: '\text{K}_2\text{O} + \text{H}_2\text{O} \longrightarrow 2\,\text{KOH}'
        op: 'Sprawdzamy tlen: $1 + 1 = 2$ po lewej i $2$ po prawej'
    final: '\text{K}_2\text{O} + \text{H}_2\text{O} \longrightarrow 2\,\text{KOH}'
```

```reveal
title: Zadanie 2 – zaprojektuj otrzymywanie wodorotlenku żelaza(III)
prompt: 'Żelazo i tlenek żelaza(III) nie reagują z wodą. Masz do dyspozycji: roztwór chlorku żelaza(III) $\text{FeCl}_3$ (żółtobrązowy), zasadę sodową, probówki i pipetę. Zaplanuj doświadczenie: podaj hipotezę, przebieg, przewidywane obserwacje i równanie reakcji.'
hint: 'To ten sam przepis co dla wodorotlenku miedzi(II): sól metalu + zasada. Żelazo ma tu wartościowość III, więc potrzeba trzech grup OH.'
answer: '**Hipoteza:** po dodaniu zasady sodowej do roztworu chlorku żelaza(III) wytrąci się osad wodorotlenku żelaza(III). **Przebieg:** do probówki wlej ok. $2\ \text{cm}^3$ roztworu $\text{FeCl}_3$ i dodawaj kroplami zasadę sodową. **Obserwacje:** wypada czerwonobrunatny (rdzawy), galaretowaty osad. **Równanie:** $\text{FeCl}_3 + 3\,\text{NaOH} \longrightarrow \text{Fe(OH)}_3\downarrow + 3\,\text{NaCl}$.'
```

```reveal
title: Zadanie 3 – jaki kwas powstanie?
prompt: 'Dokończ równania reakcji tlenków niemetali z wodą i nazwij kwasy: a) $\text{SO}_3 + \text{H}_2\text{O}$, b) $\text{N}_2\text{O}_5 + \text{H}_2\text{O}$.'
parts:
  - label: 'a)'
    task: '\text{SO}_3 + \text{H}_2\text{O} \longrightarrow\ ?'
    idea: 'Atomy z obu cząsteczek łączą się w jedną cząsteczkę kwasu: $1$ S, $2$ H i $3 + 1 = 4$ atomy O.'
    steps:
      - eq: '\text{SO}_3 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{SO}_4'
    final: '\text{SO}_3 + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{SO}_4\ \text{(kwas siarkowy(VI))}'
  - label: 'b)'
    task: '\text{N}_2\text{O}_5 + \text{H}_2\text{O} \longrightarrow\ ?'
    idea: 'Atomów jest razem: $2$ N, $2$ H i $6$ O. Kwas azotowy(V) $\text{HNO}_3$ ma po jednym atomie N, więc powstają dwie jego cząsteczki.'
    steps:
      - eq: '\text{N}_2\text{O}_5 + \text{H}_2\text{O} \longrightarrow 2\,\text{HNO}_3'
        op: 'Sprawdzamy tlen: $5 + 1 = 6$ i $2 \cdot 3 = 6$'
    final: '\text{N}_2\text{O}_5 + \text{H}_2\text{O} \longrightarrow 2\,\text{HNO}_3\ \text{(kwas azotowy(V))}'
```

## Sprawdź się

```quiz
title: Otrzymywanie wodorotlenków i kwasów
questions:
  - question: 'Który zestaw substratów pozwala otrzymać wodorotlenek miedzi(II)?'
    options:
      - text: 'roztwór siarczanu(VI) miedzi(II) i zasada sodowa'
        correct: true
        feedback: 'Tak. Jony $\text{Cu}^{2+}$ i $\text{OH}^-$ łączą się w nierozpuszczalny $\text{Cu(OH)}_2$, który wypada jako osad.'
      - text: 'miedź i woda'
        feedback: 'Miedź nie reaguje z wodą – to metal mało aktywny.'
      - text: 'tlenek miedzi(II) i woda'
        feedback: 'Tlenek miedzi(II) nie reaguje z wodą. Wodorotlenki takich metali otrzymuje się z soli i zasady.'
  - question: 'Co powstaje w reakcji sodu z wodą?'
    options:
      - text: 'wodorotlenek sodu i wodór'
        correct: true
        feedback: 'Tak: $2\,\text{Na} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{NaOH} + \text{H}_2\uparrow$.'
      - text: 'tlenek sodu i wodór'
        feedback: 'Tlenek sodu powstaje, gdy sód spala się w tlenie. Z wodą sód daje wodorotlenek.'
      - text: 'wodorotlenek sodu i tlen'
        feedback: 'Gaz, który się wydziela, to wodór – pochodzi z cząsteczek wody.'
  - question: 'Po czym poznasz, że w doświadczeniu 2 powstała zasada?'
    options:
      - text: 'Fenoloftaleina zabarwiła się na malinowo.'
        correct: true
        feedback: 'Malinowa fenoloftaleina wskazuje odczyn zasadowy, czyli jony $\text{OH}^-$ w roztworze.'
      - text: 'Zlewka się ogrzała.'
        feedback: 'Ciepło mówi, że zaszła reakcja, ale nie mówi, jaki jest odczyn roztworu.'
      - text: 'Ciecz zrobiła się biała.'
        feedback: 'Biała zawiesina to nierozpuszczona część wodorotlenku wapnia. O odczynie mówi dopiero wskaźnik.'
  - question: 'Który kwas jest beztlenowy?'
    options:
      - text: '$\text{HCl}$'
        correct: true
        feedback: 'W cząsteczce chlorowodoru nie ma tlenu. Kwas beztlenowy otrzymuje się z wodoru i niemetalu, a potem rozpuszcza w wodzie.'
      - text: '$\text{H}_3\text{PO}_4$'
        feedback: 'W tym kwasie są atomy tlenu – to kwas tlenowy, otrzymywany z tlenku fosforu(V) i wody.'
      - text: '$\text{H}_2\text{CO}_3$'
        feedback: 'To kwas tlenowy – powstaje z tlenku węgla(IV) i wody.'
  - question: 'Które równanie jest zapisane poprawnie?'
    options:
      - text: '$\text{P}_4\text{O}_{10} + 6\,\text{H}_2\text{O} \longrightarrow 4\,\text{H}_3\text{PO}_4$'
        correct: true
        feedback: 'Bilans: P $4 = 4$, H $12 = 12$, O $10 + 6 = 16$ i $4 \cdot 4 = 16$.'
      - text: '$\text{P}_4\text{O}_{10} + 3\,\text{H}_2\text{O} \longrightarrow 4\,\text{H}_3\text{PO}_4$'
        feedback: 'Po prawej jest $12$ atomów H, a po lewej tylko $6$. Potrzeba $6$ cząsteczek wody.'
      - text: '$\text{CaO} + \text{H}_2\text{O} \longrightarrow \text{CaOH}_2$'
        feedback: 'Wzór wodorotlenku wapnia wymaga nawiasu: $\text{Ca(OH)}_2$ – dwie całe grupy OH.'
```

## Podsumowanie

- Wodorotlenek **rozpuszczalny** w wodzie otrzymasz z metalu aktywnego i wody ($2\,\text{Na} + 2\,\text{H}_2\text{O} \longrightarrow 2\,\text{NaOH} + \text{H}_2\uparrow$) albo z tlenku takiego metalu i wody ($\text{CaO} + \text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2$).
- Wodorotlenek **trudno rozpuszczalny** otrzymasz z roztworu soli tego metalu i zasady – wypada jako osad ($\text{CuSO}_4 + 2\,\text{NaOH} \longrightarrow \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$).
- **Kwas beztlenowy** powstaje w dwóch etapach: wodór + niemetal daje gaz ($\text{H}_2 + \text{Cl}_2 \longrightarrow 2\,\text{HCl}$), a gaz rozpuszcza się w wodzie.
- **Kwas tlenowy** powstaje z tlenku niemetalu i wody ($\text{P}_4\text{O}_{10} + 6\,\text{H}_2\text{O} \longrightarrow 4\,\text{H}_3\text{PO}_4$).
- Wynik sprawdzasz wskaźnikiem: fenoloftaleina malinowieje w zasadzie, oranż metylowy czerwienieje w kwasie. Doświadczenia z sodem, chlorowodorem i fosforem wykonuje tylko nauczyciel.
