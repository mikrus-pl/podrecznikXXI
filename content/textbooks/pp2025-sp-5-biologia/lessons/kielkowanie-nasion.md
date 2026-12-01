---
title: "Doświadczenie: co jest potrzebne do kiełkowania nasion?"
requirements: ["II.4.4.d"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz doświadczenie z próbą kontrolną i próbą badawczą,'
  - 'sprawdzisz, jak woda, światło i temperatura wpływają na kiełkowanie fasoli,'
  - 'zapiszesz obserwacje w tabeli i sformułujesz wnioski,'
  - 'wyjaśnisz, co zrobić, gdy wynik wyjdzie inaczej niż hipoteza.'
keywords: [nasiono, zarodek, liścienie, kiełkowanie, siewka, problem badawczy, hipoteza, próba kontrolna, próba badawcza, obserwacje, wniosek, woda, temperatura, światło]
---

## Fasola w szufladzie

Torebka fasoli może leżeć w kuchennej szufladzie przez rok i nic się z nią nie stanie. Te same nasiona, wsadzone wiosną do mokrej ziemi, po kilku dniach wypuszczają korzonki.

Czego brakowało w szufladzie: wody, światła czy ciepła? Zamiast zgadywać, sprawdzimy to doświadczeniem.

## Co jest w nasieniu?

```steps
title: 'Nasiono fasoli od środka'
steps:
  - title: 'Łupina'
    text: 'Z zewnątrz nasiono okrywa twarda **łupina nasienna**. Chroni wnętrze przed wyschnięciem i uszkodzeniem.'
  - title: 'Zarodek'
    text: 'W środku jest **zarodek** – maleńka roślinka. Ma korzonek, łodyżkę i pączek z pierwszymi liśćmi.'
  - title: 'Zapasy'
    text: 'Większą część nasienia fasoli zajmują dwa grube **liścienie**. Są w nich zapasy pokarmu dla zarodka.'
  - title: 'Sen nasienia'
    text: 'Suche nasiono ma bardzo mało wody. Czynności życiowe prawie się w nim zatrzymują – nasiono czeka na dobre warunki.'
done: 'Rozumiem'
```

```callout
kind: definicja
title: 'Kiełkowanie'
text: '**Kiełkowanie** to początek wzrostu zarodka. Nasiono pobiera wodę i pęcznieje, łupina pęka, wyrasta korzonek, a potem łodyżka z liśćmi. Powstaje **siewka** – młoda roślina.'
```

## Plan doświadczenia

Zbadamy trzy czynniki: wodę, światło i temperaturę. W każdym porównaniu dwie szalki różnią się **tylko jednym** czynnikiem. Wszystko inne – rodzaj nasion, ich liczba, wata, pora sprawdzania – jest takie samo.

**Problem badawczy:** Czy woda, światło i temperatura wpływają na kiełkowanie nasion fasoli?

**Hipotezy** (przykładowe – możesz mieć inne):

1. Nasiona fasoli kiełkują tylko wtedy, gdy mają wodę.
2. Do kiełkowania nasion potrzebne jest światło.
3. W niskiej temperaturze nasiona fasoli nie kiełkują.

| szalka | woda | temperatura | światło | po co ta szalka? |
|---|---|---|---|---|
| A | mokra wata | pokojowa (ok. 22 °C) | parapet | próba kontrolna dla wody i światła |
| B | sucha wata | pokojowa | parapet | próba badawcza – brak wody |
| C | mokra wata | pokojowa | ciemna szafka | próba badawcza – brak światła; kontrolna dla temperatury |
| D | mokra wata | lodówka (ok. 4 °C) | ciemno | próba badawcza – zimno |

```callout
kind: wskazowka
title: 'Dlaczego szalkę D porównujemy z C, a nie z A?'
text: 'W lodówce jest ciemno. Szalka D różni się od A aż dwoma czynnikami: temperaturą i światłem. Nie wiedzielibyśmy, który zadziałał. Szalka C też stoi w ciemności, więc od D różni się tylko temperaturą.'
```

**Materiały:** 4 szalki Petriego (albo spodki lub płaskie pojemniki), wata lub ręczniki papierowe, 40 nasion fasoli z kuchni (po 10 na szalkę), woda, termometr, flamaster, zeszyt.

```callout
kind: uwaga
title: 'Bezpiecznie'
text: 'Nie jedz nasion – surowa fasola może wywołać zatrucie. Nie używaj kolorowych nasion ze sklepu ogrodniczego – bywają pokryte środkami chemicznymi. Szalkę do lodówki wstaw w woreczku i za zgodą dorosłych. Po pracy umyj ręce.'
```

```steps
title: 'Przebieg doświadczenia'
steps:
  - text: 'Podpisz szalki literami A, B, C i D. Na dno każdej połóż warstwę waty.'
  - text: 'Zwilż watę w szalkach A, C i D. Ma być mokra, ale nasiona nie mogą pływać – potrzebują też powietrza. Watę w szalce B zostaw suchą.'
  - text: 'Na każdą szalkę połóż po 10 nasion fasoli.'
  - text: 'Szalki A i B postaw na parapecie, ale nie w pełnym słońcu. Szalkę C wstaw do szafki w tym samym pokoju. Szalkę D – do lodówki. Zmierz termometrem temperaturę w pokoju i w lodówce.'
  - text: 'Przez 7 dni codziennie o tej samej porze oglądaj nasiona. Policz, ile z nich ma już korzonek. Jeśli trzeba, dolej tyle samo wody do szalek A, C i D.'
  - text: 'Zapisuj wyniki w tabeli. Opisz też wygląd siewek: kolor, długość łodyżki, liście.'
done: 'Gotowe do pracy'
```

## Wirtualne doświadczenie

Prawdziwe doświadczenie trwa tydzień. Tu możesz przewinąć czas i zobaczyć, czego się spodziewać.

```scene
model: biologia/nasiona-podroz-i-kielkowanie
title: 'Cztery szalki z fasolą'
caption: 'Na rysunku są po trzy nasiona na szalce – w prawdziwym doświadczeniu weź po dziesięć. Tempo wzrostu jest przybliżone i zależy od odmiany fasoli i temperatury.'
height: 520
start: steps
markers: false
params: { widok: doswiadczenie, dzien: 0, czynnik: wszystko }
controls:
  - { id: dzien, label: Dzień, type: slider, min: 0, max: 7, step: 1, value: 0 }
  - id: czynnik
    label: Porównaj
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie szalki }
      - { value: woda, label: woda (A–B) }
      - { value: swiatlo, label: światło (A–C) }
      - { value: temperatura, label: temperatura (C–D) }
steps:
  - title: Dzień 0
    text: 'Na początku wszystkie nasiona są suche i małe. Szalki różnią się tylko warunkami.'
    state: { dzien: 0, czynnik: wszystko }
  - title: Dzień 1 – pęcznienie
    text: 'Nasiona na mokrej wacie pobrały wodę i **napęczniały** – są wyraźnie większe. Także te w lodówce. Nasiona w suchej szalce B nie zmieniły się.'
    state: { dzien: 1, czynnik: wszystko }
  - title: Dzień 3 – korzonki
    text: 'W szalkach A i C z nasion wyrastają białe **korzonki**. W szalkach B i D nic się nie dzieje.'
    state: { dzien: 3, czynnik: wszystko }
  - title: Woda
    text: 'Porównaj A (kontrolna) i B (badawcza). Różnią się tylko wodą. Bez wody nasiona nie kiełkują.'
    state: { dzien: 7, czynnik: woda }
  - title: Światło
    text: 'Porównaj A i C. Różnią się tylko światłem. Nasiona w ciemności też wykiełkowały. Ich siewki są jednak blade, żółtawe i wyciągnięte.'
    state: { dzien: 7, czynnik: swiatlo }
  - title: Temperatura
    text: 'Porównaj C (kontrolna) i D (badawcza). Obie są w ciemności, różnią się tylko temperaturą. W zimnie nasiona napęczniały, ale nie wykiełkowały.'
    state: { dzien: 7, czynnik: temperatura }
  - title: Twoja kolej
    text: 'Kliknij w scenie „Kolejne dni” i obserwuj wszystkie szalki dzień po dniu. Potem wybierz pod sceną jedno porównanie.'
    state: { dzien: 0, czynnik: wszystko }
parts:
  - id: szalka-a
    name: Szalka A
    text: 'Mokra wata, temperatura pokojowa, światło. Próba kontrolna dla wody i światła.'
  - id: szalka-b
    name: Szalka B
    text: 'Sucha wata, temperatura pokojowa, światło. Sprawdza, czy potrzebna jest woda.'
  - id: szalka-c
    name: Szalka C
    text: 'Mokra wata, temperatura pokojowa, ciemność. Sprawdza, czy potrzebne jest światło.'
  - id: szalka-d
    name: Szalka D
    text: 'Mokra wata, zimno i ciemność w lodówce. Sprawdza, czy potrzebna jest odpowiednia temperatura.'
  - id: licznik
    name: Dzień doświadczenia
    text: 'Ile dni minęło od założenia doświadczenia.'
```

## Wyniki i wnioski

Tak mogą wyglądać wyniki prawdziwego doświadczenia z 10 nasionami na szalce.

| szalka | nasiona z korzonkiem po 2 dniach | po 4 dniach | po 7 dniach | wygląd siewek po 7 dniach |
|---|---|---|---|---|
| A – woda, ciepło, światło | 2 | 9 | 9 | zielone łodyżki i liście |
| B – sucho | 0 | 0 | 0 | nasiona bez zmian |
| C – woda, ciepło, ciemno | 3 | 9 | 10 | blade, żółtawe, długie łodyżki |
| D – woda, zimno, ciemno | 0 | 0 | 0 | nasiona napęczniałe, bez korzonków |

```reveal
title: 'Wniosek 1 – woda'
prompt: 'Porównaj szalki A i B. Czy hipoteza 1 się potwierdziła? Wyjaśnij, po co nasieniu woda.'
hint: 'Co działo się z nasionami na mokrej wacie już pierwszego dnia?'
answer: 'Tak. Bez wody nasiona nie kiełkują. Woda sprawia, że nasiono pęcznieje, a w jego komórkach zaczynają się przemiany: zapasy z liścieni zamieniają się w cukry, z których zarodek bierze energię i budulec do wzrostu.'
```

```reveal
title: 'Wniosek 2 – światło'
prompt: 'Porównaj szalki A i C. Czy hipoteza 2 się potwierdziła? Dlaczego siewki z szafki są blade?'
hint: 'Skąd zarodek bierze pokarm, zanim wyrosną mu zielone liście?'
answer: 'Nie – hipoteza 2 się **nie potwierdziła**. Nasiona fasoli kiełkują także w ciemności, bo zarodek korzysta z zapasów w liścieniach, a nie z fotosyntezy. Światło jest potrzebne później: bez niego w liściach nie powstaje zielony chlorofil, więc siewki są blade i wyciągają się w górę, szukając światła. Jeśli siewki nadal nie dostaną światła, zginą, gdy skończą się zapasy.'
```

```reveal
title: 'Wniosek 3 – temperatura'
prompt: 'Porównaj szalki C i D. Czy hipoteza 3 się potwierdziła? Dlaczego w zimnie nasiona nie wykiełkowały, choć napęczniały?'
hint: 'Pomyśl, jak zimno wpływa na tempo przemian w komórkach.'
answer: 'Tak. Nasiona w lodówce pobrały wodę, ale nie wykiełkowały. W niskiej temperaturze przemiany w komórkach zarodka zachodzą bardzo wolno – zarodek nie dostaje dość energii do wzrostu. Fasola potrzebuje ciepła, dlatego sieje się ją dopiero w maju.'
```

```callout
kind: zapamietaj
title: 'Co jest potrzebne do kiełkowania?'
text: 'Nasiona potrzebują **wody**, odpowiedniej **temperatury** i **powietrza** (tlenu do oddychania). Do kiełkowania fasoli **nie jest potrzebne światło** – staje się niezbędne dopiero dla siewki, do fotosyntezy.'
```

## Co zrobić, gdy wynik wyjdzie inaczej?

Prawdziwe doświadczenia nie zawsze wychodzą tak, jak w podręczniku. To normalne – trzeba wtedy poszukać przyczyny.

```steps
title: 'Inny wynik? Szukaj przyczyny'
steps:
  - title: 'Nic nie wykiełkowało, nawet w A'
    text: 'Nasiona mogły być za stare albo martwe. Powtórz doświadczenie z nasionami z nowej paczki.'
  - title: 'W lodówce pojawiły się korzonki'
    text: 'Sprawdź termometrem temperaturę w lodówce – może jest cieplej niż 4 °C. Zapisz to. Wniosek może wtedy brzmieć: chłód bardzo spowalnia kiełkowanie.'
  - title: 'Nasiona spleśniały albo zgniły'
    text: 'Najczęściej było za dużo wody i zabrakło powietrza albo szalka była brudna. Powtórz z czystą szalką i mniejszą ilością wody.'
  - title: 'Nasiona w szalce B napęczniały'
    text: 'Do szalki dostała się woda, np. podczas podlewania innych szalek. Pilnuj, żeby szalka B była sucha.'
  - title: 'Hipoteza się nie potwierdziła'
    text: 'To też jest wynik. Zapisz uczciwie, co się stało. Odrzucona hipoteza to krok do lepszej – tak pracują naukowcy.'
done: 'Rozumiem'
```

Na każdą szalkę bierzemy po 10 nasion, a nie po jednym, bo jedno nasiono może być martwe i zepsuć wynik. Im więcej nasion i powtórzeń, tym pewniejszy wniosek.

## Sprawdź się

```quiz
title: 'Pięć pytań o doświadczenie'
questions:
  - question: 'Którą szalkę trzeba porównać z szalką C, żeby sprawdzić wpływ temperatury?'
    options:
      - text: 'szalkę D – obie stoją w ciemności'
        correct: true
      - text: 'szalkę A'
        feedback: 'Szalki A i C mają tę samą temperaturę – różnią się tylko światłem. To porównanie sprawdza wpływ światła, nie temperatury.'
      - text: 'szalkę B'
        feedback: 'Szalka B sprawdza wpływ wody.'
  - question: 'Co dzieje się z nasieniem jako pierwsze, gdy dostanie wodę?'
    options:
      - text: 'Pęcznieje.'
        correct: true
      - text: 'Wypuszcza zielone liście.'
        feedback: 'Liście pojawiają się dopiero po kilku dniach. Najpierw nasiono pobiera wodę i pęcznieje.'
      - text: 'Zaczyna fotosyntezę.'
        feedback: 'Nasiono nie ma jeszcze zielonych liści – korzysta z zapasów.'
  - question: 'Dlaczego nasiona fasoli kiełkują także w ciemnej szafce?'
    options:
      - text: 'Bo zarodek korzysta z zapasów pokarmu w liścieniach.'
        correct: true
      - text: 'Bo w szafce jest ciepło.'
        feedback: 'Ciepło jest potrzebne, ale to nie wyjaśnia, skąd zarodek bierze pokarm bez światła.'
      - text: 'Bo fotosynteza zachodzi także w ciemności.'
        feedback: 'Fotosynteza wymaga światła. Zarodek korzysta z zapasów w nasieniu.'
  - question: 'Zaznacz wszystkie warunki potrzebne do kiełkowania nasion fasoli.'
    multiple: true
    options:
      - text: 'woda'
        correct: true
      - text: 'odpowiednia temperatura'
        correct: true
      - text: 'powietrze (tlen)'
        correct: true
      - text: 'światło'
        feedback: 'Fasola kiełkuje też w ciemności. Światło jest potrzebne dopiero siewce.'
  - question: 'Po co w doświadczeniu bierzemy po 10 nasion na szalkę, a nie po jednym?'
    options:
      - text: 'Bo jedno nasiono może być martwe – więcej nasion daje pewniejszy wynik.'
        correct: true
      - text: 'Żeby doświadczenie trwało krócej.'
        feedback: 'Liczba nasion nie przyspiesza kiełkowania.'
      - text: 'Żeby nasiona się wzajemnie ogrzewały.'
        feedback: 'Nasiona nie ogrzewają się nawzajem. Chodzi o to, by przypadek nie zepsuł wyniku.'
```

## Podsumowanie

- W nasieniu są **łupina**, **zarodek** i **zapasy** (u fasoli w liścieniach). Kiełkowanie zaczyna się od pobrania wody i pęcznienia.
- W doświadczeniu porównujemy **próbę kontrolną** z **próbą badawczą**, które różnią się tylko jednym czynnikiem.
- Do kiełkowania potrzebne są **woda**, odpowiednia **temperatura** i **powietrze**. Fasola nie kiełkuje w suchej wacie ani w lodówce.
- Fasola kiełkuje także w ciemności, bo zarodek korzysta z zapasów. Bez światła siewki są blade i wyciągnięte – światło jest im potrzebne do fotosyntezy.
- Gdy wynik wyjdzie inaczej, szukamy przyczyny, zapisujemy ją i powtarzamy doświadczenie. Odrzucona hipoteza też jest wynikiem.
