import { expect, test } from "@playwright/test";

test("renders catalog data from a deterministic route mock", async ({
  page,
}) => {
  const requestedPaths: string[] = [];

  await page.route("http://mock.test/**", async (route) => {
    const url = new URL(route.request().url());
    requestedPaths.push(url.pathname);

    if (url.pathname === "/") {
      await route.fulfill({
        contentType: "text/html",
        body: `<!doctype html>
          <html lang="en">
            <body>
              <main>
                <h1>Product catalogue</h1>
                <p role="status">Loading catalog</p>
                <ul aria-label="Products"></ul>
              </main>
              <script>
                fetch('/api/products')
                  .then((response) => response.json())
                  .then(({ products }) => {
                    document.querySelector('[role="status"]').textContent =
                      'Loaded ' + products.length + ' product';
                    const list = document.querySelector('ul[aria-label="Products"]');
                    for (const product of products) {
                      const item = document.createElement('li');
                      item.textContent = product.name;
                      list.append(item);
                    }
                  });
              </script>
            </body>
          </html>`,
      });
      return;
    }

    if (url.pathname === "/api/products") {
      await route.fulfill({
        contentType: "application/json",
        body: JSON.stringify({ products: [{ id: 1, name: "Mocked product" }] }),
      });
      return;
    }

    await route.fulfill({ status: 404, body: "Unexpected mock request" });
  });

  await page.goto("http://mock.test/");

  await expect(
    page.getByRole("heading", { name: "Product catalogue" }),
  ).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveText("Mocked product");
  await expect(page.getByRole("status")).toHaveText("Loaded 1 product");
  expect(requestedPaths).toEqual(["/", "/api/products"]);
});
