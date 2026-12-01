---
title: "Estry: kwas spotyka alkohol"
requirements: ["IX.6"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz równania reakcji kwasu metanowego i etanowego z metanolem i etanolem,'
  - 'utworzysz nazwy systematyczne i zwyczajowe estrów z nazw kwasu i alkoholu,'
  - 'zaplanujesz i przeprowadzisz doświadczenie, w którym otrzymasz octan etylu,'
  - 'powiążesz właściwości estrów z ich zastosowaniami.'
keywords: [estry, estryfikacja, grupa estrowa, octan etylu, mrówczan etylu, octan metylu, mrówczan metylu, metanian, etanian, aromaty, rozpuszczalniki, reakcja odwracalna]
---

## Gruszka bez gruszki

Cukierki o smaku gruszki często w ogóle nie zawierają gruszek. Ich zapach pochodzi z małej ilości związku otrzymanego w fabryce – takiego samego, jaki jest w dojrzałym owocu. Podobnie powstają aromaty bananowe, ananasowe i rumowe.

Te pachnące związki to **estry**. Otrzymuje się je z dwóch substancji, które już znasz: z kwasu karboksylowego i alkoholu. Kwas octowy pachnie ostro, etanol – jak spirytus. Ester, który z nich powstaje, pachnie owocowo.

## Reakcja kwasu z alkoholem

```scene
model: chemia/estryfikacja-kwas-i-alkohol
title: Kwas i alkohol łączą się w ester
caption: 'Wzory strukturalne w uproszczeniu: kąty między wiązaniami pominięte, reszty węglowodorowe zapisane jako grupy. Wybierz kwas i przechodź etapy.'
height: 470
params: { alkohol: etanol, izotop: false }
controls:
  - id: kwas
    label: Kwas
    type: choice
    options: [{ value: octowy, label: octowy (etanowy) }, { value: mrowkowy, label: mrówkowy (metanowy) }]
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: substraty }, { value: 1, label: co odchodzi }, { value: 2, label: ester i woda }]
steps:
  - title: Kwas octowy i etanol
    text: 'Obie cząsteczki mają grupę $-\text{OH}$: kwas – w grupie karboksylowej, alkohol – przy łańcuchu.'
    state: { kwas: octowy, etap: 0, nazwa: true }
  - title: Co odchodzi jako woda
    text: 'Od **kwasu** odłącza się cała grupa $-\text{OH}$, od **alkoholu** – tylko atom wodoru z jego grupy $-\text{OH}$. Razem tworzą cząsteczkę wody $\text{H}_2\text{O}$.'
    state: { kwas: octowy, etap: 1, nazwa: true }
    focus: grupa-oh
  - title: Reszty się łączą
    text: 'Atom tlenu alkoholu łączy się z atomem węgla grupy karboksylowej. Powstaje **grupa estrowa** $-\text{COO}-$, a obok – cząsteczka wody.'
    state: { kwas: octowy, etap: 2, nazwa: true }
    focus: grupa-estrowa
  - title: Nazwa estru
    text: 'Pierwszy wyraz pochodzi od kwasu (octowy → **octan**), drugi od alkoholu (etanol → **etylu**): octan etylu. Nad strzałką: stężony kwas siarkowy(VI) i ogrzewanie.'
    state: { kwas: octowy, etap: 2, nazwa: true }
    focus: rownanie
  - title: 'Twoja kolej: kwas mrówkowy'
    text: 'Te same etapy z kwasem mrówkowym i etanolem. Jak będzie się nazywał ester? Odpowiedz, zanim przejdziesz dalej.'
    state: { kwas: mrowkowy, etap: 1, nazwa: false }
  - title: Sprawdź
    text: 'Mrówczan etylu (metanian etylu). Pachnie jak rum – dodaje się go do aromatów rumowych.'
    state: { kwas: mrowkowy, etap: 2, nazwa: true }
    focus: rownanie
parts:
  - id: reszta-kwasowa
    name: Część z kwasu
    text: 'Fragment kwasu bez grupy $-\text{OH}$. Zostaje w estrze w całości, razem z atomem węgla grupy karboksylowej.'
  - id: grupa-oh
    name: Grupa –OH kwasu
    text: 'Odłącza się od kwasu i wchodzi do cząsteczki wody.'
  - id: wodor-alkoholu
    name: Wodór z grupy –OH alkoholu
    text: 'Jedyny atom, który odłącza się od alkoholu. Łączy się z grupą $-\text{OH}$ kwasu w wodę.'
  - id: reszta-alkoholu
    name: Część z alkoholu
    text: 'Fragment $-\text{O}-$ z łańcuchem alkoholu. Tlen alkoholu zostaje w estrze.'
  - id: grupa-estrowa
    name: Grupa estrowa
    text: '$-\text{COO}-$: atom węgla połączony podwójnie z jednym atomem tlenu i pojedynczo z drugim, za którym jest łańcuch z alkoholu.'
  - id: woda
    name: Woda
    text: 'Drugi produkt reakcji.'
  - id: rownanie
    name: Równanie i nazwa
    text: 'Strzałki w obie strony, warunki reakcji, nazwa estru i bilans atomów.'
```

```callout
kind: definicja
title: Estryfikacja i estry
text: '**Estryfikacja** to reakcja kwasu karboksylowego z alkoholem, w której powstają **ester** i **woda**. Od kwasu odłącza się grupa $-\text{OH}$, od alkoholu – atom wodoru. Estry mają w cząsteczce **grupę estrową** $-\text{COO}-$.'
```

Reakcję estryfikacji prowadzi się w obecności stężonego kwasu siarkowego(VI), który ją przyspiesza (jest katalizatorem), i przy ogrzewaniu:

$$
\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}
$$

$$
\text{HCOOH} + \text{C}_2\text{H}_5\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4,\ T} \text{HCOOC}_2\text{H}_5 + \text{H}_2\text{O}
$$

Strzałki w obie strony oznaczają, że reakcja jest **odwracalna**: ester z wodą może z powrotem dać kwas i alkohol. Dlatego w naczyniu zawsze zostaje trochę substratów. Stężony kwas siarkowy(VI) wiąże powstającą wodę – i to przesuwa reakcję w stronę estru.

## Jak nazywać estry

```steps
title: Nazwa estru w dwóch krokach
steps:
  - title: Pierwszy wyraz – od kwasu
    text: 'Nazwa systematyczna: kwas metanowy → **metanian**, kwas etanowy → **etanian**. Nazwa zwyczajowa: kwas mrówkowy → **mrówczan**, kwas octowy → **octan**.'
  - title: Drugi wyraz – od alkoholu
    text: 'Metanol → **metylu**, etanol → **etylu**.'
  - title: Przykład
    text: 'Kwas etanowy (octowy) + etanol: **etanian etylu**, zwyczajowo **octan etylu**.'
  - title: Wzór czytamy tak samo
    text: 'We wzorze najpierw zapisujemy część z kwasu, potem z alkoholu: $\text{CH}_3\text{COO}$ (z kwasu octowego) + $\text{C}_2\text{H}_5$ (z etanolu) = $\text{CH}_3\text{COOC}_2\text{H}_5$.'
done: 'Teraz otrzymamy ester w pracowni.'
```

| Kwas | Alkohol | Ester – nazwa systematyczna | Ester – nazwa zwyczajowa | Wzór estru |
|---|---|---|---|---|
| etanowy (octowy) | etanol | etanian etylu | octan etylu | $\text{CH}_3\text{COOC}_2\text{H}_5$ |
| metanowy (mrówkowy) | etanol | metanian etylu | mrówczan etylu | $\text{HCOOC}_2\text{H}_5$ |

Estry metanolu nazywamy i zapisujemy tak samo – sprawdzisz to w zadaniach.

## Doświadczenie: otrzymujemy octan etylu

**Problem badawczy:** Jak otrzymać ester o nazwie octan etylu?

**Hipoteza:** Octan etylu powstanie w reakcji kwasu octowego z etanolem w obecności stężonego kwasu siarkowego(VI). Będzie miał inny zapach niż substraty i słabo rozpuści się w wodzie.

**Odczynniki i sprzęt:** etanol, stężony kwas octowy, stężony kwas siarkowy(VI) (dodaje nauczyciel), probówka, łaźnia wodna (zlewka z gorącą wodą), zlewka z zimną wodą albo z roztworem soli kuchennej, okulary ochronne i rękawice.

```steps
title: Przebieg doświadczenia
steps:
  - icon: 🥽
    title: Bezpieczeństwo
    text: 'Okulary ochronne i rękawice. Stężone kwasy są żrące – stężony kwas siarkowy(VI) dodaje nauczyciel. Etanol i octan etylu są łatwopalne: ogrzewamy w łaźni wodnej, bez otwartego ognia przy probówce.'
  - icon: 1️⃣
    title: Substraty
    text: 'Do probówki wlej ok. $2\ \text{cm}^3$ etanolu i ok. $2\ \text{cm}^3$ stężonego kwasu octowego. Nauczyciel dodaje kilka kropli stężonego kwasu siarkowego(VI).'
  - icon: 2️⃣
    title: Ogrzewanie
    text: 'Wstaw probówkę do zlewki z gorącą wodą (ok. $70$–$80\ ^\circ\text{C}$) na kilka minut. Zawartość nie powinna wrzeć.'
  - icon: 3️⃣
    title: Wylewamy do zimnej wody
    text: 'Ostudzoną zawartość probówki wlej do zlewki z zimną wodą albo z roztworem soli kuchennej.'
  - icon: 👃
    title: Obserwacja
    text: 'Obejrzyj powierzchnię cieczy i ostrożnie powąchaj, nawiewając ręką. Porównaj z zapachem octu i etanolu.'
done: 'Zapisz obserwacje i wniosek.'
```

**Obserwacje:** Na powierzchni wody zbierają się oleiste krople albo cienka warstwa cieczy. Czuć przyjemny, owocowy zapach – inny niż zapach octu i etanolu.

**Wniosek:** Kwas octowy przereagował z etanolem. Powstał octan etylu – ester słabo rozpuszczalny w wodzie, lżejszy od niej, o owocowym zapachu.

```callout
kind: wskazowka
title: Gdy wynik wyjdzie inaczej
text: 'Czuć głównie ocet? Reakcja jest odwracalna i nie zachodzi do końca – zostaje dużo substratów. Ogrzewaj dłużej, ale nie do wrzenia. Nie widać warstwy estru? Wlej zawartość probówki do roztworu soli kuchennej zamiast do wody – ester rozpuszcza się w nim jeszcze słabiej i łatwiej wypływa na powierzchnię.'
```

## Właściwości i zastosowania estrów

Estry o małych cząsteczkach, takie jak octan etylu, to lotne ciecze o przyjemnym zapachu. Słabo rozpuszczają się w wodzie, są od niej lżejsze i łatwo się zapalają. Za to dobrze rozpuszczają tłuszcze, lakiery i farby.

| Właściwość | Zastosowanie | Przykład |
|---|---|---|
| przyjemny, owocowy zapach | aromaty do żywności, perfumy, kosmetyki | mrówczan etylu – zapach rumu; maślan etylu – zapach ananasa; octan pentylu – zapach gruszek i bananów |
| dobrze rozpuszczają lakiery, farby i kleje | rozpuszczalniki: zmywacze do paznokci, rozcieńczalniki, kleje | octan etylu, octan metylu |
| lotne – szybko parują | rozpuszczalnik szybko znika z lakieru i kleju, zostaje sucha powłoka | octan etylu |

Estry występują też w przyrodzie. To one nadają zapach owocom i kwiatom. Estrami są także woski, np. wosk pszczeli. Tłuszcze, o których dowiesz się więcej później, to estry glicerolu.

## Poćwicz

```reveal
title: Zadanie 1 – kwas mrówkowy i metanol
prompt: 'Zapisz równanie reakcji kwasu metanowego (mrówkowego) z metanolem. Podaj nazwę systematyczną i zwyczajową estru.'
idea: 'Od kwasu odchodzi grupa $-\text{OH}$, od metanolu – wodór. Część z kwasu: $\text{HCOO}$, część z alkoholu: $\text{CH}_3$.'
steps:
  - eq: '\text{HCOOH} + \text{CH}_3\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4,\ T} \text{HCOOCH}_3 + \text{H}_2\text{O}'
    op: 'Nazwa: od kwasu – metanian (mrówczan), od alkoholu – metylu'
final: '\text{HCOOCH}_3\ \text{– metanian metylu (mrówczan metylu)}'
```

```reveal
title: Zadanie 2 – od nazwy do substratów
prompt: 'Z jakiego kwasu i jakiego alkoholu otrzymasz octan metylu? Zapisz równanie reakcji i wzór estru.'
hint: 'Octan – od kwasu octowego. Metylu – od metanolu.'
answer: 'Z kwasu octowego (etanowego) i metanolu: $\text{CH}_3\text{COOH} + \text{CH}_3\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{COOCH}_3 + \text{H}_2\text{O}$. Octan metylu to inaczej etanian metylu, wzór $\text{CH}_3\text{COOCH}_3$.'
```

```reveal
title: Zadanie 3 – policz atomy węgla
prompt: 'Ile atomów węgla ma cząsteczka octanu etylu? Zapisz jego wzór sumaryczny.'
idea: 'Atomy węgla z kwasu octowego ($2$) i z etanolu ($2$) przechodzą do estru – woda nie zabiera żadnego atomu węgla.'
steps:
  - eq: '\text{CH}_3\text{COOC}_2\text{H}_5'
    op: 'Liczymy: C $1 + 1 + 2 = 4$, H $3 + 5 = 8$, O $2$'
  - eq: '\text{C}_4\text{H}_8\text{O}_2'
final: '\text{CH}_3\text{COOC}_2\text{H}_5 = \text{C}_4\text{H}_8\text{O}_2'
```

## Sprawdź się

```quiz
title: Estry
questions:
  - question: 'Co powstaje w reakcji kwasu karboksylowego z alkoholem?'
    options:
      - text: 'ester i woda'
        correct: true
        feedback: 'Grupa $-\text{OH}$ kwasu i atom H alkoholu tworzą wodę, a reszta cząsteczek łączy się w ester.'
      - text: 'sól i wodór'
        feedback: 'Sól i wodór powstają w reakcji kwasu z metalem aktywnym.'
      - text: 'sól i woda'
        feedback: 'Sól i woda powstają w reakcji kwasu z wodorotlenkiem (zobojętnianie).'
  - question: 'Co odłącza się od cząsteczki kwasu w reakcji estryfikacji?'
    options:
      - text: 'grupa $-\text{OH}$'
        correct: true
        feedback: 'Od kwasu odchodzi grupa $-\text{OH}$, a od alkoholu – atom wodoru.'
      - text: 'atom wodoru z grupy $-\text{COOH}$'
        feedback: 'Atom wodoru odłącza się od alkoholu. Od kwasu odchodzi cała grupa $-\text{OH}$.'
      - text: 'grupa $\text{CH}_3$'
        feedback: 'Łańcuch węglowy kwasu zostaje w estrze bez zmian.'
  - question: 'Jak nazywa się ester $\text{CH}_3\text{COOCH}_3$?'
    options:
      - text: 'octan metylu (etanian metylu)'
        correct: true
        feedback: 'Część $\text{CH}_3\text{COO}$ pochodzi z kwasu octowego, $\text{CH}_3$ – z metanolu.'
      - text: 'mrówczan etylu'
        feedback: 'Mrówczan etylu to $\text{HCOOC}_2\text{H}_5$ – z kwasu mrówkowego i etanolu.'
      - text: 'metan etylu'
        feedback: 'Nazwa estru składa się z nazwy od kwasu (octan, mrówczan) i od alkoholu (metylu, etylu).'
  - question: 'Po co w doświadczeniu dodaje się stężony kwas siarkowy(VI)?'
    options:
      - text: 'przyspiesza reakcję (jest katalizatorem) i wiąże powstającą wodę'
        correct: true
        feedback: 'Dzięki temu w probówce powstaje więcej estru.'
      - text: 'jest jednym z substratów i wchodzi do estru'
        feedback: 'Kwas siarkowy(VI) nie wchodzi do cząsteczki estru – estry z lekcji powstają z kwasu karboksylowego i alkoholu.'
      - text: 'nadaje estrowi zapach'
        feedback: 'Zapach ma sam ester. Kwas siarkowy(VI) jest katalizatorem.'
  - question: 'Dlaczego octan etylu dodaje się do zmywaczy do paznokci?'
    options:
      - text: 'Dobrze rozpuszcza lakiery i szybko paruje.'
        correct: true
        feedback: 'Rozpuszcza lakier, a potem znika z paznokcia.'
      - text: 'Ma odczyn zasadowy i rozkłada lakier.'
        feedback: 'Estry nie są zasadami. Lakier się w nich rozpuszcza.'
      - text: 'Jest nierozpuszczalny w niczym.'
        feedback: 'Octan etylu sam jest dobrym rozpuszczalnikiem lakierów, farb i klejów.'
```

## Podsumowanie

- **Estryfikacja** to reakcja kwasu karboksylowego z alkoholem: powstają **ester** i **woda**. Od kwasu odchodzi grupa $-\text{OH}$, od alkoholu – atom wodoru. Reakcja jest odwracalna i zachodzi w obecności stężonego kwasu siarkowego(VI), przy ogrzewaniu.
- Przykład: $\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}$.
- Nazwa estru: pierwszy wyraz od kwasu (metanian/mrówczan, etanian/octan), drugi od alkoholu (metylu, etylu), np. octan etylu, mrówczan metylu.
- Estry mają grupę estrową $-\text{COO}-$. Te o małych cząsteczkach to lotne ciecze o przyjemnym zapachu, słabo rozpuszczalne w wodzie, lżejsze od niej i palne.
- Estry stosuje się jako aromaty spożywcze i zapachy w perfumach oraz jako rozpuszczalniki lakierów, farb i klejów.
