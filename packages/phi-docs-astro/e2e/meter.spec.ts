import { expect, type Page, test } from "@playwright/test";

const exampleById = (page: Page, id: string) =>
  page
    .locator(`#${id}`)
    .locator("xpath=following-sibling::*[contains(concat(' ', normalize-space(@class), ' '), ' docs-component-example ')][1]");

const indicatorRatio = async (page: Page, rootSelector: string) =>
  page.locator(rootSelector).evaluate((root) => {
    const track = root.querySelector(".phi-meter__track");
    const indicator = root.querySelector(".phi-meter__indicator");
    if (!(track instanceof HTMLElement) || !(indicator instanceof HTMLElement)) return Number.NaN;

    return Math.round((indicator.getBoundingClientRect().width / track.getBoundingClientRect().width) * 100);
  });

test.describe("Meter", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/docs/components/meter");
  });

  test("renders the meter examples and accessible values", async ({ page }) => {
    await test.step("renders the preview meter with code and ARIA semantics", async () => {
      const preview = page.locator("#preview");
      const meter = preview.locator(".phi-meter");
      const snippet = preview.locator(".docs-code-block pre");

      await expect(page.locator("main h1").first()).toHaveText("Meter");
      await expect(meter).toHaveCount(1);
      await expect(preview.getByRole("meter", { name: "Storage used" })).toHaveCount(1);
      await expect(meter).toHaveAttribute("aria-valuemin", "0");
      await expect(meter).toHaveAttribute("aria-valuemax", "100");
      await expect(meter).toHaveAttribute("aria-valuenow", "65");
      await expect(meter).toHaveAttribute("aria-valuetext", "65%");
      await expect(meter.locator(".phi-meter__label")).toHaveText("Storage used");
      await expect(meter.locator(".phi-meter__value")).toHaveText("65%");
      await expect.poll(() => indicatorRatio(page, "#preview .phi-meter")).toBe(65);
      await expect(snippet).toContainText('from "@dicehub/phi/components/meter"');
      await expect(snippet).toContainText('<Meter label="Storage used" :value="65" />');
      await expect(preview.locator(".docs-code-copy")).toHaveCSS("opacity", "1");
    });
    await test.step("renders examples and API reference", async () => {
      const examples = page.locator("#examples");
      const customValue = exampleById(page, "custom-value-display");
      const hiddenValue = exampleById(page, "hidden-value");
      const fullMeter = exampleById(page, "full-meter");
      const lowValue = exampleById(page, "low-value");

      await expect(examples.locator(".docs-component-example")).toHaveCount(5);
      await expect(customValue.locator(".phi-meter__value")).toHaveText("750 / 1,000");
      await expect(customValue.getByRole("meter", { name: "API requests" })).toHaveAttribute("aria-valuenow", "75");
      await expect(customValue.locator(".phi-meter")).toHaveAttribute("aria-valuetext", "750 / 1,000");
      await expect(hiddenValue.locator(".phi-meter__value")).toHaveCount(0);
      await expect(hiddenValue.getByRole("meter", { name: "Progress" })).toHaveAttribute("aria-valuenow", "40");
      await expect(fullMeter.locator(".phi-meter__value")).toHaveText("100%");
      await expect.poll(() => indicatorRatio(page, "#full-meter + p + .docs-component-example .phi-meter")).toBe(100);
      await expect(lowValue.locator(".phi-meter__value")).toHaveText("15%");
      await expect(page.locator("#api-reference tbody tr")).toHaveCount(9);
      await expect(page.locator("#api-reference")).toContainText("className");
      await expect(page.locator("#api-reference")).toContainText("customValue");
      await expect(page.locator("#api-reference")).toContainText("trackClassName");
      await expect(page.locator("#api-reference")).toContainText("indicatorClassName");
      await expect(page.locator("#api-reference")).toContainText("value*");
    });
  });
});
