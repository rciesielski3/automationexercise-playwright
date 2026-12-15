# Stabilne lokatory i asercje zachowania

## Kontekst

UI może zmieniać styl i strukturę DOM bez zmiany zachowania. Lokatory oparte na zagnieżdżeniu, klasach kosmetycznych lub stałej pozycji szybko stają się testami implementacji.

## Rekomendacja

Preferuj role, dostępne nazwy i kontrolowane atrybuty danych. Asercja powinna potwierdzać widoczny stan lub kontrakt, np. znaleziony produkt i jego nazwę, zamiast liczby elementów prezentacyjnych.

## Uzasadnienie

Semantyczne lokatory opisują zdarzenie użycia i zwykle są bardziej odporne na kosmetyczne zmiany. Asercja zachowania komunikuje, co weryfikujemy i dlaczego rezultat ma znaczenie.

## Antywzorzec i granica

Nie używaj `nth()` ani XPath do struktury z dostępnym, stabilnym wyborem; nie wymuszaj własnych
atrybutów na kodzie, którego nie kontrolujesz. Nie zakładaj, że publiczna strona gwarantuje wybór
stałego produktu — dane live mogą się zmieniać.

## Miejsce w kodzie

Zobacz [test UI katalogu](../../tests/ui/catalog.ui.spec.ts) — używa ról i asercji na widoczny
katalog, nie na klasy kosmetyczne ani pozycję elementu.
