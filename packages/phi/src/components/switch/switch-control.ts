import { computed, ref } from "vue";
import { useChoiceReset } from "../../utils/choice-reset";
import type { SwitchCheckedChangeDetails } from "./switch";

export type SwitchFormProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  form?: string;
  name?: string;
  readOnly?: boolean;
  required?: boolean;
  uncheckedValue?: string;
  value?: string;
};

export function useSwitchControl(
  props: SwitchFormProps,
  emit: {
    (event: "update:checked", checked: boolean): void;
    (event: "checkedChange", details: SwitchCheckedChangeDetails): void;
  },
  disabled = () => props.disabled,
) {
  const control = ref<HTMLButtonElement | null>(null);
  const input = ref<HTMLInputElement | null>(null);
  const internalChecked = ref(props.defaultChecked ?? false);
  const currentChecked = computed(() => props.checked ?? internalChecked.value);
  const dataState = computed(() => currentChecked.value ? "checked" : "unchecked");

  const toggle = (event: Event) => {
    if (disabled() || props.readOnly || control.value?.matches(":disabled")) return;
    const checked = !currentChecked.value;
    if (props.checked === undefined) internalChecked.value = checked;
    emit("update:checked", checked);
    emit("checkedChange", { checked, event });
  };

  // The checkbox handles submission and native validation. The visible button
  // remains the only keyboard stop and receives focus on a validation error.
  const inputAttrs = computed(() => ({
    type: "checkbox",
    class: "phi-switch__input",
    tabindex: -1,
    "aria-hidden": true,
    name: props.name,
    form: props.form,
    checked: currentChecked.value,
    disabled: disabled(),
    required: props.required,
    value: props.value ?? "on",
    onFocus: () => control.value?.focus(),
    onClick: (event: MouseEvent) => event.preventDefault(),
  }));
  useChoiceReset(computed(() => input.value ?? control.value), () => {
    if (props.checked === undefined) internalChecked.value = props.defaultChecked ?? false;
    if (input.value) input.value.checked = currentChecked.value;
  });
  return { control, input, inputAttrs, currentChecked, dataState, toggle };
}
