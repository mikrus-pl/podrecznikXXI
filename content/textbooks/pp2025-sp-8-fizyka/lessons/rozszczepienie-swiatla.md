---
title: "Światło białe i barwy tęczy: rozszczepienie w pryzmacie"
requirements: ["IX.9", "IX.10", "IX.12.b"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, że światło białe jest mieszaniną barw,
  - opiszesz rozszczepienie światła w pryzmacie i podasz kolejność barw widma,
  - wyjaśnisz, dlaczego światło lasera nie rozszczepia się w pryzmacie,
  - wytłumaczysz, jak powstaje tęcza.
keywords: [światło białe, rozszczepienie światła, pryzmat, widmo, barwy, światło jednobarwne, laser, tęcza, Newton]
---

## Tęcza na ścianie

W słoneczny dzień szklany wisiorek albo szklanka z wodą na parapecie potrafią rzucić na ścianę kolorowy pasek – od czerwieni do fioletu. Przecież światło słoneczne jest białe, a szkło i woda są bezbarwne. Skąd biorą się te barwy?

Ponad 350 lat temu zadał sobie to pytanie młody Izaak Newton. Zaciemnił pokój, zostawił w okiennicy mały otwór i postawił na drodze promienia słonecznego szklany pryzmat.

## Barwy ukryte w bieli

```scene
model: fizyka/pryzmat
title: Pryzmat i ekran
caption: 'Każdą barwę śledzimy osobno – na każdej ściance załamuje się według prawa załamania. Pryzmat jest z ciężkiego szkła (flintu), które rozszczepia światło mocniej niż szyba w oknie. Barwy nałożone na siebie dają biel.'
height: 440
controls:
  - id: zrodlo
    label: Źródło
    type: choice
    value: biale
    options:
      - { value: biale, label: światło białe }
      - { value: czerwony, label: laser czerwony }
      - { value: zielony, label: laser zielony }
  - { id: drugi, label: Drugi pryzmat (odwrócony), type: toggle, value: false }
steps:
  - title: Światło białe wpada do pryzmatu
    text: 'Wąska wiązka białego światła pada na pryzmat. Na granicy powietrza i szkła załamuje się – i już w szkle zaczyna się rozdzielać na barwy.'
    state: { zrodlo: biale, drugi: false }
  - title: Widmo
    text: 'Na ekranie zamiast białej plamki pojawia się kolorowy pasek – **widmo**. Barwy układają się zawsze w tej samej kolejności: czerwona, pomarańczowa, żółta, zielona, niebieska, fioletowa.'
    focus: ekran
    state: { zrodlo: biale, drugi: false }
  - title: Każda barwa skręca inaczej
    text: 'Czerwień załamuje się najsłabiej, fiolet – najmocniej. Dlatego barwy wychodzą z pryzmatu pod różnymi kątami i rozchodzą się w wachlarz.'
    focus: barwy
    state: { zrodlo: biale, drugi: false }
  - title: Drugi pryzmat
    text: 'Za pierwszym pryzmatem stawiamy drugi, odwrócony. Barwy skręcają z powrotem, nakładają się – i na ekranie znów jest biała plamka. Pryzmat nie barwi światła. Rozdziela barwy, które już w nim były.'
    focus: drugi-pryzmat
    state: { zrodlo: biale, drugi: true }
  - title: Laser czerwony
    text: 'Teraz zamiast białego światła – czerwony laser. Pryzmat odchyla wiązkę, ale jej **nie rozszczepia**. Na ekranie jest jedna czerwona plamka.'
    state: { zrodlo: czerwony, drugi: false }
  - title: Laser zielony
    text: 'Laser zielony też daje jedną plamkę – tylko trochę niżej, bo zieleń załamuje się mocniej niż czerwień. Światło lasera ma jedną barwę, więc nie ma czego rozdzielać.'
    state: { zrodlo: zielony, drugi: false }
  - title: Twoja kolej
    text: 'Przełączaj światło białe i oba lasery. W którym miejscu widma wypada plamka każdego lasera?'
    state: { zrodlo: biale, drugi: false }
parts:
  - id: zrodlo
    name: Źródło światła
    text: 'Lampa ze szczeliną daje wąską wiązkę białego światła. Laser – wąską wiązkę jednej barwy.'
  - id: wiazka
    name: Wiązka padająca
    text: 'Biała wiązka zawiera wszystkie barwy naraz – nałożone na siebie.'
  - id: pryzmat
    name: Pryzmat
    text: 'Szklany graniastosłup o podstawie trójkąta. Światło załamuje się na dwóch ściankach.'
  - id: barwy
    name: Rozszczepione barwy
    text: 'Każda barwa załamuje się pod nieco innym kątem: czerwień najsłabiej, fiolet najmocniej.'
  - id: ekran
    name: Ekran
    text: 'Biała kartka albo ściana. Pokazuje widmo – pasek barw od czerwieni do fioletu.'
  - id: drugi-pryzmat
    name: Drugi pryzmat
    text: 'Odwrócony pryzmat odchyla barwy z powrotem. Gdy znów się nałożą, dają biel.'
```

```callout
kind: definicja
title: Światło białe i rozszczepienie
text: '**Światło białe** (na przykład słoneczne) jest **mieszaniną barw**. W pryzmacie każda barwa załamuje się pod trochę innym kątem, więc barwy się rozdzielają. To zjawisko to **rozszczepienie światła**, a powstały pasek barw – **widmo**. Najsłabiej załamuje się czerwień, najmocniej fiolet.'
```

## Dlaczego barwy skręcają inaczej?

Z lekcji [Złamana łyżeczka: załamanie światła](/lekcja/pp2025-sp-8-fizyka/zalamanie-swiatla) wiesz, że światło skręca na granicy ośrodków, bo w szkle biegnie wolniej niż w powietrzu. Im bardziej zwalnia, tym mocniej skręca.

W szkle światło fioletowe zwalnia odrobinę bardziej niż czerwone. Różnica jest mała – w zwykłym szkle około jednego procenta – ale wystarcza, żeby fiolet skręcał mocniej. W powietrzu wszystkie barwy biegną praktycznie tak samo szybko, więc tam nic się nie rozdziela.

## Światło lasera

```callout
kind: definicja
title: Światło jednobarwne
text: 'Światło lasera ma **jedną barwę** (jest jednobarwne). Pryzmat może je odchylić, ale nie rozszczepi – nie ma w nim innych barw, które dałoby się oddzielić. Na ekranie zamiast widma zobaczymy jedną plamkę.'
```

Właśnie po tym poznajemy, że światło jest jednobarwne: przechodzi przez pryzmat i się nie rozszczepia. Czerwona dioda też świeci na czerwono, ale jej światło to cały pasek odcieni – od pomarańczowej czerwieni do ciemnej. W pryzmacie rozszczepiłoby się na wąską smugę różnych odcieni czerwieni. Światło lasera ma praktycznie jedną barwę.

```callout
kind: uwaga
title: Laser to nie zabawka
text: 'Nigdy nie kieruj wiązki lasera w oczy – ani swoje, ani cudze – i nie patrz w wiązkę odbitą od lustra. Nawet słaby wskaźnik laserowy może trwale uszkodzić siatkówkę. W szkole doświadczenia z laserem prowadzi nauczyciel.'
```

## Skąd się bierze tęcza?

```steps
title: Tęcza – widmo z kropel deszczu
steps:
  - icon: ☀️
    text: 'Tęczę widać, gdy Słońce świeci Ci w plecy, a przed Tobą pada deszcz.'
  - icon: 💧
    text: 'Każda kropla deszczu działa jak mały pryzmat. Światło słoneczne załamuje się, gdy wchodzi do kropli, odbija się od jej tylnej ścianki i znów załamuje się przy wyjściu.'
  - icon: 🌈
    text: 'Przy obu załamaniach barwy się rozdzielają. Z każdej kropli do Twojego oka dociera tylko jedna barwa – zależnie od tego, pod jakim kątem patrzysz na kroplę.'
  - icon: 🔴
    text: 'Krople, z których dociera czerwień, układają się w łuk wyżej, a te, z których dociera fiolet – niżej. Dlatego czerwień jest po zewnętrznej stronie łuku, a fiolet – po wewnętrznej.'
done: Teraz widzę
```

## Doświadczenie: rozszczepienie światła

**Problem badawczy:** Czy światło białe rozszczepia się w pryzmacie, a światło lasera – nie?

**Hipoteza:** Jeśli światło białe jest mieszaniną barw, to po przejściu przez pryzmat zobaczymy na ekranie widmo. Światło lasera da jedną plamkę.

**Potrzebujesz:** szklanego albo akrylowego pryzmatu (może być też prostokątne akwarium z wodą ustawione ukośnie), silnej latarki, kartonu z wyciętą szczeliną (ok. 2 mm × 3 cm), białej kartki jako ekranu, zaciemnionej sali. Laser – tylko w rękach nauczyciela.

1. Przyklej karton ze szczeliną do latarki. Skieruj wąską wiązkę na jedną ściankę pryzmatu.
2. Obracaj pryzmat i szukaj za nim kolorowego paska na ekranie. Zapisz kolejność barw.
3. Zmieniaj odległość ekranu od pryzmatu. Co dzieje się z szerokością widma?
4. Nauczyciel kieruje na pryzmat wiązkę lasera. Zapisz, co widać na ekranie.

```reveal
title: Wyniki i wniosek
prompt: 'Co zobaczysz w krokach 2–4? Jaki wniosek wynika z doświadczenia? Co zrobić, jeśli na ekranie widać tylko białą plamę z kolorowymi brzegami?'
hint: 'Barwy wychodzą z pryzmatu pod różnymi kątami.'
answer: 'Za pryzmatem na ekranie widać widmo – kolejno barwę czerwoną (najmniej odchyloną), pomarańczową, żółtą, zieloną, niebieską i fioletową (najbardziej odchyloną). Im dalej ekran, tym szersze widmo – barwy rozchodzą się w wachlarz. Laser daje jedną plamkę swojej barwy, choć pryzmat ją odchyla. **Wniosek:** hipoteza się potwierdziła – światło białe jest mieszaniną barw, a światło lasera jest jednobarwne. Jeśli widać białą plamę z kolorowymi brzegami, wiązka jest za szeroka – barwy z różnych miejsc wiązki nakładają się na siebie. Zwęź szczelinę, odsuń ekran dalej i zaciemnij salę.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Co dzieje się ze światłem białym w pryzmacie?
    options:
      - text: Rozdziela się na barwy, które już w nim były.
        correct: true
      - text: Pryzmat barwi światło na różne kolory.
        feedback: Gdyby pryzmat barwił światło, drugi, odwrócony pryzmat nie mógłby złożyć barw z powrotem w biel.
      - text: Światło tylko zmienia kierunek, bez zmiany barwy.
        feedback: Tak zachowuje się światło lasera. Białe – rozszczepia się.
  - question: Która barwa załamuje się w pryzmacie najmocniej?
    options:
      - text: fioletowa
        correct: true
      - text: czerwona
        feedback: Czerwona załamuje się najsłabiej – jest na brzegu widma najmniej odchylonym.
      - text: wszystkie tak samo
        feedback: Gdyby wszystkie załamywały się tak samo, nie powstałoby widmo.
  - question: Dlaczego światło lasera nie rozszczepia się w pryzmacie?
    options:
      - text: Bo jest jednobarwne – nie ma w nim innych barw do rozdzielenia.
        correct: true
      - text: Bo jest bardzo jasne.
        feedback: Jasność nie ma znaczenia. Liczy się to, czy światło zawiera wiele barw.
      - text: Bo przechodzi przez pryzmat bez załamania.
        feedback: Pryzmat odchyla wiązkę lasera – tylko jej nie rozszczepia.
  - question: Jaka jest kolejność barw w widmie, od najmniej odchylonej?
    options:
      - text: czerwona, pomarańczowa, żółta, zielona, niebieska, fioletowa
        correct: true
      - text: fioletowa, niebieska, zielona, żółta, pomarańczowa, czerwona
        feedback: To kolejność od najbardziej odchylonej.
      - text: zielona, żółta, czerwona, niebieska, fioletowa, pomarańczowa
        feedback: Ta kolejność jest pomieszana. W widmie barwy układają się jak w tęczy – od czerwonej do fioletowej.
  - question: Gdzie musi być Słońce, żeby zobaczyć tęczę?
    options:
      - text: za plecami obserwatora, a deszcz – przed nim
        correct: true
      - text: przed obserwatorem, za deszczem
        feedback: Światło musi wpaść do kropel, odbić się w nich i wrócić w stronę obserwatora – Słońce jest więc za jego plecami.
      - text: dokładnie nad głową obserwatora
        feedback: Słońce musi świecić zza pleców obserwatora, a deszcz musi padać przed nim.
```

## Podsumowanie

- **Światło białe** jest mieszaniną barw. Pryzmat rozdziela je, bo każda barwa załamuje się pod trochę innym kątem – to **rozszczepienie światła**.
- Pasek barw na ekranie to **widmo**: od barwy czerwonej (załamuje się najsłabiej) przez pomarańczową, żółtą, zieloną i niebieską do fioletowej (najmocniej).
- Drugi, odwrócony pryzmat składa barwy z powrotem w biel – pryzmat nie barwi światła, tylko je rozdziela.
- Światło **lasera** jest **jednobarwne**: pryzmat je odchyla, ale nie rozszczepia.
- **Tęcza** to widmo światła słonecznego rozszczepionego w kroplach deszczu. Widać ją, gdy Słońce świeci nam w plecy, a przed nami pada deszcz.
