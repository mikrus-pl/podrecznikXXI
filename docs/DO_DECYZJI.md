# Do decyzji autora

Sprawy odłożone, które czekają na rozstrzygnięcie. Każda mówi, jak jest teraz i co jest do wyboru.
Po decyzji punkt znika z listy, a ustalenie trafia tam, gdzie go szukamy przy pracy (kod, `CONTENT_GUIDE`, `ROADMAP`).

Stan na 19 grudnia 2026.

## Treść: czego brakuje w podręcznikach obecnej podstawy

**Szkoła podstawowa (kl. IV–VIII, wszystkie 4 przedmioty przyrodniczo-matematyczne) jest w 100% gotowa** – 4 grudnia 2026 dopisano trzy ostatnie brakujące działy (przegląd bezkręgowców i kręgowców w biologii kl. VI, „Zjawiska cieplne” w fizyce kl. VII oraz „Substancje chemiczne o znaczeniu biologicznym” w chemii kl. VIII).

**Matematyka rozszerzona w liceum (kl. 1–4) jest również kompletna** – 5 grudnia 2026 dopisano pełny podręcznik klasy 1 (12 lekcji w 4 rozdziałach z kursem nierówności krok po kroku oraz kontekstowymi zakładkami przypomnienia odsyłającymi do podstaw w całym cyklu kl. 1–4).

**Chemia rozszerzona w liceum (kl. 1–4) jest kompletna** – 60 lekcji przeszło 7 grudnia 2026 przegląd merytoryczny i dostało sceny. Sprawy sporne z przeglądu, do rozstrzygnięcia przy recenzji z nauczycielem, są w [ROADMAP.md](ROADMAP.md) („Odłożone”).

**Fizyka rozszerzona w liceum (kl. 1–4)** ma 63 lekcje z przypisaniami do 195 z 195 wymagań szczegółowych. Dnia 18 grudnia 2026 dopisano 48 lekcji w klasach 2–4. Po przeglądzie z 19 grudnia 46 z nich zawiera samodzielne sceny, a obie części autorskiego arkusza próbnego mają po sześć rysunków w rozwiązaniach. Lekcje pozostają w statusie `recenzja`.

Do decyzji zostały wyłącznie pozostałe duże braki w liceum obecnej podstawy (szkice w [PRZENIESIENIE_LEKCJI_2026-12.md](PRZENIESIENIE_LEKCJI_2026-12.md), część „Co jeszcze trzeba dorobić”):

| Nr | Podręcznik | Czego brakuje | Ile pracy | Gotowość dziś |
|---|---|---|---|---|
| 1 | Biologia, liceum, zakres podstawowy | mniej więcej połowa podstawy (chemizm życia, genetyka, człowiek, ekologia) | ok. 55 lekcji | 30–59% |
| 2 | Chemia, liceum, zakres podstawowy | kinetyka, pH, systematyka, duża część chemii organicznej | ok. 40 lekcji | 39–57% |
| 3 | Biologia, liceum, zakres rozszerzony | podręczników nie ma wcale | kilkadziesiąt lekcji | – |

**Do wyboru:** które działy liceum dopisujemy i w jakiej kolejności (każdy punkt 1–3 to praca na skalę kilku rozdziałów lub całych podręczników).

**5. Wymagania celowo bez własnej lekcji.** Dwa podręczniki mają wpis `withoutLesson`, który wyłącza wymagania
ze wskaźnika gotowości:

- matematyka SP kl. V – 15 wymagań z materiału klasy IV (podstawa łączy klasy IV–VI, a klasa IV uczy się już z nowej);
- fizyka liceum kl. 1 – 7 umiejętności przekrojowych z działu I (ćwiczone w lekcjach innych działów).

Do wyboru: zatwierdzić albo dopisać lekcje (dla matematyki byłaby to powtórka klasy IV na początku klasy V).

## Portal: rozstrzygnięcia przyjęte roboczo

Te cztery sprawy rozstrzygnąłem sam przy włączaniu podręczników obecnej podstawy. Działają, ale można je odwrócić.

**6. Gdzie uczeń wybiera podstawę programową.** Teraz: jeden przełącznik „Podstawa programowa: Obecna / Nowa”
nad półką klasy, widoczny tylko tam, gdzie są lekcje do obu podstaw. Druga możliwość: wybór pod każdym kafelkiem
przedmiotu. Za jednym przełącznikiem przemawia to, że klasa uczy się wszystkich przedmiotów według jednej podstawy,
a kafelek w liceum ma już przełącznik „Podstawa / Rozszerzenie”.

**7. Licznik lekcji w otwarciu strony głównej.** Teraz liczy tylko podręczniki obowiązujące
w tym roku szkolnym (po dopisaniu 30 lekcji SP: 840 lekcji). Wszystkich lekcji w repozytorium jest ponad 1520, ale ponad 610 z nich istnieje w dwóch podręcznikach
(do obecnej i do nowej podstawy), więc suma liczy je podwójnie. Mapa projektu (`/mapa`) nadal podaje sumę wszystkich plików.
Do wyboru: która liczba idzie na zewnątrz i czy mapa ma liczyć tak samo jak otwarcie.

**8. Film reklamowy.** `PromoFilm.tsx` nadal bierze podstawę, w której jest najwięcej lekcji (SP – nowa, liceum – projekt
2027). Portal pokazuje uczniowi podstawę obowiązującą. Do wyboru: zostawić film bez zmian czy przełączyć go na
podręczniki obowiązujące i nagrać ponownie.

**9. Lekcja w podręczniku do nowej podstawy.** Teraz: w menu bocznym jest tylko dopisek „nowa podstawa”. Spis tematów
odsyła do odpowiednika, lekcja nie. Do wyboru: dodać w lekcji odsyłacz do tej samej lekcji w podręczniku obecnej podstawy.

## Wygląd

**10. Strona główna i mapa projektu.** Widoki nauki (półka, spis tematów, lekcja) mają nową ramę z motywem jasnym
i ciemnym. Strona główna i `/mapa` zostały w starym układzie, mapa ma jeszcze znaczki przedmiotów z liter.
Do wyboru: czy i kiedy przenieść je do nowej ramy.

## Porządki

**11. Gałąź i worktree z lekcjami.** `claude/lessons-review-transfer-290700` jest w całości scalona z `main`.
Worktree `.claude/worktrees/lessons-review-transfer-290700` i gałąź można usunąć – czekają na zgodę.
