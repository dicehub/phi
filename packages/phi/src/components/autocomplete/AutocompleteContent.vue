<script setup lang="ts">
import { Combobox } from "@ark-ui/vue/combobox";
import { onBeforeUnmount, watchEffect } from "vue";
import {
  COMBOBOX_POSITIONING_DEFAULTS,
  getComboboxContentPositioning,
  type ComboboxPositioningProps,
} from "../combobox/combobox";
import { useAutocompleteContext } from "./autocomplete-context";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ComboboxPositioningProps>(), COMBOBOX_POSITIONING_DEFAULTS);
const context = useAutocompleteContext();

watchEffect(() => {
  if (context) context.contentPositioning.value = getComboboxContentPositioning(props);
});

onBeforeUnmount(() => {
  if (context) context.contentPositioning.value = undefined;
});
</script>

<template>
  <Combobox.Positioner class="phi-autocomplete-positioner">
    <Combobox.Content class="phi-autocomplete-content" v-bind="$attrs">
      <slot />
    </Combobox.Content>
  </Combobox.Positioner>
</template>
