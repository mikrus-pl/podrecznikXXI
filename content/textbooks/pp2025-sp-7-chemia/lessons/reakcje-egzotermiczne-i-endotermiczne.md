---
title: "Reakcje egzotermiczne i endotermiczne"
requirements: ["III.3"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz po zmianie temperatury, czy reakcja oddaje energię otoczeniu, czy ją pobiera,'
  - 'odróżnisz reakcję egzotermiczną od endotermicznej i podasz po kilka przykładów każdej z nich,'
  - 'wyjaśnisz, skąd bierze się efekt energetyczny reakcji – rozrywanie i tworzenie wiązań,'
  - 'zaplanujesz pomiar temperatury tak, żeby wynik dotyczył reakcji, a nie rozpuszczania.'
keywords: [reakcja egzotermiczna, reakcja endotermiczna, energia, ciepło, temperatura, tlenek wapnia, soda oczyszczona, fotosynteza, spalanie]
---

## Ogrzewacz w kieszeni

W sklepach sportowych kupisz ogrzewacze do rąk: małe woreczki z ciemnym proszkiem. Po wyjęciu z opakowania i potrząśnięciu woreczek robi się ciepły i grzeje kilka godzin. Nie ma w nim baterii ani ognia.

W proszku jest drobne żelazo. Gdy do woreczka dostaje się powietrze, żelazo bardzo szybko reaguje z tlenem – w gruncie rzeczy rdzewieje. Ta reakcja oddaje energię w postaci ciepła.

Są też reakcje, które działają odwrotnie: zabierają ciepło z otoczenia. Na tej lekcji zmierzysz temperaturę podczas dwóch reakcji i zobaczysz obie sytuacje.

## Doświadczenie: termometr w zlewce

**Problem badawczy:** Jak zmienia się temperatura mieszaniny podczas reakcji (a) tlenku wapnia z wodą, (b) sody oczyszczonej z kwasem cytrynowym?

**Hipoteza:** Podczas reakcji temperatura się zmienia – w jednej reakcji rośnie, w drugiej spada.

**Potrzebne materiały:** trzy zlewki, termometr (najlepiej elektroniczny), cylinder miarowy, waga, bagietka; ok. $5\ \text{g}$ tlenku wapnia (wapna palonego), ok. $5\ \text{g}$ sody oczyszczonej, ok. $5\ \text{g}$ kwasu cytrynowego, woda.

```callout
kind: uwaga
title: Bezpieczeństwo
text: 'Tlenek wapnia działa żrąco – może trwale uszkodzić oczy. Próbę (a) wykonuje nauczyciel w okularach i rękawicach ochronnych; uczniowie obserwują z odległości. Próbę (b) wykonujesz samodzielnie w okularach ochronnych. Soda i kwas cytrynowy są bezpieczne, ale w pracowni niczego nie bierzemy do ust.'
```

**Przebieg:**

1. **Próba (a):** do zlewki wlej $50\ \text{cm}^3$ wody i zmierz jej temperaturę. Nauczyciel wsypuje tlenek wapnia i miesza bagietką. Odczytuj temperaturę co pół minuty.
2. **Próba (b):** w jednej zlewce rozpuść sodę w $25\ \text{cm}^3$ wody, w drugiej – kwas cytrynowy w $25\ \text{cm}^3$ wody. Poczekaj, aż oba roztwory będą miały temperaturę pokoju (sprawdź to termometrem). Potem wlej jeden roztwór do drugiego i odczytuj temperaturę.

Dlaczego w próbie (b) rozpuszczamy substancje osobno i czekamy? Samo rozpuszczanie sody i kwasu cytrynowego lekko ochładza wodę. Chcesz zmierzyć efekt **reakcji**, a nie rozpuszczania. Dlatego reakcję zaczynasz dopiero wtedy, gdy oba roztwory wrócą do temperatury pokoju.

```scene
model: chemia/egzo-i-endo
title: Temperatura podczas dwóch reakcji
caption: 'Przyciskiem w scenie zaczynasz reakcję. Liczby to przykładowy pomiar (ok. 50 cm³ wody). Limonkowe strzałki pokazują, w którą stronę płynie energia. Poziomy energii na wykresie są umowne, bez skali.'
height: 470
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: wapno
    options: [{ value: wapno, label: 'tlenek wapnia + woda' }, { value: soda, label: 'soda + kwas cytrynowy' }]
  - { id: wykres, label: Poziomy energii, type: toggle, value: false }
steps:
  - title: Przed reakcją
    text: 'Woda ma $20\ ^\circ\text{C}$. Na dno zlewki trafiają białe grudki tlenku wapnia. Naciśnij **Wsyp** i patrz na termometr.'
    state: { reakcja: wapno, wykres: false }
    focus: termometr
  - title: Robi się gorąco
    text: 'Grudki zamieniają się w białą zawiesinę, a temperatura rośnie do ok. $45\ ^\circ\text{C}$. Zlewka jest ciepła w dotyku: energia przepływa z niej do otoczenia.'
    state: { reakcja: wapno, wykres: false, gotowe: true }
    focus: strzalki
  - title: Dwa roztwory
    text: 'Roztwory sody i kwasu cytrynowego mają po $21\ ^\circ\text{C}$. Naciśnij **Zmieszaj**.'
    state: { reakcja: soda, wykres: false }
  - title: Robi się chłodniej
    text: 'Pojawiają się pęcherzyki tlenku węgla(IV), a temperatura spada do ok. $16\ ^\circ\text{C}$. Reakcja zabiera energię z otoczenia – z wody w zlewce, a potem z powietrza i z dłoni.'
    state: { reakcja: soda, wykres: false, gotowe: true }
    focus: strzalki
  - title: Energia substratów i produktów
    text: 'W pierwszej reakcji produkty mają mniej energii niż substraty. Różnica wychodzi do otoczenia jako ciepło.'
    state: { reakcja: wapno, wykres: true, gotowe: true }
    focus: wykres
  - title: Odwrotnie
    text: 'W drugiej reakcji produkty mają więcej energii niż substraty. Brakującą energię reakcja pobiera z otoczenia.'
    state: { reakcja: soda, wykres: true, gotowe: true }
    focus: wykres
parts:
  - id: zlewka
    name: Zlewka z reagującymi substancjami
    text: 'Tu zachodzi reakcja. Zlewka i jej zawartość to układ, a wszystko wokół – otoczenie.'
  - id: termometr
    name: Termometr
    text: 'Pokazuje, czy energia płynie z reakcji do otoczenia (temperatura rośnie), czy z otoczenia do reakcji (temperatura spada).'
  - id: strzalki
    name: Przepływ energii
    text: 'Strzałki na zewnątrz – energia oddana otoczeniu. Strzałki do środka – energia pobrana z otoczenia.'
  - id: odczyt
    name: Odczyt temperatury
    text: 'Temperatura na początku, w tej chwili i jej zmiana.'
  - id: wykres
    name: Poziomy energii
    text: 'Energia substratów i produktów. Różnica między nimi to energia oddana albo pobrana.'
```

**Obserwacje:**

| Próba | Temperatura na początku | Temperatura po reakcji | Inne obserwacje |
|---|---|---|---|
| (a) tlenek wapnia + woda | $20\ ^\circ\text{C}$ | ok. $45\ ^\circ\text{C}$ | grudki znikają, powstaje biała zawiesina |
| (b) soda + kwas cytrynowy | $21\ ^\circ\text{C}$ | ok. $16\ ^\circ\text{C}$ | pęcherzyki gazu (tlenku węgla(IV)) |

**Wniosek:** Reakcja (a) oddaje energię otoczeniu, a reakcja (b) pobiera ją z otoczenia. Hipoteza się potwierdziła.

Twoje liczby mogą wyjść inne – to zależy od ilości substancji i wody. Jeśli temperatura prawie się nie zmienia, sprawdź, czy termometr jest zanurzony w cieczy, czy odczyt nie jest zbyt późny i czy substancji nie było za mało.

## Dwa rodzaje reakcji

```callout
kind: definicja
title: Reakcja egzotermiczna i endotermiczna
text: '**Reakcja egzotermiczna** oddaje energię do otoczenia – najczęściej jako ciepło, czasem także jako światło. Otoczenie się ogrzewa. **Reakcja endotermiczna** pobiera energię z otoczenia: ciepło, światło albo energię elektryczną. Otoczenie się ochładza albo trzeba energię stale dostarczać.'
```

Nazwy łatwo zapamiętać: greckie *exo* znaczy „na zewnątrz”, a *endo* – „do wewnątrz”.

| Reakcje egzotermiczne | Reakcje endotermiczne |
|---|---|
| spalanie węgla, drewna, gazu ziemnego, świecy | fotosynteza (pobiera energię światła) |
| oddychanie komórkowe w naszym organizmie | rozkład wapienia w wysokiej temperaturze: $\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$ |
| reakcja tlenku wapnia z wodą: $\text{CaO} + \text{H}_2\text{O} \to \text{Ca(OH)}_2$ | rozkład wody prądem elektrycznym: $2\,\text{H}_2\text{O} \to 2\,\text{H}_2 + \text{O}_2$ |
| reakcja żelaza z siarką: $\text{Fe} + \text{S} \to \text{FeS}$ | rozkład sody oczyszczonej podczas pieczenia ciasta |
| rdzewienie żelaza w ogrzewaczu do rąk | reakcja sody z kwasem cytrynowym w roztworze |

## Skąd ta energia?

Każda reakcja to przebudowa drobin: wiązania w substratach pękają, a w produktach powstają nowe. Oba te kroki wiążą się z energią.

```steps
title: Rozerwać i połączyć
steps:
  - title: Rozerwanie kosztuje
    text: 'Żeby rozerwać wiązanie między atomami, trzeba dostarczyć energii – tak jak trzeba użyć siły, żeby rozdzielić dwa magnesy.'
  - title: Połączenie oddaje
    text: 'Gdy atomy łączą się w nowe wiązania, energia się uwalnia – jak przy magnesach, które same do siebie przyskakują.'
  - title: Bilans – egzo
    text: 'Jeśli przy tworzeniu nowych wiązań uwalnia się więcej energii, niż trzeba było zużyć na rozerwanie starych, nadwyżka wychodzi do otoczenia. Reakcja jest egzotermiczna.'
  - title: Bilans – endo
    text: 'Jeśli rozerwanie starych wiązań kosztuje więcej, niż oddaje tworzenie nowych, brakującą energię reakcja zabiera z otoczenia. Reakcja jest endotermiczna.'
done: Rozumiem
```

## Uwaga na zapałkę

Papier trzeba podpalić zapałką, a mieszaninę żelaza z siarką – ogrzać palnikiem. Czy to znaczy, że te reakcje są endotermiczne? Nie. Energia z zapałki czy palnika jest potrzebna tylko na **rozpoczęcie** reakcji.

Gdy reakcja egzotermiczna się zacznie, sama wydziela tyle ciepła, że podtrzymuje się dalej. Papier płonie, choć zapałka już zgasła. Mieszanina żelaza z siarką żarzy się do końca po odsunięciu palnika.

Reakcja endotermiczna działa tylko tak długo, jak długo dostarczasz energii. Rozkład wapienia ustaje, gdy piec stygnie. Rozkład wody zatrzymuje się po wyłączeniu prądu. Fotosynteza nie zachodzi w ciemności.

```callout
kind: zapamietaj
title: Proste sprawdzenie
text: 'Odsuń źródło energii (palnik, prąd, światło). Jeśli reakcja trwa dalej i otoczenie się ogrzewa – jest egzotermiczna. Jeśli reakcja się zatrzymuje – zwykle jest endotermiczna. (Wyjątkiem są niektóre powolne reakcje egzotermiczne, które też trzeba stale ogrzewać.)'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – rozpoznaj rodzaj reakcji
prompt: 'Zdecyduj, czy reakcja jest egzotermiczna, czy endotermiczna, i uzasadnij: a) spalanie gazu ziemnego w kuchence, b) otrzymywanie wapna palonego przez prażenie wapienia w piecu, c) Mateusz wrzucił wiórki magnezu do kwasu i probówka zrobiła się ciepła.'
hint: 'Zastanów się, czy energia jest oddawana do otoczenia, czy trzeba ją stale dostarczać.'
answer: |
  a) **Egzotermiczna.** Płomień grzeje garnek – energia wychodzi do otoczenia jako ciepło i światło.

  b) **Endotermiczna.** Wapień rozkłada się tylko w bardzo wysokiej temperaturze. Gdy piec stygnie, rozkład się zatrzymuje.

  c) **Egzotermiczna.** Probówka się ogrzała, czyli reakcja oddała energię otoczeniu.
```

```reveal
title: Zadanie 2 – zaplanuj pomiar
prompt: 'Kasia chce sprawdzić, czy reakcja octu z sodą oczyszczoną jest egzotermiczna, czy endotermiczna. Ma termometr, dwie zlewki, ocet, sodę i wodę. Opisz, jak powinna przeprowadzić doświadczenie, żeby wynik był wiarygodny.'
hint: 'Pomyśl o tym, co może zmienić temperaturę poza samą reakcją.'
answer: 'Kasia powinna najpierw rozpuścić sodę w wodzie i poczekać, aż roztwór będzie miał temperaturę pokoju. Ocet też powinien mieć temperaturę pokoju – zmierzy ją przed doświadczeniem. Potem wleje ocet do roztworu sody i będzie odczytywać temperaturę co kilkanaście sekund. Jeśli temperatura spadnie, reakcja jest endotermiczna. Warto powtórzyć pomiar z tymi samymi ilościami substancji.'
```

## Sprawdź się

```quiz
title: Reakcje egzotermiczne i endotermiczne
questions:
  - question: 'Po zmieszaniu dwóch roztworów temperatura w probówce wzrosła z $20\ ^\circ\text{C}$ do $32\ ^\circ\text{C}$. Jaka to reakcja?'
    options:
      - text: 'egzotermiczna – oddaje energię otoczeniu'
        correct: true
      - text: 'endotermiczna – pobiera energię z otoczenia'
        feedback: 'Przy reakcji endotermicznej temperatura otoczenia spada, a tu wzrosła.'
      - text: 'to nie jest reakcja, bo nie widać płomienia'
        feedback: 'Reakcja egzotermiczna nie musi dawać płomienia. Wystarczy, że oddaje ciepło.'
  - question: 'Która reakcja jest endotermiczna?'
    options:
      - text: 'fotosynteza'
        correct: true
      - text: 'spalanie drewna'
        feedback: 'Spalanie oddaje dużo ciepła i światła – jest egzotermiczne.'
      - text: 'oddychanie komórkowe'
        feedback: 'Oddychanie uwalnia energię z glukozy – jest egzotermiczne.'
      - text: 'reakcja tlenku wapnia z wodą'
        feedback: 'Ta reakcja wyraźnie ogrzewa wodę – jest egzotermiczna.'
    explanation: 'Fotosynteza zachodzi tylko wtedy, gdy roślina pobiera energię światła. W ciemności ustaje.'
  - question: 'Węgiel trzeba podpalić, żeby zaczął się palić. Dlaczego spalanie węgla jest jednak reakcją egzotermiczną?'
    options:
      - text: 'Energia z zapałki jest potrzebna tylko na start; potem reakcja sama oddaje dużo ciepła i trwa dalej.'
        correct: true
      - text: 'Zapałka oddaje więcej ciepła niż spalany węgiel.'
        feedback: 'Odwrotnie: zapałka daje tylko odrobinę energii na start, a spalanie węgla – dużo więcej.'
      - text: 'Każda reakcja z ogniem jest egzotermiczna, niezależnie od bilansu energii.'
        feedback: 'O rodzaju reakcji decyduje bilans energii, a nie sam ogień.'
  - question: 'Dlaczego reakcja tlenku wapnia z wodą oddaje ciepło?'
    options:
      - text: 'Przy tworzeniu nowych wiązań uwalnia się więcej energii, niż zużyto na rozerwanie starych.'
        correct: true
      - text: 'Woda zawsze się ogrzewa, gdy coś do niej wsypiemy.'
        feedback: 'Nie zawsze – w reakcji sody z kwasem cytrynowym temperatura spadła.'
      - text: 'Tlenek wapnia był wcześniej ogrzany.'
        feedback: 'Tlenek wapnia ma temperaturę pokoju. Ciepło pochodzi z samej reakcji.'
      - text: 'Rozrywanie wiązań oddaje energię.'
        feedback: 'Rozrywanie wiązań energię pochłania. Uwalnia się ona przy tworzeniu nowych wiązań.'
  - question: 'Elektroliza wody zachodzi tylko wtedy, gdy płynie prąd. Po wyłączeniu prądu ustaje. O czym to świadczy?'
    options:
      - text: 'Rozkład wody jest reakcją endotermiczną.'
        correct: true
      - text: 'Rozkład wody jest reakcją egzotermiczną.'
        feedback: 'Reakcja egzotermiczna po rozpoczęciu podtrzymywałaby się sama.'
      - text: 'Prąd jest katalizatorem tej reakcji.'
        feedback: 'Katalizator przyspiesza reakcję, ale nie dostarcza jej energii. Tu prąd jest źródłem energii.'
```

## Podsumowanie

- **Reakcja egzotermiczna** oddaje energię do otoczenia (np. spalanie, oddychanie, tlenek wapnia z wodą, żelazo z siarką). Otoczenie się ogrzewa.
- **Reakcja endotermiczna** pobiera energię z otoczenia (np. fotosynteza, rozkład wapienia, rozkład wody prądem, soda z kwasem cytrynowym). Otoczenie się ochładza albo energię trzeba stale dostarczać.
- Efekt energetyczny wynika z bilansu: rozrywanie wiązań energię pochłania, a tworzenie nowych – oddaje.
- Wiele reakcji egzotermicznych trzeba zapoczątkować (zapałka, palnik), ale potem trwają same. Reakcja endotermiczna ustaje, gdy przestajesz dostarczać energii.
