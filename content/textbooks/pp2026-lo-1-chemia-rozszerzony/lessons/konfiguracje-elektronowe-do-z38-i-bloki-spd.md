---
title: "Konfiguracje elektronowe atomów i jonów do Z = 38 oraz bloki s, p, d"
requirements: ["II.3", "II.4"]
minutes: 50
status: recenzja
goals:
  - zapiszesz pełną, skróconą i klatkową konfigurację elektronową atomów pierwiastków do strontu ($Z = 38$), z uwzględnieniem promocji elektronowej chromu i miedzi,
  - ustalisz konfiguracje elektronowe jonów prostych (w tym kationów bloku $d$, usuwając najpierw elektrony $4s$, a dopiero potem $3d$),
  - przypiszesz pierwiastek do bloku konfiguracyjnego $s$, $p$ lub $d$ oraz powiążesz jego konfigurację walencyjną z położeniem w układzie okresowym,
  - wyjaśnisz zmienność promienia atomowego i jonowego, pierwszej energii jonizacji oraz reaktywności pierwiastków w grupach i okresach.
keywords: [konfiguracja elektronowa, promocja elektronowa, chrom, miedź, kationy bloku d, bloki konfiguracyjne, promień atomowy, energia jonizacji, jony izoelektronowe]
---

## Dlaczego w 4. okresie tabela nagle się rozszerza?

Gdy w szkole podstawowej zapisywano konfiguracje pierwszych dwudziestu pierwiastków, układ okresowy wydawał się prosty: na każdej kolejnej grupie głównej przybywał jeden elektron na ostatniej powłoce. Jednak tuż za wapniem ($Z = 20$) pojawia się dziesięć metali przejściowych – od skandu ($Z = 21$) do cynku ($Z = 30$) – o kolorowych związkach i zmiennych stopniach utlenienia. Przyczyną jest zapełnianie wewnętrznej podpowłoki $3d$, która otwiera **blok $d$** układu okresowego.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć budowę układu okresowego i pojęcie jonów prostych przed wejściem w podpowłoki bloku d, wybierz kartę.'
tabs:
  - label: 'Trendy w układzie okresowym'
    text: 'Wzdłuż okresu charakter metaliczny maleje, a w dół grupy rośnie – w tej lekcji wyjaśnisz te prawidłowości przez promień atomowy i energię jonizacji.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: 'Wróć do lekcji o trendach w układzie okresowym'
  - label: 'Jony proste i reguła oktetu'
    text: 'Kation powstaje przez oddanie elektronów (ładunek dodatni), a anion przez ich przyjęcie (ładunek ujemny).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do lekcji o jonach prostych'
  - label: 'Mapa układu okresowego'
    text: 'Układ okresowy liczy $18$ grup (kolumn) i $7$ okresów (wierszy), ułożonych według rosnącej liczby atomowej $Z$.'
    link: /lekcja/pp2025-sp-7-chemia/uklad-okresowy-mapa-pierwiastkow
    linkLabel: 'Przypomnij budowę układu okresowego'
```

---

## Trzy zapisy konfiguracji elektronowej do Z = 38

Zacznij od obrazu: ten sam atom w trzech zapisach naraz – pełnym, skróconym i klatkowym.

```scene
model: chemia/orbitale-i-klatki-hunda
title: 'Konfiguracje elektronowe do strontu – chrom i miedź jako wyjątki'
caption: 'Wiersze to podpowłoki w kolejności zapełniania (odstępy umowne), klatki to orbitale, strzałki to elektrony. U góry zapis pełny, skrócony i blok, okres, grupa – wszystko liczone z klatek. Przełącznik pokazuje chrom i miedź z promocją elektronu albo według samej reguły n + l. Pole małego układu okresowego wybiera pierwiastek.'
height: 460
params: { z: 26, promocja: true }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 1, max: 38, step: 1, value: 26 }
  - { id: promocja, label: Stan podstawowy Cr i Cu (promocja), type: toggle, value: true }
steps:
  - title: 'Żelazo w trzech zapisach'
    text: 'U góry zapis pełny w kolejności zapełniania (… $4s^2\,3d^6$) i skrócony z rdzeniem argonu: $[\text{Ar}]\,3d^6\,4s^2$. W klatkach widać, że z sześciu elektronów $3d$ tylko dwa tworzą parę – żelazo ma $4$ elektrony niesparowane.'
    state: { z: 26, promocja: true }
    focus: konfiguracja
  - title: 'Najpierw 4s, potem 3d'
    text: 'Patrz, jak zapełnia się żelazo. Elektrony $19.$ i $20.$ wchodzą na $4s$ ($n + l = 4$), dopiero od $21.$ zapełnia się $3d$ ($n + l = 5$). To dziesięć pierwiastków bloku $d$ – od skandu do cynku.'
    state: { z: 26, promocja: true, graj: true, nl: true }
    focus: klatki
  - title: 'Chrom według samej reguły n + l'
    text: 'Gdyby chrom ($Z = 24$) trzymał się tylko reguły $n + l$, miałby $[\text{Ar}]\,3d^4\,4s^2$: jedną klatkę $3d$ pustą i $4$ elektrony niesparowane.'
    state: { z: 24, promocja: false }
    focus: klatki
  - title: 'Chrom naprawdę: promocja 4s → 3d'
    text: 'W stanie podstawowym jeden elektron $4s$ przechodzi do pustej klatki $3d$. Powstaje $[\text{Ar}]\,3d^5\,4s^1$: pięć klatek $3d$ po jednym elektronie i jeden elektron $4s$ – razem $6$ niesparowanych.'
    state: { z: 24, promocja: true }
    focus: promocja
  - title: 'Miedź: domknięta podpowłoka 3d'
    text: 'W miedzi ($Z = 29$) przeskok uzupełnia ostatnią parę w $3d$: $[\text{Ar}]\,3d^{10}\,4s^1$. Niesparowany zostaje tylko elektron $4s$.'
    state: { z: 29, promocja: true }
    focus: promocja
  - title: 'Twoja kolej: blok i grupa z klatek'
    text: 'Klikaj pola 4. okresu w małym układzie okresowym. Kolor pola pokazuje blok, a w klatkach widać, która podpowłoka zapełnia się jako ostatnia. Sprawdź tak selen ($Z = 34$) i stront ($Z = 38$) z przykładu 3.'
    state: { z: 34, promocja: true }
    focus: uklad-mini
parts:
  - id: konfiguracja
    name: Zapis pełny i skrócony
    text: 'Zapis pełny w kolejności zapełniania, zapis skrócony z rdzeniem gazu szlachetnego (podpowłoki według $n$) oraz blok, okres i grupa.'
  - id: klatki
    name: Klatki orbitali
    text: 'Podpowłoki ułożone według reguły $n + l$; w klatce najwyżej dwa elektrony o przeciwnych spinach.'
  - id: promocja
    name: Promocja elektronu
    text: 'W chromie i miedzi jeden elektron $4s$ przechodzi na $3d$ – podpowłoka $3d$ staje się w połowie ($3d^5$) albo całkowicie ($3d^{10}$) zapełniona.'
  - id: liczby-kwantowe
    name: Liczby kwantowe wybranego elektronu
    text: 'Kliknij klatkę, aby odczytać $n$, $l$, $m$ i $m_s$ jej elektronu.'
  - id: uklad-mini
    name: Mały układ okresowy
    text: 'Pierwiastki do $Z = 38$ w kolorach bloków $s$, $p$ i $d$.'
```

Na maturze rozszerzonej stosujemy trzy równoważne zapisy konfiguracji elektronowej stanu podstawowego:

1. **Zapis pełny (podpowłokowy)** – wypisujemy wszystkie zajęte podpowłoki od $1s$ w górę, np. dla żelaza ($Z = 26$):
   - według kolejności zapełniania: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$,
   - według rosnącego numeru powłoki $n$ (bardzo wygodny przy tworzeniu kationów!): $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^6\,4s^2$.
   Oba warianty są w pełni poprawne w zadaniach maturalnych CKE.
2. **Zapis skrócony (z rdzeniem gazu szlachetnego)** – powtarzającą się konfigurację najbliższego poprzedzającego gazu szlachetnego zastępujemy jego symbolem w nawiasie kwadratowym:
   - $[\text{He}] = 1s^2$ ($Z = 2$),
   - $[\text{Ne}] = 1s^2\,2s^2\,2p^6$ ($Z = 10$),
   - $[\text{Ar}] = 1s^2\,2s^2\,2p^6\,3s^2\,3p^6$ ($Z = 18$),
   - $[\text{Kr}] = [\text{Ar}]\,3d^{10}\,4s^2\,4p^6$ ($Z = 36$).
   Dla żelaza otrzymujemy: $[\text{Ar}]\,3d^6\,4s^2$ (lub $[\text{Ar}]\,4s^2\,3d^6$), a dla strontu ($Z = 38$): $[\text{Kr}]\,5s^2$.
3. **Schemat klatkowy (orbitalny)** – zaznaczamy pojedyncze orbitale jako klatki i wpisujemy elektrony strzałkami ($\uparrow$, $\downarrow$) z zachowaniem zakazu Pauliego i reguły Hunda. Dla powłoki walencyjnej żelaza:
   - $3d^6$: $[\uparrow\downarrow][\uparrow][\uparrow][\uparrow][\uparrow]$ ($4$ elektrony niesparowane), $4s^2$: $[\uparrow\downarrow]$.

### Promocja elektronowa w atomach chromu (Z = 24) i miedzi (Z = 29)

Większość pierwiastków 4. okresu od skandu ($Z = 21$) do cynku ($Z = 30$) obsadza podpowłoki dokładnie według reguły $n + l$: najpierw $4s^2$, potem kolejno od $3d^1$ do $3d^{10}$. Istnieją jednak **dwa słynne wyjątki** – **chrom** i **miedź** – u których w stanie podstawowym zachodzi **promocja (przeskok) jednego elektronu z $4s$ na podpowłokę $3d$**:

| Pierwiastek | Oczekiwana z prostej reguły | Rzeczywista konfiguracja (stan podstawowy) | Liczba elektronów niesparowanych | Przyczyna stabilizacji |
|---|---|---|---|---|
| **Chrom** ($_{24}\text{Cr}$) | $[\text{Ar}]\,3d^4\,4s^2$ | **$[\text{Ar}]\,3d^5\,4s^1$** | **$6$** ($5$ w $3d$ + $1$ w $4s$) | Podpowłoka $3d^5$ jest dokładnie **w połowie zapełniona** (symetryczny rozkład ładunku, maksymalna energia wymiany). |
| **Miedź** ($_{29}\text{Cu}$) | $[\text{Ar}]\,3d^9\,4s^2$ | **$[\text{Ar}]\,3d^{10}\,4s^1$** | **$1$** (tylko w $4s$) | Podpowłoka $3d^{10}$ jest **całkowicie zapełniona** (szczególnie trwała, zamknięta podpowłoka). |

```callout
kind: zapamietaj
title: 'Promocja elektronowa to stan podstawowy, a nie wzbudzony!'
text: |
  Zapisy $_{24}\text{Cr}:\ [\text{Ar}]\,3d^5\,4s^1$ oraz $_{29}\text{Cu}:\ [\text{Ar}]\,3d^{10}\,4s^1$ opisują **stan podstawowy** (o najniższej energii) tych atomów. Chrom ma aż **$6$ elektronów niesparowanych** – to rekord wśród wszystkich pierwiastków do $Z = 38$.
```

---

## Konfiguracje elektronowe jonów – pułapka metali bloku d

Zobacz najpierw, z których klatek odchodzą elektrony, gdy atom staje się jonem.

```scene
model: chemia/orbitale-i-klatki-hunda
title: 'Jony: które elektrony odchodzą pierwsze?'
caption: 'Przerywane strzałki to elektrony oddane przez kation. Elektrony odchodzą z podpowłoki o największym n (przy równym n – o większym l), a aniony przyjmują elektrony według reguły n + l. Wybierz pierwiastek suwakiem albo w małym układzie okresowym i ustaw ładunek jonu.'
height: 460
params: { z: 26, ladunek: 0 }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 1, max: 38, step: 1, value: 26 }
  - id: ladunek
    label: Ładunek jonu
    type: choice
    value: 0
    options: [{ value: -2, label: '2−' }, { value: -1, label: '1−' }, { value: 0, label: atom }, { value: 1, label: '1+' }, { value: 2, label: '2+' }, { value: 3, label: '3+' }]
steps:
  - title: 'Atom żelaza'
    text: 'Wiersze stoją w kolejności zapełniania, więc $4s$ jest niżej niż $3d$. Przy odrywaniu elektronów liczy się jednak $n$: elektrony $4s$ są średnio dalej od jądra niż $3d$ i słabiej z nim związane.'
    state: { z: 26, ladunek: 0 }
  - title: 'Fe²⁺: odchodzą oba elektrony 4s'
    text: 'Przerywane strzałki pokazują, że jon $\text{Fe}^{2+}$ stracił oba elektrony $4s$. Zostaje $[\text{Ar}]\,3d^6$ – nadal $4$ elektrony niesparowane.'
    state: { z: 26, ladunek: 2 }
    focus: oddane
  - title: 'Fe³⁺: trzeci elektron z 3d'
    text: 'Trzeci elektron odchodzi z $3d$ – z klatki, w której była para. Zostaje $[\text{Ar}]\,3d^5$: pięć klatek po jednym elektronie.'
    state: { z: 26, ladunek: 3 }
    focus: oddane
  - title: 'Cr³⁺: najpierw jedyny elektron 4s'
    text: 'Chrom ma $[\text{Ar}]\,3d^5\,4s^1$. Jako kation $\text{Cr}^{3+}$ oddaje elektron $4s$ i dwa elektrony $3d$ – zostaje $[\text{Ar}]\,3d^3$.'
    state: { z: 24, ladunek: 3 }
    focus: oddane
  - title: 'Anion S²⁻: elektrony dochodzą'
    text: 'Siarka przyjmuje dwa elektrony na wolne miejsca w $3p$. Jon $\text{S}^{2-}$ ma $18$ elektronów – tyle, ile argon, więc zapis skrócony to po prostu $[\text{Ar}]$.'
    state: { z: 16, ladunek: -2 }
    focus: klatki
  - title: 'Twoja kolej'
    text: 'Ustaw cynk ($Z = 30$) i ładunek $2+$. Które elektrony odchodzą i ile elektronów niesparowanych ma $\text{Zn}^{2+}$? Porównaj z tabelą pod przewodnikiem.'
    state: { z: 30, ladunek: 0 }
parts:
  - id: oddane
    name: Elektrony oddane przez kation
    text: 'Przerywane strzałki – miejsca, z których odeszły elektrony. W metalach bloku $d$ najpierw pustoszeje $4s$, dopiero potem $3d$.'
  - id: klatki
    name: Klatki orbitali
    text: 'Elektrony, które zostały w jonie; anion dostaje nowe elektrony według reguły $n + l$.'
  - id: konfiguracja
    name: Zapis jonu
    text: 'Symbol jonu, rachunek elektronów ($Z - q$) oraz zapis pełny i skrócony.'
  - id: liczby-kwantowe
    name: Liczby kwantowe wybranego elektronu
    text: 'Kliknij klatkę, aby odczytać $n$, $l$, $m$ i $m_s$ jej elektronu.'
```

Zapisywanie konfiguracji jonów wymaga ostrożności w trzech sytuacjach:

1. **Aniony** (pierwiastki bloku $p$, np. $\text{O}^{2-}$, $\text{Cl}^-$, $\text{Se}^{2-}$, $\text{Br}^-$): dopisujemy elektrony na najniższą niepełną podpowłokę walencyjną. Zazwyczaj anion uzyskuje konfigurację najbliższego gazu szlachetnego:
   $$
   _{16}\text{S}^{2-}:\ 1s^2\,2s^2\,2p^6\,3s^2\,3p^6 = [\text{Ar}], \qquad _{35}\text{Br}^-:\ [\text{Ar}]\,3d^{10}\,4s^2\,4p^6 = [\text{Kr}]
   $$
2. **Kationy bloku $s$ i $p$** (np. $\text{K}^+$, $\text{Ca}^{2+}$, $\text{Al}^{3+}$, $\text{Ga}^{3+}$, $\text{Sr}^{2+}$): usuwamy elektrony z powłoki o **najwyższej głównej liczbie kwantowej $n$** (najpierw z $np$, potem z $ns$):
   $$
   _{31}\text{Ga}:\ [\text{Ar}]\,3d^{10}\,4s^2\,4p^1 \xrightarrow{-3\text{e}^-} {}_{31}\text{Ga}^{3+}:\ [\text{Ar}]\,3d^{10}
   $$
   $$
   _{38}\text{Sr}:\ [\text{Kr}]\,5s^2 \xrightarrow{-2\text{e}^-} {}_{38}\text{Sr}^{2+}:\ [\text{Kr}]
   $$
3. **Kationy metali bloku $d$** (np. $\text{Fe}^{2+}$, $\text{Fe}^{3+}$, $\text{Cu}^+$, $\text{Cu}^{2+}$, $\text{Cr}^{3+}$, $\text{Mn}^{2+}$, $\text{Zn}^{2+}$): **zawsze usuwamy NAJPIERW elektrony z podpowłoki $4s$, a dopiero potem z $3d$!** Dlaczego? Ponieważ w atomie z obsadzoną podpowłoką $3d$ elektrony $4s$ znajdują się średnio dalej od jądra (wyższa powłoka $n = 4$) i są słabiej związane z jądrem podczas jonizacji.

```steps
title: 'Jak bezbłędnie zapisać konfigurację kationu metalu bloku d?'
steps:
  - title: 'Krok 1 – Zapisz konfigurację obojętnego atomu według rosnącego n'
    text: 'Dla żelaza ($Z = 26$): $[\text{Ar}]\,3d^6\,4s^2$. Dla chromu ($Z = 24$, pamiętaj o promocji!): $[\text{Ar}]\,3d^5\,4s^1$.'
  - title: 'Krok 2 – Najpierw usuń elektrony z najbardziej zewnętrznej podpowłoki 4s'
    text: 'Tworząc $\text{Fe}^{2+}$, zabieramy oba elektrony $4s^2$ i zostaje $[\text{Ar}]\,3d^6$ (NIGDY $[\text{Ar}]\,3d^4\,4s^2$!).'
  - title: 'Krok 3 – Brakujące elektrony odejmij z podpowłoki 3d'
    text: 'Tworząc $\text{Fe}^{3+}$, po usunięciu $4s^2$ zabieramy jeszcze jeden elektron z $3d^6$: otrzymujemy $[\text{Ar}]\,3d^5$ ($5$ elektronów niesparowanych – wyjątkowa trwałość połowicznie zapełnionej $3d^5$!). Dla $\text{Cr}^{3+}$ zabieramy $4s^1$ oraz dwa z $3d^5$, dostając $[\text{Ar}]\,3d^3$.'
  - title: 'Krok 4 – Sprawdź bilans elektronów'
    text: 'Liczba elektronów kationu musi wynosić $Z - q$: dla $\text{Fe}^{3+}$ to $26 - 3 = 23$ ($18$ z $[\text{Ar}]$ plus $5$ z $3d^5$ daje $23$ – zgadza się!).'
done: 'Zasada 4s przed 3d opanowana!'
```

| Atom ($Z$) | Konfiguracja atomu | Kation | Konfiguracja kationu | Liczba elektronów niesparowanych w kationie |
|---|---|---|---|---|
| $_{24}\text{Cr}$ | $[\text{Ar}]\,3d^5\,4s^1$ | $\text{Cr}^{3+}$ | $[\text{Ar}]\,3d^3$ | $3$ |
| $_{25}\text{Mn}$ | $[\text{Ar}]\,3d^5\,4s^2$ | $\text{Mn}^{2+}$ | $[\text{Ar}]\,3d^5$ | $5$ |
| $_{26}\text{Fe}$ | $[\text{Ar}]\,3d^6\,4s^2$ | $\text{Fe}^{2+}$ / $\text{Fe}^{3+}$ | $[\text{Ar}]\,3d^6$ / $[\text{Ar}]\,3d^5$ | $4$ / $5$ |
| $_{29}\text{Cu}$ | $[\text{Ar}]\,3d^{10}\,4s^1$ | $\text{Cu}^+$ / $\text{Cu}^{2+}$ | $[\text{Ar}]\,3d^{10}$ / $[\text{Ar}]\,3d^9$ | $0$ / $1$ |
| $_{30}\text{Zn}$ | $[\text{Ar}]\,3d^{10}\,4s^2$ | $\text{Zn}^{2+}$ | $[\text{Ar}]\,3d^{10}$ | $0$ |

---

## Bloki konfiguracyjne s, p, d oraz układ okresowy

O przynależności pierwiastka do **bloku konfiguracyjnego** ($s$, $p$, $d$ lub $f$) decyduje typ podpowłoki zapełnianej jako **ostatnia** (o najwyższej energii w kolejności $n + l$):

- **Blok $s$** – grupy 1. i 2. (litowce, berylowce, wodór) oraz **hel** (grupa 18., konfiguracja $1s^2$!). Konfiguracja walencyjna: $ns^1$ (grupa 1.) lub $ns^2$ (grupa 2. i hel). Liczba elektronów walencyjnych = numer grupy (dla $\text{He}$: $2$).
- **Blok $p$** – grupy od 13. do 18. (z wyłączeniem helu). Konfiguracja walencyjna: $ns^2\,np^{1\text{–}6}$. Liczba elektronów walencyjnych = $\text{numer grupy} - 10$ (od $3$ w grupie 13. do $8$ w grupie 18.).
- **Blok $d$** – grupy od 3. do 12. (metale przejściowe). Ostatnia zapełniana podpowłoka to $(n - 1)d$. Konfiguracja elektronów walencyjnych obejmuje podpowłoki $(n - 1)d$ i $ns$: $(n - 1)d^{1\text{–}10}\,ns^{1\text{–}2}$. Zwróć uwagę na grupę 12. (np. cynk $[\text{Ar}]\,3d^{10}\,4s^2$): w pełni zapełniona podpowłoka $3d^{10}$ jest bardzo trwała, dlatego w reakcjach chemicznych cynk oddaje tylko $2$ elektrony $4s$ (tworząc niemal wyłącznie jon $\text{Zn}^{2+}$).
- **Numer okresu** jest zawsze równy **najwyższej obsadzonej głównej liczbie kwantowej $n$** (czyli liczbie powłok elektronowych w atomie).

```callout
kind: wskazowka
title: 'Jak błyskawicznie odczytać okres, grupę i blok z konfiguracji?'
text: |
  1. **Okres** = największa liczba $n$ w konfiguracji (np. w $[\text{Ar}]\,3d^{10}\,4s^2\,4p^4$ największe $n = 4$, więc 4. okres).
  2. **Blok** = typ ostatniej zapełnianej podpowłoki wg $n + l$ (tu $4p \to$ blok $p$; dla $[\text{Ar}]\,3d^6\,4s^2$ ostatnia wg $n+l$ to $3d \to$ blok $d$).
  3. **Grupa**: w bloku $s$ równa liczbie elektronów w $ns$; w bloku $p$ równa $10 + (\text{elektrony } ns + np)$; w bloku $d$ równa sumie elektronów w $(n-1)d$ i $ns$ (np. dla $3d^5\,4s^1 \to 5 + 1 = 6$, czyli grupa 6. – chrom!).
```

---

## Okresowość promienia atomowego, energii jonizacji i reaktywności

Budowa elektronowa bezpośrednio tłumaczy zmiany właściwości fizycznych i chemicznych w układzie okresowym. Zbadaj najpierw zmiany promienia atomowego na interaktywnej tablicy.

```scene
model: chemia/uklad-okresowy
title: 'Mapa promieni atomowych w układzie okresowym'
caption: 'Rozmiar kółka odpowiada promieniowi atomowemu. Kliknij numer okresu albo grupy, aby porównać wartości na wykresie słupkowym. Włącz strzałki kierunków zmian.'
height: 480
params: { tryb: promien }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
  - { id: strzalki, label: Kierunki zmian, type: toggle, value: false }
steps:
  - title: 'W okresie promień atomowy maleje'
    text: 'Spójrz na okres 2. (od litu do fluoru): liczba powłok jest stała ($n = 2$), ale rośnie liczba protonów $Z$ w jądrze. Silniejsze przyciąganie elektrostatyczne ściąga chmurę elektronową bliżej jądra.'
    state: { tryb: promien, z: 0, okres: 2, strzalki: false }
  - title: 'W grupie promień atomowy rośnie'
    text: 'Spójrz na grupę 1. (od $\text{Li}$ do $\text{Cs}$): w dół grupy przybywa kolejna powłoka elektronowa ($n$ rośnie), a powłoki wewnętrzne ekranują ładunek jądra – atom staje się coraz większy.'
    state: { tryb: promien, z: 0, grupa: 1, strzalki: false }
  - title: 'Okres 3.: sód, magnez, glin'
    text: 'W okresie 3. promień maleje od sodu ($186\ \text{pm}$) przez magnez ($160\ \text{pm}$) i glin ($143\ \text{pm}$) aż do chloru ($99\ \text{pm}$). Im mniejszy atom, tym mocniej jądro trzyma elektrony walencyjne – dlatego aktywność wobec wody maleje: $\text{Na} > \text{Mg} > \text{Al}$.'
    state: { tryb: promien, z: 12, okres: 3, strzalki: true }
  - title: 'Twoja kolej'
    text: 'Kliknij numer grupy 17. i porównaj promienie fluoru, chloru, bromu i jodu. Potem kliknij potas i rubid – jak ich promienie tłumaczą wzrost aktywności w dół grupy 1.?'
    state: { tryb: promien, z: 0, strzalki: true }
parts:
  - id: kratka
    name: Karta pierwiastka
    text: 'Dane wybranego pierwiastka, w tym jego liczba atomowa $Z$, położenie w tablicy i promień atomowy.'
  - id: slupki
    name: Wykres słupkowy trendu
    text: 'Porównanie promieni atomowych w zaznaczonym okresie (od lewej do prawej) lub grupie (od góry do dołu).'
  - id: legenda
    name: Legenda i strzałki trendów
    text: 'Wskazuje kierunek wzrostu promienia atomowego (w dół grupy i w lewo w okresie).'
```

### Promień atomowy a promień jonowy i serie izoelektronowe

- **Kation jest zawsze wyraźnie mniejszy od swojego atomu macierzystego** ($r(\text{Na}^+) < r(\text{Na})$): ubywa elektronów (często cała zewnętrzna powłoka!), a niezmieniony ładunek jądra $+Z$ silniej przyciąga mniejszą liczbę elektronów.
- **Anion jest zawsze większy od swojego atomu macierzystego** ($r(\text{Cl}^-) > r(\text{Cl})$): przybywa elektronów na tej samej powłoce, więc rośnie ich wzajemne odpychanie przy niezmienionym ładunku jądra.
- **Serie izoelektronowe** (drobiny o identycznej liczbie elektronów, np. $18\ \text{e}^-$: $\text{S}^{2-}, \text{Cl}^-, \text{Ar}, \text{K}^+, \text{Ca}^{2+}$): wszystkie mają tę samą konfigurację $[\text{Ar}]$, więc decyduje wyłącznie **liczba protonów $Z$**! Im większe $Z$, tym mocniej jądro ściąga chmurę i tym **mniejszy promień**:
  $$
  r(\text{Ca}^{2+}) < r(\text{K}^+) < r(\text{Cl}^-) < r(\text{S}^{2-})
  $$

### Energia jonizacji (Eⱼ)

**Pierwsza energia jonizacji ($E_{j1}$)** to minimalna energia potrzebna do oderwania najsłabiej związanego elektronu od izolowanego atomu w stanie gazowym:

$$
\text{X}_{(g)} + E_{j1} \longrightarrow \text{X}^+_{(g)} + \text{e}^-
$$

Kolejne energie jonizacji ($E_{j2}, E_{j3}, \dots$) odpowiadają odrywaniu następnych elektronów z kationów i **zawsze rosną** ($E_{j1} < E_{j2} < E_{j3}$), bo trudniej oderwać elektron od coraz bardziej dodatniego jonu. Gdy oderwiemy już wszystkie elektrony walencyjne i sięgamy po elektron z **zamkniętej powłoki wewnętrznej** (rdzenia gazu szlachetnego), następuje **gwałtowny skok energii jonizacji** – po tym skoku łatwo rozpoznać numer grupy głównej pierwiastka!

- **W okresie (od lewej do prawej)**: $E_{j1}$ generalnie **rośnie** (maleje $r_{\text{at}}$ i rośnie $Z$ – elektrony są coraz mocniej trzymane). Uwaga na dwa lokalne załamania, np. w 2. okresie: $E_{j1}(\text{Be}) > E_{j1}(\text{B})$ (łatwiej oderwać pojedynczy elektron $2p^1$ boru niż naruszyć pełną podpowłokę $2s^2$ berylu) oraz $E_{j1}(\text{N}) > E_{j1}(\text{O})$ (łatwiej oderwać sparowany elektron z $2p^4$ tlenu niż naruszyć połowicznie zapełnioną $2p^3$ azotu).
- **W grupie (z góry na dół)**: $E_{j1}$ **maleje** (rośnie $r_{\text{at}}$ i ekranowanie – zewnętrzny elektron jest coraz dalej od jądra i łatwiej go oderwać).
- **Związek z charakterem chemicznym**: im niższa energia jonizacji i większy promień atomowy, tym łatwiej atom oddaje elektrony – tym silniejszy **charakter metaliczny** i większa **aktywność chemiczna metali** (w grupie 1.: $\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}$; w okresie 3.: $\text{Na} > \text{Mg} > \text{Al}$).

### Obowiązkowe doświadczenie: badanie aktywności pierwiastków jednej grupy i jednego okresu wobec wody

Aby zweryfikować wnioski wynikające z konfiguracji elektronowej, porównujemy zachowanie metali grupy 1. ($\text{Li}$, $\text{Na}$, $\text{K}$) oraz metali okresu 3. ($\text{Na}$, $\text{Mg}$, $\text{Al}$) wobec wody z kilkoma kroplami fenoloftaleiny (pokaz nauczycielski pod dygestorium i za osłoną ochronną – litowce reagują gwałtownie!).

| Badany szereg | Obserwacje doświadczalne | Równania reakcji | Wniosek oparty na budowie atomu |
|---|---|---|---|
| **Grupa 1.:** $\text{Li}$, $\text{Na}$, $\text{K}$ + zimna $\text{H}_2\text{O}$ | Lit spokojnie pływa i wydziela pęcherzyki gazu; sód topi się w srebrzystą kulkę i syczy; potas reaguje najgwałtowniej – wydzielany wodór ulega samozapłonowi (fioletowy płomień). We wszystkich zlewkach roztwór barwi się na malinowo. | $2\text{M} + 2\text{H}_2\text{O} \to 2\text{M}^+ + 2\text{OH}^- + \text{H}_2\uparrow$ ($\text{M} = \text{Li, Na, K}$) | W dół grupy rośnie $r_{\text{at}}$ i maleje $E_{j1}$, więc atom coraz łatwiej oddaje elektron walencyjny $ns^1$ – aktywność metali rośnie: $\text{Li} < \text{Na} < \text{K}$. |
| **Okres 3.:** $\text{Na}$, $\text{Mg}$, $\text{Al}$ + $\text{H}_2\text{O}$ | Sód reaguje burzliwie na zimno (malinowe zabarwienie); oczyszczony magnez reaguje zauważalnie dopiero z **gorącą wodą** (słabe malinowe zabarwienie); glin w zwykłych warunkach nie reaguje z wodą (dodatkowo chroni go tlenek $\text{Al}_2\text{O}_3$). | $\text{Mg} + 2\text{H}_2\text{O} \xrightarrow{T} \text{Mg(OH)}_2\downarrow + \text{H}_2\uparrow$ | W okresie od lewej do prawej maleje $r_{\text{at}}$ i rośnie $E_{j1}$, więc coraz trudniej oderwać elektrony walencyjne – charakter metaliczny i aktywność maleją: $\text{Na} > \text{Mg} > \text{Al}$. |

---

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Konfiguracje Cr, Cr³⁺ oraz Fe³⁺ i liczba elektronów niesparowanych'
intro: 'Zapisz konfiguracje skrócone i schematy klatkowe podpowłok walencyjnych dla atomu chromu ($Z = 24$) oraz kationów $\text{Cr}^{3+}$ i $\text{Fe}^{3+}$ ($Z = 26$).'
parts:
  - label: 'a) Atom chromu (Z = 24) i kation Cr³⁺'
    task: '_{24}\text{Cr} \longrightarrow {}_{24}\text{Cr}^{3+} + 3\text{e}^-'
    idea: 'Zastosuj promocję elektronową dla atomu $\text{Cr}$, a tworząc kation $\text{Cr}^{3+}$, zabierz najpierw $4s^1$, potem dwa elektrony z $3d^5$.'
    steps:
      - eq: '_{24}\text{Cr}:\ [\text{Ar}]\,3d^5\,4s^1 \quad \left(3d:\ [\uparrow][\uparrow][\uparrow][\uparrow][\uparrow],\ 4s:\ [\uparrow]\right)'
        op: 'Zapisujemy stan podstawowy chromu (z promocją)'
        why: 'Atom $\text{Cr}$ ma $6$ elektronów niesparowanych.'
      - eq: '_{24}\text{Cr}^{3+}:\ [\text{Ar}]\,3d^3 \quad \left(3d:\ [\uparrow][\uparrow][\uparrow][\ ][\ ]\right)'
        op: 'Usuwamy $1$ elektron z $4s$ i $2$ elektrony z $3d$'
    final: '\text{Cr}^{3+}:\ [\text{Ar}]\,3d^3\ (3\ \text{elektrony niesparowane})'
  - label: 'b) Kation żelaza(III) Fe³⁺ (Z = 26)'
    task: '_{26}\text{Fe} \longrightarrow {}_{26}\text{Fe}^{3+} + 3\text{e}^-'
    idea: 'Od konfiguracji $[\text{Ar}]\,3d^6\,4s^2$ odejmij najpierw dwa elektrony $4s$, a następnie jeden z $3d$.'
    steps:
      - eq: '_{26}\text{Fe}:\ [\text{Ar}]\,3d^6\,4s^2'
        op: 'Zapisujemy konfigurację obojętnego atomu żelaza'
      - eq: '_{26}\text{Fe}^{3+}:\ [\text{Ar}]\,3d^5 \quad \left(3d:\ [\uparrow][\uparrow][\uparrow][\uparrow][\uparrow]\right)'
        op: 'Zabieramy $4s^2$ i jeden elektron z $3d^6$'
        why: 'Pięć elektronów w pięciu orbitalach $3d$ zajmuje osobne klatki zgodnie z regułą Hunda.'
    final: '\text{Fe}^{3+}:\ [\text{Ar}]\,3d^5\ (5\ \text{elektronów niesparowanych})'
```

```derivation
title: 'Przykład 2 – Identyfikacja pierwiastka na podstawie skoku kolejnych energii jonizacji'
intro: 'Dla pewnego pierwiastka $X$ z 3. okresu zmierzono pierwsze cztery energie jonizacji: $E_{j1} = 738$, $E_{j2} = 1451$, $E_{j3} = 7733$, $E_{j4} = 10543\ \text{kJ/mol}$. Zidentyfikuj pierwiastek $X$ i podaj jego blok konfiguracyjny.'
steps:
  - label: 'Analiza skoku między kolejnymi energiami'
    eq: '\frac{E_{j2}}{E_{j1}} \approx 2{,}0, \qquad \frac{E_{j3}}{E_{j2}} \approx 5{,}3, \qquad \frac{E_{j4}}{E_{j3}} \approx 1{,}4'
    op: 'Porównujemy ilorazy sąsiednich energii jonizacji'
    why: 'Ponad pięciokrotny skok między $E_{j2}$ a $E_{j3}$ oznacza, że trzeci elektron pochodzi już z wewnętrznej, zamkniętej powłoki gazu szlachetnego.'
  - label: 'Wyznaczenie liczby elektronów walencyjnych i położenia'
    eq: '\text{elektrony walencyjne} = 2 \implies \text{grupa } 2.,\ \text{okres } 3. \implies {}_{12}\text{Mg}'
    op: 'Dwa elektrony dają się oderwać stosunkowo łatwo, więc atom ma $2$ elektrony walencyjne ($3s^2$)'
  - label: 'Weryfikacja konfiguracji'
    eq: '_{12}\text{Mg}:\ 1s^2\,2s^2\,2p^6\,3s^2 = [\text{Ne}]\,3s^2 \implies \text{blok } s'
    op: 'Trzeci elektron trzeba byłoby oderwać z bardzo trwałej powłoki $2p^6$ neonu'
final: 'X = \text{Mg}\ (\text{magnez, grupa } 2.,\ \text{okres } 3.,\ \text{blok } s)'
```

```derivation
title: 'Przykład 3 – Położenie w układzie okresowym dla Z = 34 i Z = 38'
intro: 'Zapisz konfiguracje skrócone pierwiastków o liczbach atomowych $Z = 34$ i $Z = 38$, podaj ich bloki konfiguracyjne, numery grup i okresów oraz liczbę elektronów walencyjnych.'
parts:
  - label: 'a) Pierwiastek o Z = 34 (selen, Se)'
    task: 'Z = 34 \implies \text{konfiguracja, blok, grupa, okres}'
    idea: 'Od rdzenia argonu ($Z = 18$) rozmieść pozostałe $34 - 18 = 16$ elektronów w kolejności $4s, 3d, 4p$.'
    steps:
      - eq: '_{34}\text{Se}:\ [\text{Ar}]\,3d^{10}\,4s^2\,4p^4'
        op: 'Rozmieszczamy $2$ elektrony na $4s$, $10$ na $3d$ i pozostałe $4$ na $4p$'
      - eq: 'n_{\max} = 4 \implies \text{okres } 4.; \quad \text{ostatnia podpowłoka } 4p \implies \text{blok } p'
        op: 'Odczytujemy okres i blok konfiguracyjny'
      - eq: '\text{elektrony walencyjne } (4s^2\,4p^4) = 6 \implies \text{grupa } 10 + 6 = 16.'
        op: 'W bloku $p$ podpowłoka $3d^{10}$ jest zamknięta i nie liczy się do walencyjnych'
    final: '_{34}\text{Se}:\ \text{okres } 4.,\ \text{grupa } 16.,\ \text{blok } p,\ 6\ \text{e}^-\ \text{walencyjnych}'
  - label: 'b) Pierwiastek o Z = 38 (stront, Sr)'
    task: 'Z = 38 \implies \text{konfiguracja, blok, grupa, okres}'
    idea: 'Użyj rdzenia kryptonu ($Z = 36$), a pozostałe $2$ elektrony umieść na podpowłoce $5s$.'
    steps:
      - eq: '_{38}\text{Sr}:\ [\text{Kr}]\,5s^2'
        op: 'Zapisujemy konfigurację skróconą ($36 + 2 = 38$)'
      - eq: 'n_{\max} = 5 \implies \text{okres } 5.; \quad \text{ostatnia podpowłoka } 5s \implies \text{blok } s,\ \text{grupa } 2.'
        op: 'Odczytujemy okres, blok i numer grupy'
    final: '_{38}\text{Sr}:\ \text{okres } 5.,\ \text{grupa } 2.,\ \text{blok } s,\ 2\ \text{e}^-\ \text{walencyjne}'
```

---

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Miedź, jej jony oraz jon manganu(II)'
prompt: 'Zapisz konfiguracje skrócone i podaj liczbę elektronów niesparowanych dla drobin: a) $_{29}\text{Cu}$, b) $\text{Cu}^+$, c) $\text{Cu}^{2+}$, d) $_{25}\text{Mn}^{2+}$.'
hint: 'Pamiętaj o promocji elektronowej miedzi ($3d^{10}\,4s^1$) oraz o kolejności usuwania elektronów: zawsze najpierw $4s$, potem $3d$.'
parts:
  - label: 'a) Atom Cu (Z = 29)'
    task: '_{29}\text{Cu}'
    steps:
      - eq: '[\text{Ar}]\,3d^{10}\,4s^1 \implies 1\ \text{elektron niesparowany (na } 4s\text{)}'
        op: 'Zastosowano promocję elektronową w celu domknięcia $3d^{10}$'
    final: '[\text{Ar}]\,3d^{10}\,4s^1,\quad 1\ \text{niesparowany}'
  - label: 'b) Kation Cu⁺'
    task: '_{29}\text{Cu}^+'
    steps:
      - eq: '[\text{Ar}]\,3d^{10} \implies 0\ \text{elektronów niesparowanych}'
        op: 'Usuwamy jedyny elektron z podpowłoki $4s$'
    final: '[\text{Ar}]\,3d^{10},\quad 0\ \text{niesparowanych}'
  - label: 'c) Kation Cu²⁺'
    task: '_{29}\text{Cu}^{2+}'
    steps:
      - eq: '[\text{Ar}]\,3d^9 \implies 3d:\ [\uparrow\downarrow][\uparrow\downarrow][\uparrow\downarrow][\uparrow\downarrow][\uparrow]'
        op: 'Po usunięciu $4s^1$ zabieramy $1$ elektron z $3d^{10}$'
    final: '[\text{Ar}]\,3d^9,\quad 1\ \text{niesparowany}'
  - label: 'd) Kation Mn²⁺ (Z = 25)'
    task: '_{25}\text{Mn}^{2+}'
    steps:
      - eq: '_{25}\text{Mn}:\ [\text{Ar}]\,3d^5\,4s^2 \xrightarrow{-2\text{e}^-} [\text{Ar}]\,3d^5'
        op: 'Usuwamy oba elektrony z podpowłoki $4s$'
    final: '[\text{Ar}]\,3d^5,\quad 5\ \text{niesparowanych}'
```

```reveal
title: 'Ćwiczenie 2 – Promienie jonów izoelektronowych'
prompt: 'Uszereguj jony $\text{O}^{2-}$, $\text{F}^-$, $\text{Na}^+$, $\text{Mg}^{2+}$, $\text{Al}^{3+}$ według **malejącego** promienia jonowego i krótko uzasadnij kolejność.'
hint: 'Policz liczbę elektronów i liczbę protonów ($Z$) w każdym jonie.'
steps:
  - eq: '\text{Liczba elektronów w każdym jonie} = 10\ (\text{konfiguracja } [\text{Ne}] = 1s^2\,2s^2\,2p^6)'
    op: 'Sprawdzamy, że wszystkie pięć jonów tworzy serię izoelektronową'
  - eq: 'Z:\ \text{O}\ (8) < \text{F}\ (9) < \text{Na}\ (11) < \text{Mg}\ (12) < \text{Al}\ (13)'
    op: 'Porządkujemy jony według rosnącej liczby protonów w jądrze'
    why: 'Ta sama liczba elektronów na tych samych dwóch powłokach jest tym silniej przyciągana, im większy ładunek dodatni ma jądro.'
  - eq: 'r(\text{O}^{2-}) > r(\text{F}^-) > r(\text{Na}^+) > r(\text{Mg}^{2+}) > r(\text{Al}^{3+})'
    op: 'Odwracamy kolejność względem $Z$'
final: 'r(\text{O}^{2-}) > r(\text{F}^-) > r(\text{Na}^+) > r(\text{Mg}^{2+}) > r(\text{Al}^{3+})'
```

```reveal
title: 'Ćwiczenie 3 – Detektyw układu okresowego'
prompt: 'Pewien pierwiastek $E$ należy do 4. okresu, jego atom w stanie podstawowym ma dokładnie $2$ elektrony niesparowane, a w reakcjach z kwasami tworzy głównie kation $E^{2+}$ o konfiguracji $3d^8$. Zidentyfikuj pierwiastek $E$, podaj jego pełną konfigurację i blok konfiguracyjny.'
hint: 'Dolicz $2$ elektrony $4s^2$ z powrotem do konfiguracji kationu $E^{2+}$.'
steps:
  - eq: 'E^{2+}:\ [\text{Ar}]\,3d^8 \xrightarrow{+2\text{e}^-\ (\text{na } 4s)} E:\ [\text{Ar}]\,3d^8\,4s^2'
    op: 'Odtwarzamy konfigurację obojętnego atomu $E$'
  - eq: 'Z = 18 + 8 + 2 = 28 \implies \text{nikiel (Ni)}'
    op: 'Sumujemy elektrony i odczytujemy pierwiastek z układu okresowego'
  - eq: '_{28}\text{Ni}:\ 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^8\,4s^2,\quad 3d^8:\ [\uparrow\downarrow][\uparrow\downarrow][\uparrow\downarrow][\uparrow][\uparrow]'
    op: 'Weryfikujemy liczbę niesparowanych elektronów ($2$ – zgadza się!)'
final: 'E = {}_{28}\text{Ni}\ (\text{nikiel, grupa } 10.,\ \text{okres } 4.,\ \text{blok } d)'
```

---

## Utrwal konfiguracje i trendy

```match
title: 'Dopasuj drobinę do jej konfiguracji skróconej'
pairs:
  - left: '$_{24}\text{Cr}$ (atom)'
    right: '$[\text{Ar}]\,3d^5\,4s^1$'
  - left: '$_{29}\text{Cu}$ (atom)'
    right: '$[\text{Ar}]\,3d^{10}\,4s^1$'
  - left: '$_{26}\text{Fe}^{2+}$'
    right: '$[\text{Ar}]\,3d^6$'
  - left: '$_{26}\text{Fe}^{3+}$'
    right: '$[\text{Ar}]\,3d^5$'
  - left: '$_{29}\text{Cu}^{2+}$'
    right: '$[\text{Ar}]\,3d^9$'
  - left: '$_{35}\text{Br}^-$'
    right: '$[\text{Kr}]$'
```

```order
title: 'Promienie drobin izoelektronowych (18 elektronów)'
task: 'Ułóż drobiny od **najmniejszego** do **największego** promienia.'
items:
  - '$\text{Ca}^{2+}$ ($Z = 20$)'
  - '$\text{K}^+$ ($Z = 19$)'
  - '$\text{Cl}^-$ ($Z = 17$)'
  - '$\text{S}^{2-}$ ($Z = 16$)'
```

---

## Sprawdź się

```quiz
title: 'Sprawdź się – konfiguracje do Z = 38, bloki i trendy'
questions:
  - question: 'Który zapis poprawnie przedstawia konfigurację elektronową kationu żelaza(II) $_{26}\text{Fe}^{2+}$ w stanie podstawowym?'
    options:
      - text: '$[\text{Ar}]\,3d^4\,4s^2$'
        feedback: 'Błąd maturalny nr 1! Z atomów bloku $d$ najpierw usuwamy elektrony z najbardziej zewnętrznej podpowłoki $4s$, a dopiero potem z $3d$.'
      - text: '$[\text{Ar}]\,3d^6$'
        correct: true
      - text: '$[\text{Ar}]\,3d^5\,4s^1$'
        feedback: 'To konfiguracja obojętnego atomu chromu ($24\ \text{e}^-$), ale w kationie $\text{Fe}^{2+}$ podpowłoka $4s$ jest już całkowicie pusta.'
      - text: '$[\text{Ar}]\,3d^6\,4s^2$'
        feedback: 'To konfiguracja obojętnego atomu żelaza ($26\ \text{e}^-$), a nie jonu $\text{Fe}^{2+}$ ($24\ \text{e}^-$).'
    explanation: 'Atom żelaza ma konfigurację $[\text{Ar}]\,3d^6\,4s^2$. Podczas jonizacji do $\text{Fe}^{2+}$ odrywane są w pierwszej kolejności dwa elektrony z powłoki o wyższym numerze ($4s^2$), więc pozostaje $[\text{Ar}]\,3d^6$.'
  - question: 'Ile elektronów niesparowanych znajduje się w atomie chromu ($Z = 24$) oraz w atomie miedzi ($Z = 29$) w stanie podstawowym?'
    options:
      - text: 'W chromie $4$, w miedzi $1$.'
        feedback: 'Cztery niesparowane elektrony miałby chrom bez promocji elektronowej ($3d^4\,4s^2$). Z promocją jest ich więcej!'
      - text: 'W chromie $6$, w miedzi $1$.'
        correct: true
      - text: 'W chromie $5$, w miedzi $0$.'
        feedback: 'Nie zapominaj o niesparowanym elektronie na podpowłoce $4s^1$ w obu tych atomach!'
      - text: 'W chromie $6$, w miedzi $2$.'
        feedback: 'W miedzi podpowłoka $3d^{10}$ jest w całości sparowana, więc niesparowany jest tylko jeden elektron na $4s^1$.'
    explanation: 'Chrom ($[\text{Ar}]\,3d^5\,4s^1$) ma $5 + 1 = 6$ elektronów niesparowanych, a miedź ($[\text{Ar}]\,3d^{10}\,4s^1$) ma $0 + 1 = 1$ elektron niesparowany.'
  - question: 'Do jakiego bloku konfiguracyjnego, okresu i grupy należy pierwiastek o konfiguracji $[\text{Ar}]\,3d^{10}\,4s^2\,4p^3$?'
    options:
      - text: 'Blok $d$, okres $4.$, grupa $15.$'
        feedback: 'O bloku decyduje podpowłoka zapełniana jako ostatnia wg reguły $n + l$ – tutaj jest to $4p$, a nie $3d$.'
      - text: 'Blok $p$, okres $4.$, grupa $15.$'
        correct: true
      - text: 'Blok $p$, okres $3.$, grupa $13.$'
        feedback: 'Najwyższa główna liczba kwantowa to $n = 4$ (4. okres), a liczba elektronów walencyjnych wynosi $2 + 3 = 5$ (grupa $15.$).'
      - text: 'Blok $p$, okres $4.$, grupa $5.$'
        feedback: 'Grupa $5.$ należy do bloku $d$ (wanad); dla bloku $p$ do liczby elektronów walencyjnych dodajemy $10$.'
    explanation: 'Konfiguracja $[\text{Ar}]\,3d^{10}\,4s^2\,4p^3$ ($Z = 33$, arsen $\text{As}$) ma $n_{\max} = 4$ (okres $4.$), ostatnią obsadzaną podpowłokę $4p$ (blok $p$) i $5$ elektronów walencyjnych $4s^2\,4p^3$ (grupa $15.$).'
  - question: 'Który szereg poprawnie porównuje pierwsze energie jonizacji $E_{j1}$ wybranych pierwiastków?'
    options:
      - text: '$E_{j1}(\text{K}) > E_{j1}(\text{Na}) > E_{j1}(\text{Li})$'
        feedback: 'W dół grupy promień atomowy rośnie, więc elektron walencyjny jest coraz słabiej przyciągany i energia jonizacji maleje.'
      - text: '$E_{j1}(\text{Li}) > E_{j1}(\text{Na}) > E_{j1}(\text{K})$'
        correct: true
      - text: '$E_{j1}(\text{Na}) > E_{j1}(\text{Mg}) > E_{j1}(\text{Cl})$'
        feedback: 'W okresie od lewej do prawej rośnie ładunek jądra przy tej samej liczbie powłok, więc energia jonizacji rośnie, a nie maleje.'
      - text: '$E_{j1}(\text{O}) > E_{j1}(\text{N})$'
        feedback: 'To znany wyjątek w 2. okresie: połowicznie zapełniona podpowłoka $2p^3$ azotu jest trwalsza niż $2p^4$ tlenu, więc $E_{j1}(\text{N}) > E_{j1}(\text{O})$.'
    explanation: 'W grupie 1. od litu do potasu przybywa powłok elektronowych, rośnie promień atomowy i ekranowanie jądra, dlatego pierwsza energia jonizacji maleje: $\text{Li} > \text{Na} > \text{K}$ (a reaktywność wobec wody rośnie w odwrotnym kierunku).'
  - question: 'Która para drobin jest **izoelektronowa** i ma poprawnie wskazany większy promień?'
    options:
      - text: '$\text{K}^+$ i $\text{Cl}^-$; większy promień ma $\text{K}^+$'
        feedback: 'Oba jony mają $18$ elektronów, ale potas ma więcej protonów ($19 > 17$), więc silniej ściąga chmurę i $\text{K}^+$ jest **mniejszy** od $\text{Cl}^-$.'
      - text: '$\text{K}^+$ i $\text{Cl}^-$; większy promień ma $\text{Cl}^-$'
        correct: true
      - text: '$\text{Fe}^{2+}$ i $\text{Fe}^{3+}$; większy promień ma $\text{Fe}^{2+}$'
        feedback: '$\text{Fe}^{2+}$ ($24\ \text{e}^-$) i $\text{Fe}^{3+}$ ($23\ \text{e}^-$) nie są izoelektronowe, choć rzeczywiście $r(\text{Fe}^{2+}) > r(\text{Fe}^{3+})$.'
      - text: '$\text{Na}^+$ i $\text{Cl}^-$; większy promień ma $\text{Cl}^-$'
        feedback: '$\text{Na}^+$ ma $10$ elektronów ($[\text{Ne}]$), a $\text{Cl}^-$ ma $18$ elektronów ($[\text{Ar}]$) – nie są to jony izoelektronowe.'
    explanation: 'Jony $\text{K}^+$ ($Z = 19$) i $\text{Cl}^-$ ($Z = 17$) mają po $18$ elektronów ($[\text{Ar}]$). Mniejszy ładunek jądra chloru słabiej przyciąga tę samą chmurę elektronową, stąd $r(\text{Cl}^-) > r(\text{K}^+)$.'
```

---

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Konfiguracje do $Z = 38$** zapisujemy w wersji pełnej, skróconej (z rdzeniami $[\text{He}]$, $[\text{Ne}]$, $[\text{Ar}]$, $[\text{Kr}]$) lub klatkowej; dwa obowiązkowe wyjątki z **promocją elektronową** to $_{24}\text{Cr}$ ($[\text{Ar}]\,3d^5\,4s^1$, $6$ niesparowanych) i $_{29}\text{Cu}$ ($[\text{Ar}]\,3d^{10}\,4s^1$, $1$ niesparowany).
  - **Kationy bloku $d$** powstają zawsze przez usunięcie najpierw elektronów z podpowłoki **$4s$**, a dopiero potem z **$3d$** (np. $\text{Fe}^{2+}$: $[\text{Ar}]\,3d^6$, $\text{Fe}^{3+}$: $[\text{Ar}]\,3d^5$, $\text{Cu}^{2+}$: $[\text{Ar}]\,3d^9$, $\text{Cr}^{3+}$: $[\text{Ar}]\,3d^3$).
  - **Bloki konfiguracyjne** $s$, $p$, $d$ wynikają z rodzaju ostatniej zapełnianej podpowłoki; największe $n$ wyznacza numer okresu.
  - **Promień atomowy** maleje w okresie w prawo i rośnie w grupie w dół; w seriach **izoelektronowych** promień maleje ze wzrostem liczby protonów $Z$.
  - **Pierwsza energia jonizacji** rośnie w okresie w prawo i maleje w grupie w dół, co bezpośrednio wyjaśnia wzrost aktywności metali w dół grupy ($\text{Li} < \text{Na} < \text{K}$) i jej spadek wzdłuż okresu ($\text{Na} > \text{Mg} > \text{Al}$).
```
