---
title: "Obserwacje nieba, zanieczyszczenie światłem i nauka obywatelska"
requirements: ["S1.G1.3", "S1.G1.4", "S1.3", "S1.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz fotochemiczny mechanizm adaptacji oka do ciemności i rolę czerwonej latarki podczas obserwacji,
  - zaplanujesz i udokumentujesz proste obserwacje nocnego nieba w dzienniku obserwacyjnym,
  - wyjaśnisz fizyczne przyczyny zanieczyszczenia światłem (rozpraszanie Rayleigha i Mie) oraz zaproponujesz konkretne rozwiązania techniczne ograniczające łunę świetlną,
  - wskażesz realne projekty nauki obywatelskiej w astronomii i fizyce oraz przeanalizujesz przykładowe dane obserwacyjne.
keywords: [obserwacje nieba, adaptacja do ciemności, rodopsyna, zanieczyszczenie światłem, rozpraszanie Rayleigha, skala Bortle'a, nauka obywatelska, metoda tranzytu]
---

## Zagadka zaginionych 2450 gwiazd

Wyjdź w bezchmurną noc na środek dużego miasta i policz gwiazdy nad głową – naliczysz ich kilkadziesiąt, może setkę. Następnie wyjedź kilkadziesiąt kilometrów od miejskich świateł, na przykład w Bieszczady albo w Izerski Park Ciemnego Nieba, wyłącz telefon i poczekaj pół godziny. Nagle nad głową pojawi się ponad **$2\,500$ gwiazd** oraz srebrzysta wstęga Drogi Mlecznej!

Gwiazdy przecież nie zniknęły nad miastem. Co je „wymazało” z nieba, dlaczego Twoje oczy potrzebowały aż pół godziny, aby je dostrzec, i jak możesz zamienić nocne spojrzenie w górę w prawdziwy projekt naukowy? Przejdź przez trzy części warsztatu astronomicznego: od fizjologii oka i dziennika obserwacji, przez optykę zanieczyszczenia światłem, aż po realną współpracę z astrofizykami.

## Część A: Jak prowadzić prawdziwe obserwacje nocnego nieba?

Nie potrzebujesz drogiego teleskopu, aby prowadzić wartościowe obserwacje. Twoje własne oczy, prosty notes, ołówek i odrobina cierpliwości wystarczą, by śledzić ruch planet, fazy Księżyca, roje meteorów i przeloty satelitów. Warunkiem jest jednak znajomość działania najbardziej wrażliwego detektora, jakim dysponujesz – własnej siatkówki.

### Głębokie „dlaczego?”: rodopsyna, pręciki i sekret czerwonej latarki

Dlaczego po wyjściu z jasnego pokoju na ciemne podwórko z początku prawie nic nie widzisz, a po 20–30 minutach dostrzegasz nawet kontury drzew i słabe gwiazdy?

Najpierw sprawdź to na modelu – letnie niebo i oko, które dopiero wyszło z jasnego pokoju.

```scene
model: fizyka/nocne-niebo
title: Oko w ciemności – pół godziny cierpliwości
caption: 'Letnie niebo nad południowym horyzontem z dala od miasta. Czas w ciemności płynie w modelu szybciej – 30 minut w kilkanaście sekund. Słabe gwiazdy tła są rozmieszczone umownie, a napis „widać ok. … gwiazd” dotyczy całego nieba nad horyzontem.'
height: 460
params: { tryb: wzrok, widok: poludnie, luna: 0 }
controls:
  - id: pora
    label: Pora roku
    type: choice
    options: [{ value: lato, label: lato }, { value: zima, label: zima }]
    value: lato
  - { id: nazwy, label: Linie gwiazdozbiorów, type: toggle, value: true }
steps:
  - title: Prosto z jasnego pokoju
    text: 'Wychodzisz pod ciemne niebo, ale oko nie jest gotowe: widać zaledwie kilkanaście najjaśniejszych gwiazd, wśród nich Wegę i Altaira z Trójkąta Letniego. Pasek pod okiem pokazuje, że pręciki są gotowe w 0%.'
    state: { pora: lato, minuty: 0, czekaj: false }
  - title: Źrenica – kilka sekund
    text: 'Źrenica rozszerza się w kilka sekund i wpuszcza więcej światła. To pomaga niewiele – z kilkunastu gwiazd robi się niewiele więcej. Prawdziwy zapas czułości jest gdzie indziej.'
    focus: oko
    state: { pora: lato, minuty: 0, czekaj: false }
  - title: Pręciki – 20–30 minut
    text: 'Scena sama odlicza czas w ciemności. Przez pierwsze minuty przybywa niewiele gwiazd, potem coraz szybciej: w pręcikach odbudowuje się **rodopsyna**, którą jasne światło wcześniej rozbiło. Po 30 minutach widać ok. **3300 gwiazd** i mleczną smugę Drogi Mlecznej.'
    state: { pora: lato, minuty: 0, czekaj: true }
  - title: Jedno zerknięcie na telefon
    text: 'Kliknij w scenie **telefon**. Białe światło ekranu zawiera dużo fal niebiesko-zielonych, na które rodopsyna jest najczulsza – w sekundę rozbija jej zapas. Licznik wraca do kilkunastu gwiazd i trzeba czekać od nowa.'
    state: { pora: lato, minuty: 30, czekaj: false }
  - title: Czerwona latarka
    text: 'Teraz kliknij **latarka**. Błysk jest czerwony, a liczba gwiazd się nie zmienia: rodopsyna prawie nie pochłania długich fal czerwonych, więc jej zapas zostaje. Mapę nieba widzisz dzięki czopkom.'
    state: { pora: lato, minuty: 30, czekaj: false }
  - title: Twoja kolej
    text: 'Kliknij **telefon**, a potem **czekaj** i zatrzymaj odliczanie po 10 minutach. Ile gwiazd widać wtedy, a ile po pełnych 30 minutach? Dlatego na obserwacje wychodzi się z zapasem czasu.'
    state: { pora: lato, minuty: 30, czekaj: false }
parts:
  - id: oko
    name: Oko
    text: 'Źrenica rozszerza się w ciemności w kilka sekund. Pasek pod okiem pokazuje, w jakiej części odbudowała się już rodopsyna w pręcikach – pełna adaptacja trwa 20–30 minut.'
  - id: droga-mleczna
    name: Droga Mleczna
    text: 'Delikatna, mleczna smuga – dysk naszej Galaktyki widziany od środka. Widać ją tylko pod ciemnym niebem i po pełnej adaptacji wzroku.'
  - id: trojkat-letni
    name: Trójkąt Letni
    text: 'Wega, Deneb i Altair – trzy jasne gwiazdy z trzech gwiazdozbiorów. Wegę i Altaira widać od razu po wyjściu z jasnego pokoju, Deneba – gdy tylko rozszerzy się źrenica.'
```

Na siatkówce oka (*retina*) pracują dwa rodzaje światłoczułych receptorów:

- **czopki (*cones*)** – odpowiadają za widzenie kolorów i ostrość w dzień (widzenie fotopowe), ale wymagają dużego strumienia fotonów;
- **pręciki (*rods*)** – niezwykle czułe receptory widzenia nocnego (widzenie skotopowe); nie rozróżniają barw (stąd w nocy „wszystkie koty są szare”), ale potrafią zareagować niemal na pojedyncze fotony!

Wewnątrz pręcików znajduje się białkowy barwnik światłoczuły zwany **rodopsyną** (*rhodopsin*). Gdy na rodopsynę pada jasne światło dzienne lub ekranu, fotony rozbijają jej cząsteczki – mówimy, że barwnik ulega „wybieleniu”. Dopiero w ciemności organizm stopniowo odbudowuje zapasy rodopsyny. Pierwszy skok czułości następuje w ciągu kilku minut, ale pełna **adaptacja do ciemności** (*dark adaptation*) – zwiększająca czułość oka nawet kilkadziesiąt tysięcy razy – wymaga **20–30 minut**!

Dlaczego w takim razie astronomowie czytają mapy nieba przy **słabej czerwonej latarce**, a panicznie unikają białego światła telefonu? Odpowiedź leży w długości fali $\lambda$ (*wavelength*) i energii fotonów $E = \frac{hc}{\lambda}$ (gdzie $E$ oznacza energię – *Energy*, $h$ to stała Plancka, a $c$ – prędkość światła):

- Rodopsyna w pręcikach ma maksimum czułości dla fal niebiesko-zielonych ($\lambda \approx 500\text{ nm}$), a na długie fale czerwone ($\lambda \approx 650\text{–}700\text{ nm}$, niosące mniejszą energię fotonu) jest niemal zupełnie niewrażliwa.
- Słaba czerwona latarka pobudza jedynie czopki wrażliwe na czerwień – możesz więc czytać notatki, **nie wybielając rodopsyny w pręcikach**.
- Tymczasem jedno sekundowe spojrzenie na biały ekran smartfona (bogaty w fale niebieskie) natychmiast rozbija rodopsynę i cofa pół godziny adaptacji do zera!

### Orientacja na niebie i dziennik obserwacji

```scene
model: fizyka/nocne-niebo
title: Kompas na niebie – od Wielkiego Wozu do Polarnej
caption: 'Niebo nad Polską (52° szerokości geograficznej) w połowie miesiąca o 22:00. Położenia gwiazd są prawdziwe, rysunek przypomina widok w programie planetarium. Przycisk „obracaj niebo” pokazuje 6 godzin nocy w kilkanaście sekund.'
height: 460
params: { tryb: kompas }
controls:
  - id: widok
    label: Patrzysz na
    type: choice
    options: [{ value: polnoc, label: północ }, { value: poludnie, label: południe }]
    value: polnoc
  - id: pora
    label: Pora roku
    type: choice
    options: [{ value: zima, label: zima }, { value: wiosna, label: wiosna }, { value: lato, label: lato }, { value: jesien, label: jesień }]
    value: lato
  - { id: pomoc, label: Linie prowadzące, type: toggle, value: false }
  - { id: slady, label: Ślady gwiazd, type: toggle, value: true }
steps:
  - title: Patrzymy na północ
    text: 'Sierpniowy wieczór, patrzysz na północ. **Gwiazda Polarna** nie jest bardzo jasna, ale stoi nad punktem północy. Jej wysokość nad horyzontem jest równa szerokości geograficznej miejsca obserwacji – w scenie 52°.'
    focus: gwiazda-polarna
    state: { widok: polnoc, pora: lato, pomoc: false, slady: true, obrot: false }
  - title: Wielki Wóz
    text: 'Zacznij od **Wielkiego Wozu**: siedem jasnych gwiazd w kształcie rondla z rączką. W letni wieczór znajdziesz go po lewej stronie Polarnej, na północnym zachodzie.'
    focus: wielki-woz
    state: { widok: polnoc, pora: lato, pomoc: false, slady: true, obrot: false }
  - title: Pięć razy dalej
    text: 'Weź dwie gwiazdy rondla leżące najdalej od rączki – Merak i Dubhe. Przedłuż odcinek między nimi około **5 razy** w stronę otwarcia rondla. Pierwsza wyraźna gwiazda na tej linii to Polarna.'
    focus: wskazowka
    state: { widok: polnoc, pora: lato, pomoc: true, slady: true, obrot: false }
  - title: Niebo się obraca
    text: 'Ziemia obraca się wokół osi, więc całe niebo krąży wokół bieguna – o 15° na godzinę, przeciwnie do ruchu wskazówek zegara. Polarna leży niecały stopień od bieguna, dlatego prawie stoi. Do dziennika zapisuj więc zawsze godzinę obserwacji.'
    state: { widok: polnoc, pora: lato, pomoc: false, slady: true, obrot: true }
  - title: Odwróć się na południe
    text: 'W letni wieczór wysoko na południu świeci **Trójkąt Letni**: Wega, Deneb i Altair. Przez Trójkąt przebiega pas Drogi Mlecznej – na ciemnym niebie to dobry cel pierwszej obserwacji.'
    focus: trojkat-letni
    state: { widok: poludnie, pora: lato, pomoc: false, slady: true, obrot: false }
  - title: Twoja kolej
    text: 'Zmień porę roku i sprawdź, gdzie o 22:00 stoi Wielki Wóz zimą, a gdzie wiosną. Polarna zostaje w tym samym miejscu – dlatego nadaje się na kompas przez cały rok.'
    state: { widok: polnoc, pora: zima, pomoc: true, slady: true, obrot: false }
parts:
  - id: gwiazda-polarna
    name: Gwiazda Polarna
    text: 'Leży niecały stopień od północnego bieguna nieba, więc w ciągu nocy niemal się nie przesuwa i wskazuje północ. Należy do Małej Niedźwiedzicy.'
  - id: wysokosc
    name: Wysokość Polarnej
    text: 'Kąt między horyzontem a Polarną. Jest w przybliżeniu równy szerokości geograficznej $\varphi$ miejsca obserwacji – w Polsce ok. $49^\circ$–$55^\circ$.'
  - id: wielki-woz
    name: Wielki Wóz
    text: 'Siedem jasnych gwiazd w kształcie rondla – część gwiazdozbioru Wielkiej Niedźwiedzicy. W Polsce nigdy nie zachodzi.'
  - id: wskazowka
    name: Linie prowadzące
    text: 'Odcinek Merak–Dubhe przedłużony ok. 5 razy prowadzi do Polarnej, a dalej – do Kasjopei.'
  - id: kasjopeja
    name: Kasjopeja
    text: 'Pięć jasnych gwiazd w kształcie litery W, po przeciwnej stronie Polarnej niż Wielki Wóz. W Polsce nigdy nie zachodzi.'
  - id: mala-niedzwiedzica
    name: Mała Niedźwiedzica
    text: 'Mniejszy i słabszy „wóz”. Ostatnia gwiazda jego dyszla to Gwiazda Polarna.'
  - id: trojkat-letni
    name: Trójkąt Letni
    text: 'Wega (Lutnia), Deneb (Łabędź) i Altair (Orzeł) – trzy jasne gwiazdy wysoko na letnim niebie.'
```

Zanim otworzysz aplikację mapy nieba, naucz się rozpoznawać najważniejsze punkty orientacyjne gołym okiem:

1. **Gwiazda Polarna (*Polaris*) i kierunek północy:** Odnajdź charakterystyczny kształt Wielkiego Wozu (część gwiazdozbioru Wielkiej Niedźwiedzicy). Przedłuż pięciokrotnie odcinek łączący dwie tylne gwiazdy „rondla” (Merak i Dubhe) w górę – trafisz prosto w Gwiazdę Polarną w Małej Niedźwiedzicy. Leży ona niecały stopień od północnego bieguna nieba, a jej wysokość kątowa nad horyzontem jest w przybliżeniu równa Twojej szerokości geograficznej $\varphi$ (*latitude*, w Polsce około $49^\circ\text{–}55^\circ$).
2. **Fazy Księżyca (*Moon phases*):** Księżyc jest świetnym celem dla lornetki szczególnie w okolicach pierwszej i ostatniej kwadry (wzdłuż linii cienia – terminatora – widać wyraźne cienie kraterów). Natomiast do obserwacji słabych gwiazd, Drogi Mlecznej i meteorów wybieraj noce w pobliżu **nowiu**, gdy blask Księżyca nie rozjaśnia atmosfery.
3. **Planety widoczne gołym okiem:** Wenus, Mars, Jowisz i Saturn (okresowo także Merkury) wędrują wzdłuż pasa zodiaku (ekliptyki). Jak odróżnić planetę od gwiazdy bez teleskopu? Gwiazdy są tak daleko, że stanowią niemal idealnie punktowe źródła światła – turbulencje w atmosferze odchylają pojedynczy promień, więc **gwiazdy migoczą** (zjawisko **scyntylacji**, ang. *scintillation*). Planety są znacznie bliżej i mają niewielką, ale niezerową tarczę kątową: światło z różnych fragmentów tarczy uśrednia się w powietrzu, dlatego **planety świecą spokojnym, stabilnym blaskiem**.
4. **Roje meteorów (*meteor showers*):** W określonych dniach roku (np. Perseidy w połowie sierpnia, Geminidy w połowie grudnia) Ziemia przecina strumień drobnego pyłu pozostawionego przez kometę lub planetoidę. Ziarenka wielkości ziarnka piasku wpadają w atmosferę z prędkością kilkudziesięciu kilometrów na sekundę i na wysokości $80\text{–}120\text{ km}$ rozgrzewają powietrze do świecenia. Ślady meteorów jednego roju wydają się wybiegać z jednego punktu na niebie (tzw. **radiantu**) – to złudzenie perspektywy, podobne do równoległych torów kolejowych zbiegających się na horyzoncie.
5. **Przeloty Międzynarodowej Stacji Kosmicznej (ISS):** ISS nie ma własnych reflektorów – świeci wyłącznie odbitym światłem Słońca. Wypatrzysz ją o zmierzchu lub przed świtem (dokładne godziny znajdziesz np. w serwisie *Heavens-Above*) jako bardzo jasny, jednostajnie sunący punkt, który **nie miga** (w przeciwieństwie do świateł pozycyjnych samolotu). Najbardziej efektowny moment? Gdy ISS w połowie nieba nagle czerwienieje i **gaśnie** – właśnie wleciała w stożek cienia rzucany przez Ziemię!

```callout
kind: wskazowka
title: 'Twój przenośny kątomierz – wyciągnięta dłoń'
text: 'Aby zapisać położenie obiektu w dzienniku obserwacji bez przyrządów, wyprostuj rękę przed siebie i przyłóż ją do nieba: szerokość małego palca to około **$1^\circ$**, trzy środkowe palce to **$5^\circ$**, zaciśnięta pięść to **$10^\circ$**, a rozpiętość od kciuka do małego palca to około **$20^\circ$**. Tarcza Księżyca w pełni ma zaledwie $0{,}5^\circ$ – bez trudu przykryjesz ją małym palcem!'
```

Rzetelna obserwacja staje się danymi naukowymi dopiero wtedy, gdy ją zapiszesz. Oto prosty wzór wpisu do **dziennika obserwacji** (*observation log*):

```text
  ===================================================================
  DZIENNIK OBSERWACJI NOCNEGO NIEBA
  -------------------------------------------------------------------
  Data i czas:     2026-08-12, 22:30 - 23:15 CEST (20:30 - 21:15 UTC)
  Miejsce:         laka 8 km na poludnie od miasta (52,1 N; 21,0 E)
  Warunki:         bezchmurnie (0/8), slaby wiatr, Ksiezyc w nowiu
  Ciemnosc nieba:  klasa 4 w skali Bortle'a, widoczna Droga Mleczna
  -------------------------------------------------------------------
  Obiekt / zjawisko | Kierunek / wysokosc | Notatka fizyczna
  ------------------+---------------------+--------------------------
  Przelot ISS       | W -> ENE, max 62 st | Staly jasny punkt, zgasl
                    |                     | o 22:41 (wejscie w cien)
  Perseidy          | caly niebosklon     | 11 meteorow w 30 min,
                    |                     | tory od strony Perseusza
  Arktur            | zachod, wys. ~20 st | Pomaranczowy, wyraznie
                    |                     | migocze (zrodlo punktowe)
  ===================================================================
```

## Część B: Zanieczyszczenie światłem – fizyka nocnej łuny

Dlaczego nad miastem niebo nie jest czarne, lecz ma pomarańczową lub szaroniebieską poświatę, zwaną **łuną miejską** (*skyglow*), przez którą znika ponad $95\%$ gwiazd? To nie wina samego „istnienia” latarni, lecz kierunku i widma światła, jakie one wysyłają w atmosferę.

Zobacz, jak to samo letnie niebo wygląda z coraz jaśniejszych miejsc – oko jest tu już w pełni przyzwyczajone do ciemności.

```scene
model: fizyka/nocne-niebo
title: Łuna nad miastem – gdzie znikają gwiazdy?
caption: 'Letnie niebo nad południowym horyzontem po 30 minutach w ciemności. Suwak zmienia tylko jasność łuny: 0% to ciemna wieś, 100% – centrum dużego miasta. Liczba „widać ok. … gwiazd” dotyczy całego nieba nad horyzontem; słabe gwiazdy tła są rozmieszczone umownie.'
height: 460
params: { tryb: wzrok, widok: poludnie, pora: lato }
controls:
  - { id: luna, label: Zanieczyszczenie światłem, type: slider, min: 0, max: 100, step: 1, value: 0, unit: '%' }
  - { id: nazwy, label: Linie gwiazdozbiorów, type: toggle, value: true }
steps:
  - title: Ciemna wieś
    text: 'Daleko od latarni, po pełnej adaptacji wzroku: nad horyzontem widać ok. **3300 gwiazd** i wyraźną smugę Drogi Mlecznej.'
    state: { luna: 0, minuty: 30 }
  - title: Przedmieścia
    text: 'Łuna na poziomie 30%. Gwiazd nikt nie zgasił – ale światło lamp rozproszone w powietrzu wraca z całego nieba do oka i rozjaśnia tło. Słabe gwiazdy przestają się od niego odróżniać: zostaje ok. **790**, a Droga Mleczna znika jako pierwsza.'
    state: { luna: 30, minuty: 30 }
  - title: Miasto
    text: 'Przy 70% tło jest już tak jasne, że widać tylko ok. **200** najjaśniejszych gwiazd. Im jaśniejsze tło, tym jaśniejsza musi być gwiazda, żeby oko wychwyciło różnicę.'
    focus: latarnia
    state: { luna: 70, minuty: 30 }
  - title: Centrum dużego miasta
    text: 'Suwak na 100%: zostaje ok. **78 gwiazd** – „kilkadziesiąt, może setka”, jak w zagadce z początku lekcji. Z ponad trzech tysięcy znikło ponad 95%.'
    state: { luna: 100, minuty: 30 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak i znajdź poziom łuny, przy którym znika Droga Mleczna. Model pokazuje tylko jasność łuny; od czego zależy, ile światła lamp trafia w niebo i jak mocno się rozprasza, przeczytasz poniżej.'
    state: { luna: 15, minuty: 30 }
parts:
  - id: latarnia
    name: Latarnia
    text: 'Źle osłonięta latarnia świeci także w górę. To światło niczego nie oświetla – rozprasza się na cząsteczkach powietrza i pyle, rozjaśnia niebo i marnuje energię elektryczną.'
  - id: droga-mleczna
    name: Droga Mleczna
    text: 'Słaba, rozległa poświata miliardów odległych gwiazd. Ma mały kontrast względem tła, dlatego łuna wymazuje ją najwcześniej.'
  - id: trojkat-letni
    name: Trójkąt Letni
    text: 'Wega, Deneb i Altair należą do najjaśniejszych gwiazd nieba – widać je nawet z centrum dużego miasta.'
  - id: oko
    name: Oko
    text: 'Tutaj w pełni zaadaptowane do ciemności. O tym, co widać, decyduje już nie oko, lecz jasność tła nieba.'
```

### Głębokie „dlaczego?”: rozpraszanie Rayleigha i Mie w atmosferze

Gdyby Ziemia nie miała atmosfery, promień ze źle zaprojektowanej latarni świecącej w górę po prostu uciekłby w kosmos i nie rozjaśniłby nieba. Atmosfera jest jednak wypełniona cząsteczkami gazów ($\text{N}_2$, $\text{O}_2$) oraz drobnym pyłem, smogiem i kropelkami pary wodnej (aerozolami). Gdy sztuczne światło trafia w atmosferę, zachodzą dwa procesy rozpraszania:

1. **Rozpraszanie Rayleigha (*Rayleigh scattering*):** Zachodzi na cząsteczkach gazów znacznie mniejszych niż długość fali światła. Natężenie światła rozproszonego $I$ (*intensity*) zależy niezwykle silnie od długości fali $\lambda$:

$$
I \propto \frac{1}{\lambda^4}
$$

   To dokładnie to samo zjawisko, które w dzień barwi niebo na błękitno. W nocy ma jednak przykrą konsekwencję: **krótkie fale niebieskie** ($\lambda \approx 450\text{ nm}$), obficie obecne w chłodnobiałych lampach LED, rozpraszają się w atmosferze **ponad trzy razy silniej** niż ciepłe fale żółto-pomarańczowe ($\lambda \approx 620\text{ nm}$)! Rozproszone fotony wracają z całego nieba w Twoje oczy, tworząc jasną zasłonę, na tle której słabe gwiazdy tracą kontrast i stają się niewidoczne.

2. **Rozpraszanie Mie (*Mie scattering*):** Zachodzi na większych cząstkach – kroplach mgły, pyle zawieszonym ($\text{PM}_{2{,}5}$, $\text{PM}_{10}$) i aerozolach. Rozprasza silnie niemal wszystkie długości fal, dlatego w wilgotną lub smogową noc łuna nad miastem potrafi sięgać nawet kilkudziesięciu kilometrów od jego granic.

Do oceny jakości nocnego nieba astronomowie i uczestnicy projektów ekologicznych używają dziewięciostopniowej **skali Bortle'a** (*Bortle dark-sky scale*), powiązanej z jasnością najsłabszych gwiazd widocznych gołym okiem (wyrażoną w **magnitudo**, $m$):

| Klasa Bortle'a | Typowe miejsce | Zasięg gołym okiem (magnitudo) | Wygląd nieba i Drogi Mlecznej |
| :---: | :--- | :---: | :--- |
| **1–2** | Parki ciemnego nieba, dalekie góry | $7{,}1\text{–}8{,}0\text{ mag}$ | Ponad $2\,500\text{–}3\,000$ gwiazd; Droga Mleczna niezwykle szczegółowa |
| **3–4** | Ciemna wieś z dala od aglomeracji | $6{,}1\text{–}7{,}0\text{ mag}$ | Wyraźna Droga Mleczna; widoczna łuna miast przy horyzoncie |
| **5–6** | Przedmieścia i małe miasteczka | $5{,}1\text{–}6{,}0\text{ mag}$ | Droga Mleczna słaba lub widoczna tylko wysoko w zenicie |
| **7** | Obrzeża dużego miasta | $4{,}6\text{–}5{,}0\text{ mag}$ | Całe niebo ma jasnoszare tło; Droga Mleczna niewidoczna |
| **8–9** | Centrum dużego miasta | $\le 4{,}5\text{ mag}$ | Widać tylko Księżyc, planety i kilkadziesiąt najjaśniejszych gwiazd |

```callout
kind: ciekawostka
title: 'Odwrotna skala magnitudo (m)'
text: 'W astronomii jasność obiektów podaje się w wielkościach gwiazdowych – **magnitudo** (*magnitude*, skrót $\text{mag}$). Skala ta działa odwrotnie: im **mniejsza** liczba, tym obiekt jest **jaśniejszy** (najjaśniejsza gwiazda nocnego nieba, Syriusz, ma ok. $-1{,}46\text{ mag}$, a najsłabsze gwiazdy widoczne gołym okiem pod ciemnym niebem ok. $+6{,}5\text{ mag}$). Różnica dokładnie o $5\text{ mag}$ oznacza $100$-krotną różnicę natężenia światła docierającego do oka.'
```

### Nie tylko astronomia: światło niebieskie, melatonina i owady

**Zanieczyszczenie światłem** (*light pollution*) to problem nie tylko obserwatoriów, lecz także biologii, medycyny i oszczędzania energii:

- **Zaburzenie rytmu dobowego (*circadian rhythm*) u ludzi:** W ludzkiej siatkówce oprócz pręcików i czopków znajdują się specjalne komórki zwojowe z barwnikiem **melanopsyną** (*melanopsin*), najczulsze właśnie na światło niebieskie ($\lambda \approx 460\text{–}480\text{ nm}$). Gdy wieczorem trafia do nich niebieskie światło chłodnych lamp LED ($4\,000\text{–}6\,500\text{ K}$) lub ekranów, mózg dostaje sygnał „wciąż jest środek dnia” i hamuje w szyszynce wydzielanie **melatoniny** – hormonu regulującego sen i regenerację organizmu.
- **Owady i ekosystemy nocne:** Wiele owadów nocnych (ćmy, chrząszcze, zapylacze) traci orientację w pobliżu źródeł emitujących krótkie fale niebieskie i nadfioletowe; krążą wokół lamp aż do wyczerpania, co ogranicza nocne zapylanie roślin. Silnie oświetlone wieżowce i bilbordy dezorientują także ptaki wędrujące nocą.

### Jak mądrze oświetlać okolicę? Techniczny audyt oświetlenia

Walka z zanieczyszczeniem światłem **nie polega na wyłączaniu wszystkich latarni i pogrążaniu ulic w mroku**. Polega na precyzyjnym kierowaniu światła tam, gdzie naprawdę jest potrzebne – na chodnik i jezdnię, a nie w okna sąsiadów i w chmury!

```steps
title: 'Cztery zasady odpowiedzialnego oświetlenia (do audytu w Twojej okolicy)'
steps:
  - icon: '⬇️'
    title: '1. Oprawy kierunkowe świecące wyłącznie w dół (full cut-off)'
    text: 'Zamiast mlecznych „kul” wysyłających połowę fotonów w niebo, stosuje się płaskie oprawy w pełni osłonięte od góry (wskaźnik $\text{ULOR} = 0\%$, czyli z ang. *Upward Light Output Ratio* – zero światła ponad linię horyzontu). Dają tę samą jasność chodnika przy znacznie mniejszej mocy elektrycznej!'
  - icon: '🟠'
    title: '2. Ciepła barwa światła poniżej 3000 K'
    text: 'Wybieranie źródeł o niskiej temperaturze barwowej (*color temperature*) poniżej $3\,000\text{ K}$ – a przy parkach i alejkach nawet $2\,200\text{–}2\,700\text{ K}$ (barwa ciepła/bursztynowa) – radykalnie ogranicza udział fal niebieskich, zmniejszając rozpraszanie Rayleigha i chroniąc rytm dobowy.'
  - icon: '⏱️'
    title: '3. Czujniki ruchu i harmonogram ściemniania'
    text: 'Na rzadko uczęszczanych ścieżkach i parkingach instaluje się czujniki ruchu (*motion sensors*) oraz automatyczne ściemnianie lamp np. między 23:00 a 5:00. Oszczędza to energię elektryczną w budżecie gminy bez pogarszania bezpieczeństwa.'
  - icon: '📋'
    title: '4. Grupowy audyt oświetlenia w Twojej miejscowości'
    text: 'Podczas wieczornego spaceru z grupą sfotografuj 3–4 oprawy w okolicy szkoły lub osiedla, oceń kąt emisji światła i jego barwę, a potem przygotuj konkretny wniosek modernizacyjny: jakie oprawy wymienić, jak obrócić źle ustawione reflektory na elewacjach i ile energii można zaoszczędzić.'
done: 'Masz gotowy plan lokalnego projektu!'
```

```reveal
title: 'Zadanie 1: Ile razy silniej rozprasza się niebieskie światło LED?'
prompt: 'W parku rozważana jest wymiana lamp: wariant A emituje chłodne światło z silnym maksimum w paśmie niebieskim ($\lambda_1 = 450\text{ nm}$), a wariant B emituje ciepłe światło bursztynowe o dominującej długości fali $\lambda_2 = 600\text{ nm}$. Korzystając z prawa rozpraszania Rayleigha ($I \propto \frac{1}{\lambda^4}$), oblicz, ile razy silniej rozprasza się w czystej atmosferze światło o długości $\lambda_1$ w porównaniu ze światłem o długości $\lambda_2$. Jaką dodatkową zmianę konstrukcyjną opraw warto połączyć z wyborem barwy?'
hint: 'Z odwrotnej proporcjonalności $I \propto \frac{1}{\lambda^4}$ wynika stosunek $\frac{I_1}{I_2} = \left(\frac{\lambda_2}{\lambda_1}\right)^4$. Najpierw uprość ułamek $\frac{600}{450}$!'
intro: 'Dane: światło niebieskie $\lambda_1 = 450\text{ nm}$, bursztynowe $\lambda_2 = 600\text{ nm}$, prawo Rayleigha $I \propto \frac{1}{\lambda^4}$. Szukane: stosunek natężeń światła rozproszonego $\frac{I_1}{I_2}$.'
idea: 'Prawo Rayleigha mówi: im krótsza fala, tym silniej rozprasza się na cząsteczkach powietrza – i to bardzo szybko, bo długość fali stoi w mianowniku w czwartej potędze. To samo zjawisko barwi w dzień niebo na błękitno. Liczymy stosunek natężeń; wspólna stała proporcjonalności się w nim skraca.'
steps:
  - eq: '\frac{I_1}{I_2} = \frac{1}{\lambda_1^4} : \frac{1}{\lambda_2^4}'
    op: 'Dzielenie przez ułamek zamieniamy na mnożenie przez odwrotność'
    why: 'Podzielić przez $\frac{1}{\lambda_2^4}$ to pomnożyć przez $\lambda_2^4$ – dlatego $\lambda_2$ trafia do licznika, a $\lambda_1$ zostaje w mianowniku. Krótsza fala $\lambda_1$ w mianowniku da wynik większy od $1$.'
  - eq: '\frac{I_1}{I_2} = \frac{\lambda_2^4}{\lambda_1^4}'
    op: 'Iloraz czwartych potęg zapisujemy jako czwartą potęgę ilorazu'
    why: '$\frac{a^4}{b^4} = \frac{a \cdot a \cdot a \cdot a}{b \cdot b \cdot b \cdot b} = \left(\frac{a}{b}\right)^4$. Dzięki temu najpierw skrócimy ułamek, a potęgować będziemy małe liczby.'
  - eq: '\frac{I_1}{I_2} = \left(\frac{\lambda_2}{\lambda_1}\right)^4'
    op: 'Podstawiamy długości fal'
  - eq: '\frac{I_1}{I_2} = \left(\frac{600\text{ nm}}{450\text{ nm}}\right)^4'
    op: 'Skracamy nanometry i ułamek przez $150$'
    why: '$600 = 4 \cdot 150$ i $450 = 3 \cdot 150$. Jednostki się znoszą – stosunek natężeń jest liczbą bez jednostki.'
  - eq: '\frac{I_1}{I_2} = \left(\frac{4}{3}\right)^4'
    op: 'Podnosimy licznik i mianownik do czwartej potęgi'
    why: 'Czwarta potęga to cztery jednakowe czynniki: $4^4 = 4 \cdot 4 \cdot 4 \cdot 4 = 256$ i $3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81$.'
  - eq: '\frac{I_1}{I_2} = \frac{256}{81}'
    op: 'Dzielimy'
    why: 'Zapis dziesiętny od razu pokazuje, ile razy silniej rozprasza się niebieska składowa. $81 \cdot 3 = 243$, więc wynik jest trochę większy od $3$.'
final: '\frac{I_1}{I_2} \approx 3{,}16'
result: 'Niebieska składowa światła z chłodnych lamp LED rozprasza się w czystej atmosferze ponad **$3{,}1\text{ razy}$ silniej** (ok. $3{,}16\text{ razy}$) niż ciepłe światło bursztynowe. Równie ważna jak ciepła barwa (poniżej $3\,000\text{ K}$) jest zmiana konstrukcyjna: zastosowanie **opraw kierunkowych w pełni osłoniętych od góry** (*full cut-off*, $\text{ULOR} = 0\%$) oraz czujników ruchu lub nocnego ściemniania, aby fotony oświetlały wyłącznie ścieżkę, a nie atmosferę i korony drzew.'
```

## Część C: Nauka obywatelska – pomóż prawdziwym astrofizykom

Współczesna astronomia stoi przed paradoksem obfitości: kosmiczne teleskopy (takie jak TESS czy Teleskop Webba) oraz wielkie przeglądy nieba przesyłają każdej nocy miliony zdjęć i krzywych blasku. Zawodowi badacze nie są w stanie obejrzeć ich wszystkich, a algorytmy sztucznej inteligencji wciąż potrzebują ludzkiego oka do wychwytywania nietypowych struktur i tworzenia zbiorów uczących.

Stąd narodziła się **nauka obywatelska** (*citizen science*) – otwarte projekty naukowe, w których uczennice, uczniowie i pasjonaci z całego świata dostarczają prawdziwych danych pomiarowych albo analizują obrazy z teleskopów. Poniżej znajdziesz cztery realne projekty, do których możesz dołączyć z klasą jeszcze w tym miesiącu:

| Projekt (nazwa międzynarodowa) | Co dokładnie robisz? | Zjawisko fizyczne pod maską |
| :--- | :--- | :--- |
| **Globe at Night** | W bezchmurną noc porównujesz wygląd wybranego gwiazdozbioru (np. Oriona lub Łabędzia) z 7 mapkami wzorcowymi i wpisujesz wynik online. | Pomiar granicznej jasności gwiazd (magnitudo) i tworzenie globalnej mapy zanieczyszczenia światłem. |
| **Galaxy Zoo** (platforma *Zooniverse*) | Przeglądasz zdjęcia odległych galaktyk z teleskopów i klasyfikujesz ich kształt (spiralne, eliptyczne, zderzające się). | Morfologia galaktyk i badanie, jak grawitacja kształtuje ewolucję struktur w Kosmosie. |
| **Planet Hunters TESS** (*Zooniverse*) | Oglądasz wykresy jasności gwiazd w czasie i zaznaczasz regularne, drobne „dołki” na krzywej blasku. | **Metoda tranzytu** (*transit method*): egzoplaneta przechodzi przed tarczą gwiazdy i zasłania ułamek jej światła. |
| **CREDO** (*Cosmic-Ray Extremely Distributed Observatory*) | Zaklejasz czarną taśmą obiektyw smartfona i uruchamiasz aplikację detektora (projekt zainicjowany przez fizyków z IFJ PAN w Krakowie!). | Cząstki wtórne promieniowania kosmicznego (np. miony) przenikają obudowę i wybijają ładunek w pikselach matrycy CMOS, zostawiając jasne ślady. |

Tak wygląda zadanie z projektu Galaxy Zoo – trzy podstawowe kształty, które rozpoznaje się na zdjęciach galaktyk:

```scene
model: fizyka/galaktyki-z-czastek
title: Galaxy Zoo w pigułce – trzy kształty galaktyk
caption: 'Rysunek z cząstek światła – możesz go złapać i obrócić. Jedna kropka to nie jedna gwiazda: w prawdziwej galaktyce są ich miliardy. Cieplejszy odcień oznacza starsze gwiazdy.'
height: 420
controls:
  - id: ksztalt
    label: Kształt galaktyki
    type: choice
    options: [{ value: spiralna, label: spiralna }, { value: eliptyczna, label: eliptyczna }, { value: nieregularna, label: nieregularna }]
    value: spiralna
steps:
  - title: Spiralna
    text: 'Płaski, wirujący dysk z **ramionami spiralnymi** i jasnym zgrubieniem w środku. Rysunek ma proporcje Drogi Mlecznej; żółtozielony znacznik pokazuje położenie Słońca. Obróć rysunek: z boku dysk jest bardzo cienki, więc na zdjęciu taka galaktyka może wyglądać jak kreska.'
    state: { ksztalt: spiralna }
  - title: Eliptyczna
    text: 'Kula albo spłaszczona kula, bez dysku i bez ramion. Świeci gładko, najjaśniej w środku. Gwiazdy krążą w niej po orbitach ustawionych we wszystkich kierunkach, dlatego nie powstaje płaski dysk.'
    state: { ksztalt: eliptyczna }
  - title: Nieregularna
    text: 'Bez wyraźnego kształtu – często mała galaktyka zniekształcona przez przyciąganie większej sąsiadki albo ślad po zderzeniu galaktyk. Jasne skupiska to obszary, w których rodzą się nowe gwiazdy.'
    state: { ksztalt: nieregularna }
  - title: Twoja kolej
    text: 'Obracaj galaktykę spiralną i poszukaj ustawienia, w którym trudno ją odróżnić od eliptycznej. Właśnie w takich przypadkach programy się mylą, a głosy wielu osób dają pewniejszą klasyfikację.'
    state: { ksztalt: spiralna }
```

Warto też zwrócić uwagę na obserwacje meteorów raportowane do międzynarodowej bazy **IMO** (*International Meteor Organization*) – liczenie meteorów z określeniem czasu, jasności i przynależności do roju pomaga badaczom wyznaczać gęstość strumieni pyłu kometarnego w Układzie Słonecznym.

A tak powstaje „dołek”, którego szuka się w projekcie Planet Hunters TESS:

```scene
model: fizyka/tranzyt-planety
title: Metoda tranzytu – skąd bierze się dołek na krzywej blasku?
caption: 'U góry tarcza gwiazdy podobnej do Słońca (promień 109 promieni Ziemi) i planeta, u dołu krzywa blasku – jasność gwiazdy w czasie. Umowność: orbita jest narysowana dużo bliżej gwiazdy niż w prawdziwym układzie, a oś jasności zaczyna się od 97%, nie od zera.'
height: 480
params: { okres: 20, nachylenie: 0 }
controls:
  - id: widok
    label: Oś czasu
    type: choice
    options: [{ value: tranzyt, label: jeden tranzyt }, { value: dni, label: 60 dni }]
    value: tranzyt
  - { id: rp, label: Promień planety (w promieniach Ziemi), type: slider, min: 2, max: 8, step: 0.5, value: 8 }
  - { id: nachylenie, label: 'Nachylenie orbity (0° – widzimy ją krawędzią)', type: slider, min: 0, max: 45, step: 1, value: 0, unit: '°' }
steps:
  - title: Przed tranzytem
    text: 'Planeta o promieniu 8 promieni Ziemi krąży wokół gwiazdy, ale jeszcze nie zasłania jej tarczy. Do teleskopu dociera całe światło: krzywa blasku biegnie poziomo na wysokości **100%**.'
    state: { widok: tranzyt, rp: 8, nachylenie: 0, od: 0, do: 0.2 }
  - title: Wejście na tarczę i płaskie dno
    text: 'Planeta nasuwa się na brzeg tarczy – zasłonięty kawałek rośnie i jasność **opada**. Gdy cała ciemna tarcza planety jest już na tle gwiazdy, zasłonięte pole przestaje rosnąć: jasność stoi na ok. **99,46%**. Spadek to stosunek pól dwóch kół: $(8 : 109)^2 \approx 0{,}54\%$.'
    state: { widok: tranzyt, rp: 8, nachylenie: 0, od: 0.2, do: 0.5 }
  - title: Zejście z tarczy
    text: 'Planeta zsuwa się z drugiego brzegu, zasłania coraz mniej i jasność wraca do 100%. Na wykresie zostaje dołek: zbocze, płaskie dno, zbocze – „podpis” przechodzącej planety.'
    state: { widok: tranzyt, rp: 8, nachylenie: 0, od: 0.5, do: 1 }
  - title: Dołki wracają co okres obiegu
    text: 'Oś czasu obejmuje teraz 60 dni. Planeta okrąża gwiazdę w 20 dni, więc dołki wypadają w dniach 5, 25 i 45 – zawsze tak samo głębokie. Regularne powtarzanie odróżnia planetę od przypadkowego zakłócenia pomiaru.'
    state: { widok: dni, rp: 8, nachylenie: 0, od: 0, do: 1 }
  - title: Dwa razy mniejszy promień
    text: 'Planeta o promieniu 4 promieni Ziemi (jak Neptun) ma **4 razy** mniejsze pole tarczy, więc zasłania 4 razy mniej światła: spadek ok. **0,13%** zamiast 0,54%. Głębokość dołka zależy od kwadratu promienia.'
    state: { widok: dni, rp: 4, nachylenie: 0, od: 0, do: 1 }
  - title: Nie każdą planetę widać
    text: 'Orbita nachylona o 30°: planeta mija tarczę gwiazdy bokiem i niczego nie zasłania. Krzywa blasku jest płaska, choć planeta istnieje – metoda tranzytu wykrywa tylko układy ustawione do nas niemal krawędzią.'
    state: { widok: dni, rp: 8, nachylenie: 30, od: 0, do: 1 }
  - title: Twoja kolej
    text: 'Zmieniaj promień planety i odczytuj spadek jasności. Suwak kończy się na 8 promieniach Ziemi – planetę z zadania poniżej (spadek 1%) wyznacz rachunkiem.'
    state: { widok: dni, rp: 6, nachylenie: 0, od: 0, do: 1 }
parts:
  - id: gwiazda
    name: Gwiazda
    text: 'Gwiazda podobna do Słońca w ogromnym powiększeniu. Teleskop widzi ją jako jeden punkt, ale bardzo dokładnie mierzy, ile światła z niej dociera.'
  - id: planeta
    name: Planeta
    text: 'Nie świeci sama, więc na tle gwiazdy jest ciemnym krążkiem. Gdy jest za gwiazdą albo obok niej, niczego nie zasłania.'
  - id: orbita
    name: Orbita
    text: 'Przy nachyleniu 0° widzimy ją krawędzią i planeta przechodzi przez środek tarczy. Im większe nachylenie, tym dalej od środka przechodzi planeta, aż w końcu mija tarczę.'
  - id: krzywa-blasku
    name: Krzywa blasku
    text: 'Wykres jasności gwiazdy w czasie, rysowany na żywo. Takie wykresy ogląda się w projekcie Planet Hunters TESS.'
  - id: os-jasnosci
    name: Oś jasności
    text: 'Zaczyna się od 97%, a nie od zera – inaczej dołek o głębokości ułamka procenta byłby niewidoczny.'
  - id: glebokosc
    name: Głębokość dołka
    text: 'Względny spadek jasności w pełnym tranzycie: $\frac{\Delta I}{I} = \frac{R_p^2}{R_*^2}$. Z głębokości dołka wyznacza się promień planety.'
  - id: okres
    name: Okres obiegu
    text: 'Odstęp czasu między dwoma kolejnymi dołkami – tyle trwa jeden obieg planety wokół gwiazdy. Widać go na osi czasu 60 dni.'
```

```reveal
title: 'Zadanie 2: Odkrycie egzoplanety metodą tranzytu (Planet Hunters)'
prompt: |
  Podczas pracy w projekcie Planet Hunters TESS zauważasz na wykresie jasności gwiazdy podobnej do Słońca (o promieniu $R_* = 700\,000\text{ km}$) powtarzający się co kilka dni spadek natężenia światła o dokładnie $1\%$ (czyli $\frac{\Delta I}{I} = 0{,}01$). Względny spadek jasności podczas tranzytu jest równy stosunkowi pola powierzchni ciemnej tarczy planety ($\pi R_p^2$) do pola powierzchni tarczy gwiazdy ($\pi R_*^2$), więc po skróceniu liczby $\pi$:

  $$
  \frac{\Delta I}{I} = \frac{R_p^2}{R_*^2}
  $$

  Oblicz promień $R_p$ tej egzoplanety i porównaj go z promieniem Jowisza ($R_J \approx 70\,000\text{ km}$) oraz Ziemi ($R_Z \approx 6\,400\text{ km}$).
hint: 'Z równania $\frac{R_p^2}{R_*^2} = 0{,}01$ spierwiastkuj obie strony, aby otrzymać stosunek promieni $\frac{R_p}{R_*}$, a następnie pomnóż przez promień gwiazdy $R_*$.'
intro: 'Dane: promień gwiazdy $R_* = 700\,000\text{ km}$, spadek jasności $\frac{\Delta I}{I} = 0{,}01$, promień Jowisza $R_J \approx 70\,000\text{ km}$, Ziemi $R_Z \approx 6\,400\text{ km}$. Szukane: promień planety $R_p$ i porównanie z Jowiszem i Ziemią.'
idea: 'Planeta przechodząca przed gwiazdą zasłania kawałek jej tarczy. Zasłonięta część światła to stosunek pól dwóch kół, a pole koła rośnie z kwadratem promienia. Żeby z ułamka pól dostać ułamek promieni, pierwiastkujemy.'
parts:
  - label: 'a) promień egzoplanety'
    steps:
      - eq: '\frac{R_p^2}{R_*^2} = 0{,}01'
        op: 'Pierwiastkujemy obie strony'
        why: 'Pierwiastek odwraca podnoszenie do kwadratu: $\sqrt{\frac{R_p^2}{R_*^2}} = \frac{R_p}{R_*}$. Promienie są dodatnie, więc bierzemy pierwiastek dodatni.'
      - eq: '\frac{R_p}{R_*} = \sqrt{0{,}01} = 0{,}1'
        op: 'Mnożymy obie strony przez $R_*$'
        why: '$0{,}1 \cdot 0{,}1 = 0{,}01$, więc promień planety to dziesiąta część promienia gwiazdy. Mnożenie obu stron przez $R_*$ zostawia po lewej samo $R_p$.'
      - eq: 'R_p = 0{,}1 \cdot R_*'
        op: 'Podstawiamy promień gwiazdy'
      - eq: 'R_p = 0{,}1 \cdot 700\,000\text{ km}'
        op: 'Mnożymy'
        why: 'Mnożenie przez $0{,}1$ to wzięcie dziesiątej części – przecinek przesuwa się o jedno miejsce w lewo.'
    final: 'R_p = 70\,000\text{ km}'
  - label: 'b) spadek jasności dla planety wielkości Ziemi'
    task: '\frac{\Delta I_Z}{I} = \left(\frac{R_Z}{R_*}\right)^2'
    steps:
      - eq: '\frac{\Delta I_Z}{I} = \left(\frac{6\,400\text{ km}}{700\,000\text{ km}}\right)^2'
        op: 'Dzielimy, potem podnosimy do kwadratu'
        why: 'Kilometry się skracają: $6\,400 : 700\,000 \approx 0{,}00914$. Ziemia jest ok. $11$ razy mniejsza od odkrytej planety, więc zasłania ok. $11 \cdot 11 \approx 120$ razy mniejszą część tarczy.'
      - eq: '\frac{\Delta I_Z}{I} \approx (0{,}00914)^2'
        op: 'Zamieniamy na procenty'
        why: 'Ułamek $0{,}000084$ to $0{,}0084$ setnych części, czyli $0{,}0084\%$.'
    final: '\frac{\Delta I_Z}{I} \approx 0{,}000084 = 0{,}0084\%'
result: 'Odkryta egzoplaneta ma promień $R_p = 70\,000\text{ km}$ – niemal identyczny z promieniem **Jowisza** i ok. $11$ razy większy niż promień Ziemi. Planeta wielkości Ziemi wywołałaby spadek jasności zaledwie ok. **$0{,}0084\%$**, dlatego gazowe olbrzymy krążące blisko swoich gwiazd najłatwiej wykryć metodą tranzytu.'
```

## Zaplanuj profesjonalną sesję obserwacyjną

```order
title: 'Ułóż etapy projektu obserwacji nieba we właściwej kolejności'
task: 'Przesuń kroki tak, aby utworzyły poprawny plan nocnej sesji obserwacyjnej i pomiaru ciemności nieba.'
items:
  - 'Sprawdzenie prognozy zachmurzenia, fazy Księżyca (najlepiej nów) i godzin przelotu ISS'
  - 'Dotarcie na wybrane stanowisko z dala od bezpośrednich latarni i wyłączenie białych ekranów'
  - 'Oczekiwanie 20–30 minut w ciemności na regenerację rodopsyny przy użyciu wyłącznie słabej czerwonej latarki'
  - 'Odnalezienie Gwiazdy Polarnej i zaplanowanych obiektów oraz zapisanie danych w dzienniku obserwacji'
  - 'Porównanie widoczności gwiazdozbioru z mapkami wzorcowymi i przesłanie raportu do bazy Globe at Night'
```

## Sprawdź się

```quiz
title: 'Sprawdź swoją wiedzę o obserwacjach nieba i świetle'
questions:
  - question: 'Dlaczego podczas nocnych obserwacji nieba astronomowie używają słabej czerwonej latarki zamiast zwykłej białej latarki w smartfonie?'
    options:
      - text: 'Czerwone światło ma większą energię fotonów, więc szybciej aktywuje pręciki w oku.'
        feedback: 'Jest dokładnie odwrotnie: czerwone światło ma większą długość fali $\lambda$, więc niesie mniejszą energię fotonu $E = hc/\lambda$.'
      - text: 'Rodopsyna w pręcikach jest niemal niewrażliwa na długie fale czerwone, dzięki czemu czerwone światło nie niszczy 20–30-minutowej adaptacji oka do ciemności.'
        correct: true
      - text: 'Czerwone światło nie odbija się od kartki papieru, więc nie przeszkadza innym obserwatorom.'
        feedback: 'Gdyby nie odbijało się od kartki, nie dałoby się w ogóle przeczytać mapy nieba!'
      - text: 'Ludzkie oko w nocy w ogóle nie reaguje na czerwień, więc latarka służy tylko do ogrzewania dłoni.'
        feedback: 'Czopki w siatkówce wciąż rejestrują słabe światło czerwone – dlatego widzisz mapę, jednocześnie chroniąc pręciki.'
    explanation: 'Za widzenie nocne odpowiadają pręciki z rodopsyną, najczulszą na pasmo niebiesko-zielone ($\approx 500\text{ nm}$). Długie fale czerwone ($\approx 650\text{–}700\text{ nm}$) pozwalają czytać notatki przy udziale czopków, nie wybielając rodopsyny.'
  - question: 'Wychodzisz na obserwację i widzisz na niebie dwa bardzo jasne obiekty: obiekt X wyraźnie migocze, a obiekt Y świeci równym, spokojnym blaskiem. Która interpretacja fizyczna jest poprawna?'
    options:
      - text: 'Obiekt X to najprawdopodobniej gwiazda (punktowe źródło uginane przez turbulencje powietrza), a obiekt Y to planeta (niewielka tarcza kątowa uśrednia zaburzenia atmosfery).'
        correct: true
      - text: 'Obiekt X to planeta, która włącza i wyłącza swoje światło podczas obrotu wokół osi.'
        feedback: 'Planety nie mają własnego światła – odbijają światło Słońca i świecą znacznie spokojniej niż gwiazdy.'
      - text: 'Obiekt Y musi być gwiazdą, ponieważ gwiazdy są znacznie większe od planet, więc ich światło nigdy nie migocze.'
        feedback: 'Gwiazdy są fizycznie ogromne, ale leżą biliony razy dalej niż planety, więc ich rozmiar kątowy na naszym niebie jest praktycznie punktowy.'
      - text: 'Obiekt X to Międzynarodowa Stacja Kosmiczna, ponieważ satelity zawsze migają światłami pozycyjnymi.'
        feedback: 'Światłami pozycyjnymi migają samoloty, natomiast ISS świeci stałym, odbitym światłem słonecznym i szybko przesuwa się po niebie.'
    explanation: 'Migotanie gwiazd (scyntylacja) wynika z przechodzenia światła ze źródła niemal punktowego przez zmienne, turbulentne warstwy atmosfery. Planety mają niezerowy rozmiar kątowy, przez co wahania obrazu różnych fragmentów tarczy wzajemnie się uśredniają.'
  - question: 'Która zmiana w oświetleniu ulicznym najsilniej ograniczy zanieczyszczenie nieba światłem (łunę miejską) i jednocześnie lepiej ochroni rytm dobowy mieszkańców?'
    options:
      - text: 'Zastąpienie opraw kulistych chłodnymi reflektorami LED o temperaturze barwowej $6\,500\text{ K}$ skierowanymi pod kątem $45^\circ$ w górę.'
        feedback: 'Świecenie w górę oraz wysoka zawartość niebieskiego światła ($6\,500\text{ K}$) drastycznie zwiększają rozpraszanie Rayleigha i hamują wydzielanie melatoniny.'
      - text: 'Zastosowanie opraw w pełni osłoniętych od góry (świecących wyłącznie w dół), o ciepłej barwie poniżej $3\,000\text{ K}$, ze ściemnianiem w późnych godzinach nocnych.'
        correct: true
      - text: 'Pomalowanie chodników na czarno, aby pochłaniały mniej światła odbitego, przy pozostawieniu lamp świecących we wszystkie strony.'
        feedback: 'Nawet ciemny chodnik nie pomoże, jeśli sama lampa wysyła połowę światła bezpośrednio w niebo.'
      - text: 'Zwiększenie mocy wszystkich lamp o $50\%$, aby skrócić czas adaptacji oczu przechodniów.'
        feedback: 'Większa moc oświetlenia nasila olśnienie, marnuje energię elektryczną i zwiększa łunę nad miastem.'
    explanation: 'Oprawy kierunkowe ($\text{ULOR} = 0\%$) eliminują bezpośrednią emisję fotonów w atmosferę, a ciepła barwa ($< 3\,000\text{ K}$) ogranicza udział fal niebieskich najsilniej ulegających rozpraszaniu Rayleigha ($I \propto 1/\lambda^4$) i najmocniej hamujących wydzielanie melatoniny przez pobudzenie melanopsyny.'
  - question: 'W ramach projektu nauki obywatelskiej CREDO uczestnik zakleja czarną taśmą obiektyw smartfona i uruchamia aplikację na całą noc. Co tak naprawdę rejestruje wtedy matryca aparatu?'
    options:
      - text: 'Światło odległych galaktyk przenikające przez czarną taśmę.'
        feedback: 'Światło widzialne zostaje całkowicie zatrzymane przez czarną taśmę – właśnie po to ją przyklejamy, aby uzyskać idealnie ciemne tło.'
      - text: 'Przelot przenikliwych cząstek wtórnego promieniowania kosmicznego (np. mionów), które wybijają ładunek elektryczny w pikselach krzemowej matrycy.'
        correct: true
      - text: 'Fale dźwiękowe wytwarzane przez meteory spalające się w górnej atmosferze.'
        feedback: 'Matryca aparatu CMOS jest detektorem promieniowania i cząstek jonizujących, nie mikrofonem.'
      - text: 'Spadki jasności gwiazd podczas tranzytów egzoplanet.'
        feedback: 'Tranzyty egzoplanet bada się na danych z teleskopów kosmicznych, np. w projekcie Planet Hunters TESS.'
    explanation: 'Zaklejony obiektyw blokuje zwykłe światło, ale przenikliwe cząstki wtórne (np. miony powstające po zderzeniu wysokoenergetycznego promieniowania kosmicznego z atmosferą) bez trudu przechodzą przez taśmę i pozostawiają na matrycy CMOS jasne piksele lub smugi.'
```

## Podsumowanie

- **Adaptacja do ciemności** trwa 20–30 minut, bo tyle czasu potrzebują pręciki na regenerację rodopsyny. Słaba **czerwona latarka** ($\lambda \approx 650\text{–}700\text{ nm}$) pozwala czytać mapy bez niszczenia adaptacji, natomiast biały ekran smartfona natychmiast ją przerywa.
- **Rzetelna obserwacja nieba** wymaga orientacji (Gwiazda Polarna, fazy Księżyca, różnica między migoczącą gwiazdą a spokojnym blaskiem planety) oraz systematycznego zapisu warunków i zjawisk w dzienniku obserwacji.
- **Zanieczyszczenie światłem** wynika z rozpraszania sztucznych fotonów w atmosferze – szczególnie silnego dla krótkich fal niebieskich w **rozpraszaniu Rayleigha** ($I \propto 1/\lambda^4$) oraz na pyle i parze wodnej w **rozpraszaniu Mie**.
- **Skuteczna ochrona nocnego nieba i zdrowia** (melatoniny oraz owadów nocnych) opiera się na oprawach świecących wyłącznie w dół (*full cut-off*), ciepłej barwie poniżej $3\,000\text{ K}$ oraz czujnikach ruchu i ściemnianiu nocnym.
- **Nauka obywatelska** (*citizen science*) – m.in. **Globe at Night**, **Galaxy Zoo**, **Planet Hunters TESS** i polski projekt **CREDO** – pozwala każdemu wnieść realny wkład w badania astronomiczne i fizyczne.
