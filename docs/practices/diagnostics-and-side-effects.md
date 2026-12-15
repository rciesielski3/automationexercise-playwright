# Diagnostyka i skutki uboczne

## Kontekst

Awaria testu może oznaczać regresję produktu, niedostępność środowiska lub defekt samego testu. Bez informacji o klasie awarii wynik twierdzenie o jakości może być błędne.

## Rekomendacja

Przy błędzie zachowaj czytelny błąd oraz stosowne artefakty: trace, screenshot i raport. Jawnie klasyfikuj wynik jako `product assertion`, `infrastructure` lub `test defect`. Dla publicznego celu wykonuj wyłącznie odczyty i niskiego wolumenu.

## Uzasadnienie

Trace i report skracają diagnozę, a klasyfikacja zapobiega maskowaniu problemu DNS/timeoutu jako regresji funkcjonalnej. Ograniczenie wejścia chroni współdzieloną aplikację i dane.

## Antywzorzec i granica

Nie przechwytuj każdego błędu jako „passed”, nie loguj sekretów i nie wykonuj automatycznych retry mutacji. Publiczny report nie jest dowodem stabilności pojedynczego zielonego przebiegu.

## Miejsce w kodzie

Klasyfikacja błędów celu live jest w [helperze](../../tests/support/live.ts), a timeouty,
screenshoty i trace są skonfigurowane w [Playwright](../../playwright.config.ts). Artefakty testowe
powstają przy awarii i nie są śledzone w Git.
