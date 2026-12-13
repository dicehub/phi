import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { defineConfig, devices, type Project } from "@playwright/test";
import { analyticsEnv } from "./e2e/analytics-fixture";

const packageDir = fileURLToPath(new URL(".", import.meta.url));

const PORT = 4328;
const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalBaseURL ?? `http://127.0.0.1:${PORT}`;

// Astro 7.2 runs `preview` as a background server that outlives its parent. Clear any stale one
// before Playwright decides whether the base URL is already served. Workers reload this config, so
// only the main process may stop the server.
if (!externalBaseURL && process.env.TEST_WORKER_INDEX === undefined) {
  try {
    execSync("pnpm exec astro preview stop", { cwd: packageDir, stdio: "ignore" });
  } catch {
    // No preview server to stop.
  }
}

// Firefox and WebKit run these files in full. Tag individual tests in
// these files with @smoke to include them in the shorter branch suite.
const smokeSpecs = [
  "sidebar-links-smoke.spec.ts",
  "breadcrumbs-locale.spec.ts",
  "button-ghost.spec.ts",
  "select-naming.spec.ts",
  "dialog-body-scroll.spec.ts",
  "date-picker-header-styles.spec.ts",
  "banner-action-links.spec.ts",
  "combobox-aria-sync.spec.ts",
  "choice-description-typography.spec.ts",
  "dialog-scroll.spec.ts",
  "forced-colors.spec.ts",
  "skeleton-line-sketch.spec.ts",
  "date-picker-refresh.spec.ts",
  "toast-motion.spec.ts",
  "toast-actions.spec.ts",
  "toast-direction.spec.ts",
  "tabs-accessibility.spec.ts",
  "command-palette-sync.spec.ts",
  "choice-forms.spec.ts",
  "tabs-rtl-overflow.spec.ts",
  "sidebar-auto-scroll.spec.ts",
  "field-label-content.spec.ts",
  "tooltip-disabled.spec.ts",
  "toolbar.spec.ts",
  "kumo-clipboard-chart-code.spec.ts",
  "flow-margins.spec.ts",
  "loader-sizing.spec.ts",
  "pagination-validation.spec.ts",
  "tag-input-readonly-paste.spec.ts",
  "chart-large-datasets.spec.ts",
  "sidebar-list.spec.ts",
  "table-of-contents-hash.spec.ts",
  "button-alignment.spec.ts",
  "dropdown-sync.spec.ts",
  "tag-input-ime.spec.ts",
  "autocomplete-highlight.spec.ts",
  "combobox-highlight.spec.ts",
  "button-group.spec.ts",
  "choice-cards.spec.ts",
  "clipboard-text.spec.ts",
  "dialog.spec.ts",
  "docs-home.spec.ts",
  "docs-analytics.spec.ts",
  "inline-copy-text.spec.ts",
  "docs-layout.spec.ts",
  "popover.spec.ts",
  "portal-stacking.spec.ts",
  "slider.spec.ts",
  "label-translations.spec.ts",
  "kumo-date-radio-sync.spec.ts",
  "tooltip.spec.ts",
];

const projects: Project[] = [
  {
    name: "chromium",
    use: { ...devices["Desktop Chrome"] },
  },
];

// An explicit full run takes priority over a quick setting inherited from CI.
const full = process.env.PLAYWRIGHT_ALL_BROWSERS === "1";
const quick = !full && process.env.PLAYWRIGHT_QUICK === "1";
if (full || quick || process.env.CI) {
  projects.push(
    {
      name: "firefox-smoke",
      testMatch: smokeSpecs,
      grep: quick ? /@smoke\b/ : undefined,
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit-smoke",
      testMatch: smokeSpecs,
      grep: quick ? /@smoke\b/ : undefined,
      use: { ...devices["Desktop WebKit"] },
    },
  );
}

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects,
  webServer: externalBaseURL
    ? undefined
    : {
        // The preview command exits once its background server is up, so the long sleep keeps the
        // Playwright process alive for the run.
        command: `pnpm build && pnpm exec astro preview --host 127.0.0.1 --port ${PORT} && sleep infinity`,
        env: analyticsEnv,
        url: baseURL,
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
