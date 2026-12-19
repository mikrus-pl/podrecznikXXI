import { Aside, Check, Formula, Lab, Lesson, MathTex, Refresh, Term, type Chapter } from "../lesson";
import { AddressBook, BitCount, Combine, Cut, Lamps, TestSignals, LocalOps, WireScale } from "./basicsLabs";

const paper = {
  label: "OpenAI · Euclidean geometry in the asymptotic spectrum of tensors, s. 1–3",
  url: "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf",
};

export const basics: Chapter = {
  id: "bit",
  title: "Co łączy dwa miejsca?",
  steps: [
    {
      id: "jak-zmierzyc-bit",
      title: "Jak zmierzyć bit?",
      body: <>
        <p>Jak udowodnić, że żadna metoda obliczeń nie zejdzie poniżej pewnego kosztu? Zacznijmy od pytania, <strong>jakie powiązania musi odtworzyć każda metoda</strong>.</p>
        <p>Spójrz na dwa wskaźniki. Oba świecą. Czy to wystarczy, żeby stwierdzić, że są połączone?</p>
        <Lab title="Wypróbuj oba połączenia"><Lamps /></Lab>
        <p className="bits-note"><strong>Bit</strong> zapisuje jeden wybór między dwiema możliwościami. Tu 0 oznacza „wyłączony”, a 1 „włączony”.</p>
        <p>Jeśli wskaźniki muszą być zgodne, coś musi zapewnić tę zgodność. Zobaczymy, jak przypisać jej cenę, dlaczego ta cena zachowuje się jak odległość i jak pozwala znaleźć granicę szybkości mnożenia macierzy.</p>
        <p className="bits-source">Punktem wyjścia są prace OpenAI z listopada i grudnia 2026 r. To preprinty w trakcie weryfikacji. Część wyników ma już formalne dowody w języku Lean.</p>
      </>,
      sources: [paper,
        { label: "OpenAI · historia prac", url: "https://github.com/openai/math/blob/main/history.md" },
        { label: "Zakres formalizacji geometrii i macierzy", url: "https://github.com/openai/math/blob/main/lean/docs/379.md" },
        { label: "Andrew Sutherland · sprawdzenie dowodów ERH", url: "https://math.mit.edu/~drew/erh/" },
        { label: "Andrew Sutherland · sprawdzenie dowodów abc", url: "https://math.mit.edu/~drew/abc/" },
      ],
    },
    {
      id: "decyzje",
      title: "Jeden czy dwa sygnały?",
      body: <>
        <p>Dwa niezależne wskaźniki też mogą świecić jednocześnie. Jeden odczyt nie zdradza reguły. Potrzebujemy informacji o tym, <strong>co mogłoby się zdarzyć</strong>.</p>
        <p>Zapisz najpierw stan A, potem B. Zapis 01 oznacza, że świeci tylko B.</p>
        <Lab title="Kiedy można odrzucić wspólny włącznik?"><TestSignals /></Lab>
        <Check question="Którego układu nie da się uzyskać przy wspólnym bicie?"
          options={["00", "01", "11"]} correct={1}
          explanation="Przy wspólnym włączniku po obu stronach musi być ta sama cyfra. Dozwolone są tylko 00 i 11." />
        <p>Z osobnymi włącznikami lista wydłuża się do 00, 01, 10, 11. Możliwości jest więcej, ale zasady są prostsze. Wartość A niczego nie wymusza po stronie B.</p>
        <p>Pełna swoboda daje więcej możliwości, ale wspólny bit wymaga czegoś dodatkowego. Trzeba zagwarantować <strong>zgodność w dwóch miejscach</strong>. Jak ją zapisać, żeby dało się ją mierzyć?</p>
      </>,
    },
    {
      id: "adresy",
      title: "Tablica z adresami",
      body: <>
        <p>Wróćmy do wspólnego włącznika. Dla każdej pary cyfr zapiszmy, czy jest dozwolona. Wiersz wskazuje stan A, kolumna stan B. W środku wpisz 1 za „tak”, 0 za „nie”.</p>
        <Lab title="Wybierz pole, potem dołącz wskaźnik C"><AddressBook /></Lab>
        <p>Teraz mamy trzy <Term definition="Indeks mówi, którą pozycję wzdłuż danej osi wybieramy. W tabeli przydają się dwa indeksy, numer wiersza i numer kolumny.">indeksy</Term>. Dwa wybierają pole, trzeci wybiera tabelę. Adres 000 wskazuje trzy wyłączone wskaźniki, a <strong>wartość w tym polu wynosi 1</strong>, bo to dozwolone.</p>
        <p>Tak można zapisać <strong>tensor</strong>. Po wybraniu sposobu opisu w każdym miejscu dostajemy tablicę liczb T. W naszej umowie każde miejsce ma swój indeks. W innych zadaniach liczby w środku mogą być też ujemne lub ułamkowe.</p>
        <p>Czym tensor różni się od zwykłej tabelki? Sama relacja między wskaźnikami istnieje niezależnie od tego, jakie etykiety przypiszemy stanom. Tabela jest tylko jej zapisem po ustaleniu kolejności etykiet w każdym miejscu — tak jak ta sama długość daje inne liczby w metrach i w centymetrach.</p>
        <Aside title="Jak to przeczytać w artykule?">
          <p>Symbol e₀ oznacza tu listę (1, 0), która wyróżnia stan 0. Lista e₁ = (0, 1) wyróżnia stan 1. Znak ⊗ każe zestawić każdą pozycję lewej listy z każdą pozycją prawej i pomnożyć odpowiadające im liczby.</p>
          <p>W tabeli e₀ ⊗ e₀ jedynka jest tylko w lewym górnym rogu. W e₁ ⊗ e₁ tylko w prawym dolnym. Dodaj pola obu tabel — dostaniesz pierwszy wzór z pracy:</p>
          <Formula
            tex="e_0 \otimes e_0 + e_1 \otimes e_1"
            parts={[
              {
                tex: "e_0,\\; e_1",
                meaning: "Listy (1, 0) oraz (0, 1) wyróżniające odpowiednio stan 0 i stan 1 pojedynczego wskaźnika.",
              },
              {
                tex: "\\otimes",
                meaning: "Iloczyn tensorowy: zestawia każdą pozycję z lewej listy z każdą z prawej i mnoży odpowiadające im liczby, tworząc tabelę 2 × 2 z jedną jedynką.",
              },
              {
                tex: "e_0 \\otimes e_0 + e_1 \\otimes e_1",
                meaning: "Suma dwóch tabel z jedynkami wyłącznie w przeciwnych rogach na przekątnej — dokładnie tabela wspólnego bitu.",
              },
            ]}
          />
        </Aside>
      </>,
      sources: [paper],
    },
    {
      id: "lokalna-zmiana",
      title: "Co wolno zmienić na jednym końcu?",
      body: <>
        <p>Odwróć bit po stronie A, pozostawiając nagłówki tabeli na miejscach. W tablicy zamienią się miejscami dwa wiersze. Jedynki trafiają na drugą przekątną. Znając stan B, nadal odtworzysz stan A. Wystarczy odwrócić cyfrę.</p>
        <p>A jeśli po stronie A przestaniemy rozróżniać oba stany? Dodaj wiersze (1, 0) i (0, 1). Zostaje jeden wiersz (1, 1). W B nadal może być 0 lub 1, lecz po stronie A nie ma już żadnego wyboru.</p>
        <Lab title="Sprawdź, które zmiany po stronie A zachowują powiązanie"><LocalOps /></Lab>
        <Check question="Czy z kopii tego wiersza można odzyskać poprzednią tabelę przez mnożenie wierszy przez liczby?"
          options={["Tak, wystarczy zrobić dwie kopie.", "Nie, obie pozycje w każdej kopii pozostaną równe."]} correct={1}
          explanation="Z (1, 1) zrobisz (3, 3) lub (0, 0), ale nigdy (1, 0). Nie da się w ten sposób odtworzyć utraconego rozróżnienia." />
        <p>Takie operacje na wierszach są przykładem <Term definition="Nowe wiersze powstają przez mnożenie starych wierszy przez ustalone liczby i dodawanie wyników. Tak samo działa to na kolumnach i na kolejnych osiach.">przekształcenia liniowego</Term>. Kiedy każdy działa wyłącznie na swoim indeksie, wynik nazywamy <strong>restrykcją</strong> tensora. Chcemy miary, która po takich zmianach nigdy nie wzrośnie.</p>
        <p>Najprostszą taką miarą dla dwóch miejsc jest <strong>rząd macierzy</strong> — najmniejsza liczba wierszy, z których przez mnożenie przez liczby i dodawanie da się złożyć całą tabelę. Rząd nie liczy jedynek ani rozmiaru tabeli, lecz liczbę niezależnych wariantów, które jedna strona naprawdę potrafi przekazać drugiej. Dlatego tabela osobnych bitów ma więcej jedynek niż tabela wspólnego bitu, ale jej rząd wynosi tylko 1.</p>
      </>,
      sources: [paper],
    },
  ],
};

export const spectrum: Chapter = {
  id: "widmo",
  title: "Jak wycenić powiązanie?",
  steps: [
    {
      id: "suma-i-iloczyn",
      title: "Jeden system czy oba naraz?",
      body: <>
        <p>Dwa terminale wyświetlają identyczny komunikat. System A rozróżnia dwa stany, 0 i 1. System B rozróżnia trzy, 0, 1 i 2. Ile różnych komunikatów powstanie po połączeniu systemów?</p>
        <Lab title="Porównaj reguły rozdawania"><Combine /></Lab>
        <p>Jeśli wybierasz jeden system i pamiętasz który, dostajesz <strong>sumę prostą</strong>. Jeśli zapisujesz stan każdego systemu, dostajesz <strong>iloczyn tensorowy</strong>. Wtedy w każdym miejscu zapisujesz parę.</p>
        <Aside title="Jak wygląda to na tablicach?">
          <p>Przy sumie prostej umieść tabelę A w lewym górnym rogu, B w prawym dolnym. Pozostałe pola wypełnij zerami. Dzięki temu oba terminale muszą pokazywać dane z tego samego systemu.</p>
          <p>Przy iloczynie każde pole A zastąp całą tabelą B pomnożoną przez liczbę z tego pola. Każdy wiersz wyniku ma teraz dwa numery. Tak samo każda kolumna. Kiedy obie tabele mają jedynki tylko na przekątnej i zera poza nią, wynik też ma taki układ.</p>
        </Aside>
      </>,
      sources: [paper],
    },
    {
      id: "punkt-widma",
      title: "Jedna reguła dla wszystkich tablic",
      body: <>
        <p>Ustal dwa miejsca A i B. Szukamy przepisu F, który każdemu tensorowi T przypisuje nieujemną liczbę F(T). Dla tablicy samych zer chcemy 0, dla pojedynczego pola z jedynką chcemy 1.</p>
        <p>Do tego dokładamy trzy wymagania. Przy sumie prostej <strong>dodaj</strong> wartości. Przy iloczynie tensorowym <strong>pomnóż</strong> je. Przy lokalnych przekształceniach <strong>nie zwiększaj</strong> wyniku.</p>
        <p>Jak to sobie wyobrazić? Traktuj F(T) jak efektywną liczbę skorelowanych wariantów — rozmiar wspólnego alfabetu, którego nie da się sztucznie napompować lokalnymi przeróbkami. Gdy wybierasz jeden z dwóch systemów, warianty się dodają; gdy działają oba naraz, pary się mnożą.</p>
        <Check question="Wspólny bit dwóch osób ma na przekątnej dwie jedynki. Jest sumą prostą dwóch pojedynczych jedynek. Ile musi wynosić F?"
          options={["1", "2", "4"]} correct={1}
          explanation="Każdy bloczek ma wartość 1. Po złożeniu w sumę prostą trzeba je dodać. To daje 2, mimo że tablica ma cztery pola." />
        <p>Taki przepis to <strong>punkt widma</strong>. Dla dwóch miejsc działa rząd macierzy, czyli najmniejsza liczba wierszy potrzebnych do zbudowania reszty przez mnożenie przez liczby i dodawanie. Przy większej liczbie miejsc możemy pogrupować je na dwie strony i znów policzyć rząd.</p>
        <p>Dodaj punkt C. Dwa punkty mają wspólny bit, trzeci ma zawsze ten sam stan. Stany punktu po lewej stronie różowej linii wyznaczają wiersze, stany pozostałej dwójki wyznaczają kolumny.</p>
        <Lab title="Czy przewód przecina linię?"><Cut /></Lab>
        <p>Zostaw bit AB. Oddziel najpierw A, potem C. Ten sam tensor dostaje różne liczby, bo za każdym razem używasz innego przepisu.</p>
        <Aside title="Dlaczego mówimy o widmie Strassena?">
          <p>Każdy taki podział daje jeden sposób pomiaru. Zbiór wszystkich przepisów spełniających reguły, także tych o wiele subtelniejszych, to <strong>widmo asymptotyczne tensorów</strong>. Volker Strassen użył go do badania tego, co można uzyskać z wielu kopii tensora.</p>
        </Aside>
      </>,
      sources: [paper],
    },
    {
      id: "logarytm",
      title: "Jak zamienić mnożenie w dodawanie?",
      body: <>
        <p>Każdy nowy bit podwaja liczbę możliwości. Przy dwóch bitach są 4 możliwości, przy trzech już 8. Chcemy też umieć iść wstecz. Ile razy trzeba podwoić 1, żeby dojść do 8?</p>
        <Lab title="Dodaj bit i zobacz, co się podwaja"><BitCount /></Lab>
        <p><strong>Logarytm o podstawie 2</strong> pyta, do jakiej potęgi trzeba podnieść 2. Dla 8 odpowiedź to 3. Zapisujemy to jako log₂ 8 = 3.</p>
        <p>Połącz zestaw 4 możliwości z zestawem 8 możliwości. Masz 4 × 8 = 32 pary. Licząc bity, dostaniesz 2 + 3 = 5. Właśnie dlatego w pracy pojawia się <MathTex tex="\log_2 F(T)" hint={<>Logarytm o podstawie 2 zamienia mnożenie z iloczynu tensorowego w dodawanie cen niezależnych kopii. <Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach">Prawa działań na logarytmach</Lesson></>} />. Niezależne kopie mają teraz ceny, które się dodają.</p>
        <Aside title="A co z trzema możliwościami?">
          <p>Trzy leży między 2 i 4. Odpowiedni wykładnik leży więc między 1 i 2, wynosi około 1,585. Jednego wyboru spośród trzech nie zapiszesz w ułamku przełącznika. Ale pięć takich wyborów daje 3⁵ = 243 wyniki, które mieszczą się w 8 bitach, bo 2⁸ = 256. To tylko 1,6 bitu na wybór.</p>
          <p>Przy dłuższych paczkach średnia zbliża się do log₂ 3. To przykład myślenia <strong>asymptotycznego</strong>. Pytamy, co dzieje się, gdy rozmiar paczki rośnie bez ograniczeń.</p>
        </Aside>
        <Refresh><Lesson to="/lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm">Logarytmy od podstaw</Lesson> · <Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach">Prawa działań</Lesson></Refresh>
      </>,
      sources: [paper],
    },
    {
      id: "cena-bitu",
      title: "Co właściwie kosztuje bit?",
      body: <>
        <p>Weźmy dwa miejsca. Wiemy już, że dla wspólnego bitu F = 2, więc log₂ F = 1. Daje nam to jedną jednostkę. Możemy umówić się, ile ona jest warta. Na próbę wybierzmy odległość między miejscami.</p>
        <Lab title="Znajdź trzy sposoby, by uzyskać cenę 6"><WireScale /></Lab>
        <p>Trzy wspólne bity na odległość 2 kosztują tyle, co dwa na odległość 3. Mówimy o <strong>cenie matematycznej</strong>. Nie liczymy pieniędzy, energii ani czasu wysyłania sygnału.</p>
        <p>Po co taka cena? Jeśli z układu za 6 dałoby się samymi lokalnymi zmianami uzyskać układ za 8, cena by wzrosła. To wbrew naszej regule. Wystarczy jeden taki pomiar, żeby wykluczyć całą grupę pomysłów.</p>
        <Aside title="Gdzie zaczyna się naprawdę trudne pytanie?">
          <p>Przy dwóch miejscach sami wybraliśmy skalę. Przy trzech nie wolno dobierać jej osobno dla każdej pary. Dla całego zestawu musi działać <strong>jeden</strong> przepis F i jeden mnożnik. Cena niezerowego tensora to ten mnożnik razy log₂ F(T).</p>
          <p>Czy jednocześnie da się uzyskać ceny 3, 4 i 5 dla trzech różnych par? A gdy dołączymy czwarte miejsce? To właśnie sprawdzimy.</p>
        </Aside>
        <p>W tym miejscu mamy już komplet narzędzi: zapis powiązań (tensor), zakaz ich darmowego wzmacniania (restrykcję) i cenę, która dodaje się dla niezależnych kopii (skala × log₂ F). W kolejnym rozdziale zobaczymy, jak same te trzy zasady wymuszają geometrię.</p>
      </>,
      sources: [paper],
    },
  ],
};
