import { expect, test } from "@playwright/test";

const POST_PATH = "/writing/fake-post-about-signals";
const MISSING_POST_PATH = "/writing/no-such-post";
const FAILING_POST_PATH = "/writing/post-that-fails";

for (const { from, to } of [
  { from: "/about", to: "/" },
  { from: "/writing", to: "/" },
  { from: "/blog", to: "/" },
  { from: "/blog/fake-post-about-signals", to: POST_PATH },
]) {
  test(`redirects the old address ${from}`, async ({ page }) => {
    await page.goto(from);

    await expect(page).toHaveURL(to);
  });
}

test("shows the 404 page for an unknown post", async ({ page }) => {
  const response = await page.goto(MISSING_POST_PATH);

  expect(response!.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("shows the error page when a post fails to load", async ({ page }) => {
  await page.goto(FAILING_POST_PATH);
  await expect(
    page.getByRole("heading", { name: "Something broke" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "home" }).click();

  await expect(page).toHaveURL("/");
});

// The error page replaces the whole document, so it sets its colors on its own.
for (const path of ["/", FAILING_POST_PATH]) {
  for (const { colorScheme, background } of [
    { colorScheme: "light", background: "rgb(247, 243, 232)" },
    { colorScheme: "dark", background: "rgb(28, 25, 24)" },
  ] as const) {
    test(`has the ${colorScheme} background on ${path}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);

      await expect(page.locator("html")).toHaveCSS(
        "background-color",
        background,
      );
    });
  }
}

test("follows the theme of the device until the visitor changes it", async ({
  page,
}) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(html).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: /theme/ }).click();
  await expect(html).toHaveAttribute("data-theme", "light");

  await page.goto("/photos");
  await expect(html).toHaveAttribute("data-theme", "light");
});

for (const path of [POST_PATH, "/photos"]) {
  test(`returns home from ${path} with the logo`, async ({ page }) => {
    await page.goto(path);

    await page.getByRole("link", { name: "Gleb Khaykin" }).click();

    await expect(page).toHaveURL("/");
  });
}

test("lists all pages in the sitemap", async ({ request }) => {
  const response = await request.get("/sitemap.xml");

  const sitemap = await response.text();
  for (const path of ["", "/photos", POST_PATH]) {
    expect(sitemap).toContain(`<loc>https://khaykingleb.com${path}</loc>`);
  }
});

test.describe("on a small phone", () => {
  test.use({ viewport: { width: 340, height: 700 } });

  for (const path of ["/", "/photos", POST_PATH, MISSING_POST_PATH]) {
    test(`fits ${path} into the screen`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("main")).toBeVisible();

      const hiddenWidth = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(hiddenWidth).toBe(0);
    });
  }
});
