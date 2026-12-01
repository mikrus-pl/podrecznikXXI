---
title: "Co płynie w przewodzie? Metal od środka"
requirements: ["VI.3", "VI.7"]
minutes: 45
status: szkic
goals:
  - zajrzysz do wnętrza metalowego przewodu i zobaczysz, co się w nim porusza,
  - wyjaśnisz, czym jest prąd elektryczny w metalu,
  - odróżnisz trzy prędkości – chaotyczny ruch elektronów, ich powolny dryf i błyskawiczny sygnał,
  - wytłumaczysz, dlaczego żarówka zapala się od razu, choć elektrony pełzną wolniej niż ślimak.
keywords: [prąd elektryczny, przewodnik, izolator, elektrony swobodne, jon, pole elektryczne, dryf elektronów, umowny kierunek prądu]
---

## Zagadka włącznika

Naciskasz włącznik przy drzwiach. Lampa na suficie zapala się **natychmiast** – a przewód między nimi ma kilka metrów.

Mówimy potocznie, że „popłynął prąd”. Ale co właściwie popłynęło? Czy coś przebiegło te kilka metrów w mgnieniu oka? A jeśli tak – to czy były to elektrony, czy coś zupełnie innego?

Żeby się o tym przekonać, zajrzyjmy do środka miedzianego przewodu. Powiększymy go tak bardzo, żeby było widać pojedyncze atomy.

```callout
kind: wskazowka
title: Chcesz najpierw odświeżyć podstawy pola?
text: 'W tej lekcji korzystamy z pojęć **ładunku elektrycznego** i **pola elektrycznego**. Jeśli chcesz szybko przypomnieć sobie od zera, czym one właściwie są, możesz najechać na dowolne podkreślone kropkami pojęcie w tekście albo wrócić na chwilę do lekcji [Siła bez dotyku: ładunek i jego pole](/lekcja/pp2025-sp-8-fizyka/ladunek-i-pole).'
```

## Miedź w ogromnym powiększeniu

```scene
model: fizyka/przewodnik-od-srodka
title: Metal od środka – jony, elektrony i pole
caption: Kawałek miedzianego przewodu w ogromnym powiększeniu. Przesuń suwak napięcia i patrz, co robią elektrony.
height: 500
controls:
  - { id: napiecie, label: Napięcie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: sledz, label: Śledź jeden elektron, type: toggle, value: false }
  - { id: zmienny, label: Prąd zmienny, type: toggle, value: false }
steps:
  - title: Miedź w powiększeniu
    text: 'Tak wygląda miedziany przewód w ogromnym powiększeniu. Atomy stoją w równych rzędach. Każdy oddał jeden elektron, więc został **jonem dodatnim** (+). Jony nigdzie nie wędrują – tylko drgają w miejscu.'
    state: { elektrony: false, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Elektrony swobodne
    text: 'Oddane elektrony (niebieskie) nie należą już do żadnego atomu. To **elektrony swobodne**. Pędzą między jonami we wszystkie strony – w prawdziwej miedzi ponad 1000 km na sekundę.'
    state: { obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Śledzimy jeden
    text: 'Jeden elektron jest teraz większy i zostawia ślad. Leci prosto, zderza się, skręca, znowu leci. Pędzi, ale donikąd nie dociera.'
    state: { obrecz: false, napiecie: 0, sledz: true, zmienny: false }
  - title: Tyle samo w lewo, co w prawo
    text: 'Limonkowa obręcz pokazuje **średnie położenie** wszystkich elektronów. Stoi w miejscu, bo tyle samo elektronów leci w lewo, co w prawo. Wszystko się rusza, a prądu nie ma.'
    state: { napiecie: 0, sledz: false, zmienny: false }
  - title: Podłączamy baterię
    text: 'W całym przewodzie niemal natychmiast pojawia się **pole elektryczne** – żółte strzałki. Przebiega przewód prawie z prędkością światła. Cofnij się o krok i wróć, żeby zobaczyć to jeszcze raz.'
    state: { napiecie: 100, sledz: false, zmienny: false }
  - title: Dryf
    text: 'Pole popycha każdy elektron – **przeciwnie** do strzałek, bo elektron ma ładunek ujemny. Do chaotycznej bieganiny dochodzi powolne pełzanie całej chmury: obręcz ruszyła. To pełzanie to **prąd elektryczny**.'
    state: { napiecie: 100, sledz: true, zmienny: false }
  - title: Wolniej niż ślimak
    text: 'W prawdziwym przewodzie elektrony pełzną ułamek milimetra na sekundę. A żarówka świeci od razu! Pole popycha bowiem **wszystkie** elektrony jednocześnie – także te, które już znajdują się w samej żarówce.'
    state: { napiecie: 100, sledz: true, zmienny: false }
  - title: Prąd zmienny
    text: 'W gniazdku pole wykonuje 50 pełnych drgań na sekundę tam i z powrotem (tutaj dużo wolniej). Elektrony nigdzie nie docierają – cała chmura tylko kołysze się w miejscu.'
    state: { napiecie: 100, sledz: false, zmienny: true }
parts:
  - id: przewod
    name: Przewód
    text: Odcinek miedzianego przewodu w ogromnym powiększeniu. Kiedy elektron wylatuje jednym końcem tego wycinka, na jego miejsce od razu wpływa inny z drugiej strony – bo cały przewód tworzy zamknięty obwód.
  - id: jony
    name: Jony miedzi
    text: Atomy miedzi, które oddały po jednym elektronie. Mają ładunek **dodatni**. Tworzą równą sieć i tylko drgają w miejscu.
  - id: elektrony
    name: Elektrony swobodne
    text: Nie należą do żadnego atomu. Pędzą chaotycznie między jonami. W przewodzie jest ich zawsze tyle samo – także wtedy, gdy prąd nie płynie.
  - id: sledzony
    name: Śledzony elektron
    text: Zwykły elektron, niczym się nie wyróżnia. Włącz „Śledź jeden elektron”, żeby zobaczyć jego drogę.
  - id: pole
    name: Pole elektryczne
    text: Żółte strzałki. Pojawia się w całym przewodzie, gdy podłączysz baterię. Popycha elektrony w stronę **przeciwną** do strzałek.
  - id: srednia
    name: Średnie położenie elektronów
    text: Limonkowa obręcz. Bez napięcia stoi. Pod napięciem pełznie razem z całą chmurą elektronów – z prędkością dryfu.
```

```callout
kind: definicja
title: Prąd elektryczny
text: '**Prąd elektryczny** to uporządkowany ruch ładunków elektrycznych. W metalowym przewodzie poruszają się **elektrony swobodne**: do ich bezładnej bieganiny dochodzi powolne przesuwanie się w jedną stronę, wywołane przez **pole elektryczne** w przewodzie.'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'W prawdziwym przewodzie jonów i elektronów jest niewyobrażalnie wiele, a elektrony pędzą **miliardy razy** szybciej, niż pełznie cała chmura. W modelu ruch chaotyczny jest tylko około dziesięciu razy szybszy od dryfu – inaczej dryfu nie dałoby się zauważyć. Elektrony to też nie twarde kulki odbijające się od jonów jak piłki; tak je tylko rysujemy.'
```

## Trzy prędkości

W przewodzie z prądem dzieją się naraz trzy różne rzeczy. Każda ma swoją prędkość – i różnice między nimi są gigantyczne.

| co się porusza | z jaką prędkością | porównanie |
|---|---|---|
| pojedynczy elektron, chaotycznie | ponad 1000 km/s | z Warszawy do Rzymu w sekundę |
| cała chmura elektronów (**dryf**) | mniej niż 0,1 mm/s | wielokrotnie wolniej niż ślimak |
| „wiadomość o włączeniu” (pole elektryczne) | około 200 000 km/s | pięć razy dookoła Ziemi w sekundę |

Liczby dotyczą zwykłego miedzianego przewodu z prądem, jaki płynie przez małą żarówkę. (W próżni zmiana pola biegnie 300 000 km/s; wzdłuż przewodu w plastikowej izolacji – nieco wolniej, około 200 000 km/s.)

```steps
title: Dlaczego więc żarówka świeci od razu?
steps:
  - icon: 🔌
    text: Przewód jest **pełen** elektronów swobodnych – od zawsze, na całej długości. Także tuż przy żarówce.
  - icon: ⚡
    text: Gdy zamykasz obwód, wzdłuż całego przewodu rozchodzi się **pole elektryczne**. Biegnie prawie z prędkością światła.
  - icon: 👥
    text: Pole popycha **wszystkie** elektrony niemal jednocześnie. Te w żarówce ruszają tak samo szybko jak te przy włączniku.
  - icon: 💡
    text: Żarówka świeci dzięki elektronom, które **już w niej były**. Nie czeka, aż dopełzną do niej elektrony od włącznika – to trwałoby godziny.
  - title: Wniosek
    text: 'Szybko biegnie **pole**, a nie elektrony. Elektrony tylko posłusznie – i bardzo powoli – się przesuwają.'
done: Zagadka rozwiązana!
```

## Trzy porównania i ich granice

Trudno wyobrazić sobie coś, co rusza wszędzie naraz. Pomagają porównania – ale każde gdzieś zawodzi.

```steps
title: Jak to sobie wyobrazić?
steps:
  - icon: 🚰
    title: Wąż pełen wody
    text: Wąż ogrodowy jest już pełny. Odkręcasz kran i woda **od razu** leci z drugiego końca – choć ta, która właśnie wypłynęła z kranu, dotrze tam dużo później.
  - icon: 🚲
    title: Łańcuch rowerowy
    text: Naciskasz pedał i **cały** łańcuch rusza jednocześnie. Żadne ogniwo nie musi „dobiec” do tylnego koła.
  - icon: 🧍
    title: Kolejka
    text: Kolejka przesuwa się o krok. Każdy zrobił tylko jeden krok, a jednak ktoś właśnie wszedł, a ktoś inny wyszedł.
  - title: Gdzie porównania zawodzą?
    text: 'W wężu cząsteczki wody naciskają na siebie bezpośrednio, a w łańcuchu ogniwo ciągnie sąsiednie ogniwo. W przewodzie elektrony nie popychają się mechanicznie jak wagoniki – każdy elektron z osobna jest popychany przez **pole elektryczne**, które rozchodzi się wzdłuż całego przewodu. I jeszcze jedno: woda przy zakręconym kranie stoi, a elektrony w przewodzie nigdy nie stoją – pędzą chaotycznie cały czas, z prądem czy bez.'
done: Rozumiem
```

## W którą stronę płynie prąd?

Tu czeka pułapka, o której trzeba wiedzieć.

Zanim odkryto elektrony, fizycy musieli się umówić, w którą stronę „płynie prąd”. Umówili się, że **od bieguna dodatniego (+) baterii do ujemnego (−)**. Ta umowa obowiązuje do dziś na wszystkich schematach.

Dopiero później okazało się, że w metalach poruszają się elektrony, a te są ujemne – więc suną **odwrotnie**: od bieguna − do bieguna +. (Wszystkie wzory i obliczenia działają tak samo dobrze, ważne tylko, by pamiętać o tej umowie.)

```callout
kind: zapamietaj
title: Dwa kierunki, jedna umowa
text: '**Umowny kierunek prądu**: od + do −. **Elektrony w metalu**: od − do +. Oba opisy mówią o tym samym prądzie. Na schematach zawsze używamy kierunku umownego.'
```

## Przewodniki i izolatory

Dlaczego prąd swobodnie płynie przez miedziany drut, a nie płynie przez plastikową osłonkę, która go otacza?

- W **przewodnikach** (metale, grafit) są elektrony swobodne, które mogą się przesuwać po całym materiale.
- W **izolatorach** (plastik, guma, szkło, suche drewno) każdy elektron jest mocno związany ze swoim atomem. Pole elektryczne może go najwyżej trochę odchylić, ale nie pociągnie go przez materiał.

Dlatego miedziany drut owijamy plastikiem: środkiem płynie prąd, a osłonka nie puszcza go na boki – do Twojej ręki.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Czym jest prąd elektryczny w metalowym przewodzie?
    options:
      - text: uporządkowanym ruchem elektronów swobodnych
        correct: true
      - text: ruchem jonów dodatnich
        feedback: Jony w metalu tkwią w sieci i tylko drgają. Poruszają się elektrony swobodne.
      - text: ruchem atomów miedzi wzdłuż przewodu
  - question: Bateria nie jest podłączona. Co robią elektrony swobodne w przewodzie?
    options:
      - text: pędzą chaotycznie we wszystkie strony, ale średnio nigdzie się nie przesuwają
        correct: true
      - text: stoją w miejscu
        feedback: Elektrony swobodne nigdy nie stoją. Bez pola ich ruch jest po prostu bezładny.
      - text: płyną powoli w jedną stronę
  - question: Dlaczego lampa zapala się od razu po naciśnięciu włącznika?
    options:
      - text: Bo pole elektryczne rozchodzi się wzdłuż przewodu niemal z prędkością światła i popycha wszystkie elektrony jednocześnie.
        correct: true
      - text: Bo elektrony pędzą od włącznika do lampy z prędkością światła.
        feedback: Elektrony przesuwają się w jedną stronę wolniej niż ślimak. Szybkie jest pole.
      - text: Bo w lampie jest mała bateria.
  - question: Co popycha elektron, który znajduje się w środku długiego przewodu?
    options:
      - text: pole elektryczne w tym miejscu przewodu
        correct: true
      - text: elektrony, które dobiegły do niego od baterii
        feedback: Elektrony od baterii potrzebowałyby na to godzin. Pole dociera wszędzie w ułamku sekundy.
      - text: jony miedzi
  - question: Na schemacie strzałka prądu biegnie od „+” do „−”. W którą stronę przesuwają się elektrony?
    options:
      - text: w przeciwną – od „−” do „+”
        correct: true
      - text: w tę samą
        feedback: Elektrony są ujemne, więc pole pcha je przeciwnie do umownego kierunku prądu.
      - text: w obie strony po równo
```

## Podsumowanie

- Metal to sieć **jonów dodatnich**, między którymi pędzą **elektrony swobodne**. Przewód jest pełen takich elektronów przez cały czas, niezależnie od tego, czy włącznik jest włączony, czy wyłączony.
- Gdy podłączymy źródło napięcia, w całym przewodzie pojawia się **pole elektryczne**, które popycha wszystkie elektrony naraz.
- **Prąd elektryczny** to powolny, uporządkowany dryf elektronów nałożony na ich chaotyczny ruch.
- Dryf elektronów jest wolniejszy niż ruch ślimaka. Z prędkością bliską prędkości światła rozchodzi się nie chmura elektronów, lecz samo **pole elektryczne**.
- **Umowny kierunek prądu** wskazuje od + do −, natomiast elektrony w metalu przesuwają się w przeciwną stronę (od − do +).
