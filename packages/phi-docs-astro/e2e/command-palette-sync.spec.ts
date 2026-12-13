import { expect, test } from "@playwright/test";

for (const example of ["command palette", "docs search"]) {
  test(`${example} leaves Escape and Enter to the IME and highlights the active row`, { tag: "@smoke" }, async ({ page }) => {
    await page.goto("/docs/components/command-palette");
    const docs = example === "docs search";
    const trigger = docs
      ? page.locator(".docs-sidebar-panel--desktop").getByRole("button", { name: "Search docs" })
      : page.locator("#preview").getByRole("button", { name: "Open Command Palette" });
    if (docs) await expect(trigger).toHaveAttribute("data-docs-search-ready", "true");
    await trigger.click();
    const input = page.locator(".phi-command-palette-input");
    await expect(input).toBeFocused();
    const query = docs ? "button" : "settings";
    await input.fill(query);
    const row = page.locator(".phi-command-palette-item[data-highlighted]");
    await expect(row).toContainText(docs ? "Button" : "Open Settings");

    for (const mode of ["light", "dark"]) {
      await page.evaluate((mode) => document.documentElement.setAttribute("data-mode", mode), mode);
      const fill = await row.evaluate((element) => {
        const probe = document.createElement("span");
        probe.style.backgroundColor = "var(--phi-fill)";
        element.append(probe);
        const color = getComputedStyle(probe).backgroundColor;
        probe.remove();
        return color;
      });
      await expect(row).toHaveCSS("background-color", fill);
    }

    for (const key of ["Escape", "Enter"]) {
      for (const init of [{ isComposing: true }, { keyCode: 229 }]) {
        const allowed = await input.evaluate((element, { key, init }) => {
          element.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
          const end = () => element.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true }));
          // Safari ends composition before the keydown event.
          if (init.keyCode) end();
          const allowed = element.dispatchEvent(new KeyboardEvent("keydown", {
            key, bubbles: true, cancelable: true, ...init,
          }));
          if (init.isComposing) end();
          return allowed;
        }, { key, init });
        expect(allowed).toBe(true);
        await expect(input).toBeFocused();
        await expect(input).toHaveValue(query);
      }
    }

    await input.press("Escape");
    await expect(input).toHaveCount(0);
  });
}

test("returns focus to the selected command or the trigger and clears search after closing", { tag: "@smoke" }, async ({ page }) => {
  await page.goto("/docs/components/command-palette");
  const trigger = page.locator("#preview").getByRole("button", { name: "Open Command Palette" });
  const input = page.locator(".phi-command-palette-input");
  await trigger.click();
  await expect(input).toBeFocused();
  await input.fill("settings");
  await expect(page.locator(".phi-command-palette-item[data-highlighted]")).toHaveText("Open Settings");
  await input.press("Enter");
  await expect(page.locator("#preview .command-palette-demo__selected")).toBeFocused();

  await trigger.press("Enter");
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await input.fill("project");
  await input.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await expect(input).toHaveValue("");
});
