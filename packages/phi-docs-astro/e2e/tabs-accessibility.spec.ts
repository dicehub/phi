import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/docs/components/tabs");
});

test("names the tab list and skips disabled links and buttons", { tag: "@smoke" }, async ({ page }) => {
  const list = page.getByRole("tablist", { name: "Project sections" });
  const billing = list.getByRole("tab", { name: "Billing" });
  const overview = list.getByRole("tab", { name: "Overview" });
  const reports = list.getByRole("tab", { name: "Reports" });
  const settings = list.getByRole("tab", { name: "Settings" });

  await expect(list.locator("..")).not.toHaveAttribute("aria-label");
  await expect(overview).toHaveAttribute("aria-selected", "true");
  await expect(billing).not.toHaveAttribute("href");
  for (const tab of [billing, reports]) {
    await expect(tab).toHaveAttribute("aria-disabled", "true");
    await expect(tab).toHaveCSS("cursor", "not-allowed");
    await expect(tab).toHaveCSS("opacity", "0.5");
    await tab.evaluate((element: HTMLElement) => element.click());
    await expect(overview).toHaveAttribute("aria-selected", "true");
  }

  await overview.focus();
  await page.keyboard.press("ArrowRight");
  await expect(settings).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(settings).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await expect(overview).toBeFocused();
});

for (const [label, height, radius] of [["Segmented (default)", 32, 6], ["Segmented sm", 22, 4]] as const) {
  test(`keeps the ${label} indicator flush with the track as the list resizes`, { tag: "@smoke" }, async ({ page }) => {
    const list = page.getByRole("tablist", { name: label, exact: true });
    const root = list.locator("..");
    const track = root.locator('[data-phi-part="track"]');
    const indicator = list.locator('[data-phi-part="indicator"]');

    await expect(root).not.toHaveAttribute("aria-labelledby");
    await expect(track).toHaveCSS("height", `${height}px`);
    await expect(track).toHaveCSS("border-radius", `${radius}px`);
    await expect(indicator).toHaveCSS("border-radius", `${radius}px`);
    await expect(indicator).not.toHaveCSS("box-shadow", "none");

    for (const width of ["", "100px", ""]) {
      await root.evaluate((el, width) => { el.style.width = width; }, width);
      await expect(list).toHaveCSS("overflow-x", width ? "auto" : "visible");
      await expect.poll(async () => {
        const [surface, active] = await Promise.all([track.boundingBox(), indicator.boundingBox()]);
        if (!surface || !active) return Infinity;
        return Math.max(
          Math.abs(surface.y - active.y),
          Math.abs(surface.x - active.x),
          Math.abs(surface.height - active.height),
        );
      }).toBeLessThanOrEqual(1);
    }
  });
}
