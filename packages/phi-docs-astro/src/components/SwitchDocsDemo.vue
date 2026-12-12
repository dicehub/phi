<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@dicehub/phi/components/button";
import { Checkbox } from "@dicehub/phi/components/checkbox";
import { Radio } from "@dicehub/phi/components/radio";
import { Switch } from "@dicehub/phi/components/switch";

type DemoVariant =
  | "preview"
  | "off"
  | "on"
  | "disabled"
  | "variants"
  | "neutral"
  | "neutral-states"
  | "sizes"
  | "custom-id"
  | "group"
  | "form"
  | "legend-sr-only"
  | "legend-custom";

withDefaults(
  defineProps<{
    variant?: DemoVariant;
  }>(),
  {
    variant: "preview",
  },
);

const checked = ref(false);
const neutralChecked = ref(false);
const customIdChecked = ref(false);
const locked = ref(false);
</script>

<template>
  <div class="switch-demo">
    <Switch v-if="variant === 'off'" label="Switch" :checked="false" />
    <Switch v-else-if="variant === 'on'" label="Switch" :checked="true" />
    <Switch v-else-if="variant === 'disabled'" label="Disabled" :checked="false" disabled />

    <div v-else-if="variant === 'variants'" class="switch-demo__grid">
      <Switch label="Default off" :checked="false" />
      <Switch label="Default on" :checked="true" />
      <Switch label="Neutral off" variant="neutral" :checked="false" />
      <Switch label="Neutral on" variant="neutral" :checked="true" />
    </div>

    <Switch
      v-else-if="variant === 'neutral'"
      v-model:checked="neutralChecked"
      label="Neutral switch"
      variant="neutral"
    />

    <div v-else-if="variant === 'neutral-states'" class="switch-demo__stack">
      <Switch label="Neutral off" variant="neutral" :checked="false" />
      <Switch label="Neutral on" variant="neutral" :checked="true" />
      <Switch label="Neutral disabled" variant="neutral" :checked="false" disabled />
    </div>

    <div v-else-if="variant === 'sizes'" class="switch-demo__stack">
      <Switch label="Small" size="sm" :checked="true" />
      <Switch label="Base (default)" size="base" :checked="true" />
      <Switch label="Large" size="lg" :checked="true" />
    </div>

    <Switch
      v-else-if="variant === 'custom-id'"
      id="my-custom-switch"
      v-model:checked="customIdChecked"
      label="Custom ID"
    />

    <div v-else-if="variant === 'form'" class="switch-demo__stack">
      <Switch v-model:checked="locked" label="Lock settings" />
      <Switch label="Enable alerts" name="alerts" value="yes" unchecked-value="no" form="alert-settings" required :read-only="locked" />
      <Radio.Group role="radiogroup" legend="Delivery" name="delivery" form="alert-settings" required :read-only="locked">
        <Radio.Item label="Immediate" value="now" />
        <Radio.Item label="Daily" value="daily" />
      </Radio.Group>
      <form id="alert-settings" class="switch-demo__stack" @submit.prevent>
        <Switch.Group>
          <Switch.Legend>Alert types</Switch.Legend>
          <Switch.Item label="Security" name="type" value="security" default-checked required :read-only="locked" />
          <Switch.Item label="Billing" name="type" value="billing" :read-only="locked" />
        </Switch.Group>
        <Checkbox label="I agree" name="consent" unchecked-value="no" aria-describedby="alert-policy" required :read-only="locked" />
        <small id="alert-policy">Consent is required for alerts.</small>
        <Button type="reset" variant="secondary" :disabled="locked">Reset settings</Button>
      </form>
    </div>

    <Switch.Group
      v-else-if="variant === 'group'"
      legend="Notification settings"
      description="Choose which notifications you want to receive when your projects need attention. You can change these settings at any time."
    >
      <Switch.Item label="Email notifications" />
      <Switch.Item label="SMS notifications" />
      <Switch.Item label="Push notifications" />
    </Switch.Group>

    <Switch.Group v-else-if="variant === 'legend-sr-only'">
      <Switch.Legend class-name="phi-sr-only">Notification settings</Switch.Legend>
      <Switch.Item label="Email notifications" />
      <Switch.Item label="SMS notifications" />
      <Switch.Item label="Push notifications" />
    </Switch.Group>

    <Switch.Group v-else-if="variant === 'legend-custom'">
      <Switch.Legend class-name="switch-demo__legend-subtle">Notification settings</Switch.Legend>
      <Switch.Item label="Email notifications" />
      <Switch.Item label="SMS notifications" />
      <Switch.Item label="Push notifications" />
    </Switch.Group>

    <Switch v-else v-model:checked="checked" label="Switch" />
  </div>
</template>

<style>
.switch-demo {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  color: var(--docs-default);
}

.switch-demo__grid {
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 1rem 2rem;
}

.switch-demo__stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.switch-demo__legend-subtle {
  color: var(--phi-subtle, #6c7480);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
}
</style>
