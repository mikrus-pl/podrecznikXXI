---
title: Dziesięć cyfr i system dziesiątkowy
requirements: ["kl4-6.1.1"]
minutes: 45
status: szkic
goals:
  - zobaczysz, że dziesięć jedności to dziesiątka, a dziesięć dziesiątek to setka,
  - odróżnisz cyfrę od liczby,
  - odczytasz, ile jest warta cyfra stojąca na danym miejscu.
keywords: [cyfra, liczba, jedności, dziesiątki, setki, tysiące, system dziesiątkowy, wartość cyfry]
---

## Cukierki w torebkach

W cukierni na stole leży góra cukierków. Trzeba je policzyć. Liczenie po jednym trwa bardzo długo i łatwo się pomylić. Cukiernicy mają na to sposób.

```steps
title: Jak policzyć górę cukierków?
steps:
  - icon: 🍬
    text: 'Bierzemy cukierki po kolei i wkładamy je do torebki. Gdy w torebce jest **10** cukierków, zamykamy ją.'
  - icon: 🛍️
    text: 'Pełna torebka to **dziesiątka**. Zamiast dziesięciu cukierków mamy jedną torebkę.'
  - icon: 📦
    text: 'Gdy uzbiera się **10 torebek**, wkładamy je do pudełka. W pudełku jest 10 razy po 10, czyli **100** cukierków — **setka**.'
  - text: 'Na stole zostały 2 pudełka, 4 torebki i 7 luźnych cukierków. Teraz liczenie jest łatwe: to **247** cukierków.'
  - title: Wniosek
    text: 'Dziesięć rzeczy jednego rodzaju zamieniamy na jedną rzecz „większą”. Na tym pomyśle opiera się nasz sposób zapisywania liczb.'
done: Rozumiem!
```

## Cyfry i liczby

Do zapisywania liczb używamy tylko dziesięciu znaków. To **cyfry**: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

Z cyfr składamy **liczby** — tak jak z liter składamy słowa. Liczba 7 ma jedną cyfrę, liczba 247 ma trzy cyfry, a liczba 2026 — cztery.

```callout
kind: definicja
title: Cyfra a liczba
text: '**Cyfra** to znak (jeden z dziesięciu: 0–9). **Liczba** mówi, ile czegoś jest. Liczbę zapisujemy za pomocą jednej albo kilku cyfr.'
```

## Kostka, słupek, płytka, sześcian

Zamiast cukierków weźmy klocki. Klikaj „Dalej” i patrz, co dzieje się z klockami. Gdy przewodnik się skończy, przesuwaj suwaki i buduj własne liczby.

```scene
model: matematyka/klocki-dziesiatkowe
title: Klocki dziesiątkowe
caption: Przejdź przewodnik, a potem buduj liczby suwakami. Przełącznik „Dokładaj po jednej kostce” pokazuje wymianę 10 → 1.
height: 480
controls:
  - { id: tysiace, label: Tysiące, type: slider, min: 0, max: 9, value: 0 }
  - { id: setki, label: Setki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiatki, label: Dziesiątki, type: slider, min: 0, max: 9, value: 0 }
  - { id: jednosci, label: Jedności, type: slider, min: 0, max: 9, value: 1 }
  - { id: licz, label: Dokładaj po jednej kostce, type: toggle }
  - { id: rozklad, label: Rozkład na sumę, type: toggle }
steps:
  - title: Kostka
    text: 'Ta mała żółta kostka oznacza **1** — jedną **jedność**. Kostki układamy w prawej kolumnie.'
    focus: jednosci
    state: { tysiace: 0, setki: 0, dziesiatki: 0, jednosci: 1, licz: false }
  - title: Dokładamy kostki
    text: 'Dokładamy kostki po jednej: 7, 8, 9… Patrz uważnie, co się stanie, gdy kostek będzie **dziesięć**.'
    camera: [3.1, 3.2, 5.4]
    target: [2.6, 0.5, 0]
    state: { tysiace: 0, setki: 0, dziesiatki: 0, jednosci: 7, licz: true }
  - title: Słupek — dziesiątka
    text: 'Dziesięć kostek ustawiło się jedna na drugiej i połączyło w **słupek**. Słupek to **dziesiątka**: 10 jedności = 1 dziesiątka.'
    focus: dziesiatki
    state: { tysiace: 0, setki: 0, dziesiatki: 1, jednosci: 0, licz: false }
  - title: Dziewięćdziesiąt dziewięć i jeszcze jeden
    text: 'Mamy 9 słupków i 9 kostek, czyli 99. Dokładamy jedną kostkę. Najpierw powstanie dziesiąty słupek, a potem…'
    state: { tysiace: 0, setki: 0, dziesiatki: 9, jednosci: 9, licz: true }
  - title: Płytka — setka
    text: 'Dziesięć słupków połączyło się w **płytkę**. Płytka to **setka**: 10 dziesiątek = 1 setka. W płytce jest 100 kostek.'
    focus: setki
    state: { tysiace: 0, setki: 1, dziesiatki: 0, jednosci: 0, licz: false }
  - title: Wielka wymiana
    text: '999 to 9 płytek, 9 słupków i 9 kostek. Co się stanie, gdy dołożymy jeszcze jedną kostkę? Patrz do samego końca!'
    state: { tysiace: 0, setki: 9, dziesiatki: 9, jednosci: 9, licz: true }
  - title: Sześcian — tysiąc
    text: 'Dziesięć płytek ułożyło się w **sześcian**. To **tysiąc**: 10 setek = 1 tysiąc. W sześcianie jest aż 1000 małych kostek.'
    focus: tysiace
    state: { tysiace: 1, setki: 0, dziesiatki: 0, jednosci: 0, licz: false }
  - title: Kolumny to cyfry
    text: 'Klocki leżą w kolumnach: tysiące, setki, dziesiątki, jedności. Liczby klocków w kolumnach to kolejne **cyfry** liczby. Tu: 1 tysiąc, 2 setki, 3 dziesiątki i 5 jedności — liczba **1235**.'
    state: { tysiace: 1, setki: 2, dziesiatki: 3, jednosci: 5, licz: false, rozklad: true }
parts:
  - id: jednosci
    name: Kostka — jedność
    text: 'Najmniejszy klocek. Oznacza **1**. Kostki stoją w kolumnie **jedności** — ich liczba to ostatnia cyfra liczby.'
  - id: dziesiatki
    name: Słupek — dziesiątka
    text: 'Słupek to **10 kostek** sklejonych w jeden klocek. Liczba słupków to cyfra **dziesiątek**.'
  - id: setki
    name: Płytka — setka
    text: 'Płytka to **10 słupków**, czyli **100 kostek**. Liczba płytek to cyfra **setek**.'
  - id: tysiace
    name: Sześcian — tysiąc
    text: 'Sześcian to **10 płytek**, czyli **1000 kostek**. Liczba sześcianów to cyfra **tysięcy**.'
```

```callout
kind: zapamietaj
title: Dziesięć za jeden
text: '10 jedności = 1 dziesiątka · 10 dziesiątek = 1 setka · 10 setek = 1 tysiąc. Każdy następny rząd jest **10 razy** większy od poprzedniego.'
```

## Ta sama cyfra, różne wartości

```steps
title: Trzy trójki
steps:
  - text: 'Spójrz na liczbę **333**. Wszystkie jej cyfry są takie same — to trójki.'
  - text: 'Ostatnia trójka stoi na miejscu **jedności**. Oznacza 3 kostki, czyli **3**.'
  - text: 'Środkowa trójka stoi na miejscu **dziesiątek**. Oznacza 3 słupki, czyli **30**.'
  - text: 'Pierwsza trójka stoi na miejscu **setek**. Oznacza 3 płytki, czyli **300**.'
  - title: Wniosek
    text: '333 = 300 + 30 + 3. Ta sama cyfra jest warta tym więcej, im bardziej na lewo stoi. Jedno miejsce w lewo — **10 razy** więcej.'
```

```callout
kind: definicja
title: System dziesiątkowy
text: 'Nasz sposób zapisywania liczb to **system dziesiątkowy**: 10 jednostek jednego rzędu tworzy 1 jednostkę następnego rzędu. Jest to też system **pozycyjny** — wartość cyfry zależy od miejsca (pozycji), na którym stoi.'
```

Miejsca cyfr nazywamy **rzędami**. Tak wygląda liczba 2305 rozpisana na rzędy:

| | tysiące | setki | dziesiątki | jedności |
|---|:---:|:---:|:---:|:---:|
| cyfra | 2 | 3 | 0 | 5 |
| wartość | 2000 | 300 | 0 | 5 |

Czyli $2305 = 2000 + 300 + 5$. Taki zapis to **rozkład liczby na sumę**. Włącz w scenie przełącznik „Rozkład na sumę” i sprawdź kilka własnych liczb.

## Zero pilnuje miejsca

W liczbie 2305 nie ma żadnych dziesiątek. Kolumna dziesiątek jest pusta, więc piszemy w niej **0**.

Bez zera pomylilibyśmy liczby: 305 i 35 to zupełnie co innego. W 305 są 3 setki, a w 35 — tylko 3 dziesiątki.

```callout
kind: uwaga
text: 'Cyfra **0** w środku albo na końcu liczby mówi: „w tym rzędzie nic nie ma”. Nie wolno jej pominąć: 305 ≠ 35, a 2050 ≠ 205.'
```

## Twoja kolej

```match
title: Połącz liczbę z jej rozkładem
pairs:
  - { left: '2305', right: '2000 + 300 + 5' }
  - { left: '2350', right: '2000 + 300 + 50' }
  - { left: '3025', right: '3000 + 20 + 5' }
  - { left: '3205', right: '3000 + 200 + 5' }
```

```reveal
title: Zadanie 1
prompt: Ola ma 74 kostki. Ile słupków-dziesiątek może z nich zbudować? Ile kostek zostanie luzem?
hint: Ile razy po 10 kostek mieści się w 74?
answer: 'Ola zbuduje **7 słupków** (to 70 kostek) i zostaną jej **4 kostki**. Dlatego w liczbie 74 cyfra dziesiątek to 7, a cyfra jedności to 4.'
```

```reveal
title: Zadanie 2 — wyzwanie
prompt: Z cyfr 4, 0 i 7 (każdej użyj raz) ułóż największą i najmniejszą liczbę trzycyfrową.
hint: Największa cyfra powinna stać w rzędzie, który jest wart najwięcej. A czy liczba może zaczynać się od zera?
answer: 'Największa to **740** — siódemka na miejscu setek. Najmniejsza to **407**. Zapis 047 to tak naprawdę 47, czyli liczba dwucyfrowa — zapis liczby nie zaczyna się od zera.'
```

## Sprawdź się

```quiz
title: Pięć pytań
questions:
  - question: Ile cyfr ma liczba 2026?
    options:
      - text: '4'
        correct: true
      - text: '2'
        feedback: Liczymy wszystkie znaki w zapisie, także zero i powtórzoną dwójkę.
      - text: '3'
        feedback: Cyfry mogą się powtarzać — dwójka występuje dwa razy.
      - text: '2026'
        feedback: To sama liczba, a pytamy o liczbę jej cyfr.
  - question: Ile jest warta cyfra 8 w liczbie 5837?
    options:
      - text: '800'
        correct: true
      - text: '8'
        feedback: Tyle byłaby warta ósemka na miejscu jedności. Tu stoi dwa miejsca dalej w lewo.
      - text: '80'
        feedback: Tyle byłaby warta ósemka na miejscu dziesiątek.
      - text: '8000'
  - question: 10 setek to…
    options:
      - text: 1 tysiąc
        correct: true
      - text: '100'
        feedback: 100 to jedna setka.
      - text: 1 dziesiątka
      - text: 10 dziesiątek
        feedback: 10 dziesiątek to 1 setka, a nie 10 setek.
  - question: Która liczba ma 4 setki, 0 dziesiątek i 7 jedności?
    options:
      - text: '407'
        correct: true
      - text: '47'
        feedback: Brakuje zera, które pilnuje miejsca dziesiątek.
      - text: '470'
        feedback: Tu 7 stoi w rzędzie dziesiątek.
      - text: '4007'
  - question: Zaznacz liczby, w których cyfra 5 jest warta 50.
    multiple: true
    options:
      - text: '352'
        correct: true
      - text: '1250'
        correct: true
      - text: '5020'
        feedback: Tu piątka stoi w rzędzie tysięcy — jest warta 5000.
      - text: '125'
        feedback: Tu piątka stoi w rzędzie jedności — jest warta 5.
    explanation: Cyfra jest warta 50, gdy stoi w rzędzie dziesiątek, czyli na drugim miejscu od prawej.
```

## Podsumowanie

- Liczby zapisujemy za pomocą dziesięciu cyfr: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
- 10 jedności = 1 dziesiątka, 10 dziesiątek = 1 setka, 10 setek = 1 tysiąc.
- Wartość cyfry zależy od jej miejsca w zapisie. Jedno miejsce w lewo to 10 razy więcej — to **system dziesiątkowy pozycyjny**.
- Zero pilnuje miejsca rzędu, w którym nic nie ma: 305 to nie 35.
