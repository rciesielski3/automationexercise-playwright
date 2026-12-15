import { expect, type APIRequestContext, type Page } from "@playwright/test";

const requestTimeout = 10_000;

export async function getLiveJson(
  request: APIRequestContext,
  path: string,
): Promise<unknown> {
  let response;
  try {
    response = await request.get(path, { timeout: requestTimeout });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`[infrastructure] GET ${path} failed: ${detail}`, {
      cause: error,
    });
  }

  if (!response.ok()) {
    throw new Error(
      `[infrastructure] GET ${path} returned HTTP ${String(response.status())} ${response.statusText()}`,
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(await response.text()) as unknown;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `[infrastructure] GET ${path} did not return valid JSON: ${detail}`,
      {
        cause: error,
      },
    );
  }

  assertSuccessfulApiResponseCode(body, path);

  return body;
}

export function assertSuccessfulApiResponseCode(
  body: unknown,
  path: string,
): void {
  if (typeof body !== "object" || body === null || !("responseCode" in body)) {
    return;
  }

  const responseCode = body.responseCode;
  if (typeof responseCode !== "number") {
    throw new Error(
      `[infrastructure] GET ${path} returned a non-numeric API response code`,
    );
  }

  if (responseCode !== 200) {
    throw new Error(
      `[infrastructure] GET ${path} returned API response code ${String(responseCode)}`,
    );
  }
}

export async function openLivePage(page: Page, path: string): Promise<void> {
  let response;
  try {
    response = await page.goto(path, { waitUntil: "domcontentloaded" });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `[infrastructure] GET ${path} navigation failed: ${detail}`,
      {
        cause: error,
      },
    );
  }

  if (!response?.ok()) {
    const status = response
      ? `HTTP ${String(response.status())} ${response.statusText()}`
      : "no HTTP response";
    throw new Error(
      `[infrastructure] GET ${path} navigation returned ${status}`,
    );
  }
}

export function expectRecord(
  value: unknown,
  description: string,
): Record<string, unknown> {
  expect(
    typeof value === "object" && value !== null && !Array.isArray(value),
    `product assertion: ${description} must be an object`,
  ).toBe(true);
  return value as Record<string, unknown>;
}

export function expectArray(value: unknown, description: string): unknown[] {
  expect(
    Array.isArray(value),
    `product assertion: ${description} must be an array`,
  ).toBe(true);
  return value as unknown[];
}
