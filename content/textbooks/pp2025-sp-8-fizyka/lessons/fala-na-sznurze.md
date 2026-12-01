---
title: "Fala na sznurze: drganie, które wędruje"
requirements: ["VIII.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest fala mechaniczna i jak powstaje,
  - 'odróżnisz to, co w fali wędruje (zaburzenie i energia), od tego, co drga na miejscu (cząsteczki ośrodka),'
  - porównasz falę poprzeczną i falę podłużną oraz wyjaśnisz, dlaczego fala mechaniczna potrzebuje ośrodka.
keywords: [fala mechaniczna, zaburzenie, energia, fala poprzeczna, fala podłużna, ośrodek, grzbiet, dolina, zagęszczenie, rozrzedzenie]
---

## Korek na jeziorze i fala na stadionie

Wrzuć kamyk do spokojnego jeziora. W miejscu uderzenia powstają kręgi, które równym tempem rozchodzą się we wszystkie strony, aż dotrą do brzegu. Teraz popatrz na mały korek (albo kaczkę) unoszący się kilkanaście metrów dalej na wodzie. Czy nadbiegająca fala zabiera korek ze sobą i doprowadza go do brzegu?

Jeśli przyjrzysz się uważnie – **wcale nie**! Gdy fala dociera do korka, unosi go w górę, potem opuszcza w dół, może jeszcze raz w górę i w dół... i biegnie dalej. Korek zostaje niemal w tym samym miejscu, w którym był!

Jeszcze wyraźniej widać to na stadionie podczas **meksykańskiej fali**. Przez trybuny w kilka sekund mknie wielka fala podniesionych rąk. Czy którykolwiek z kibiców biegnie dookoła stadionu? Ani jeden! Każda osoba tylko wstaje i siada na własnym krzesełku – chwilę po swoim sąsiedzie.

To właśnie jest sedno jednego z najważniejszych pojęć w całej fizyce: **fali mechanicznej**.

## Co wędruje w fali, a co zostaje na miejscu?

Wyobraź sobie długi sznur (albo skakankę) rozłożony na podłodze. Jeden koniec jest przywiązany do klamki, a drugi trzymasz w ręku. W połowie długości sznura wiążemy jaskrawą czerwoną wstążkę, żeby łatwo ją śledzić. Teraz wykonujesz ręką jeden szybki ruch: w górę i z powrotem w dół.

Po sznurze natychmiast biegnie garbek – aż do samej klamki! Dlaczego tak się dzieje? Prześledźmy to kawałek po kawałku.

```scene
model: fizyka/fala-na-linie
title: Garbek biegnie, wstążka zostaje
caption: 'Ręka szarpie końcem długiego sznura. Czerwona wstążka jest zawiązana w połowie widocznego sznura, a niebieska kreska pod nią pokazuje jej miejsce. Sznur ciągnie się dalej poza kadr.'
height: 440
params: { liczby: false, sznur: true }
controls:
  - { id: impuls, label: Jedno szarpnięcie, type: toggle, value: true }
  - { id: czestotliwosc, label: Tempo ręki, type: slider, min: 0.5, max: 2, step: 0.25, value: 1, unit: Hz }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Jedno szarpnięcie
    text: 'Ręka wykonuje jeden szybki ruch: w górę i z powrotem w dół. Po sznurze biegnie **garbek**, a za nim sznur znów leży spokojnie. Po chwili ręka szarpie jeszcze raz.'
    focus: zrodlo
    state: { rodzaj: poprzeczna, impuls: true, czestotliwosc: 1, amplituda: 40, osrodek: true, zwolnij: false }
  - title: Sąsiad ciągnie sąsiada
    text: 'Zwolnijmy. Każdy kawałek sznura idzie w górę dopiero wtedy, gdy pociągnie go kawałek bliżej ręki. Dlatego garbek przesuwa się dalej i dalej.'
    focus: sprezyna
    state: { impuls: true, zwolnij: true }
  - title: Wstążka podskakuje w miejscu
    text: 'Patrz na wstążkę. Gdy dobiega do niej garbek, unosi się i opada – i znów wisi nad swoją kreską. **Nie** jedzie razem z garbkiem w prawo.'
    focus: zwoj
    distance: 4.2
    state: { impuls: true, zwolnij: true }
  - title: Co biegnie dalej?
    text: 'Dalej, za wstążką, biegnie już tylko **zaburzenie kształtu** i niesiona przez nie **energia** – strzałka pokazuje kierunek biegu fali. Kawałek sznura z ręki zostaje przy ręce.'
    focus: kierunek
    state: { impuls: true, zwolnij: false }
  - title: Ręka drga bez przerwy
    text: 'Teraz ręka porusza się rytmicznie w górę i w dół. Po sznurze biegną na zmianę **grzbiety** i **doliny**. Wstążka drga wokół swojej kreski – tak samo jak ręka, tylko trochę później.'
    state: { impuls: false, czestotliwosc: 1, zwolnij: false }
  - title: Szybsze drgania ręki
    text: 'Ręka drga dwa razy częściej. Grzbiety leżą gęściej, a wstążka podskakuje częściej – ale dalej **na swoim miejscu**.'
    focus: zwoj
    distance: 4.6
    state: { impuls: false, czestotliwosc: 2, zwolnij: false }
parts:
  - id: zrodlo
    name: Ręka – źródło drgań
    text: Porusza końcem sznura. To ona wprowadza zaburzenie i dostarcza energii.
  - id: sprezyna
    name: Sznur – ośrodek
    text: Jego kawałki są połączone i ciągną się nawzajem – dlatego zaburzenie może po nim wędrować.
  - id: zwoj
    name: Wstążka
    text: Zawiązana na środku widocznego sznura. Podskakuje i opada, ale zawsze wraca nad swoją kreskę.
  - id: kierunek
    name: Kierunek biegu fali
    text: Pokazuje, dokąd fala niesie zaburzenie i energię – od ręki w głąb sznura.
```

```steps
title: Jak drganie wędruje po sznurze?
steps:
  - icon: ✋
    title: 1. Źródło drgań
    text: 'Twoja ręka podnosi pierwszy fragment sznura do góry. To on jest **źródłem zaburzenia**.'
  - icon: 🔗
    title: 2. Sąsiad ciągnie sąsiada
    text: 'Włókna sznura są ze sobą połączone. Kiedy pierwszy kawałek idzie w górę, ciągnie za sobą sąsiedni – drugi kawałek. Ten z kolei pociąga trzeci.'
  - icon: 🎀
    title: 3. Co robi czerwona wstążka?
    text: 'Gdy zaburzenie dociera do środka sznura, czerwona wstążka podskakuje **w górę i opada w dół**. Nie przesuwa się w stronę klamki – zostaje w połowie sznura!'
  - icon: ⚡
    title: 4. Co dociera do klamki?
    text: 'Do klamki nie dotarł kawałek sznura z Twojej ręki! Dotarło tam **zaburzenie kształtu** oraz **energia**, którą przekazuje dłoń – gdyby klamka była luźna, sznur potrafiłby nią szarpnąć.'
done: Rozumiem – sznur drga na miejscu, wędruje zaburzenie!
```

Gdy zamiast jednego szarpnięcia poruszasz ręką rytmicznie w górę i w dół, po sznurze biegnie cały szereg kolejnych **grzbietów** (miejsc najwyższych) i **dolin** (miejsc najniższych). Każdy kawałek sznura wykonuje wtedy ruch drgający wokół swojego położenia równowagi – tylko każdy z niewielkim opóźnieniem względem poprzedniego.

```callout
kind: definicja
title: Fala mechaniczna
text: '**Fala mechaniczna** to rozchodzące się w ośrodku (np. w sznurze, wodzie, powietrzu) zaburzenie w postaci drgań. Fala przenosi **energię** z miejsca na miejsce, ale **nie przenosi substancji** (cząsteczki ośrodka drgają wokół swoich położeń równowagi).'
```

```callout
kind: uwaga
title: Największe nieporozumienie o falach
text: 'Na co dzień mówimy „fala płynie”, więc łatwo pomyśleć, że woda z głębi jeziora płynie razem z falą do brzegu. To złudzenie! W głębszej wodzie woda nie wędruje przed siebie – tylko unosi się i opada. Dopiero na samym płytkim brzegu dno hamuje dolną część fali, dlatego grzbiet się przewraca i wlewa na piasek.'
```

## Dwa rodzaje fal: poprzeczna i podłużna

Czy drgania w fali zawsze odbywają się w górę i w dół, tak jak na sznurze? Sprawdźmy to na długiej, miękkiej sprężynie (np. zabawkowej sprężynie Slinky położonej na gładkim stole).

```scene
model: fizyka/fala-na-linie
title: Sprężyna – w poprzek i wzdłuż
caption: 'Ręka porusza końcem długiej sprężyny w poprzek albo wzdłuż. Śledź niebieski zwój i niebieską kreskę pod nim – to jego stałe miejsce.'
height: 440
params: { liczby: false }
controls:
  - id: rodzaj
    label: Ruch ręki
    type: choice
    options: [{ value: poprzeczna, label: w bok }, { value: podluzna, label: wzdłuż }]
    value: poprzeczna
  - { id: impuls, label: Jedno pchnięcie, type: toggle, value: false }
  - { id: osrodek, label: Sprężyna (ośrodek), type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Machamy w bok
    text: 'Ręka macha końcem sprężyny w bok. Wzdłuż sprężyny biegną grzbiety i doliny – to **fala poprzeczna**.'
    focus: zrodlo
    state: { rodzaj: poprzeczna, impuls: false, czestotliwosc: 1, amplituda: 30, osrodek: true, zwolnij: false }
  - title: Zwój drga prostopadle
    text: 'Zwolnijmy. Niebieski zwój porusza się w poprzek, a fala biegnie wzdłuż sprężyny. Kierunki są do siebie **prostopadłe**.'
    focus: zwoj
    distance: 4.2
    state: { rodzaj: poprzeczna, impuls: false, zwolnij: true }
  - title: Jedno pchnięcie wzdłuż
    text: 'Ręka raz pcha koniec sprężyny do przodu i cofa. Zwoje ściskają się w **zagęszczenie**, które biegnie w prawo, a tuż za nim – **rozrzedzenie**.'
    focus: sprezyna
    state: { rodzaj: podluzna, impuls: true, zwolnij: true }
  - title: Pchamy rytmicznie
    text: 'Gdy ręka pcha i ciągnie bez przerwy, zagęszczenia i rozrzedzenia biegną jedno za drugim. To **fala podłużna** – tak biegnie dźwięk w powietrzu.'
    state: { rodzaj: podluzna, impuls: false, zwolnij: false }
  - title: Zwój drga równolegle
    text: 'Niebieski zwój przesuwa się teraz trochę w przód i w tył – wzdłuż tej samej linii, po której biegnie fala, czyli **równolegle**. I znów wraca nad swoją kreskę.'
    focus: zwoj
    distance: 4.2
    state: { rodzaj: podluzna, impuls: false, zwolnij: true }
  - title: Bez sprężyny
    text: 'Zabieramy sprężynę. Ręka dalej drga, ale nic nie przekazuje drgań dalej – fali nie ma. Fala mechaniczna potrzebuje **ośrodka**.'
    focus: zrodlo
    state: { rodzaj: poprzeczna, impuls: false, osrodek: false, zwolnij: false }
parts:
  - id: zrodlo
    name: Ręka – źródło drgań
    text: Porusza końcem sprężyny w bok albo wzdłuż. Od kierunku tego ruchu zależy rodzaj fali.
  - id: sprezyna
    name: Sprężyna – ośrodek
    text: Zwoje są połączone i popychają albo ciągną sąsiadów. W fali podłużnej widać na niej zagęszczenia i rozrzedzenia.
  - id: zwoj
    name: Wyróżniony zwój
    text: Drga wokół jednego miejsca – w poprzek (fala poprzeczna) albo wzdłuż (fala podłużna). Nie wędruje z falą.
  - id: kierunek
    name: Kierunek biegu fali
    text: Fala biegnie wzdłuż sprężyny, od ręki w prawo – w obu rodzajach fali.
```

Można wprawić ją w drgania na dwa zupełnie różne sposoby:

1. **Machając końcem w bok (w lewo i w prawo).** Wtedy zwoje sprężyny drgają **prostopadle** do kierunku, w którym biegnie fala (fala biegnie wzdłuż stołu, a zwoje latają na boki). Taką falę nazywamy **falą poprzeczną**. Składa się ona z naprzemiennych **grzbietów** i **dolin**.
2. **Popychając koniec wzdłuż sprężyny (do przodu i do tyłu).** Wtedy kilka zwojów ściska się blisko siebie, tworząc **zagęszczenie**. To zagęszczenie błyskawicznie wędruje wzdłuż sprężyny do drugiego końca, a za nim biegnie **rozrzedzenie** (miejsce, gdzie zwoje są odsunięte dalej od siebie). Każdy pojedynczy zwój drga tylko trochę w przód i w tył – czyli **równolegle** do kierunku rozchodzenia się fali! To jest **fala podłużna**.

```callout
kind: definicja
title: Fala poprzeczna i fala podłużna
text: 'W **fali poprzecznej** cząstki ośrodka drgają **prostopadle** do kierunku biegu fali (powstają grzbiety i doliny). W **fali podłużnej** cząstki ośrodka drgają **równolegle** do kierunku biegu fali (powstają zagęszczenia i rozrzedzenia).'
```

Porównajmy oba rodzaje fal w jednej tabeli:

| Cecha | Fala poprzeczna | Fala podłużna |
|---|---|---|
| Kierunek drgań cząstek względem biegu fali | prostopadły (np. góra–dół, gdy fala biegnie w prawo) | równoległy (przód–tył, wzdłuż tej samej linii co bieg fali) |
| Co widać na fali? | grzbiety i doliny | zagęszczenia i rozrzedzenia |
| Gdzie występuje? | sznur, struna gitary, sprężyna machana w bok | sprężyna popychana wzdłuż, dźwięk w powietrzu i w wodzie |
| Czy przenosi materię? | nie – przenosi tylko zaburzenie i energię | nie – przenosi tylko zaburzenie i energię |

```callout
kind: ciekawostka
title: A fale na wodzie?
text: 'Fale na powierzchni wody są jeszcze ciekawsze! Cząsteczki wody nie poruszają się wyłącznie po linii pionowej – krążą po małych kółkach (trochę w górę, w przód, w dół i z powrotem w tył). To połączenie ruchu poprzecznego i podłużnego, ale najważniejsza zasada pozostaje ta sama: po przejściu fali cząsteczka wraca na swoje miejsce!'
```

## Dlaczego fala mechaniczna potrzebuje ośrodka?

Wróćmy do meksykańskiej fali na stadionie. Co by się stało, gdyby sektor po prawej stronie był zupełnie pusty – ani jednego kibica na krzesełkach? Fala zatrzymałaby się na granicy pustego sektora! Nikt nie odebrałby sygnału od sąsiada i nie przekazał go dalej.

Dokładnie tak samo działa każda fala mechaniczna. Przecięty w połowie sznur nie przeniesie fali na drugą stronę. Żeby zaburzenie mogło wędrować, potrzebne są **cząsteczki, które mogą się wzajemnie ciągnąć albo popychać** – czyli **ośrodek materialny** (ciało stałe, ciecz albo gaz). W całkowicie pustej przestrzeni, czyli w **próżni**, żadna fala mechaniczna nie może powstać ani się rozchodzić.

(W dalszej części podręcznika odkryjemy, że światło potrafi jednak biec przez kosmiczną próżnię – bo nie jest falą mechaniczną, lecz falą pola elektromagnetycznego. Na razie zostajemy w świecie materii: sznurów, wody i powietrza!)

```callout
kind: wskazowka
title: Doświadczenie do domu – korek i wstążka
text: '1. Nalej wody do dużej miski albo wanny i połóż na środku mały kawałek korka, liścia albo wykałaczkę. Stukaj delikatnie palcem w wodę przy brzegu miski – obserwuj, jak zachowuje się korek, gdy mijają go fale. 2. Poproś kogoś o potrzymanie drugiego końca długiej skakanki lub grubego sznurka z przywiązaną w środku kolorową nitką. Poruszaj swoim końcem w górę i w dół i sprawdź, w którą stronę porusza się nitka!'
```

## Ćwiczenia i zadania

```order
task: Ułóż kolejno etapy rozchodzenia się impulsu falowego wzdłuż sznura.
items:
  - 'Ręka wykonuje szybki ruch końcem sznura w górę i w dół.'
  - 'Pierwszy fragment sznura pociąga za sobą sąsiedni fragment.'
  - 'Zaburzenie dociera do środka sznura i unosi czerwoną wstążkę w górę.'
  - 'Wstążka opada z powrotem do położenia równowagi, pozostając w połowie sznura.'
  - 'Impuls dociera do drugiego końca sznura i lekko szarpie klamkę, przekazując jej energię.'
```

```match
title: Dopasuj pojęcie do właściwego przykładu lub opisu
pairs:
  - { left: 'fala poprzeczna', right: 'drgania sznura w górę i w dół, gdy impuls biegnie w prawo' }
  - { left: 'fala podłużna', right: 'zagęszczenia i rozrzedzenia biegnące wzdłuż sprężyny' }
  - { left: 'ośrodek', right: 'substancja (np. woda, sznur, powietrze), której cząsteczki przekazują drgania' }
  - { left: 'wstążka na sznurze', right: 'drga na miejscu wokół położenia równowagi – nie biegnie z falą' }
  - { left: 'próżnia', right: 'pusta przestrzeń, przez którą fala mechaniczna nie może biec' }
```

```reveal
title: Zadanie 1 – papierowy statek na stawie
prompt: 'Na spokojnym stawie unosi się papierowy stateczek. Ktoś wrzuca kamień $3\ \text{m}$ za stateczkiem, mając nadzieję, że fale dopchną go do przeciwległego brzegu. Czy ten plan zadziała? Wyjaśnij dlaczego.'
hint: 'Przypomnij sobie, co przenosi fala mechaniczna, a czego nie przenosi.'
answer: 'Plan **nie zadziała**. Fala na wodzie przenosi zaburzenie i energię, a nie samą wodę. Kiedy kręgi dotrą do stateczka, zacznie się on tylko kołysać w górę i w dół, pozostając niemal w tym samym miejscu. Do przesunięcia stateczka potrzebny byłby prąd wody albo podmuch wiatru.'
```

```reveal
title: Zadanie 2 – wstążka na sprężynie Slinky
prompt: 'Do środkowego zwoju rozciągniętej na stole sprężyny Slinky przywiązano kolorową nitkę. Ktoś energicznie popycha i cofa lewy koniec sprężyny wzdłuż stołu (w prawo i w lewo). W którą stronę porusza się fala? Jak porusza się nitka? Czy to fala poprzeczna, czy podłużna?'
hint: 'Porównaj kierunek ruchu nitki z kierunkiem, w którym biegną zagęszczenia zwojów.'
answer: 'Fala (kolejne zagęszczenia i rozrzedzenia) biegnie **wzdłuż stołu w prawo**. Kolorowa nitka drga na miejscu **w prawo i w lewo** – czyli wzdłuż tej samej linii, po której biegnie fala (równolegle). Jest to zatem **fala podłużna**.'
```

## Sprawdź się

```quiz
title: Sprawdź się – fala mechaniczna
questions:
  - question: 'Co przemieszcza się od jednego końca sznura do drugiego, gdy biegnie po nim fala?'
    options:
      - text: 'zaburzenie i energia'
        correct: true
      - text: 'cząsteczki sznura'
        feedback: 'Cząsteczki sznura drgają wokół swoich położeń równowagi i nigdzie nie uciekają.'
      - text: 'tylko kolorowa wstążka przywiązana w środku'
        feedback: 'Wstążka porusza się tylko w górę i w dół na tym samym miejscu.'
    explanation: 'Każda fala mechaniczna przenosi zaburzenie (drganie) i energię, natomiast substancja ośrodka zostaje na swoim miejscu.'
  - question: 'Gdy fala biegnie po poziomej linie w prawo, a kawałki liny drgają w górę i w dół, mamy do czynienia z...'
    options:
      - text: 'falą poprzeczną'
        correct: true
      - text: 'falą podłużną'
        feedback: 'W fali podłużnej drgania odbywają się w tę samą stronę (równolegle), w którą biegnie fala.'
      - text: 'próżnią'
        feedback: 'Próżnia to przestrzeń bez ośrodka, nie rodzaj fali.'
    explanation: 'Kierunek drgań (pionowy) jest prostopadły do kierunku biegu fali (poziomego) – to definicja fali poprzecznej.'
  - question: 'Co jest charakterystyczne dla fali podłużnej?'
    options:
      - text: 'wędrujące zagęszczenia i rozrzedzenia ośrodka'
        correct: true
      - text: 'wysokie grzbiety i głębokie doliny'
        feedback: 'Grzbiety i doliny tworzą falę poprzeczną.'
      - text: 'to, że może biec bez żadnego ośrodka'
        feedback: 'Każda fala mechaniczna – zarówno podłużna, jak i poprzeczna – potrzebuje ośrodka.'
    explanation: 'W fali podłużnej cząsteczki drgają wzdłuż kierunku biegu fali, raz zbliżając się do siebie (zagęszczenie), a raz oddalając (rozrzedzenie).'
  - question: 'Dlaczego fala mechaniczna NIE może rozchodzić się w próżni?'
    options:
      - text: 'Ponieważ w próżni nie ma cząsteczek, które mogłyby przekazywać sobie drgania.'
        correct: true
      - text: 'Ponieważ w próżni jest za zimno.'
        feedback: 'Temperatura nie jest tu przeszkodą – brakuje samych cząsteczek ośrodka.'
      - text: 'Ponieważ w próżni nie działa amplituda.'
        feedback: 'Amplituda to po prostu miara wychylenia – bez cząsteczek nie ma co drgać.'
    explanation: 'Fala mechaniczna polega na tym, że sąsiednie cząsteczki ośrodka ciągną się lub popychają. W próżni brakuje ośrodka.'
  - question: 'Które porównanie najlepiej oddaje sposób rozchodzenia się fali mechanicznej?'
    options:
      - text: 'meksykańska fala kibiców wstających i siadających na trybunach'
        correct: true
      - text: 'rzeka płynąca z gór do morza'
        feedback: 'W rzece sama woda przemieszcza się na setki kilometrów. W fali substancja zostaje na miejscu.'
      - text: 'piłka rzucona z jednego końca boiska na drugi'
        feedback: 'Rzucona piłka to przemieszczanie się materii, a nie rozchodzenie się drgań w ośrodku.'
    explanation: 'Podczas meksykańskiej fali każdy kibic porusza się tylko w górę i w dół na własnym miejscu, a po stadionie wędruje samo zaburzenie.'
```

## Podsumowanie

- **Fala mechaniczna** powstaje wtedy, gdy drganie jednego miejsca przekazywane jest kolejnym sąsiednim cząsteczkom ośrodka.
- Fala przenosi **zaburzenie i energię**, ale **nie przenosi materii** – wstążka na sznurze i korek na jeziorze drgają w miejscu.
- W **fali poprzecznej** drgania są prostopadłe do kierunku biegu fali (grzbiety i doliny), a w **fali podłużnej** – równoległe do niego (zagęszczenia i rozrzedzenia).
- Każda fala mechaniczna potrzebuje **ośrodka materialnego** (ciała stałego, cieczy lub gazu) – w próżni nie może się rozchodzić.
