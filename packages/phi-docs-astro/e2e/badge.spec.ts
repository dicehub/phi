import { expect, test } from "@playwright/test";

test.describe("Badge", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/docs/components/badge");
  });

  test("renders the badge preview and its desktop layout", async ({ page }) => {
    await test.step("renders semantic variants in the preview", async () => {
      const preview = page.locator("#preview");

      await expect(preview.locator(".phi-badge")).toHaveCount(8);
      await expect(preview.locator(".phi-badge").first()).toHaveText("Primary");
      await expect(preview.locator(".phi-badge").filter({ hasText: "Secondary" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Error" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Success" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Warning" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Info" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Outline" })).toBeVisible();
      await expect(preview.locator(".phi-badge").filter({ hasText: "Beta" })).toBeVisible();
    });
    await test.step("keeps semantic preview badges on one row at desktop width", async () => {
      const badges = page.locator("#preview .phi-badge");

      await expect(badges).toHaveCount(8);

      const rows = await badges.evaluateAll((nodes) => {
        const topValues = nodes.map((node) => Math.round(node.getBoundingClientRect().top));

        return new Set(topValues).size;
      });

      expect(rows).toBe(1);
    });
    await test.step("uses compact badge corners", async () => {
      await expect(page.locator("#preview .phi-badge").first()).toHaveCSS("border-radius", "6px");
    });
    await test.step("keeps snippet copy buttons visible", async () => {
      await expect(page.locator("#preview .docs-code-copy")).toHaveCSS("opacity", "1");
    });
  });

  test("renders icons and linked Badge feedback", async ({ page }) => {
    const examples = page.locator("#examples .docs-component-example");
    const iconExample = examples.nth(3);
    const iconBadge = iconExample.locator(".phi-badge");

    await expect(iconBadge).toHaveText("Verified");
    await expect(iconBadge.locator(".phi-badge__icon")).toHaveAttribute("aria-hidden", "true");
    await expect(iconBadge.locator(".phi-badge__icon svg")).toHaveCount(1);

    const linkedExample = examples.nth(4);
    const link = linkedExample.getByRole("link", { name: "View API" });
    const linkedBadge = link.locator(".phi-badge");

    await expect(link).toHaveAttribute("href", "/docs/components/badge#api");
    await expect(linkedBadge).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(linkedBadge).toHaveCSS("box-shadow", "none");

    const badgeColor = await linkedBadge.evaluate((element) => getComputedStyle(element).color);

    await link.hover();
    await expect
      .poll(() => linkedBadge.evaluate((element) => getComputedStyle(element).boxShadow))
      .toBe(`${badgeColor} 0px 0px 0px 1px`);

    // The focus ring follows the badge silhouette instead of the default link radius.
    await expect(link).toHaveCSS("border-radius", "6px");
  });

  test("uses dark mode semantic colors", async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute("data-mode", "dark"));

    await expect(page.locator("#preview .phi-badge--error")).toHaveCSS(
      "background-color",
      "oklch(0.429 0.176 28.7 / 0.17)",
    );
    await expect(page.locator("#preview .phi-badge--error")).toHaveCSS("color", "oklch(0.704 0.191 22.216)");
    await expect(page.locator("#preview .phi-badge--primary")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  });
});
