import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`toast text and actions follow the status in ${mode} mode`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/docs/components/toast");
    await page.locator("html").evaluate((root, mode) => root.setAttribute("data-mode", mode), mode);

    for (const variant of ["default", "success", "error", "warning", "info"]) {
      const name = variant === "default" ? "Show with actions" : `Show ${variant} with actions`;
      await page.getByRole("button", { name, exact: true }).click();
      const toast = page.locator(`.phi-toast[data-variant="${variant}"]`);
      const primary = toast.locator(".phi-button--primary");
      const secondary = toast.locator(".phi-button--secondary");
      const title = toast.locator("[data-toast-title]");
      const description = toast.locator("[data-toast-description]");
      await expect(toast).toHaveCSS("padding-top", "12px");
      await expect(title).toHaveCSS("font-size", "16px");
      await expect(title).toHaveCSS("font-weight", "600");
      await expect(description).toHaveCSS("font-size", "14px");
      await expect(secondary).toHaveCSS("height", "26px");
      await expect(primary).toHaveCSS("height", variant === "info" ? "36px" : "26px");

      const token = variant === "error" ? "danger" : variant;
      const accent = variant === "default" ? "accent" : token;
      const colors = await toast.evaluate((root, accent) => {
        const button = root.querySelector(".phi-button--primary")!;
        return {
          expected: getComputedStyle(root).getPropertyValue(`--phi-${accent}`).trim(),
          gradient: getComputedStyle(button).getPropertyValue("--phi-button-emphasis-gradient-end").trim(),
          title: getComputedStyle(root.querySelector("[data-toast-title]")!).color,
        };
      }, accent);
      expect(colors.expected).not.toBe("");
      expect(colors.gradient).toBe(colors.expected);
      if (variant === "default") {
        await expect(description).not.toHaveCSS("color", colors.title);
      } else {
        await expect(description).toHaveCSS("color", colors.title);
        await expect(secondary).toHaveCSS("color", colors.title);
        await expect(toast.locator("[data-toast-icon]")).toHaveCSS("color", colors.title);
      }

      await secondary.click();
      await expect(toast).toHaveCount(0);
    }
  });
}
