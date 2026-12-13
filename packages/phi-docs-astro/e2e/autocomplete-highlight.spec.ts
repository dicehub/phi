import { expect, test } from "@playwright/test";

test("forwards input attributes and positions the popup from Autocomplete.Content", { tag: "@smoke" }, async ({ page }) => {
  await page.goto("/docs/components/autocomplete");
  const demo = page.locator("#preview");
  const input = demo.getByRole("combobox", { name: "Search fruits" });
  await expect(input).toHaveAttribute("name", "fruit");
  await input.fill("blue");
  await expect(demo.getByRole("option", { name: "Blueberry" })).toBeVisible();
  await expect(demo.locator(".phi-autocomplete-positioner")).toHaveCSS("position", "fixed");
  await expect(demo.locator(".phi-autocomplete-content")).not.toHaveAttribute("strategy");
  await expect(demo.locator(".phi-autocomplete-content")).not.toHaveAttribute("gutter");
});

for (const mode of ["light", "dark"]) {
  test(`uses the tint highlight for Autocomplete keyboard and pointer selection in ${mode} mode`, async ({ page }) => {
    await page.goto("/docs/components/autocomplete");
    if (mode === "dark") await page.getByRole("button", { name: "Toggle theme" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", mode);
    const input = page.getByPlaceholder("Search fruits...").first();
    await input.fill("blue");
    await input.press("ArrowDown");
    const item = page.getByRole("option", { name: "Blueberry", exact: true });
    await expect(item).toHaveAttribute("data-highlighted", "");
    const tint = await item.evaluate(element => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = "var(--color-phi-tint)";
      element.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    });
    await expect(item).toHaveCSS("background-color", tint);
    await item.hover();
    await expect(item).toHaveCSS("background-color", tint);
    await input.press("Enter");
    await expect(input).toHaveValue("Blueberry");
    await expect(page.locator('.phi-autocomplete-content[data-state="open"]')).toHaveCount(0);
  });
}
