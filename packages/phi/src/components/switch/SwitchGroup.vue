<script setup lang="ts">
import { computed, toRef } from "vue";
import { ChoiceGroupContent } from "../../utils/choice-group";
import SwitchLegend from "./SwitchLegend.vue";
import { provideSwitchGroupContext } from "./switch-context";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    className?: string;
    controlFirst?: boolean;
    description?: string;
    disabled?: boolean;
    error?: string;
    legend?: string;
  }>(),
  {
    className: undefined,
    controlFirst: true,
    description: undefined,
    disabled: undefined,
    error: undefined,
    legend: undefined,
  },
);

provideSwitchGroupContext({
  controlFirst: toRef(props, "controlFirst"),
  disabled: computed(() => props.disabled),
});
</script>

<template>
  <fieldset
    v-bind="$attrs"
    class="phi-switch-group"
    :class="[className, { 'phi-switch-group--disabled': disabled, 'phi-switch-group--invalid': Boolean(error) }]"
    :disabled="disabled"
    :aria-invalid="error ? 'true' : undefined"
    data-phi-component="Switch"
    data-phi-part="group"
  >
    <ChoiceGroupContent :legend="legend" :legend-component="SwitchLegend" class-prefix="phi-switch-group">
      <slot />
    </ChoiceGroupContent>
    <p v-if="error" class="phi-switch-group__error">{{ error }}</p>
    <p v-else-if="description || $slots.description" class="phi-switch-group__description">
      <slot name="description">{{ description }}</slot>
    </p>
  </fieldset>
</template>

<style src="./switch.css"></style>
