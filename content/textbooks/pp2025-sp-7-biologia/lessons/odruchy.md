---
title: "Odruchy – szybciej niż myśl"
requirements: ["III.8.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest odruch i narysujesz lub opiszesz drogę impulsu w łuku odruchowym,'
  - 'odróżnisz odruchy bezwarunkowe od odruchów warunkowych i podasz ich przykłady z życia,'
  - 'wyjaśnisz, jak powstają i dlaczego mogą wygasać odruchy warunkowe,'
  - 'uzasadnisz znaczenie obu rodzajów odruchów dla ochrony życia i codziennego funkcjonowania.'
keywords: [odruch, łuk odruchowy, receptor, neuron czuciowy, ośrodek nerwowy, neuron ruchowy, efektor, odruch bezwarunkowy, odruch warunkowy, wygasanie odruchu]
---

## Dlaczego dłoń ucieka, zanim poczujesz ból?

Przypomnij sobie moment, kiedy przez nieuwagę dotykasz bardzo gorącej pokrywki garnka albo nagle coś drobnego wpada prosto w stronę oka. Dłoń odskakuje natychmiast, a powieki zaciskają się same. Co najciekawsze – często dopiero ułamek sekundy **później** w głowie pojawia się myśl: „Ojej, ale parzy!”.

Jak to możliwe, że ciało zareagowało szybciej, niż świadomie zrozumiało, co się stało? Ponieważ w sytuacji zagrożenia układ nerwowy nie czeka na długą „naradę” w korze mózgowej. Korzysta ze skrótu zwanego **odruchem** – automatycznej, błyskawicznej odpowiedzi organizmu na bodziec.

## Łuk odruchowy – droga na skróty

Każdy odruch ma swoją stałą trasę, którą pokonuje impuls nerwowy – od miejsca odebrania bodźca aż do narządu, który wykonuje odpowiedź. Tę pięcioetapową drogę nazywamy **łukiem odruchowym**.

```callout
kind: definicja
title: 'Odruch i łuk odruchowy'
text: '**Odruch** to automatyczna reakcja organizmu na bodziec, zachodząca za pośrednictwem układu nerwowego. **Łuk odruchowy** to droga, jaką przebywa impuls nerwowy od receptora do narządu wykonawczego (efektora).'
```

Prześledźmy wszystkich pięć przystanków łuku odruchowego na przykładzie dotknięcia gorącego garnka:

```scene
model: biologia/luk-odruchowy
title: Droga impulsu w łuku odruchowym
caption: 'Schemat, proporcje umowne – rdzeń kręgowy narysowano w przekroju i w powiększeniu. Bursztynowa kropka to impuls nerwowy. Przesuwaj suwak czasu albo idź krokami przewodnika.'
height: 460
start: steps
params: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false, odtwarzaj: false }
controls:
  - { id: czas, label: Czas od dotknięcia, type: slider, min: 0, max: 60, step: 1, value: 0, unit: ms }
steps:
  - title: Bodziec – gorący garnek
    text: 'Dłoń dotyka gorącego garnka. Wysoka temperatura to **bodziec**. Stoper stoi na zerze.'
    focus: garnek
    state: { czas: 0 }
  - title: '1. Receptor'
    text: '**Receptory** bólu i ciepła w skórze palca zamieniają bodziec w **impuls nerwowy** – bursztynową kropkę.'
    focus: receptor
    state: { czas: 2 }
  - title: '2. Neuron czuciowy'
    text: 'Impuls biegnie **neuronem czuciowym** z ręki aż do **rdzenia kręgowego**.'
    focus: neuron-czuciowy
    state: { czas: 9 }
  - title: '3. Ośrodek nerwowy'
    text: 'W rdzeniu kręgowym jest **ośrodek nerwowy**. Krótki **neuron pośredniczący** od razu przekazuje impuls dalej.'
    focus: neuron-posredniczacy
    state: { czas: 18 }
  - title: '4. Neuron ruchowy'
    text: 'Polecenie wraca **neuronem ruchowym** z rdzenia kręgowego do mięśni ręki.'
    focus: neuron-ruchowy
    state: { czas: 29 }
  - title: '5. Efektor'
    text: '**Efektor** – mięsień ramienia – kurczy się i odciąga dłoń od garnka. Przesuń suwak czasu do zera i obejrzyj drogę jeszcze raz.'
    focus: efektor
    state: { czas: 60 }
parts:
  - id: garnek
    name: Bodziec – gorący garnek
    text: 'Wysoka temperatura to bodziec, na który odpowiada cały łuk odruchowy.'
  - id: receptor
    name: Receptor
    text: 'Receptory bólu i ciepła w skórze. Zamieniają bodziec w impuls nerwowy.'
  - id: neuron-czuciowy
    name: Neuron czuciowy
    text: 'Przewodzi impuls od receptora do ośrodka nerwowego w rdzeniu kręgowym.'
  - id: rdzen
    name: Rdzeń kręgowy – ośrodek nerwowy
    text: 'Tu zamyka się łuk odruchu cofnięcia ręki. Rozkaz powstaje bez czekania na korę mózgową.'
  - id: neuron-posredniczacy
    name: Neuron pośredniczący
    text: 'Krótki neuron w rdzeniu kręgowym. Łączy neuron czuciowy z ruchowym.'
  - id: neuron-ruchowy
    name: Neuron ruchowy
    text: 'Przewodzi polecenie z ośrodka nerwowego do efektora.'
  - id: efektor
    name: Efektor – mięsień ramienia
    text: 'Narząd wykonawczy. Kurczy się i odciąga dłoń od gorącego garnka. Efektorem bywa też gruczoł.'
```

```steps
title: Pięć przystanków w łuku odruchowym
steps:
  - icon: 1️⃣
    title: 'Receptor (czujnik)'
    text: 'Receptory bólu i ciepła w skórze palca odbierają wysoką temperaturę i zamieniają ten bodziec w **impuls nerwowy**.'
  - icon: 2️⃣
    title: 'Neuron czuciowy (droga do centrum)'
    text: 'Impuls mknie nerwem czuciowym z ręki prosto do **rdzenia kręgowego**.'
  - icon: 3️⃣
    title: 'Ośrodek nerwowy (szybki przełącznik)'
    text: 'W rdzeniu kręgowym impuls trafia do **ośrodka nerwowego** (często przez krótki neuron pośredniczący), który bez zwłoki uruchamia odpowiedź ratunkową.'
  - icon: 4️⃣
    title: 'Neuron ruchowy (rozkaz powrotny)'
    text: 'Gotowe polecenie wraca **neuronem ruchowym** z rdzenia kręgowego prosto do mięśni ręki.'
  - icon: 5️⃣
    title: 'Efektor (wykonawca)'
    text: '**Efektor** – w tym przypadku mięśnie ramienia – gwałtownie się kurczy i cofa dłoń z dala od gorącego garnka. Efektorem może być także **gruczoł** (np. ślinianka lub gruczoł łzowy).'
done: 'Schemat na pamięć: receptor → neuron czuciowy → ośrodek nerwowy → neuron ruchowy → efektor!'
```

```scene
model: biologia/luk-odruchowy
title: Szybciej niż „auć!”
caption: 'Naciśnij „Dotknij garnka” i patrz na stoper. Ruch w scenie jest 25 razy wolniejszy niż naprawdę, a czasy są przybliżone – u różnych osób trochę się różnią.'
height: 480
start: steps
params: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false, odtwarzaj: false }
controls:
  - { id: czas, label: Czas od dotknięcia, type: slider, min: 0, max: 300, step: 1, value: 0, unit: ms }
steps:
  - title: Dwie drogi naraz
    text: 'Naciśnij w scenie **„Dotknij garnka”**. Z rdzenia kręgowego impuls biegnie dwiema drogami: do mięśnia ręki i w górę – do mózgu. Która będzie pierwsza?'
    state: { czas: 0 }
  - title: Ręka już ucieka
    text: 'Krótka droga **dłoń → rdzeń kręgowy → mięsień** wystarcza, żeby dłoń oderwała się od garnka. Do mózgu impuls jeszcze nie dotarł.'
    state: { czas: 40 }
  - title: Dłuższa droga do mózgu
    text: 'Kopia sygnału biegnie w górę rdzenia do mózgu. Ta trasa jest dłuższa i ma więcej przełączeń na synapsach.'
    focus: droga-do-mozgu
    state: { czas: 150 }
  - title: '„Parzy!”'
    text: 'Dopiero gdy impuls dotrze do **kory mózgowej**, pojawia się świadome odczucie bólu. Dłoń jest już bezpieczna.'
    focus: kora
    state: { czas: 250 }
parts:
  - id: stoper
    name: Stoper
    text: 'Liczy milisekundy od dotknięcia garnka i zapisuje dwa zdarzenia: cofnięcie dłoni i świadome odczucie bólu.'
  - id: rdzen
    name: Rdzeń kręgowy
    text: 'Tu zamyka się łuk odruchowy – rozkaz dla mięśnia wychodzi, zanim mózg dowie się o bodźcu.'
  - id: droga-do-mozgu
    name: Droga w górę rdzenia
    text: 'Kopia sygnału wędruje do mózgu. Droga jest dłuższa i ma więcej przełączeń, więc trwa dłużej.'
  - id: kora
    name: Kora mózgowa
    text: 'Tu powstaje świadome odczucie bólu – myśl „parzy!”.'
  - id: efektor
    name: Efektor – mięsień ramienia
    text: 'Kurczy się na rozkaz z rdzenia kręgowego i odciąga dłoń.'
```

A skąd wiadomo, że garnek był gorący, skoro rozkaz cofnięcia dłoni wydał sam rdzeń kręgowy? W chwili, gdy rdzeń kręgowy wysyłał polecenie do mięśni, osobne odgałęzienie impulsu pobiegło równolegle w górę – do **kory mózgowej**. Ta trasa jest jednak dłuższa i wymaga więcej przełączeń na synapsach, więc świadome odczucie bólu dociera ułamek sekundy później. Dzięki temu skóra jest już bezpieczna, zanim jeszcze powiesz „auć!”.

## Dwa rodzaje odruchów: wrodzone i wyuczone

Nie wszystkie odruchy działają tak samo. Noworodek tuż po przyjściu na świat nie potrafi jeździć na rowerze ani zatrzymywać się na czerwonym świetle, ale od pierwszej minuty życia umie ssać mleko, zaciskać piąstkę na palcu rodzica i mrugać przy jasnym świetle.

Dlatego dzielimy odruchy na dwie wielkie grupy: **odruchy bezwarunkowe** oraz **odruchy warunkowe**.

### Odruchy bezwarunkowe – wrodzony zestaw ratunkowy

**Odruchy bezwarunkowe** są **wrodzone** – mamy je zapisane w budowie układu nerwowego od narodzin i nikt nie musi nas ich uczyć. Występują u wszystkich zdrowych ludzi, przebiegają niemal identycznie, nie wymagają udziału świadomości i **nie wygasają** przez całe życie (poza kilkoma odruchami typowymi wyłącznie dla niemowląt, np. odruchem ssania). Ich ośrodki leżą najczęściej w **rdzeniu kręgowym** lub **pniu mózgu**.

Przykłady odruchów bezwarunkowych:
- cofnięcie dłoni lub stopy po dotknięciu gorącego lub ostrego przedmiotu,
- zwężenie źrenicy w jasnym świetle (chroni wnętrze oka),
- mruganie powiekami, gdy coś zbliża się do oka,
- kichanie (usuwa pyłki z nosa) i kaszel (oczyszcza drogi oddechowe),
- **odruch kolanowy** (wyprostowanie podudzia po lekkim uderzeniu młoteczkiem lekarskim pod rzepką),
- ssanie i odruch chwytny u noworodka,
- wydzielanie śliny, gdy jedzenie dotyka języka.

### Odruchy warunkowe – wyuczone nawyki, które buduje mózg

**Odruchy warunkowe** są **nabyte** – uczymy się ich w ciągu całego życia przez powtarzanie i kojarzenie bodźców. Nie są wspólne wszystkim ludziom (kto nigdy nie uczył się gry na pianinie ani jazdy na nartach, nie ma tych odruchów). Powstają z udziałem **kory mózgowej**, a ich najważniejszą cechą jest to, że **bez powtarzania i utrwalania mogą wygasnąć** (osłabnąć lub zaniknąć).

Przykłady odruchów warunkowych:
- wydzielanie śliny na sam widok przekrojonej cytryny albo zapach ulubionej pizzy (zanim jedzenie w ogóle trafi do ust!),
- automatyczne zatrzymanie się na przejściu dla pieszych na widok czerwonego światła,
- płynna jazda na rowerze, wiązanie sznurówek, pisanie długopisem lub na klawiaturze bez patrzenia na palce,
- odwrócenie głowy, gdy w tłumie pada Twoje imię.

```callout
kind: ciekawostka
title: 'Dzwonek, który wywoływał ślinienie – doświadczenie Iwana Pawłowa'
text: 'Ponad sto lat temu rosyjski fizjolog **Iwan Pawłow** zauważył, że psy w jego laboratorium zaczynają wydzielać ślinę już na dźwięk kroków opiekuna niosącego miskę. Sprawdził to w słynnym doświadczeniu: przed każdym podaniem pokarmu (bodziec bezwarunkowy) włączał dzwonek (bodziec początkowo obojętny). Po wielu powtórzeniach mózg psa skojarzył oba sygnały i **sam dźwięk dzwonka** wystarczał, by uruchomić wydzielanie śliny – powstał **odruch warunkowy**! Gdy jednak Pawłow długo dzwonił bez podawania jedzenia, odruch stopniowo **wygasał**.'
```

```scene
model: biologia/mozgowie
title: Gdzie leżą ośrodki odruchów?
caption: 'Głowa i szyja z boku, proporcje umowne. Limonkowa obwódka pokazuje, gdzie leży ośrodek odruchu, a ramka – przykłady z tej lekcji.'
height: 460
start: steps
params: { widok: bok, oslony: false, osrodki: bezwarunkowe }
controls:
  - id: osrodki
    label: Odruchy
    type: choice
    options: [{ value: bezwarunkowe, label: bezwarunkowe }, { value: warunkowe, label: warunkowe }]
steps:
  - title: Ośrodek w rdzeniu kręgowym
    text: 'Najprostsze **odruchy bezwarunkowe** mają ośrodek w **rdzeniu kręgowym** – np. cofnięcie ręki od gorącego garnka i odruch kolanowy.'
    state: { osrodki: rdzen }
  - title: Ośrodek w pniu mózgu
    text: 'Inne odruchy bezwarunkowe mają ośrodek w **pniu mózgu** – np. zwężenie źrenicy w jasnym świetle, mruganie, kaszel i kichanie.'
    state: { osrodki: pien }
  - title: Wrodzone i trwałe
    text: 'Odruchy bezwarunkowe działają od urodzenia, u wszystkich zdrowych ludzi tak samo, i nie wygasają.'
    state: { osrodki: bezwarunkowe }
  - title: Odruchy warunkowe – kora mózgowa
    text: '**Odruchy warunkowe** powstają z udziałem **kory mózgowej** – np. jazda na rowerze, zatrzymanie się na czerwonym świetle, ślinienie się na widok cytryny.'
    state: { osrodki: warunkowe }
  - title: Wyuczone – mogą wygasnąć
    text: 'Kora mózgowa uczy się ich przez powtarzanie i kojarzenie bodźców. Bez powtarzania i utrwalania odruch warunkowy może **wygasnąć**.'
    state: { osrodki: warunkowe }
parts:
  - id: rdzen-kregowy
    name: Rdzeń kręgowy
    text: 'Ośrodki prostych odruchów bezwarunkowych, np. cofnięcia ręki i odruchu kolanowego.'
  - id: pien-mozgu
    name: Pień mózgu
    text: 'Ośrodki odruchów bezwarunkowych, np. zwężenia źrenicy, mrugania, kaszlu, kichania i przełykania.'
  - id: mozg
    name: Mózg – kora mózgowa
    text: 'Tu z udziałem kory mózgowej powstają odruchy warunkowe – wyuczone przez powtarzanie.'
  - id: przyklady
    name: Przykłady
    text: 'Odruchy z lekcji, których ośrodek leży w zaznaczonej części układu nerwowego.'
```

| cecha | odruch bezwarunkowy | odruch warunkowy |
|---|---|---|
| **pochodzenie** | wrodzony (od narodzin) | nabyty (wyuczony w trakcie życia) |
| **występowanie** | taki sam u wszystkich zdrowych ludzi (cecha gatunkowa) | indywidualny (zależy od doświadczeń i nauki konkretnej osoby) |
| **trwałość** | trwały – nie wygasa | nietrwały – bez powtarzania i utrwalania może wygasać |
| **główne miejsce ośrodka** | rdzeń kręgowy lub pień mózgu | kora mózgowa |
| **przykłady** | cofnięcie ręki od ognia, zwężenie źrenicy, odruch kolanowy, kichanie, ssanie u noworodka | jazda na rowerze, zatrzymanie na czerwonym świetle, pisanie, ślinienie na widok cytryny |

## Po co nam oba rodzaje odruchów?

Można pomyśleć, że odruchy to tylko „proste sztuczki” ciała. W rzeczywistości bez nich nie przetrwalibyśmy ani jednego dnia!

- **Odruchy bezwarunkowe ratują życie i chronią ciało.** Chronią przed poparzeniem, zadławieniem (kaszel), oślepieniem (zwężenie źrenicy) czy uszkodzeniem oka (mruganie). Działają niezawodnie już w pierwszej godzinie życia.
- **Odruchy warunkowe pozwalają przystosować się do zmieniającego się świata i odciążają świadomość.** Przypomnij sobie pierwszą lekcję pisania albo pierwszą próbę jazdy na rowerze – cała uwaga musiała skupiać się na każdym ruchu ręki lub kierownicy. Gdy czynność zamieniła się w odruch warunkowy, wykonujesz ją „z automatu”, a wolną uwagę kory mózgowej możesz przeznaczyć na obserwowanie ulicy, rozmowę albo rozwiązywanie trudnego zadania.

```callout
kind: zapamietaj
title: 'Dlaczego powtórki w nauce działają biologicznie?'
text: 'Każda nowa umiejętność – gra na instrumencie, obsługa sprzętu w pracowni, słówka z języka obcego czy zasady ruchu drogowego – wymaga powtarzania, aby połączenia między neuronami w korze mózgowej się utrwaliły. Bez regularnego używania wyuczone ścieżki słabną – dokładnie tak samo jak wygasa nieutrwalany odruch warunkowy.'
```

## Poćwicz i sprawdź w praktyce

```order
task: Ułóż elementy łuku odruchowego we właściwej kolejności – od odebrania bodźca do wykonania reakcji.
items:
  - Receptor (np. receptory bólu i ciepła w skórze)
  - Neuron czuciowy przewodzący impuls do OUN
  - Ośrodek nerwowy (np. w rdzeniu kręgowym)
  - Neuron ruchowy przewodzący polecenie z OUN
  - Efektor (mięsień lub gruczoł wykonujący reakcję)
```

```match
title: Przyporządkuj przykład do właściwego rodzaju odruchu
pairs:
  - { left: 'zwężenie źrenicy na ostre światło słońca', right: 'odruch bezwarunkowy (wrodzony, ochronny)' }
  - { left: 'zatrzymanie się przed pasami na widok czerwonego światła', right: 'odruch warunkowy (wyuczony przez naukę przepisów)' }
  - { left: 'kichnięcie po wdychaniu kurzu', right: 'odruch bezwarunkowy (oczyszcza drogi oddechowe)' }
  - { left: 'ślinienie się na samo słowo „cytryna”', right: 'odruch warunkowy (skojarzenie z wcześniejszym doświadczeniem)' }
  - { left: 'wyprostowanie nogi po uderzeniu młoteczkiem pod kolanem', right: 'odruch bezwarunkowy (odruch kolanowy)' }
  - { left: 'wiązanie sznurówek bez patrzenia na buty', right: 'odruch warunkowy (utrwalony nawyk ruchowy)' }
```

```reveal
title: 'Bezpieczne doświadczenie do domu – odruch źreniczny'
prompt: 'Stań w półmroku (np. w łazience ze zgaszonym głównym światłem, ale przy lekkim świetle z korytarza) i popatrz w lustro na wielkość swoich źrenic. Następnie zapal światło w pomieszczeniu (nigdy nie świeć latarką prosto w oko z bliska!). Jak zmieniają się źrenice? Czy potrafisz powstrzymać tę zmianę siłą woli? Jakiego rodzaju to odruch?'
hint: 'Zwróć uwagę, czy zmiana następuje natychmiast i czy trzeba się jej kiedyś uczyć.'
answer: 'Po zapaleniu światła źrenice **błyskawicznie się zwężają**, a w półmroku rozszerzają. Nie da się tego powstrzymać siłą woli – to **odruch bezwarunkowy** (jego ośrodek leży w pniu mózgu). Chroni delikatną siatkówkę oka przed nadmiarem światła.'
```

```reveal
title: 'Zadanie – po co lekarz puka młoteczkiem w kolano?'
prompt: 'Podczas badania neurologicznego lekarz prosi o swobodne zwisanie nogi z kozetki i delikatnie uderza gumowym młoteczkiem tuż pod rzepką. Noga sama prostuje się w kolanie. Jak nazywa się ten odruch, jakiego jest rodzaju i co właściwie sprawdza w ten sposób lekarz?'
hint: 'Przypomnij sobie wszystkie pięć elementów łuku odruchowego – co musi być sprawne, żeby noga drgnęła?'
answer: 'To **odruch kolanowy** – jeden z najprostszych **odruchów bezwarunkowych**, którego ośrodek znajduje się w rdzeniu kręgowym. Lekarz sprawdza w ten sposób, czy cały **łuk odruchowy** (receptory w ścięgnie, nerwy czuciowe, odpowiedni odcinek rdzenia kręgowego, nerwy ruchowe i mięsień uda) przewodzi impulsy prawidłowo.'
```

## Sprawdź się

```quiz
title: 'Odruchy – pięć pytań'
questions:
  - question: 'Co jest efektorem w łuku odruchowym podczas cofania ręki od gorącego garnka?'
    options:
      - text: 'mięśnie ręki'
        correct: true
      - text: 'skóra palca'
        feedback: 'W skórze znajdują się receptory (odbierają bodziec), a efektor wykonuje reakcję.'
      - text: 'rdzeń kręgowy'
        feedback: 'Rdzeń kręgowy pełni w tym odruchu rolę ośrodka nerwowego, a nie efektora.'
      - text: 'gorący garnek'
        feedback: 'Gorący garnek to źródło bodźca, a nie część organizmu.'
    explanation: 'Efektorem jest narząd wykonawczy – mięsień (który się kurczy) lub gruczoł (który coś wydziela).'
  - question: 'Dlaczego przy oparzeniu ręka cofa się ułamek sekundy przed uświadomieniem sobie bólu?'
    options:
      - text: 'Rozkaz cofnięcia ręki wydaje bezpośrednio rdzeń kręgowy po najkrótszej drodze, a sygnał do kory mózgowej dociera nieco później.'
        correct: true
      - text: 'Mięśnie palca same decydują o skurczu bez udziału jakichkolwiek nerwów.'
        feedback: 'Mięśnie szkieletowe kurczą się wyłącznie na rozkaz impulsu z neuronu ruchowego.'
      - text: 'Ból powstaje dopiero wtedy, gdy mięsień skończy skurcz.'
        feedback: 'Ból uświadamiamy sobie, gdy równoległy impuls z receptorów dotrze do kory mózgowej.'
    explanation: 'Krótki łuk odruchowy przez rdzeń kręgowy oszczędza cenne ułamki sekundy i chroni tkanki przed głębszym poparzeniem.'
  - question: 'Która cecha jest charakterystyczna WYŁĄCZNIE dla odruchów warunkowych?'
    options:
      - text: 'Powstają w trakcie życia przez uczenie się i bez powtarzania mogą wygasać.'
        correct: true
      - text: 'Są wrodzone i występują u każdego noworodka.'
        feedback: 'Wrodzone są odruchy bezwarunkowe.'
      - text: 'Zawsze przebiegają bez udziału kory mózgowej.'
        feedback: 'Odruchy warunkowe tworzą się właśnie z udziałem kory mózgowej.'
      - text: 'Chronią przed zadławieniem, np. poprzez kaszel.'
        feedback: 'Kaszel jest wrodzonym odruchem bezwarunkowym.'
    explanation: 'Odruchy warunkowe są wyuczone, indywidualne, angażują korę mózgową i wymagają utrwalania.'
  - question: 'Noworodek zamyka dłoń na palcu włożonym w jego rączkę, a siedmioklasistka zatrzymuje rower przed znakiem „STOP”. Jakie to odruchy?'
    options:
      - text: 'Pierwszy jest bezwarunkowy, a drugi warunkowy.'
        correct: true
      - text: 'Oba są bezwarunkowe.'
        feedback: 'Rozpoznawanie znaków drogowych i hamowanie na rowerze trzeba wyćwiczyć – to odruch warunkowy.'
      - text: 'Pierwszy jest warunkowy, a drugi bezwarunkowy.'
        feedback: 'Odruch chwytny u noworodka jest wrodzony (bezwarunkowy), a zatrzymanie przed znakiem wyuczone (warunkowe).'
      - text: 'Oba są warunkowe.'
        feedback: 'Noworodek nie miał kiedy wyuczyć się odruchu chwytnego – rodzi się z nim.'
    explanation: 'Chwytanie u noworodka to odruch wrodzony (bezwarunkowy), a reagowanie na znaki drogowe to wyuczony odruch warunkowy.'
  - question: 'Zaznacz WSZYSTKIE przykłady odruchów bezwarunkowych.'
    multiple: true
    options:
      - { text: 'kichanie po podrażnieniu nosa pyłkiem', correct: true }
      - { text: 'zwężenie źrenicy w jasnym świetle', correct: true }
      - { text: 'cofnięcie stopy po nadepnięciu na ostry klocek', correct: true }
      - { text: 'szybkie pisanie na klawiaturze komputera bez patrzenia na litery', feedback: 'Pisanie na klawiaturze to umiejętność nabyta w ciągu życia – odruch warunkowy.' }
      - { text: 'ślinienie się na widok ulubionego tortu w witrynie cukierni', feedback: 'Reakcja na sam widok jedzenia jest skojarzeniem wyuczonym – to odruch warunkowy.' }
```

## Podsumowanie

- **Odruch** to automatyczna odpowiedź organizmu na bodziec, przebiegająca po drodze zwanej **łukiem odruchowym**.
- Pięć elementów łuku odruchowego w kolejności: **receptor → neuron czuciowy → ośrodek nerwowy → neuron ruchowy → efektor**.
- **Odruchy bezwarunkowe** są wrodzone, wspólne wszystkim ludziom, trwałe (nie wygasają) i chronią życie oraz zdrowie (np. cofnięcie ręki, mruganie, zwężenie źrenicy, kaszel, odruch kolanowy).
- **Odruchy warunkowe** są nabyte przez powtarzanie, indywidualne, powstają z udziałem kory mózgowej i bez utrwalania mogą wygasać (np. jazda na rowerze, zatrzymanie na czerwonym świetle, ślinienie na widok cytryny).
- Dzięki odruchom bezwarunkowym organizm unika urazów, a dzięki warunkowym odciąża świadomość w codziennych czynnościach.
