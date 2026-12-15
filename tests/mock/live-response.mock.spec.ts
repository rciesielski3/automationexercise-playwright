import { expect, test } from "@playwright/test";
import { assertSuccessfulApiResponseCode } from "../support/live";

test("classifies a non-numeric API response code as infrastructure", () => {
  expect(() => {
    assertSuccessfulApiResponseCode(
      { responseCode: "429" },
      "/api/productsList",
    );
  }).toThrow(
    "[infrastructure] GET /api/productsList returned a non-numeric API response code",
  );
});
