import { PriceTest, ProofScope } from "./conclusionLabs";
import { Hull } from "./geometryLabs";
import { Aside, Check, Lab, type Chapter } from "../lesson";

const repository = "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676";

export const conclusion: Chapter = {
  id: "wnioski",
  title: "Co daje ta geometria?",
  steps: [
    {
      id: "koszt-kopii",
      title: "Kiedy kopia nic nie kosztuje?",
      body: <>
        <p>Wróćmy do wskaźników. Trzy stacje stoją na rogach trójkąta o bokach 6, 8 i 10. Zamiast pojedynczej kontrolki każda wyświetla teraz jeden z czterech kolorów. Wszystkie muszą pokazywać ten sam kolor.</p>
        <Aside title="Jak przeliczyć kolory na bity?">
          <p>Przypisz kolorom kody 00, 01, 10 i 11. Każda z dwóch pozycji to jeden wspólny bit. Połowa obwodu wynosi 12.</p>
        </Aside>
        <Check question="Ile kosztuje ta zgodność na płaszczyźnie?" options={["12", "24", "48"]} correct={1}
          explanation="Wybór z czterech kolorów wymaga dwóch bitów. Każdy kosztuje (6 + 8 + 10) / 2 = 12. Razem 24." />
        <p>Dodaj wewnątrz trójkąta czwartą stację, która zawsze pokazuje ten sam kolor co pozostałe.</p>
        <Check question="Co stanie się z ceną?" options={["Zostanie taka sama.", "Wzrośnie o jedną trzecią.", "Podwoi się."]} correct={0}
          explanation="Nowa stacja nie wprowadza nowego wyboru i nie zmienia obrysu figury. Żaden cień nie wydłuży się ani o milimetr." />
        <Lab title="Czwarta stacja i cztery kolory"><Hull double /></Lab>
        <p>Teraz przesuń tę samą stację na zewnątrz trójkąta. Nadal mamy tylko cztery kolory, ale w niektórych kierunkach cień się wydłuży. <strong>Ta sama ilość informacji, inna cena jej współdzielenia.</strong></p>
      </>,
    },
    {
      id: "granica",
      title: "Jak wykluczyć wszystkie skróty naraz?",
      body: <>
        <p>Wyobraź sobie, że ktoś pokazuje zamknięte urządzenie. Twierdzi, że z połączeń o łącznej cenie 20 potrafi wytworzyć układ stacji z poprzedniego kroku za 24. W środku wolno wykonywać wyłącznie lokalne przekształcenia liniowe.</p>
        <p>Nie musisz rozbierać urządzenia. Każdy dozwolony krok zachowuje cenę albo ją obniża. Po tysiącu kroków wynik nadal kosztuje najwyżej 20. <strong>Żaden układ takich operacji nie wystarczy.</strong></p>
        <Lab title="Gdzie kończy się moc tego testu?"><PriceTest /></Lab>
        <Check question="A gdyby połączenia na wejściu kosztowały 30, czy mielibyśmy pewność, że urządzenie działa?"
          options={["Tak, zostaje zapas 6.", "Nie, ta jedna wycena już go nie wyklucza."]} correct={1}
          explanation="Jedna nierówność wystarczy do wykazania niemożliwości. Spełnienie jej nie dostarcza jeszcze przepisu, jak osiągnąć cel." />
        <h2>Dlaczego to sięga tak daleko?</h2>
        <p>W mnożeniu macierzy trzeba wytworzyć dokładnie określone zależności między indeksami. Gdy umiemy je wycenić, możemy porównywać wynik z zasobami dowolnej metody, nawet takiej, której jeszcze nikt nie wymyślił.</p>
        <p>W teorii liczb można pójść w drugą stronę. Zakładamy, że istnieje zbyt duże odchylenie w rozmieszczeniu liczb pierwszych. Budujemy z niego tensor. Jeden sposób mierzenia wymaga wtedy, by był większy, niż pozwala drugi. Sprzeczność wyklucza samo odchylenie.</p>
        <p>W obu przypadkach kluczowy jest wybór tego, co mierzymy. Na początku wystarczyły dwa świecące punkty, żeby dostrzec różnicę między wartością sygnału a koniecznością uzgodnienia go w kilku miejscach.</p>
      </>,
    },
    {
      id: "co-sprawdzil-komputer",
      title: "Co wiemy na pewno, a co czeka na recenzję?",
      body: <>
        <p>Zadanie brzmi: „Pokaż, że suma dwóch liczb nieparzystych jest parzysta”. Ktoś oddaje dowód: „Dla każdej nieparzystej liczby n suma n + n jest parzysta”. Każdy krok rachunku jest bezbłędny. Widzisz lukę?</p>
        <Check question="Którego przykładu nie obejmuje ten dowód?" options={["3 + 3", "3 + 5", "101 + 101"]} correct={1}
          explanation="Dowód dotyczy tylko podwojenia tej samej liczby, a zadanie mówi o dwóch dowolnych liczbach nieparzystych. Komputer może bezbłędnie zatwierdzić dowód, który udowadnia zbyt wąską tezę." />
        <Lab title="Sprawdź, które pary obejmuje wzór"><ProofScope /></Lab>
        <p>W języku <strong>Lean</strong> matematyk lub model zapisuje dokładne zdanie i jego dowód. Małe jądro programu sprawdza, czy wniosek wynika z przyjętych założeń krok po kroku bez żadnej luki logicznej. Człowiek musi jeszcze sprawdzić, czy zapisane zdanie dokładnie odpowiada pytaniu, które nas interesuje.</p>
        <h2>Stan prac i weryfikacji</h2>
        <p><strong>Preprinty.</strong> Wszystkie opisane w tym module prace OpenAI z listopada i grudnia 2026 to preprinty — materiały udostępnione przed pełną recenzją środowiska — przygotowane przez wewnętrzny model AI. Równolegle społeczność matematyczna bada argumenty i sprawdza szczegóły.</p>
        <p><strong>Co ma formalne dowody w Lean.</strong> OpenAI raportuje formalizację istnienia płaskich wycen w każdym skończonym wymiarze oraz równości ω = 9/4. Rozszerzenie na nieskończenie wymiarową przestrzeń Hilberta i część szczegółowych oszacowań pozostaje w tekście artykułów. W teorii liczb Andrew Sutherland (MIT) niezależnie uruchomił weryfikację formalnych dowodów dotyczących abc, ERH oraz hipotezy Schanuela (przy pełnym ponownym sprawdzeniu wszystkich zależności Schanuela napotkano limit pamięci).</p>
        <p>Gdy czytasz nagłówek „komputer potwierdził dowód”, zadaj dwa pytania: jak dokładnie brzmi sprawdzone zdanie i których twierdzeń z artykułu dotyczy raport? Ta sama zasada chroni przed pochopnymi wnioskami tak samo skutecznie, jak nierówność cen chroni przed fałszywym algorytmem.</p>
      </>,
      sources: [
        { label: "OpenAI · pochodzenie materiałów", url: `${repository}/README.md` },
        { label: "OpenAI · zakres Lean dla geometrii i macierzy", url: `${repository}/lean/docs/379.md` },
        { label: "OpenAI · zakres Lean dla teorii przestępności", url: `${repository}/lean/docs/382.md` },
        { label: "MIT · raport o abc", url: "https://math.mit.edu/~drew/abc/" },
        { label: "MIT · raport o ERH", url: "https://math.mit.edu/~drew/erh/" },
        { label: "MIT · raport o hipotezie Schanuela", url: "https://math.mit.edu/~drew/schanuel/" },
      ],
    },
  ],
};
