import { expect, test } from "@playwright/test";

const kinds = ["standard", "custom"];

test("both Select triggers respect explicit names and restore rich, text, and hidden labels", async ({ page }) => {
  await page.goto("/docs/components/select");
  const demo = page.locator(".select-naming-demo");
  const triggers = kinds.map(kind => ({
    kind,
    trigger: demo.locator(`[data-select-naming='${kind}']`).getByRole("combobox"),
  }));
  for (const { trigger } of triggers) await expect(trigger).toHaveAccessibleName("Region");

  const source = demo.getByLabel("Name source");
  for (const labelMode of ["rich", "text", "hidden", "none"]) {
    await test.step(labelMode, async () => {
      await demo.getByLabel("Label content").selectOption(labelMode);
      await source.selectOption("direct");
      for (const { trigger } of triggers) {
        await expect(trigger).toHaveAccessibleName("Target region");
        await expect(trigger).not.toHaveAttribute("aria-labelledby");
      }
      await source.selectOption("both");
      for (const { kind, trigger } of triggers) {
        await expect(trigger).toHaveAccessibleName("Deployment region");
        await expect(trigger).toHaveAttribute("aria-labelledby", `select-naming-${kind}-external`);
      }
      await source.selectOption("external");
      for (const { trigger } of triggers) {
        await expect(trigger).toHaveAccessibleName("Deployment region");
        await expect(trigger).not.toHaveAttribute("aria-label");
      }
      await source.selectOption("label");
      for (const { trigger } of triggers) {
        await expect(trigger).toHaveAccessibleName(labelMode === "none" ? "Choose a region" : "Region");
      }
    });
  }
});

for (const kind of kinds) {
  test(`${kind} Select label clicks and keyboard selection retain the field name`, { tag: "@smoke" }, async ({ page }) => {
    await page.goto("/docs/components/select");
    const example = page.locator(`[data-select-naming='${kind}']`);
    const trigger = example.getByRole("combobox", { name: "Region", exact: true });
    await example.locator(".phi-select-label").click();
    await expect(trigger).toBeFocused();
    await trigger.press("ArrowDown");
    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible();
    await page.keyboard.press("Home");
    await page.keyboard.press("Enter");
    await expect(trigger).toContainText("East");
    await expect(trigger).toHaveAccessibleName("Region");
    await expect(trigger).toBeFocused();
  });

  test(`${kind} Select keeps its placeholder fallback name after selection`, async ({ page }) => {
    await page.goto("/docs/components/select");
    await page.locator(".select-naming-demo").getByLabel("Label content").selectOption("none");
    const example = page.locator(`[data-select-naming='${kind}']`);
    const trigger = example.getByRole("combobox", { name: "Choose a region", exact: true });
    await trigger.click();
    await page.getByRole("listbox").getByRole("option", { name: "West", exact: true }).click();
    await expect(trigger).toContainText("West");
    await expect(trigger).toHaveAccessibleName("Choose a region");
    await page.locator(".select-naming-demo").getByLabel("Label content").selectOption("rich");
    await expect(example.getByRole("combobox")).toHaveAccessibleName("Region");
    await expect(example.getByRole("combobox")).not.toHaveAttribute("aria-label");
  });
}
