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
i [deterministyczny mock](../../tests/mock/catalog.mock.spec.ts). Mock jest lokalnym route mockiem,
nie drugim serwerem ani kopią publicznego backendu.
