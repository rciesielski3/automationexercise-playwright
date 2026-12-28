import { expect, test } from "@playwright/test";
import { openLivePage } from "../support/live";

test("products page shows its catalog and product entries", async ({
  page,
}) => {
  await openLivePage(page, "/products");

  await expect(
    page.getByRole("heading", { name: "All Products" }),
    "product assertion: catalog page heading is visible",
  ).toBeVisible();
  await expect(
    page.getByText(/^Rs\.\s*\d+$/).first(),
    "product assertion: catalog displays a product price",
  ).toBeVisible();
});

test("searching the catalog lists matches and reports no match for gibberish", async ({
  page,
}) => {
  await openLivePage(page, "/products");

  await page.getByPlaceholder("Search Product").fill("top");
  await page.locator("#submit_search").click();

  await expect(
    page.getByRole("heading", { name: "Searched Products" }),
    "product assertion: search results page is shown",
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View Product" }).first(),
    "product assertion: a common term returns at least one product",
  ).toBeVisible();

  await page.getByPlaceholder("Search Product").fill("zzzqqq-no-such-item");
  await page.locator("#submit_search").click();

  await expect(
    page.getByRole("heading", { name: "Searched Products" }),
    "product assertion: search results page is shown for a miss",
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View Product" }),
    "product assertion: a gibberish term returns no products",
  ).toHaveCount(0);
});

test("opening a product from the catalog shows its details", async ({
  page,
}) => {
  await openLivePage(page, "/products");

  await page.getByRole("link", { name: "View Product" }).first().click();

  await expect(page, "product assertion: navigated to details").toHaveURL(
    /\/product_details\/\d+/,
  );
  await expect(
    page.getByText(/^Rs\.\s*\d+$/).first(),
    "product assertion: details show a price",
  ).toBeVisible();
  for (const label of ["Availability:", "Condition:", "Brand:"]) {
    await expect(
      page.getByText(label),
      `product assertion: details show ${label}`,
    ).toBeVisible();
  }
});
