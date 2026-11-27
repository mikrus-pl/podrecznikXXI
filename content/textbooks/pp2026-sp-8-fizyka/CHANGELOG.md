# Fizyka — pp2026-sp-8-fizyka

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.1.0] — 2026-11-28

### Dodano

- Szkielet spisu treści wygenerowany z podstawy programowej (działy 3, 4, 5 i doświadczenia edukacyjne) —
  **do przeredagowania** przez zespół przedmiotowy: tytuły tematów w rozdziałach innych niż „Prąd elektryczny”
  to na razie treść wymagań.
- **Trzy pierwsze lekcje rozdziału „Prąd elektryczny”** (status `szkic`), kontynuacja rozdziału „Pole, fala, foton”
  z klasy VII:
  1. *Co płynie w przewodzie? Metal od środka* (4.1) — jony, elektrony swobodne, pole w przewodzie; trzy prędkości:
     ruch chaotyczny, dryf, sygnał,
  2. *Obwód: elektrony krążą, a energia?* (4.1, 4.2, 3.9) — elektrony się nie zużywają; energię niesie pole
     wokół przewodów; skutki przepływu prądu,
  3. *Prąd zmienny i antena: z przewodu w przestrzeń* (4.1, 2.p1.3) — elektrony drgają w miejscu, drgające ładunki
     wysyłają falę; wspólne podsumowanie tematów światła i prądu.
- **2 sceny three.js**: `fizyka/przewodnik-od-srodka` (sieć jonów, elektrony w modelu Drudego, dryf, prąd zmienny)
  i `fizyka/obwod-energia` (elektrony w pętli, pole między przewodami i wokół nich, przepływ energii zgodny
  z E × B). Lekcja 3 korzysta też ze sceny `fizyka/fala-elektromagnetyczna` z klasy VII.

### Wątpliwości merytoryczne (do recenzji nauczyciela)

- **Przepływ energii przez pole wokół przewodów** (wektor Poyntinga, jakościowo) wykracza poza wymaganie 4.1.
  Wprowadzony świadomie — odpowiada na pytanie, co zużywa żarówka i którędy to dociera. Do decyzji, czy zostawić
  w lekcji podstawowej, czy przenieść do materiału dla dociekliwych.
- **Liczby**: dryf ok. 0,07 mm/s (przewód miedziany 1 mm², prąd 1 A), prędkość chaotyczna elektronów ponad 1000 km/s
  (prędkość Fermiego w miedzi ok. 1600 km/s), sygnał ok. 200 000 km/s, przesunięcie elektronów przy 50 Hz poniżej
  0,001 mm, długość fali 50 Hz — 6000 km.
- **Scena `przewodnik-od-srodka`**: elektrony jako kulki odbijające się od jonów; dryf tylko 9 razy wolniejszy
  od ruchu chaotycznego (naprawdę ok. 10¹⁰ razy); w prądzie zmiennym okres 4 s.
- **Scena `obwod-energia`**: pola rysowane tylko przy zamkniętym obwodzie; iskierki energii to rysunek kierunku
  przepływu; elektrony 40 razy wolniejsze od iskierek.
- **Porównania** (wąż z wodą, łańcuch rowerowy, kolejka, przewody jak szyny) — każde opisane razem z miejscem,
  w którym zawodzi.

### Do zrobienia

- Rozkład materiału na cały rok (2 h tygodniowo) i tytuły tematów zrozumiałe dla ucznia.
- Dalsze lekcje działu 4: budowanie obwodów, napięcie i natężenie, pomiary miernikiem, bezpieczeństwo w domowej
  sieci (4.2–4.4).
