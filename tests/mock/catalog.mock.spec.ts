import { expect, test } from "@playwright/test";
import { MOCK_CATALOG_URL, mockCatalog } from "../support/mock-catalog";

test.describe("catalog page against a deterministic API mock", () => {
  test("renders catalog data", async ({ page }) => {
    const requests = await mockCatalog(page, {
      status: 200,
      body: { products: [{ id: 1, name: "Mocked product" }] },
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(
      page.getByRole("heading", { name: "Product catalogue" }),
    ).toBeVisible();
    await expect(page.getByRole("listitem")).toHaveText("Mocked product");
    await expect(page.getByRole("status")).toHaveText("Loaded 1 product");
    expect(requests.paths).toEqual(["/", "/api/products"]);
    expect(requests.unexpected).toEqual([]);
  });

  test("shows an empty state instead of a blank list", async ({ page }) => {
    const requests = await mockCatalog(page, {
      status: 200,
      body: { products: [] },
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(page.getByRole("status")).toHaveText("No products found");
    await expect(page.getByRole("listitem")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);
    expect(requests.unexpected).toEqual([]);
  });

  test("reports a rejected request (4xx) without a retry hint", async ({
    page,
  }) => {
    const requests = await mockCatalog(page, {
      status: 404,
      body: { message: "Not found" },
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(page.getByRole("alert")).toHaveText(
      "Catalog request was rejected (HTTP 404).",
    );
    await expect(page.getByRole("status")).toHaveCount(0);
    await expect(page.getByRole("listitem")).toHaveCount(0);
    expect(requests.unexpected).toEqual([]);
  });

  test("reports a server failure (5xx) as temporary", async ({ page }) => {
    const requests = await mockCatalog(page, {
      status: 503,
      body: { message: "Service unavailable" },
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(page.getByRole("alert")).toHaveText(
      "Catalog is temporarily unavailable (HTTP 503). Try again later.",
    );
    await expect(page.getByRole("status")).toHaveCount(0);
    await expect(page.getByRole("listitem")).toHaveCount(0);
    expect(requests.unexpected).toEqual([]);
  });

  test("reports a network failure as unreachable, not as an HTTP error", async ({
    page,
  }) => {
    const requests = await mockCatalog(page, {
      status: 200,
      body: {},
      abort: true,
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(page.getByRole("alert")).toHaveText(
      "Could not reach the catalog. Check your connection and try again.",
    );
    await expect(page.getByRole("status")).toHaveCount(0);
    await expect(page.getByRole("listitem")).toHaveCount(0);
    expect(requests.paths).toEqual(["/", "/api/products"]);
    expect(requests.unexpected).toEqual([]);
  });

  test("keeps the loading state while the API is held, then renders data", async ({
    page,
  }) => {
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const requests = await mockCatalog(page, {
      status: 200,
      body: { products: [{ id: 1, name: "Late product" }] },
      gate,
    });

    await page.goto(MOCK_CATALOG_URL);

    await expect(page.getByRole("status")).toHaveText("Loading catalog");
    await expect(page.getByRole("listitem")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);

    release();

    await expect(page.getByRole("status")).toHaveText("Loaded 1 product");
    await expect(page.getByRole("listitem")).toHaveText("Late product");
    expect(requests.unexpected).toEqual([]);
  });
});
