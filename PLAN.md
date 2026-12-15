# Automation Exercise Playwright Suite: plan projektu

> **Nazwa portfolio:** Automation Exercise Playwright Suite
> **Proponowany slug GitHub:** `automationexercise-playwright` (sprawdzić dostępność przed utworzeniem remote)
> **Tagline:** UI and API tests for Automation Exercise, powered by Playwright.

Nazwa lokalnego katalogu pozostaje tymczasowo `seniorlook`; nie jest nazwą docelową ani zdalnego
repozytorium.

## 1. Cel

Zbudować małe, uruchamialne repozytorium portfolio, które pokazuje dobre praktyki testowania
frontendów i API oraz wyjaśnia, kiedy i dlaczego warto je stosować. Ma być praktycznym punktem
wejścia do wiedzy: czytelne przykłady, uzasadnione decyzje, działające testy i jawne ograniczenia.

Repozytorium źródłowe `ait2moc1-mocking` jest inspiracją, nie szablonem do skopiowania. Przenosimy
idee, które mogą działać w wielu projektach, a nie szczegóły kursu, aplikacji e-commerce ani
konkretnego agenta.

## 2. Odbiorcy i wartość portfolio

- Testerzy i developerzy, którzy chcą zobaczyć dobre wzorce Playwright na konkretnym przykładzie.
- Osoby uczące się podejmowania decyzji: co testować przez UI, co przez API, kiedy mockować, a kiedy
  sprawdzać publiczną aplikację.
- Rekruter lub reviewer portfolio, który może szybko uruchomić testy i prześledzić decyzje
  architektoniczne.

Projekt ma demonstrować jakość inżynierską, a nie liczbę testów ani ilość abstrakcji.

## 3. Zakres MVP

1. **Automation Exercise jako zewnętrzny cel testów.** Użyć publicznej aplikacji tylko do
   odczytujących scenariuszy UI i udokumentowanych endpointów GET. Nie zwiększać liczby testów przez
   duplikowanie równoważnych asercji.
2. **Playwright + TypeScript.** Użyć APIRequestContext do sprawdzeń API i Playwright do UI,
   bez własnego runnera, serwera ani platformy ewaluacyjnej.
3. **Biblioteka praktyk oparta na przykładach.** Każda praktyka ma mieć działający kod, kontekst,
   zasadę, uzasadnienie, antywzorzec i granice zastosowania. Pierwszy cel to około 10–15
   niepowielających się przypadków, nie sztuczne osiągnięcie liczby. Obejmą:
   - czytelne rozdzielenie odpowiedzialności testu, fixture, strony i helpera;
   - stabilne lokatory i asercje zachowania zamiast szczegółów implementacyjnych;
   - oczekiwanie na stan/zdarzenie zamiast sztywnych opóźnień;
   - właściwy dobór UI/API/mocka do pytania testowego;
   - mockowane puste dane, błędy API, awarie/opóźnienia sieci oraz zmodyfikowane odpowiedzi;
   - jawna kontrola skutków ubocznych i klasyfikacja awarii;
   - diagnostyka i artefakty testów.
4. **Jasne uruchamianie i diagnostyka.** README ma zawierać wymagania, instalację, komendy dla
   testów UI/API, ograniczenia publicznego demo oraz sposób odczytu raportu/trace.
5. **Automatyzacja jakości.** Typecheck, format/lint oraz testy lokalne w CI. Zewnętrzne testy live
   nie są wymaganym merge gate'em; ich raportowanie i stabilność ocenić przed ewentualnym
   harmonogramem.

## 4. Poza zakresem pierwszej wersji

- Własna platforma, dashboard, baza danych, konta użytkowników lub hosting demo.
- Pełne pokrycie sklepu i rozbudowany framework Page Object.
- Rejestracja, logowanie z prawdziwymi danymi, checkout, płatności, zamówienia, kasowanie danych
  i inne mutacje na współdzielonym publicznym środowisku.
- Benchmark modeli/agentów lub automatyczny LLM-as-a-judge. Najpierw repo ma dostarczyć dobry,
  sprawdzalny materiał i suite; ewaluację dodamy tylko, jeśli będzie realna potrzeba.
- Założenie, że każdy wzorzec z projektu źródłowego jest uniwersalny. Ograniczenia i kompromisy
  opisujemy jawnie.
- Bezrefleksyjne przenoszenie wszystkich elementów kursu (Claude Code skills, logowania, panelu
  admina, checkoutu, HAR i rozbudowanego sharding CI) do projektu, który ma inny cel i nie kontroluje
  docelowego sklepu.

## 5. Zasady techniczne i operacyjne

- Publiczny serwis jest zależnością zewnętrzną: jego dostępność, dane i markup mogą się zmienić.
  Testy live powinny mieć jawny timeout, czytelne błędy i nie mogą udawać sukcesu przy awarii.
- Nie używać stałych `waitForTimeout` jako synchronizacji testu.
- Nie wykonywać destrukcyjnych ani nieodwracalnych zapisów do zewnętrznej aplikacji.
- Unikać testów zależnych od współdzielonego stanu; jeśli nie da się tego zagwarantować, ograniczyć
  MVP do odczytów i opisać ryzyko.
- Nie przechowywać sekretów ani danych osobowych. Wszystkie wymagane ustawienia lokalne mają mieć
  bezpieczny przykład lub walidację.
- Nie maskować problemów infrastruktury jako błędów asercji produktu; raport ma wskazywać, czy
  zawiódł test, aplikacja, czy dostęp do serwisu.
- Preferować czytelne, idiomatyczne Playwright i najmniejszą potrzebną liczbę zależności.

## 6. Proponowany układ repozytorium

Ostateczny układ dopasować do istniejących wzorców narzędzi, bez wymuszania nadmiarowych warstw:

```text
seniorlook/
  README.md
  PLAN.md
  package.json
  playwright.config.ts
  tsconfig.json
  docs/
    practices/
  tests/
    ui/
    api/
  .github/
    workflows/
```

W razie potrzeby dodać `.gitignore`, lockfile, licencję i krótką sekcję kontrybucji. Nie tworzyć
osobnej aplikacji webowej dla treści dokumentacyjnej.

## 7. Co przenosimy ze źródła, a co zostaje

| Wzorzec/element w `ait2moc1-mocking`              | Status w Automation Exercise Playwright Suite       | Decyzja                                                                                           |
| ------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Playwright + TypeScript, osobne projekty testowe  | Częściowo przeniesione                              | Zostaje baza; rozwinąć scenariusze z czytelnym podziałem live/mock                                |
| Semantyczne lokatory i asercje zachowania         | Przeniesione w podstawowym smoke UI                 | Rozszerzyć o scenariusze wyszukiwania/nawigacji, jeśli stabilne na demo                           |
| APIRequestContext i sprawdzanie odpowiedzi API    | Częściowo przeniesione: dwa GET katalogu i marek    | Dodać sprawdzenia kontraktu bez wywoływania nie-GET endpointów na demo                            |
| `route.fulfill()` / lokalny route mock            | Przeniesione minimalnie                             | Rozwinąć w przykłady pustej odpowiedzi, błędów i kontrolowanych awarii                            |
| `route.abort()`, `route.fetch()`, mocki ze stanem | Jeszcze nie przeniesione                            | Dodać tylko tam, gdzie ilustrują różną decyzję testową; jeden wyraźny przypadek na technikę       |
| Fixtures i Page Objecty                           | Nieprzeniesione jako kod                            | Dodać fixture dopiero gdy powtarzalny setup lub interakcja uzasadnia abstrakcję; nie wymuszać POM |
| Faker / generatory danych                         | Nieprzeniesione                                     | Pominąć dla prostego katalogu; rozważyć mały deterministyczny generator dla lokalnych mocków      |
| HAR record/replay                                 | Nieprzeniesione                                     | Poza pierwszym MVP; publiczny target i mocki wystarczą, HAR grozi utrwaleniem danych/stanu        |
| API login, storageState, role admina              | Nieprzeniesione                                     | Celowo poza zakresem: nie używać kont ani autoryzacji do publicznego demo                         |
| Ochrona zapisów / write guard                     | Zasada przeniesiona, brak wspólnego klienta mutacji | Testy live pozostają GET-only; blokadę mutacji dodać tylko gdy pojawi się własny lokalny target   |
| Trace, screenshot i klasy błędów                  | Częściowo przeniesione                              | Rozwinąć praktyczny odczyt artefaktów; upewnić się, że CI zachowuje je przy błędzie               |
| Sharding i łączenie blob reports                  | Nieprzeniesione                                     | Nadmiarowe dla suite'a 10–15 testów; wrócić po zmierzeniu czasu wykonania                         |
| Claude skills, instrukcje i praca subagentów      | Nieprzeniesione jako runtime                        | Można opisać w oddzielnej karcie/ADR, ale nie są potrzebne do demonstracji testowania sklepu      |

Aktualny baseline implementacji: **3 testy live (1 UI + 2 API) i 1 lokalny test mockowany**.
Dokumentacja opisuje szerszy zestaw praktyk niż ten, który obecny kod jeszcze demonstruje.

## 8. Jakość: Quality Code Starter + praktyki testowe

### Obecny stan

- CI w `.github/workflows/ci.yml` uruchamia typecheck, Prettier check i deterministyczny test mock.
- Actiony w workflow są przypięte do pełnych SHA; wersje Node/npm i zależności npm są wskazane
  dokładnie, a zależności blokuje `package-lock.json`.
- Live testy nie są gate'em CI.
- **Nie ma aktywnego pre-commit/pre-push hooka.** W `.git/hooks` znajdują się tylko przykładowe
  hooki Git; projekt nie konfiguruje Husky ani `core.hooksPath`.
- Nie ma obecnie osobnego lintowania statycznego; `format:check` kontroluje format, nie jakość
  regułami lint.

### Decyzja

Wykorzystać lokalny **Quality Code Starter** jako punkt startowy dla procesu repozytoryjnego:
powtarzalny gate, lint/format, hooki, Conventional Commits, kontrola sekretów i standard PR. Dołożyć
do niego tylko domenowe elementy z `ait2moc1-mocking`: Playwright, testy live vs deterministyczne
mocki, ochronę przed zapisami do publicznego sklepu, artefakty i praktyki opisane przez przykłady.
Nie kopiować całego startera bez selekcji.

| Element startera                                       | Decyzja dla Automation Exercise Playwright Suite | Dlaczego / dostosowanie                                                                                                                                     |
| ------------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jeden `verify` gate i strict TypeScript ESLint         | **Adoptować**                                    | Ujednolica lokalny feedback i CI; lint musi obejmować `tests/` i konfigurację Playwright                                                                    |
| Prettier                                               | **Adoptować**                                    | Już używany; włączyć wszystkie źródła, dokumentację i workflow do kontroli                                                                                  |
| Vitest + 90% coverage gate                             | **Nie kopiować**                                 | Główne zachowanie jest sprawdzane przez Playwright; nie dublować testami jednostkowymi bez czystej logiki do izolowania ani nie gonić arbitralnego coverage |
| Husky + lint-staged                                    | **Adoptować lekko**                              | Pre-commit formatuje/lintuje tylko staged pliki; nie uruchamia live testów ani całego suite'a                                                               |
| Pre-push pełny verify                                  | **Odroczyć**                                     | CI jest gate'em; ewentualny pre-push ma być szybki i świadomie włączony po sprawdzeniu czasu                                                                |
| Conventional Commits/commitlint                        | **Adoptować**                                    | Ułatwia czytelną historię i przyrostowe PR-y; bez automatycznego release flow na start                                                                      |
| No-AI-attribution check                                | **Adoptować i rozszerzyć**                       | Commit-msg i PR template/check nie dopuszczają współautorstwa AI, `Co-authored-by`, `Generated with` ani podobnych deklaracji                               |
| Gitleaks                                               | **Adoptować**                                    | Staged-scan lokalnie oraz skan historii w CI; hook ma jasno informować o wymaganym narzędziu, a CI pozostaje obowiązkowym zabezpieczeniem                   |
| PR title check i PR template                           | **Adoptować**                                    | Wymusić krótki opis celu, ryzyka, testów, wpływu na dane i potwierdzenie braku sekretów                                                                     |
| Dependency audit                                       | **Adoptować, dopasować do ekosystemu**           | Uruchamiać audyt zależności produkcyjnych; jeżeli projekt nie ma produkcyjnych deps, nie raportować fałszywie sukcesu bez opisania decyzji                  |
| Agent roster, Claude settings/hooks, validator agentów | **Nie kopiować teraz**                           | Projekt demonstruje jakość testów, nie konfigurację jednego agenta; można później dodać neutralne instrukcje dla agentów, jeśli będą używane                |
| release-please, template-smoke, Dependabot             | **Odroczyć/selektywnie**                         | Release automation i test samego template'u nie dodają wartości przed publikacją; Dependabot można włączyć po utworzeniu remote                             |

#### Docelowy quality gate

Jedna komenda `verify` ma uruchamiać lokalnie: format check, strict ESLint, typecheck oraz
deterministyczne Playwright testy mockowane. CI na PR ma uruchamiać ten gate, PR-title check,
gitleaks i dependency audit. Live testy pozostają osobnym, świadomym poleceniem i nie blokują
merge'a. Lokalne hooki mają być szybkie i bez sieci:

- `pre-commit`: lint-staged (format + lint staged plików) i gitleaks staged-scan;
- `commit-msg`: Conventional Commit oraz blokada dowolnego AI/co-author/session/generated-attribution;
- `pre-push`: początkowo brak; dodać tylko jeżeli zmierzony czas `verify` i feedback uzasadnią;
- PR: reviewer checklist, exact test commands/results, ryzyko, zmiana danych oraz brak AI attribution.

Nie wymagaj od każdej osoby instalacji nowych globalnych narzędzi bez instrukcji. Udokumentuj gitleaks
oraz zachowaj fail-closed bezpieczeństwo tam, gdzie hook jest uruchomiony; ten sam skan ma działać
niezależnie w CI.

### Package manager

Zostajemy przy **npm** w pierwszej wersji: nowy projekt już ma `package-lock.json`, a zmiana na pnpm
nie poprawia sama w sobie jakości testów. Adaptujemy quality gate i hooki z Quality Code Starter,
nie jego menedżer pakietów. Nie utrzymujemy dwóch lockfile.

## 9. Przyrostowa publikacja do remote

Remote `https://github.com/rciesielski3/automationexercise-playwright.git` jest połączony. Pierwszy
quality-baseline commit `df2ccc6` został wypchnięty na `main`. CI wykryło błędny pin
`actions/setup-node`, dlatego poprawka jest na branchu `fix/ci-setup-node-pin` w PR #1; wszystkie
checki PR przechodzą. Status PR/branchy trzeba sprawdzić ponownie przed każdym kolejnym krokiem.
Przyrostowość kontynuować przez małe, samodzielne, zweryfikowane PR-y. Przed każdym commitem
uruchamiać `npm run verify`; nie tworzyć commitów, które zostawiają repo w nieprzechodzącym stanie.

Zasada publikacji: jedna zmiana o czytelnym celu na PR; nie łączyć niezależnych scenariuszy UI,
mocków, dokumentacji i konfiguracji tylko po to, by zmniejszyć liczbę PR-ów. Każdy PR ma zawierać
cel, zakres/poza zakresem, ryzyko i wpływ na publiczne dane, dokładne komendy walidacji z wynikami,
ograniczenia oraz checklistę AC. Merge dopiero po zielonym CI i review właściciela. Nie pushować
bezpośrednio na `main`.

#### Mapa milestone’ów i PR-ów

| Milestone                              | Przyrost / proponowany PR                                     | Wartość portfolio                                                                                                   | Gate / zależność                                                                          |
| -------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| M0 — Quality baseline                  | `chore: establish quality gate and local mock` — na `main`    | Pokazuje jakość procesu i bazowy test deterministyczny                                                              | Wypchnięty; `npm run verify`                                                              |
| M0.1 — Naprawa CI                      | `fix(ci): pin setup-node to a valid commit` — PR #1           | Dowód, że pipeline został uruchomiony i problem naprawiony na osobnym branchu                                       | PR otwarty i zielony według ostatniego sprawdzenia; review/merge właściciela              |
| M1 — Read-only smoke + wejście do repo | `test: add read-only storefront checks and usage docs`        | Uruchamialny UI smoke, udokumentowane GET API, bezpieczne użycie demo, instrukcje i karty praktyk z linkami do kodu | Po weryfikacji stanu PR #1; lokalne pliki tej paczki już istnieją, najpierw je przejrzeć  |
| M2 — Deterministyczne stany API        | `test: cover empty and failed API responses with local mocks` | Kontrakt UI dla pustych danych i kontrolowanych 4xx/5xx bez zależności od serwisu                                   | Po M1; lokalnie, bez ruchu do demo                                                        |
| M3 — Dodatkowe ścieżki katalogu        | `test: cover storefront search and product details`           | Przykład selektorów i asercji zachowania w realnym UI                                                               | Tylko jeśli ścieżki są stabilne; wyłącznie read-only i mały wolumen                       |
| M4 — Kontrolowana awaria sieci         | `test: add controlled network failure examples`               | Wyjaśnia różnice między odpowiedzią aplikacji a błędem transportu                                                   | Po mock matrix; deterministycznie lokalnie, bez celowego obciążania publicznego celu      |
| M5 — Praktyki i diagnozowalność        | `docs: link each QA practice to verified examples`            | Każda rada prowadzi do dowodu i opisuje trade-off; README jest czytelnym przewodnikiem                              | Po ustabilizowaniu przykładów M1–M4; aktualizować tylko faktycznie wdrożone rzeczy        |
| M6 — Finalny przegląd portfolio        | Osobny PR tylko dla konkretnych braków, np. artefaktów CI     | Repo działa dla nowej osoby, wyniki i ograniczenia są czytelne                                                      | Nie dodawać feature’ów „na zapas”; brak obowiązkowego PR, jeśli kryteria są już spełnione |

M1 jest najbliższym funkcjonalnym przyrostem. README, plan, testy live i karty praktyk są obecnie
lokalnymi, nieśledzonymi plikami w branchu roboczym. Przed stagingiem trzeba obejrzeć każdy plik
i `git status`; nie używać `git clean`, resetu ani masowego `git add .`.

Pełne AC i Definition of Done dla każdego milestone’u są w sekcji 10. Jest to plan portfolio, nie
zobowiązanie do wykonania każdego pomysłu: jeśli przykład nie wnosi odrębnej wiedzy albo zależy od
niestabilnego zachowania demo, pomijamy go i zapisujemy decyzję.

### Draft konfiguracji remote

Nazwa: **Automation Exercise Playwright Suite**. Slug:
`automationexercise-playwright`. Opis GitHub:

> Playwright and TypeScript UI/API tests for Automation Exercise, including safe read-only live
> checks and deterministic mocks.

Proponowane topics: `automation-exercise`, `playwright`, `typescript`, `e2e-testing`, `api-testing`,
`test-automation`.

Repozytorium GitHub jest już utworzone, a `origin` jest skonfigurowane. Szczegółowy draft publikacji
pozostaje lokalnie w [`docs/REMOTE_PUBLISH_DRAFT.md`](docs/REMOTE_PUBLISH_DRAFT.md).

```bash
cd ../seniorlook
git remote -v
```

Po bootstrapie nie pushować bezpośrednio na `main`: każdy kolejny etap osobnym branch/PR, z CI,
review i merge dopiero po zielonym gate. Commit/PR metadata nie ma zawierać deklaracji
współautorstwa AI.

## 10. Milestone’y, kryteria akceptacji i Definition of Done

Każdy milestone dostarcza widoczny, działający dowód umiejętności QA; sam wzrost liczby testów nie
jest kryterium. Do kolejnego milestone’u przechodzimy po review i merge poprzedniego PR albo po
świadomej decyzji właściciela o innym porządku. Żaden milestone nie upoważnia do merge/push bez
zgody właściciela.

### M0 — Quality baseline i lokalny mock

**Status:** commit `df2ccc6` wypchnięty na `main`.

**AC**

- Jedna komenda lokalna uruchamia format check, strict lint, typecheck i deterministyczny mock test.
- CI dla stabilnych kontroli nie wymaga dostępu do Automation Exercise.
- Hooki i polityki commitów są opisane; brak AI/co-author attribution w commitach i PR.

**DoD:** `npm run verify` przechodzi; CI green; lokalny test mockowany nie wysyła ruchu do zewnętrznego
serwisu; README/CI nie deklarują nieistniejących zabezpieczeń.

### M0.1 — Poprawka pinu CI

**Status:** PR #1 `fix(ci): pin setup-node to a valid commit`; ostatnio obserwowany jako otwarty i
zielony.

**AC**

- `actions/setup-node` wskazuje poprawny pełny SHA, zgodnie ze standardem repo.
- Wszystkie wymagane checki PR przechodzą.

**DoD:** review właściciela, green CI i merge przez właściciela. Nie wykonywać merge samodzielnie.

### M1 — Read-only storefront smoke i przewodnik uruchomienia

**AC**

- UI smoke sprawdza widoczny, semantyczny kontrakt katalogu, a nie przypadkową strukturę DOM.
- API testuje wyłącznie udokumentowane GET-y `/api/productsList` i `/api/brandsList`; odpowiedzi są
  sprawdzone jako HTTP oraz pod kątem użytecznej struktury danych.
- Testy live są odseparowane od deterministycznych mocków i mają osobne komendy; nie są wymaganym
  CI merge gate'em.
- README zawiera działające komendy instalacji/uruchomienia, wymaganą wersję Node, ograniczenia
  publicznego demo i wskazówki do diagnostyki.
- Karty praktyk linkują do faktycznego kodu i zawierają kontekst, rekomendację, antywzorzec oraz
  granice zastosowania.
- Odmowa/awaria serwisu nie jest zamieniana na sukces ani mylona z asercją produktu.

**DoD:** `npm run verify` przechodzi; live suite uruchomiona świadomie i wynik opisany (albo
oznaczony jako zablokowany przez infrastrukturę); dokumentacja jest zweryfikowana z nazwami
skryptów i ścieżkami w repo; review staged diff; PR ma jawne ryzyko i wpływ na dane. Wszystkie
publiczne żądania są tylko do odczytu.

### M2 — Deterministyczne stany API: empty i 4xx/5xx

**AC**

- Co najmniej jeden empty state i reprezentatywne kontrolowane błędy API pokazują zachowanie
  konsumenta przy mocku; odpowiedzi są lokalne i powtarzalne.
- Testy sprawdzają widoczny/obserwowalny rezultat, a nie wywołanie wewnętrznej funkcji.
- Każdy wariant ilustruje odrębną decyzję; nie mnożyć podobnych przypadków bez wartości.
- Nie używać publicznego API do wywołania błędu ani nie generować sztucznego obciążenia.

**DoD:** testy przechodzą wielokrotnie offline; mock routing jest ograniczony do właściwego
origin/endpoint i nie może przejąć niepowiązanych żądań; praktyka i README opisują tylko
zaimplementowany zakres; `npm run verify` przechodzi.

### M3 — Wyszukiwanie i szczegóły produktu (warunkowy)

**Warunek wejścia:** stabilność i semantyka ścieżek potwierdzona na stronie; jeżeli funkcjonalność
lub selektory nie są stabilne, milestone pominąć i zapisać powód zamiast budować kruche testy.

**AC**

- Dodać najwyżej jeden niezależny scenariusz na sprawdzaną umiejętność (np. wyszukiwanie lub
  przejście do szczegółów), z kryterium zachowania widocznym dla użytkownika.
- Używać semantycznych lokatorów i oczekiwania na stan, bez `waitForTimeout`.
- Testy live pozostają GET-only, bez logowania, tworzenia kont czy zmiany danych.

**DoD:** scenariusz jest powtarzalny w ograniczonej próbce; nie zależy od konkretnego produktu,
który może zniknąć, chyba że zależność jest jawnie uzasadniona; `npm run verify` przechodzi;
wynik live i znane flaki/ograniczenia udokumentowane. W razie niestabilności nie publikować
przypadku jako wiarygodnego przykładu.

### M4 — Kontrolowany błąd transportu

**AC**

- Dodać jeden lub dwa różne, deterministyczne przykłady błędu sieci, np. abort i kontrolowane
  opóźnienie, tylko jeżeli pokazują odrębne zachowanie aplikacji.
- Scenariusze są lokalnie mockowane; `route.fetch()` stosować tylko gdy potrzebny jest rzeczywisty
  upstream, nie jako dodatkową warstwę bez uzasadnienia.
- Raport odróżnia problem testu/mocka od zachowania produktu; brak success-shaped fallback.

**DoD:** brak celowego abort/delay na publicznym serwisie; testy są offline i powtarzalne;
udokumentowano, co dokładnie symuluje mock i czego nie dowodzi; `npm run verify` przechodzi.

### M5 — Praktyki spięte z dowodami

**AC**

- Mapa praktyk pokazuje `zasada → decyzja/adaptacja → konkretna ścieżka kodu → ograniczenie`.
- Każdy link działa, każda deklaracja odpowiada kodowi; przyszłe pomysły są oznaczone jako takie.
- Liczba scenariuszy i komend w README zgodna z repo.
- Opis źródła inspiracji nie sugeruje kopiowania kodu lub materiałów kursowych.

**DoD:** nowa osoba może znaleźć kod z karty i uruchomić właściwy rodzaj testu; wszystkie wskazane
lokalne komendy przechodzą; `npm run verify` przechodzi; dokumentacja nie obiecuje pełnego pokrycia
ani stabilności publicznego serwisu.

### M6 — Prezentacja i końcowy przegląd portfolio

**AC**

- Pierwsze 2–3 minuty czytania README wyjaśniają cel, szybki start, live vs mock, przykłady i
  ograniczenia.
- CI gate jest deterministyczny; live testy nie blokują merge'a.
- Trace/screenshot/report są dostępne i nie są publikowane jako niepotrzebne artefakty albo dane.
- Każdy pozostały TODO ma uzasadnienie i właścicielską decyzję: zrobić, odroczyć lub pominąć.

**DoD:** czysty klon może wykonać instrukcje README; `npm run verify` przechodzi; PR review
potwierdza brak nadmiarowych abstrakcji, sekretów i niezamierzonych zapisów; brak kolejnego PR,
jeśli żadna konkretna luka nie pozostała.

### Definition of Done dla każdego PR (wspólne)

- Jeden spójny cel; mały diff; zakres i out-of-scope jawne.
- Wszystkie AC danego milestone’u spełnione albo odchylenie opisane i zaakceptowane.
- `npm run verify` przechodzi; testy live uruchomione tylko wtedy, gdy zmiana ich dotyczy, a wynik
  oraz dostępność celu są jawnie podane.
- `git diff --check` i staged diff przejrzane; staging obejmuje tylko pliki z PR.
- README/karty/status zaktualizowane, gdy zmienia się sposób uruchomienia, zachowanie lub ograniczenie.
- PR opisuje ryzyko, ruch do zewnętrznego celu, walidację, wynik i znane ograniczenia.
- Zielone wymagane CI i review właściciela przed merge; bez bezpośredniego pushowania na `main`.
- Żadnych sekretów, prawdziwych danych osobowych ani AI/co-author attribution w commitach i PR.

## 11. Mierniki powodzenia

- Nowa osoba potrafi uruchomić wybrany test według README bez dodatkowych instrukcji.
- Każda opisana praktyka ma odnośnik do działającego przykładu lub jest jawnie oznaczona jako
  przyszły kierunek.
- Suite jest mały, deterministyczny w granicach zewnętrznego celu i bezpieczny dla danych.
- Nie dokładamy platformy ani abstrakcji, zanim mały zestaw testów nie pokaże konkretnej potrzeby.

## 12. Nazwa i pozycjonowanie

**Automation Exercise Playwright Suite** bezpośrednio nazywa testowany serwis i framework. Nie
obiecujemy „senior-level” certyfikatu; dojrzałość QA ma wynikać z uzasadnionych decyzji, małych PR-ów,
bezpieczeństwa danych, diagnostyki i jawnych trade-offów.

Proponowany slug GitHub: `automationexercise-playwright`. Przed publikacją sprawdzić jego dostępność i
ewentualne kolizje; nie zakładać, że nazwa jest wolna globalnie.

## 13. Kontekst i źródła inspiracji

- Źródłowe repozytorium: `AI-Testers-pl/ait2moc1-mocking`, szczególnie wzorce Playwright, fixtures,
  separacja mocków i Page Objectów, blokada zapisów, API errors, raportowanie i CI.
- Pierwszy cel testowy: [Automation Exercise](https://automationexercise.com/).
- Udokumentowane endpointy do praktyki: [Automation Exercise API Testing](https://automationexercise.com/api_list).

Repozytorium ma adaptować lekcje z projektu źródłowego do testowania Automation Exercise, nie
kopiować jego kodu lub materiałów kursowych. Treści i przykłady tworzyć samodzielnie oraz zachować
właściwe atrybucje, jeśli będą potrzebne.
