---
title: Choroby układu oddechowego i ich profilaktyka
requirements: ["III.6.5"]
minutes: 45
status: szkic
goals:
  - 'podasz przyczyny, objawy i drogi szerzenia się anginy i gruźlicy,'
  - 'wyjaśnisz, jak dym tytoniowy i zanieczyszczone powietrze prowadzą do raka płuca,'
  - 'przedstawisz zasady profilaktyki chorób układu oddechowego,'
  - 'odróżnisz choroby zakaźne układu oddechowego od niezakaźnych.'
keywords: [choroby układu oddechowego, angina, migdałki, paciorkowce, gruźlica, prątki gruźlicy, szczepionka BCG, rak płuca, palenie tytoniu, smog, profilaktyka]
---

## Ten sam kaszel, różne przyczyny

Przez rok każda osoba w Twojej klasie kaszle wiele razy. Zwykle to przeziębienie, które mija po kilku dniach. Czasem jednak kaszel, ból gardła czy duszność to objawy choroby, która wymaga leczenia.

Choroby układu oddechowego mają różne przyczyny. Jedne wywołują bakterie lub wirusy i są **zakaźne**. Inne rozwijają się latami pod wpływem dymu tytoniowego i zanieczyszczonego powietrza – te **nie są zakaźne**. Od przyczyny zależy, jak się przed nimi chronić.

## Jak drogi oddechowe bronią się same?

Zanim poznasz choroby, zobacz, jak działa obrona. Każdy wdech wnosi do nosa i tchawicy pyły i drobnoustroje. Zatrzymuje je lepki **śluz**. Komórki wyściełające tchawicę i oskrzela mają **rzęski**, które przesuwają śluz w górę, do gardła.

```scene
model: biologia/bariery-ochronne
title: Rzęski w tchawicy – zdrowe i po kontakcie z dymem
caption: 'Nabłonek tchawicy w powiększeniu (schemat). Różowe kulki to drobnoustroje, szare drobinki – pył. Włącz „Ruch rzęsek”, a potem „Dym tytoniowy”.'
height: 460
start: steps
params: { widok: tchawica, dym: false, odtwarzaj: false }
steps:
  - title: Śluz łapie intruzów
    text: 'Na powierzchni nabłonka leży warstwa **śluzu**. Przyklejają się do niej pyły i drobnoustroje z wdychanego powietrza.'
    state: { widok: tchawica, dym: false, odtwarzaj: false }
    focus: sluz
  - title: Rzęski jak ruchome schody
    text: '**Rzęski** biją falami i przesuwają śluz w stronę gardła. Tam jest połykany albo odkrztuszany. Drogi oddechowe same się oczyszczają.'
    state: { widok: tchawica, dym: false, odtwarzaj: true }
    focus: rzeski
  - title: Dym tytoniowy
    text: 'Substancje z dymu papierosowego i aerozolu e-papierosów spowalniają i unieruchamiają rzęski. Śluz z drobnoustrojami i pyłem przestaje odpływać i zalega w oskrzelach.'
    state: { widok: tchawica, dym: true, odtwarzaj: true }
    focus: dym
  - title: Skutki
    text: 'Zalegający śluz trzeba odkrztusić – stąd poranny kaszel palaczy. Bakterie mają czas się namnażać, więc palacze częściej chorują na zapalenie oskrzeli i płuc. Rakotwórcze składniki dymu dłużej działają wtedy na komórki nabłonka.'
    state: { widok: tchawica, dym: true, odtwarzaj: false }
parts:
  - id: sluz
    name: Śluz
    text: 'Lepka wydzielina, która wyłapuje pyły i drobnoustroje z wdychanego powietrza.'
  - id: rzeski
    name: Nabłonek z rzęskami
    text: 'Komórki wyściełające tchawicę i oskrzela. Ich rzęski przesuwają śluz w stronę gardła.'
  - id: dym
    name: Dym tytoniowy
    text: 'Zawiera tysiące substancji chemicznych, w tym dziesiątki rakotwórczych. Unieruchamia rzęski i uszkadza komórki nabłonka.'
controls:
  - { id: dym, label: Dym tytoniowy, type: toggle, value: false }
  - { id: odtwarzaj, label: Ruch rzęsek, type: toggle, value: false }
```

Tę obronę mogą pokonać bakterie i wirusy, a dym i zanieczyszczenia mogą ją osłabić. Poznaj trzy choroby o trzech różnych przyczynach.

## Angina – zapalenie gardła i migdałków

**Angina** to ostre zapalenie gardła i migdałków podniebiennych. Często wywołują ją bakterie – **paciorkowce**. Przenoszą się **drogą kropelkową**: z kropelkami śliny przy kaszlu, kichaniu i rozmowie, a także przez wspólne kubki i sztućce.

Objawy pojawiają się nagle:

- silny ból gardła, zwłaszcza przy przełykaniu,
- wysoka gorączka, dreszcze, złe samopoczucie,
- zaczerwienione, powiększone migdałki, często z białym nalotem,
- powiększone, bolesne węzły chłonne na szyi.

Podobne objawy mogą też wywołać wirusy, a na wirusy antybiotyk nie działa. Dlatego o leczeniu decyduje lekarz – czasem po szybkim teście z wymazu z gardła. Gdy anginę wywołały bakterie, lekarz przepisuje antybiotyk. Trzeba go przyjmować tak długo, jak zalecił, nawet gdy objawy miną wcześniej. Nieleczona angina paciorkowcowa może po kilku tygodniach uszkodzić serce, stawy albo nerki.

## Gruźlica – choroba, która nie zniknęła

**Gruźlicę** wywołują bakterie zwane **prątkami gruźlicy**. Odkrył je w 1882 roku niemiecki lekarz Robert Koch. Chory na gruźlicę płuc wykrztusza prątki podczas kaszlu, a inni wdychają je z powietrzem.

Prątki namnażają się bardzo wolno, więc choroba rozwija się powoli, przez tygodnie i miesiące. Typowe objawy to:

- kaszel trwający dłużej niż 2–3 tygodnie, czasem z krwią,
- lekko podwyższona temperatura, nocne poty,
- osłabienie, brak apetytu, chudnięcie.

Gruźlicę wykrywa się m.in. zdjęciem rentgenowskim płuc i badaniem plwociny. Leczy się ją kilkoma antybiotykami naraz przez wiele miesięcy – zwykle około pół roku. Przerwanie leczenia jest groźne: najodporniejsze prątki przeżyją, a choroba wróci w postaci trudniejszej do wyleczenia.

```callout
kind: ciekawostka
title: Szczepionka z pierwszego dnia życia
text: 'W Polsce każdy noworodek dostaje szczepionkę przeciw gruźlicy (**BCG**) w pierwszych dniach życia, zwykle jeszcze w szpitalu. Chroni ona małe dzieci przed najcięższymi postaciami choroby. Mimo to gruźlica wciąż występuje: na świecie choruje na nią co roku około 10 milionów osób.'
```

## Rak płuca – skutek tego, czym oddychamy

**Rak płuca** to nowotwór złośliwy. Nie jest chorobą zakaźną. Rozwija się, gdy w komórkach nabłonka dróg oddechowych przez lata gromadzą się zmiany w DNA. Komórki zaczynają dzielić się bez kontroli i tworzą guz.

Najważniejszą przyczyną raka płuca jest **palenie tytoniu**. Odpowiada za zdecydowaną większość zachorowań. Dym zawiera dziesiątki substancji rakotwórczych, a unieruchomione rzęski nie usuwają ich z oskrzeli. Ryzyko rośnie z liczbą wypalonych papierosów i lat palenia.

Inne czynniki ryzyka to:

- **bierne palenie** – wdychanie dymu z cudzych papierosów,
- **zanieczyszczone powietrze** – smog, zwłaszcza drobne pyły z dymu z kominów i spalin,
- praca z substancjami rakotwórczymi, np. azbestem, bez ochrony.

Rak płuca długo nie daje objawów. Gdy się pojawiają – przewlekły kaszel, krwioplucie, duszność, chudnięcie – choroba jest często zaawansowana. To jeden z nowotworów, które w Polsce najczęściej prowadzą do śmierci. Dlatego tak ważne jest, żeby **nie zaczynać palenia**. Dorośli, którzy długo palili, mogą wykonywać badania, dzięki którym raka płuca wykrywa się we wczesnym stadium.

## Porównanie trzech chorób

| | angina | gruźlica | rak płuca |
|---|---|---|---|
| przyczyna | bakterie (paciorkowce), czasem wirusy | bakterie – prątki gruźlicy | zmiany w DNA komórek, głównie przez dym tytoniowy |
| czy jest zakaźna? | tak, drogą kropelkową | tak, drogą kropelkową | nie |
| jak się rozwija | nagle, w ciągu godzin | powoli, przez tygodnie i miesiące | bardzo powoli, przez lata |
| typowe objawy | ból gardła, gorączka, nalot na migdałkach | długi kaszel, nocne poty, chudnięcie | długi kaszel, krwioplucie, duszność – często późno |
| leczenie | antybiotyk, gdy przyczyną są bakterie | kilka antybiotyków przez wiele miesięcy | operacja, leki, naświetlania |

## Profilaktyka – jak chronić płuca?

Profilaktyka wynika z przyczyn chorób. Przed chorobami zakaźnymi chroni przerwanie drogi kropelkowej. Przed rakiem płuca – unikanie dymu i zanieczyszczeń.

```steps
title: Zasady profilaktyki chorób układu oddechowego
steps:
  - icon: 🧼
    title: Higiena
    text: 'Myj często ręce. Nie pij z cudzego kubka. Kaszląc i kichając, zasłaniaj usta i nos zgięciem łokcia albo chusteczką.'
  - icon: 🏠
    title: Zostań w domu, gdy chorujesz
    text: 'Z gorączką i silnym bólem gardła nie idź do szkoły – nie zarazisz innych i szybciej wyzdrowiejesz.'
  - icon: 💉
    title: Szczepienia
    text: 'Szczepionka BCG chroni przed ciężką gruźlicą, a szczepienia przeciw grypie i krztuścowi – przed innymi chorobami dróg oddechowych.'
  - icon: 🚭
    title: Bez dymu
    text: 'Nie pal papierosów ani e-papierosów i unikaj miejsc, gdzie ktoś pali. To najskuteczniejsza ochrona przed rakiem płuca.'
  - icon: 🌫️
    title: Czyste powietrze
    text: 'Sprawdzaj jakość powietrza w aplikacji. W dni smogowe ogranicz wysiłek na zewnątrz. Wietrz pokój, gdy powietrze jest czyste.'
  - icon: 🩺
    title: Lekarz i badania
    text: 'Pójdź do lekarza, gdy kaszel trwa dłużej niż 2–3 tygodnie. Leki przyjmuj tak, jak zalecił lekarz – do końca.'
done: Rozumiem
```

```callout
kind: zapamietaj
title: Profilaktyka zależy od przyczyny
text: 'Przed **anginą** i **gruźlicą** chronią higiena, unikanie kontaktu z chorymi, zostawanie w domu w czasie choroby i szczepienia (BCG). Przed **rakiem płuca** chroni przede wszystkim **niepalenie** i unikanie dymu tytoniowego oraz zanieczyszczonego powietrza.'
```

O tym, jak powstają nowotwory, przeczytasz w klasie VIII w lekcji [Nowotwory – gdy komórki dzielą się bez kontroli](/lekcja/pp2025-sp-8-biologia/nowotwory).

## Poćwicz

```match
title: Dopasuj chorobę do opisu
pairs:
  - { left: 'angina', right: 'nagły ból gardła, wysoka gorączka, nalot na migdałkach' }
  - { left: 'gruźlica', right: 'kaszel od kilku tygodni, nocne poty, chudnięcie' }
  - { left: 'rak płuca', right: 'nowotwór, którego główną przyczyną jest palenie tytoniu' }
  - { left: 'szczepionka BCG', right: 'chroni małe dzieci przed ciężką gruźlicą' }
```

```reveal
title: Zadanie 1 – dlaczego do końca?
prompt: 'Ola dostała antybiotyk na anginę na 10 dni. Po trzech dniach czuje się dobrze i chce przestać go brać. Wyjaśnij, dlaczego nie powinna tego robić.'
hint: 'Czy po trzech dniach wszystkie bakterie zostały już zniszczone?'
answer: 'Po kilku dniach objawy mijają, bo bakterii jest już mniej, ale część z nich wciąż żyje. Po przerwaniu leczenia mogą znowu się namnożyć i choroba wróci. Przeżyją przy tym bakterie najmniej wrażliwe na lek. Nieleczona do końca angina paciorkowcowa może też uszkodzić serce, stawy albo nerki. Dlatego antybiotyk przyjmuje się tak długo, jak zalecił lekarz.'
```

```reveal
title: Zadanie 2 – kto ryzykuje?
prompt: 'Pan Marek pali od 30 lat, ale mówi: „Nie kaszlę, więc moje płuca są zdrowe”. Oceń jego rozumowanie.'
hint: 'Kiedy rak płuca daje pierwsze objawy?'
answer: 'Rozumowanie jest błędne. Rak płuca rozwija się latami bez objawów, a kaszel czy duszność pojawiają się często dopiero w zaawansowanej chorobie. Brak kaszlu nie oznacza, że dym nie uszkadza płuc. Panu Markowi najbardziej pomoże rzucenie palenia i rozmowa z lekarzem o badaniach dla długoletnich palaczy.'
```

## Sprawdź się

```quiz
title: Choroby układu oddechowego
questions:
  - question: Która choroba układu oddechowego nie jest zakaźna?
    options:
      - { text: 'rak płuca', correct: true }
      - { text: 'angina', feedback: 'Anginę wywołują bakterie lub wirusy, które przenoszą się drogą kropelkową.' }
      - { text: 'gruźlica', feedback: 'Gruźlicę wywołują prątki, które chory wykrztusza przy kaszlu.' }
  - question: Co wywołuje gruźlicę?
    options:
      - { text: 'bakterie – prątki gruźlicy', correct: true }
      - { text: 'wirus grypy', feedback: 'Grypę wywołują wirusy, a gruźlicę – bakterie zwane prątkami.' }
      - { text: 'pyłki roślin', feedback: 'Pyłki mogą wywołać alergię, ale nie gruźlicę.' }
  - question: Dlaczego u palaczy śluz zalega w oskrzelach?
    options:
      - { text: 'Dym unieruchamia rzęski, które przesuwają śluz do gardła.', correct: true }
      - { text: 'Dym wytwarza śluz w płucach.', feedback: 'Śluz wytwarza nabłonek. Problem w tym, że unieruchomione rzęski go nie usuwają.' }
      - { text: 'Palacze rzadziej kaszlą.', feedback: 'Palacze kaszlą częściej – właśnie po to, żeby usunąć zalegający śluz.' }
  - question: 'Zaznacz wszystkie działania, które chronią przed zachorowaniem na anginę.'
    multiple: true
    options:
      - { text: 'mycie rąk', correct: true }
      - { text: 'picie tylko z własnego kubka', correct: true }
      - { text: 'zasłanianie ust i nosa przy kaszlu', correct: true }
      - { text: 'branie antybiotyku na zapas, bez wizyty u lekarza', feedback: 'Antybiotyk nie chroni przed zachorowaniem, a brany bez potrzeby sprzyja powstawaniu bakterii odpornych na leki.' }
  - question: Co jest najskuteczniejszą ochroną przed rakiem płuca?
    options:
      - { text: 'niepalenie tytoniu i unikanie dymu', correct: true }
      - { text: 'szczepionka BCG', feedback: 'BCG chroni przed ciężką gruźlicą, a nie przed rakiem płuca.' }
      - { text: 'antybiotyki', feedback: 'Antybiotyki działają na bakterie. Rak płuca nie jest chorobą bakteryjną.' }
```

## Podsumowanie

- **Angina** to ostre zapalenie gardła i migdałków, często wywołane przez paciorkowce. Przenosi się drogą kropelkową. Gdy przyczyną są bakterie, leczy się ją antybiotykiem przepisanym przez lekarza – do końca kuracji.
- **Gruźlicę** wywołują prątki gruźlicy, przenoszone drogą kropelkową. Rozwija się powoli, a jej leczenie trwa wiele miesięcy. Noworodki w Polsce szczepi się przeciw gruźlicy szczepionką BCG.
- **Rak płuca** to nowotwór złośliwy, głównie skutek palenia tytoniu. Sprzyjają mu też bierne palenie i zanieczyszczone powietrze. Długo nie daje objawów.
- Przed chorobami zakaźnymi chronią higiena, zostawanie w domu w czasie choroby i szczepienia. Przed rakiem płuca chroni przede wszystkim życie bez dymu tytoniowego.
