import { expect, test } from "@playwright/test";

test("checks desktop sidebar links and order", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await test.step("Popover is reachable in the left docs navigation", async () => {
    const sidebar = page.locator(".docs-sidebar-panel--desktop");
    const links = sidebar.locator(".docs-nav-group__panel a");
    const popover = sidebar.getByRole("link", { name: "Popover" });

    await expect(popover).toHaveAttribute("href", "/docs/components/popover");

    const labels = await links.evaluateAll((items) => items.map((item) => item.textContent?.trim()));
    expect(labels.indexOf("Popover")).toBe(labels.indexOf("Pagination") + 1);

    await popover.scrollIntoViewIfNeeded();

    await expect(popover).toBeInViewport();
  });
  await test.step("Toolbar is reachable in the left docs navigation after Text", async () => {
    const sidebar = page.locator(".docs-sidebar-panel--desktop");
    const links = sidebar.locator(".docs-nav-group__panel a");
    const textLink = sidebar.getByRole("link", { name: "Text", exact: true });
    const toolbarLink = sidebar.getByRole("link", { name: "Toolbar", exact: true });

    await expect(textLink).toHaveAttribute("href", "/docs/components/text");
    await expect(toolbarLink).toHaveAttribute("href", "/docs/components/toolbar");

    const labels = await links.evaluateAll((items) => items.map((item) => item.textContent?.trim()));
    expect(labels.indexOf("Toolbar")).toBe(labels.indexOf("Text") + 1);
  });
});
