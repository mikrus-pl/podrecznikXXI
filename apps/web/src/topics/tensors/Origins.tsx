import { useState, type CSSProperties } from "react";
import "./origins.css";

export const question = "Jaki kształt ma mnożenie?";
export const openingLine =
  "Dwaj astronomowie mierzą przesunięcie komety na tle gwiazd. Pierwszy zapisuje „cztery działki w prawo, trzy w górę”. Drugi zapisuje „pięć działek w prawo, ani jednej w górę”. Patrzą na te same zdjęcia wykonane w odstępie godziny. Używają tej samej skali. Obaj mają rację.";

const coordinate = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
const direction = Math.atan2(3, 4);
const ticks = Array.from({ length: 15 }, (_, i) => (i - 7) * 32);

function RotatingAxes() {
  const [turn, setTurn] = useState(0);
  const angle = (direction * turn) / 100;
  const degrees = (180 * angle) / Math.PI;
  const x = 5 * Math.cos(direction - angle);
  const y = 5 * Math.sin(direction - angle);
  const horizontal = coordinate.format(x);
  const vertical = coordinate.format(y);
  const rotation = coordinate.format(degrees) + "°";
  return (
    <figure className="sky-frame">
      <svg
        viewBox="0 0 328 212"
        role="img"
        aria-label={`Przesunięcie komety w obróconym układzie. Składowe ${horizontal} i ${vertical}, długość 5.`}
      >
        <g transform="translate(88,162)">
          <g transform={`rotate(${-degrees})`}>
            {ticks.map((tick) => (
              <path
                key={tick}
                d={`M${tick} -240v480 M-240 ${tick}h480`}
                stroke={tick === 0 ? "#9fb5c5" : "#273a4c"}
                strokeWidth={tick === 0 ? 1.2 : 0.72}
              />
            ))}
            <path
              d={`M0 0 H${32 * x} V${-32 * y}`}
              stroke="#ffc37d"
              strokeDasharray="4 4"
              fill="none"
              strokeWidth="2"
            />
            <circle cx={32 * x} cy="0" r="3" fill="#ffc37d" />
          </g>
          <g transform={`rotate(${(-direction * 180) / Math.PI})`}>
            <path
              d="M0 0H158M148 -5L158 0L148 5"
              stroke="#78ebdc"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <text x="80" y="-10" textAnchor="middle" fill="#78ebdc" fontSize="14">
              5
            </text>
          </g>
          <circle r="3.5" fill="#78ebdc" />
          <circle cx="128" cy="-96" r="15" fill="#78ebdc" fillOpacity=".08" />
          <circle cx="128" cy="-96" r="4" fill="#eefffe" />
          <text x="-8" y="23" textAnchor="end">
            Początek
          </text>
          <text x="140" y="-110">
            Po godzinie
          </text>
        </g>
      </svg>
      <figcaption>
        <output aria-live="polite">
          W prawo <b>{horizontal}</b> · W górę <b>{vertical}</b>
        </output>
        <label>
          Obrót osi o {rotation}
          <input
            type="range"
            min="0"
            max="100"
            value={turn}
            aria-valuetext={rotation}
            onChange={(event) => setTurn(event.currentTarget.valueAsNumber)}
          />
        </label>
        <div className="sky-choices">
          <button type="button" aria-pressed={turn === 0} onClick={() => setTurn(0)}>
            Pierwszy pomiar
          </button>
          <button type="button" aria-pressed={turn === 100} onClick={() => setTurn(100)}>
            Drugi pomiar
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

export function PointOfView() {
  return (
    <>
      <p>
        Nałóżmy na siebie zdjęcia z początku i końca obserwacji tak, żeby gwiazdy w tle się pokrywały. Połączmy
        strzałką oba położenia komety. Jak z jednej strzałki odczytać dwie tak różne pary liczb?
      </p>
      <p>
        Obróć osie na rysunku. Zobacz, co się dzieje z obiema liczbami, gdy jedna z osi ustawia się wzdłuż strzałki.
      </p>
      <RotatingAxes />
      <p>
        Załóżmy, że z obserwacji zostały nam tylko dwie pary liczb. Czy można po nich poznać, że astronomowie{" "}
        <em>mogli</em> widzieć to samo przesunięcie? Obliczmy długość każdej strzałki z twierdzenia Pitagorasa. W
        pierwszym zapisie 4² + 3² = 25. W drugim 5² + 0² = 25. Oba dają długość 5. Gdyby długości wyszły różne,
        żaden obrót osi nie pogodziłby pomiarów.
      </p>
      <p>
        Nie musimy sprawdzać po kolei wszystkich możliwych kątów obrotu. Wystarczy zmierzyć coś, czego obrót nie
        może zmienić. Matematycy nazywają taką własność <strong>niezmiennikiem</strong>.
      </p>
      <h2>Czy można tak samo zajrzeć do wnętrza obliczenia?</h2>
      <p>
        Dwa programy mogą liczyć to samo, a po drodze uzyskiwać zupełnie różne wyniki. Jeden mnoży liczby z tabeli,
        drugi najpierw je dodaje, odejmuje i mnoży dopiero utworzone sumy. Co w takim razie jest odpowiednikiem
        strzałki, a co tylko sposobem jej opisania?
      </p>
      <p>
        Jak zmierzyć trudność zadania, zanim wybierzemy metodę obliczeń? Gdybyśmy to potrafili, moglibyśmy ustalić,{" "}
        <strong>poniżej jakiej liczby działań nie zejdzie żaden algorytm</strong>. Nawet taki, którego jeszcze nikt
        nie wymyślił.
      </p>
      <p>
        Jedna ze współczesnych propozycji prowadzi nas z powrotem do geometrii. W dowodzie o mnożeniu matematycy
        mierzą obwód trójkąta. Żeby zobaczyć, skąd biorą się jego trzy boki, zostańmy jeszcze przez chwilę przy
        obserwacjach nieba.
      </p>
    </>
  );
}

export function Sky() {
  return (
    <>
      <h2>Niebo przez filtr, którego nie było na pokładzie</h2>
      <p>
        15 stycznia 2025 roku kosmiczny teleskop Gaia zakończył obserwacje. Jak wyglądałoby niebo, gdybyśmy mogli
        dziś założyć na ten teleskop zupełnie nowy filtr? Dla milionów gwiazd możemy to obliczyć z danych, które
        Gaia już przesłała na Ziemię.
      </p>
      <p>
        W jednym z katalogów misji są widma około 220 milionów źródeł światła. Widmo mówi, ile światła dociera do
        nas w poszczególnych zakresach długości fali. Jeśli wiemy, jaką część tego światła przepuściłby filtr,
        możemy oszacować jasność gwiazdy widzianej przez ten filtr. Trzeba tylko pozostać w zakresie długości fal,
        które Gaia zmierzyła, i uwzględnić dokładność pomiaru.
      </p>
      <p>
        Po co astronomom taki rachunek? Dwa teleskopy mogą patrzeć na tę samą gwiazdę przez różne filtry. Jeśli
        jeden z nich przepuszcza głównie błękit, a drugi czerwień, otrzymają różne wyniki nawet wtedy, gdy sama
        gwiazda świeci zupełnie stabilnie. Z widma da się przewidzieć, jak dużą różnicę powinny wywołać same filtry.
      </p>
      <p>
        Na chwilę zostawmy tylko dwa pasma. Od gwiazdy dociera 100 jednostek czerwonego światła i 40 niebieskiego.
        Filtr przepuszcza jedną czwartą czerwieni i połowę błękitu. Po drugiej stronie zostaje 25 jednostek z
        pierwszego pasma i 20 z drugiego. W sumie 45.
      </p>
      <p>
        Przy jednej gwieździe wystarczą dwie linijki rachunku. W katalogu mamy cały wiersz liczb dla każdej gwiazdy,
        po jednej liczbie na pasmo. Obok ustawmy drugą tabelę. Każda jej kolumna opisuje jeden filtr, pasmo po
        paśmie. Wynik dla wybranej gwiazdy i filtra otrzymamy, mnożąc liczby z wiersza przez odpowiadające im liczby
        z kolumny i dodając iloczyny.
      </p>
      <p>
        To właśnie <strong>mnożenie macierzy</strong>. Macierz jest prostokątną tabelą liczb. W naszym przypadku
        każdy wiersz gotowej tabeli odpowiada jednej gwieździe, a każda kolumna jednemu filtrowi.
      </p>
    </>
  );
}

export function Problem() {
  return (
    <>
      <h2>Czy miliard mnożeń to dużo, czy dokładnie tyle, ile trzeba?</h2>
      <p>
        Przyjmijmy dla przykładu tysiąc gwiazd, tysiąc pasm i tysiąc filtrów. Wyników będzie milion, bo każdą z
        tysiąca gwiazd oglądamy przez tysiąc filtrów. Jeśli każdy wynik policzymy osobno, na każdy przypadnie tysiąc
        mnożeń. Razem miliard mnożeń. Gdy wszystkie trzy liczby wzrosną dziesięciokrotnie, dojdziemy do{" "}
        <strong>biliona mnożeń</strong>.
      </p>
      <p>
        Mnożenie macierzy powraca w bardzo odległych od siebie dziedzinach. W modelu językowym można tak obliczyć,
        jak silnie każdy fragment tekstu pasuje do każdego z pozostałych według cech, których model nauczył się
        podczas treningu. Każdą parę porównuje się, sumując iloczyny odpowiednich liczb z wiersza i kolumny. Lepszy
        sposób mnożenia tabel można wykorzystać w obu dziedzinach.
      </p>
      <p>
        W rachunku dla jednej gwiazdy każda liczba ma swoje uzasadnienie. Pominięcie czerwieni pozbawiłoby nas
        części światła. Łatwo stąd wysnuć wniosek, że i w miliardzie mnożeń każde jest niezbędne. Tyle że{" "}
        <em>potrzebować wszystkich składników sumy</em> i <em>musieć obliczyć każdy z osobna</em> to dwie różne
        rzeczy.
      </p>
      <p>
        W 1969 roku Volker Strassen pokazał, jak obliczać wiele pól wyniku wspólnie. Zobaczmy, co zrobił. W dwóch
        kwadratowych tabelach o parzystej liczbie wierszy zaznaczył po cztery równe ćwiartki. Wynik też ma cztery
        ćwiartki. Każda powstaje zwykle z dodania dwóch iloczynów mniejszych tabel. Razem osiem mnożeń i cztery
        dodawania. Strassen tak dobrał sumy i różnice ćwiartek, żeby część iloczynów mogła się przydać w kilku
        miejscach wyniku. Potrzebował siedmiu mnożeń mniejszych tabel oraz osiemnastu dodawań i odejmowań.
      </p>
      <p>
        Dlaczego ta zamiana ma sens? Jeśli ćwiartka zawiera sto wierszy i sto kolumn, dodanie dwóch ćwiartek wymaga
        10 tysięcy dodawań liczb. Pomnożenie ich zwykłym sposobem wymaga miliona mnożeń i niemal miliona dodawań.
        Nawet czternaście dodatkowych sum i różnic tabel kosztuje znacznie mniej niż jedno takie mnożenie.
      </p>
      <p>
        Co się stanie, jeśli każdą z siedmiu par mniejszych tabel pomnożymy tą samą metodą? Dla tabel o boku 8 można
        tak przejść od 8 do 4, od 4 do 2 i od 2 do pojedynczych liczb. Dlatego do porównań wybierzemy rozmiary
        będące potęgami dwójki. Dla dostatecznie dużych tabel jego metoda wymaga w sumie mniej działań niż zwykłe
        mnożenie macierzy. W czwartym rozdziale policzymy je wszystkie.
      </p>
      <h2>Czy można wykluczyć algorytm, którego nikt jeszcze nie wymyślił?</h2>
      <p>
        Żeby udowodnić, że można wykonać zadanie mniejszym nakładem pracy, wystarczy jeden <strong>algorytm</strong>
        , czyli przepis na obliczenie wyniku. Trzeba wykazać, że dla wszystkich dopuszczalnych danych daje właściwą
        odpowiedź, i policzyć jego działania.
      </p>
      <p>
        O wiele trudniej udowodnić, że pewnej liczby działań <em>nie da się uniknąć</em>. Taki dowód musiałby objąć
        także metody, których jeszcze nikt nie zna. Jak znaleźć coś wspólnego dla nich wszystkich?
      </p>
    </>
  );
}

export function Geometry() {
  return (
    <>
      <p>
        Zmieńmy jeden filtr. Dotąd przepuszczał ćwierć czerwieni, teraz przepuszcza połowę. W naszym przykładzie z
        100 jednostek przejdzie 50 zamiast 25. Błękit pozostaje bez zmian. Wynik wzrośnie z 45 do 70. Dla gwiazdy,
        od której w tym paśmie nie dociera światło, zmiana wyniesie zero. Reszta filtrów da dla każdej gwiazdy
        dokładnie te same wyniki co przedtem.
      </p>
      <p>
        Właśnie przewidzieliśmy, <strong>jak zareaguje każdy poprawny algorytm</strong>, choć nie zajrzeliśmy do
        żadnego programu. Znamy przecież zależności między danymi a odpowiedzią. Żeby przewidzieć zmianę,
        pilnowaliśmy trzech rzeczy. O którą gwiazdę chodzi? Który filtr zmieniliśmy? I w którym paśmie przepuszcza
        teraz więcej światła? Każdą z tych informacji odnajdziemy w dwóch tabelach.
      </p>
      <p>
        Zaznaczmy na kartce trzy punkty, po jednym dla każdej tabeli. Widmo i wynik dotyczą tej samej gwiazdy.
        Łączymy więc ich punkty odcinkiem. Wynik i opis filtra muszą wskazać ten sam filtr. To drugi bok. Trzeci
        powstaje dlatego, że czerwień w widmie trzeba zestawić z przepuszczalnością filtra w czerwieni.
      </p>
    </>
  );
}

export function Valuation() {
  return (
    <>
      <p>
        Wróćmy do przykładu z dwoma pasmami. Do wyboru jednego z nich wystarcza pojedyncza cyfra dwójkowa, czyli{" "}
        <strong>bit</strong>. Przyjmijmy, że 0 oznacza błękit, a 1 czerwień. Tę samą cyfrę musimy odczytać przy
        filtrze. Mamy jeden wybór wspólny dla dwóch miejsc.
      </p>
      <p>
        Zacznijmy od punktów na zwykłej płaszczyźnie. W jednej z prac, które tu poznamy, matematycy przypisują
        takiej zgodności wartość liczbową. Skonstruowali miarę, w której wartość jednego wspólnego bitu to odległość
        między punktami. Jeżeli ten sam bit mają dzielić trzy miejsca na płaszczyźnie, jego wartość wynosi{" "}
        <strong>połowę obwodu</strong> ich trójkąta.
      </p>
      <p>
        Po co nam obie wyceny? W zadaniu z obserwatorium mamy trzy niezależne wybory, po jednym dla każdej pary
        tabel. W przepisie Strassena można z kolei zakreślić jedno pomocnicze mnożenie i prześledzić jego rolę we
        wszystkich trzech tabelach naraz.
      </p>
      <p>
        Na początek ograniczymy się do metod zbudowanych tak jak przepis Strassena. Nazywa się je dwuliniowymi.
        Numer mnożenia wskazuje trzy instrukcje. Pierwsza mówi, które liczby z widm dodać lub odjąć. Druga każe
        przygotować podobną kombinację danych o filtrach. Mnożymy te dwie wielkości. Trzecia instrukcja mówi, do
        których pól wyniku dodać iloczyn, a od których go odjąć. Wybór numeru jest wspólny dla całej trójki.
      </p>
      <p>
        Tu wraca pytanie o strzałkę. Przesunięcie komety to wektor, jeden z najprostszych przykładów{" "}
        <strong>tensora</strong>. Zmieniając osie, zmieniliśmy liczby opisujące wektor. Podobnie możemy zmienić
        sposób zapisu znacznie bardziej złożonych zależności. W fizyce ta własność pozwoliła Einsteinowi opisywać
        grawitację niezależnie od wyboru współrzędnych.
      </p>
      <p>
        Co jest odpowiednikiem strzałki w naszym zadaniu? Reguła, która każdej parze tabel przypisuje tabelę
        wyników. Regułę tę także można zapisać jako tensor. W przypadku mnożenia macierzy tensor zapisuje, które
        pary pól z obu tabel mają wnosić wkład do każdego pola wyniku. Za kilka kroków zbudujemy taki zapis od
        podstaw.
      </p>
      <p>
        Teraz możemy zapytać, czy z pewnej liczby pomocniczych mnożeń da się odtworzyć wszystkie zależności, jakich
        wymaga zadanie. Przyjmijmy zasady korzystne dla autora algorytmu. Policzmy tylko mnożenia, w których oba
        czynniki zależą od danych. Dodawać, odejmować i mnożyć przez ustalone z góry liczby wolno teraz za darmo.
        Jeśli mimo tych ułatwień wykażemy, że potrzeba co najmniej stu mnożeń, doliczenie pozostałych działań nie
        obniży tej granicy.
      </p>
      <p>
        Dla strzałki szukaliśmy wielkości, która przy obrocie się nie zmienia. Tutaj wystarczy nieco słabszy
        warunek. Zaczynamy od ustalonej liczby pomocniczych mnożeń. Z ich wyników wolno nam za darmo składać
        odpowiedzi. Jeżeli te operacje nie mogą zwiększyć wyceny, to{" "}
        <strong>cena zadania nie może przekraczać ceny dostępnych mnożeń</strong>. Dołożenie kolejnego mnożenia
        zwiększa dostępne zasoby.
      </p>
      <h2>Czy za półtorej jednostki da się połączyć trzy punkty?</h2>
      <p>
        Rozmieśćmy punkty A, B i C w wierzchołkach trójkąta równobocznego o boku 1. Połączenie A z B ma cenę 1.
        Drugie, między B i C, też kosztuje 1. Razem mamy dwa niezależne bity za 2. W punkcie B spotykają się obie
        cyfry.
      </p>
      <p>
        W tabeli możliwych ustawień zostawmy w B tylko wiersze z parami 00 i 11. Z każdej takiej pary zachowajmy
        jedną cyfrę. Wtedy A, B i C muszą już wskazywać tę samą cyfrę. Z dwóch połączeń uzyskaliśmy jeden bit
        wspólny dla trzech punktów. W trzecim rozdziale prześledzimy to przekształcenie wiersz po wierszu.
      </p>
      <p>
        Ten sposób wymaga zasobów za 2. Tymczasem cena celu wynosi połowę obwodu, czyli 1,5. Ponieważ wybieranie
        wierszy i tworzenie ich kombinacji nie może zwiększać wyceny, każdy sposób, który zaczyna od zasobów za
        mniej niż 1,5, musi zawieść. A czy dokładnie 1,5 wystarczy? Z samej nierówności tego nie wiemy. Mierzymy tu
        koszt uzyskania zgodności w tabeli. Długość kabla potrzebnego do połączenia trzech urządzeń to osobne
        pytanie.
      </p>
      <h2>Jak wiele mnożeń wyklucza trójkąt?</h2>
      <p>
        Weźmy dwie gwiazdy, dwa pasma i dwa filtry. W naszej mierze ceny niezależnych wyborów się dodają. Każdy z
        trzech boków odpowiada jednemu wyborowi między dwiema możliwościami. Razem zadanie kosztuje tyle, ile wynosi
        cały obwód trójkąta.
      </p>
      <p>
        Gdy mamy do dyspozycji dwa mnożenia, do wskazania numeru jednego z nich wystarcza jeden bit wspólny dla
        trzech miejsc. Jego cena to połowa obwodu. Zatem dwa mnożenia nie wystarczą. Przy czterech mnożeniach mamy
        numery 00, 01, 10 i 11. Dwie cyfry możemy wybierać niezależnie, więc ich ceny się dodają. Razem dają cały
        obwód.
      </p>
      <p>
        A trzy mnożenia? W kroku o logarytmie zobaczymy, jak wycenić wybór spośród trzech możliwości. Kosztuje mniej
        niż dwa niezależne bity. W ten sposób wykluczymy również trzy mnożenia. Przy czterech porównanie cen już
        milczy. Tymczasem Strassen użył siedmiu. Czy któreś z tych siedmiu da się jeszcze wyeliminować?
      </p>
      <p>
        Wróciła ta sama luka co przy cenach 1,5 i 2. Znamy dolną granicę i znamy jeden sposób osiągnięcia celu.
        Pomiędzy nimi zostało miejsce na lepszy algorytm albo mocniejszy dowód. W tym przykładzie okaże się, że
        można udowodnić konieczność siedmiu mnożeń w rozważanym modelu.
      </p>
      <p>
        Połowę obwodu obliczymy na kartce. Osobnego, głębokiego twierdzenia wymaga wykazanie, że geometryczną wycenę
        da się stosować spójnie do wszystkich potrzebnych tensorów. Żeby poprawić uzyskane ograniczenie, trzeba
        będzie wyjść poza płaszczyznę. W czwartym rozdziale zmienimy przestrzeń, zachowując wszystkie trzy
        odległości między wierzchołkami. Wtedy zobaczymy, co jeszcze może mierzyć geometria.
      </p>
    </>
  );
}

export function Perspective() {
  return (
    <>
      <p>
        Na rysunku możemy odsunąć widma od filtrów o centymetr i wciąż otrzymać te same 45 jednostek światła. Dopóki
        kreska mówi tylko, <em>co z czym się zgadza</em>, jej długość jest obojętna. Co by było, gdybyśmy potrafili
        z długości odczytać jakąś własność samego zadania?
      </p>
      <p>
        Przywykliśmy do tego, że najpierw mamy przestrzeń, a potem mierzymy w niej odległości. W matematyce można
        zacząć od pytania, co właściwie chcemy mierzyć. O tym, jak bardzo zmienia to obraz, można się przekonać
        nawet na zwykłych liczbach całkowitych.
      </p>
      <p>
        Na osi z jedynki do 2 jest jeden krok, do 1025 aż 1024. Spójrzmy na te same liczby przez reszty z dzielenia.
        Dzielimy najpierw przez 2, później przez 4, przez 8 i tak dalej. Im dłużej dwie liczby dają te same reszty,
        tym bliższe sobie będą według nowej reguły.
      </p>
    </>
  );
}

const neighbors = [2, 9, 65, 1025].map((value) => {
  const delta = value - 1;
  // W tym zestawie każda różnica jest potęgą dwójki, łącznie z 2⁰.
  return { value, delta, matches: Math.log2(delta) };
});

export function NearOne() {
  const [byRemainder, set] = useState(false);
  const [selected, select] = useState(1025);
  const { delta, matches } = neighbors.find((n) => n.value === selected)!;
  return (
    <div className="near-one">
      <div role="group" aria-label="Jak mierzymy odległość od 1?" className="near-mode">
        <button type="button" aria-pressed={!byRemainder} onClick={() => set(false)}>
          Na osi liczbowej
        </button>
        <button type="button" aria-pressed={byRemainder} onClick={() => set(true)}>
          Według reszt
        </button>
      </div>
      <div className="near-order">
        <span>Najbliżej 1</span>
        <span>Najdalej od 1</span>
      </div>
      <div
        className="near-rank"
        data-reversed={byRemainder}
        role="group"
        aria-label="Wybierz liczbę, żeby poznać odległość od 1."
      >
        {neighbors.map(({ value, delta }, index) => (
          <button
            key={value}
            type="button"
            data-value={value}
            aria-pressed={selected === value}
            aria-label={`${value}, odległość od 1 wynosi ${byRemainder && delta > 1 ? "1/" + delta : delta}`}
            style={{ "--place": index - (neighbors.length - 1) / 2 } as CSSProperties}
            onClick={() => select(value)}
          >
            <b>{value}</b>
            <span>{byRemainder && delta > 1 ? "1/" + delta : delta}</span>
          </button>
        ))}
      </div>
      <output aria-live="polite">
        {byRemainder ? (
          <>
            {matches === 0 ? (
              "Już przy dzieleniu przez 2 liczby 1 i 2 dają różne reszty."
            ) : (
              <>
                Liczby 1 i {selected} dają tę samą resztę przy dzieleniu przez kolejne potęgi dwójki aż do {delta}{" "}
                włącznie.
              </>
            )}{" "}
            Za każdą zgodność zmniejszamy odległość o połowę, zaczynając od 1.{" "}
            {matches === 0 ? (
              "Pozostaje 1."
            ) : (
              <>
                Po {matches} zgodnościach zostaje 1/{delta}.
              </>
            )}
          </>
        ) : (
          <>
            Od {selected} odejmujemy 1. Odległość wynosi {delta}.{" "}
            {selected === 1025
              ? "Przełącz sposób mierzenia i obserwuj liczbę 1025."
              : "Wybierz inną liczbę albo zmień sposób mierzenia."}
          </>
        )}
      </output>
    </div>
  );
}

export function Echoes() {
  return (
    <>
      <h2>Co widać dopiero po zmianie perspektywy?</h2>
      <p>
        Znamy wzory, które w przybliżeniu mówią, ile liczb pierwszych jest wśród pierwszego miliona, miliarda czy
        biliona liczb naturalnych. Jak duży może być błąd takiej prognozy? Bernhard Riemann powiązał ten problem z
        funkcją, której argumenty można zaznaczyć jako punkty na płaszczyźnie. Położenie punktów, w których ta
        funkcja przyjmuje wartość zero, pozwala badać rozmiar tych odchyleń. Hipoteza Riemanna mówi, że wszystkie
        tak zwane nietrywialne zera tej funkcji leżą na jednej pionowej prostej. Pytanie o błąd w liczeniu na osi
        liczbowej prowadzi do pytania o położenie punktów na płaszczyźnie.
      </p>
      <p>
        Podobna pokusa, by spojrzeć na całość, pojawia się w fizyce. W doświadczeniu z dwiema szczelinami pojedynczy
        foton zostawia na ekranie punktowy ślad. Z wielu takich śladów wyłaniają się prążki charakterystyczne dla
        interferencji fal. Jedno trafienie nie zdradza kształtu prążków, tak jak jeden poprawny wynik mnożenia nie
        zdradza, które zmiany danych wpłynęłyby na odpowiedź. Na tym kończy się analogia. W doświadczeniu prążki
        mierzymy, a w dowodzie sami konstruujemy odległość i musimy uzasadnić, że wolno się nią posłużyć.
      </p>
    </>
  );
}
