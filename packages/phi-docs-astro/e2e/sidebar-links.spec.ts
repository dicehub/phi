import { expect, test } from "@playwright/test";

const links = [
  { label: "MenuBar", slug: "menu-bar" },
  { label: "Meter", slug: "meter", after: "MenuBar", scroll: true },
  { label: "Pagination", slug: "pagination", after: "Meter", scroll: true },
  { label: "Sidebar", slug: "sidebar" },
  { label: "Skeleton Line", slug: "skeleton-line", after: "Sidebar" },
  { label: "Switch", slug: "switch", after: "Slider" },
  { label: "Table", slug: "table", after: "Switch" },
  { label: "Table of Contents", slug: "table-of-contents", after: "Table" },
  { label: "Tabs", slug: "tabs", after: "Table of Contents" },
  { label: "Tag Input", slug: "tag-input", after: "Tabs" },
  { label: "Text", slug: "text", after: "Tag Input" },
  { label: "Toolbar", slug: "toolbar" },
  { label: "Toast", slug: "toast", after: "Toolbar" },
  { label: "Tooltip", slug: "tooltip", after: "Toast" },
];

test("checks desktop sidebar links and order", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const sidebar = page.locator(".docs-sidebar-panel--desktop");
  const labels = await sidebar.locator(".docs-nav-group__panel a").allTextContents();
  const order = labels.map((label) => label.trim());
  await expect(sidebar.getByRole("link", { name: "TableOfContents" })).toHaveCount(0);

  for (const { label, slug, after, scroll } of links) {
    await test.step(label, async () => {
      const link = sidebar.getByRole("link", { name: label, exact: true });
      await expect(link).toHaveAttribute("href", "/docs/components/" + slug);
      if (after) {
        expect(order).toContain(after);
        expect(order.indexOf(label)).toBe(order.indexOf(after) + 1);
      }
      if (scroll) {
        await sidebar.locator("[data-sidebar-scroll='desktop']").evaluate((node) => { node.scrollTop = 0; });
        await link.scrollIntoViewIfNeeded();
        await expect(link).toBeInViewport();
      }
    });
  }
});
