# Automation Exercise Playwright Suite

Repozytorium testów UI i API dla sklepu demonstracyjnego [Automation Exercise](https://automationexercise.com/), zbudowane w Playwright i TypeScript. Pokazuje praktyczne podejście QA do testowania katalogu: co sprawdzić przez UI, co przez API, kiedy użyć mocka, jak diagnozować awarie i czego nie uruchamiać na współdzielonym środowisku. Przykłady są autorskie i nie kopiują kursowego kodu z `AI-Testers-pl/ait2moc1-mocking`.

## Szybki start

Wymagany Node.js i npm są przypięte w `.nvmrc` i `package.json`. Po sklonowaniu repozytorium:

```bash
nvm install
nvm use
npm ci
npx playwright install chromium
```

Uruchamianie testów:

```bash
npm test                 # deterministyczne testy z lokalnymi mockami (dane, pusta lista, 4xx, 5xx, abort sieci, wstrzymana odpowiedź)
npm run test:ui          # live smoke UI na Automation Exercise
npm run test:api         # live, odczytujące testy API
npm run test:live        # oba zestawy live
npm run typecheck
npm run format:check
npm run lint
npm run verify           # pełny lokalny quality gate
```

Testy `test:ui`, `test:api` i `test:live` wymagają dostępu do publicznego serwisu i nie są
częścią wymaganego gate'a CI. Testy mockowane nie wymagają połączenia z Automation Exercise.

## Podejście do jakości

`npm run verify` sprawdza formatowanie, strict ESLint, TypeScript i deterministyczne testy mockowane.
CI uruchamia ten gate oraz osobne PR-title, dependency audit i gitleaks checks. Lokalne Husky hooks
uruchamiają format/lint staged plików, skan sekretów i walidację Conventional Commit. Do hooka
pre-commit potrzebujesz [gitleaks](https://github.com/gitleaks/gitleaks#installing).
Testy live są odseparowane od merge gate'a.

## Bezpieczne użycie publicznego demo

[Automation Exercise](https://automationexercise.com/) jest zewnętrznym celem wyłącznie dla
odczytujących testów katalogu produktów i marek:

- UI: `GET /products`, wyszukiwanie (`/products?search=…`, GET inicjowany z formularza) oraz `GET /product_details/{id}` otwierane z listy; testy nie zależą od konkretnego produktu — wyszukiwanie sprawdza zachowanie (są wyniki / brak wyników), szczegóły: cena, dostępność, stan, marka. Znane ograniczenie: pole wyszukiwania ma przycisk bez nazwy dostępnej, więc jest wskazywany przez `#submit_search`;
- API: udokumentowane `GET /api/productsList` i `GET /api/brandsList`;
- deterministyczne mocki (dane, pusta lista, błędy 4xx/5xx, abort sieci, wstrzymana odpowiedź) działają lokalnie na własnej stronie i nie wysyłają żądań do serwisu; nie dowodzą zachowania prawdziwego sklepu.

Nie należy:

- wykonywać rejestracji, logowania, checkoutu, płatności ani innych zapisów,
- kasować lub zmieniać danych publicznego środowiska,
- używać prawdziwych danych osobowych lub sekretów,
- traktować niedostępności, timeoutu, rate limitu czy zmiany kontraktu jako błędu produktu.

Współdzielona instancja może być niedostępna lub zmieniać dane i markup. Błąd połączenia,
nieprawidłowa odpowiedź lub status HTTP poza kontraktem jest oznaczany jako `infrastructure`;
asercje zachowania/kontraktu jako `product assertion`; błędy konfiguracji i testu jako
`test defect`. Błąd nie jest zamieniany na sukces. Live suite nie jest wymaganym merge gate'em.

## Limitacje

- Publiczne demo jest zależnością zewnętrzną, nie stabilnym środowiskiem testowym.
- Brak gwarancji pełnego pokrycia sklepu, kont, współdzielonego stanu albo historii danych.
- To repozytorium nie jest platformą ewaluacyjną, dashboardem ani narzędziem do LLM-as-a-judge.
- Zestaw jest celowo mały i nie dowodzi stabilności ani poprawności całej aplikacji.

## Nawigacja po praktykach

1. [Struktura odpowiedzialności](docs/practices/separation-of-concerns.md) — test, fixture, strona i helper.
2. [Stabilne lokatory i asercje](docs/practices/locators-and-assertions.md).
3. [Synchronizacja stanem, nie czasem](docs/practices/await-state.md).
4. [Dobór UI, API i mocka](docs/practices/ui-api-mock.md).
5. [Diagnostyka i skutki uboczne](docs/practices/diagnostics-and-side-effects.md).

Każda karta ma: kontekst, rekomendację, uzasadnienie, antywzorzec i granicę. Szczegóły zakresu są
opisane w [PLAN.md](PLAN.md).

## Mapowanie: repo źródłowe → testy Automation Exercise

| Koncept źródłowy                                | Adaptacja w tym repo                                         | Weryfikowalny dowód                                                                                                                      | Granica                                                            |
| ----------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Rozdzielenie testów, fixture'ów i Page Objectów | Granice odpowiedzialności dopasowane do niewielkiego suite'a | [praktyka separacji](docs/practices/separation-of-concerns.md)                                                                           | Nie dodawać warstw bez konkretnego przypadku                       |
| Stabilne selektory i asercje zachowania         | Lokatory semantyczne w teście UI i asercje kontraktu w API   | [praktyka lokatorów](docs/practices/locators-and-assertions.md) i [test UI](tests/ui/catalog.ui.spec.ts)                                 | Dane live mogą zmieniać się bez zapowiedzi                         |
| Oczekiwanie na stan/zdarzenie                   | Auto-waiting Playwright i asercje stanu                      | [test UI](tests/ui/catalog.ui.spec.ts)                                                                                                   | Timeout ma limitować oczekiwanie, nie maskować brak synchronizacji |
| Kontrola zapisów i niezależność                 | Live tylko GET; lokalne route mocki stanów empty/4xx/5xx     | [testy mockowane](tests/mock/catalog.mock.spec.ts), [helper](tests/support/mock-catalog.ts) i [testy API](tests/api/catalog.api.spec.ts) | Publiczny cel nie służy do sprawdzania zapisów                     |
| Diagnostyka i klasy błędów                      | Rozdzielenie błędów infrastruktury od asercji produktu       | [pomocnik live](tests/support/live.ts)                                                                                                   | Współdzielone demo nadal może zmienić kontrakt                     |

## Przydatne linki

- [Karty praktyk](docs/practices/README.md)
- [Plan projektu](PLAN.md)
- [Automation Exercise](https://automationexercise.com/)
- [Automation Exercise API Testing](https://automationexercise.com/api_list)
