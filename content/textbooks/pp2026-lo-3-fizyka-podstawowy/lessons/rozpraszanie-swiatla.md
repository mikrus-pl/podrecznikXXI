---
title: "Rozpraszanie światła: dlaczego niebo jest niebieskie, a zachód Słońca czerwony?"
requirements: ["IX.9.b"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, na czym polega rozpraszanie światła w ośrodku, na poziomie drgających elektronów,
  - przeprowadzisz doświadczenie pokazujące rozpraszanie światła w wodzie z odrobiną mleka i opiszesz jego wynik,
  - wyjaśnisz barwę nieba, zachodzącego Słońca i chmur,
  - porównasz rozpraszanie światła o różnych długościach fali na małych i dużych drobinach.
keywords: [rozpraszanie światła, rozpraszanie Rayleigha, barwa nieba, zachód Słońca, chmury, drobiny, długość fali, akwarium z mlekiem]
---

## Smuga światła w ciemnym pokoju

W zakurzonym pokoju promień słońca wpadający przez szparę w zasłonach widać jako jasną smugę. Wiązka lasera w czystym powietrzu jest prawie niewidoczna – widać tylko plamkę na ścianie. Ale we mgle albo w dymie na koncercie wiązki świateł scenicznych widać na całej długości.

Przecież światło wiązki biegnie przed siebie, a nie w stronę Twoich oczu. Skoro widzisz je z boku, coś musi kierować jego część w bok. To coś to drobiny – pyłki, kropelki, a nawet pojedyncze cząsteczki powietrza. Zjawisko nazywamy **rozpraszaniem światła**. Ono też barwi niebo na niebiesko, a zachodzące Słońce na czerwono.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z wcześniejszych lekcji.
tabs:
  - label: Światło białe to mieszanina barw
    text: 'Światło białe składa się z fal o różnych długościach: od fioletu (ok. 400 nm) przez niebieski, zielony i żółty do czerwieni (ok. 700 nm).'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/dyfrakcja-i-interferencja-swiatla
    linkLabel: Wróć do lekcji o dyfrakcji i widmie światła
  - label: Co drga w świetle
    text: 'Światło to fala elektromagnetyczna. Jej pole elektryczne działa na elektrony w materii i kołysze nimi w rytmie fali.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/polaryzacja-swiatla
    linkLabel: Wróć do lekcji o polaryzacji światła
```

## Jak drobina rozprasza światło?

```steps
title: Rozpraszanie krok po kroku
steps:
  - title: Fala dociera do drobiny
    text: 'Światło to drgające pole elektryczne. Gdy fala dociera do cząsteczki albo drobiny pyłu, pole działa na jej elektrony.'
  - title: Elektrony zaczynają drgać
    text: 'Elektrony kołyszą się w rytmie fali – tyle razy na sekundę, ile wynosi częstotliwość światła.'
  - title: Drgający elektron sam świeci
    text: 'Każdy drgający ładunek wysyła falę elektromagnetyczną. Elektron w drobinie wysyła więc światło o tej samej barwie – ale na różne strony, nie tylko do przodu.'
  - title: Wiązka słabnie, a z boku ją widać
    text: 'Część energii wiązki zostaje wysłana w bok. Dlatego wiązkę widać z boku, a dalej biegnie już słabsza wiązka.'
  - title: Krótsza fala – silniejsze rozpraszanie
    text: 'Elektrony w cząsteczce są związane z atomem jak ciężarek na sztywnej sprężynce. Im większa częstotliwość światła, tym szybciej i silniej drgają. A drgający ładunek promieniuje tym mocniej, im szybciej drga. Dlatego niebieskie światło rozprasza się dużo silniej niż czerwone.'
done: Rozumiem
```

Dla drobin dużo mniejszych od długości fali – takich jak cząsteczki azotu i tlenu w powietrzu – rozpraszanie rośnie bardzo szybko, gdy fala się skraca: odwrotnie proporcjonalnie do **czwartej potęgi** długości fali. Opisał to w XIX wieku lord Rayleigh, dlatego mówimy o **rozpraszaniu Rayleigha**.

```derivation
title: Ile razy silniej rozprasza się światło niebieskie?
task: '\lambda_{\text{nieb}} = 450\ \text{nm},\quad \lambda_{\text{czerw}} = 700\ \text{nm}'
idea: 'Rozpraszanie jest odwrotnie proporcjonalne do $\lambda^4$, więc stosunek natężeń światła rozproszonego to stosunek długości fal podniesiony do czwartej potęgi – z długością fali czerwieni w liczniku.'
steps:
  - eq: '\frac{I_{\text{nieb}}}{I_{\text{czerw}}} = \left(\frac{700\ \text{nm}}{450\ \text{nm}}\right)^4'
    op: 'Liczymy: $\frac{700}{450} \approx 1{,}56$'
  - eq: '\frac{I_{\text{nieb}}}{I_{\text{czerw}}} \approx 1{,}56^4 \approx 5{,}9'
final: '\frac{I_{\text{nieb}}}{I_{\text{czerw}}} \approx 6'
result: 'Cząsteczki powietrza rozpraszają światło niebieskie około **6 razy** silniej niż czerwone.'
```

```callout
kind: definicja
title: Rozpraszanie światła
text: '**Rozpraszanie światła** to zmiana kierunku części światła przez drobiny ośrodka (cząsteczki, kropelki, pyłki): pole elektryczne fali wprawia w drgania elektrony drobiny, a one wysyłają światło na różne strony. **Drobiny dużo mniejsze od długości fali** (cząsteczki gazów) rozpraszają światło krótkofalowe (niebieskie) znacznie silniej niż długofalowe (czerwone). **Drobiny duże** (kropelki wody w chmurze, tłuszczu w mleku) rozpraszają wszystkie barwy podobnie, więc rozproszone światło jest białe.'
```

## Doświadczenie: zachód Słońca w akwarium

**Problem badawczy.** Czy drobne cząstki zawieszone w wodzie rozpraszają światło o różnych barwach jednakowo?

**Hipoteza.** Drobne cząstki rozpraszają światło niebieskie silniej niż czerwone. Z boku wiązka będzie więc niebieskawa, a światło, które przejdzie przez całe akwarium, będzie żółte albo pomarańczowe.

**Potrzebne:** akwarium albo duży prostokątny słoik, woda, mleko (najlepiej odtłuszczone) i łyżeczka, silna latarka ze zwykłym białym światłem, biała kartka jako ekran, zaciemniony pokój. Dodatkowo: filtr polaryzacyjny albo okulary polaryzacyjne.

Zanim zaczniesz, zobacz w scenie, czego się spodziewać.

```scene
model: fizyka/rozpraszanie-swiatla
title: Wiązka światła w wodzie z mlekiem
caption: 'Widok z boku. Paski u góry pokazują, jaka część światła czerwonego, zielonego i niebieskiego przechodzi przez całe akwarium. Model pomija rozpraszanie wielokrotne: przy dużej ilości mleka prawdziwa woda robi się po prostu mlecznobiała.'
height: 440
params: { tryb: akwarium }
controls:
  - { id: mleko, label: Ilość mleka, type: slider, min: 0, max: 100, step: 5, value: 0 }
steps:
  - title: Czysta woda
    text: 'Wiązka latarki przechodzi przez czystą wodę. Z boku jej prawie nie widać, a na ekranie powstaje biała plamka.'
    state: { mleko: 0 }
  - title: Odrobina mleka
    text: 'W wodzie unoszą się teraz drobniutkie cząstki mleka. Z boku widać wiązkę jako niebieskawą poświatę – w bok rozprasza się najwięcej światła niebieskiego.'
    focus: poswiata
    state: { mleko: 15 }
  - title: Czego brakuje w wiązce?
    text: 'Skoro niebieskie światło rozprasza się w bok, w wiązce biegnącej dalej zostaje go coraz mniej. Plamka na ekranie robi się żółtawa.'
    focus: ekran
    state: { mleko: 30 }
  - title: Więcej mleka
    text: 'Przy wejściu do akwarium poświata jest niebieskawa, dalej – żółtawa: niebieskiego światła w wiązce już tam brakuje. Plamka na ekranie jest pomarańczowa jak zachodzące Słońce.'
    state: { mleko: 60 }
  - title: Twoja kolej
    text: 'Zmieniaj ilość mleka i obserwuj paski. Które światło najszybciej znika z wiązki? Które dociera do ekranu najdłużej?'
    state: { mleko: 40 }
parts:
  - id: latarka
    name: Latarka
    text: 'Źródło białego światła – mieszaniny wszystkich barw.'
  - id: akwarium
    name: Akwarium z wodą
    text: 'Ośrodek, w którym biegnie wiązka. Czysta woda prawie nie rozprasza światła.'
  - id: drobinki
    name: Cząstki mleka
    text: 'Drobniutkie cząstki białka i tłuszczu. Najmniejsze z nich rozpraszają światło niebieskie silniej niż czerwone.'
  - id: wiazka
    name: Wiązka światła
    text: 'Po drodze traci światło rozproszone w bok – najwięcej niebieskiego.'
  - id: poswiata
    name: Światło rozproszone w bok
    text: 'To ono wpada do oka patrzącego z boku. Przy wejściu do akwarium jest niebieskawe.'
  - id: ekran
    name: Ekran
    text: 'Biała kartka za akwarium. Plamka pokazuje barwę światła, które przeszło przez całe akwarium.'
  - id: oko
    name: Oko z boku
    text: 'Widzi tylko światło rozproszone – to, które wiązka wysłała w bok.'
```

```steps
title: Przebieg doświadczenia
steps:
  - title: Czysta woda
    text: 'Napełnij akwarium wodą i zaciemnij pokój. Poświeć latarką przez akwarium na kartkę. Popatrz na wiązkę z boku i na plamkę na kartce. Zapisz, co widzisz.'
  - title: Kilka kropel mleka
    text: 'Dodaj kilka kropel mleka na każdy litr wody i wymieszaj. Znów popatrz z boku i na plamkę.'
  - title: Stopniowo więcej
    text: 'Dodawaj mleko po trochu i za każdym razem notuj barwę wiązki z boku (przy wejściu i dalej) oraz barwę plamki.'
  - title: Z filtrem polaryzacyjnym
    text: 'Popatrz na wiązkę z boku przez filtr polaryzacyjny i obracaj go. Jasność wiązki zmienia się – światło rozproszone w bok jest spolaryzowane.'
  - title: Obserwacje
    text: 'Z boku wiązka jest niebieskawa, zwłaszcza blisko latarki. Plamka na kartce zmienia się z białej w żółtą i pomarańczową, gdy mleka przybywa.'
  - title: Wniosek
    text: 'Drobne cząstki rozpraszają światło niebieskie silniej niż czerwone. Światło rozproszone jest niebieskawe, a światło, które przeszło przez ośrodek, traci niebieski i robi się pomarańczowe.'
done: Gotowe
```

**Co, jeśli wynik wyjdzie inaczej?** Gdy dodasz za dużo mleka, cała woda zrobi się mlecznobiała: światło rozprasza się wtedy wiele razy, a duże kropelki tłuszczu rozpraszają wszystkie barwy jednakowo. Wylej część wody i dolej czystej. Gdy latarka świeci żółtawo, efekt jest słabszy – użyj latarki z białym światłem. Mleko możesz zastąpić szczyptą mleka w proszku rozpuszczonego w wodzie.

## Niebo i zachód Słońca

Atmosfera działa jak ogromne akwarium. Cząsteczki azotu i tlenu są ponad tysiąc razy mniejsze od długości fali światła, więc rozpraszają przede wszystkim światło niebieskie. To rozproszone światło dociera do nas z każdego miejsca nieba – dlatego całe niebo jest niebieskie.

Dlaczego niebo nie jest fioletowe, skoro fiolet rozprasza się jeszcze silniej? W świetle słonecznym jest mniej fioletu niż niebieskiego, a nasze oczy są na fiolet dużo mniej czułe. Mieszanina, która wpada do oka, wygląda więc na błękitną.

```scene
model: fizyka/rozpraszanie-swiatla
title: Słońce wysoko i nisko nad horyzontem
caption: 'Warstwa powietrza na rysunku jest płaska i ogromnie pogrubiona. Droga światła liczona jest dla prawdziwej, kulistej Ziemi. Barwy są przybliżone – model uwzględnia tylko rozpraszanie na cząsteczkach powietrza, bez pyłu i pary wodnej.'
height: 440
markers: false
params: { tryb: niebo }
controls:
  - { id: slonce, label: Wysokość Słońca, type: slider, min: 0, max: 90, step: 1, value: 60, unit: "°" }
steps:
  - title: Słońce wysoko
    text: 'W południe światło Słońca przechodzi przez stosunkowo cienką warstwę powietrza. Rozprasza się tylko niewielka część niebieskiego światła. Tarcza Słońca jest prawie biała.'
    state: { slonce: 60 }
  - title: Skąd światło nieba?
    text: 'Niebieskie światło rozproszone przez cząsteczki powietrza biegnie na wszystkie strony. Część trafia do oka z każdego kierunku – patrzysz w niebo i widzisz błękit.'
    focus: rozpraszanie
    state: { slonce: 60 }
  - title: Słońce nisko
    text: 'Gdy Słońce jest 10° nad horyzontem, jego światło biegnie w powietrzu około 45 km – pięć razy dłużej niż przy Słońcu wysoko na niebie. Po drodze traci dużo niebieskiego.'
    focus: slonce
    state: { slonce: 10 }
  - title: Zachód Słońca
    text: 'Przy samym horyzoncie droga w powietrzu ma około 320 km. Niebieskie i zielone światło prawie w całości rozproszyło się po drodze. Dociera głównie czerwone i pomarańczowe – tarcza i niebo wokół niej są czerwone.'
    focus: slonce
    state: { slonce: 0 }
  - title: Twoja kolej
    text: 'Przesuwaj Słońce i obserwuj paski. Przy jakiej wysokości Słońca dociera do nas mniej niż połowa niebieskiego światła?'
    state: { slonce: 40 }
parts:
  - id: slonce
    name: Słońce
    text: 'Wysyła białe światło. Jego barwa na niebie zależy od tego, ile niebieskiego straciło po drodze.'
  - id: atmosfera
    name: Warstwa powietrza
    text: 'Cząsteczki azotu i tlenu, które rozpraszają światło. Na rysunku jest ogromnie pogrubiona.'
  - id: droga
    name: Droga światła w powietrzu
    text: 'Im niżej Słońce, tym dłuższa – i tym więcej niebieskiego światła rozprasza się po drodze.'
  - id: rozpraszanie
    name: Światło rozproszone
    text: 'Głównie niebieskie. Dociera do oka z całego nieba.'
  - id: obserwator
    name: Obserwator
    text: 'Widzi tarczę Słońca (światło, które przeszło) i błękitne niebo (światło rozproszone).'
  - id: niebo
    name: Niebo
    text: 'Jego barwa to barwa światła rozproszonego.'
```

Prawdziwe zachody Słońca bywają jeszcze bardziej czerwone niż w modelu. W dolnych warstwach powietrza unosi się pył, dym i kropelki wody, które też rozpraszają światło.

## Białe chmury i czarne niebo na Księżycu

- **Chmury są białe**, bo tworzą je kropelki wody kilkadziesiąt razy większe od długości fali światła. Takie duże drobiny rozpraszają wszystkie barwy podobnie. Gruba chmura jest szara od spodu, bo przez nią przechodzi mało światła.
- **Mleko jest białe** z podobnego powodu – jest w nim bardzo dużo kropelek tłuszczu i cząstek białka, a światło rozprasza się w nim wiele razy.
- **Na Księżycu niebo jest czarne** nawet w dzień. Nie ma tam powietrza, więc nic nie rozprasza światła – widać tylko oślepiającą tarczę Słońca i gwiazdy.
- **Na Marsie** dzienne niebo jest żółtobrązowe, bo w rzadkiej atmosferze unosi się drobny pył. Pył rozprasza światło inaczej niż cząsteczki gazu – zachody Słońca na Marsie są niebieskawe.
- **Światło nieba jest częściowo spolaryzowane**, najsilniej pod kątem prostym do kierunku Słońca. Dlatego filtr polaryzacyjny w aparacie przyciemnia niebo na zdjęciach, a pszczoły orientują się według polaryzacji światła nieba.

## Zadania

```reveal
title: Zadanie 1 – fiolet i czerwień
prompt: 'Ile razy silniej cząsteczki powietrza rozpraszają światło fioletowe o długości fali 400 nm niż czerwone o długości fali 700 nm?'
hint: 'Rozpraszanie jest odwrotnie proporcjonalne do czwartej potęgi długości fali.'
steps:
  - eq: '\frac{I_{\text{fiol}}}{I_{\text{czerw}}} = \left(\frac{700}{400}\right)^4 = 1{,}75^4'
    op: 'Liczymy: $1{,}75^2 \approx 3{,}06$'
  - eq: '1{,}75^4 \approx 3{,}06^2 \approx 9{,}4'
final: '\frac{I_{\text{fiol}}}{I_{\text{czerw}}} \approx 9{,}4'
result: 'Światło fioletowe rozprasza się ponad 9 razy silniej niż czerwone.'
```

```reveal
title: Zadanie 2 – laser we mgle
prompt: 'Dlaczego wiązkę lasera w czystym powietrzu ledwo widać z boku, a we mgle widać ją na całej długości? Jakiej barwy jest światło rozproszone we mgle przez czerwony laser?'
hint: 'Pomyśl, co musi się stać, żeby światło wiązki trafiło do oka z boku. Laser świeci tylko jedną barwą.'
answer: 'Z boku widzimy wiązkę tylko dzięki światłu rozproszonemu. W czystym powietrzu rozpraszają je wyłącznie cząsteczki gazów – słabo, zwłaszcza światło czerwone. We mgle unoszą się kropelki wody, które rozpraszają bardzo dużo światła na różne strony. Rozpraszanie nie zmienia barwy światła: drgające elektrony wysyłają falę o tej samej częstotliwości, którą zostały pobudzone. Światło rozproszone z czerwonego lasera jest więc czerwone.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego bezchmurne niebo w dzień jest niebieskie?'
    options:
      - text: 'Cząsteczki powietrza rozpraszają światło niebieskie znacznie silniej niż czerwone, a rozproszone światło dociera do nas z całego nieba.'
        correct: true
      - text: 'Powietrze pochłania wszystkie barwy oprócz niebieskiej.'
        feedback: 'Powietrze prawie nie pochłania światła widzialnego. Niebieskie światło nie jest „zostawiane”, tylko rozpraszane na boki.'
      - text: 'Niebo odbija barwę oceanów.'
        feedback: 'Niebo jest niebieskie także nad pustyniami i lądami. To raczej woda w morzu częściowo odbija błękit nieba.'
      - text: 'Słońce świeci głównie światłem niebieskim.'
        feedback: 'Światło słoneczne jest prawie białe. Gdyby było niebieskie, tarcza Słońca też wyglądałaby na niebieską.'
  - question: 'Dlaczego zachodzące Słońce jest czerwone?'
    options:
      - text: 'Jego światło biegnie przez bardzo grubą warstwę powietrza i po drodze traci prawie całe światło niebieskie i zielone.'
        correct: true
      - text: 'Wieczorem Słońce ochładza się i świeci czerwono.'
        feedback: 'Temperatura powierzchni Słońca nie zmienia się w ciągu doby. Zmienia się droga jego światła w powietrzu.'
      - text: 'Wieczorem Słońce jest dalej od Ziemi.'
        feedback: 'Odległość Słońca od Ziemi w ciągu doby prawie się nie zmienia, a nawet gdyby – nie zmieniłaby barwy jego światła.'
      - text: 'Światło czerwone rozprasza się najsilniej i dociera z całego nieba.'
        feedback: 'Jest odwrotnie: czerwone rozprasza się najsłabiej, dlatego najłatwiej przechodzi przez długą drogę w powietrzu.'
  - question: 'Gdyby w akwarium zamiast drobniutkich cząstek unosiły się duże kropelki (jak w chmurze), jakiej barwy byłaby plamka na ekranie?'
    options:
      - text: 'Biała albo szarawa – duże kropelki rozpraszają wszystkie barwy podobnie.'
        correct: true
      - text: 'Pomarańczowa, tak samo jak przy drobnych cząstkach.'
        feedback: 'Pomarańczowa plamka powstaje, gdy z wiązki ubywa głównie niebieskiego. Duże kropelki zabierają wszystkie barwy po równo.'
      - text: 'Niebieska.'
        feedback: 'Niebieska mogłaby być raczej poświata z boku przy drobnych cząstkach. Duże kropelki nie wyróżniają żadnej barwy.'
  - question: 'Jakie niebo widzi astronauta stojący w dzień na Księżycu?'
    options:
      - text: 'Czarne, z jasną tarczą Słońca i gwiazdami.'
        correct: true
      - text: 'Niebieskie, jak na Ziemi.'
        feedback: 'Na Księżycu nie ma powietrza, które mogłoby rozpraszać światło.'
      - text: 'Czerwone, bo światło Słońca jest tam silniejsze.'
        feedback: 'Barwę nieba tworzy światło rozproszone. Bez atmosfery nie ma czego rozpraszać.'
  - question: 'Długość fali zmalała 2 razy. Ile razy silniej cząsteczki powietrza rozpraszają takie światło?'
    options:
      - text: '16 razy'
        correct: true
      - text: '2 razy'
        feedback: 'Rozpraszanie jest odwrotnie proporcjonalne do czwartej potęgi długości fali, a nie do jej pierwszej potęgi.'
      - text: '4 razy'
        feedback: 'To byłoby $2^2$. Tu liczy się czwarta potęga: $2^4 = 16$.'
      - text: '8 razy'
        feedback: 'To byłoby $2^3$. Tu liczy się czwarta potęga: $2^4 = 16$.'
```

## Podsumowanie

- **Rozpraszanie światła** polega na tym, że pole elektryczne fali kołysze elektronami w drobinach ośrodka, a one wysyłają światło na różne strony. Dzięki temu widać wiązkę z boku, a sama wiązka po drodze słabnie.
- Drobiny dużo mniejsze od długości fali (cząsteczki powietrza) rozpraszają światło tym silniej, im krótsza fala ($\propto \frac{1}{\lambda^4}$) – niebieskie około 6 razy silniej niż czerwone.
- W doświadczeniu z wodą i odrobiną mleka wiązka z boku jest niebieskawa, a światło, które przeszło przez akwarium, robi się żółte i pomarańczowe.
- Niebo jest niebieskie, bo widzimy światło rozproszone przez powietrze. Zachodzące Słońce jest czerwone, bo jego światło przechodzi przez grubą warstwę powietrza i traci po drodze niebieski.
- Duże drobiny (kropelki w chmurach, tłuszcz w mleku) rozpraszają wszystkie barwy podobnie – dlatego chmury i mleko są białe.
