import type { Page } from "@playwright/test";

const MOCK_ORIGIN = "http://mock.test";

export interface MockCatalogApi {
  status: number;
  body: unknown;
  /** Transport failure: the connection is aborted, no HTTP response exists. */
  abort?: boolean;
  /** The API response is held until this promise resolves (no timers). */
  gate?: Promise<void>;
}

export interface MockCatalogRequests {
  /** Paths the mocked page requested, in order. */
  paths: string[];
  /** Same-origin paths the mock does not know; must stay empty. */
  unexpected: string[];
}

const PAGE_HTML = `<!doctype html>
<html lang="en">
  <body>
    <main>
      <h1>Product catalogue</h1>
      <p role="status">Loading catalog</p>
      <ul aria-label="Products"></ul>
    </main>
    <script>
      const status = document.querySelector('[role="status"]');
      const fail = (message) => {
        status.remove();
        const alert = document.createElement('p');
        alert.setAttribute('role', 'alert');
        alert.textContent = message;
        document.querySelector('main').append(alert);
      };
      fetch('/api/products').then(async (response) => {
        if (response.status >= 500) {
          fail('Catalog is temporarily unavailable (HTTP ' + response.status + '). Try again later.');
        } else if (!response.ok) {
          fail('Catalog request was rejected (HTTP ' + response.status + ').');
        } else {
          const { products } = await response.json();
          status.textContent = products.length
            ? 'Loaded ' + products.length + ' product'
            : 'No products found';
          const list = document.querySelector('ul[aria-label="Products"]');
          for (const product of products) {
            const item = document.createElement('li');
            item.textContent = product.name;
            list.append(item);
          }
        }
      }).catch(() => {
        fail('Could not reach the catalog. Check your connection and try again.');
      });
    </script>
  </body>
</html>`;

/**
 * Serves a tiny catalog page and a canned /api/products response from
 * http://mock.test. Only that origin is intercepted; nothing reaches the
 * public site, and unknown same-origin paths are recorded, not answered
 * with a success-shaped fallback.
 */
export async function mockCatalog(
  page: Page,
  api: MockCatalogApi,
): Promise<MockCatalogRequests> {
  const requests: MockCatalogRequests = { paths: [], unexpected: [] };

  await page.route(
    (url) => url.origin === MOCK_ORIGIN,
    async (route) => {
      const { pathname } = new URL(route.request().url());
      requests.paths.push(pathname);

      if (pathname === "/") {
        await route.fulfill({ contentType: "text/html", body: PAGE_HTML });
      } else if (pathname === "/api/products") {
        await api.gate;
        if (api.abort) {
          await route.abort("connectionreset");
          return;
        }
        await route.fulfill({
          status: api.status,
          contentType: "application/json",
          body: JSON.stringify(api.body),
        });
      } else {
        requests.unexpected.push(pathname);
        await route.fulfill({ status: 501, body: "Unexpected mock request" });
      }
    },
  );

  return requests;
}

export const MOCK_CATALOG_URL = `${MOCK_ORIGIN}/`;
