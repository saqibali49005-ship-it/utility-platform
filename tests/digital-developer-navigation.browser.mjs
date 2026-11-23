import { test, expect } from "@playwright/test";

test("Digital & Developer tool card CTAs resolve to canonical root routes", async ({ page }) => {
  await page.goto("/digital-developer/", { waitUntil: "networkidle" });

  const expected = [
    "/aspect-ratio-calculator/",
    "/find-replace/",
    "/word-counter/",
    "/case-converter/",
    "/remove-line-breaks/",
    "/duplicate-line-remover/",
    "/text-cleaner/",
    "/uuid-generator-calculator/",
  ];

  const ctas = page.locator("a[href]");
  const found = await ctas.evaluateAll((anchors) =>
    anchors
      .filter((anchor) => {
        const text = (anchor.textContent || "").trim().toLowerCase();
        return text === "open tool" || text === "open calculator";
      })
      .map((anchor) => ({
        rawHref: anchor.getAttribute("href"),
        resolvedPath: new URL(anchor.getAttribute("href"), document.baseURI).pathname,
      }))
  );

  expect(found).toHaveLength(expected.length);
  expect(found.map((item) => item.resolvedPath).sort()).toEqual([...expected].sort());
  expect(found.every((item) => item.rawHref?.startsWith("/"))).toBeTruthy();

  for (const route of expected) {
    const response = await page.request.get(route);
    expect(response.status(), `Unexpected status for ${route}`).toBe(200);
  }
});
