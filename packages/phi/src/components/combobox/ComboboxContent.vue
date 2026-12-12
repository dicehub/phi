<script setup lang="ts">
import { computed, onBeforeUnmount, watchEffect } from "vue";
import { Combobox } from "@ark-ui/vue/combobox";
import {
  COMBOBOX_POSITIONING_DEFAULTS,
  getComboboxContentPositioning,
  type ComboboxContentProps,
} from "./combobox";
import { usePhiComboboxContext } from "./combobox-context";
import { useComboboxContentFocus } from "./combobox-content-focus";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ComboboxContentProps>(), COMBOBOX_POSITIONING_DEFAULTS);
useComboboxContentFocus(props);
const context = usePhiComboboxContext();
const positioning = computed(() => getComboboxContentPositioning(props));

watchEffect(() => {
  context.setContentPositioning(positioning.value);
});

onBeforeUnmount(() => {
  context.clearContentPositioning();
});
</script>

<template>
  <Combobox.Positioner class="phi-combobox-positioner">
    <Combobox.Content v-bind="$attrs" class="phi-combobox-content">
      <slot />
    </Combobox.Content>
  </Combobox.Positioner>
</template>
