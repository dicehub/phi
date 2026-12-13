import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { componentRegistry } from "@dicehub/phi/registry";
import domino from "@mixmark-io/domino";
import { componentContents } from "./docs-contents.fixture.mjs";

// Test the generated HTML. Layout, hydration and interaction stay in Playwright.
function readPage(route) {
  const file = join(import.meta.dirname, "../../dist/docs", route, "index.html");
  const document = domino.createDocument(readFileSync(file, "utf8"));
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const one = (selector) => {
    const matches = all(selector);
    assert.equal(matches.length, 1, `/docs/${route} expected one ${selector}`);
    return matches[0];
  };
  const normalize = (node) => node.textContent.replace(/[\u200B\u00AD]/g, "").trim().replace(/\s+/g, " ");
  const texts = (selector) => all(selector).map(normalize);
  const text = (selector) => normalize(one(selector));
  const count = (selector, expected) => assert.equal(all(selector).length, expected, selector);
  return { one, text, texts, count };
}

function checkPage(route, title, check) {
  test(`/docs/${route} ${title}`, () => check(readPage(route)));
}

function contains(actual, ...fragments) {
  for (const fragment of fragments) {
    assert.ok(actual.includes(fragment), `Missing ${JSON.stringify(fragment)} in ${actual.slice(0, 300)}`);
  }
}

function countSnippets(snippets, fragment, expected) {
  const matching = snippets.filter((snippet) => snippet.toLowerCase().includes(fragment.toLowerCase()));
  assert.equal(matching.length, expected, `Code blocks containing ${fragment}`);
}

for (const { slug, labels, excluded = [], children = {} } of componentContents) {
  checkPage(`components/${slug}`, "table of contents", ({ texts, count }) => {
    assert.deepEqual(texts(".docs-page-toc a"), labels);
    for (const id of excluded) count(`.docs-page-toc a[href='#${id}']`, 0);
    for (const [id, length] of Object.entries(children)) {
      count(`.docs-page-toc a[href='#${id}'] + ul a`, length);
    }
  });
}

checkPage("colors", "semantic color sections", ({ texts }) => {
  assert.deepEqual(texts(".docs-page-toc a"), [
    "Usage", "Mode", "Themes", "Available Themes", "Theme Generator", "Creating a New Theme",
    "Semantic Tokens", "Surface Hierarchy", "Accent", "Semantic Status Colors", "Text Colors",
    "Borders & Rings", "Token Reference",
  ]);
});

checkPage("", "primary navigation links to Colors", ({ one }) => {
  const link = one('.docs-sidebar-panel--desktop a[href="/docs/colors"]');
  assert.equal(link.getAttribute("href"), "/docs/colors");
});

checkPage("components/sidebar", "contrasting favicons", ({ count, one }) => {
  count('link[rel="icon"]', 2);
  const icon = (scheme) => one(`link[rel="icon"][media="(prefers-color-scheme: ${scheme})"]`);
  assert.equal(icon("light").getAttribute("href"), "/phi-mark.svg");
  assert.equal(icon("dark").getAttribute("href"), "/phi-mark-white.svg");
});

checkPage("components/button", "current package version in the header and installation guide", ({ text }) => {
  const { name, version } = componentRegistry.package;
  assert.equal(text(".docs-header__package"), name);
  assert.equal(text(".docs-header__version"), `v${version}`);
  contains(readPage("installation").text("#install-package"), `The current package version is v${version}`);
});

checkPage("installation", "portal stacking guidance", ({ text }) => {
  contains(text("#portal-stacking"),
    "isolation: isolate", 'class="isolate"', "never to body",
    "Dialog, Select, Combobox, Dropdown, Popover, Tooltip, Toasty, and CommandPalette",
    "Do not raise z-index values on Phi overlays", "custom teleport container",
  );
});

for (const [slug, name, directory] of [
  ["page-header", "PageHeader", "page-header"],
  ["resource-list", "ResourceListPage", "resource-list-page"],
]) {
  checkPage(`blocks/${slug}`, "installation command and local import", ({ text }) => {
    const installation = text("#installation");
    contains(
      installation,
      `pnpm dlx @dicehub/phi add ${name}`,
      `import ${name} from "./components/phi/${directory}/${name}.vue";`,
    );
    assert.doesNotMatch(installation, /Preview design/);
  });
}

checkPage("registry", "runtime and JSON exports", ({ text, texts }) => {
  assert.equal(text("h1"), "Registry");
  const article = text(".docs-article--registry");
  assert.match(article, /\d+ components/);
  assert.match(article, /\d+ block/);
  const snippets = texts(".docs-code-block");
  for (const phrase of ["componentRegistry", "registry/component-registry.json", "codegen:registry"]) {
    countSnippets(snippets, phrase, 1);
  }
  assert.deepEqual(texts(".docs-page-toc a"), [
    "Overview", "Runtime API", "JSON Export", "Registry Contract", "Block Templates", "Generation",
  ]);
  assert.doesNotMatch(text("body"), /placeholder navigation mock/i);
});

for (const [slug, fragments] of [
  ["badge", ['<div class="flex flex-wrap items-center gap-2">', '<Badge variant="primary">Primary</Badge>']],
  ["banner", [
    'from "@phosphor-icons/vue"', "<Banner", 'variant="alert"', 'variant="error"', 'variant="secondary"',
    ':icon="PhInfo"', ':icon-props="{ weight: \'fill\' }"',
  ]],
  ["breadcrumbs", [
    'from "@phosphor-icons/vue"', "<Breadcrumbs>", "<Breadcrumbs.Link", "<Breadcrumbs.Separator />",
    "<Breadcrumbs.Current>Current Project</Breadcrumbs.Current>", ':icon="PhHouse"',
  ]],
]) {
  checkPage(`components/${slug}`, "explicit preview snippet", ({ text }) => {
    const preview = text("#preview .docs-code-block pre");
    contains(preview, ...fragments);
    assert.doesNotMatch(preview, /v-for/);
    if (slug === "banner") assert.doesNotMatch(preview, /<template #icon>/);
  });
}

checkPage("components/badge", "one snippet per example", ({ count, texts }) => {
  count("#examples .docs-component-example", 5);
  const snippets = texts("#examples .docs-code-block");
  assert.equal(snippets.length, 5);
  contains(snippets[0], '<Badge variant="primary">Primary</Badge>');
  contains(snippets[1], '<Badge variant="neutral">Neutral</Badge>');
  contains(snippets[2], '<Badge variant="secondary">New</Badge>');
  contains(snippets[3], '<Badge :icon="PhCheckCircle"');
  contains(snippets[4], '<Link href="/docs/components/badge#api" variant="plain">');
  countSnippets(snippets, "v-for", 0);
});

checkPage("components/code-highlighted", "basic usage", ({ count, text }) => {
  count("#basic-usage .docs-component-example", 0);
  contains(text("#basic-usage .docs-code-block"), "<ShikiProvider", "<CodeHighlighted");
});

checkPage("components/combobox", "example snippets and positioning", ({ count, text, texts }) => {
  count(".docs-component-example", 15);
  count("#examples .docs-component-example", 11);
  const snippets = texts("#examples .docs-code-block");
  assert.equal(snippets.length, 11);
  countSnippets(snippets, "Combobox.TriggerInput", 6);
  countSnippets(snippets, "Combobox.TriggerValue", 4);
  countSnippets(snippets, "Combobox.TriggerMultipleWithInput", 1);
  contains(text("#custom-trigger + .docs-component-example .docs-code-block"), "Combobox.Trigger", "Combobox.Value");
  contains(text("#customizing-dropdown-height .docs-code-block"), "max-h-48", 'strategy="fixed"', ':flip="false"');
});

checkPage("components/combobox", "subcomponents and API groups", ({ count, texts }) => {
  assert.deepEqual(texts("#sub-components tbody code"), [
    "Combobox.Root", "Combobox.TriggerInput", "Combobox.TriggerValue", "Combobox.TriggerMultipleWithInput",
    "Combobox.Content", "Combobox.Input", "Combobox.List", "Combobox.Item", "Combobox.Group",
    "Combobox.GroupLabel", "Combobox.Chip", "Combobox.Empty",
  ]);
  count("#combobox-root-api + .docs-api-table tbody tr", 12);
  count("#combobox-item-api + .docs-api-table tbody tr", 2);
  count("#combobox-trigger-input-api + .docs-api-table tbody tr", 2);
  count("#combobox-trigger-value-api + .docs-api-table tbody tr", 5);
  assert.deepEqual(texts("#combobox-trigger-multiple-api + .docs-api-table tbody tr td:first-child code"), [
    "inputSide", "aria-label", "aria-labelledby", "aria-describedby",
  ]);
  count("#combobox-content-api + .docs-api-table tbody tr", 25);
  assert.deepEqual(texts("#combobox-content-api + .docs-api-table tbody tr td:first-child code"), [
    "class", "initialFocusEl", "finalFocusEl", "arrowPadding", "boundary", "fitViewport", "flip",
    "getAnchorElement", "getAnchorRect", "gutter", "hideWhenDetached", "listeners", "offset", "onComplete",
    "onPositioned", "overflowPadding", "overlap", "placement", "restoreStyles", "sameWidth", "shift",
    "sizeMiddleware", "slide", "strategy", "updatePosition",
  ]);
});

checkPage("components/command-palette", "examples and usage", ({ count, text, texts }) => {
  assert.equal(text("h1"), "CommandPalette");
  count(".docs-component-example", 6);
  count(".docs-code-block", 11);
  contains(text("#preview .docs-code-block"), 'from "@dicehub/phi/components/command-palette"');
  contains(text("#usage .docs-code-block"), "CommandPalette.Root");
  countSnippets(texts("#examples .docs-code-block"), "CommandPalette.ResultItem", 1);
});

checkPage("components/command-palette", "parts and API groups", ({ texts }) => {
  assert.deepEqual(texts("#component-parts h3"), [
    "CommandPalette.Root", "CommandPalette.Dialog", "CommandPalette.Panel", "CommandPalette.Input",
    "CommandPalette.List", "CommandPalette.Results", "CommandPalette.Group", "CommandPalette.GroupLabel",
    "CommandPalette.Items", "CommandPalette.Item", "CommandPalette.ResultItem", "CommandPalette.HighlightedText",
    "CommandPalette.Empty", "CommandPalette.Loading", "CommandPalette.Footer",
  ]);
  const snippets = texts("#api-reference .docs-code-block");
  contains(snippets[0], "interface CommandPaletteRootProps");
  contains(snippets.at(-1), "interface CommandPaletteResultItemProps");
});

checkPage("components/date-picker", "subcomponents and API groups", ({ count, texts }) => {
  assert.deepEqual(texts("#sub-components tbody code"), [
    "DatePicker.Root", "DatePicker.Control", "DatePicker.Input", "DatePicker.Trigger", "DatePicker.Content",
    "DatePicker.Calendar", "DatePicker.PresetTrigger", "DatePicker.ValueText", "DatePicker.RangeText",
  ]);
  count("#date-picker-root-api + .docs-api-table tbody tr", 13);
  count("#date-picker-calendar-api + .docs-api-table tbody tr", 1);
  count("#date-picker-content-api + .docs-api-table tbody tr", 1);
});

checkPage("components/dropdown", "examples and API reference", ({ count, one, text, texts }) => {
  assert.equal(texts("main h1")[0], "Dropdown Menu");
  const link = one(".docs-page-header__primitive-link");
  assert.equal(link.getAttribute("href"), "https://ark-ui.com/docs/components/menu");
  assert.equal(link.getAttribute("target"), "_blank");
  assert.equal(link.getAttribute("rel"), "noopener noreferrer");
  assert.equal(one(".docs-page-header__primitive-link svg").getAttribute("aria-label"), "Ark UI");
  count(".docs-component-example", 9);
  count(".docs-code-block", 12);
  contains(text("#preview .docs-code-block"),
    'from "@dicehub/phi/components/dropdown"', '<DropdownMenu.Item value="worker">Worker</DropdownMenu.Item>');
  const snippets = texts("#examples .docs-code-block");
  countSnippets(snippets, "DropdownMenu.CheckboxItem", 1);
  countSnippets(snippets, "DropdownMenu.SubTrigger", 2);
  countSnippets(snippets, "DropdownMenu.LinkItem", 1);
  countSnippets(texts(".docs-code-block"), "v-for", 0);
  count("#api-reference .docs-api-table", 16);
  contains(text("#dropdown-menu-item-api"), "variant", '"default" | "danger"');
  contains(text("#dropdown-menu-checkbox-item-api"), "checked / v-model:checked");
  contains(text("#dropdown-menu-content-api"), "Menu.ContentProps");
  contains(text("#dropdown-menu-radio-group-api"), "modelValue / v-model");
});

checkPage("components/grid", "variants and API reference", ({ count, text, texts }) => {
  assert.equal(texts("main h1")[0], "Grid");
  count(".docs-component-example", 5);
  count(".docs-code-block", 7);
  contains(text("#preview .docs-code-block"), 'from "@dicehub/phi/components/grid"', '<Grid variant="2up" gap="base">');
  countSnippets(texts(".docs-code-block"), "v-for", 0);
  count("#all-variants tbody tr", 9);
  contains(text("#all-variants"), "1-2-4up");
  count("#api-reference .docs-api-table", 2);
  contains(text("#grid-api"), "mobileDivider", '"2up" | "side-by-side"');
  contains(text("#grid-item-api"), "default slot");
});

const fields = [
  {
    slug: "input", title: "Input", preview: 'label="Email"', examples: 17, snippets: 19, tables: 4,
    rows: { "#props": 15, "#validation-error-types + p": 12 },
  },
  {
    slug: "input-area", title: "InputArea", preview: 'label="Description"', examples: 15, snippets: 18, tables: 4,
    rows: { "#props": 16, "#validation-error-types + p": 12 },
  },
  {
    slug: "input-group", title: "InputGroup", preview: "InputGroup.Suffix", examples: 12, snippets: 14, tables: 7,
    rows: { "#inputgroup + p": 9, "#inputgroupinput + p": 6, "#validation-error-types + p": 12 },
  },
  {
    slug: "label", title: "Label", preview: "show-optional", examples: 7, snippets: 11, tables: 2,
    rows: { "#label-props + p": 9, "#form-component-label-props + p": 3 },
  },
  {
    slug: "tag-input", title: "Tag Input", preview: 'label="Recipients"', examples: 10, snippets: 13, tables: 4,
    rows: { "#props": 19, "#labels + p": 4 },
  },
];

for (const { slug, title, preview, examples, snippets, tables, rows } of fields) {
  checkPage(`components/${slug}`, "examples and API reference", ({ count, one, text, texts }) => {
    assert.equal(texts("main h1")[0], title);
    count(".docs-component-example", examples);
    count(".docs-code-block", snippets);
    const module = slug === "input-area" ? "input" : slug;
    contains(text("#preview .docs-code-block"), `from "@dicehub/phi/components/${module}"`, preview);
    if (slug !== "tag-input") {
      assert.equal(one(".docs-page-header__primitive-link").getAttribute("href"), "https://ark-ui.com/docs/components/field");
    }
    if (slug === "input") countSnippets(texts(".docs-code-block"), "React", 0);
    if (slug === "input-group" || slug === "label") assert.doesNotMatch(text("main"), /Cloudflare/);
    if (slug === "label") assert.doesNotMatch(text("main"), /React/);
    count("#api-reference .docs-api-table", tables);
    for (const [section, length] of Object.entries(rows)) {
      count(`${section} + .docs-api-table tbody tr`, length);
    }
  });
}
