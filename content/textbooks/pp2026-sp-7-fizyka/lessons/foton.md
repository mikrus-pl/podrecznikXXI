---
title: "Foton: światło w porcjach"
requirements: ["2.p1.1", "2.p1.3"]
minutes: 45
status: szkic
goals:
  - zobaczysz, że światło przychodzi w porcjach – fotonach,
  - wyjaśnisz, czym różni się foton czerwony od niebieskiego, a czym foton fali radiowej od fotonu promieniowania rentgenowskiego,
  - odróżnisz jasność światła (liczbę fotonów) od jego barwy (energii każdego fotonu),
  - wytłumaczysz, dlaczego nadfiolet opala, a kaloryfer nie.
keywords: [foton, energia, częstotliwość, barwa, jasność, zjawisko fotoelektryczne, promieniowanie jonizujące]
---

## Kaloryfer grzeje, ale nie opala

Latem po godzinie na słońcu skóra robi się czerwona. Zimą możesz siedzieć przy gorącym kaloryferze albo przy ognisku cały wieczór. Będzie Ci ciepło, nawet bardzo – ale **nie opalisz się nigdy**.

Dziwne, prawda? Kaloryfer i Słońce wysyłają przecież to samo: fale elektromagnetyczne. Kaloryfer wysyła głównie podczerwień, natomiast Słońce wysyła zarówno podczerwień i światło widzialne, jak i nadfiolet. Dlaczego ogromna ilość podczerwieni nie zrobi ze skórą tego, co robi odrobina nadfioletu?

Żeby to zrozumieć, trzeba przyjrzeć się światłu **bardzo słabemu**.

## Przyciemniamy lampę do końca

Lampa wyświetla obrazek na ekranie zrobionym z maleńkich czujników światła. Podobnie zbudowana jest matryca aparatu w telefonie.

```scene
model: fizyka/fotony
title: Lampa, fotony i ekran z czujników
caption: Przejdź przewodnik. Potem zmieniaj jasność lampy i barwę światła po swojemu.
height: 460
controls:
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - id: barwa
    label: Światło
    type: choice
    value: zielone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: sumuj, label: Sumuj trafienia, type: toggle, value: false }
steps:
  - title: Jasna lampa
    text: Lampa wyświetla na ekranie obrazek. Światło wygląda jak coś ciągłego, co płynie równym strumieniem.
    state: { jasnosc: 100, barwa: zielone, sumuj: false }
  - title: Przyciemniamy
    text: Zmniejszamy jasność. Obraz ciemnieje… i zaczyna migotać.
    state: { jasnosc: 60 }
  - title: Ziarna!
    text: Ekran **nie** świeci po prostu słabiej. Rozbłyskują pojedyncze czujniki – raz tu, raz tam. Światło przychodzi **w porcjach**.
    state: { jasnosc: 22 }
  - title: Jeden foton
    text: Taka porcja to **foton**. Rysujemy go jako krótki pakiecik fali. Leci od lampy i całą swoją energię oddaje **jednemu** czujnikowi.
    focus: foton
    state: { jasnosc: 5 }
  - title: Nie ma pół fotonu
    text: Popatrz na wskaźnik energii (pokazuje ją w porównaniu z fotonem czerwonym = 1). Przyciemnianie **nie zmniejszyło** porcji. Fotony są dokładnie takie same jak przedtem – tylko wylatują rzadziej.
    focus: energia
    state: { jasnosc: 5 }
  - title: Zmień barwę
    text: Światło niebieskie ma większą częstotliwość i krótszą falę. Jego foton niesie **większą** porcję energii – słupek na wskaźniku rośnie.
    state: { barwa: niebieskie, jasnosc: 22 }
  - title: Także niewidzialne
    text: Foton podczerwieni niesie mniejszą porcję energii niż foton czerwony, natomiast foton nadfioletu niesie porcję ponad dwa razy większą. Wypróbuj wszystkie pięć rodzajów światła.
    state: { barwa: nadfiolet, jasnosc: 22 }
  - title: Obraz z ziaren
    text: Teraz ekran sumuje trafienia. Z pojedynczych rozbłysków powoli wyłania się obrazek. Tak powstaje każde zdjęcie.
    state: { sumuj: true, jasnosc: 75, barwa: zielone }
parts:
  - id: lampa
    name: Lampa
    text: Wysyła fotony w przypadkowych chwilach. Suwak jasności zmienia tylko to, **ile** fotonów wylatuje w ciągu sekundy.
  - id: foton
    name: Foton
    text: Najmniejsza porcja światła danej barwy. Wszystkie fotony lecą z tą samą prędkością – prędkością światła.
  - id: ekran
    name: Ekran z czujników
    text: Każdy kwadracik to czujnik. Rozbłyska, gdy trafi w niego foton. Podobnie działa matryca aparatu i siatkówka oka.
  - id: energia
    name: Energia jednego fotonu
    text: Wskaźnik pokazuje energię jednego fotonu w porównaniu z fotonem czerwonym. Zależy ona **tylko** od barwy, czyli od częstotliwości – nie od jasności lampy.
```

```callout
kind: definicja
title: Foton
text: '**Foton** to najmniejsza porcja energii fali elektromagnetycznej o danej częstotliwości. Fala może oddać energię tylko całymi fotonami: jednym, dwoma, milionem – ale nigdy połową.'
```

```callout
kind: ciekawostka
title: 'Chwileczkę – czym właściwie jest sama energia?'
text: 'W fizyce ciągle mówimy o „przekazywaniu energii”, ale czym ona właściwie jest? Energia **nie jest** żadnym świecącym płynem ani niewidzialnym proszkiem. Najuczciwiej myśleć o niej jak o **ściśle pilnowanej walucie przyrody**, która mierzy, jak dużą zmianę dany układ potrafi wywołać (rozpędzić elektron, ogrzać skórę, podnieść kamień). Przyroda prowadzi dla niej bezbłędną księgowość: energia nigdy nie powstaje z niczego i nigdy nie znika – jedynie przechodzi z jednej formy w drugą. Foton to po prostu najmniejszy „banknot”, w jakim światło danej barwy może tę walutę wpłacić lub wypłacić.'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'Prawdziwa lampka wysyła w ciągu sekundy kilka **trylionów** fotonów (trylion to jedynka i osiemnaście zer), a lecą one z prędkością światła – nieporównanie szybciej, niż da się pokazać na ekranie. W modelu jest ich najwyżej kilkaset i lecą powoli. Podczerwieni i nadfioletu oko nie widzi, więc rysujemy je umownie na szaro. Foton **nie jest kulką** ani małym wężykiem – pakiecik to tylko rysunek.'
```

## Dwa pokrętła: ile fotonów i jakich

W scenie są dwie różne rzeczy, które łatwo pomylić.

```steps
title: Jasność a barwa
steps:
  - icon: 🔆
    text: '**Jasność** światła mówi, **ile fotonów** przylatuje w każdej sekundzie. Jasne światło oznacza dużo fotonów na sekundę, a słabe światło oznacza, że przylatuje ich mało.'
  - icon: 🎨
    text: '**Barwa** światła, czyli częstotliwość fali, mówi, **jak duża** jest porcja energii w jednym fotonie.'
  - icon: 🔴
    text: Wśród barw widzialnych najmniejszą energię mają fotony światła czerwonego, a fotony światła fioletowego mają niemal dwa razy więcej energii.
  - title: Zasada
    text: 'Im **większa częstotliwość** fali, tym **większa energia** jednego fotonu. Dwa razy większa częstotliwość oznacza dwa razy większą porcję energii.'
done: Rozumiem!
```

```callout
kind: ciekawostka
title: Dla dociekliwych – wzór Plancka
text: 'Energię fotonu oblicza się ze wzoru $E = h \cdot f$, gdzie $f$ to częstotliwość fali, a $h$ to bardzo mała liczba nazywana stałą Plancka. Wzór mówi to samo, co zasada wyżej: energia fotonu jest wprost proporcjonalna do częstotliwości.'
```

## Co potrafi jeden foton?

Skąd fizycy wiedzą, że fotony istnieją naprawdę? Z prostego doświadczenia, którego nie da się wyjaśnić, jeśli traktuje się światło wyłącznie jako gładką falę bez porcji.

Na metalową płytkę pada światło. Elektrony siedzą w metalu jak w dołkach – żeby wyrwać elektron na zewnątrz, trzeba mu dać odpowiednio dużą porcję energii.

```scene
model: fizyka/foton-i-elektron
title: Co potrafi jeden foton?
caption: Zmieniaj barwę i jasność światła. Sprawdź, kiedy elektrony wylatują z metalu.
height: 460
controls:
  - id: barwa
    label: Światło
    type: choice
    value: czerwone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 40, unit: "%" }
  - { id: ksiegowosc, label: Księgowość energii, type: toggle, value: false }
steps:
  - title: Metal i jego elektrony
    text: Niebieskie kulki to elektrony przy powierzchni metalu. Metal je trzyma. Żeby elektron uciekł, musi dostać dość dużą porcję energii – na wskaźniku to biały pierścień, **próg**.
    focus: elektrony
    state: { barwa: czerwone, jasnosc: 5 }
  - title: Czerwone światło
    text: Foton trafia w elektron. Elektron podskakuje… i opada z powrotem. Porcja była **za mała** – słupek energii nie sięga białego pierścienia progu.
    state: { barwa: czerwone, jasnosc: 45 }
  - title: Jaśniej!
    text: Może pomoże więcej światła? Zwiększamy jasność na maksimum. Fotonów leci teraz mnóstwo, a **żaden** elektron nie ucieka. Tysiąc słabych kopnięć nie zastąpi jednego mocnego.
    state: { barwa: czerwone, jasnosc: 100 }
  - title: Zielone
    text: Zmieniamy **barwę**, a nie jasność. Foton zielony ma energię tuż ponad progiem. Elektrony wylatują – powoli.
    state: { barwa: zielone, jasnosc: 45 }
  - title: Nadfiolet
    text: Im większa częstotliwość, tym większa porcja. Nadwyżka ponad próg zamienia się w **ruch** elektronu. Po nadfiolecie elektrony wylatują najszybciej.
    state: { barwa: nadfiolet, jasnosc: 45, ksiegowosc: false }
  - title: Księgowość energii
    text: 'Pamiętasz walutę przyrody? Każdy foton to jeden **banknot energii**. Elektron płaci nim za wyjście z metalu – to część do białego pierścienia. **Reszta** zamienia się w jego ruch. Nic nie ginie i nic nie powstaje z niczego.'
    focus: energia
    state: { barwa: nadfiolet, jasnosc: 45, ksiegowosc: true }
  - title: Za mały banknot
    text: 'Foton czerwony to za mały banknot, a elektron nie może złożyć dwóch naraz. Podskakuje i opada, a energia fotonu nie znika – zwiększa **energię wewnętrzną** metalu, czyli lekko go ogrzewa.'
    state: { barwa: czerwone, jasnosc: 45, ksiegowosc: true }
  - title: Słaby nadfiolet
    text: Przyciemniamy nadfiolet. Fotonów jest mało, więc elektronów wylatuje niewiele – ale **każdy trafiony** elektron nadal ucieka, i to dokładnie tak samo szybko jak przedtem.
    state: { barwa: nadfiolet, jasnosc: 8, ksiegowosc: false }
  - title: Dwa pokrętła
    text: Widać jasno rolę dwóch pokręteł – **jasność** ustala, **ile** elektronów wyleci, a **barwa** (częstotliwość) – **czy** w ogóle wylecą i jak szybko.
    state: { barwa: niebieskie, jasnosc: 60 }
parts:
  - id: lampa
    name: Lampa
    text: Wysyła fotony wybranej barwy. Jasność zmienia tylko ich liczbę.
  - id: foton
    name: Foton
    text: Jeden foton trafia w **jeden** elektron i oddaje mu całą swoją energię.
  - id: metal
    name: Metalowa płytka
    text: W modelu to cez – metal, z którego elektrony uciekają wyjątkowo łatwo. Każdy metal ma inny próg.
  - id: elektrony
    name: Elektrony
    text: Elektrony przy powierzchni metalu. Na miejsce wybitego elektronu po chwili dopływa następny.
  - id: zbieracz
    name: Zbieracz
    text: Druga płytka łapie wybite elektrony i je liczy. W prawdziwym przyrządzie obie płytki są w szklanej bańce bez powietrza.
  - id: energia
    name: Energia jednego fotonu
    text: Im większa częstotliwość światła, tym wyższy słupek.
  - id: prog
    name: Próg
    text: Najmniejsza porcja energii, która wyrywa elektron z tego metalu. Foton o mniejszej energii nie da rady – niezależnie od tego, ile ich jest.
```

```callout
kind: zapamietaj
title: Jeden foton – jeden elektron
text: 'Elektron dostaje energię od **jednego** fotonu, całą naraz. Fotony nie „zrzucają się” na jeden elektron. Dlatego o tym, co światło potrafi zrobić z pojedynczym atomem lub cząsteczką, decyduje **energia fotonu**, a nie jasność.'
```

To zjawisko nazywa się **zjawiskiem fotoelektrycznym**. W 1905 roku wyjaśnił je **Albert Einstein** – właśnie pomysłem, że światło oddaje energię porcjami. Dostał za to Nagrodę Nobla. Pokrewne zjawisko pracuje dziś w panelach słonecznych i w matrycy każdego aparatu.

## Dlaczego kaloryfer nie opala

Wróćmy do zagadki z początku.

Opalenizna i oparzenie słoneczne to skutek **zmian w cząsteczkach** skóry. Żeby zmienić cząsteczkę, trzeba jej jednym uderzeniem dostarczyć dużą porcję energii – podobnie jak przy wybijaniu elektronu z metalu.

- Foton **nadfioletu** ma dość energii. Każdy, który trafi, może coś w skórze zmienić.
- Foton **podczerwieni** ma jej kilka razy za mało. Miliardy takich fotonów tylko rozgrzewają skórę.

Dlatego kaloryfer grzeje, a nie opala. I dlatego przed nadfioletem trzeba się chronić kremem z filtrem, nawet gdy nie jest gorąco.

## Fotony w całej rodzinie fal

W poprzedniej lekcji fale elektromagnetyczne różniły się częstotliwością. Teraz wiesz, co to znaczy w praktyce: różnią się **wielkością porcji**.

| rodzaj fali | energia jednego fotonu (foton czerwony = 1) | co potrafi pojedynczy foton |
|---|---|---|
| fale radiowe (radio FM) | około 0,000 000 2 | nie zmieni atomu ani cząsteczki – ale miliardy takich fotonów razem poruszają elektronami w antenie |
| mikrofale (Wi-Fi, kuchenka) | około 0,000 005 | nie uszkodzi cząsteczki – ale razem wprawiają w ruch cząsteczki wody i podgrzewają jedzenie |
| podczerwień | od 0,001 do prawie 1 | za słaby, by zmienić cząsteczki skóry – razem po prostu grzeją |
| światło widzialne | od 0,9 do 1,7 | w sam raz, by pobudzić cząsteczki w oku, w liściu (fotosynteza) albo w matrycy aparatu |
| nadfiolet | od 1,7 do około 60 | potrafi zmieniać cząsteczki w skórze (opalenizna, oparzenie) i niszczyć bakterie |
| promieniowanie rentgenowskie | od około 60 do 60 000 | wyrywa elektrony z atomów (jonizuje materię) |
| promieniowanie gamma | ponad 60 000 | wyrywa elektrony z atomów i potrafi rozbijać cząsteczki |

```callout
kind: zapamietaj
title: Wszystko to fotony – tylko różne
text: 'Fale radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, promieniowanie rentgenowskie i gamma – **każda z tych fal oddaje energię w postaci fotonów**. Czym więc różni się foton z routera Wi-Fi od fotonu ze Słońca albo z aparatu rentgenowskiego? **Wyłącznie jednym: ilością energii w jednej porcji** (czyli częstotliwością fali). Wszystkie fotony lecą w próżni z tą samą prędkością i żaden nie ma ładunku – ale foton promieniowania gamma niesie miliardy razy większą porcję energii niż foton fali radiowej.'
```

```callout
kind: ciekawostka
title: Promieniowanie jonizujące
text: 'Fotony dalekiego nadfioletu, promieniowania rentgenowskiego i gamma mają tyle energii, że wyrywają elektrony z atomów. Takie promieniowanie nazywamy **jonizującym**. Może ono uszkadzać komórki, dlatego zdjęcia rentgenowskie robi się rzadko i krótko. Fotony fal radiowych i mikrofal są na to miliony razy za słabe – niezależnie od tego, ile ich jest. Mogą tylko grzać.'
```

## Fala czy cząstka?

Może już Cię to niepokoi. W jednej lekcji światło było **falą**, która rozchodzi się na wszystkie strony. W tej lekcji składa się z **fotonów**, które trafiają w jeden punkt. To jak w końcu?

```steps
title: Jedno i drugie
steps:
  - icon: 〰️
    text: Światło **rozchodzi się** jak fala. Ma częstotliwość i długość fali, odbija się i załamuje.
  - icon: 🎯
    text: Światło **oddaje energię** porcjami – fotonami. Każdy foton trafia w jedno miejsce.
  - icon: 🤔
    text: Foton nie jest więc ani zwykłą falą, ani kulką. To coś, czego nie spotykasz w codziennym życiu – dlatego trudno to sobie wyobrazić.
  - title: Uczciwie
    text: 'Fizycy też długo nie mogli się z tym pogodzić. Opisuje to **mechanika kwantowa**, którą dokładniej poznasz w szkole średniej. Na razie zapamiętaj prostą zasadę: **fala mówi, jak światło wędruje przez przestrzeń, a fotony – w jakich porcjach oddaje energię, gdy w coś uderza**.'
done: Niezwykłe!
```

## Doświadczenie do domu: ziarno w ciemności

Potrzebujesz telefonu z aparatem.

1. Zrób zdjęcie w jasno oświetlonym pokoju. Powiększ je na ekranie do maksimum.
2. Zgaś światło, zostaw tylko bardzo słabe (na przykład szparę w drzwiach). Wyłącz lampę błyskową i zrób zdjęcie tego samego miejsca.
3. Powiększ drugie zdjęcie do maksimum i porównaj z pierwszym.

```reveal
title: Co widać i dlaczego?
prompt: Ciemne zdjęcie jest „ziarniste” – pełne przypadkowych kropek. Skąd się biorą?
hint: Przypomnij sobie ekran z czujników przy bardzo słabej lampie.
answer: 'W ciemności do każdego czujnika matrycy dolatuje **mało fotonów**, a dolatują one w przypadkowych chwilach. Jeden czujnik dostał ich kilka więcej, sąsiedni kilka mniej – i widać to jako ziarno. W jasnym pokoju fotonów jest tak dużo, że te przypadkowe różnice znikają. (Część ziarna dodaje też sama elektronika aparatu.)'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Czym jest foton?
    options:
      - text: najmniejszą porcją energii fali elektromagnetycznej o danej częstotliwości
        correct: true
      - text: małą kulką, z której zbudowane jest światło
        feedback: Foton nie jest kulką. To porcja energii fali – rysunek pakiecika to tylko model.
      - text: innym słowem na elektron
        feedback: Elektron to cząstka z ładunkiem, składnik atomu. Foton to porcja energii fali elektromagnetycznej i nie ma ładunku.
  - question: Przyciemniasz lampkę nocną. Co się zmienia?
    options:
      - text: W każdej sekundzie wylatuje mniej fotonów, ale każdy ma taką samą energię jak przedtem.
        correct: true
      - text: Fotonów jest tyle samo, ale każdy ma mniejszą energię.
        feedback: Energia fotonu zależy od barwy światła, a barwa się nie zmieniła.
      - text: Fotony lecą wolniej.
        feedback: Wszystkie fotony lecą z prędkością światła.
  - question: Który foton niesie największą porcję energii?
    options:
      - text: foton światła fioletowego
        correct: true
      - text: foton światła czerwonego
        feedback: Światło czerwone ma najmniejszą częstotliwość spośród widzialnych, więc jego fotony mają najmniejszą energię.
      - text: foton światła zielonego
    explanation: Im większa częstotliwość fali, tym większa energia fotonu. Z tych trzech barw największą częstotliwość ma fiolet.
  - question: Czerwone światło nie wybija elektronów z płytki. Co się stanie, gdy zwiększysz jego jasność dziesięć razy?
    options:
      - text: Nadal żaden elektron nie wyleci.
        correct: true
      - text: Elektrony zaczną wylatywać, bo energii jest dziesięć razy więcej.
        feedback: Energii jest więcej, ale w tak samo małych porcjach. Elektron dostaje energię od jednego fotonu.
      - text: Elektrony wylecą dziesięć razy szybciej.
    explanation: O tym, czy elektron ucieknie, decyduje energia pojedynczego fotonu, czyli barwa światła.
  - question: Czym różni się foton fali radiowej od fotonu promieniowania rentgenowskiego?
    options:
      - text: Ma wielokrotnie mniejszą energię, bo fala radiowa ma dużo mniejszą częstotliwość.
        correct: true
      - text: Leci wolniej.
        feedback: W próżni wszystkie fale elektromagnetyczne i ich fotony biegną z tą samą prędkością.
      - text: Niczym – to dokładnie takie same fotony.
        feedback: To ten sam rodzaj zjawiska, ale porcje energii różnią się miliardy razy.
```

## Podsumowanie

- Fala elektromagnetyczna oddaje energię **porcjami**. Jedna porcja to **foton**.
- **Jasność** światła to liczba fotonów na sekundę. **Barwa** (częstotliwość) decyduje o energii **każdego** fotonu.
- Im większa częstotliwość, tym większa energia fotonu. Foton fioletowy niesie prawie dwa razy więcej energii niż czerwony.
- Wszystkie fale elektromagnetyczne składają się z fotonów. Różnią się **wyłącznie energią pojedynczego fotonu**: najmniejsze porcje mają fale radiowe, a największe ma promieniowanie gamma.
- Jeden foton oddaje energię jednemu elektronowi. Dlatego nadfiolet opala, a podczerwień tylko grzeje.
- Światło rozchodzi się jak fala, a energię oddaje jak strumień porcji.
