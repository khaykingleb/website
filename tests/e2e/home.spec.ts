import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("lists own and company posts together, newest first", async ({ page }) => {
  const list = page.getByRole("main").getByRole("list");
  await expect(list).toContainText("Fake post between two company posts");
  await expect(list).toContainText("Fake post about signals");

  const dates = await list
    .locator("time")
    .evaluateAll((times) =>
      times.map((time) => Date.parse(time.getAttribute("datetime")!)),
    );
  expect(dates).toEqual(dates.toSorted((a, b) => b - a));
});

test("opens company posts in a new tab", async ({ page }) => {
  const companyLinks = page
    .getByRole("main")
    .getByRole("list")
    .locator('a[href^="http"]');

  await expect(companyLinks).not.toHaveCount(0);
  for (const link of await companyLinks.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
  }
});

test("opens an own post on the site", async ({ page }) => {
  await page.getByRole("link", { name: "Fake post about signals" }).click();

  await expect(page).toHaveURL("/writing/fake-post-about-signals");
  await expect(
    page.getByRole("heading", { level: 1, name: "Fake post about signals" }),
  ).toBeVisible();
});

test("links the bio to the photos", async ({ page }) => {
  await page.getByRole("link", { name: "photography" }).click();

  await expect(page).toHaveURL("/photos");
});

test("offers the CV", async ({ page, request }) => {
  const href = await page
    .getByRole("link", { name: "CV" })
    .getAttribute("href");

  const response = await request.get(href!);
  expect(response.headers()["content-type"]).toBe("application/pdf");
});
