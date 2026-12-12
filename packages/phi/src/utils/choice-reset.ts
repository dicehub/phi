import { watch, type Ref } from "vue";

export function useChoiceReset(
  control: Ref<HTMLInputElement | HTMLFieldSetElement | HTMLButtonElement | null>,
  reset: () => void,
) {
  watch(control, (element, _, cleanup) => {
    if (!element) return;
    // The form owner can change or live outside the component's ancestors.
    const root = element.getRootNode();
    const onReset = (event: Event) => {
      if (event.target !== element.form) return;
      // Wait until all listeners have had a chance to cancel the native reset.
      setTimeout(() => {
        if (!event.defaultPrevented && control.value === element && event.target === element.form) reset();
      }, 0);
    };
    root.addEventListener("reset", onReset, true);
    cleanup(() => root.removeEventListener("reset", onReset, true));
  }, { flush: "post" });
}
