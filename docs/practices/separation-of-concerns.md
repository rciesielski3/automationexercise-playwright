# Separacja odpowiedzialności

## Kontekst

Test automatyczny powinien czytelnie pokazywać intencję, setup i interakcję z aplikacją. Gdy jeden plik miesza wszystko, trudniej zmienić lokator lub fixture bez ryzyka dla przypadków niezwiązanych.

## Rekomendacja

Rozdziel odpowiedzialności tylko wtedy, gdy tworzą realną granicę:

- test opisuje scenariusz i asercję;
- fixture dostarcza gotowy stan;
- Page Object lub helper opisuje stabilną interakcję;
- helper API buduje/wykonuje bezpieczne odczyty.

## Uzasadnienie

Mała granica ogranicza powierzchnię zmian i utrzymuje testy blisko języka użytkownika lub kontraktu. Playwright wspiera tę czytelność przez fixtures i Page Objecty z naturalnym TypeScript API.

## Antywzorzec i granica

Nie twórz abstrakcji dla jednego użycia, nie ukrywaj asercji głęboko w helperach i nie kopiuj pełnego frameworku Page Object. Granica ma być proporcjonalna do projektu.

## Miejsce w kodzie

Zobacz [test UI](../../tests/ui/catalog.ui.spec.ts), [testy API](../../tests/api/catalog.api.spec.ts)
i ich wspólny [helper dla celu live](../../tests/support/live.ts). Mały przykład nie potrzebuje
osobnego Page Objecta ani rozbudowanej hierarchii fixtures.
