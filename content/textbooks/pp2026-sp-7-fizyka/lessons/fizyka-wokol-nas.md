---
title: "Fizyka wokół nas: patrzę i pytam"
requirements: ["1.1"]
minutes: 45
status: szkic
goals:
  - zobaczysz, że fizyka dzieje się w zwykłym pokoju,
  - odróżnisz obserwację od wyjaśnienia,
  - ułożysz pytanie badawcze, na które da się odpowiedzieć doświadczeniem.
keywords: [fizyka, zjawisko fizyczne, obserwacja, pytanie badawcze]
---

## Zwykły pokój?

Wracasz ze szkoły. Rzucasz piłkę na podłogę — odbija się, ale za każdym razem trochę niżej. Na biurku stygnie herbata, a nad kubkiem unosi się para. Zegar tyka. Za oknem świeci Księżyc.

Nic ciekawego? Dla fizyka każda z tych rzeczy to **zagadka**. Dlaczego piłka nie odbija się do tej samej wysokości? Czy herbata stygnie zawsze tak samo szybko? Skąd zegar „wie”, ile to jedna sekunda?

Fizyka zaczyna się właśnie tak: od **patrzenia** i **pytania**.

## Pokój pełen zjawisk

Przejdź przewodnik krok po kroku. Potem przełącz się na „Odkrywaj” i klikaj przedmioty w pokoju.

```scene
model: fizyka/pokoj-zjawisk
title: Pokój pełen zjawisk
caption: Obracaj pokój, przybliżaj i klikaj przedmioty. Przełącznikiem pod modelem zgaś i zapal lampę.
height: 500
controls:
  - { id: swiatlo, label: Lampa świeci, type: toggle, value: true }
steps:
  - title: Rozejrzyj się
    text: To zwykły pokój. Wszystko, co tu się **rusza**, **świeci**, **grzeje** albo **brzmi**, to **zjawisko fizyczne**. Policz, ile zjawisk widzisz, zanim przejdziesz dalej.
    state: { swiatlo: true }
  - title: Piłka
    text: 'Piłka spada i odbija się — za każdym razem niżej, aż w końcu leży. **Patrzę:** piłka odbija się coraz niżej. **Pytam:** od czego zależy, jak wysoko odbije się piłka?'
    focus: pilka
  - title: Zegar z wahadłem
    text: 'Wahadło kołysze się tam i z powrotem w równym rytmie, a zegar odlicza sekundy. **Pytam:** czy dłuższe wahadło kołysze się wolniej?'
    focus: zegar
  - title: Herbata
    text: 'Nad kubkiem unosi się para, a herbata powoli stygnie. **Pytam:** czy przykryta herbata stygnie wolniej niż nieprzykryta?'
    focus: kubek
  - title: Gitara
    text: 'Szarpnięta struna drga i słychać dźwięk. Prawdziwa struna drga setki razy na sekundę — w modelu pokazujemy to w zwolnionym tempie. **Pytam:** dlaczego krótsza struna brzmi wyżej?'
    focus: gitara
  - title: Lampa
    text: 'Lampa świeci, a pod nią jest jasna plama. Za przedmiotami, które zasłaniają światło, powstaje cień. **Pytam:** dlaczego cień ma czasem ostre, a czasem rozmyte brzegi?'
    focus: lampa
  - title: Lustro
    text: 'W lustrze widać pokój. **Pytam:** dlaczego w lustrze prawa ręka wygląda jak lewa?'
    focus: lustro
  - title: Magnes
    text: 'Magnes trzyma spinacze. Dolny spinacz w ogóle nie dotyka magnesu, a mimo to nie spada! **Pytam:** ile spinaczy utrzyma magnes w takim łańcuszku?'
    focus: magnes
  - title: Gniazdko
    text: 'Z gniazdka do lampy biegnie kabel. Nie widać, co nim płynie, ale lampa świeci. **Pytam:** co płynie w kablu i dlaczego nie wolno wkładać niczego do gniazdka?'
    focus: gniazdko
  - title: Okno
    text: 'Za oknem świeci Księżyc — dziś jako cienki rogalik. **Pytam:** dlaczego Księżyc zmienia kształt z dnia na dzień?'
    focus: okno
parts:
  - id: pilka
    name: Piłka
    text: Spadanie, odbijanie, ruch. Siłami i ruchem zajmiemy się w **klasie VIII**. Pytanie o to, **jak** spadają różne ciała, zbadamy już na następnej lekcji.
  - id: zegar
    name: Zegar z wahadłem
    text: Wahadło kołysze się w stałym rytmie — dlatego przez setki lat służyło do mierzenia czasu. Wahadło zbadamy w tym rozdziale.
  - id: kubek
    name: Kubek herbaty
    text: Gorąca herbata **stygnie** i **paruje**. W tym rozdziale zmierzymy, jak szybko spada jej temperatura.
  - id: gitara
    name: Gitara
    text: Drgająca struna wytwarza **dźwięk**. Drgania, fale i dźwięk poznasz w drugim półroczu klasy VII.
  - id: lampa
    name: Lampa
    text: Źródło **światła**. Światło biegnie po liniach prostych, dlatego za przeszkodą powstaje cień. To temat drugiego półrocza klasy VII.
  - id: lustro
    name: Lustro
    text: Gładka powierzchnia **odbija** światło tak, że widzimy w niej obraz. O odbiciu światła będzie w drugim półroczu klasy VII.
  - id: magnes
    name: Magnes i spinacze
    text: Magnes działa na żelazne spinacze **na odległość**, bez dotykania. Siłami magnetycznymi zajmiemy się w klasie VIII.
  - id: gniazdko
    name: Gniazdko i kabel
    text: Przez kabel płynie **prąd elektryczny**, dzięki któremu lampa świeci. Prąd poznasz w klasie VIII — razem z zasadami bezpieczeństwa.
  - id: okno
    name: Okno i Księżyc
    text: Księżyc nie świeci własnym światłem — odbija światło Słońca. Ziemią i Wszechświatem zajmiemy się w klasie VIII.
```

## Co to jest zjawisko fizyczne?

Każda z rzeczy w pokoju coś **robi**: rusza się, świeci, stygnie, brzmi. Takie zmiany w przyrodzie, które możemy obserwować i badać, nazywamy zjawiskami.

```callout
kind: definicja
title: Zjawisko fizyczne
text: '**Zjawisko fizyczne** to zmiana w przyrodzie, w której nie powstają nowe substancje. Gdy lód się topi, woda dalej jest wodą. Gdy piłka się odbija, dalej jest piłką. A gdy drewno się pali, powstają nowe substancje — taką zmianą zajmuje się chemia.'
```

Fizyka bada, **jak** i **dlaczego** zachodzą zjawiska. Szuka reguł, które działają wszędzie — w Twoim pokoju, na boisku i na Księżycu.

## Obserwacja: patrzę uważnie

Pierwszy krok każdego badania to obserwacja. Brzmi łatwo, ale wymaga wprawy.

```steps
title: Jak obserwuje fizyk?
steps:
  - icon: 👀
    text: '**Obserwacja** to uważne oglądanie zjawiska: patrzysz, słuchasz, dotykasz — bezpiecznie! — a czasem mierzysz przyrządem.'
  - text: 'Obserwację zapisujesz tak, jak było, **bez zgadywania przyczyn**. Na przykład: „Piłka po każdym odbiciu wznosi się niżej”.'
  - text: 'Zdanie „Piłka traci siły” to już nie obserwacja. To **próba wyjaśnienia**. Może być trafna albo nie — trzeba ją dopiero sprawdzić.'
  - text: 'Dobra obserwacja jest **dokładna**: „Piłka puszczona z wysokości stołu odbiła się mniej więcej do wysokości krzesła”. Takie zdanie ktoś inny może powtórzyć i sprawdzić.'
  - title: Wniosek
    text: 'Najpierw opisz, **co** się dzieje. Dopiero potem pytaj, **dlaczego**.'
done: Rozumiem
```

## Od obserwacji do pytania badawczego

Po obserwacji przychodzi pytanie. Nie każde pytanie da się jednak sprawdzić doświadczeniem.

**Pytanie badawcze** to pytanie, na które możesz odpowiedzieć, wykonując doświadczenie albo pomiar. Często zaczyna się od słów „Od czego zależy…?” albo „Czy… wpływa na…?”.

| słabe pytanie | dobre pytanie badawcze |
|---|---|
| Dlaczego piłki są fajne? | Czy mocniej napompowana piłka odbija się wyżej? |
| Co to jest herbata? | Czy przykryta herbata stygnie wolniej niż nieprzykryta? |
| Czy wahadła są ładne? | Czy dłuższe wahadło kołysze się wolniej? |
| Jak działa świat? | Od czego zależy wysokość dźwięku struny? |

W dobrym pytaniu widać **dwie rzeczy**: tę, którą zmienisz (np. ciśnienie w piłce), i tę, którą zmierzysz (np. wysokość odbicia).

```callout
kind: wskazowka
title: Test dobrego pytania
text: Zadaj sobie pytanie — **czy wiem, jakie doświadczenie wykonać, żeby poznać odpowiedź?** Jeśli tak, pytanie jest badawcze.
```

## Twoja kolej

```match
title: Połącz obserwację z pytaniem badawczym
pairs:
  - { left: Piłka odbija się coraz niżej., right: Czy wysokość odbicia zależy od podłoża? }
  - { left: Herbata w kubku stygnie., right: Czy przykryta herbata stygnie wolniej? }
  - { left: Wahadło zegara kołysze się równo., right: Czy dłuższe wahadło kołysze się wolniej? }
  - { left: Krótsza struna gitary brzmi wyżej., right: Jak wysokość dźwięku zależy od długości struny? }
```

```reveal
title: Zadanie — obserwacja czy wyjaśnienie?
prompt: 'Które zdania to obserwacje, a które to próby wyjaśnienia? (a) Lód na parapecie topi się szybciej w słońcu niż w cieniu. (b) Słońce grzeje lód. (c) Kartka spada wolniej niż gumka. (d) Kartkę hamuje powietrze.'
hint: Obserwacja mówi, **co** się dzieje. Wyjaśnienie mówi, **dlaczego**.
answer: 'Obserwacje: **(a)** i **(c)** — opisują to, co widać. Wyjaśnienia: **(b)** i **(d)** — podają przyczynę. Są rozsądne, ale trzeba je sprawdzić doświadczeniem.'
```

## Dziennik zjawisk — zadanie do domu

```callout
kind: zapamietaj
title: Dziennik zjawisk
text: 'Przez tydzień zapisuj w zeszycie zjawiska, które zauważysz w domu i na dworze. Przy każdym zapisz: **1) obserwację** (co widzisz), **2) pytanie badawcze** (od czego to zależy?). Na koniec zaznacz jedno pytanie, które chcesz zbadać — przyda się w projekcie pod koniec półrocza.'
```

Kilka podpowiedzi, gdzie szukać: kuchnia (gotowanie wody, lód w zamrażarce), łazienka (zaparowane lustro), podwórko (huśtawka, kałuże), rower (hamowanie, dzwonek).

## Co nas czeka?

W klasie VII najpierw nauczysz się **badać**: stawiać pytania i hipotezy, mierzyć, zapisywać wyniki i wyciągać wnioski. W drugim półroczu zbadasz **drgania, fale, dźwięk i światło**. W klasie VIII przyjdzie czas na siły, ruch, energię, prąd elektryczny i Kosmos.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Które z tych zdań jest obserwacją?
    options:
      - text: Lustro w łazience zaparowało, gdy ktoś się kąpał.
        correct: true
      - text: Para wodna skropliła się na zimnym lustrze.
        feedback: To wyjaśnienie — podaje przyczynę. Może być trafne, ale nie jest samą obserwacją.
      - text: Lustra nie lubią wilgoci.
        feedback: To ani obserwacja, ani rzetelne wyjaśnienie.
    explanation: Obserwacja opisuje to, co widać, bez podawania przyczyny.
  - question: Które pytanie jest pytaniem badawczym?
    options:
      - text: Czy na wyższym stole kulka spada dłużej?
        correct: true
      - text: Dlaczego fizyka jest trudna?
      - text: Co jest piękniejsze — tęcza czy zachód słońca?
    explanation: Na pytanie o czas spadania odpowiesz doświadczeniem — wystarczy zmierzyć czas dla różnych wysokości.
  - question: Zaznacz wszystkie zjawiska fizyczne.
    multiple: true
    options:
      - text: topnienie lodu
        correct: true
      - text: odbijanie się piłki
        correct: true
      - text: drganie struny
        correct: true
      - text: spalanie drewna w ognisku
        feedback: Przy spalaniu powstają nowe substancje (np. dwutlenek węgla) — to zjawisko chemiczne.
    explanation: W zjawisku fizycznym nie powstają nowe substancje.
  - question: Co widać w dobrym pytaniu badawczym?
    options:
      - text: co zmieniamy i co mierzymy
        correct: true
      - text: gotową odpowiedź
        feedback: Odpowiedź ma dać doświadczenie, nie pytanie.
      - text: trudne słowa
    explanation: 'Np. „Czy przykryta herbata stygnie wolniej?” — zmieniamy: przykrycie; mierzymy: temperaturę herbaty w czasie.'
```

## Podsumowanie

- **Zjawisko fizyczne** to zmiana w przyrodzie, w której nie powstają nowe substancje: ruch, świecenie, stygnięcie, dźwięk.
- Badanie zaczyna się od **obserwacji** — opisu tego, co widać, bez zgadywania przyczyn.
- **Pytanie badawcze** to pytanie, na które odpowie doświadczenie. Widać w nim, co zmieniamy i co mierzymy.
- Fizyka jest wszędzie: w kuchni, na boisku, w pokoju i na niebie.
