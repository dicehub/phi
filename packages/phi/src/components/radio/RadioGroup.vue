<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { useChoiceReset } from "../../utils/choice-reset";
import { provideRadioGroupContext } from "./radio-context";
import { ChoiceGroupContent } from "../../utils/choice-group";
import RadioLegend from "./RadioLegend.vue";
import {
  RADIO_DEFAULT_VARIANTS,
  createRadioGroupName,
  isRadioAppearance,
  isRadioOrientation,
  type RadioAppearance,
  type RadioControlPosition,
  type RadioOrientation,
  type RadioValue,
  type RadioValueChangeDetails,
} from "./radio";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    appearance?: RadioAppearance;
    controlPosition?: RadioControlPosition;
    defaultValue?: RadioValue;
    description?: string;
    disabled?: boolean;
    error?: string;
    form?: string;
    invalid?: boolean;
    legend?: string;
    modelValue?: RadioValue;
    name?: string;
    orientation?: RadioOrientation;
    readOnly?: boolean;
    required?: boolean;
    value?: RadioValue;
  }>(),
  {
    appearance: RADIO_DEFAULT_VARIANTS.appearance,
    defaultValue: undefined,
    disabled: undefined,
    invalid: undefined,
    modelValue: undefined,
    orientation: "vertical",
    value: undefined,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: RadioValue];
  valueChange: [value: RadioValue, details: RadioValueChangeDetails];
}>();

const generatedName = createRadioGroupName();
const fieldset = ref<HTMLFieldSetElement | null>(null);
const controlled = computed(() => props.modelValue !== undefined || props.value !== undefined);
const internalValue = ref<RadioValue | undefined>(props.defaultValue);
const selectedValue = computed(() => props.modelValue ?? props.value ?? internalValue.value);
const resolvedName = computed(() => props.name ?? generatedName);
const resolvedAppearance = computed(() =>
  isRadioAppearance(props.appearance) ? props.appearance : RADIO_DEFAULT_VARIANTS.appearance,
);
const resolvedOrientation = computed(() =>
  resolvedAppearance.value === "segmented" ? "horizontal" : isRadioOrientation(props.orientation) ? props.orientation : "vertical",
);
const isInvalid = computed(() => props.invalid || Boolean(props.error));
const readOnlyAttrs = computed(() => props.readOnly ? {
  role: "radiogroup" as const,
  "aria-readonly": true,
  ...(props.required && { "aria-required": true }),
} : {});

watch([fieldset, () => props.form], () => {
  if (!props.form || !props.required || selectedValue.value !== undefined) return;
  const first = fieldset.value?.querySelector<HTMLInputElement>(".phi-radio__input");
  // Firefox can cache a valid empty group if the external form mounts after
  // these radios. Recalculate native validity once the form owns the inputs.
  if (first?.form && !first.validity.valueMissing) {
    first.required = false;
    first.required = true;
  }
}, { flush: "post" });

// Native changes and resets can alter the DOM even if a controlled model
// stays unchanged. Restore the typed selection after Vue updates the items.
const syncInputs = () => {
  for (const input of fieldset.value?.querySelectorAll<HTMLInputElement>(".phi-radio__input") ?? []) {
    input.checked = input.parentElement?.dataset.state === "checked";
  }
};

useChoiceReset(fieldset, () => {
  if (!controlled.value) internalValue.value = props.defaultValue;
  nextTick(syncInputs);
});

const setValue = (value: RadioValue, event: Event) => {
  if (props.disabled || props.readOnly) return undefined;

  if (!controlled.value) {
    internalValue.value = value;
  }

  const details = { value, event };
  emit("update:modelValue", value);
  emit("valueChange", value, details);
  if (controlled.value) nextTick(syncInputs);
  return details;
};

provideRadioGroupContext({
  appearance: resolvedAppearance,
  controlPosition: computed(() => props.controlPosition),
  disabled: computed(() => props.disabled),
  form: computed(() => props.form),
  isSelected: (value: RadioValue) => Object.is(selectedValue.value, value),
  name: resolvedName,
  orientation: resolvedOrientation,
  readOnly: computed(() => props.readOnly),
  required: computed(() => props.required),
  setValue,
});
</script>

<template>
  <fieldset
    ref="fieldset"
    v-bind="{ ...$attrs, ...readOnlyAttrs }"
    class="phi-radio-group"
    :class="[
      `phi-radio-group--${resolvedOrientation}`,
      `phi-radio-group--${resolvedAppearance}`,
      {
        'phi-radio-group--disabled': disabled,
        'phi-radio-group--invalid': isInvalid,
      },
    ]"
    :data-orientation="resolvedOrientation"
    :data-appearance="resolvedAppearance"
    :disabled="disabled"
    :form="form"
    :aria-invalid="isInvalid ? 'true' : undefined"
  >
    <ChoiceGroupContent :legend="legend" :legend-component="RadioLegend" class-prefix="phi-radio-group">
      <slot />
    </ChoiceGroupContent>
    <p v-if="error" class="phi-radio-group__error">{{ error }}</p>
    <p v-if="description" class="phi-radio-group__description">{{ description }}</p>
  </fieldset>
</template>

<style src="./radio.css"></style>
