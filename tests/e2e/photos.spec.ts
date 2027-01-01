import { expect, type Page, test } from "@playwright/test";

import photos from "../../src/app/photos/photos.json";

const descriptions = photos.map(({ alt }) => alt);

/**
 * Read which photos the grid shows.
 *
 * @param page - The photos page.
 * @returns The descriptions of the photos, in order.
 */
const readGrid = (page: Page) =>
  page
    .getByRole("main")
    .getByRole("img")
    .evaluateAll((images) => images.map((image) => image.getAttribute("alt")));

/**
 * Check which photo is in full screen.
 *
 * @param page - The photos page.
 * @param number - The expected place of the photo in the list, from 1.
 */
const expectOpenPhoto = async (page: Page, number: number) => {
  const viewer = page.getByRole("dialog", { name: "Photos" });
  await expect(
    viewer.getByText(`${number} / ${photos.length}`, { exact: true }),
  ).toBeVisible();
  const photo = viewer.getByRole("img", {
    name: descriptions[number - 1],
    exact: true,
  });
  await expect(photo).toBeInViewport({ ratio: 1 });
  // The width of the loaded file. It stays 0 if the photo fails to load.
  await expect(photo).not.toHaveJSProperty("naturalWidth", 0);
};

test.beforeEach(async ({ page }) => {
  await page.goto("/photos");
});

test("shows all photos in the chosen order in both views", async ({ page }) => {
  expect(await readGrid(page)).toEqual(descriptions);
  const firstPhoto = page.getByRole("main").getByRole("img").first();
  await expect(firstPhoto).toHaveAttribute("src", /square/);

  await page.getByRole("button", { name: "Show whole photos" }).click();

  expect(await readGrid(page)).toEqual(descriptions);
  await expect(firstPhoto).toHaveAttribute("src", /full/);
});

test("has a file for each photo in each size", async ({ request }) => {
  const paths = photos.flatMap(({ full, square }) => [full, square]);

  const responses = await Promise.all(
    paths.map((path) => request.head(`/photos/${path}`)),
  );

  const missingPaths = paths.filter((_, index) => !responses[index].ok());
  expect(missingPaths).toEqual([]);
});

test("moves between photos with the arrow keys, around both ends", async ({
  page,
}) => {
  await page.getByRole("button", { name: descriptions[1] }).click();
  await expectOpenPhoto(page, 2);

  await page.keyboard.press("ArrowRight");
  await expectOpenPhoto(page, 3);

  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expectOpenPhoto(page, 1);

  await page.keyboard.press("ArrowLeft");
  await expectOpenPhoto(page, photos.length);

  await page.keyboard.press("ArrowRight");
  await expectOpenPhoto(page, 1);
});

test("moves between photos with the buttons", async ({ page }) => {
  await page.getByRole("button", { name: descriptions[1] }).click();

  await page.getByRole("button", { name: "Next photo" }).click();
  await expectOpenPhoto(page, 3);

  await page.getByRole("button", { name: "Previous photo" }).click();
  await expectOpenPhoto(page, 2);
});

test("returns to the same place and view after Escape", async ({ page }) => {
  await page.getByRole("button", { name: "Show whole photos" }).click();
  const thumbnail = page.getByRole("button", { name: descriptions[30] });
  await thumbnail.click();
  await expectOpenPhoto(page, 31);

  await page.keyboard.press("Escape");

  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(thumbnail).toBeFocused();
  await expect(thumbnail).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "Show squares" }),
  ).toBeAttached();
});

test("closes after a click beside the photo, but not on it", async ({
  page,
}) => {
  const viewer = page.getByRole("dialog", { name: "Photos" });
  await page.getByRole("button", { name: descriptions[1] }).click();

  await viewer.getByRole("img", { name: descriptions[1] }).click();
  await expect(viewer).toBeVisible();

  await viewer.click({ position: { x: 150, y: 150 } });
  await expect(viewer).toBeHidden();
});
