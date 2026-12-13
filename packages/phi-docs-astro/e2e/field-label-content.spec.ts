import { expect, test } from "@playwright/test";

for (const dir of ["ltr", "rtl"] as const) {
  test(`control-first Field limits the label hit area and puts feedback below it in ${dir}`, { tag: "@smoke" }, async ({ page }) => {
    await page.goto("/docs/components/field");
    const field = page.locator(".phi-field--control-first");
    const checkbox = field.getByRole("checkbox", { name: "Accept the terms" });
    const label = field.locator("label");
    await expect(checkbox).toBeVisible();
    await field.evaluate((element, direction) => element.setAttribute("dir", direction), dir);
    await field.scrollIntoViewIfNeeded();

    const row = (await field.boundingBox())!;
    const control = (await checkbox.boundingBox())!;
    const name = (await label.boundingBox())!;
    const help = (await field.locator(".phi-field__description").boundingBox())!;
    const gap = dir === "ltr" ? name.x - (control.x + control.width) : control.x - (name.x + name.width);
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThan(16);
    expect(help.y).toBeGreaterThanOrEqual(name.y + name.height);
    expect(help.width).toBeCloseTo(row.width, 0);
    const end = dir === "ltr" ? row.width - 4 : 4;
    await field.click({ position: { x: end, y: name.y - row.y + name.height / 2 } });
    await expect(checkbox).not.toBeChecked();
    await label.click();
    await expect(checkbox).toBeChecked();
    await checkbox.uncheck();
    const error = field.getByText("Please accept the terms.");
    await expect(error).toBeVisible();
    expect((await error.boundingBox())!.y).toBeGreaterThanOrEqual(name.y + name.height);
    expect((await error.boundingBox())!.width).toBeCloseTo(row.width, 0);

    await field.evaluate((element) => { element.style.width = "7rem"; });
    const wrapped = (await label.boundingBox())!;
    const beside = (await checkbox.boundingBox())!;
    expect(wrapped.height).toBeGreaterThan(name.height);
    expect(beside.y).toBeGreaterThanOrEqual(wrapped.y);
    expect(beside.y + beside.height).toBeLessThanOrEqual(wrapped.y + wrapped.height);
  });
}

test("updates labels, optional indicators and tooltips across all field controls", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (message) => { if (message.type() === "warning") warnings.push(message.text()); });
  await page.goto("/docs/components/field");
  const demo = page.locator("[data-field-label-content]");
  const controls = ["Field", "Input", "InputArea", "TagInput"].map(name => {
    const control = demo.locator(`[data-label-case="${name}"]`);
    return { name, control, label: control.locator("label"), textbox: control.getByRole("textbox") };
  });

  await test.step("empty text slots do not expose unused fallback labels", async () => {
    const empty = demo.locator("[data-empty-text-labels]");
    await expect(empty.getByRole("textbox")).toHaveCount(4);
    await expect(empty.locator("label")).toHaveCount(0);
    for (const { name, control, label } of controls) {
      await expect(empty.getByRole("textbox", { name: `Empty ${name} slot`, exact: true })).toBeVisible();
      await expect(control.getByRole("textbox", { name: `${name} control`, exact: true })).toBeVisible();
      await expect(label).toHaveCount(0);
      await expect(control).toContainText(`${name} help`);
    }
  });

  const showLabel = demo.getByLabel("Show label text", { exact: true });
  for (let i = 0; i < 2; i++) {
    await showLabel.check();
    for (const { name, label, textbox } of controls) {
      await expect(label).toHaveText(`${name} label`);
      await expect(textbox).toHaveAccessibleName(name === "Field" ? "Field control" : `${name} label`);
    }
    await showLabel.uncheck();
    for (const { name, label, textbox } of controls) {
      await expect(label).toHaveCount(0);
      await expect(textbox).toHaveAccessibleName(`${name} control`);
    }
  }

  await demo.getByLabel("Show optional indicator").check();
  for (const { name, label, textbox } of controls) {
    await expect(label).toContainText("(optional)");
    await expect(textbox).toHaveAccessibleName(`${name} control`);
  }
  await demo.getByLabel("Show optional indicator").uncheck();
  for (const { label } of controls) await expect(label).toHaveCount(0);
  await demo.getByLabel("Show label tooltip").check();
  for (const { name, label, textbox } of controls) {
    await expect(label.locator("[data-tooltip]")).toBeVisible();
    await expect(textbox).toHaveAccessibleName(`${name} control`);
  }
  await demo.getByLabel("Hide Field label").check();
  const field = demo.locator('[data-label-case="Field"]');
  await expect(field.locator("label")).toHaveCount(0);
  await expect(field.getByRole("textbox")).toHaveAccessibleName("Field control");
  expect(warnings.filter((message) => message.includes("invoked outside of the render function"))).toEqual([]);
});

for (const name of ["Input", "InputArea"]) {
  test(`${name} preserves the control and draft when conditional labels change`, async ({ page }) => {
    await page.goto("/docs/components/field");
    const demo = page.locator("[data-field-label-content]");
    const field = demo.locator(`[data-uncontrolled-case="${name}"]`);
    const input = field.getByRole("textbox");
    await input.fill("Keep this draft");
    await input.evaluate((element) => element.setAttribute("data-original-control", "true"));
    for (const show of [true, false, true]) {
      // Programmatic click leaves focus on the control while the parent rerenders.
      await demo.getByLabel("Show label text", { exact: true }).evaluate((element: HTMLInputElement) => element.click());
      await expect(field.locator("label")).toHaveCount(show ? 1 : 0);
      await expect(input).toHaveAttribute("data-original-control", "true");
      await expect(input).toHaveValue("Keep this draft");
      await expect(input).toBeFocused();
    }
  });
}
