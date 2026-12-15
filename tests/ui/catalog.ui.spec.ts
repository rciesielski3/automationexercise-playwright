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
