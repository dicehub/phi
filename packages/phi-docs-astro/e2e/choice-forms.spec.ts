import { expect, test, type Page } from "@playwright/test";

const settings = (page: Page) => page.locator(".switch-demo").filter({ has: page.locator("#alert-settings") });
const entries = (page: Page) => page.locator("#alert-settings").evaluate((form: HTMLFormElement) =>
  Array.from(new FormData(form).entries()),
);

test.beforeEach(async ({ page }) => {
  await page.goto("/docs/components/switch");
  await expect(settings(page).getByRole("switch", { name: "Enable alerts" })).toBeVisible();
});

test("validates external controls and switch items, then restores defaults on reset", { tag: "@smoke" }, async ({ page }) => {
  const demo = settings(page);
  const form = demo.locator("#alert-settings");
  const alerts = demo.getByRole("switch", { name: "Enable alerts" });
  const security = demo.getByRole("switch", { name: "Security" });
  const consent = demo.getByRole("checkbox", { name: "I agree" });
  const defaults = [["alerts", "no"], ["type", "security"], ["consent", "no"]];
  await expect(demo.getByRole("radiogroup", { name: "Delivery" })).toBeVisible();
  await expect(demo.getByRole("group", { name: "Alert types" }).locator(":scope > legend")).toHaveText("Alert types");
  await expect(consent).toHaveAccessibleDescription("Consent is required for alerts.");
  expect(await entries(page)).toEqual(defaults);
  expect(await form.evaluate((element: HTMLFormElement) => element.reportValidity())).toBe(false);
  await expect(alerts).toBeFocused();
  await alerts.press("Space");
  await demo.getByText("I agree", { exact: true }).click();
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(false);
  await demo.getByText("Daily", { exact: true }).click();
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(true);
  await security.click();
  expect(await form.evaluate((element: HTMLFormElement) => element.reportValidity())).toBe(false);
  await expect(security).toBeFocused();
  await form.evaluate(async (element: HTMLFormElement) => {
    element.addEventListener("reset", (event) => event.preventDefault(), { once: true });
    element.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await expect(security).not.toBeChecked();
  await expect(alerts).toBeChecked();
  await expect(consent).toBeChecked();
  await expect(demo.getByRole("radio", { name: "Daily" })).toBeChecked();
  await demo.getByRole("button", { name: "Reset settings" }).click();
  await expect(security).toBeChecked();
  await expect(alerts).not.toBeChecked();
  await expect(consent).not.toBeChecked();
  await expect(demo.getByRole("radio", { name: "Daily" })).not.toBeChecked();
  await expect.poll(() => entries(page)).toEqual(defaults);
});

test("read-only controls keep their submitted values on label and keyboard input", { tag: "@smoke" }, async ({ page }) => {
  const demo = settings(page);
  await demo.getByRole("switch", { name: "Enable alerts" }).click();
  await demo.getByText("Immediate", { exact: true }).click();
  await demo.getByText("I agree", { exact: true }).click();
  await demo.getByRole("switch", { name: "Billing" }).click();
  await demo.getByRole("switch", { name: "Lock settings" }).click();
  await expect(demo.getByRole("radiogroup", { name: "Delivery" })).toHaveAttribute("aria-readonly", "true");
  await demo.getByText("Enable alerts", { exact: true }).click();
  await demo.getByRole("switch", { name: "Security" }).press("Space");
  await demo.getByText("Daily", { exact: true }).click();
  await demo.getByRole("radio", { name: "Immediate" }).press("ArrowDown");
  await demo.getByText("I agree", { exact: true }).click();
  await demo.getByRole("checkbox", { name: "I agree" }).press("Space");
  expect(await entries(page)).toEqual([
    ["alerts", "yes"], ["delivery", "now"], ["type", "security"], ["type", "billing"], ["consent", "on"],
  ]);
});
