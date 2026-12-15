import { expect, test } from "@playwright/test";
import { expectArray, expectRecord, getLiveJson } from "../support/live";

/*
 * Risk decision: allow documented GET /api/productsList and GET /api/brandsList
 * (read-only catalog data). Block all non-GET endpoints, including product-detail
 * POSTs and account, cart, checkout, or order flows.
 */
test("products endpoint returns a usable catalog", async ({ request }) => {
  const payload = expectRecord(
    await getLiveJson(request, "/api/productsList"),
    "products response",
  );
  expect(
    payload.responseCode,
    "product assertion: products response code",
  ).toBe(200);

  const products = expectArray(payload.products, "products response list");
  expect(
    products.length,
    "product assertion: catalog is not empty",
  ).toBeGreaterThan(0);

  const product = expectRecord(products[0], "first product");
  expect(typeof product.id, "product assertion: product id is numeric").toBe(
    "number",
  );
  expect(typeof product.name, "product assertion: product name is text").toBe(
    "string",
  );
  expect(
    (product.name as string).trim().length,
    "product assertion: name is not blank",
  ).toBeGreaterThan(0);
  expect(typeof product.price, "product assertion: product price is text").toBe(
    "string",
  );
});

test("brands endpoint returns named entries", async ({ request }) => {
  const payload = expectRecord(
    await getLiveJson(request, "/api/brandsList"),
    "brands response",
  );
  expect(payload.responseCode, "product assertion: brands response code").toBe(
    200,
  );

  const brands = expectArray(payload.brands, "brands response list");
  expect(
    brands.length,
    "product assertion: brands list is not empty",
  ).toBeGreaterThan(0);

  const brand = expectRecord(brands[0], "first brand");
  expect(typeof brand.id, "product assertion: brand id is numeric").toBe(
    "number",
  );
  expect(typeof brand.brand, "product assertion: brand name is text").toBe(
    "string",
  );
  expect(
    (brand.brand as string).trim().length,
    "product assertion: brand name is not blank",
  ).toBeGreaterThan(0);
});
