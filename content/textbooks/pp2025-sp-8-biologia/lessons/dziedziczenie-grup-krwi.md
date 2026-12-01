---
title: Dziedziczenie grup krwi
requirements: ["V.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, że grupy krwi układu AB0 warunkuje jeden gen z trzema allelami: Iᴬ, Iᴮ oraz i,'
  - 'wyjaśnisz, na czym polega kodominacja, na przykładzie grupy AB,'
  - 'zapiszesz genotypy osób o różnych grupach krwi i rozwiążesz krzyżówki grup krwi,'
  - 'wyjaśnisz dziedziczenie czynnika Rh.'
keywords: [grupy krwi, układ AB0, czynnik Rh, antygen, allele wielokrotne, kodominacja, allel dominujący, allel recesywny, genotyp, fenotyp, szachownica Punnetta, konflikt serologiczny]
---

## Zagadka z rodzinnego albumu

Pani Ewa ma grupę krwi **A**, a pan Marek – grupę **B**. Ich córka Ola ma grupę **AB**, a syn Kuba – grupę **0**. Kuba się dziwi: „Skąd u mnie zero, skoro ani mama, ani tata go nie mają?”.

Ta zagadka ma rozwiązanie, ale potrzebne są do niego dwie nowe rzeczy: gen, który ma więcej niż dwa allele, i allele, które działają jednocześnie.

## Grupa krwi to znaczniki na krwince

Najpierw przypomnij sobie, czym w ogóle jest grupa krwi. Decydują o niej **antygeny** – znaczniki na błonie krwinek czerwonych.

```scene
model: biologia/grupy-krwi
title: Antygeny grup krwi na krwince czerwonej
caption: 'Schemat bez zachowania skali. Antygen A – żółte trójkąty, antygen B – błękitne kwadraty, antygen D (czynnik Rh) – fioletowe kropki.'
height: 440
start: steps
params: { widok: ab0, dawca: 'A+', biorca: 'A+', przetocz: false, wynik: true }
steps:
  - title: Grupa A
    text: 'Krwinka osoby z grupą **A** ma na błonie antygen **A**. Fioletowe kropki to antygen **D** – ta osoba ma też czynnik **Rh+**.'
    state: { widok: ab0, dawca: 'A+', przetocz: false }
    focus: krwinka-dawcy
  - title: Grupa B i AB
    text: 'Krwinki osoby z grupą **B** mają antygen **B**. Krwinki osoby z grupą **AB** mają **oba** antygeny naraz.'
    state: { widok: ab0, dawca: 'AB+', przetocz: false }
    focus: krwinka-dawcy
  - title: 'Grupa 0'
    text: 'Krwinki osoby z grupą **0** nie mają ani antygenu A, ani B. Ta krwinka nie ma też antygenu D – to grupa **0 Rh−**.'
    state: { widok: ab0, dawca: '0-', przetocz: false }
    focus: krwinka-dawcy
parts:
  - id: krwinka-dawcy
    name: Krwinka czerwona
    text: 'Na jej błonie są antygeny grupy krwi: A, B, oba (AB) albo żaden (0). Fioletowe kropki to antygen D – kto go ma, ma czynnik Rh+.'
controls:
  - id: dawca
    label: Grupa krwi
    type: choice
    options: [{ value: '0-', label: '0 Rh−' }, { value: '0+', label: '0 Rh+' }, { value: 'A-', label: 'A Rh−' }, { value: 'A+', label: 'A Rh+' }, { value: 'B-', label: 'B Rh−' }, { value: 'B+', label: 'B Rh+' }, { value: 'AB-', label: 'AB Rh−' }, { value: 'AB+', label: 'AB Rh+' }]
```

Antygeny A i B to krótkie łańcuchy cukrów na błonie krwinki. Doczepia je do błony **enzym** – białko, które powstaje według przepisu w genie. O grupie krwi decyduje więc gen, a dokładniej to, jakie jego allele ma dana osoba.

## Jeden gen, trzy allele

U grochu Mendla gen barwy nasion miał dwa allele: $A$ i $a$. Gen grup krwi układu AB0 występuje u ludzi w **trzech** wersjach:

- allel $I^A$ – przepis na enzym, który tworzy antygen A,
- allel $I^B$ – przepis na enzym, który tworzy antygen B,
- allel $i$ – przepis na enzym, który nie działa; nie powstaje ani antygen A, ani B.

Każdy człowiek ma tylko **dwa** z tych alleli – jeden od mamy i jeden od taty. W całej populacji występują jednak trzy allele. Gen, który ma w populacji więcej niż dwa allele, ma **allele wielokrotne**.

```callout
kind: definicja
title: Allele wielokrotne
text: '**Allele wielokrotne** to więcej niż dwa allele tego samego genu występujące w populacji. Przykład: gen grup krwi układu AB0 ma trzy allele – $I^A$, $I^B$ i $i$. Każda osoba ma dwa z nich.'
```

## Kodominacja – oba allele widać naraz

Allel $i$ jest **recesywny**. Gdy obok niego jest $I^A$, krwinka ma antygen A, a osoba – grupę A. Gdy obok jest $I^B$ – grupę B. To znana Ci już dominacja.

Co jednak, gdy spotkają się $I^A$ i $I^B$? Żaden z nich nie ukrywa drugiego. Działają oba enzymy, więc krwinka ma i antygen A, i antygen B. Osoba ma grupę **AB**. Takie współdziałanie alleli nazywamy **kodominacją**.

```callout
kind: definicja
title: Kodominacja
text: '**Kodominacja** to sytuacja, w której u heterozygoty ujawniają się oba allele jednocześnie. Allele $I^A$ i $I^B$ są względem siebie kodominujące – osoba o genotypie $I^AI^B$ ma grupę AB. Oba te allele dominują nad allelem $i$.'
```

Z trzech alleli można ułożyć sześć genotypów. Dają one cztery grupy krwi:

| grupa krwi (fenotyp) | możliwe genotypy | antygeny na krwinkach |
|---|---|---|
| A | $I^AI^A$ albo $I^Ai$ | A |
| B | $I^BI^B$ albo $I^Bi$ | B |
| AB | $I^AI^B$ | A i B |
| 0 | $ii$ | brak |

Zauważ: osoba z grupą A albo B może być homozygotą albo heterozygotą. Po samej grupie krwi tego nie poznasz. Osoba z grupą 0 jest zawsze homozygotą $ii$.

## Krzyżówki grup krwi

Teraz rozwiąż zagadkę z początku lekcji. Pani Ewa (grupa A) i pan Marek (grupa B) mają syna z grupą 0, czyli $ii$. Każde z rodziców musiało mu przekazać allel $i$. Mama ma więc genotyp $I^Ai$, a tata – $I^Bi$.

```scene
model: biologia/krzyzowka-mendla
title: Szachownica Punnetta dla grup krwi
caption: 'Allel $I^A$ jest żółty, $I^B$ – błękitny, $i$ – szary (jak antygeny na krwince). W polu – grupa krwi dziecka. Wynik to prawdopodobieństwo dla każdego dziecka, a nie gwarancja dla rodzeństwa.'
height: 480
start: steps
params: { tryb: ab0, ojciec: BO, matka: AO, pokaz: 0 }
steps:
  - title: Rodzice
    text: 'Mama ma genotyp $I^Ai$ (grupa A), tata – $I^Bi$ (grupa B). Oboje są heterozygotami.'
    state: { tryb: ab0, ojciec: BO, matka: AO, pokaz: 0 }
    focus: rodzice
  - title: Gamety
    text: 'Do każdej gamety trafia jeden allel. Mama tworzy komórki jajowe z $I^A$ albo z $i$, tata – plemniki z $I^B$ albo z $i$.'
    state: { tryb: ab0, ojciec: BO, matka: AO, pokaz: 1 }
    focus: gamety
  - title: Cztery możliwości
    text: 'Każde pole to jedno połączenie gamet. Policz: $I^AI^B$, $I^Ai$, $I^Bi$, $ii$ – cztery różne genotypy.'
    state: { tryb: ab0, ojciec: BO, matka: AO, pokaz: 2 }
    focus: szachownica
  - title: Cztery grupy krwi
    text: 'Każde dziecko tej pary może mieć **dowolną** z czterech grup – każdą z prawdopodobieństwem 25%. Tak Ola dostała grupę AB, a Kuba – grupę 0.'
    state: { tryb: ab0, ojciec: BO, matka: AO, pokaz: 3 }
    focus: licznik
  - title: AB i 0
    text: 'Inna para: mama z grupą 0 ($ii$) i tata z grupą AB ($I^AI^B$). Ich dzieci mogą mieć tylko grupę A albo B – nigdy AB ani 0.'
    state: { tryb: ab0, ojciec: AB, matka: OO, pokaz: 3 }
  - title: Twoja kolej
    text: 'Zmień genotypy rodziców pod sceną. Znajdź parę rodziców, których każde dziecko na pewno będzie miało grupę A. Czy jest tylko jedna taka para?'
    state: { tryb: ab0, ojciec: AO, matka: BO, pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Każde z rodziców ma dwa allele genu grup krwi. W podpisie – grupa krwi rodzica.'
  - id: gamety
    name: Gamety
    text: 'Plemniki i komórki jajowe. Do każdej trafia jeden allel z pary rodzica.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Cztery jednakowo prawdopodobne połączenia gamet – każde to 25%.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Stosunek genotypów i prawdopodobieństwo każdej grupy krwi u dziecka.'
controls:
  - id: ojciec
    label: Tata
    type: choice
    value: BO
    options: [{ value: AA, label: 'IᴬIᴬ (A)' }, { value: AO, label: 'Iᴬi (A)' }, { value: BB, label: 'IᴮIᴮ (B)' }, { value: BO, label: 'Iᴮi (B)' }, { value: AB, label: 'IᴬIᴮ (AB)' }, { value: OO, label: 'ii (0)' }]
  - id: matka
    label: Mama
    type: choice
    value: AO
    options: [{ value: AA, label: 'IᴬIᴬ (A)' }, { value: AO, label: 'Iᴬi (A)' }, { value: BB, label: 'IᴮIᴮ (B)' }, { value: BO, label: 'Iᴮi (B)' }, { value: AB, label: 'IᴬIᴮ (AB)' }, { value: OO, label: 'ii (0)' }]
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

```callout
kind: ciekawostka
title: Grupa krwi a ojcostwo
text: 'Grupy krwi mogą wykluczyć, że ktoś jest rodzicem dziecka – np. osoba z grupą AB nie może być rodzicem dziecka z grupą 0. Nie mogą jednak tego potwierdzić, bo tę samą grupę ma bardzo wiele osób. Dziś pokrewieństwo ustala się badaniem DNA.'
```

## Dziedziczenie czynnika Rh

Czynnik Rh dziedziczy się niezależnie od grupy AB0 – warunkuje go inny gen. W uproszczeniu ma on dwa allele:

- allel $D$ – przepis na białko błony krwinki zwane antygenem D, czyli czynnik **Rh+**; jest **dominujący**,
- allel $d$ – antygen D nie powstaje, czyli **Rh−**; jest **recesywny**.

Osoba Rh+ ma genotyp $DD$ albo $Dd$. Osoba Rh− ma zawsze genotyp $dd$. To zwykłe dziedziczenie z dominacją – takie jak u grochu Mendla.

```scene
model: biologia/krzyzowka-mendla
title: Krzyżówka czynnika Rh
caption: 'Allel $D$ (Rh+) jest fioletowy jak antygen D na krwince, allel $d$ (Rh−) – szary.'
height: 480
start: steps
params: { tryb: rh, ojciec: Dd, matka: Dd, pokaz: 0 }
steps:
  - title: Dwoje rodziców Rh+
    text: 'Oboje rodzice mają czynnik Rh+, ale są heterozygotami $Dd$. Każde z nich niesie ukryty allel $d$.'
    state: { tryb: rh, ojciec: Dd, matka: Dd, pokaz: 1 }
    focus: gamety
  - title: Dziecko Rh−
    text: 'W jednym polu na cztery spotykają się dwa allele $d$. Dziecko tej pary ma 25% szans na czynnik Rh−, choć oboje rodzice są Rh+.'
    state: { tryb: rh, ojciec: Dd, matka: Dd, pokaz: 3 }
    focus: licznik
  - title: Twoja kolej
    text: 'Mama ma Rh− ($dd$), a tata – Rh+ ($Dd$). Przewidź, jaka jest szansa, że ich dziecko będzie miało Rh−. Potem przesuń suwak **Etap** i sprawdź.'
    state: { tryb: rh, ojciec: Dd, matka: dd, pokaz: 0 }
parts:
  - id: gamety
    name: Gamety
    text: 'Heterozygota $Dd$ tworzy po połowie gamety z allelem $D$ i z allelem $d$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Prawdopodobieństwo czynnika Rh+ i Rh− u każdego dziecka.'
controls:
  - id: ojciec
    label: Tata
    type: choice
    value: Dd
    options: [{ value: DD, label: 'DD (Rh+)' }, { value: Dd, label: 'Dd (Rh+)' }, { value: dd, label: 'dd (Rh−)' }]
  - id: matka
    label: Mama
    type: choice
    value: Dd
    options: [{ value: DD, label: 'DD (Rh+)' }, { value: Dd, label: 'Dd (Rh+)' }, { value: dd, label: 'dd (Rh−)' }]
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

```callout
kind: uwaga
title: Mama Rh−, dziecko Rh+
text: 'Gdy mama ma Rh−, a dziecko odziedziczyło po tacie Rh+, przy porodzie krwinki dziecka mogą trafić do krwi mamy. Jej organizm zaczyna wtedy wytwarzać przeciwciała przeciw antygenowi D. W kolejnej ciąży z dzieckiem Rh+ te przeciwciała mogłyby niszczyć jego krwinki – to **konflikt serologiczny**. Dlatego każdej kobiecie w ciąży bada się grupę krwi. W razie potrzeby lekarz podaje jej gotowe przeciwciała (immunoglobulinę anty-D), które nie dopuszczają do uczulenia.'
```

## Poćwicz

```reveal
title: Zadanie 1 – mama 0, tata AB
prompt: 'Mama ma grupę krwi 0, a tata – AB. Jakie grupy krwi mogą mieć ich dzieci i z jakim prawdopodobieństwem?'
hint: 'Zacznij od genotypów. Grupa 0 i grupa AB mają tylko po jednym możliwym genotypie.'
idea: 'Zapisz genotypy rodziców, wypisz gamety i połącz każdą gametę mamy z każdą gametą taty.'
steps:
  - eq: '\text{mama } ii \ \times\ \text{tata } I^AI^B'
    op: 'Wypisujemy gamety'
    why: 'Do każdej gamety trafia jeden allel z pary. Mama ma dwa jednakowe allele, więc tworzy tylko jeden rodzaj gamet.'
  - eq: '\text{mama: } i \qquad \text{tata: } I^A \text{ albo } I^B'
    op: 'Łączymy gamety'
  - eq: 'I^Ai \ (\text{grupa A}) \qquad I^Bi \ (\text{grupa B})'
final: '\text{A: } 50\%,\quad \text{B: } 50\%'
result: 'Dzieci mogą mieć grupę **A** albo **B**, każdą z prawdopodobieństwem 50%. Ani grupa AB, ani grupa 0 nie jest możliwa.'
```

```reveal
title: Zadanie 2 – kim może być tata?
prompt: 'Dziecko ma grupę krwi 0, a jego mama – grupę A. a) Jaki genotyp ma mama? b) Jakie grupy krwi może mieć tata dziecka?'
parts:
  - label: 'a) Genotyp mamy'
    idea: 'Dziecko z grupą 0 ma genotyp $ii$, więc od mamy dostało allel $i$.'
    steps:
      - eq: '\text{dziecko: } ii'
        op: 'Jeden allel $i$ pochodzi od mamy'
      - eq: '\text{mama: } I^A \text{ i } i'
    final: '\text{mama: } I^Ai'
  - label: 'b) Grupa krwi taty'
    idea: 'Drugi allel $i$ dziecko dostało od taty. Tata musi więc mieć allel $i$. Jaki może być jego drugi allel?'
    steps:
      - eq: '\text{tata: } ?\,i'
        op: 'Drugim allelem może być $I^A$, $I^B$ albo $i$'
      - eq: 'I^Ai \ (\text{A}) \qquad I^Bi \ (\text{B}) \qquad ii \ (0)'
    final: '\text{tata: grupa A, B albo 0}'
result: 'Mama ma genotyp $I^Ai$. Tata może mieć grupę A, B albo 0, ale nie **AB** – osoba $I^AI^B$ nie ma allelu $i$.'
```

```reveal
title: Zadanie 3 – rodzice Rh+, dziecko Rh−
prompt: 'Oboje rodzice mają czynnik Rh+, a ich dziecko – Rh−. Zapisz genotypy całej trójki.'
hint: 'Rh− jest cechą recesywną. Jaki genotyp ma osoba Rh−?'
answer: 'Dziecko Rh− ma genotyp $dd$ – po jednym allelu $d$ od każdego z rodziców. Rodzice mają czynnik Rh+, więc każde ma też allel $D$. Oboje są heterozygotami $Dd$.'
```

## Sprawdź się

```quiz
title: Dziedziczenie grup krwi
questions:
  - question: 'Jaki genotyp może mieć osoba z grupą krwi B?'
    options:
      - { text: '$I^BI^B$ albo $I^Bi$', correct: true }
      - { text: 'tylko $I^BI^B$', feedback: 'Allel $i$ jest recesywny, więc heterozygota $I^Bi$ też ma grupę B.' }
      - { text: '$I^AI^B$', feedback: 'To genotyp grupy AB – krwinki mają oba antygeny.' }
  - question: Na czym polega kodominacja alleli $I^A$ i $I^B$?
    options:
      - { text: 'U osoby $I^AI^B$ ujawniają się oba allele – krwinki mają antygen A i antygen B.', correct: true }
      - { text: 'Allel $I^A$ ukrywa allel $I^B$.', feedback: 'Żaden z nich nie ukrywa drugiego – dlatego powstaje grupa AB.' }
      - { text: 'Oba allele razem nie dają żadnego antygenu.', feedback: 'Brak antygenów to grupa 0, genotyp $ii$.' }
  - question: Dlaczego mówimy, że gen grup krwi AB0 ma allele wielokrotne?
    options:
      - { text: 'Bo w populacji występują trzy jego allele, choć każdy człowiek ma tylko dwa.', correct: true }
      - { text: 'Bo każdy człowiek ma trzy allele tego genu.', feedback: 'Każdy człowiek ma dwa allele – jeden od mamy, jeden od taty.' }
      - { text: 'Bo grupa krwi zmienia się kilka razy w życiu.', feedback: 'Grupa krwi jest stała przez całe życie.' }
  - question: 'Rodzice mają grupy A ($I^AI^A$) i B ($I^BI^B$). Jaką grupę krwi będą miały ich dzieci?'
    options:
      - { text: 'wszystkie AB', correct: true }
      - { text: 'połowa A, połowa B', feedback: 'Każde dziecko dostaje $I^A$ od jednego rodzica i $I^B$ od drugiego – ma więc genotyp $I^AI^B$.' }
      - { text: 'każdą z czterech grup po 25%', feedback: 'Tak byłoby przy rodzicach $I^Ai$ i $I^Bi$. Tu rodzice nie mają allelu $i$.' }
  - question: 'Mama ma czynnik Rh− ($dd$), a tata – Rh+ ($DD$). Jaki czynnik Rh będą miały dzieci?'
    options:
      - { text: 'wszystkie Rh+ ($Dd$)', correct: true }
      - { text: 'wszystkie Rh−', feedback: 'Od taty każde dziecko dostaje dominujący allel $D$.' }
      - { text: 'połowa Rh+, połowa Rh−', feedback: 'Tak byłoby, gdyby tata był heterozygotą $Dd$.' }
```

## Podsumowanie

- Grupę krwi układu AB0 warunkuje jeden gen, który ma w populacji trzy allele: $I^A$, $I^B$ i $i$ – to **allele wielokrotne**. Każdy człowiek ma dwa z nich.
- Allele $I^A$ i $I^B$ są **kodominujące**: u osoby $I^AI^B$ ujawniają się oba i powstaje grupa AB. Oba dominują nad recesywnym allelem $i$.
- Grupa A: $I^AI^A$ lub $I^Ai$; grupa B: $I^BI^B$ lub $I^Bi$; grupa AB: $I^AI^B$; grupa 0: $ii$.
- Czynnik Rh dziedziczy się niezależnie: allel $D$ (Rh+) dominuje nad $d$ (Rh−). Osoba Rh− ma genotyp $dd$.
- Rodzice z grupami A i B mogą mieć dziecko z każdą z czterech grup, a dwoje rodziców Rh+ – dziecko Rh−, jeśli oboje są heterozygotami.
