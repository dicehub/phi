import { expect, test, type Locator } from "@playwright/test";

const cornerRadii = (locator: Locator) =>
  locator.evaluate((element) => {
    const style = getComputedStyle(element);

    return {
      bottomLeft: style.borderBottomLeftRadius,
      bottomRight: style.borderBottomRightRadius,
      topLeft: style.borderTopLeftRadius,
      topRight: style.borderTopRightRadius,
    };
  });

test("joins labelled controls and preserves native keyboard focus", async ({ page }) => {
  await page.goto("/docs/components/button-group#preview");

  const group = page.locator("#preview .phi-button-group");
  const controls = group.locator("> button");
  const [first, second] = [controls.first(), controls.nth(1)];

  await test.step("joins two controls into one labelled group with a single seam", async () => {
    await expect(group).toHaveAttribute("role", "group");
    await expect(group).toHaveAttribute("aria-label", "Deploy");

    await expect(controls).toHaveCount(2);

    const firstBox = await first.boundingBox();
    const secondBox = await second.boundingBox();
    if (!firstBox || !secondBox) throw new Error("Button group controls have no bounding box");

    expect(secondBox.x).toBe(firstBox.x + firstBox.width - 1);
    expect(await cornerRadii(first)).toEqual({ topLeft: "8px", topRight: "0px", bottomLeft: "8px", bottomRight: "0px" });
    expect(await cornerRadii(second)).toEqual({ topLeft: "0px", topRight: "8px", bottomLeft: "0px", bottomRight: "8px" });
  });

  await test.step("keeps native tab order and lifts the keyboard-focused control above the seam", async () => {
    await second.click();
    await page.keyboard.press("Shift+Tab");
    await expect(first).toBeFocused();
    await expect(first).toHaveCSS("z-index", "1");

    await page.keyboard.press("Tab");
    await expect(second).toBeFocused();
  });
});

test("keeps focus and blocks the split menu until the primary action finishes", async ({ page }) => {
  await page.goto("/docs/components/button-group#usage");
  const group = page.locator("#usage .phi-button-group");
  const primary = group.getByRole("button", { name: "Deploy", exact: true });
  const trigger = group.getByRole("button", { name: "More deploy options" });
  await primary.focus();
  await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T10:01:00Z"));
  await page.keyboard.press("Enter");
  await expect(primary).toHaveAttribute("aria-busy", "true");
  await expect(primary).toBeFocused();
  await expect(primary).toHaveAttribute("aria-disabled", "true");
  await expect(primary).not.toHaveAttribute("disabled");
  await expect(trigger).toHaveJSProperty("disabled", true);
  await page.clock.fastForward(2000);
  await expect(primary).not.toHaveAttribute("aria-busy");
  await expect(primary).not.toHaveAttribute("aria-disabled");
  await expect(primary).toBeFocused();
  await page.keyboard.press("Space");
  await expect(trigger).toHaveJSProperty("disabled", true);
  await trigger.click({ force: true });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.clock.fastForward(2000);
  await page.clock.resume();
  await trigger.click();
  await expect(page.getByRole("menuitem", { name: "Deploy to staging" })).toBeVisible();
});

test("keeps a single seam between disabled split actions in both directions", async ({ page }) => {
  await page.goto("/docs/components/button-group#disabled-split-button");

  const demo = page.locator('.button-group-demo[data-variant="disabled-split"]');
  for (const [label, inset] of [["Deploy", 2], ["Export", 1], ["Delete", 2]] as const) {
    const group = demo.getByRole("group", { name: label, exact: true });
    const first = group.locator("> :first-child");
    const trigger = group.getByRole("button", { name: `More ${label.toLowerCase()} options` });
    await expect(group.getByRole("button", { name: label, exact: true })).toBeDisabled();
    await expect(trigger).toBeDisabled();
    await trigger.click({ force: true });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    // The disabled trigger supplies the seam. Its outer ring needs one more pixel than an inset ring.
    await expect(first).toHaveCSS("clip-path", `inset(-8px ${inset}px -8px -8px)`);
    await expect(trigger).toHaveCSS("margin-left", "-1px");
    await group.evaluate((element) => element.setAttribute("dir", "rtl"));
    await expect(first).toHaveCSS("clip-path", `inset(-8px -8px -8px ${inset}px)`);
    await expect(trigger).toHaveCSS("margin-right", "-1px");
  }

  const wrapper = demo.locator(".phi-button-tooltip-trigger");
  await wrapper.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(wrapper).toBeFocused();
  await expect(wrapper).toHaveCSS("clip-path", "none");
  await expect(wrapper).toHaveCSS("z-index", "1");
});

test("keeps the outer corners of a disabled control behind its tooltip wrapper", async ({ page }) => {
  await page.goto("/docs/components/button-group#disabled-with-tooltip");

  const group = page.locator('.button-group-demo[data-variant="disabled-tooltip"] .phi-button-group');
  const wrapper = group.locator("> .phi-button-tooltip-trigger");
  await expect(wrapper).toHaveCount(1);
  await expect(wrapper).toHaveCSS("margin-inline-start", "-1px");

  const button = wrapper.locator(".phi-button");
  await expect(button).toBeDisabled();
  expect(await cornerRadii(button)).toEqual({ topLeft: "0px", topRight: "8px", bottomLeft: "0px", bottomRight: "8px" });

  const save = group.getByRole("button", { name: "Save draft" });
  await expect(save).toBeEnabled();
  await expect(save).toHaveCSS("clip-path", "inset(-8px 1px -8px -8px)");
  await wrapper.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(save).toBeFocused();
  await expect(save).toHaveCSS("clip-path", "none");
  await expect(save).toHaveCSS("z-index", "1");
});

test("mirrors the joined corners under right-to-left", async ({ page }) => {
  await page.goto("/docs/components/button-group#right-to-left");

  const group = page.locator('.button-group-demo[data-variant="rtl"] .phi-button-group');
  await expect(group).toHaveAttribute("dir", "rtl");

  const controls = group.locator("> button");
  const [first, second] = [controls.first(), controls.nth(1)];
  const firstBox = await first.boundingBox();
  const secondBox = await second.boundingBox();
  if (!firstBox || !secondBox) throw new Error("Right-to-left controls have no bounding box");

  expect(firstBox.x).toBe(secondBox.x + secondBox.width - 1);
  expect(await cornerRadii(first)).toEqual({ topLeft: "0px", topRight: "8px", bottomLeft: "0px", bottomRight: "8px" });
  expect(await cornerRadii(second)).toEqual({ topLeft: "8px", topRight: "0px", bottomLeft: "8px", bottomRight: "0px" });
});
