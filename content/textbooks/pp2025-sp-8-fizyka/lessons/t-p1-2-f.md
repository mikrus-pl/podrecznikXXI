---
title: "Spacer badawczy: rzeczywista instalacja elektryczna"
requirements: ["VI.10", "VI.14"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz żelazne zasady bezpieczeństwa podczas obserwacji rzeczywistych instalacji elektrycznych,'
  - 'rozpoznasz i wyjaśnisz rolę głównych elementów sieci: gniazdka z bolcem PE, wyłączników nadprądowych, wyłącznika RCD, licznika kWh oraz stacji transformatorowej,'
  - 'odczytasz parametry z tabliczki znamionowej urządzenia i obliczysz natężenie pobieranego prądu,'
  - 'sformułujesz pytania badawcze podczas spaceru i zweryfikujesz odpowiedzi w wiarygodnych źródłach.'
keywords: [instalacja elektryczna, bezpieczeństwo elektryczne, przewód ochronny PE, wyłącznik nadprądowy, wyłącznik różnicowoprądowy RCD, licznik energii, kilowatogodzina, tabliczka znamionowa, transformator]
---

## Co kryje się za ścianą szkolnego korytarza?

Na lekcjach fizyki budujemy proste obwody z jedną baterią $1{,}5\ \text{V}$ i maleńką żarówką. Ale jak wygląda prawdziwa sieć, która każdego ranka zasila całą szkołę – setki lamp, komputery w pracowni, rzutniki, szkolny dzwonek, kuchnię i serwerownię?

Nie trzeba zgadywać. Wystarczy uważny **spacer badawczy** po budynku szkoły i jej najbliższej okolicy pod opieką nauczyciela. Z bezpiecznej odległości zobaczysz na żywo, jak fizyka prądu elektrycznego spotyka się z inżynierią bezpieczeństwa.

## Żelazne zasady bezpieczeństwa – patrzymy oczami, nie rękami

Zanim ruszycie na pierwszy przystanek, trzeba pamiętać o fundamentalnej różnicy między bateryjką z pracowni a instalacją w ścianie. W gniazdkach szkolnych i domowych panuje napięcie skuteczne $230\ \text{V}$, w instalacjach siłowych $400\ \text{V}$, a w zewnętrznych liniach średniego napięcia i stacjach transformatorowych – nawet $15\,000\ \text{V}$ ($15\ \text{kV}$)! Takie napięcia **bezpośrednio zagrażają życiu**.

```callout
kind: uwaga
title: Cztery nieprzekraczalne zasady spaceru badawczego
text: '1. Spacer odbywa się **wyłącznie pod opieką nauczyciela** (lub pracownika technicznego szkoły). 2. **NIGDY** nie otwieramy szafek elektrycznych, nie dotykamy żadnych przewodów, nie wkładamy niczego do gniazdek i nie zdejmujemy obudów urządzeń. 3. Przy zewnętrznej stacji transformatorowej i słupach energetycznych zachowujemy bezpieczny dystans i bezwzględnie respektujemy znaki ostrzegawcze. 4. **Patrzymy, pytamy i notujemy** – zdjęcia tabliczek lub zamkniętej rozdzielnicy wykonujemy wyłącznie za zgodą opiekuna.'
```

## Sześć przystanków na trasie spaceru

Podczas jednego spaceru szkolno-terenowego łatwo odnaleźć wszystkie kluczowe ogniwa drogi energii elektrycznej – od słupa na ulicy aż po gniazdko w klasie.

| Przystanek | Co obserwujesz z bezpiecznej odległości? | Fizyka i rola tego elementu |
|---|---|---|
| 1. Gniazdko z bolcem ochronnym (PE) | Dwa otwory robocze oraz wystający u góry metalowy bolec | Dwa otwory to przewód fazowy (L) i neutralny (N). Bolec łączy metalową obudowę podłączonego urządzenia z **przewodem ochronnym (PE)** uziemionym w budynku – w razie uszkodzenia izolacji odprowadza prąd do ziemi i natychmiast uruchamia bezpieczniki, chroniąc przed porażeniem |
| 2. Tabliczki znamionowe urządzeń w klasie | Naklejka lub nadruk na zasilaczu, projektorze, monitorze albo czajniku (np. `230 V ~ 50 Hz`, `2000 W`, symbol dwóch kwadratów) | Podaje napięcie zasilania (prąd przemienny `~` o częstotliwości $50\ \text{Hz}$), moc $P$ oraz klasę izolacji (dwa koncentryczne kwadraty oznaczają podwójną izolację). Ze wzoru $I = P / U$ można obliczyć natężenie pobieranego prądu |
| 3. Rozdzielnica elektryczna (zabezpieczenia) | Rząd przełączników opisanych np. `B10`, `B16` oraz szerszy moduł z przyciskiem `TEST` (widoczne przez szybkę lub z daleka przy obecności opiekuna) | **Wyłączniki nadprądowe** (`B10` do $10\ \text{A}$ dla oświetlenia, `B16` do $16\ \text{A}$ dla gniazdek) chronią przewody przed przegrzaniem i pożarem przy przeciążeniu lub zwarciu. **Wyłącznik różnicowoprądowy (RCD)** z przyciskiem `TEST` chroni życie człowieka |
| 4. Licznik energii elektrycznej | Wyświetlacz cyfrowy (lub wirująca tarcza w starszych modelach) ze wskazaniem w jednostce `kWh` | Mierzy zużytą **energię elektryczną** w kilowatogodzinach ($1\ \text{kWh} = 3{,}6\ \text{MJ}$, czyli moc $1000\ \text{W}$ pobierana przez $3600\ \text{s}$), a nie chwilową moc! |
| 5. Zewnętrzna stacja transformatorowa | Budynek lub słup ze zbiornikiem z żebrami chłodzącymi oraz żółte trójkątne tablice z czarną błyskawicą | **Transformator** obniża wysokie lub średnie napięcie z linii przesyłowych (np. $15\ \text{kV}$) do napięcia sieciowego używanego w szkole i domach ($230\ \text{V} / 400\ \text{V}$). Żebra odprowadzają ciepło powstające podczas pracy |
| 6. Linie napowietrzne i izolatory na słupach | Przewody zawieszone na słupach za pośrednictwem karbowanych, ceramicznych lub szklanych „talerzyków” | **Izolatory** nie pozwalają, by prąd popłynął po słupie do ziemi. Karbowany kształt wydłuża drogę po powierzchni w deszczu. Na duże odległości energię przesyła się pod wysokim napięciem, bo dla tej samej mocy $P = U \cdot I$ wyższe $U$ oznacza mniejszy prąd $I$ i znacznie mniejsze straty ciepła w przewodach |

Zanim wyjdziecie na korytarz, zobacz na modelu, co kryje się za zamkniętymi drzwiczkami rozdzielnicy: z tabliczek liczysz prąd (przystanek 2), a wyłącznik pilnuje, żeby nie był za duży (przystanek 3).

```scene
model: fizyka/rozdzielnica-domowa
title: Co jest za drzwiczkami rozdzielnicy?
caption: 'To model na ekranie: klikaj urządzenia i patrz na prąd w przewodzie fazowym L. Czas zadziałania wyłącznika jest skrócony do kilku sekund, a moce urządzeń są przykładowe (inne niż w zadaniu poniżej). Na spacerze rozdzielnicę tylko oglądamy – niczego nie otwieramy, nie przełączamy i nie dotykamy.'
height: 440
params: { widok: obciazenie }
controls:
  - { id: czajnik, label: Czajnik 2300 W, type: toggle, value: false }
  - { id: toster, label: Toster 1150 W, type: toggle, value: false }
  - { id: mikrofalowka, label: Mikrofalówka 920 W, type: toggle, value: false }
  - { id: pralka, label: Pralka 2100 W, type: toggle, value: false }
steps:
  - title: Za zamkniętymi drzwiczkami
    text: 'Na spacerze zobaczysz rozdzielnicę tylko z zewnątrz – przez szybkę albo z daleka: rząd wyłączników z opisami `B10` i `B16` oraz szerszy moduł z przyciskiem `TEST`. Ten model pokazuje, co jest w środku, dlatego niczego nie trzeba otwierać.'
    state: { czajnik: false, toster: false, mikrofalowka: false, pralka: false }
  - title: Z tabliczki do prądu
    text: 'Tabliczka tego czajnika: `230 V ~ 50 Hz, 2300 W`. Po powrocie do klasy liczysz prąd ze wzoru $I = P : U$, czyli $2300\ \text{W} : 230\ \text{V} = 10\ \text{A}$. Tyle płynie przewodem L, gdy czajnik pracuje.'
    state: { czajnik: true, toster: false, mikrofalowka: false, pralka: false }
  - title: 'Pytanie ze spaceru: ile wytrzyma obwód?'
    text: 'Na jednym obwodzie gniazdek prądy urządzeń się sumują. Czajnik i toster to $10\ \text{A} + 5\ \text{A} = 15\ \text{A}$ – jeszcze poniżej $16\ \text{A}$, więc wyłącznik `B16` nie reaguje.'
    state: { czajnik: true, toster: true, mikrofalowka: false, pralka: false }
  - title: Odpowiedź modelu
    text: 'Trzecie urządzenie: razem $19\ \text{A}$, więcej niż $16\ \text{A}$. Po chwili wyłącznik nadprądowy rozłącza obwód, zanim przewody w ścianie zdążą się przegrzać.'
    state: { czajnik: true, toster: true, mikrofalowka: true, pralka: false }
  - title: Wyłącznik RCD tylko oglądamy
    text: 'Szerszy moduł to wyłącznik różnicowoprądowy. Porównuje prąd w przewodach L i N – tu są równe, więc nie reaguje. Jego przycisk `TEST` naciska elektryk albo dorosły domownik w domu – nigdy uczestnik spaceru.'
    state: { czajnik: true, toster: true, mikrofalowka: false, pralka: false }
    focus: rcd
  - title: Twoja kolej
    text: 'Na spacerze spisz z tabliczek moce kilku **wyłączonych** urządzeń. W klasie policz $I = P : U$ i sprawdź na modelu, które pary urządzeń mogą pracować razem na jednym obwodzie `B16`.'
    state: { czajnik: false, toster: false, mikrofalowka: false, pralka: false }
parts:
  - id: nadpradowy
    name: Wyłącznik nadprądowy B16
    text: 'Pilnuje, żeby prąd w obwodzie nie przekraczał $16\ \text{A}$. Przy przeciążeniu wyłącza z opóźnieniem, przy zwarciu – natychmiast. Chroni **przewody i budynek przed pożarem**.'
  - id: rcd
    name: Wyłącznik różnicowoprądowy (RCD)
    text: 'Porównuje prąd w przewodach L i N. Gdy różnica przekroczy $30\ \text{mA}$, odcina zasilanie. Chroni **życie człowieka**. Poznasz go po przycisku `TEST` – na spacerze tylko go oglądasz.'
  - id: przewod-l
    name: Przewód fazowy L
    text: 'Brązowa żyła pod napięciem $230\ \text{V}$. Płynie nią **suma** prądów wszystkich włączonych urządzeń.'
  - id: przewod-n
    name: Przewód neutralny N
    text: 'Niebieska żyła, którą prąd wraca. W sprawnym obwodzie płynie nią taki sam prąd jak przewodem L.'
  - id: przewod-pe
    name: Przewód ochronny PE
    text: 'Żółto-zielona żyła połączona z bolcem gniazdka (przystanek 1). Podczas normalnej pracy **nie płynie nią prąd**.'
  - id: urzadzenia
    name: Urządzenia
    text: 'Każde jest wpięte równolegle i pobiera prąd $I = P : U$ zależny od mocy z tabliczki znamionowej (przystanek 2).'
  - id: komunikat
    name: Bilans obwodu
    text: 'Łączna moc włączonych urządzeń, prąd w przewodzie L i zapas do granicy $16\ \text{A}$.'
```

```callout
kind: wskazowka
title: Mini-słownik tabliczki znamionowej
text: 'Gdy oglądasz naklejkę na zasilaczu laptopa, monitorze lub czajniku, szukaj czterech kluczowych znaków: **falka `~` (lub `AC`)** oznacza prąd przemienny z gniazdka ($50\ \text{Hz}$); **linia ciągła i przerywana (lub `DC`)** oznacza prąd stały na wyjściu zasilacza (np. $19\ \text{V}$ dla laptopa); **dwa kwadraty jeden w drugim** oznaczają podwójną izolację (urządzenie nie wymaga bolca PE); a napis w **watach (`W`)** lub **amperach (`A`)** pozwala policzyć obciążenie obwodu.'
```

```callout
kind: definicja
title: Wyłącznik różnicowoprądowy (RCD)
text: '**Wyłącznik różnicowoprądowy (RCD)** przez cały czas porównuje natężenie prądu wpływającego przewodem fazowym z prądem wracającym przewodem neutralnym. W sprawnym urządzeniu oba prądy są dokładnie równe. Jeśli choćby niewielka część prądu (zwykle już $30\ \text{mA}$, czyli $0{,}03\ \text{A}$) „ucieka” inną drogą – na przykład przez uszkodzoną obudowę i ciało człowieka do ziemi – RCD błyskawicznie odcina zasilanie w ułamku sekundy.'
```

## Karta obserwacji spaceru badawczego

Żeby spacer nie skończył się na zwykłym przejściu korytarzem, przygotujcie prostą kartę obserwacji i pracujcie jak młodzi inżynierowie.

```steps
title: Jak przeprowadzić i opracować spacer badawczy?
steps:
  - icon: 🦺
    title: '1. Odprawa bezpieczeństwa przed wyjściem'
    text: 'Przypomnijcie cztery zasady bezpieczeństwa i podzielcie zadania w parach (jedna osoba notuje, druga pilnuje listy pytań i sprawdza oznaczenia z bezpiecznej odległości).'
  - icon: 🏫
    title: '2. Przystanki wewnątrz szkoły'
    text: 'Sprawdźcie z daleka: jakie gniazdka są w sali (czy mają bolec PE?), spiszcie parametry z tabliczek znamionowych 3–4 wyłączonych urządzeń w pracowni oraz obejrzyjcie z opiekunem zamkniętą rozdzielnicę i licznik energii.'
  - icon: ⚡
    title: '3. Przystanek na zewnątrz budynku'
    text: 'Z bezpiecznego chodnika przyjrzyjcie się pobliskiej linii napowietrznej lub stacji transformatorowej. Zwróćcie uwagę na znaki ostrzegawcze, liczbę przewodów, izolatory na słupach i sposób doprowadzenia prądu do budynku.'
  - icon: ❓
    title: '4. Zbieranie własnych pytań „dlaczego?”'
    text: 'Każda grupa zapisuje co najmniej 3 własne pytania, które pojawiły się podczas spaceru (np. „Dlaczego oświetlenie ma bezpiecznik B10, a gniazdka B16?”, „Dlaczego przy stacji słychać buczenie?”).'
  - icon: 🔎
    title: '5. Powrót do klasy: obliczenia i weryfikacja w źródłach'
    text: 'W klasie obliczcie natężenie prądu dla spisanych tabliczek znamionowych i sprawdźcie odpowiedzi na swoje pytania z pomocą nauczyciela, podręcznika lub materiałów technicznych.'
done: Raport ze spaceru gotowy!
```

```match
title: Połącz element instalacji z jego zadaniem
task: Dopasuj obiekt zaobserwowany podczas spaceru do jego głównej funkcji.
pairs:
  - { left: 'Wyłącznik nadprądowy (np. B16)', right: 'Rozłącza obwód przy przeciążeniu lub zwarciu, chroniąc przewody przed przegrzaniem' }
  - { left: 'Wyłącznik różnicowoprądowy (RCD)', right: 'Wykrywa upływ prądu (np. ok. 30 mA) i błyskawicznie odcina zasilanie, chroniąc ludzi' }
  - { left: 'Bolec ochronny (PE) w gniazdku', right: 'Łączy metalową obudowę urządzenia z uziemieniem na wypadek uszkodzenia izolacji' }
  - { left: 'Licznik energii elektrycznej', right: 'Zlicza całkowitą pobraną energię w kilowatogodzinach (kWh)' }
  - { left: 'Transformator w stacji osiedlowej', right: 'Obniża wysokie napięcie przesyłowe do napięcia 230 V / 400 V dla budynków' }
```

## Odczytaj tabliczkę i rozwiąż zagadki ze spaceru

Podczas spaceru na pewno pojawią się konkretne liczby i intrygujące obserwacje. Przećwicz dwa klasyczne przypadki, z którymi często wracają klasy po wyjściu w teren!

```reveal
title: Zadanie z tabliczki znamionowej – czy dwa czajniki „wybiją korki”?
prompt: 'Na tabliczce znamionowej czajnika elektrycznego w pokoju socjalnym widnieje napis: `230 V ~ 50 Hz, 2200 W`. Obwód gniazdek w tym pomieszczeniu zabezpiecza w rozdzielnicy wyłącznik nadprądowy `B16` (maksymalny prąd roboczy $16\ \text{A}$). Oblicz natężenie prądu pobieranego przez jeden czajnik i sprawdź, co stanie się, jeśli ktoś włączy jednocześnie dwa takie same czajniki do tego jednego obwodu.'
hint: 'Skorzystaj ze wzoru łączącego moc elektryczną, napięcie i natężenie prądu: $P = U \cdot I$, czyli $I = \frac{P}{U}$.'
intro: 'Dane: $P = 2200\ \text{W}$, $U = 230\ \text{V}$, wyłącznik `B16` ($16\ \text{A}$). Szukane: prąd jednego czajnika $I_1$ i prąd dwóch czajników $I_{\text{razem}}$.'
idea: 'Moc elektryczna to energia na sekundę: $P = U \cdot I$. Napięcie mówi, ile energii dostaje każdy kulomb ładunku, a natężenie – ile kulombów przepływa w każdej sekundzie; razem dają dżule na sekundę. Prąd dostaniemy więc, dzieląc moc przez napięcie.'
parts:
  - label: 'Jeden czajnik'
    steps:
      - eq: 'P = U \cdot I_1'
        op: 'Dzielimy obie strony przez $U$'
        why: 'Natężenie jest pomnożone przez napięcie. Dzielenie obu stron przez $U$ odwraca to mnożenie i zostawia samo $I_1$.'
      - eq: 'I_1 = \frac{P}{U}'
        op: 'Podstawiamy moc i napięcie sieciowe'
      - eq: 'I_1 = \frac{2200\ \text{W}}{230\ \text{V}}'
        op: 'Dzielimy; wat przez wolt to amper'
        why: 'Wat to dżul na sekundę, a wolt – dżul na kulomb. Ich iloraz to kulomby na sekundę, czyli ampery ($1\ \text{W} = 1\ \text{V} \cdot 1\ \text{A}$).'
      - eq: 'I_1 \approx 9{,}6\ \text{A}'
        note: 'Dokładniej $I_1 \approx 9{,}57\ \text{A}$ – jeden czajnik pracuje bezpiecznie poniżej limitu $16\ \text{A}$.'
    final: 'I_1 \approx 9{,}6\ \text{A}'
  - label: 'Dwa czajniki naraz'
    task: 'I_{\text{razem}} = \frac{P_{\text{razem}}}{U}'
    idea: 'Gniazdka w jednym obwodzie są połączone równolegle: każdy czajnik dostaje pełne $230\ \text{V}$, a przez wspólny przewód płynie prąd dla obu naraz – moce i prądy się dodają.'
    steps:
      - eq: 'P_{\text{razem}} = 2 \cdot 2200\ \text{W} = 4400\ \text{W}'
        op: 'Dzielimy łączną moc przez napięcie'
        why: 'Liczymy z łącznej mocy, a nie z zaokrąglonego $9{,}6\ \text{A}$ – tak unikamy błędu zaokrąglenia (z przybliżenia $2 \cdot 9{,}6\ \text{A}$ wyszłoby $19{,}2\ \text{A}$).'
      - eq: 'I_{\text{razem}} = \frac{4400\ \text{W}}{230\ \text{V}} \approx 19{,}1\ \text{A}'
        note: 'Porównanie z wyłącznikiem `B16`: $19{,}1\ \text{A} > 16\ \text{A}$.'
    final: 'I_{\text{razem}} \approx 19{,}1\ \text{A}'
result: 'Jeden czajnik pobiera około **$9{,}6\ \text{A}$** i pracuje bezpiecznie. Dwa takie same czajniki pobierają razem około **$19{,}1\ \text{A}$**, co przekracza limit $16\ \text{A}$ – wyłącznik nadprądowy `B16` zareaguje na przeciążenie i rozłączy obwód, zanim przewody w ścianie zdążą się niebezpiecznie rozgrzać. Dlatego urządzeń dużej mocy (czajnik, piekarnik, pralka) nie wolno podpinać razem do jednego rozgałęziacza.'
```

```reveal
title: Dwie zagadki z przystanku na zewnątrz – izolatory i buczenie transformatora
prompt: 'Podczas spaceru pojawiły się dwa świetne pytania: (1) Dlaczego szklane lub ceramiczne izolatory na słupach mają kształt karbowanych talerzyków, zamiast być gładkim walcem? (2) Dlaczego w pobliżu stacji transformatorowej słychać ciche, jednostajne buczenie?'
hint: 'Pomyśl o tym, co dzieje się ze słupem w czasie ulewnego deszczu oraz jaka jest częstotliwość prądu przemiennego w sieci.'
answer: |
  1. **Karbowane talerzyki izolatorów:** Zanieczyszczona woda deszczowa potrafi słabo przewodzić prąd po zewnętrznej powierzchni izolatora. Falisty kształt „talerzyków” po pierwsze mocno **wydłuża drogę**, którą prąd musiałby pokonać po mokrej powierzchni, a po drugie tworzy pod spodem każdego talerzyka **suche zakamarki**, przerywając ciągłą warstewkę wody.
  2. **Ciche buczenie transformatora:** W sieci płynie prąd przemienny o częstotliwości $50\ \text{Hz}$ (zmienia kierunek tam i z powrotem $50$ razy na sekundę). Oznacza to, że stalowy rdzeń transformatora jest namagnesowywany do maksimum aż **$100$ razy na sekundę**. Pod wpływem pola magnetycznego rdzeń minimalnie zmienia swoje wymiary (zjawisko magnetostrykcji) i drga z częstotliwością $100\ \text{Hz}$ – a te drgania słyszymy w powietrzu jako charakterystyczne, niskie buczenie!
```

## Sprawdź się

```quiz
title: Rzeczywista instalacja elektryczna i bezpieczeństwo
questions:
  - question: 'Jaką wielkość fizyczną mierzy licznik elektryczny wskazujący liczby w kilowatogodzinach ($\text{kWh}$)?'
    options:
      - text: 'Napięcie w gniazdkach.'
        feedback: 'Napięcie wyrażamy w woltach ($\text{V}$), nie w kilowatogodzinach.'
      - text: 'Zużytą energię elektryczną (wykonaną pracę prądu).'
        correct: true
      - text: 'Chwilowe natężenie prądu w przewodach.'
        feedback: 'Natężenie prądu mierzymy w amperach ($\text{A}$).'
    explanation: 'Kilowatogodzina to iloczyn mocy ($1\ \text{kW}$) i czasu ($1\ \text{h}$), czyli jednostka energii ($1\ \text{kWh} = 3{,}6\ \text{MJ}$).'

  - question: 'Czym różni się główne zadanie wyłącznika różnicowoprądowego (RCD) od zwykłego wyłącznika nadprądowego (np. B16)?'
    options:
      - text: 'Wyłącznik nadprądowy chroni przewody przed przeciążeniem i zwarciem, a RCD wykrywa mały upływ prądu (np. przez człowieka) i błyskawicznie odcina napięcie.'
        correct: true
      - text: 'RCD służy wyłącznie do oszczędzania prądu, a B16 do pomiaru rachunku.'
        feedback: 'Oba elementy to zabezpieczenia – nie służą do oszczędzania ani rozliczania energii.'
      - text: 'Oba urządzenia robią dokładnie to samo i różnią się tylko kolorem obudowy.'
        feedback: 'Wyłącznik B16 nie zareaguje na śmiertelnie groźny dla człowieka prąd upływu $50\ \text{mA}$, podczas gdy RCD wyłączy go natychmiast.'
    explanation: 'W nowoczesnych instalacjach oba rodzaje wyłączników uzupełniają się: jeden chroni instalację przed pożarem, drugi chroni życie przed porażeniem.'

  - question: 'Po co w większości gniazdek w klasie i w domu znajduje się trzeci metalowy styk – bolec ochronny (PE)?'
    options:
      - text: 'Żeby wtyczka lepiej trzymała się mechanicznie w ścianie.'
        feedback: 'Stabilniejsze trzymanie to efekt uboczny – główna rola bolca jest czysto elektryczna i dotyczy bezpieczeństwa.'
      - text: 'Łączy metalowe obudowy urządzeń z uziemieniem, dzięki czemu przy uszkodzeniu izolacji prąd odpływa bezpiecznie i wyłącza zabezpieczenia.'
        correct: true
      - text: 'Dostarcza dodatkowy prąd do urządzeń o dużej mocy.'
        feedback: 'W sprawnym urządzeniu przez przewód ochronny PE nie płynie żaden prąd roboczy.'
    explanation: 'Przewód PE to ścieżka awaryjna, która zapobiega pojawieniu się niebezpiecznego napięcia na metalowej obudowie urządzenia.'

  - question: 'Dlaczego przed wejściem linii zasilającej do szkoły lub osiedla stosuje się stację transformatorową, zamiast przesyłać prąd na dziesiątki kilometrów od razu pod napięciem $230\ \text{V}$?'
    options:
      - text: 'Bo przy wysokim napięciu dla tej samej przesyłanej mocy płynie mniejszy prąd, co radykalnie zmniejsza straty ciepła na dalekich liniach; dopiero lokalnie transformator obniża napięcie do $230\ \text{V}$.'
        correct: true
      - text: 'Bo napięcie $230\ \text{V}$ nie potrafi płynąć po przewodach wiszących na słupach.'
        feedback: 'Prąd przy $230\ \text{V}$ popłynąłby przez linię napowietrzną, ale przy dużym natężeniu większość energii zamieniłaby się w ciepło po drodze.'
      - text: 'Bo transformator wytwarza energię elektryczną z powietrza.'
        feedback: 'Transformator nie wytwarza energii – zmienia jedynie napięcie i natężenie prądu przemiennego.'
    explanation: 'Wysokie napięcie na długich liniach ogranicza straty przesyłowe, a stacja transformatorowa dostosowuje napięcie do naszych urządzeń.'

  - question: 'Podczas spaceru badawczego zauważasz uchyloną skrzynkę rozdzielnicy na korytarzu. Co należy zrobić?'
    options:
      - text: 'Otworzyć drzwiczki szerzej i z bliska sprawdzić ręką, czy przewody są ciepłe.'
        feedback: 'Absolutnie zabronione! Dotykanie elementów wewnątrz rozdzielnicy grozi śmiertelnym porażeniem.'
      - text: 'Nie dotykać niczego, odsunąć się i natychmiast zgłosić to nauczycielowi lub obsłudze szkoły.'
        correct: true
      - text: 'Nacisnąć przycisk TEST, żeby sprawdzić, czy zadziała.'
        feedback: 'Nie wolno manipulować przy szkolnej instalacji – może to spowodować zagrożenie lub wyłączyć ważne urządzenia.'
    explanation: 'Na spacerze badawczym obowiązuje zasada zero dotykania – każdą usterkę instalacji zgłaszamy dorosłym.'
```

## Podsumowanie

- Podczas spaceru badawczego obowiązuje bezwzględna zasada bezpieczeństwa: **obserwujemy z dystansu, notujemy, pytamy – nigdy nie otwieramy rozdzielnic i nie dotykamy instalacji**.
- **Gniazdko z bolcem PE**, **wyłączniki nadprądowe** (np. `B10`, `B16`) oraz **wyłącznik różnicowoprądowy (RCD)** współpracują, aby chronić przed pożarem i porażeniem prądem.
- **Tabliczki znamionowe** pozwalają wyznaczyć prąd pobierany przez urządzenie ze wzoru $I = P / U$ i ocenić ryzyko przeciążenia obwodu.
- **Licznik energii** mierzy zużytą energię w **kilowatogodzinach** ($1\ \text{kWh} = 3{,}6\ \text{MJ}$), a **stacja transformatorowa** obniża wysokie napięcie przesyłowe do użytkowego napięcia w budynkach.
- Zapisywanie własnych pytań ze spaceru i sprawdzanie ich w rzetelnych źródłach zamienia zwykłą wycieczkę po szkole w prawdziwe badanie inżynierskie.
