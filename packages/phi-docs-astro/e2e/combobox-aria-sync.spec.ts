import { expect, test, type Locator } from "@playwright/test";

async function waitForPopupAnimation(popup: Locator) {
  await expect(popup).toBeVisible();
  await popup.evaluate(async (element) => {
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
  });
}

test.beforeEach(async ({ page }) => {
  await page.goto("/docs/components/combobox");
  await expect(page.locator('[data-aria-example="multiple"] .phi-combobox-multi-input')).toBeVisible();
});

test("names the multi-input, combines help text, and keeps container attributes on its wrapper", async ({ page }) => {
  const example = page.locator('[data-aria-example="multiple"]');
  const input = example.getByRole("combobox", { name: "Fruit selection", exact: true });
  await expect(input).toHaveAccessibleDescription("Use the arrow keys to choose a fruit. You can choose more than one fruit.");
  await expect(input).toHaveAttribute("aria-describedby", "combobox-aria-fruits-hint combobox-aria-fruits-description");
  await expect(example.locator(".phi-combobox-multi-control")).toHaveClass(/combobox-aria-demo__multi/);
  await expect(example.locator(".phi-combobox-multi-control")).not.toHaveAttribute("aria-label");
  await expect(input).not.toHaveClass(/combobox-aria-demo__multi/);

  await example.getByRole("button", { name: "Use visible name" }).click();
  await expect(input).toHaveCount(0);
  const namedByElement = example.getByRole("combobox", { name: "Favorite fruits", exact: true });
  await expect(namedByElement).toHaveAttribute("aria-labelledby", "combobox-aria-fruits-label");
  await expect(namedByElement).not.toHaveAttribute("aria-label");
  await example.getByRole("button", { name: "Use direct name" }).click();
  await expect(input).toHaveAttribute("aria-label", "Fruit selection");
  await expect(input).not.toHaveAttribute("aria-labelledby");
});

test("updates multi-input descriptions when field validation changes", async ({ page }) => {
  const example = page.locator('[data-aria-example="multiple"]');
  const input = example.getByRole("combobox", { name: "Fruit selection", exact: true });
  await example.getByRole("button", { name: "Show validation error" }).click();
  await expect(input).toHaveAttribute("aria-describedby", "combobox-aria-fruits-hint combobox-aria-fruits-description combobox-aria-fruits-error");
  await expect(input).toHaveAccessibleDescription("Use the arrow keys to choose a fruit. You can choose more than one fruit. Choose a fruit before you continue.");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await example.getByRole("button", { name: "Hide validation error" }).click();
  await expect(input).toHaveAttribute("aria-describedby", "combobox-aria-fruits-hint combobox-aria-fruits-description");
  await expect(input).not.toHaveAttribute("aria-invalid");
});

test("keeps the named multi-input usable from the keyboard", async ({ page }) => {
  const example = page.locator('[data-aria-example="multiple"]');
  const input = example.getByRole("combobox", { name: "Fruit selection", exact: true });
  await input.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator('.phi-combobox-content[data-state="open"]')).toBeVisible();
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(example.locator(".phi-combobox-chip")).toContainText("Apple");
  await expect(input).toBeFocused();
  await expect(input).toHaveAccessibleName("Fruit selection");
  await page.keyboard.press("Escape");
});

test("anchors the menu and focus ring to the whole multiselect as chips wrap", async ({ page }) => {
  const example = page.locator('[data-aria-example="multiple"]');
  const control = example.locator(".phi-combobox-multi-control");
  const input = example.getByRole("combobox");
  const popup = example.getByRole("listbox");
  await example.getByRole("button", { name: "Show validation error" }).click();
  await control.evaluate((element) => {
    element.style.width = "170px";
    // Let Ark measure the centered control before it chooses above or below.
    element.scrollIntoView({ block: "center", behavior: "instant" });
  });
  const initialHeight = (await control.boundingBox())!.height;
  await control.click({ position: { x: 3, y: 12 } });
  await expect(input).toBeFocused();
  await expect(input).toHaveCSS("outline-style", "none");
  await expect.poll(() => control.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.boxShadow.includes(style.borderColor);
  })).toBe(true);

  await waitForPopupAnimation(popup);
  for (const fruit of ["Apple", "Banana", "Cherry"]) {
    await popup.getByRole("option", { name: fruit, exact: true }).click();
  }
  const chips = control.locator(".phi-combobox-chip");
  await expect(chips).toHaveCount(3);
  const first = (await chips.first().boundingBox())!;
  expect((await input.boundingBox())!.y).toBeLessThan(first.y);
  expect((await chips.last().boundingBox())!.y).toBeGreaterThan(first.y);
  expect((await control.boundingBox())!.height).toBeGreaterThan(initialHeight);
  await expect.poll(async () => {
    const [anchor, menu] = await Promise.all([control.boundingBox(), popup.boundingBox()]);
    return anchor && menu && Math.abs(menu.x - anchor.x) < 2 && Math.abs(menu.width - anchor.width) < 2
      && Math.abs(menu.y - anchor.y - anchor.height - 4) < 2;
  }).toBe(true);
});

test("keeps standard value-trigger names, descriptions, and displayed selection", async ({ page }) => {
  const example = page.locator('[data-aria-example="value"]');
  const trigger = example.getByRole("button", { name: "Delivery fruit", exact: true });
  await expect(trigger).toContainText("Choose a fruit");
  await expect(trigger).toHaveAccessibleDescription("Choose a fruit for the delivery. A delivery contains one fruit.");
  await trigger.click();
  const popup = page.locator('.phi-combobox-content[data-state="open"]');
  await waitForPopupAnimation(popup);
  await popup.getByRole("option", { name: "Banana", exact: true }).click();
  await expect(trigger).toContainText("Banana");
  await expect(trigger).toHaveAccessibleName("Delivery fruit");
  await expect(trigger).toHaveAttribute("aria-describedby", "combobox-aria-value-hint combobox-aria-value-description");
});

test("focuses the popup search and returns to the value trigger on Escape or selection", async ({ page }) => {
  const example = page.locator(".combobox-demo--searchable-inside");
  const trigger = example.locator(".phi-combobox-value-trigger");
  const search = example.getByPlaceholder("Search languages");
  await expect(trigger).not.toBeFocused();
  await trigger.press("Enter");
  await expect(search).toBeFocused();
  await search.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(search).toBeHidden();

  await trigger.click();
  await expect(search).toBeFocused();
  await search.fill("germ");
  await example.getByRole("option", { name: /German/ }).click();
  await expect(trigger).toContainText("German");
  await expect(trigger).toBeFocused();
});

test("keeps focus outside the popup after Tab and outside clicks", async ({ page }) => {
  const example = page.locator(".combobox-demo--searchable-inside");
  const trigger = example.locator(".phi-combobox-value-trigger");
  const search = example.getByPlaceholder("Search languages");
  // Give all three engines the same next tab stop without relying on the docs controls.
  await example.evaluate((element) => {
    const field = document.createElement("input");
    field.setAttribute("aria-label", "Next field");
    field.style.cssText = "position: fixed; top: 100px; left: 30%; width: 60px; z-index: 9999";
    element.after(field);
  });
  const next = page.getByRole("textbox", { name: "Next field" });
  for (const action of ["tab", "click"]) {
    await trigger.click();
    await expect(search).toBeFocused();
    if (action === "tab") {
      // Scrollable lists can be an extra tab stop. Keep only one option.
      await search.fill("germ");
      await expect(example.getByRole("option")).toHaveCount(1);
      await search.press("Tab");
    } else {
      await next.click();
    }
    await expect(search).toBeHidden();
    await expect(next).toBeFocused();
  }
});

test("forwards external names and combined descriptions through a custom value trigger", async ({ page }) => {
  const example = page.locator('[data-aria-example="custom"]');
  const trigger = example.getByRole("button", { name: "Gift fruit", exact: true });
  await expect(trigger).toContainText("Gift: Apple");
  await expect(trigger).toHaveAccessibleDescription("Choose a fruit for the gift. A gift contains one fruit.");
  await expect(trigger).toHaveAttribute("aria-labelledby", "combobox-aria-custom-label");
  await trigger.click();
  const popup = page.locator('.phi-combobox-content[data-state="open"]');
  await waitForPopupAnimation(popup);
  await popup.getByRole("option", { name: "Cherry", exact: true }).click();
  await expect(trigger).toContainText("Gift: Cherry");
  await expect(trigger).toHaveAccessibleName("Gift fruit");
  await expect(trigger).toHaveAttribute("aria-describedby", "combobox-aria-custom-hint combobox-aria-custom-description");
});
