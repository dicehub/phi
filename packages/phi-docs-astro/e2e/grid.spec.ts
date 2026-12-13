import { expect, type Locator, type Page, test } from "@playwright/test";

const exampleById = (page: Page, id: string) =>
  page
    .locator(`#${id}`)
    .locator("xpath=following-sibling::*[contains(concat(' ', normalize-space(@class), ' '), ' docs-component-example ')][1]");

const templateColumnCount = async (locator: Locator) =>
  locator.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);

test.describe("Grid", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/docs/components/grid");
  });

  test("renders grid columns and gaps", async ({ page }) => {
    await test.step("renders preview and variant layouts", async () => {
      const preview = page.locator("#preview .phi-grid");
      const variants = exampleById(page, "grid-variants");
      const asymmetric = exampleById(page, "asymmetric-layouts");

      await expect(preview).toHaveClass(/phi-grid--2up/);
      await expect(preview).toHaveClass(/phi-grid--gap-base/);
      await expect(preview.locator(".phi-grid-item")).toHaveText(["Item 1First grid item", "Item 2Second grid item"]);
      await expect.poll(() => templateColumnCount(preview)).toBe(2);
      await expect.poll(async () => preview.boundingBox().then((box) => box?.width ?? Number.NaN)).toBeLessThan(380);

      await expect(variants.locator(".phi-grid--2up")).toHaveCount(1);
      await expect(variants.locator(".phi-grid--3up")).toHaveCount(1);
      await expect(variants.locator(".phi-grid--4up")).toHaveCount(1);
      await expect.poll(() => templateColumnCount(variants.locator(".phi-grid--3up"))).toBe(3);
      await expect.poll(() => templateColumnCount(variants.locator(".phi-grid--4up"))).toBe(4);
      await expect.poll(async () => variants.locator(".phi-grid--4up").boundingBox().then((box) => box?.width ?? Number.NaN)).toBeLessThan(230);

      await expect(asymmetric.locator(".phi-grid--2-1")).toHaveCount(1);
      await expect(asymmetric.locator(".phi-grid--1-2")).toHaveCount(1);
      await expect(asymmetric).toContainText("Two-thirds width");
      await expect(asymmetric).toContainText("One-third width");
      await expect.poll(async () => asymmetric.locator(".phi-grid--2-1").boundingBox().then((box) => box?.width ?? Number.NaN)).toBeLessThan(460);
    });
    await test.step("applies expected gap sizes", async () => {
      const gaps = exampleById(page, "gap-sizes").locator(".phi-grid");

      await expect(gaps.nth(0)).toHaveCSS("column-gap", "0px");
      await expect(gaps.nth(1)).toHaveCSS("column-gap", "12px");
      await expect(gaps.nth(2)).toHaveCSS("column-gap", "32px");
      await expect(gaps.nth(3)).toHaveCSS("column-gap", "32px");
    });
  });

  test("renders mobile dividers only on mobile", async ({ page }) => {
    const desktopDivider = exampleById(page, "mobile-dividers").locator(".phi-grid-item--mobile-divider").first();

    await expect(desktopDivider).toHaveCSS("border-bottom-style", "none");
    await expect(desktopDivider).toHaveCSS("padding-bottom", "0px");

    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/docs/components/grid#mobile-dividers");

    const mobileExample = exampleById(page, "mobile-dividers");
    const mobileDivider = mobileExample.locator(".phi-grid-item--mobile-divider").first();

    await expect(mobileExample.locator(".phi-grid-item--mobile-divider")).toHaveCount(4);
    await expect(mobileDivider).toHaveCSS("border-bottom-style", "solid");
    await expect(mobileDivider).toHaveCSS("padding-bottom", "32px");
    await expect.poll(() => templateColumnCount(mobileExample.locator(".phi-grid--4up"))).toBe(1);
  });
});
