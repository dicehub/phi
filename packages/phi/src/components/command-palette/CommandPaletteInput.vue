<script setup lang="ts">
import { ref, useAttrs, watchPostEffect } from "vue";
import { Combobox } from "@ark-ui/vue/combobox";
import { useCommandPaletteContext } from "./command-palette-context";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    autoFocus?: boolean;
    placeholder?: string;
  }>(),
  {
    autoFocus: true,
  },
);

const emit = defineEmits<{ keydown: [event: KeyboardEvent] }>();
const attrs = useAttrs();
const input = ref<{ $el: HTMLInputElement }>();
const context = useCommandPaletteContext("CommandPalette.Input");

// Ark checks isComposing during document capture. Safari can send Escape
// after compositionend. Keep that key with the IME without preventing its default.
watchPostEffect((onCleanup) => {
  const element = input.value?.$el;
  const view = element?.ownerDocument.defaultView;
  if (!view) return;

  const guard = (event: KeyboardEvent) => {
    if (event.key === "Escape" && event.keyCode === 229 && event.composedPath()[0] === element) {
      event.stopPropagation();
    }
  };
  view.addEventListener("keydown", guard, true);
  onCleanup(() => view.removeEventListener("keydown", guard, true));
});

const handleKeydown = (event: KeyboardEvent) => {
  if (event.isComposing || event.keyCode === 229) return;
  emit("keydown", event);
  if (event.defaultPrevented) return;

  if (event.key === "Enter") {
    const newTab = event.metaKey || event.ctrlKey;
    event.preventDefault();
    context.selectHighlightedItem({ event, newTab });
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    context.close();
  }
};
</script>

<template>
  <div class="phi-command-palette-input-header">
    <slot name="leading">
      <span class="phi-command-palette-search-icon" aria-hidden="true"></span>
    </slot>
    <Combobox.Input
      ref="input"
      autocomplete="off"
      autocapitalize="none"
      autocorrect="off"
      v-bind="attrs"
      :autofocus="props.autoFocus"
      class="phi-command-palette-input"
      :placeholder="props.placeholder"
      spellcheck="false"
      @keydown="handleKeydown"
    />
    <slot name="trailing" />
  </div>
</template>

<style src="./command-palette.css"></style>
