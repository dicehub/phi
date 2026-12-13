<script setup lang="ts">
import { computed } from "vue";
import { useSwitchControl, type SwitchFormProps } from "./switch-control";
import {
  SWITCH_DEFAULT_VARIANTS,
  isSwitchSize,
  isSwitchVariant,
  type SwitchCheckedChangeDetails,
  type SwitchSize,
  type SwitchVariant,
} from "./switch";
import { useSwitchGroupContext } from "./switch-context";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<SwitchFormProps & {
    className?: string;
    label: string;
    size?: SwitchSize;
    transitioning?: boolean;
    variant?: SwitchVariant;
  }>(),
  {
    checked: undefined,
    className: undefined,
    disabled: undefined,
    size: SWITCH_DEFAULT_VARIANTS.size,
    transitioning: undefined,
    variant: SWITCH_DEFAULT_VARIANTS.variant,
  },
);

const emit = defineEmits<{
  checkedChange: [details: SwitchCheckedChangeDetails];
  "update:checked": [checked: boolean];
}>();

const groupContext = useSwitchGroupContext();

const resolvedSize = computed(() => (isSwitchSize(props.size) ? props.size : SWITCH_DEFAULT_VARIANTS.size));
const resolvedVariant = computed(() =>
  isSwitchVariant(props.variant) ? props.variant : SWITCH_DEFAULT_VARIANTS.variant,
);
const isDisabled = computed(() => props.disabled || groupContext?.disabled.value);
const effectiveControlFirst = computed(() => groupContext?.controlFirst.value ?? true);
const { control, input, inputAttrs, currentChecked, dataState, toggle } = useSwitchControl(props, emit, () => isDisabled.value);
defineExpose({ input });
</script>

<template>
  <span
    v-bind="$attrs"
    class="phi-switch-item"
    :class="[
      className,
      {
        'phi-switch-item--label-first': !effectiveControlFirst,
        'phi-switch-item--disabled': isDisabled,
      },
    ]"
    data-phi-component="Switch"
    data-phi-part="item-label"
  >
    <button
      ref="control"
      type="button"
      role="switch"
      class="phi-switch"
      :class="[`phi-switch--${resolvedVariant}`, `phi-switch--${resolvedSize}`]"
      :aria-busy="transitioning || undefined"
      :aria-checked="currentChecked"
      :aria-label="label"
      :aria-readonly="readOnly || undefined"
      :aria-required="required || undefined"
      :data-size="resolvedSize"
      :data-state="dataState"
      :data-variant="resolvedVariant"
      :disabled="isDisabled"
      data-phi-component="Switch"
      data-phi-part="item"
      @click="toggle"
    >
      <span class="phi-switch__thumb" data-phi-part="thumb" />
    </button>
    <span class="phi-switch-item__label" @click="toggle">
      <slot name="label">
        <slot>{{ label }}</slot>
      </slot>
    </span>
    <input ref="input" v-bind="inputAttrs" />
    <input
      v-if="uncheckedValue !== undefined && !currentChecked"
      type="hidden"
      :name="name"
      :value="uncheckedValue"
      :form="form"
      :disabled="isDisabled"
    />
  </span>
</template>

<style src="./switch.css"></style>
