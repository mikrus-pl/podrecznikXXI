---
title: "Silnik elektryczny: magnesy, które się gonią"
requirements: ["VII.6", "VII.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, że silnik elektryczny działa dzięki oddziaływaniu magnetycznemu,
  - opiszesz, dlaczego elektromagnes między magnesami obraca się, ale bez komutatora staje,
  - wyjaśnisz, do czego służy komutator,
  - podasz przykłady urządzeń z silnikiem elektrycznym i nazwiesz przemianę energii.
keywords: [silnik elektryczny, elektromagnes, wirnik, magnesy, komutator, szczotki, oddziaływanie magnetyczne, energia elektryczna, energia mechaniczna]
---

## Ile silników jest w Twoim domu?

Wentylator, odkurzacz, pralka, suszarka do włosów, mikser, wiertarka. W telefonie jest maleńki silnik, który wprawia go w drgania. W hulajnodze elektrycznej silnik jest ukryty w kole. W każdym z tych urządzeń silnik zamienia energię prądu w ruch obrotowy.

Co sprawia, że oś silnika się kręci? Odpowiedź znasz już z lekcji o elektromagnesie: **bieguny różnoimienne się przyciągają, a jednoimienne odpychają**. Trzeba tylko sprytnie to wykorzystać.

## Elektromagnes na osi

```steps
title: Pomysł na silnik
steps:
  - icon: 🧲
    text: 'Ustawiamy dwa magnesy naprzeciw siebie: z lewej biegun N, z prawej biegun S.'
  - icon: 🔄
    text: 'Między nimi na osi umieszczamy **elektromagnes**, który może się obracać. Tę obracającą się część nazywamy **wirnikiem**.'
  - icon: ⚡
    text: 'Gdy płynie prąd, wirnik ma bieguny N i S. Magnesy przyciągają jego biegun różnoimienny i odpychają jednoimienny – wirnik zaczyna się obracać.'
  - icon: ❓
    title: Czy to wystarczy?
    text: 'Sprawdźmy w scenie, co się stanie, gdy wirnik obróci się do magnesów biegunami różnoimiennymi.'
done: Sprawdźmy
```

```scene
model: fizyka/elektromagnes
title: Silnik elektryczny
caption: 'Widok z przodu. Komutator rysujemy na osi, przed wirnikiem. Kropka na wirniku pozwala śledzić jeden jego koniec. Limonkowa strzałka pokazuje, w którą stronę magnesy obracają wirnik – im dłuższa, tym mocniej. Tarcie jest umowne. Pod koniec przebiegu prąd wyłącza się sam i wirnik zwalnia.'
height: 450
params: { tryb: silnik }
controls:
  - { id: wlacznik, label: Prąd, type: toggle, value: false }
  - { id: komutator, label: Komutator, type: toggle, value: true }
  - id: kierunek
    label: Kierunek prądu
    type: choice
    value: a
    options:
      - { value: a, label: w jedną stronę }
      - { value: b, label: w drugą stronę }
steps:
  - title: Budowa
    text: 'Z lewej magnes zwrócony biegunem N, z prawej – biegunem S. Między nimi **wirnik**: elektromagnes na osi. Prąd z baterii dopływa do niego przez **szczotki**. Na razie prąd jest wyłączony.'
    state: { wlacznik: false, komutator: false, kierunek: a, kat: 90 }
  - title: Włączamy prąd – bez komutatora
    text: 'Wirnik ma bieguny. Jego biegun N jest przyciągany do bieguna S magnesu, a biegun S – do bieguna N. Wirnik się obraca… ale tylko do chwili, gdy stanie biegunami naprzeciw biegunów różnoimiennych. Chwilę się kołysze i staje – zupełnie jak igła kompasu.'
    state: { wlacznik: true, komutator: false, kierunek: a, kat: 90 }
  - title: Dlaczego stanął?
    text: 'W położeniu poziomym magnesy ciągną wirnik wzdłuż jego długości, a nie w bok. Nie ma już nic, co by go obracało. Gdyby się z rozpędu obrócił dalej, magnesy ściągnęłyby go z powrotem.'
    state: { wlacznik: true, komutator: false, kierunek: a, kat: 0 }
  - title: Komutator
    text: 'Zamiast dwóch pełnych pierścieni montujemy **komutator** – pierścień przecięty na dwie połówki. Obraca się razem z wirnikiem, a nieruchome szczotki dotykają raz jednej, raz drugiej połówki.'
    focus: komutator
    state: { wlacznik: false, komutator: true, kierunek: a, kat: 90 }
  - title: Silnik się kręci
    text: 'Włączamy prąd. Za każdym razem, gdy wirnik dochodzi do położenia poziomego, połówki komutatora zamieniają się miejscami pod szczotkami. Prąd w wirniku płynie w drugą stronę i jego bieguny **zamieniają się**. Biegun, który był przyciągany, jest teraz odpychany – i wirnik kręci się dalej.'
    state: { wlacznik: true, komutator: true, kierunek: a, kat: 90 }
  - title: W drugą stronę
    text: 'Zamieniamy bieguny baterii. Bieguny wirnika są teraz zamienione, więc silnik kręci się w przeciwną stronę.'
    state: { wlacznik: true, komutator: true, kierunek: b, kat: 90 }
  - title: Martwe położenie
    text: 'Ustawiamy wirnik poziomo i włączamy prąd. Szczotki trafiają akurat w przerwy komutatora – prąd nie płynie i silnik nie rusza. Dlatego prawdziwe silniki mają kilka zwojnic ustawionych pod różnymi kątami: zawsze któraś jest zasilana.'
    state: { wlacznik: true, komutator: true, kierunek: a, kat: 0 }
parts:
  - id: magnes-n
    name: Magnes – biegun N
    text: 'Nieruchomy magnes. Razem z magnesem po prawej tworzy **stojan** – nieruchomą część silnika.'
  - id: magnes-s
    name: Magnes – biegun S
    text: 'Drugi nieruchomy magnes. Pole między magnesami biegnie od N do S.'
  - id: wirnik
    name: Wirnik
    text: 'Elektromagnes na osi. Gdy płynie prąd, ma bieguny N i S, które magnesy przyciągają albo odpychają.'
  - id: komutator
    name: Komutator
    text: 'Pierścień przecięty na dwie odizolowane połówki. Co pół obrotu odwraca kierunek prądu w wirniku.'
  - id: szczotki
    name: Szczotki
    text: 'Nieruchome styki (często z grafitu), które ocierają się o komutator i doprowadzają prąd do obracającego się wirnika.'
  - id: bateria
    name: Bateria
    text: 'Źródło prądu. Gdy zamienimy jej bieguny, silnik zacznie się kręcić w drugą stronę.'
  - id: moment
    name: Kierunek obracania
    text: 'Limonkowa strzałka pokazuje, w którą stronę magnesy obracają w tej chwili wirnik. Bez komutatora zmienia kierunek, z komutatorem – zawsze ten sam.'
```

```callout
kind: zapamietaj
title: Jak działa silnik elektryczny?
text: 'Silnik elektryczny działa dzięki **oddziaływaniu magnetycznemu**: nieruchome magnesy przyciągają i odpychają bieguny elektromagnesu na osi (wirnika). **Komutator** co pół obrotu zmienia kierunek prądu w wirniku, a więc zamienia jego bieguny. Dzięki temu magnesy zawsze obracają wirnik w tę samą stronę.'
```

## Jaka energia zamienia się w jaką?

Bateria albo gniazdko dostarcza silnikowi **energii elektrycznej**. Silnik zamienia ją na **energię mechaniczną** – obracanie osi, a dalej śmigła wentylatora, bębna pralki albo koła hulajnogi.

Część energii zamienia się jednak w **ciepło**: przewody wirnika się nagrzewają, a łożyska i szczotki trą. Dlatego silnik po dłuższej pracy jest ciepły. Dobre silniki elektryczne zamieniają na pracę mechaniczną nawet ponad 90% energii elektrycznej – dużo więcej niż silniki spalinowe w samochodach.

```steps
title: Prawdziwy silnik z bliska
steps:
  - icon: 🔁
    text: 'W prawdziwym silniku wirnik ma kilka, a często kilkanaście zwojnic na wspólnym żelaznym rdzeniu. Komutator ma wtedy więcej działek. Silnik kręci się wtedy równo i rusza z każdego położenia.'
  - icon: 🧲
    text: 'Zamiast magnesów trwałych duże silniki mają w stojanie elektromagnesy.'
  - icon: 🚗
    text: 'Silniki w samochodach elektrycznych, pralkach i dronach często nie mają komutatora ani szczotek. Prąd w zwojnicach przełącza elektronika – ale zasada jest ta sama: magnesy się gonią.'
done: Rozumiem
```

## Doświadczenie: najprostszy silnik

**Problem badawczy:** Czy zwojnica z prądem obróci się między magnesami?

**Potrzebujesz:** baterii 1,5 V (paluszek), okrągłego magnesu neodymowego, ok. 50 cm cienkiego drutu miedzianego w lakierze, dwóch agrafek, taśmy klejącej, drobnego papieru ściernego.

1. Nawiń drut na palec – ok. 10 zwojów. Zdejmij zwojnicę z palca, a końce owiń kilka razy wokół niej, żeby się nie rozwijała. Końce wyprostuj w przeciwne strony – to oś.
2. Na **jednym** końcu zeszlifuj lakier dookoła. Na **drugim** – tylko z jednej strony (od góry), gdy zwojnica stoi pionowo. To Twój „komutator”.
3. Przyklej agrafki taśmą do biegunów baterii tak, żeby ich oczka tworzyły podpórki. Na środku baterii połóż magnes.
4. Włóż oś zwojnicy w oczka agrafek. Lekko pchnij zwojnicę.

Uważaj: magnes neodymowy jest bardzo silny. Nie zbliżaj go do telefonu ani kart płatniczych. Gdy przyskoczy do innego magnesu, może przyciąć palce. Drut i bateria się nagrzewają – odłączaj obwód po kilkunastu sekundach.

```reveal
title: Co się dzieje i dlaczego?
prompt: 'Dlaczego jeden koniec osi szlifujemy tylko z jednej strony? Co zrobić, jeśli zwojnica się nie kręci?'
hint: 'Pomyśl, co robi komutator w silniku ze sceny.'
answer: 'Gdy zwojnica się obraca, odsłonięta część drutu dotyka agrafki tylko przez pół obrotu. Przez tę połowę płynie prąd i magnes przyciąga albo odpycha zwojnicę. Przez drugą połowę prąd nie płynie i zwojnica obraca się z rozpędu – nie jest ściągana z powrotem. Działa to podobnie jak komutator: magnes zawsze popycha zwojnicę w tę samą stronę. Jeśli zwojnica się nie kręci: popchnij ją w drugą stronę, sprawdź, czy lakier jest dobrze zeszlifowany, czy zwojnica jest dobrze wyważona i czy bateria nie jest rozładowana.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Na jakim oddziaływaniu opiera się działanie silnika elektrycznego?
    options:
      - text: na oddziaływaniu magnetycznym między magnesami a elektromagnesem
        correct: true
      - text: na oddziaływaniu grawitacyjnym
        feedback: Silnik kręci się także w kosmosie i w każdym położeniu. Napędzają go siły magnetyczne.
      - text: na tarciu szczotek o komutator
        feedback: Tarcie szczotek tylko hamuje silnik. Obracają go przyciągające się i odpychające bieguny.
  - question: Dlaczego elektromagnes między magnesami bez komutatora obraca się tylko trochę, a potem staje?
    options:
      - text: Ustawia się biegunami naprzeciw biegunów różnoimiennych i tam zostaje – jak igła kompasu.
        correct: true
      - text: Bo bateria się rozładowuje.
        feedback: Bateria działa dalej. Wirnik staje, bo przyciąganie trzyma go w jednym położeniu.
      - text: Bo magnesy przestają działać.
        feedback: Magnesy działają cały czas – to one trzymają wirnik w jednym położeniu.
  - question: Do czego służy komutator?
    options:
      - text: Co pół obrotu odwraca kierunek prądu w wirniku, więc zamienia jego bieguny.
        correct: true
      - text: Zwiększa napięcie baterii.
        feedback: Komutator nie zmienia napięcia – zmienia tylko kierunek prądu w wirniku.
      - text: Chłodzi silnik.
        feedback: Komutator nie chłodzi silnika. Przełącza kierunek prądu w wirniku.
  - question: Jak sprawić, żeby silnik kręcił się w przeciwną stronę?
    options:
      - text: zamienić bieguny baterii
        correct: true
      - text: wyjąć komutator
        feedback: Bez komutatora silnik w ogóle przestanie się kręcić.
      - text: dołożyć drugą baterię tak samo połączoną
        feedback: Silnik kręciłby się szybciej, ale w tę samą stronę.
  - question: Jaka przemiana energii zachodzi w silniku elektrycznym?
    options:
      - text: energia elektryczna → energia mechaniczna (i trochę ciepła)
        correct: true
      - text: energia mechaniczna → energia elektryczna
        feedback: Tak działa prądnica, nie silnik.
      - text: energia cieplna → energia elektryczna
        feedback: Silnik pobiera energię elektryczną. Ciepło to tylko ta jej część, która nie zamieniła się w ruch.
```

## Podsumowanie

- Silnik elektryczny działa dzięki **oddziaływaniu magnetycznemu**: nieruchome magnesy przyciągają i odpychają bieguny elektromagnesu na osi – **wirnika**.
- Bez dodatkowego urządzenia wirnik ustawia się biegunami naprzeciw biegunów różnoimiennych i staje, jak igła kompasu.
- **Komutator** co pół obrotu zmienia kierunek prądu w wirniku i zamienia jego bieguny – dlatego wirnik kręci się stale w jedną stronę. Prąd doprowadzają do niego nieruchome **szczotki**.
- Zamiana biegunów baterii zmienia kierunek obrotów silnika.
- Silnik zamienia energię elektryczną na mechaniczną; część energii zamienia się w ciepło.
