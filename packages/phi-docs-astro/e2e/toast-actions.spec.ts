import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"]) {
  test(`toast text and actions follow the status in ${mode} mode`, { tag: "@smoke" }, async ({ page }) => {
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
        // Check the label against the middle of the primary button's gradient.
        const contrast = await primary.evaluate((button) => {
          const ctx = document.createElement("canvas").getContext("2d")!;
          function luminance(color: string) {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, (channel) => {
              const v = channel / 255;
              return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
            });
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          }
          const style = getComputedStyle(button);
          const start = style.getPropertyValue("--phi-button-emphasis-gradient-start");
          const end = style.getPropertyValue("--phi-button-emphasis-gradient-end");
          const bg = luminance(`color-mix(in oklch, ${start}, ${end})`);
          const fg = luminance(style.color);
          return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        });
        expect(contrast, variant).toBeGreaterThanOrEqual(4.5);
        await expect(description).toHaveCSS("color", colors.title);
        await expect(secondary).toHaveCSS("color", colors.title);
        await expect(toast.locator("[data-toast-icon]")).toHaveCSS("color", colors.title);
      }

      await secondary.click();
      await expect(toast).toHaveCount(0);
    }
  });
}
