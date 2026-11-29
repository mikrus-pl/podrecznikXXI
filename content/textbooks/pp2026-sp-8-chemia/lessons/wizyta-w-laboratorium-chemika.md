---
title: "Projekt: wizyta w laboratorium chemicznym"
requirements: ["p1.3", "7.5", "7.6"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz stacjonarną lub zdalną wizytę w prawdziwym laboratorium chemicznym,'
  - 'poznasz codzienną pracę chemika analityka – od zasad BHP i kalibracji pH-metru po kontrolę jakości próbek,'
  - 'przygotujesz zestaw trafnych pytań do wywiadu ze specjalistą oraz zwięzłą relację z wizyty.'
keywords: [laboratorium chemiczne, chemik analityk, pH-metr, twardość wody, kontrola jakości, BHP, stacja uzdatniania wody, oczyszczalnia ścieków]
---

## Czy chemik naprawdę przelewa dymiące eliksiry?

W filmach i kreskówkach laboratorium chemiczne zawsze wygląda tak samo: półmrok, szklane rurki bulgoczące neonowym płynem i naukowiec z rozwianym włosem. Tymczasem w prawdziwym świecie jest zupełnie inaczej – i jeszcze ciekawiej!

Kiedy rano odkręcasz kran, pijesz jogurt albo korzystasz z basenu, nad Twoim bezpieczeństwem czuwa **chemik analityk**. To cichy detektyw jakości: bada próbki w czystym, jasnym laboratorium, mierzy ich $\text{pH}$ z dokładnością do setnych części, sprawdza obecność niepożądanych jonów i pilnuje, by kwasy, zasady czy sole w zakładach przemysłowych były używane bezpiecznie. W tym projekcie zajrzymy za kulisy tego zawodu – na żywo albo zdalnie!

## Gdzie warto zajrzeć? Dwie ścieżki realizacji projektu

Zależnie od możliwości szkoły wizytę można zrealizować na dwa równoważne sposoby:
- **Ścieżka stacjonarna:** wyjście lub wycieczka klasowa do lokalnego laboratorium (po wcześniejszym umówieniu terminu i zasad bezpieczeństwa przez nauczyciela).
- **Ścieżka zdalna:** spotkanie online na żywo z pracownikiem laboratorium (np. transmisja wideo z pokazem aparatury i sesją pytań) albo wirtualny spacer po laboratorium połączony z analizą prawdziwych raportów z badań wody.

Poniższa tabela podpowiada cztery miejsca dostępne niemal w każdym powiecie – i pokazuje, gdzie w każdym z nich pracują kwasy, wodorotlenki oraz pomiary $\text{pH}$ z tego rozdziału!

| Typ laboratorium | Co tam badają? | Gdzie spotkasz wiedzę z rozdziału 4? |
|---|---|---|
| Stacja uzdatniania wody (wodociągi) | czystość, mętność, twardość i odczyn wody płynącej do kranów | pomiar $\text{pH}$ (norma dla wody pitnej: 6,5–9,5), korekta odczynu wodorotlenkiem wapnia $\text{Ca}(\text{OH})_2$ lub sodą |
| Oczyszczalnia ścieków | skład ścieków dopływających oraz czystość wody wracającej do rzeki | zobojętnianie kwaśnych lub zasadowych ścieków przemysłowych, kontrola zawartości fosforanów i azotanów |
| Laboratorium zakładu spożywczego lub sanepidu | świeżość mleka, kwasowość soków i jogurtów, czystość mikrobiologiczną | badanie kwasowości przetworów, bezpieczne mycie linii produkcyjnych roztworami $\text{NaOH}$ i kwasów ($\text{HNO}_3$, $\text{H}_3\text{PO}_4$) |
| Laboratorium uczelniane lub centrum nauki | syntezy nowych materiałów, skład leków, próbki gleby i powietrza | precyzyjne miareczkowanie (dokładna wersja reakcji zobojętniania), analiza widmowa i karty charakterystyki |

```callout
kind: wskazowka
title: Jak zdobyć dane z prawdziwego laboratorium nawet bez wyjścia?
text: 'Każde przedsiębiorstwo wodociągowe w Polsce ma obowiązek publikować na swojej stronie internetowej **aktualne wyniki badań jakości wody z kranu** dla poszczególnych miejscowości! Znajdziesz w nich m.in. dokładną wartość $\text{pH}$, twardość wody oraz stężenie chlorków i azotanów – to świetny punkt wyjścia przed rozmową online z chemikiem.'
```

## Typowy dzień pracy chemika analityka

Zastanawiasz się, jak wygląda praca w laboratorium godzina po godzinie? Prześledź pięć stałych etapów, bez których żaden wynik nie może opuścić pracowni.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Kalibracja i pierwszy pomiar'
caption: 'Wskazówka na skali pokazuje pH tak, jak wyświetlacz pH-metru; papierek uniwersalny – tylko barwę (odcienie przybliżone). Suwak zmienia pH co $0{,}1$. Liczby jonów w lupie są umowne.'
height: 460
params: { widok: skala, wskaznik: papierek }
controls:
  - { id: ph, label: pH próbki, type: slider, min: 0, max: 14, step: 0.1, value: 7 }
steps:
  - title: 'Wzorzec pH 7,00'
    text: 'Kalibrację zaczyna się od roztworu wzorcowego o pH dokładnie $7{,}00$. Wskazówka stoi na środku skali, a papierek jest żółtozielony.'
    state: { ph: 7 }
    focus: skala
  - title: 'Wzorzec pH 4,00'
    text: 'Drugi wzorzec jest kwasowy. W lupie przeważają jony $\text{H}^+$, papierek jest pomarańczowy.'
    state: { ph: 4 }
  - title: 'Wzorzec pH 10,00'
    text: 'Trzeci wzorzec jest zasadowy, papierek – niebieski. Po trzech znanych punktach pH-metr poprawnie zamienia sygnał z elektrody na liczbę.'
    state: { ph: 10 }
  - title: Woda z kranu
    text: 'Typowa woda z kranu ma pH ok. $7{,}5$ – lekko zasadowa, w normie wody pitnej ($6{,}5$–$9{,}5$). Barwa papierka jest prawie taka jak przy $7$; różnicę pokaże dopiero pH-metr.'
    state: { ph: 7.5 }
    focus: produkty
  - title: Za kwaśna woda ze studni
    text: 'Woda o pH $5{,}8$ ma odczyn kwasowy i przyspieszałaby korozję rur. Technolodzy podnoszą jej pH, np. wodorotlenkiem wapnia albo złożem z węglanem wapnia.'
    state: { ph: 5.8 }
    focus: jon-h
  - title: Twoja kolej
    text: 'Ustaw suwakiem granice normy wody pitnej: $6{,}5$ i $9{,}5$. Potem klikaj kropki produktów – które z nich mają pH w tym przedziale?'
    state: { ph: 6.5 }
parts:
  - id: skala
    name: Skala pH
    text: 'Liczby od 0 do 14. Limonkowa wskazówka pokazuje pH próbki – jak odczyt pH-metru. Pasek ma barwy papierka uniwersalnego.'
  - id: produkty
    name: Produkty
    text: 'Kropki to typowe wartości pH codziennych roztworów, m.in. wody destylowanej ($7$) i wody z kranu (ok. $7{,}5$). Kliknij kropkę, żeby ją zbadać.'
  - id: wskaznik
    name: Papierek uniwersalny
    text: 'Daje szybki, przybliżony wynik – barwę porównuje się ze skalą. W laboratorium zastępuje go pH-metr, dokładny do $0{,}01$.'
  - id: zlewka
    name: Próbka w zlewce
    text: 'Z papierkiem uniwersalnym roztwór w zlewce zostaje bezbarwny – barwi się tylko papierek.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w próbce. Liczby jonów są umowne: naprawdę każdy stopień pH to dziesięciokrotna zmiana liczby jonów $\text{H}^+$.'
  - id: jon-h
    name: Kationy wodoru
    text: 'Ich przewaga oznacza odczyn kwasowy (pH poniżej 7).'
  - id: jon-oh
    name: Aniony wodorotlenkowe
    text: 'Ich przewaga oznacza odczyn zasadowy (pH powyżej 7).'
  - id: piktogram
    name: Substancja żrąca
    text: 'Pojawia się przy bardzo niskim albo bardzo wysokim pH. Z takimi roztworami pracuje się w okularach i rękawicach, pod wyciągiem.'
```

```steps
title: Dzień w laboratorium kontroli jakości
steps:
  - icon: 🥽
    title: 1. BHP i uruchomienie aparatury
    text: 'Dzień zaczyna się od ubrania fartucha, okularów ochronnych i rękawiczek oraz sprawdzenia, czy działa wyciąg laboratoryjny (**dygestorium**). Następnie chemik kalibruje **pH-metr** – zanurza elektrodę w roztworach wzorcowych o dokładnie znanym $\text{pH}$ (np. $4{,}00$, $7{,}00$ i $10{,}00$), aby urządzenie nie przekłamywało pomiarów.'
  - icon: 🏷️
    title: 2. Pobranie i opisanie próbek
    text: 'Do laboratorium trafiają butelki z próbkami (np. woda surowa ze studni, woda po filtracji i woda z sieci miejskiej). Każda butelka musi mieć **niezmywalną etykietę** z kodem, datą, godziną i miejscem pobrania. Próbka bez opisu natychmiast trafia do odrzucenia – w nauce i przemyśle nie wolno zgadywać!'
  - icon: 📊
    title: '3. Pomiary pH, twardości i stężeń'
    text: 'Zamiast zwykłego papierka wskaźnikowego analityk używa elektronicznego **pH-metru** (dokładność do $0{,}01$ jednostki $\text{pH}$!) oraz przeprowadza **miareczkowanie** – precyzyjne wkraplanie roztworu z biurety ze wskaźnikiem barwnym, bardzo podobne do naszego doświadczenia zobojętniania. W ten sposób wyznacza np. twardość wody lub stężenie kwasu w soku.'
  - icon: ⚖️
    title: 4. Analiza wyników i korekta procesu
    text: 'Otrzymane liczby porównuje się z rygorystycznymi normami. Jeśli woda ze studni jest zbyt kwaśna (np. $\text{pH} = 5{,}8$), mogłaby przyspieszać korozję rur – wtedy technolodzy korygują odczyn, np. za pomocą wodorotlenku wapnia ($\text{Ca}(\text{OH})_2$) lub złóż z węglanem wapnia ($\text{CaCO}_3$).'
  - icon: 📝
    title: 5. Raport i podpis odpowiedzialności
    text: 'Każdy pomiar trafia do elektronicznego dziennika badań. Po zatwierdzeniu raportu woda lub partia żywności otrzymuje zielone światło. Na koniec pracownik myje szkło wodą destylowaną, zabezpiecza odczynniki i porządkuje stanowisko.'
done: Kulisy pracy chemika odkryte!
```

```callout
kind: uwaga
title: Żelazne zasady BHP gościa w laboratorium stacjonarnym
text: 'Jeśli odwiedzacie laboratorium osobiście, obowiązują Was te same reguły bezpieczeństwa co pracowników: **pełne, zakryte buty** (bez sandałów), **związane długie włosy**, brak luźnej biżuterii, **całkowity zakaz jedzenia, picia i żucia gumy** na terenie pracowni oraz zakaz dotykania szkła, aparatury i odczynników bez wyraźnego polecenia gospodarza. Zdjęcia wolno robić wyłącznie za zgodą kierownika laboratorium.'
```

```callout
kind: ciekawostka
title: 'Dlaczego woda z kranu ma pH lekko zasadowe (często 7,2–7,8)?'
text: 'Całkiem czysta woda destylowana ma $\text{pH} = 7{,}0$, ale woda w miejskich rurociągach celowo utrzymywana jest w lekko zasadowym przedziale (zwykle $7{,}2$–$7{,}8$). Rozpuszczone w niej jony wapnia i wodorowęglanowe chronią stalowe i miedziane rury przed korozją, a przy okazji dostarczają organizmowi cennych składników mineralnych!'
```

## Pięć mądrych pytań do wywiadu z chemikiem

Dobre pytanie otwiera rozmowę i pozwala dowiedzieć się rzeczy, których nie ma w żadnym podręczniku. Przed wizytą podzielcie się w grupie rolami (**prowadzący wywiad**, **notujący**, **dokumentalista** i **koordynator czasu**) oraz wybierzcie lub zmodyfikujcie poniższą piątkę:

1. **Co dzieje się wtedy, gdy wynik pomiaru przekroczy dopuszczalną normę?** *(Pozwala zobaczyć, jak realna jest odpowiedzialność chemika i jak szybko uruchamia się procedury naprawcze).*
2. **W których etapach pracy wykorzystuje się tu kwasy lub wodorotlenki i jak chroni się personel przed ich żrącym działaniem?** *(Łączy lekcje z rozdziału 4 z prawdziwym przemysłem i kartami charakterystyki).*
3. **Czy w laboratorium wciąż używa się klasycznych wskaźników barwnych i miareczkowania, czy wszystko przejęły już komputery i czujniki?** *(Rozwiewa mit, że tradycyjne metody laboratoryjne zniknęły).*
4. **Czy pamięta Pan/Pani najbardziej zaskakujący wynik badania lub zagadkę analityczną z własnej kariery?** *(Najlepsze pytanie na ciekawą historię z życia!)*
5. **Jakie umiejętności poza samą chemią (np. matematyka, cierpliwość, praca z komputerem) są dziś najważniejsze w tym zawodzie?** *(Pomaga świadomie myśleć o wyborze dalszej szkoły i ścieżki zawodowej).*

## Szablon krótkiej relacji po wizycie

Po spotkaniu przygotuj krótką notatkę (1 stronę w dzienniku laboratoryjnym albo 4–5 przejrzystych slajdów z grupą). Wystarczy odpowiedzieć na sześć punktów:

1. **Metryczka wizyty:** nazwa i typ laboratorium, miejscowość, forma wizyty (stacjonarna / zdalna), data.
2. **Główna misja placówki:** jakie próbki bada się tu każdego dnia i komu służą te wyniki?
3. **Sprzęt i metody, które zrobiły największe wrażenie:** np. pH-metr, biureta, waga analityczna, dygestorium, spektrofotometr.
4. **Chemia z klasy VIII w akcji:** co najmniej dwa konkretne przykłady pomiaru $\text{pH}$ albo użycia kwasów, wodorotlenków lub soli, o których była mowa.
5. **Najciekawsza odpowiedź z wywiadu:** krótki cytat lub streszczenie odpowiedzi na jedno z zadanych pytań.
6. **Moja refleksja:** co najbardziej zmieniło moje wyobrażenie o pracy chemika?

## Trening młodej osoby analitycznej

```order
task: Ułóż kroki postępowania w laboratorium analitycznym w logicznej kolejności – od momentu pojawienia się próbki do decyzji.
items:
  - Założenie środków ochrony osobistej (fartuch, okulary, rękawiczki) i kalibracja pH-metru.
  - Pobranie próbki wody do czystego naczynia i naklejenie etykiety z datą, godziną oraz miejscem pobrania.
  - Wykonanie pomiaru pH oraz oznaczenie twardości wody zgodnie z procedurą.
  - Porównanie uzyskanych wartości z obowiązującymi normami jakości wody pitnej.
  - Zapisanie wyników w raporcie laboratoryjnym i przekazanie informacji o zgodności lub konieczności korekty procesu.
```

```match
title: Połącz miejsce pracy chemika z typowym zadaniem laboratoryjnym
pairs:
  - { left: 'Stacja uzdatniania wody', right: 'kontrola pH (6,5–9,5) i twardości wody płynącej do domowych kranów' }
  - { left: 'Oczyszczalnia ścieków', right: 'neutralizacja kwaśnych i zasadowych ścieków przed zrzutem do rzeki' }
  - { left: 'Zakład przetwórstwa spożywczego', right: 'badanie kwasowości jogurtów i soków oraz kontrola czystości linii produkcyjnych' }
  - { left: 'Laboratorium glebowe (rolnicze)', right: 'określanie pH gleby i dobieranie dawki węglanu wapnia do odkwaszania pól' }
```

```reveal
title: Symulacja – pierwszy dyżur w stacji uzdatniania wody
prompt: 'Na Twoje biurko trafiły wyniki pomiaru $\text{pH}$ trzech próbek wody (norma dla wody przeznaczonej do spożycia przez ludzi w Polsce to $\text{pH}$ od $6{,}5$ do $9{,}5$): **Próbka A (studnia głęboka):** $\text{pH} = 5{,}9$; **Próbka B (woda po uzdatnieniu):** $\text{pH} = 7{,}4$; **Próbka C (ściek z myjni przemysłowej przed podczyszczeniem):** $\text{pH} = 11{,}8$. a) Która próbka spełnia normę wody pitnej? b) Jaki odczyn ma Próbka A i co można zrobić, aby podnieść jej $\text{pH}$? c) Co oznacza wynik Próbki C i jaką reakcję trzeba przeprowadzić, zanim woda trafi dalej?'
hint: 'Pamiętaj o skali pH: poniżej 7 mamy odczyn kwasowy, a powyżej 7 zasadowy.'
answer: 'a) Normę wody pitnej ($6{,}5$–$9{,}5$) spełnia wyłącznie **Próbka B** ($\text{pH} = 7{,}4$, lekko zasadowa, niemal obojętna). b) **Próbka A** ma odczyn **kwasowy** ($\text{pH} = 5{,}9 < 6{,}5$). Aby podnieść jej $\text{pH}$ i uchronić rury przed korozją, można przepuścić ją przez złoże z węglanem wapnia ($\text{CaCO}_3$) lub dodać kontrolowaną ilość wodorotlenku wapnia ($\text{Ca}(\text{OH})_2$). c) **Próbka C** ma odczyn **silnie zasadowy** ($\text{pH} = 11{,}8$). Przed odprowadzeniem należy przeprowadzić kontrolowaną **reakcję zobojętniania** rozcieńczonym kwasem (np. $\text{HCl}$ lub $\text{H}_2\text{SO}_4$), aż $\text{pH}$ spadnie do bezpiecznego przedziału.'
```

## Sprawdź się

```quiz
title: Sprawdź się – praca w laboratorium chemicznym
questions:
  - question: Dlaczego chemik analityk kalibruje pH-metr przed rozpoczęciem serii pomiarów?
    options:
      - text: Aby sprawdzić poprawność wskazań elektrody na roztworach o dokładnie znanym pH i uniknąć błędów pomiarowych.
        correct: true
      - text: Aby pH-metr zmienił kolor roztworu na malinowy.
        feedback: pH-metr mierzy napięcie na elektrodzie i wyświetla wynik liczbowy – nie barwi roztworu jak wskaźnik.
      - text: Aby podgrzać badaną próbkę do temperatury wrzenia.
        feedback: 'Kalibracja służy ustawieniu dokładności skali przyrządu, a nie ogrzewaniu próbek.'
  - question: Jaką główną przewagę ma elektroniczny pH-metr nad uniwersalnym papierkiem wskaźnikowym?
    options:
      - text: 'Pozwala odczytać wartość pH z bardzo dużą dokładnością (np. do 0,01) i sprawdza się także w barwnych roztworach.'
        correct: true
      - text: 'Nie wymaga prądu ani żadnej konserwacji, a kosztuje kilka złotych.'
        feedback: 'To właśnie papierki wskaźnikowe są tanie i nie wymagają zasilania – pH-metr jest droższy, ale znacznie dokładniejszy.'
      - text: Automatycznie zobojętnia każdy badany kwas w zlewce.
        feedback: pH-metr jest wyłącznie przyrządem pomiarowym – nie zmienia składu próbki.
  - question: Które zachowanie podczas stacjonarnej wizyty w laboratorium chemicznym jest NIEDOPUSZCZALNE?
    options:
      - text: Picie wody z własnego bidonu przy stole z aparaturą pomiarową.
        correct: true
      - text: Założenie zakrytych butów i związanie długich włosów.
        feedback: To wzorowe przestrzeganie zasad BHP w każdej pracowni chemicznej!
      - text: Zapisywanie notatek z wywiadu w zeszycie w wyznaczonym bezpiecznym miejscu.
        feedback: Dokumentowanie wizyty w bezpiecznej strefie jest jak najbardziej zalecane.
      - text: Zapytanie kierownika pracowni o zgodę przed zrobieniem zdjęcia aparatury.
        feedback: Pytanie o zgodę przed fotografowaniem świadczy o wysokiej kulturze i znajomości zasad zakładu.
  - question: Dlaczego brak etykiety z opisem na butelce z próbką wody dyskwalifikuje ją w laboratorium kontroli jakości?
    options:
      - text: 'Ponieważ nie ma pewności, skąd i kiedy pochodzi próbka, więc wynik badania mógłby prowadzić do błędnych decyzji.'
        correct: true
      - text: Ponieważ bez papierowej etykiety szkło laboratoryjne łatwo pęka.
        feedback: Etykieta nie wzmacnia szkła – jest kluczowa dla wiarygodności i identyfikacji próbki.
      - text: 'Ponieważ pH-metr nie włączy się bez zeskanowania kodu kreskowego.'
        feedback: 'Urządzenie wykona pomiar, ale wynik bez pewnego źródła próbki jest naukowo bezwartościowy.'
  - question: 'Dlaczego w zakładzie mleczarskim lub browarze do cyklicznego mycia rurociągów używa się naprzemiennie roztworów $\text{NaOH}$ oraz rozcieńczonych kwasów (np. $\text{HNO}_3$ lub $\text{H}_3\text{PO}_4$)?'
    options:
      - text: 'Zasada sodowa skutecznie rozpuszcza osady tłuszczowe i białkowe, a kwas usuwa mineralny kamień mleczny lub wodny.'
        correct: true
      - text: 'Aby po zmieszaniu obu cieczy w rurach wytworzyć twardy gips.'
        feedback: 'Po każdym myciu instalację dokładnie płucze się czystą wodą – oba środki usuwają inny typ zabrudzeń (organiczne vs mineralne).'
      - text: 'Ponieważ woda sama w sobie ma pH większe niż 14.'
        feedback: 'Skala pH dla typowych roztworów wodnych kończy się na 14, a czysta woda ma pH równe 7.'
```

## Podsumowanie

- Wizytę w laboratorium można zrealizować **stacjonarnie** albo **zdalnie** – np. w stacji uzdatniania wody, oczyszczalni ścieków, zakładzie spożywczym lub na uczelni.
- Praca **chemika analityka** polega na precyzyjnych pomiarach (m.in. z użyciem kalibrowanego **pH-metru** i miareczkowania), skrupulatnym opisywaniu próbek, porównywaniu wyników z normami i rygorystycznym przestrzeganiu zasad **BHP**.
- Wiedza o skali $\text{pH}$, kwasach, wodorotlenkach i zobojętnianiu bezpośrednio służy do zapewniania czystej wody pitnej, bezpiecznej żywności i ochrony rzek przed zanieczyszczeniem.
- Dobre przygotowanie do wizyty – podział ról w grupie, pięć przemyślanych pytań do wywiadu i przejrzysta relacja po spotkaniu – zamienia zwykłą wycieczkę w prawdziwe doświadczenie badawcze.
