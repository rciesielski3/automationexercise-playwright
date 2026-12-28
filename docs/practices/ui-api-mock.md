# Dobór UI, API i mocka

## Kontekst

UI potwierdza doświadczenie użytkownika, API potwierdza kontrakt i dane, a mock kontroluje warunek, którego trudno lub niebezpiecznie odtworzyć na żywo.

## Rekomendacja

- używaj UI do zachowania widocznego dla użytkownika;
- używaj API GET do kontraktu i danych publicznego odczytu;
- używaj lokalnego mocka do deterministycznego przypadku, który nie powinien być zapisem live;
- blokuj zapisy i mutacje w testach dotyczącym publicznego celu.

## Uzasadnienie

Każda warstwa daje inną obserwację i koszt. Ograniczenie suite'a do odczytów redukuje skutki uboczne; mock dodaje powtarzalność bez kopiowania całego backendu.

## Antywzorzec i granica

Nie zastępuj mockiem realnej integracji bez sprawdzania kontraktu albo nie wykonuj POST/PUT/DELETE na publicznym demo tylko „dla testu”. Nie buduj mocka jako drugiej aplikacji ani nie zakładaj, że obejmuje pokrycie backendu.

## Miejsce w kodzie

Zobacz [test UI](../../tests/ui/catalog.ui.spec.ts), [testy API GET](../../tests/api/catalog.api.spec.ts)
i [deterministyczne mocki stanów](../../tests/mock/catalog.mock.spec.ts): dane, pusta lista, błąd 4xx
(odrzucone żądanie, bez sugestii ponowienia), błąd 5xx (awaria tymczasowa), przerwane połączenie
(`route.abort`, brak odpowiedzi HTTP, więc komunikat „nieosiągalny” zamiast kodu HTTP) oraz wstrzymaną
odpowiedź (stan ładowania do momentu zwolnienia bramki `gate`, bez timerów i `waitForTimeout`). Routing w
[helperze](../../tests/support/mock-catalog.ts) obejmuje tylko origin `http://mock.test`, a nieznana
ścieżka jest zapisywana i kończy test porażką, zamiast dostać odpowiedź udającą sukces.

Zakres: mockowana jest strona i odpowiedź `/api/products` zdefiniowane w tym repo, więc testy
dowodzą logiki obsługi stanów konsumenta, a nie zachowania prawdziwego Automation Exercise ani
kontraktu jego API (ten sprawdzają testy API GET). Abort i wstrzymanie to symulacja na poziomie przeglądarki: nie dowodzą zachowania prawdziwej
sieci (DNS, TLS, timeouty serwera) ani timeoutów klienta; abort/opóźnienie nigdy nie trafiają do
publicznego serwisu.
Mock jest lokalnym route mockiem, nie drugim serwerem ani kopią publicznego backendu.
