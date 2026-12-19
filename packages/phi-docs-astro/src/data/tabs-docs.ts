export const tabsBarrelCode = `import { Tabs } from "@dicehub/phi";`;

export const tabsGranularCode = `import { Tabs } from "@dicehub/phi/components/tabs";`;

const baseTabsCode = `const tabs = [
  { value: "tab1", label: "Tab 1" },
  { value: "tab2", label: "Tab 2" },
  { value: "tab3", label: "Tab 3" },
];`;

export const tabsPreviewCode = `<script setup>
import { Tabs } from "@dicehub/phi/components/tabs";

${baseTabsCode}
</script>

<template>
  <div class="tabs-demo__stack">
    <div>
      <p id="tabs-segmented-label" class="tabs-demo__label">Segmented (default)</p>
      <Tabs :tabs="tabs" aria-labelledby="tabs-segmented-label" selected-value="tab1" variant="segmented" />
    </div>
    <div>
      <p id="tabs-underline-label" class="tabs-demo__label">Underline</p>
      <Tabs :tabs="tabs" aria-labelledby="tabs-underline-label" selected-value="tab1" variant="underline" />
    </div>
  </div>
</template>`;

export const tabsUsageCode = `<script setup>
import { Tabs } from "@dicehub/phi/components/tabs";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "settings", label: "Settings" },
];
</script>

<template>
  <Tabs :tabs="tabs" aria-label="Account sections" selected-value="overview" />
</template>`;

const segmentedCode = `<script setup>
import { Tabs } from "@dicehub/phi/components/tabs";

const projectTabs = [
  { value: "billing", label: "Billing", href: "/billing", disabled: true },
  { value: "overview", label: "Overview" },
  { value: "reports", label: "Reports", disabled: true },
  { value: "settings", label: "Settings" },
];
</script>

<template>
  <Tabs :tabs="projectTabs" aria-label="Project sections" />
</template>`;

const underlineCode = `<script setup>
import { Tabs } from "@dicehub/phi/components/tabs";

${baseTabsCode}
</script>

<template>
  <Tabs :tabs="tabs" aria-label="Sections" selected-value="tab1" variant="underline" />
</template>`;

const smallSizeCode = `<script setup>
import { Tabs } from "@dicehub/phi/components/tabs";

${baseTabsCode}
</script>

<template>
  <div class="tabs-demo__stack">
    <div>
      <p id="tabs-sm-segmented-label" class="tabs-demo__label">Segmented sm</p>
      <Tabs :tabs="tabs" aria-labelledby="tabs-sm-segmented-label" selected-value="tab1" size="sm" />
    </div>
    <div>
      <p id="tabs-sm-underline-label" class="tabs-demo__label">Underline sm</p>
      <Tabs :tabs="tabs" aria-labelledby="tabs-sm-underline-label" selected-value="tab1" variant="underline" size="sm" />
    </div>
  </div>
</template>`;

const controlledCode = `<script setup>
import { ref } from "vue";
import { Tabs } from "@dicehub/phi/components/tabs";

${baseTabsCode}

const activeTab = ref("tab1");
const loading = ref(false);
</script>

<template>
  <div class="tabs-demo__stack">
    <label><input v-model="loading" type="checkbox" /> Simulate loading</label>
    <Tabs v-model:value="activeTab" :tabs="loading ? [] : tabs" aria-label="Controlled sections" />
    <p class="tabs-demo__status">Active tab: <code>{{ activeTab }}</code></p>
  </div>
</template>`;

const overflowTabsCode = `<script setup>
import { ref } from "vue";
import { Tabs } from "@dicehub/phi/components/tabs";
import { PrimitiveLocaleProvider } from "@dicehub/phi/primitives";

const rtl = ref(false);
const tabs = [
  { value: "overview", label: "Overview" },
  { value: "analytics", label: "Analytics" },
  { value: "reports", label: "Reports" },
  { value: "notifications", label: "Notifications" },
  { value: "settings", label: "Settings" },
  { value: "billing", label: "Billing" },
  { value: "security", label: "Security" },
  { value: "integrations", label: "Integrations" },
];
</script>

<template>
  <div class="tabs-demo__overflow">
    <label><input v-model="rtl" type="checkbox" /> Right-to-left tabs</label>
    <PrimitiveLocaleProvider :locale="rtl ? 'ar-EG' : 'en-US'">
      <Tabs :tabs="tabs" aria-label="Workspace sections" selected-value="overview" />
    </PrimitiveLocaleProvider>
  </div>
</template>`;

export const tabsExamples = [
  {
    id: "segmented-default",
    title: "Segmented (Default)",
    variant: "segmented",
    description: "The indicator fills the track. The first enabled tab is selected by default. Arrow keys skip disabled tabs, and disabled links do not navigate.",
    code: segmentedCode,
  },
  {
    id: "underline",
    title: "Underline",
    variant: "underline",
    description: "A bottom border with a primary-colored indicator. The active tab has bolder text for emphasis.",
    code: underlineCode,
  },
  {
    id: "small-size",
    title: "Small Size",
    variant: "small",
    description: "Use `size=\"sm\"` for a compact tab bar. Both variants are 26px high at the default font size.",
    code: smallSizeCode,
  },
  {
    id: "controlled",
    title: "Controlled",
    variant: "controlled",
    description: "Use `v-model:value` or `value` with `@value-change` to keep the selection while the list reloads. An empty array hides the tab list.",
    code: controlledCode,
  },
  {
    id: "horizontal-overflow",
    title: "Horizontal Overflow",
    variant: "overflow",
    description: "Select a tab to bring it into view within the list. Scrolling respects reduced motion. Segmented tabs also support edge controls and mouse drag. Use `PrimitiveLocaleProvider` to set the direction for keyboard navigation, controls, and edge fades. Underline tabs use native horizontal scrolling.",
    code: overflowTabsCode,
  },
] as const;
