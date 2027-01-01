import { expect, type Locator, test } from "@playwright/test";

const POST_PATH = "/writing/fake-post-about-signals";

/**
 * Read the color behind a text that is marked with the mouse.
 *
 * @param text - The text.
 * @returns The color.
 */
const readHighlight = (text: Locator) =>
  text.evaluate(
    (element) => getComputedStyle(element, "::selection").backgroundColor,
  );

test("shows the text and the code from Notion", async ({ page }) => {
  await page.goto(POST_PATH);

  await expect(page.getByText("10 January 2024")).toBeVisible();
  const article = page.getByRole("main");
  await expect(article).toContainText("The sampling rate sets");
  await expect(article.getByRole("code")).toContainText("rate = 16000");
});

test("follows the reader in the contents", async ({ page }) => {
  await page.goto(POST_PATH);
  const contents = page.getByRole("navigation", { name: "Contents" });
  // Subsections show only for the section being read.
  await expect(contents.getByRole("link")).toHaveText([
    "Sampling",
    "Aliasing",
    "Spectrum",
  ]);

  await contents.getByRole("link", { name: "Spectrum" }).click();

  await expect(page).toHaveURL(`${POST_PATH}#spectrum`);
  await expect(
    page.getByRole("heading", { name: "Spectrum" }),
  ).toBeInViewport();
  await expect(
    contents.getByRole("link", { name: "Spectrum" }),
  ).toHaveAttribute("aria-current", "location");
  await expect(contents.getByRole("link")).toHaveText([
    "Sampling",
    "Spectrum",
    "Windowing",
    "Aliasing",
  ]);
});

test("opens at a linked heading, even when two have the same text", async ({
  page,
}) => {
  await page.goto(`${POST_PATH}#aliasing-2`);

  const headings = page.getByRole("heading", { name: "Aliasing" });
  await expect(headings.last()).toBeInViewport();
  await expect(headings.first()).not.toBeInViewport();
});

test("stays at the linked heading when an image above it loads late", async ({
  page,
}) => {
  const headingReached = Promise.withResolvers<void>();
  await page.route("https://www.notion.so/image/**", async (route) => {
    await headingReached.promise;
    await route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="30" />',
    });
  });
  const heading = page.getByRole("heading", { name: "Aliasing" }).last();
  const image = page.getByRole("img", { name: "notion image" });

  await page.goto(`${POST_PATH}#aliasing-2`, { waitUntil: "commit" });
  await expect(heading).toBeInViewport();
  headingReached.resolve();

  await expect(image).not.toHaveJSProperty("naturalWidth", 0);
  await expect(heading).toBeInViewport();
});

test("highlights marked text in the same color as the home page", async ({
  page,
}) => {
  await page.goto("/");
  const homeHighlight = await readHighlight(page.getByText("I was born"));

  await page.goto(POST_PATH);

  const paragraph = page.getByText("The sampling rate sets").first();
  expect(await readHighlight(paragraph)).toBe(homeHighlight);
  const code = page.getByRole("code");
  expect(await readHighlight(code)).toBe(homeHighlight);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("lists only the main sections", async ({ page }) => {
    await page.goto(POST_PATH);

    await expect(
      page.getByRole("navigation", { name: "Contents" }).getByRole("link"),
    ).toHaveText(["Sampling", "Spectrum"]);
  });
});
