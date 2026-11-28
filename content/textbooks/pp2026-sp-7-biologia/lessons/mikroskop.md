---
title: Mikroskop – okno do niewidzialnego świata
requirements: ["1.1", "1.p1.2", "2.1"]
minutes: 45
status: szkic
goals:
  - dowiesz się, jak małe są komórki i dlaczego potrzebny jest mikroskop,
  - wskażesz części mikroskopu optycznego i powiesz, do czego służą,
  - obliczysz powiększenie mikroskopu,
  - opowiesz, jak Antoni van Leeuwenhoek odkrył świat mikroorganizmów.
keywords: [mikroskop optyczny, okular, obiektyw, rewolwer, tubus, stolik, przesłona, oświetlacz, śruba makrometryczna, śruba mikrometryczna, powiększenie, Leeuwenhoek]
---

## Jak małe jest małe?

Spójrz na swój włos. Jest cienki, ale go widzisz. Ludzkie oko rozróżnia szczegóły do około **0,1 mm** – mniej więcej tyle, ile grubość kartki papieru. Wszystko, co mniejsze, zlewa się w jedną plamkę.

```steps
title: Zejdźmy w dół skali
steps:
  - icon: 🌱
    title: 1 mm
    text: Ziarenko maku. Widzisz je bez trudu.
  - icon: 📄
    title: 0,1 mm
    text: Grubość kartki papieru, grubość włosa. Tu kończą się możliwości oka.
  - icon: 🔬
    title: 0,01 mm
    text: Typowa komórka człowieka (ok. 10–30 tysięcznych milimetra). Zobaczysz ją dopiero pod **mikroskopem optycznym**.
  - icon: 🦠
    title: 0,001 mm
    text: Bakteria. Mikroskop optyczny pokaże ją jako maleńką kropkę albo pałeczkę.
  - icon: ⚛️
    title: 0,0001 mm
    text: Wirus. Jest za mały dla mikroskopu optycznego – potrzebny jest **mikroskop elektronowy**.
  - title: Wniosek
    text: Komórki są tysiące razy mniejsze od rzeczy, które oglądasz na co dzień. Dlatego biologia komórki zaczęła się dopiero wtedy, gdy ludzie zbudowali mikroskopy.
done: Wow, małe!
```

Tak małe długości mierzymy w **mikrometrach** (µm). Jeden mikrometr to tysięczna część milimetra: 1 mm = 1000 µm.

## Pierwsi łowcy mikrobów

Mikroskop wymyślono około 400 lat temu. Najwięcej zobaczył przy nim człowiek, który nie był naukowcem z wykształcenia – holenderski kupiec sukna **Antoni van Leeuwenhoek**. Sam szlifował maleńkie soczewki i budował z nich proste mikroskopy. Powiększały nawet około 270 razy.

Leeuwenhoek oglądał wszystko: wodę z kałuży, krople deszczu, osad z zębów. Wszędzie widział ruchliwe „zwierzątka”. Opisywał je w listach do uczonych z Londynu. Tak ludzie dowiedzieli się, że istnieje świat **mikroorganizmów**.

```timeline
title: Od soczewki do mikroskopu elektronowego
events:
  - { year: 1590, label: Pierwsze mikroskopy złożone, text: 'W Holandii powstają mikroskopy z dwiema soczewkami. Wynalazek przypisuje się m.in. Hansowi i Zachariaszowi Janssenom, ale nie jest to pewne.' }
  - { year: 1665, label: Robert Hooke ogląda korek, text: 'Angielski uczony opisuje w książce „Micrographia” drobne „komórki” w korku. Od niego pochodzi nazwa **komórka**.' }
  - { year: 1674, label: Leeuwenhoek i żyjątka w wodzie, text: 'W kropli wody z jeziora Leeuwenhoek widzi pierwotniaki i drobne glony.' }
  - { year: 1676, label: Leeuwenhoek widzi bakterie, text: 'Opisuje jeszcze mniejsze organizmy – bakterie. Uczeni długo nie mogą w to uwierzyć.' }
  - { year: 1931, label: Mikroskop elektronowy, text: 'Ernst Ruska i Max Knoll budują pierwszy mikroskop elektronowy. Zamiast światła używa on wiązki elektronów.' }
```

## Budowa mikroskopu optycznego

Mikroskop w szkolnej pracowni działa dzięki **światłu** i **soczewkom**. Prześledź drogę światła – od lampki na dole do Twojego oka.

```scene
model: biologia/mikroskop
title: Mikroskop optyczny – części i droga światła
caption: Przewodnik prowadzi drogą światła. Potem przełącz się na „Odkrywaj” i kliknij każdą część.
height: 520
controls:
  - { id: swiatlo, label: Oświetlacz, type: toggle }
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 4
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - { id: ostrosc, label: Śruby – wysokość stolika, type: slider, min: 0, max: 100, step: 1, value: 50 }
steps:
  - title: Narzędzie do oglądania małych rzeczy
    text: Mikroskop optyczny ma części **optyczne** (prowadzą światło i powiększają obraz) i **mechaniczne** (trzymają wszystko i pozwalają ustawić ostrość).
    state: { swiatlo: false, obiektyw: 4, ostrosc: 50 }
  - title: Oświetlacz
    text: Światło zaczyna drogę na dole. **Oświetlacz** to lampka w podstawie. W starszych mikroskopach zamiast lampki jest lusterko, które odbija światło dzienne.
    focus: oswietlacz
    state: { swiatlo: true }
  - title: Przesłona
    text: Pod stolikiem jest **kondensor z przesłoną**. Przesłona reguluje, ile światła przejdzie dalej – trochę jak źrenica w oku.
    focus: przeslona
  - title: Stolik i preparat
    text: Światło przechodzi przez otwór w **stoliku** i przez cienki **preparat**. Dlatego preparat musi być cienki i przezroczysty. Na stoliku przytrzymują go **zaciski**.
    focus: stolik
  - title: Obiektyw
    text: Tuż nad preparatem jest **obiektyw** – pierwsza soczewka, która powiększa obraz. Mikroskop ma kilka obiektywów o różnym powiększeniu, np. 4×, 10× i 40×.
    focus: obiektywy
  - title: Rewolwer
    text: Obiektywy są przykręcone do **rewolweru** – obrotowej tarczy. Obracasz rewolwer i zmieniasz obiektyw. Popatrz – teraz nad preparatem jest obiektyw 40×.
    focus: rewolwer
    state: { obiektyw: 40 }
  - title: Tubus
    text: Światło biegnie dalej przez **tubus** – rurę, która łączy obiektyw z okularem.
    focus: tubus
  - title: Okular
    text: Przez **okular** patrzysz. On też powiększa – zwykle 10 razy. Obraz z obiektywu jest więc powiększany drugi raz.
    focus: okular
  - title: Śruba makrometryczna
    text: Duże pokrętło to **śruba makrometryczna**. Szybko podnosi i opuszcza stolik. Ustawiasz nią ostrość przy małym powiększeniu.
    focus: sruba-makro
    state: { obiektyw: 4, ostrosc: 85 }
  - title: Śruba mikrometryczna
    text: Małe pokrętło to **śruba mikrometryczna**. Przesuwa stolik bardzo powoli – przy dużym powiększeniu ustawiasz nią ostrość dokładnie.
    focus: sruba-mikro
    state: { ostrosc: 60 }
  - title: Ramię i podstawa
    text: '**Ramię** (statyw) i **podstawa** łączą wszystkie części. Mikroskop przenosisz oburącz: jedną ręką za ramię, drugą pod podstawę.'
    focus: ramie
parts:
  - id: okular
    name: Okular
    text: Soczewka, przez którą patrzysz. Powiększa obraz z obiektywu – najczęściej **10×**. Część optyczna.
  - id: tubus
    name: Tubus
    text: Rura, którą światło biegnie od obiektywu do okularu. Część mechaniczna.
  - id: rewolwer
    name: Rewolwer
    text: Obrotowa tarcza z obiektywami. Obracając ją, zmieniasz powiększenie. Właściwe ustawienie obiektywu poznasz po cichym kliknięciu. Część mechaniczna.
  - id: obiektywy
    name: Obiektywy
    text: Soczewki tuż nad preparatem. Każdy ma inne powiększenie (np. 4×, 10×, 40×) i kolorowy pasek. Im większe powiększenie, tym dłuższy obiektyw i tym bliżej preparatu. Część optyczna.
  - id: stolik
    name: Stolik
    text: Płaska półka z otworem, na której kładziesz preparat. Przez otwór przechodzi światło. Część mechaniczna.
  - id: zaciski
    name: Zaciski (łapki)
    text: Sprężynujące blaszki, które przytrzymują preparat na stoliku. Część mechaniczna.
  - id: przeslona
    name: Kondensor z przesłoną
    text: Skupia światło na preparacie. Przesłona reguluje, ile światła wpada do obiektywu – więcej światła daje jaśniejszy obraz, mniej – lepszy kontrast. Część optyczna.
  - id: oswietlacz
    name: Oświetlacz
    text: Lampka w podstawie (dawniej lusterko). Jest źródłem światła, które przechodzi przez preparat. Część optyczna.
  - id: sruba-makro
    name: Śruba makrometryczna
    text: Duże pokrętło. Szybko zmienia odległość między preparatem a obiektywem. Używasz jej przy małym powiększeniu. Część mechaniczna.
  - id: sruba-mikro
    name: Śruba mikrometryczna
    text: Małe pokrętło. Precyzyjnie ustawia ostrość – przy dużym powiększeniu używasz tylko jej. Część mechaniczna.
  - id: ramie
    name: Ramię (statyw)
    text: Łączy tubus, stolik i podstawę. Za ramię trzymasz mikroskop przy przenoszeniu. Część mechaniczna.
  - id: podstawa
    name: Podstawa
    text: Ciężka stopa, dzięki której mikroskop stoi stabilnie. Często jest w niej oświetlacz. Część mechaniczna.
```

Model pokazuje typowy szkolny mikroskop. W Twojej pracowni mikroskop może wyglądać trochę inaczej – np. mieć skośny tubus albo dwa okulary. Części i ich zadania są jednak te same.

## Ile razy powiększa mikroskop?

Obraz powiększa najpierw obiektyw, a potem okular. Dlatego powiększenia **mnożymy**:

$$
\text{powiększenie mikroskopu} = \text{powiększenie okularu} \times \text{powiększenie obiektywu}
$$

| okular | obiektyw | powiększenie mikroskopu |
|---|---|---|
| 10× | 4× | 10 · 4 = **40×** |
| 10× | 10× | 10 · 10 = **100×** |
| 10× | 40× | 10 · 40 = **400×** |

```callout
kind: zapamietaj
title: Liczby na obiektywach i okularze
text: Na każdym obiektywie i okularze jest wypisane jego powiększenie, np. **10×** albo **40/0.65**. Pierwsza liczba to powiększenie. Pomnóż liczby z okularu i z obiektywu, a dostaniesz powiększenie całego mikroskopu.
```

```quiz
title: Szybki rachunek
question: Okular powiększa 15 razy, a obiektyw 40 razy. Jakie jest powiększenie mikroskopu?
options:
  - text: 600×
    correct: true
  - text: 55×
    feedback: Powiększeń nie dodajemy, tylko je mnożymy.
  - text: 40×
    feedback: To powiększenie samego obiektywu.
explanation: 15 · 40 = 600. Obiektyw powiększa obraz 40 razy, a okular ten obraz – jeszcze 15 razy.
```

## Części optyczne i mechaniczne

```match
title: Połącz część mikroskopu z jej zadaniem
pairs:
  - { left: 'okular', right: 'soczewka, przez którą patrzysz' }
  - { left: obiektyw, right: soczewka tuż nad preparatem }
  - { left: rewolwer, right: obrotowa tarcza do zmiany obiektywu }
  - { left: przesłona, right: reguluje ilość światła }
  - { left: śruba mikrometryczna, right: precyzyjnie ustawia ostrość }
  - { left: stolik, right: tu kładziesz preparat }
```

```callout
kind: wskazowka
title: Jak dbać o mikroskop
text: "Przenoś go **oburącz** – za ramię i pod podstawę. Zaczynaj oglądanie zawsze od **najmniejszego powiększenia**. Gdy zbliżasz obiektyw do preparatu, **patrz z boku**, a nie w okular – tak nie zgnieciesz szkiełka. Przy największym powiększeniu kręć tylko śrubą mikrometryczną. Soczewki czyść wyłącznie specjalną ściereczką."
```

W pracowni możesz też spotkać **mikroskop stereoskopowy** (binokular). Powiększa mniej, ale pokazuje obraz przestrzenny. Przydaje się do oglądania całych drobnych zwierząt, nasion czy liści.

## Sprawdź się

```quiz
title: Pięć pytań
questions:
  - question: Którą drogą biegnie światło w mikroskopie optycznym?
    options:
      - text: oświetlacz → przesłona → preparat → obiektyw → tubus → okular
        correct: true
      - text: okular → tubus → obiektyw → preparat → oświetlacz
        feedback: To kierunek odwrotny. Światło biegnie od lampki do oka.
      - text: oświetlacz → okular → preparat → obiektyw
    explanation: Światło przechodzi przez cienki preparat od dołu i dociera przez obiektyw i okular do oka.
  - question: Zaznacz wszystkie części optyczne mikroskopu.
    multiple: true
    options:
      - { text: okular, correct: true }
      - { text: obiektyw, correct: true }
      - { text: oświetlacz, correct: true }
      - { text: stolik, feedback: Stolik to część mechaniczna. }
      - { text: śruba makrometryczna, feedback: To część mechaniczna. }
  - question: Dlaczego przy powiększeniu 400× nie używamy śruby makrometrycznej?
    options:
      - text: Bo obiektyw jest bardzo blisko preparatu i łatwo go zgnieść.
        correct: true
      - text: Bo śruba makrometryczna działa tylko przy wyłączonym świetle.
      - text: Bo przy 400× obraz jest zawsze ostry.
    explanation: Duży obiektyw 40× pracuje kilka dziesiątych milimetra nad preparatem. Śruba makrometryczna mogłaby wcisnąć go w szkiełko.
  - question: Jakie jest powiększenie mikroskopu z okularem 10× i obiektywem 10×?
    options:
      - { text: 100×, correct: true }
      - { text: 20×, feedback: Powiększenia mnożymy, a nie dodajemy. }
      - { text: 10×, feedback: To tylko powiększenie jednej soczewki. }
  - question: Co odkrył Antoni van Leeuwenhoek?
    options:
      - text: Żywe mikroorganizmy, m.in. pierwotniaki i bakterie.
        correct: true
      - text: Mikroskop elektronowy.
        feedback: Ten powstał dopiero w XX wieku.
      - text: Jądro komórkowe.
        feedback: Jądro opisał Robert Brown w 1831 roku.
    explanation: Leeuwenhoek budował własne mikroskopy z jedną soczewką i jako pierwszy opisał bakterie.
```

## Podsumowanie

- Komórki mają zwykle od kilku do kilkudziesięciu mikrometrów – są za małe dla oka, potrzebny jest **mikroskop**.
- Światło biegnie z **oświetlacza** przez **przesłonę**, **preparat**, **obiektyw** i **tubus** do **okularu**.
- **Powiększenie mikroskopu** = powiększenie okularu × powiększenie obiektywu.
- Ostrość ustawiamy **śrubą makrometryczną** (szybko) i **mikrometryczną** (dokładnie); zaczynamy od najmniejszego powiększenia.
- **Antoni van Leeuwenhoek** dzięki własnym mikroskopom odkrył świat mikroorganizmów.
