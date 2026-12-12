import { onMounted, ref, watch } from "vue";
import { useComboboxContext } from "@ark-ui/vue/combobox";
import type { ComboboxContentProps } from "./combobox";

export function useComboboxContentFocus(props: ComboboxContentProps) {
  const combobox = useComboboxContext();
  const mounted = ref(false);
  onMounted(() => { mounted.value = true; });

  watch(
    () => mounted.value && combobox.value.open,
    (open, _, onCleanup) => {
      const key = open ? "initialFocusEl" : "finalFocusEl";
      // Ark leaves the focused state on outside clicks and Tab.
      if (!props[key] || !combobox.value.focused) return;

      // Queue after Ark's own focus callback. Preserve a new focus destination
      // if the user has already moved elsewhere before the next frame.
      const previous = document.activeElement;
      const frame = requestAnimationFrame(() => {
        const api = combobox.value;
        if (api.open !== open || !api.focused) return;
        const current = document.activeElement;
        if (current && current !== previous && current !== document.body
          && current.id !== api.getInputProps().id && current.id !== api.getTriggerProps().id) return;

        props[key]?.()?.focus({ preventScroll: true });
      });
      onCleanup(() => cancelAnimationFrame(frame));
    },
    { flush: "post" },
  );
}
