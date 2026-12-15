# Oczekiwanie na stan, nie na czas

## Kontekst

Sztywne opóźnienia wydłużają przebieg i są podatne na zmienne latencje. Wynik testu powinien czekać na obserwowalne zdarzenie lub stan.

## Rekomendacja

Używaj auto-waitingu Playwright, asercji na stan oraz oczekiwania na odpowiedź/żądanie, które jest częścią scenariusza. Timeout konfiguruj jawnie i zrób go ograniczeniem diagnostycznym.

## Uzasadnienie

Mechanizm synchronizowany ze stanem szybciej wykrywa gotowość i precyzyjnie komunikuje, co nie nastąpiło. Odporność na opóźnienia nie oznacza jednak niekończącącego się czekania.

## Antywzorzec i granica

Nie używaj `waitForTimeout()` jako narzędzia synchronizacji. Stałe spóźnienia mogą pozostać tylko w celowo ograniczonym modelu, np. specjalny przypadek badania timeoutu, nigdy jako „naprawa” niestabilności normalnego testu.

## Miejsce w kodzie

Zobacz [test UI katalogu](../../tests/ui/catalog.ui.spec.ts) oraz jawne limity w
[playwright.config.ts](../../playwright.config.ts).
